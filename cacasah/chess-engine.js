/* Lightweight offline chess rules engine for Worksheet Mate in One.
 * Implements legal move generation, FEN, castling, en passant, promotion,
 * check and checkmate. No network request or third-party dependency is needed.
 */
(function (root) {
  'use strict';

  const FILES = 'abcdefgh';
  const PROMOTIONS = ['q', 'r', 'b', 'n'];
  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  function colorOf(piece) {
    if (!piece) return null;
    return piece === piece.toUpperCase() ? 'w' : 'b';
  }
  function typeOf(piece) { return piece ? piece.toLowerCase() : null; }
  function inside(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
  function toSquare(r, c) { return FILES[c] + (8 - r); }
  function fromSquare(s) {
    if (typeof s !== 'string' || !/^[a-h][1-8]$/.test(s)) return null;
    return { r: 8 - Number(s[1]), c: FILES.indexOf(s[0]) };
  }
  function opposite(color) { return color === 'w' ? 'b' : 'w'; }
  function copyPosition(p) {
    return {
      board: p.board.map(row => row.slice()), turn: p.turn,
      castling: p.castling, ep: p.ep ? { ...p.ep } : null,
      half: p.half, full: p.full
    };
  }

  function parseFen(fen) {
    const fields = String(fen || START_FEN).trim().split(/\s+/);
    if (fields.length !== 6) throw new Error('FEN must contain six fields.');
    const rows = fields[0].split('/');
    if (rows.length !== 8 || !/^[wb]$/.test(fields[1]) || !/^(?:-|K?Q?k?q?)$/.test(fields[2]) || !/^(?:-|[a-h][36])$/.test(fields[3])) {
      throw new Error('Invalid FEN.');
    }
    if (!/^\d+$/.test(fields[4]) || !/^\d+$/.test(fields[5]) || Number(fields[5]) < 1) throw new Error('Invalid FEN counters.');
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    let whiteKings = 0, blackKings = 0;
    rows.forEach((row, r) => {
      let c = 0;
      for (const token of row) {
        if (/^[1-8]$/.test(token)) c += Number(token);
        else if (/^[prnbqkPRNBQK]$/.test(token) && c < 8) {
          board[r][c++] = token;
          if (token === 'K') whiteKings++;
          if (token === 'k') blackKings++;
        } else throw new Error('Invalid FEN rank.');
      }
      if (c !== 8) throw new Error('Invalid FEN rank width.');
    });
    if (whiteKings !== 1 || blackKings !== 1) throw new Error('A chess position must contain one king per side.');
    const ep = fields[3] === '-' ? null : fromSquare(fields[3]);
    return { board, turn: fields[1], castling: fields[2] === '-' ? '' : fields[2], ep, half: Number(fields[4]), full: Number(fields[5]) };
  }

  function findKing(pos, color) {
    const king = color === 'w' ? 'K' : 'k';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (pos.board[r][c] === king) return { r, c };
    return null;
  }

  function attacked(pos, targetR, targetC, byColor) {
    const b = pos.board;
    // Pawn attacks.
    const pawnSourceR = targetR + (byColor === 'w' ? 1 : -1);
    for (const dc of [-1, 1]) {
      const c = targetC + dc;
      if (inside(pawnSourceR, c) && b[pawnSourceR][c] === (byColor === 'w' ? 'P' : 'p')) return true;
    }
    // Knights.
    const knightSteps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of knightSteps) {
      const r = targetR + dr, c = targetC + dc;
      if (inside(r,c) && b[r][c] === (byColor === 'w' ? 'N' : 'n')) return true;
    }
    // Adjacent king.
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const r = targetR + dr, c = targetC + dc;
      if (inside(r,c) && b[r][c] === (byColor === 'w' ? 'K' : 'k')) return true;
    }
    // Sliding pieces.
    const rays = [
      [-1,0,'rq'], [1,0,'rq'], [0,-1,'rq'], [0,1,'rq'],
      [-1,-1,'bq'], [-1,1,'bq'], [1,-1,'bq'], [1,1,'bq']
    ];
    for (const [dr, dc, allowed] of rays) {
      let r = targetR + dr, c = targetC + dc;
      while (inside(r,c)) {
        const piece = b[r][c];
        if (piece) {
          if (colorOf(piece) === byColor && allowed.includes(typeOf(piece))) return true;
          break;
        }
        r += dr; c += dc;
      }
    }
    return false;
  }

  function inCheck(pos, color) {
    const king = findKing(pos, color);
    return !king || attacked(pos, king.r, king.c, opposite(color));
  }

  function applyMove(pos, move) {
    const next = copyPosition(pos);
    const b = next.board;
    const piece = b[move.fr][move.fc];
    const target = b[move.tr][move.tc];
    const color = colorOf(piece);
    b[move.fr][move.fc] = null;
    if (move.flag === 'e') b[move.fr][move.tc] = null;
    if (move.flag === 'k') {
      b[move.tr][move.tc] = piece;
      b[move.fr][7] = null;
      b[move.fr][5] = color === 'w' ? 'R' : 'r';
    } else if (move.flag === 'q') {
      b[move.tr][move.tc] = piece;
      b[move.fr][0] = null;
      b[move.fr][3] = color === 'w' ? 'R' : 'r';
    } else {
      b[move.tr][move.tc] = move.promotion ? (color === 'w' ? move.promotion.toUpperCase() : move.promotion) : piece;
    }

    let rights = next.castling;
    if (piece === 'K') rights = rights.replace(/[KQ]/g, '');
    if (piece === 'k') rights = rights.replace(/[kq]/g, '');
    const rookRights = { a1: 'Q', h1: 'K', a8: 'q', h8: 'k' };
    const from = toSquare(move.fr, move.fc), to = toSquare(move.tr, move.tc);
    if (typeOf(piece) === 'r' && rookRights[from]) rights = rights.replace(rookRights[from], '');
    if (target && typeOf(target) === 'r' && rookRights[to]) rights = rights.replace(rookRights[to], '');
    next.castling = rights;
    next.ep = typeOf(piece) === 'p' && Math.abs(move.tr - move.fr) === 2 ? { r: (move.tr + move.fr) / 2, c: move.fc } : null;
    next.half = typeOf(piece) === 'p' || target || move.flag === 'e' ? 0 : next.half + 1;
    if (color === 'b') next.full++;
    next.turn = opposite(color);
    return next;
  }

  function moveObject(pos, raw) {
    const piece = pos.board[raw.fr][raw.fc];
    const target = pos.board[raw.tr][raw.tc];
    return {
      color: pos.turn,
      from: toSquare(raw.fr, raw.fc), to: toSquare(raw.tr, raw.tc),
      piece: typeOf(piece),
      ...(target ? { captured: typeOf(target) } : {}),
      ...(raw.promotion ? { promotion: raw.promotion } : {}),
      flags: raw.flag || (target ? 'c' : 'n')
    };
  }

  function pseudoMoves(pos, fromSquareName) {
    const out = [], side = pos.turn, b = pos.board;
    const maybeAdd = (fr, fc, tr, tc, flag = '', promotion = null) => {
      if (!inside(tr,tc)) return;
      const target = b[tr][tc];
      if (target && colorOf(target) === side) return;
      if (target && typeOf(target) === 'k') return;
      out.push({ fr, fc, tr, tc, flag, promotion });
    };
    for (let fr = 0; fr < 8; fr++) for (let fc = 0; fc < 8; fc++) {
      const piece = b[fr][fc];
      if (!piece || colorOf(piece) !== side) continue;
      if (fromSquareName && toSquare(fr,fc) !== fromSquareName) continue;
      const type = typeOf(piece);
      if (type === 'p') {
        const dir = side === 'w' ? -1 : 1;
        const startRow = side === 'w' ? 6 : 1;
        const lastRow = side === 'w' ? 0 : 7;
        const one = fr + dir;
        if (inside(one,fc) && !b[one][fc]) {
          if (one === lastRow) PROMOTIONS.forEach(p => maybeAdd(fr,fc,one,fc,'p',p));
          else {
            maybeAdd(fr,fc,one,fc);
            const two = fr + 2*dir;
            if (fr === startRow && !b[two][fc]) maybeAdd(fr,fc,two,fc,'b');
          }
        }
        for (const dc of [-1,1]) {
          const tr = fr + dir, tc = fc + dc;
          if (!inside(tr,tc)) continue;
          if (b[tr][tc] && colorOf(b[tr][tc]) === opposite(side) && typeOf(b[tr][tc]) !== 'k') {
            if (tr === lastRow) PROMOTIONS.forEach(p => maybeAdd(fr,fc,tr,tc,'p'+ 'c',p));
            else maybeAdd(fr,fc,tr,tc,'c');
          } else if (pos.ep && pos.ep.r === tr && pos.ep.c === tc) {
            maybeAdd(fr,fc,tr,tc,'e');
          }
        }
      } else if (type === 'n') {
        for (const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) maybeAdd(fr,fc,fr+dr,fc+dc);
      } else if (type === 'k') {
        for (let dr=-1;dr<=1;dr++) for (let dc=-1;dc<=1;dc++) if (dr||dc) maybeAdd(fr,fc,fr+dr,fc+dc);
        const home = side === 'w' ? 7 : 0;
        const kingChar = side === 'w' ? 'K' : 'k';
        const rookChar = side === 'w' ? 'R' : 'r';
        const canKing = pos.castling.includes(side === 'w' ? 'K' : 'k');
        const canQueen = pos.castling.includes(side === 'w' ? 'Q' : 'q');
        if (fr === home && fc === 4 && piece === kingChar && !inCheck(pos,side)) {
          if (canKing && b[home][5] === null && b[home][6] === null && b[home][7] === rookChar &&
              !attacked(pos,home,5,opposite(side)) && !attacked(pos,home,6,opposite(side))) maybeAdd(fr,fc,home,6,'k');
          if (canQueen && b[home][1] === null && b[home][2] === null && b[home][3] === null && b[home][0] === rookChar &&
              !attacked(pos,home,3,opposite(side)) && !attacked(pos,home,2,opposite(side))) maybeAdd(fr,fc,home,2,'q');
        }
      } else {
        const dirs = type === 'b' ? [[-1,-1],[-1,1],[1,-1],[1,1]] :
          type === 'r' ? [[-1,0],[1,0],[0,-1],[0,1]] :
          [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
        for (const [dr,dc] of dirs) {
          let tr=fr+dr, tc=fc+dc;
          while (inside(tr,tc)) {
            if (b[tr][tc] && colorOf(b[tr][tc]) === side) break;
            if (b[tr][tc] && typeOf(b[tr][tc]) === 'k') break;
            maybeAdd(fr,fc,tr,tc);
            if (b[tr][tc]) break;
            tr+=dr; tc+=dc;
          }
        }
      }
    }
    return out;
  }

  function legalMoves(pos, fromSquareName) {
    const moves = pseudoMoves(pos, fromSquareName);
    return moves.filter(move => !inCheck(applyMove(pos,move),pos.turn));
  }

  function fenOf(pos) {
    const ranks = pos.board.map(row => {
      let output = '', empty = 0;
      for (const piece of row) {
        if (!piece) empty++;
        else { if (empty) output += empty; empty = 0; output += piece; }
      }
      if (empty) output += empty;
      return output;
    }).join('/');
    const castle = pos.castling || '-';
    const ep = pos.ep ? toSquare(pos.ep.r,pos.ep.c) : '-';
    return `${ranks} ${pos.turn} ${castle} ${ep} ${pos.half} ${pos.full}`;
  }

  function Chess(fen) {
    if (!(this instanceof Chess)) return new Chess(fen);
    this._position = parseFen(fen || START_FEN);
  }
  Chess.prototype.fen = function () { return fenOf(this._position); };
  Chess.prototype.turn = function () { return this._position.turn; };
  Chess.prototype.board = function () {
    return this._position.board.map(row => row.map(piece => piece ? { type: typeOf(piece), color: colorOf(piece) } : null));
  };
  Chess.prototype.get = function (square) {
    const p = fromSquare(square);
    if (!p) return null;
    const piece = this._position.board[p.r][p.c];
    return piece ? { type: typeOf(piece), color: colorOf(piece) } : null;
  };
  Chess.prototype.moves = function (options = {}) {
    const raw = legalMoves(this._position, options.square);
    const verbose = options.verbose === true;
    if (verbose) return raw.map(move => moveObject(this._position,move));
    return raw.map(move => `${move.from || toSquare(move.fr,move.fc)}${toSquare(move.tr,move.tc)}`);
  };
  Chess.prototype.move = function (input) {
    if (!input || typeof input !== 'object') return null;
    const from = fromSquare(input.from), to = fromSquare(input.to);
    if (!from || !to) return null;
    const candidates = legalMoves(this._position).filter(move => move.fr === from.r && move.fc === from.c && move.tr === to.r && move.tc === to.c);
    if (!candidates.length) return null;
    let selected = candidates.find(move => move.promotion === (input.promotion || 'q')) || candidates.find(move => !move.promotion);
    if (!selected) return null;
    const result = moveObject(this._position,selected);
    this._position = applyMove(this._position,selected);
    return result;
  };
  Chess.prototype.in_check = function () { return inCheck(this._position,this._position.turn); };
  Chess.prototype.in_checkmate = function () { return this.in_check() && legalMoves(this._position).length === 0; };
  Chess.prototype.in_stalemate = function () { return !this.in_check() && legalMoves(this._position).length === 0; };

  root.Chess = Chess;
})(typeof window !== 'undefined' ? window : globalThis);
