'use client';

import '../azzar-ds.css';

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { dg } from '../format';
import { StFig } from '../St';
import { L, LEG, NODES, PIPES, type WfNode } from './data';

type NState = 'done' | 'hold' | 'run' | 'stop' | 'wait';

const ORD = ['brief', 'route', 'research', 'files', 'draftAR', 'draftEN', 'cost', 'review', 'approval', 'output', 'ret'];
const GAPS = [150, 170, 260, 200, 190, 200];
const NODE_W = 320;

const G: Record<string, string> = {
  approval: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-5"/>',
  brief: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h6"/>',
  cost: '<path d="M4 5h16l-6 7v7l-4-2v-5z"/>',
  draft: '<path d="M7 3h10v14H7z"/><path d="M10 7h4M10 10h4M4 20h14"/>',
  files: '<path d="M5 8h14v12H5z"/><path d="M8 5h8M10 2.5h4"/>',
  folder: '<path d="M3 7h7l2 2h9v10H3z"/><path d="M7 13h10"/>',
  output: '<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M9 6v12"/>',
  research: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',
  ret: '<path d="M9 7L4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 5 5"/>',
  review: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M8 12l3 3 5-6"/>',
  route: '<path d="M4 12h6M10 12l8-6M10 12l8 6M18 6v0M18 18v0"/><path d="M15 4h4v4M15 16h4v4"/>',
};

const FIG_OF: Record<NState, string> = {
  done: 'accepted',
  hold: 'approval',
  run: 'progress',
  stop: 'stopped',
  wait: 'created',
};

const byId: Record<string, WfNode> = {};
NODES.forEach((n) => {
  byId[n.id] = n;
});

const portSide = (n: WfNode): Record<string, string> => {
  const m: Record<string, string> = {};
  n.ins.forEach((p) => (m[p[0]] = p[3] || 'l'));
  n.outs.forEach((p) => (m[p[0]] = p[3] || 'r'));
  return m;
};
const SIDES: Record<string, Record<string, string>> = {};
NODES.forEach((n) => (SIDES[n.id] = portSide(n)));

const PIPE_KIND = PIPES.map((p) => {
  const n = byId[p.from[0]];
  const out = n.outs.find((o) => o[0] === p.from[1]);
  return out ? out[2] : 'text';
});

interface Pt {
  x: number;
  y: number;
}
interface Anchor extends Pt {
  out: number;
}

const shapePath = (w: number, h: number) => {
  const r = 10;
  return `M${r} 0H${w - r}Q${w} 0 ${w} ${r}V${h - r}Q${w} ${h} ${w - r} ${h}H${r}Q0 ${h} 0 ${h - r}V${r}Q0 0 ${r} 0Z`;
};

const RR = 46;
const rpath = (P: Pt[]): string => {
  let d = `M${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1];
    const b = P[i];
    const c = P[i + 1];
    const l1 = Math.hypot(b.x - a.x, b.y - a.y);
    const l2 = Math.hypot(c.x - b.x, c.y - b.y);
    if (l1 < 0.5 || l2 < 0.5) continue;
    const ux = (b.x - a.x) / l1;
    const uy = (b.y - a.y) / l1;
    const vx = (c.x - b.x) / l2;
    const vy = (c.y - b.y) / l2;
    if (Math.abs(ux * vy - uy * vx) < 0.01) continue;
    const r = Math.min(RR, i === 1 ? l1 - 1 : l1 / 2, i === P.length - 2 ? l2 - 1 : l2 / 2);
    const sx = b.x - ux * r;
    const sy = b.y - uy * r;
    const ex = b.x + vx * r;
    const ey = b.y + vy * r;
    const k = 0.6;
    d += `L${sx.toFixed(1)} ${sy.toFixed(1)}C${(sx + ux * r * k).toFixed(1)} ${(sy + uy * r * k).toFixed(1)} ${(ex - vx * r * k).toFixed(1)} ${(ey - vy * r * k).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }
  const last = P[P.length - 1];
  return `${d}L${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
};

const segX = (p1: Pt, p2: Pt, p3: Pt, p4: Pt) => {
  const o = (a: Pt, b: Pt, c: Pt) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const d1 = o(p3, p4, p1);
  const d2 = o(p3, p4, p2);
  const d3 = o(p1, p2, p3);
  const d4 = o(p1, p2, p4);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
};
const polyX = (A: Pt[], B: Pt[]) => {
  let n = 0;
  for (let i = 0; i < A.length - 1; i++)
    for (let j = 0; j < B.length - 1; j++) if (segX(A[i], A[i + 1], B[j], B[j + 1])) n++;
  return n;
};
const perms = (a: number[]): number[][] => {
  if (a.length < 2) return [a];
  const out: number[][] = [];
  a.forEach((x, i) => {
    perms(a.filter((_, j) => j !== i)).forEach((r) => out.push([x, ...r]));
  });
  return out;
};

interface Pos {
  h: number;
  x: number;
  y: number;
}

const AzzarWorkflow = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const t = useCallback(
    (k: string) => {
      const v = (L as Record<string, readonly [string, string]>)[`wf.${k}`];
      return v ? (ar ? v[1] : v[0]) : k;
    },
    [ar],
  );
  const pick = (p: readonly [string, string]) => (ar ? p[1] : p[0]);

  const RM = useMemo(
    () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  const [st, setSt] = useState<Record<string, NState>>(() => {
    const m: Record<string, NState> = {};
    NODES.forEach((n) => (m[n.id] = 'done'));
    m.approval = 'hold';
    m.output = 'wait';
    m.ret = 'wait';
    return m;
  });
  const [sel, setSel] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const [rejOpen, setRejOpen] = useState(false);
  const [rejTxt, setRejTxt] = useState('');
  const [rejErr, setRejErr] = useState(false);
  const [toast, setToast] = useState('');
  const [pos, setPos] = useState<Record<string, Pos>>({});
  const [ports, setPorts] = useState<Record<string, Record<string, number>>>({});
  const [pipeDs, setPipeDs] = useState<string[]>([]);
  const [view, setViewState] = useState({ x: 24, y: 24, s: 1 });
  const [stageSize, setStageSize] = useState({ h: 600, w: 800 });
  const [anim, setAnim] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pipeRefs = useRef<(SVGGElement | null)[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const raf = useRef(0);
  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const W = useRef(3520);
  const H = useRef(1500);

  const stRef = useRef(st);
  stRef.current = st;
  const selRef = useRef(sel);
  selRef.current = sel;
  const hovRef = useRef(hov);
  hovRef.current = hov;
  const posRef = useRef(pos);
  posRef.current = pos;
  const portsRef = useRef(ports);
  portsRef.current = ports;
  const viewRef = useRef(view);
  viewRef.current = view;
  const arRef = useRef(ar);
  arRef.current = ar;
  const pipeDsRef = useRef(pipeDs);
  pipeDsRef.current = pipeDs;
  const stageSizeRef = useRef(stageSize);
  stageSizeRef.current = stageSize;

  const later = useCallback((f: () => void, ms: number) => {
    timers.current.push(setTimeout(f, ms));
  }, []);
  const clearT = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastT.current) clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(''), 1800);
  }, []);

  const anchor = useCallback(
    (n: WfNode, pid: string): Anchor => {
      const start = SIDES[n.id][pid] === 'l';
      const left = start !== arRef.current;
      const p = posRef.current[n.id] || { h: 360, x: 0, y: n.y };
      const py = portsRef.current[n.id]?.[pid] ?? 30;
      return { out: left ? -1 : 1, x: left ? p.x : p.x + n.w, y: p.y + py };
    },
    [],
  );

  const pstate = useCallback((p: (typeof PIPES)[number]): 'done' | 'idle' | 'live' => {
    const s = stRef.current;
    const a = s[p.from[0]];
    const b = s[p.to[0]];
    if (p.cond === 'ap' && s.approval !== 'done') return 'idle';
    if (p.cond === 'rj' && s.approval !== 'stop') return 'idle';
    if (p.cond === 'rj') return b === 'run' ? 'live' : b === 'done' ? 'done' : 'idle';
    if (a === 'done' && b === 'done') return 'done';
    if (a === 'done' && (b === 'run' || b === 'hold')) return 'live';
    return 'idle';
  }, []);

  const routePipes = useCallback(() => {
    const zs: Record<number, { a: Anchor; b: Anchor; d?: string; gap: number; i: number; pl?: Pt[] }[]> = {};
    PIPES.forEach((p, i) => {
      const a = anchor(byId[p.from[0]], p.from[1]);
      const b = anchor(byId[p.to[0]], p.to[1]);
      (zs[p.gap] = zs[p.gap] || []).push({ a, b, gap: p.gap, i });
    });
    const ds: string[] = Array.from({ length: PIPES.length }).fill('') as string[];
    const ext = (cn: number) => {
      let lo = 1e9;
      let hi = -1e9;
      NODES.forEach((n) => {
        if (n.c === cn) {
          const p = posRef.current[n.id];
          if (!p) return;
          lo = Math.min(lo, p.x);
          hi = Math.max(hi, p.x + n.w);
        }
      });
      return { hi, lo };
    };
    Object.keys(zs).forEach((g) => {
      const ps = zs[+g].slice().sort((x, y) => x.a.y + x.b.y - (y.a.y + y.b.y));
      const e1 = ext(+g);
      const e2 = ext(+g + 1);
      let lo: number;
      let hi: number;
      if (e1.lo < e2.lo) {
        lo = e1.hi;
        hi = e2.lo;
      } else {
        lo = e2.hi;
        hi = e1.lo;
      }
      if (hi - lo < 60) {
        const mid = (hi + lo) / 2;
        lo = mid - 30;
        hi = mid + 30;
      }
      const k = ps.length;
      const m = Math.min(46, (hi - lo) / 2);
      const xs: number[] = [];
      for (let i = 0; i < k; i++) xs.push(k === 1 ? (lo + hi) / 2 : lo + m + ((hi - lo - 2 * m) * i) / (k - 1));
      let best: number[] | null = null;
      let bc = 1e9;
      perms(ps.map((_, i) => i)).forEach((pm) => {
        const pl = ps.map((p, i) => {
          const x = xs[pm[i]];
          return [p.a, { x, y: p.a.y }, { x, y: p.b.y }, p.b];
        });
        let c = 0;
        for (let a = 0; a < pl.length; a++) for (let b = a + 1; b < pl.length; b++) c += polyX(pl[a], pl[b]);
        if (c < bc) {
          bc = c;
          best = pm;
        }
      });
      ps.forEach((p, i) => {
        const x = xs[(best as number[])[i]];
        ds[p.i] = rpath([p.a, { x, y: p.a.y }, { x, y: p.b.y }, p.b]);
      });
    });
    setPipeDs(ds);
  }, [anchor]);

  const anyLive = useCallback(() => {
    if (RM) return false;
    return PIPES.some((p) => pstate(p) === 'live') || !!(selRef.current || hovRef.current);
  }, [RM, pstate]);

  const drawRef = useRef<() => void>(() => {});
  drawRef.current = () => {
    const tm = performance.now() / 1000;
    PIPES.forEach((p, i) => {
      const g = pipeRefs.current[i];
      const d = pipeDsRef.current[i];
      if (!g || !d) return;
      const ps = g.querySelectorAll('path');
      const s = pstate(p);
      for (let j = 0; j < 4; j++) ps[j].setAttribute('d', d);
      const hl = g.classList.contains('hl');
      let lb = g.querySelector('.lb') as SVGGElement | null;
      if (hl) {
        const co = ps[2] as SVGPathElement;
        const len = co.getTotalLength();
        const mp = co.getPointAtLength(len * 0.5);
        if (!lb) {
          lb = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          lb.setAttribute('class', 'lb');
          lb.innerHTML = '<rect/><text/>';
          g.appendChild(lb);
        }
        const tx = lb.querySelector('text')!;
        const lab = t(`c.${PIPE_KIND[i]}`);
        if (tx.textContent !== lab) {
          tx.textContent = lab;
          const wd = lab.length * 7.6 + 22;
          const rc = lb.querySelector('rect')!;
          rc.setAttribute('x', String(-wd / 2));
          rc.setAttribute('width', String(wd));
          rc.setAttribute('y', '-12');
          rc.setAttribute('height', '24');
          rc.setAttribute('rx', '4');
        }
        lb.setAttribute('transform', `translate(${mp.x.toFixed(1)} ${(mp.y - 22).toFixed(1)})`);
        lb.style.display = 'block';
      } else if (lb) {
        lb.style.display = 'none';
      }
      if ((s === 'live' || hl) && !RM) {
        const co = ps[2] as SVGPathElement;
        const len = co.getTotalLength();
        for (let q = 0; q < 3; q++) {
          const u = (tm * 0.22 + q / 3 + i * 0.13) % 1;
          const pt = co.getPointAtLength(u * len);
          const p2 = co.getPointAtLength(Math.min(len, u * len + 3));
          const ang = (Math.atan2(p2.y - pt.y, p2.x - pt.x) * 180) / Math.PI;
          const pk = ps[4 + q] as SVGPathElement;
          pk.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
          pk.style.display = 'block';
        }
      } else {
        for (let z = 4; z < 7; z++) (ps[z] as SVGPathElement).style.display = 'none';
      }
    });
  };

  const calm = useRef(0);
  const kick = useCallback(() => {
    calm.current = 0;
    routePipes();
    if (RM) return;
    if (!raf.current) {
      const tick = () => {
        raf.current = 0;
        drawRef.current();
        if (anyLive()) calm.current = 0;
        else calm.current++;
        if (calm.current < 25) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }
  }, [RM, anyLive, routePipes]);

  useEffect(
    () => () => {
      clearT();
      if (raf.current) cancelAnimationFrame(raf.current);
      if (toastT.current) clearTimeout(toastT.current);
    },
    [clearT],
  );

  const setView = useCallback(
    (x: number, y: number, s: number, animate = false) => {
      if (animate && !RM) {
        setAnim(true);
        setTimeout(() => setAnim(false), 420);
      }
      setViewState({ s, x, y });
    },
    [RM],
  );

  const zoomAt = useCallback(
    (cx: number, cy: number, f: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const v = viewRef.current;
      const ns = Math.max(0.2, Math.min(1.6, v.s * f));
      const k = ns / v.s;
      const px = cx - r.left;
      const py = cy - r.top;
      setViewState({ s: ns, x: px - (px - v.x) * k, y: py - (py - v.y) * k });
    },
    [],
  );

  const fit = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const s = Math.min(r.width / (W.current + 60), r.height / (H.current + 60));
    setView((r.width - W.current * s) / 2, (r.height - H.current * s) / 2, s, true);
  }, [setView]);

  const goHome = useCallback(
    (animate = true) => {
      const stage = stageRef.current;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const s = 1;
      const cy = 300;
      const x = arRef.current ? r.width - W.current * s - 24 : 24;
      setView(x, r.height / 2 - cy * s, s, animate);
    },
    [setView],
  );

  const rel = useCallback((id: string | null) => {
    const s: Record<string, boolean> = {};
    if (id) {
      s[id] = true;
      PIPES.forEach((p) => {
        if (p.from[0] === id) s[p.to[0]] = true;
        if (p.to[0] === id) s[p.from[0]] = true;
      });
    }
    return s;
  }, []);

  const flyTo = useCallback(
    (ids: string[]) => {
      const stage = stageRef.current;
      if (!stage || !ids.length) return;
      const r = stage.getBoundingClientRect();
      let x0 = 1e9;
      let y0 = 1e9;
      let x1 = -1e9;
      let y1 = -1e9;
      ids.forEach((id) => {
        const n = byId[id];
        const p = posRef.current[id];
        if (!p) return;
        x0 = Math.min(x0, p.x);
        y0 = Math.min(y0, p.y);
        x1 = Math.max(x1, p.x + n.w);
        y1 = Math.max(y1, p.y + (p.h || 240));
      });
      let s = Math.min(1, r.width / (x1 - x0 + 140), r.height / (y1 - y0 + 100));
      if (s < 0.8 && selRef.current) {
        const n = byId[selRef.current];
        const p = posRef.current[selRef.current];
        const cx = p.x + n.w / 2;
        const cy = p.y + (p.h || 240) / 2;
        s = Math.max(0.8, Math.min(0.9, r.height / ((p.h || 240) + 120)));
        setView(r.width / 2 - cx * s, r.height / 2 - cy * s, s, true);
        return;
      }
      setView(r.width / 2 - ((x0 + x1) / 2) * s, r.height / 2 - ((y0 + y1) / 2) * s, s, true);
    },
    [setView],
  );

  const select = useCallback(
    (id: string | null, noFly = false) => {
      const next = id && selRef.current === id ? null : id;
      setSel(next);
      if (next && !noFly) setTimeout(() => flyTo(Object.keys(rel(next))), 30);
    },
    [flyTo, rel],
  );

  const step = useCallback(
    (d: number) => {
      const cur = selRef.current;
      let i = cur ? ORD.indexOf(cur) : d > 0 ? -1 : ORD.length;
      i = Math.max(0, Math.min(ORD.length - 1, i + d));
      if (ORD[i] !== cur) {
        setSel(null);
        setTimeout(() => select(ORD[i]), 0);
      }
    },
    [select],
  );

  // Measure node heights and arrange columns after first paint and on language change.
  useLayoutEffect(() => {
    const heights: Record<string, number> = {};
    NODES.forEach((n) => {
      const el = nodeRefs.current[n.id];
      heights[n.id] = el ? el.offsetHeight : 360;
    });
    const cols: Record<number, WfNode[]> = {};
    NODES.forEach((n) => {
      if (n.id !== 'ret') (cols[n.c] = cols[n.c] || []).push(n);
    });
    const COLX: number[] = [];
    let x = 40;
    for (let i = 0; i < 7; i++) {
      COLX[i] = x;
      x += NODE_W + (GAPS[i] || 0);
    }
    W.current = COLX[6] + NODE_W + 40;
    const VG = 64;
    let bandH = 0;
    const colH: Record<number, number> = {};
    Object.keys(cols).forEach((k) => {
      const list = cols[+k];
      const h = list.reduce((acc, n) => acc + heights[n.id], 0) + VG * (list.length - 1);
      colH[+k] = h;
      bandH = Math.max(bandH, h);
    });
    const top = 40;
    const next: Record<string, Pos> = {};
    Object.keys(cols).forEach((k) => {
      let y = top + (bandH - colH[+k]) / 2;
      cols[+k]
        .slice()
        .sort((a, b) => a.y - b.y)
        .forEach((n) => {
          next[n.id] = { h: heights[n.id], x: COLX[n.c], y: Math.round(y) };
          y += heights[n.id] + VG;
        });
    });
    const retH = heights.ret;
    next.ret = { h: retH, x: COLX[byId.ret.c], y: Math.round(top + bandH + 90) };
    H.current = next.ret.y + retH + 50;
    if (ar) {
      Object.keys(next).forEach((id) => {
        next[id] = { ...next[id], x: W.current - next[id].x - byId[id].w };
      });
    }
    setPos(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ar]);

  // Measure port offsets once positions exist.
  useLayoutEffect(() => {
    if (!Object.keys(pos).length) return;
    const m: Record<string, Record<string, number>> = {};
    NODES.forEach((n) => {
      const el = nodeRefs.current[n.id];
      if (!el) return;
      m[n.id] = {};
      el.querySelectorAll<HTMLElement>('.pt').forEach((pt) => {
        const pid = pt.dataset.p;
        if (!pid) return;
        const pr = pt.offsetParent as HTMLElement | null;
        m[n.id][pid] = (pr ? pr.offsetTop : 0) + pt.offsetTop + pt.offsetHeight / 2;
      });
    });
    setPorts(m);
  }, [pos]);

  // Route pipes once ports are known.
  useEffect(() => {
    if (!Object.keys(ports).length) return;
    kick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ports]);

  // Stage size tracking.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const update = () => {
      const r = stage.getBoundingClientRect();
      setStageSize({ h: r.height, w: r.width });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // Fit once pipes are first routed.
  const fitted = useRef(false);
  useEffect(() => {
    if (!fitted.current && pipeDs.length) {
      fitted.current = true;
      fit();
    }
  }, [pipeDs, fit]);

  // Redraw when states change.
  useEffect(() => {
    drawRef.current();
  }, [st, sel, hov, pipeDs]);

  // Pointer interactions: drag node by head, pan on background, pinch zoom.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let drag: { moved: boolean; n: WfNode; px: number; py: number; sx: number; sy: number } | null = null;
    let pan: { sx: number; sy: number; vx: number; vy: number } | null = null;
    const ptrs: Record<number, { x: number; y: number }> = {};
    let pd0 = 0;
    let ps0 = 1;

    const down = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      const ks = Object.keys(ptrs);
      if (ks.length === 2) {
        const a = ptrs[+ks[0]];
        const b = ptrs[+ks[1]];
        pd0 = Math.hypot(a.x - b.x, a.y - b.y);
        ps0 = viewRef.current.s;
        drag = null;
        pan = null;
        return;
      }
      if (target.closest('button,input,textarea,.wf-ui,a')) return;
      const nd = target.closest('.wf-node') as HTMLElement | null;
      if (nd && target.closest('.wf-head')) {
        const n = byId[nd.dataset.id!];
        const p = posRef.current[n.id];
        drag = { moved: false, n, px: p.x, py: p.y, sx: e.clientX, sy: e.clientY };
        nd.classList.add('is-drag');
      } else if (!nd) {
        pan = { sx: e.clientX, sy: e.clientY, vx: viewRef.current.x, vy: viewRef.current.y };
        stage.classList.add('is-pan');
      } else {
        return;
      }
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
    };
    const move = (e: PointerEvent) => {
      if (ptrs[e.pointerId]) {
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        const ks = Object.keys(ptrs);
        if (ks.length === 2 && pd0) {
          const a = ptrs[+ks[0]];
          const b = ptrs[+ks[1]];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, Math.max(0.2, Math.min(1.6, (ps0 * d) / pd0)) / viewRef.current.s);
          return;
        }
      }
      if (drag) {
        const dx = (e.clientX - drag.sx) / viewRef.current.s;
        const dy = (e.clientY - drag.sy) / viewRef.current.s;
        if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
        const nx = Math.round(drag.px + dx);
        const ny = Math.round(drag.py + dy);
        setPos((prev) => ({ ...prev, [drag!.n.id]: { ...prev[drag!.n.id], x: nx, y: ny } }));
      } else if (pan) {
        setViewState({ s: viewRef.current.s, x: pan.vx + e.clientX - pan.sx, y: pan.vy + e.clientY - pan.sy });
      }
    };
    const up = (e: PointerEvent) => {
      delete ptrs[e.pointerId];
      pd0 = 0;
      if (drag) {
        const el = nodeRefs.current[drag.n.id];
        el?.classList.remove('is-drag');
        if (!drag.moved) select(drag.n.id);
        drag = null;
      }
      pan = null;
      stage.classList.remove('is-pan');
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else {
        const v = viewRef.current;
        setViewState({ s: v.s, x: v.x - (e.deltaX || e.deltaY), y: v.y - (e.deltaX ? e.deltaY : 0) });
      }
    };
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', wheel, { passive: false });
    return () => {
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', up);
      stage.removeEventListener('pointercancel', up);
      stage.removeEventListener('wheel', wheel);
    };
  }, [select, zoomAt]);

  // Keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest && target.closest('textarea,input')) return;
      const k = e.key;
      if (k === 'Escape' && selRef.current) {
        select(selRef.current, true);
        fit();
      } else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'n') {
        e.preventDefault();
        step(arRef.current && k === 'ArrowRight' ? -1 : 1);
      } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'p') {
        e.preventDefault();
        step(arRef.current && k === 'ArrowLeft' ? 1 : -1);
      } else if (k === 'f') {
        fit();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [fit, select, step]);

  const refresh = useCallback(
    (updater: (prev: Record<string, NState>) => Record<string, NState>) => {
      setSt((prev) => ({ ...updater(prev) }));
      setTimeout(() => kick(), 30);
    },
    [kick],
  );

  const replay = useCallback(() => {
    clearT();
    setRejOpen(false);
    const empty: Record<string, NState> = {};
    NODES.forEach((n) => (empty[n.id] = 'wait'));
    setSt({ ...empty });
    const stages = [['brief'], ['route'], ['research', 'files'], ['draftAR', 'draftEN'], ['review', 'cost'], ['approval']];
    let i = 0;
    const next = () => {
      if (i >= stages.length) return;
      const cur = stages[i];
      setSt((prev) => {
        const m = { ...prev };
        cur.forEach((id) => (m[id] = 'run'));
        return m;
      });
      later(() => {
        setSt((prev) => {
          const m = { ...prev };
          cur.forEach((id) => (m[id] = id === 'approval' ? 'hold' : 'done'));
          return m;
        });
        setTimeout(() => kick(), 30);
        i++;
        later(next, 250);
      }, 1500);
    };
    next();
    setTimeout(() => kick(), 30);
  }, [clearT, kick, later]);

  const reset = useCallback(() => {
    clearT();
    setRejOpen(false);
    setRejTxt('');
    const m: Record<string, NState> = {};
    NODES.forEach((n) => (m[n.id] = 'done'));
    m.approval = 'hold';
    m.output = 'wait';
    m.ret = 'wait';
    setSt(m);
    setTimeout(() => kick(), 30);
  }, [clearT, kick]);

  const approve = useCallback(() => {
    refresh((prev) => ({ ...prev, approval: 'done', output: 'run' }));
    later(() => {
      refresh((prev) => ({ ...prev, output: 'done' }));
      showToast(t('toastOk'));
    }, 1600);
  }, [later, refresh, showToast, t]);

  const rejectConfirm = useCallback(() => {
    if (!rejTxt.trim()) {
      setRejErr(true);
      return;
    }
    refresh((prev) => ({ ...prev, approval: 'stop', ret: 'run' }));
    later(() => refresh((prev) => ({ ...prev, ret: 'done' })), 1500);
  }, [later, refresh, rejTxt]);

  const focusId = sel || hov;
  const relMap = rel(focusId);
  const stateText = st.output === 'done' ? t('stOut') : st.approval === 'stop' ? t('stRej') : st.approval === 'hold' ? t('stHold') : t('stRun');

  const renderPort = (n: WfNode, p: [string, readonly [string, string], string, string?], io: 'in' | 'out') => {
    const sd = SIDES[n.id][p[0]];
    const flip = (io === 'in' && sd === 'r') || (io === 'out' && sd === 'l');
    return (
      <span key={p[0]} style={{ alignItems: 'center', display: 'inline-flex', gap: 6, minWidth: 0 }}>
        <span className={`pt ${sd}${flip ? ' fl' : ''}`} data-c={p[2]} data-p={p[0]}>
          <svg viewBox="0 0 12 14">
            <path d="M1 1.5L10 7L1 12.5Z" />
          </svg>
        </span>
        <span className="pl">{pick(p[1])}</span>
      </span>
    );
  };

  const renderNode = (n: WfNode) => {
    const s = st[n.id];
    const p = pos[n.id] || { h: 360, x: 0, y: n.y };
    const Ls: [string, readonly [string, string], string, string?][] = [];
    const Rs: [string, readonly [string, string], string, string?][] = [];
    n.ins.forEach((pt) => (SIDES[n.id][pt[0]] === 'l' ? Ls : Rs).push(pt));
    n.outs.forEach((pt) => (SIDES[n.id][pt[0]] === 'l' ? Ls : Rs).push(pt));
    const pr = Math.max(Ls.length, Rs.length);
    const now = s === 'hold' || s === 'run';
    return (
      <div
        aria-label={`${pick(n.name)}, ${pick(n.desc)}`}
        aria-hidden={!pos[n.id]}
        className={`wf-node t-${n.t}${sel === n.id ? ' is-sel is-open' : ''}${relMap[n.id] ? ' rel' : ''}`}
        data-s={s}
        dir={ar ? 'rtl' : 'ltr'}
        key={`${n.id}-${ar ? 'ar' : 'en'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter') select(n.id);
        }}
        onMouseLeave={() => {
          if (hov === n.id) setHov(null);
        }}
        onMouseOver={() => {
          if (hov !== n.id) setHov(n.id);
        }}
        ref={(el) => {
          nodeRefs.current[n.id] = el;
        }}
        role="group"
        style={{ left: p.x, top: p.y, visibility: pos[n.id] ? 'visible' : 'hidden', width: n.w }}
        tabIndex={0}
      >
        <svg
          className="wf-shape"
          height={p.h}
          style={{ transform: `scaleX(${ar ? -1 : 1})` }}
          viewBox={`0 0 ${n.w} ${p.h}`}
          width={n.w}
        >
          <path className="m" d={shapePath(n.w, p.h)} />
        </svg>
        <div className="wf-in">
          <div className="wf-head">
            <span className="sn">{dg(ORD.indexOf(n.id) + 1, ar)}</span>
            <svg
              className="gl"
              dangerouslySetInnerHTML={{ __html: G[n.t] || G.brief }}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            />
            <span className="nm">{pick(n.name)}</span>
            {now ? <span className="now">{t(s === 'hold' ? 'nowHold' : 'nowRun')}</span> : <span className="tg">{pick(n.tag)}</span>}
          </div>
          {pr > 0 ? (
            <div className="ports">
              {Array.from({ length: pr }).map((_, i) => (
                <div className="pr" key={i}>
                  <div className="pi">{Ls[i] ? renderPort(n, Ls[i], n.ins.includes(Ls[i]) ? 'in' : 'out') : null}</div>
                  <div className="po">{Rs[i] ? renderPort(n, Rs[i], n.ins.includes(Rs[i]) ? 'in' : 'out') : null}</div>
                </div>
              ))}
            </div>
          ) : null}
          <div className="rws">
            {n.rows.map((r, i) => (
              <div className="rw" key={i}>
                <span className="lb">{pick(r[0])}</span>
                <span className="vl">{pick(r[1])}</span>
              </div>
            ))}
          </div>
          {n.res ? <div className="res">{pick(n.res)}</div> : null}
          {n.id === 'approval' ? (
            <>
              <p className="ask">
                {s === 'hold' ? t('ask') : t(s === 'done' ? 'apprDone' : s === 'stop' ? 'rejDone' : 'ask')}
              </p>
              {s === 'hold' ? (
                rejOpen ? (
                  <>
                    <textarea
                      aria-label={t('reasonPh')}
                      className="ds-textarea wf-ta"
                      onChange={(e) => {
                        setRejTxt(e.target.value);
                        setRejErr(false);
                      }}
                      placeholder={t('reasonPh')}
                      rows={2}
                      value={rejTxt}
                    />
                    {rejErr ? <p className="wf-err">{t('reasonErr')}</p> : null}
                    <div className="btns">
                      <button className="ds-btn" onClick={rejectConfirm} style={{ height: 36, padding: '0 14px' }} type="button">
                        <span>{t('rejConfirm')}</span>
                      </button>
                      <button
                        className="ds-btn--ghost"
                        onClick={() => {
                          setRejOpen(false);
                          setRejTxt('');
                          setRejErr(false);
                        }}
                        style={{ height: 36, padding: '0 12px' }}
                        type="button"
                      >
                        <span>{t('cancel')}</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="btns">
                    <button className="ds-btn" onClick={approve} style={{ height: 36, padding: '0 18px' }} type="button">
                      <span>{t('approve')}</span>
                    </button>
                    <button className="ds-btn--ghost" onClick={() => setRejOpen(true)} style={{ height: 36, padding: '0 16px' }} type="button">
                      <span>{t('reject')}</span>
                    </button>
                  </div>
                )
              ) : null}
            </>
          ) : null}
          <div className="ft">
            <span className="sc">
              <StFig id={FIG_OF[s]} size={16} />
              <span>{t(`s.${s}`)}</span>
            </span>
            <span className="tm">{s === 'done' ? pick(n.time) : ''}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="wf-page ds-grain">
        <header className="wf-top">
          <div className="wf-top-l">
            <Link className="wf-back" to="/task">
              <svg
                className="i bk-ic"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                style={{ height: 13, width: 13 }}
                viewBox="0 0 24 24"
              >
                <path d="M15 6l-6 6 6 6" />
              </svg>
              <span>{t('back')}</span>
            </Link>
            <h1 className="wf-h1">{t('title')}</h1>
          </div>
          <div className="wf-top-r">
            <span className="wf-name">{t('name')}</span>
            <span className="wf-state">{stateText}</span>
          </div>
        </header>
        <div className="wf-pathrow">
          <div className="wf-railwrap">
            <span className="wf-cap">{t('path')}</span>
            <div className="wf-rail">
              {ORD.map((id, i) => (
                <button
                  aria-pressed={sel === id}
                  className="wf-chip"
                  key={id}
                  onClick={() => (sel === id ? select(id) : select(id))}
                  title={pick(byId[id].name)}
                  type="button"
                >
                  <b>{dg(i + 1, ar)}</b>
                  <StFig id={FIG_OF[st[id]]} size={13} />
                  <span>{pick(byId[id].name)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <section aria-label="Workflow canvas" className="wf-stage" ref={stageRef}>
          <svg aria-hidden="true" className="wf-grid">
            <defs>
              <pattern
                height="56"
                id="gpat"
                patternTransform={`translate(${view.x} ${view.y}) scale(${view.s})`}
                patternUnits="userSpaceOnUse"
                width="56"
              >
                <path d="M28 23V33M23 28H33" />
              </pattern>
            </defs>
            <rect fill="url(#gpat)" height="100%" width="100%" />
          </svg>
          <div
            className={`wf-world${anim ? ' anim' : ''}${sel ? ' focus' : ''}${!sel && hov ? ' peek' : ''}`}
            style={{
              height: H.current,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
              width: W.current,
            }}
          >
            <svg aria-hidden="true" className="wf-pipes" height={H.current} viewBox={`0 0 ${W.current} ${H.current}`} width={W.current}>
              {PIPES.map((p, i) => (
                <g
                  className={`pp${focusId && (p.from[0] === focusId || p.to[0] === focusId) ? ' hl' : ''}`}
                  data-k={PIPE_KIND[i]}
                  data-s={pstate(p)}
                  key={i}
                  ref={(el) => {
                    pipeRefs.current[i] = el;
                  }}
                >
                  <path className="cs" />
                  <path className="tb" />
                  <path className="co" />
                  <path className="fw" />
                  <path className="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z" />
                  <path className="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z" />
                  <path className="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z" />
                </g>
              ))}
            </svg>
            {NODES.map(renderNode)}
          </div>
        </section>
        <div className="wf-bar">
          <div className="wf-tools">
            <button
              aria-label={t('zout')}
              className="wf-tb"
              onClick={() => {
                const r = stageRef.current?.getBoundingClientRect();
                if (r) zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1 / 1.2);
              }}
              type="button"
            >
              <svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14" />
              </svg>
            </button>
            <span className="wf-zv">{Math.round(view.s * 100)}%</span>
            <button
              aria-label={t('zin')}
              className="wf-tb"
              onClick={() => {
                const r = stageRef.current?.getBoundingClientRect();
                if (r) zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1.2);
              }}
              type="button"
            >
              <svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button className="wf-tb" onClick={fit} type="button">
              {t('fit')}
            </button>
            <button className="wf-tb" onClick={() => goHome(true)} type="button">
              {t('home')}
            </button>
            <button className="wf-tb" onClick={() => step(-1)} type="button">
              {t('prev')}
            </button>
            <button className="wf-tb" onClick={() => step(1)} type="button">
              {t('next')}
            </button>
            <button className="wf-tb" onClick={replay} type="button">
              {t('replay')}
            </button>
            <button className="wf-tb" onClick={reset} type="button">
              {t('reset')}
            </button>
          </div>
          <div className="wf-legl">
            {LEG.map((c) => (
              <span className="lg" key={c}>
                <svg className="sw" data-k={c} height="10" viewBox="0 0 36 10" width="36">
                  <path d="M0 5H36" />
                </svg>
                <span>{t(`c.${c}`)}</span>
              </span>
            ))}
          </div>
          <div className="wf-mm">
            <svg preserveAspectRatio="xMidYMid meet" viewBox={`0 0 ${W.current} ${H.current}`}>
              {NODES.map((n) => {
                const p = pos[n.id];
                if (!p) return null;
                return <rect className={n.id === sel ? 'on' : undefined} height={p.h || 200} key={n.id} width={n.w} x={p.x} y={p.y} />;
              })}
              <rect
                className="vp"
                height={stageSize.h / view.s}
                width={stageSize.w / view.s}
                x={-view.x / view.s}
                y={-view.y / view.s}
              />
            </svg>
          </div>
        </div>
        <p className="wf-hint">{t('hint')}</p>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarWorkflow.displayName = 'AzzarWorkflow';

export default AzzarWorkflow;
