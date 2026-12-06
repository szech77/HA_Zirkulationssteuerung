/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Js(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const fe = {}, It = [], $t = () => {
}, dr = () => !1, Xn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), es = (e) => e.startsWith("onUpdate:"), Ie = Object.assign, hr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Pl = Object.prototype.hasOwnProperty, ne = (e, t) => Pl.call(e, t), q = Array.isArray, Et = (e) => jt(e) === "[object Map]", ft = (e) => jt(e) === "[object Set]", _i = (e) => jt(e) === "[object Date]", Ol = (e) => jt(e) === "[object RegExp]", se = (e) => typeof e == "function", de = (e) => typeof e == "string", et = (e) => typeof e == "symbol", ce = (e) => e !== null && typeof e == "object", pr = (e) => (ce(e) || se(e)) && se(e.then) && se(e.catch), gr = Object.prototype.toString, jt = (e) => gr.call(e), Nl = (e) => jt(e).slice(8, -1), mr = (e) => jt(e) === "[object Object]", Ys = (e) => de(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, mn = /* @__PURE__ */ Js(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Il = 1e4, ts = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > Il && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Dl = /-\w/g, Re = /* @__PURE__ */ ts((e) => e.replace(Dl, (t) => t.slice(1).toUpperCase())), Ll = /\B([A-Z])/g, Kt = /* @__PURE__ */ ts(
  (e) => e.replace(Ll, "-$1").toLowerCase()
), ns = /* @__PURE__ */ ts((e) => e.charAt(0).toUpperCase() + e.slice(1)), ps = /* @__PURE__ */ ts((e) => e ? `on${ns(e)}` : ""), Qe = (e, t) => !Object.is(e, t), en = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, yr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, On = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let wi;
const ss = () => wi || (wi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Dt(e) {
  if (q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = de(s) ? Hl(s) : Dt(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (de(e) || ce(e))
    return e;
}
const $l = /;(?![^(]*\))/g, Vl = /:([^]+)/, Fl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Hl(e) {
  const t = {};
  return e.replace(Fl, (n) => n.startsWith("/*") ? "" : n).split($l).forEach((n) => {
    if (n) {
      const s = n.split(Vl);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Fe(e) {
  let t = "";
  if (de(e))
    t = e;
  else if (q(e))
    for (let n = 0; n < e.length; n++) {
      const s = Fe(e[n]);
      s && (t += s + " ");
    }
  else if (ce(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Bl = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ul = /* @__PURE__ */ Js(Bl);
function br(e) {
  return !!e || e === "";
}
function zl(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = dt(e[i], t[i], n);
  return s;
}
function Ei(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const r of e) {
    let l = -1;
    for (let o = 0; o < s.length; o++)
      if (!i[o] && dt(r, s[o], n)) {
        l = o;
        break;
      }
    if (l < 0) return !1;
    i[l] = 1;
  }
  return !0;
}
function jl(e, t, n) {
  let s = Et(e), i = Et(t);
  if (s || i || (s = ft(e), i = ft(t), s || i))
    return s && i ? Ei(e, t, n) : !1;
  const r = Object.keys(e).length, l = Object.keys(t).length;
  if (r !== l)
    return !1;
  for (const o in e) {
    const a = ne(e, o), c = ne(t, o);
    if (a && !c || !a && c || !dt(e[o], t[o], n))
      return !1;
  }
  return Ai(e) === Ai(t);
}
function Si(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, r] = n;
  if (i.has(e) || r.has(t))
    return i.get(e) === t && r.get(t) === e;
  i.set(e, t), r.set(t, e);
  const l = s(e, t, n);
  return i.delete(e), r.delete(t), l;
}
function dt(e, t, n) {
  if (e === t) return !0;
  let s = _i(e), i = _i(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = et(e), i = et(t), s || i ? e === t : (s = q(e), i = q(t), s || i ? s && i ? Si(e, t, n, zl) : !1 : (s = ce(e), i = ce(t), s || i ? !s || !i ? !1 : Si(e, t, n, jl) : String(e) === String(t))));
}
function Qs(e, t) {
  return e.findIndex((n) => dt(n, t));
}
function Ai(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? jt(e) : String(e);
}
const vr = (e) => !!(e && e.__v_isRef === !0), F = (e) => de(e) ? e : e == null ? "" : q(e) || ce(e) && (e.toString === gr || !se(e.toString)) ? vr(e) ? F(e.value) : JSON.stringify(e, _r, 2) : String(e), _r = (e, t) => vr(t) ? _r(e, t.value) : Et(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[gs(s, r) + " =>"] = i, n),
    {}
  )
} : ft(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gs(n))
} : et(t) ? gs(t) : ce(t) && !q(t) && !mr(t) ? String(t) : t, gs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    et(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _e;
class Kl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && _e && (_e.active ? (this.parent = _e, this.index = (_e.scopes || (_e.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = _e;
      try {
        return _e = this, t();
      } finally {
        _e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = _e, _e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (_e === this)
        _e = this.prevScope;
      else {
        let t = _e;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Gl() {
  return _e;
}
let ae;
const ms = /* @__PURE__ */ new WeakSet();
class wr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && (_e.active ? _e.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ms.has(this) && (ms.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Sr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, xi(this), Ar(this);
    const t = ae, n = Ke;
    ae = this, Ke = !0;
    try {
      return this.fn();
    } finally {
      xr(this), ae = t, Ke = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ti(t);
      this.deps = this.depsTail = void 0, xi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ms.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Is(this) && this.run();
  }
  get dirty() {
    return Is(this);
  }
}
let Er = 0, yn, bn;
function Sr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = bn, bn = e;
    return;
  }
  e.next = yn, yn = e;
}
function Xs() {
  Er++;
}
function ei() {
  if (--Er > 0)
    return;
  if (bn) {
    let t = bn;
    for (bn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; yn; ) {
    let t = yn;
    for (yn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Ar(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function xr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), ti(s), Wl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Cr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Cr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Sn) || (e.globalVersion = Sn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ae, s = Ke;
  ae = e, Ke = !0;
  try {
    Ar(e);
    const i = e.fn(e._value);
    (t.version === 0 || Qe(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ae = n, Ke = s, xr(e), e.flags &= -3;
  }
}
function ti(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      ti(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Wl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ke = !0;
const Rr = [];
function ht() {
  Rr.push(Ke), Ke = !1;
}
function pt() {
  const e = Rr.pop();
  Ke = e === void 0 ? !0 : e;
}
function xi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ae;
    ae = void 0;
    try {
      t();
    } finally {
      ae = n;
    }
  }
}
let Sn = 0;
class Zl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ni {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ae || !Ke || ae === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ae)
      n = this.activeLink = new Zl(ae, this), ae.deps ? (n.prevDep = ae.depsTail, ae.depsTail.nextDep = n, ae.depsTail = n) : ae.deps = ae.depsTail = n, kr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ae.depsTail, n.nextDep = void 0, ae.depsTail.nextDep = n, ae.depsTail = n, ae.deps === n && (ae.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Sn++, this.notify(t);
  }
  notify(t) {
    Xs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ei();
    }
  }
}
function kr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        kr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ds = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ Symbol(
  ""
), Ls = /* @__PURE__ */ Symbol(
  ""
), An = /* @__PURE__ */ Symbol(
  ""
);
function Se(e, t, n) {
  if (Ke && ae) {
    let s = Ds.get(e);
    s || Ds.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new ni()), i.map = s, i.key = n), i.track();
  }
}
function ut(e, t, n, s, i, r) {
  const l = Ds.get(e);
  if (!l) {
    Sn++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Xs(), t === "clear")
    l.forEach(o);
  else {
    const a = q(e), c = a && Ys(n);
    if (a && n === "length") {
      const f = Number(s);
      l.forEach((h, m) => {
        (m === "length" || m === An || !et(m) && m >= f) && o(h);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), c && o(l.get(An)), t) {
        case "add":
          a ? c && o(l.get("length")) : (o(l.get(Vt)), Et(e) && o(l.get(Ls)));
          break;
        case "delete":
          a || (o(l.get(Vt)), Et(e) && o(l.get(Ls)));
          break;
        case "set":
          Et(e) && o(l.get(Vt));
          break;
      }
  }
  ei();
}
function Zt(e) {
  const t = /* @__PURE__ */ te(e);
  return t === e || (Se(t, "iterate", An), /* @__PURE__ */ He(e)) ? t : /* @__PURE__ */ tt(e) ? /* @__PURE__ */ St(e) ? t.map((n) => xt(Be(n))) : t.map(xt) : t.map(Be);
}
function is(e) {
  return Se(e = /* @__PURE__ */ te(e), "iterate", An), e;
}
function qe(e, t) {
  return /* @__PURE__ */ tt(e) ? xt(/* @__PURE__ */ St(e) ? Be(t) : t) : Be(t);
}
const ql = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, (e) => qe(this, e));
  },
  concat(...e) {
    return Zt(this).concat(
      ...e.map((t) => q(t) ? Zt(t) : t)
    );
  },
  entries() {
    return ys(this, "entries", (e) => (e[1] = qe(this, e[1]), e));
  },
  every(e, t) {
    return rt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return rt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => qe(this, s)),
      arguments
    );
  },
  find(e, t) {
    return rt(
      this,
      "find",
      e,
      t,
      (n) => qe(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return rt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return rt(
      this,
      "findLast",
      e,
      t,
      (n) => qe(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return rt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return rt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return bs(this, "includes", e);
  },
  indexOf(...e) {
    return bs(this, "indexOf", e);
  },
  join(e) {
    return Zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return bs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return rt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return cn(this, "pop");
  },
  push(...e) {
    return cn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ri(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ri(this, "reduceRight", e, t);
  },
  shift() {
    return cn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return rt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return cn(this, "splice", e);
  },
  toReversed() {
    return Zt(this).toReversed();
  },
  toSorted(e) {
    return Zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return cn(this, "unshift", e);
  },
  values() {
    return ys(this, "values", (e) => qe(this, e));
  }
};
function ys(e, t, n) {
  const s = is(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ He(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const l = Object.create(Object.getPrototypeOf(r));
      return l.next = () => Ci(r.next(), n), i !== Mr[t] && Object.defineProperties(l, {
        return: {
          get() {
            const o = r.return;
            return typeof o == "function" ? o.bind(r) : o;
          }
        },
        throw: {
          get() {
            const o = r.throw;
            return typeof o == "function" ? o.bind(r) : o;
          }
        }
      }), l;
    }
    r._next = r.next, r.next = () => Ci(r._next(), n);
  }
  return r;
}
function Ci(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Mr = Array.prototype;
function rt(e, t, n, s, i, r) {
  const l = is(e), o = l !== e && !/* @__PURE__ */ He(e), a = l[t];
  if (a !== Mr[t]) {
    const h = a.apply(e, r);
    return o ? Be(h) : h;
  }
  let c = n;
  l !== e && (o ? c = function(h, m) {
    return n.call(this, qe(e, h), m, e);
  } : n.length > 2 && (c = function(h, m) {
    return n.call(this, h, m, e);
  }));
  const f = a.call(l, c, s);
  return o && i ? i(f) : f;
}
function Ri(e, t, n, s) {
  const i = is(e), r = i !== e && !/* @__PURE__ */ He(e);
  let l = n, o = !1;
  i !== e && (r ? (o = s.length === 0, l = function(c, f, h) {
    return o && (o = !1, c = qe(e, c)), n.call(this, c, qe(e, f), h, e);
  }) : n.length > 3 && (l = function(c, f, h) {
    return n.call(this, c, f, h, e);
  }));
  const a = i[t](l, ...s);
  return o ? qe(e, a) : a;
}
function bs(e, t, n) {
  const s = /* @__PURE__ */ te(e);
  Se(s, "iterate", An);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ ri(n[0]) ? (n[0] = /* @__PURE__ */ te(n[0]), s[t](...n)) : i;
}
function cn(e, t, n = []) {
  ht(), Xs();
  const s = (/* @__PURE__ */ te(e))[t].apply(e, n);
  return ei(), pt(), s;
}
const Jl = /* @__PURE__ */ Js("__proto__,__v_isRef,__isVue"), Tr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(et)
);
function Yl(e) {
  et(e) || (e = String(e));
  const t = /* @__PURE__ */ te(this);
  return Se(t, "has", e), t.hasOwnProperty(e);
}
class Pr {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? oo : Dr : r ? Ir : Nr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = q(t);
    if (!i) {
      let a;
      if (l && (a = ql[n]))
        return a;
      if (n === "hasOwnProperty")
        return Yl;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ke(t) ? t : s
    );
    if ((et(n) ? Tr.has(n) : Jl(n)) || (i || Se(t, "get", n), r))
      return o;
    if (/* @__PURE__ */ ke(o)) {
      const a = l && Ys(n) ? o : o.value;
      return i && ce(a) ? /* @__PURE__ */ Vs(a) : a;
    }
    return ce(o) ? i ? /* @__PURE__ */ Vs(o) : /* @__PURE__ */ rs(o) : o;
  }
}
class Or extends Pr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const l = q(t) && Ys(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ tt(r);
      if (!/* @__PURE__ */ He(s) && !/* @__PURE__ */ tt(s) && (r = /* @__PURE__ */ te(r), s = /* @__PURE__ */ te(s)), !l && /* @__PURE__ */ ke(r) && !/* @__PURE__ */ ke(s))
        return c || (r.value = s), !0;
    }
    const o = l ? Number(n) < t.length : ne(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ ke(t) ? t : i
    );
    return t === /* @__PURE__ */ te(i) && a && (o ? Qe(s, r) && ut(t, "set", n, s) : ut(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = ne(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && ut(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!et(n) || !Tr.has(n)) && Se(t, "has", n), s;
  }
  ownKeys(t) {
    return Se(
      t,
      "iterate",
      q(t) ? "length" : Vt
    ), Reflect.ownKeys(t);
  }
}
class Ql extends Pr {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Xl = /* @__PURE__ */ new Or(), eo = /* @__PURE__ */ new Ql(), to = /* @__PURE__ */ new Or(!0);
const $s = (e) => e, In = (e) => Reflect.getPrototypeOf(e);
function no(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ te(i), l = Et(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, c = i[e](...s), f = n ? $s : t ? xt : Be;
    return !t && Se(
      r,
      "iterate",
      a ? Ls : Vt
    ), Ie(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: h, done: m } = c.next();
          return m ? { value: h, done: m } : {
            value: o ? [f(h[0]), f(h[1])] : f(h),
            done: m
          };
        }
      }
    );
  };
}
function Dn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function so(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ te(r), o = /* @__PURE__ */ te(i);
      e || (Qe(i, o) && Se(l, "get", i), Se(l, "get", o));
      const { has: a } = In(l), c = t ? $s : e ? xt : Be;
      if (a.call(l, i))
        return c(r.get(i));
      if (a.call(l, o))
        return c(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Se(/* @__PURE__ */ te(i), "iterate", Vt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ te(r), o = /* @__PURE__ */ te(i);
      return e || (Qe(i, o) && Se(l, "has", i), Se(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = /* @__PURE__ */ te(o), c = t ? $s : e ? xt : Be;
      return !e && Se(a, "iterate", Vt), o.forEach((f, h) => i.call(r, c(f), c(h), l));
    }
  };
  return Ie(
    n,
    e ? {
      add: Dn("add"),
      set: Dn("set"),
      delete: Dn("delete"),
      clear: Dn("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ te(this), l = In(r), o = /* @__PURE__ */ te(i), a = !t && !/* @__PURE__ */ He(i) && !/* @__PURE__ */ tt(i) ? o : i;
        return l.has.call(r, a) || Qe(i, a) && l.has.call(r, i) || Qe(o, a) && l.has.call(r, o) || (r.add(a), ut(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ He(r) && !/* @__PURE__ */ tt(r) && (r = /* @__PURE__ */ te(r));
        const l = /* @__PURE__ */ te(this), { has: o, get: a } = In(l);
        let c = o.call(l, i);
        c || (i = /* @__PURE__ */ te(i), c = o.call(l, i));
        const f = a.call(l, i);
        return l.set(i, r), c ? Qe(r, f) && ut(l, "set", i, r) : ut(l, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ te(this), { has: l, get: o } = In(r);
        let a = l.call(r, i);
        a || (i = /* @__PURE__ */ te(i), a = l.call(r, i)), o && o.call(r, i);
        const c = r.delete(i);
        return a && ut(r, "delete", i, void 0), c;
      },
      clear() {
        const i = /* @__PURE__ */ te(this), r = i.size !== 0, l = i.clear();
        return r && ut(
          i,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = no(i, e, t);
  }), n;
}
function si(e, t) {
  const n = so(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    ne(n, i) && i in s ? n : s,
    i,
    r
  );
}
const io = {
  get: /* @__PURE__ */ si(!1, !1)
}, ro = {
  get: /* @__PURE__ */ si(!1, !0)
}, lo = {
  get: /* @__PURE__ */ si(!0, !1)
};
const Nr = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ new WeakMap(), oo = /* @__PURE__ */ new WeakMap();
function ao(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function rs(e) {
  return /* @__PURE__ */ tt(e) ? e : ii(
    e,
    !1,
    Xl,
    io,
    Nr
  );
}
// @__NO_SIDE_EFFECTS__
function Lr(e) {
  return ii(
    e,
    !1,
    to,
    ro,
    Ir
  );
}
// @__NO_SIDE_EFFECTS__
function Vs(e) {
  return ii(
    e,
    !0,
    eo,
    lo,
    Dr
  );
}
function ii(e, t, n, s, i) {
  if (!ce(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const l = ao(Nl(e));
  if (l === 0)
    return e;
  const o = new Proxy(
    e,
    l === 2 ? s : n
  );
  return i.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  return /* @__PURE__ */ tt(e) ? /* @__PURE__ */ St(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function tt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function He(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ri(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ te(t) : e;
}
function uo(e) {
  return !ne(e, "__v_skip") && Object.isExtensible(e) && yr(e, "__v_skip", !0), e;
}
const Be = (e) => ce(e) ? /* @__PURE__ */ rs(e) : e, xt = (e) => ce(e) ? /* @__PURE__ */ Vs(e) : e;
// @__NO_SIDE_EFFECTS__
function ke(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  return $r(e, !1);
}
// @__NO_SIDE_EFFECTS__
function co(e) {
  return $r(e, !0);
}
function $r(e, t) {
  return /* @__PURE__ */ ke(e) ? e : new fo(e, t);
}
class fo {
  constructor(t, n) {
    this.dep = new ni(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ te(t), this._value = n ? t : Be(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ He(t) || /* @__PURE__ */ tt(t);
    t = s ? t : /* @__PURE__ */ te(t), Qe(t, n) && (this._rawValue = t, this._value = s ? t : Be(t), this.dep.trigger());
  }
}
function Ae(e) {
  return /* @__PURE__ */ ke(e) ? e.value : e;
}
const ho = {
  get: (e, t, n) => t === "__v_raw" ? e : Ae(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ ke(i) && !/* @__PURE__ */ ke(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Vr(e) {
  return /* @__PURE__ */ St(e) ? e : new Proxy(e, ho);
}
class po {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ni(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Sn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ae !== this)
      return Sr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Cr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function go(e, t, n = !1) {
  let s, i;
  return se(e) ? s = e : (s = e.get, i = e.set), new po(s, i, n);
}
const Ln = {}, zn = /* @__PURE__ */ new WeakMap();
let Ot;
function mo(e, t = !1, n = Ot) {
  if (n) {
    let s = zn.get(n);
    s || zn.set(n, s = []), s.push(e);
  }
}
function yo(e, t, n = fe) {
  const { immediate: s, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = n, c = (S) => i ? S : /* @__PURE__ */ He(S) || i === !1 || i === 0 ? ct(S, 1) : ct(S);
  let f, h, m, g, A = !1, _ = !1;
  if (/* @__PURE__ */ ke(e) ? (h = () => e.value, A = /* @__PURE__ */ He(e)) : /* @__PURE__ */ St(e) ? (h = () => c(e), A = !0) : q(e) ? (_ = !0, A = e.some((S) => /* @__PURE__ */ St(S) || /* @__PURE__ */ He(S)), h = () => e.map((S) => {
    if (/* @__PURE__ */ ke(S))
      return S.value;
    if (/* @__PURE__ */ St(S))
      return c(S);
    if (se(S))
      return a ? a(S, 2) : S();
  })) : se(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
    if (m) {
      ht();
      try {
        m();
      } finally {
        pt();
      }
    }
    const S = Ot;
    Ot = f;
    try {
      return a ? a(e, 3, [g]) : e(g);
    } finally {
      Ot = S;
    }
  } : h = $t, t && i) {
    const S = h, z = i === !0 ? 1 / 0 : i;
    h = () => ct(S(), z);
  }
  const M = Gl(), I = () => {
    f.stop(), M && M.active && hr(M.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...z) => {
      try {
        return S(...z);
      } finally {
        I();
      }
    };
  }
  let v = _ ? new Array(e.length).fill(Ln) : Ln;
  const R = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const z = f.run();
        if (S || i || A || (_ ? z.some((j, b) => Qe(j, v[b])) : Qe(z, v))) {
          const j = Ot;
          ht();
          try {
            m && m(), Ot = f;
            const b = [
              z,
              // pass undefined as the old value when it's changed for the first time
              v === Ln ? void 0 : _ && v[0] === Ln ? [] : v,
              g
            ];
            v = z, a ? a(t, 3, b) : (
              // @ts-expect-error
              t(...b)
            );
          } finally {
            Ot = j, pt();
          }
        }
      } else
        f.run();
  };
  return o && o(R), f = new wr(h), f.scheduler = l ? () => l(R, !1) : R, g = (S) => mo(S, !1, f), m = f.onStop = () => {
    const S = zn.get(f);
    if (S) {
      if (a)
        a(S, 4);
      else
        for (const z of S) z();
      zn.delete(f);
    }
  }, t ? s ? R(!0) : v = f.run() : l ? l(R.bind(null, !0), !0) : f.run(), I.pause = f.pause.bind(f), I.resume = f.resume.bind(f), I.stop = I, I;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !ce(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ke(e))
    ct(e.value, t, n);
  else if (q(e))
    for (let s = 0; s < e.length; s++)
      ct(e[s], t, n);
  else if (ft(e) || Et(e))
    e.forEach((s) => {
      ct(s, t, n);
    });
  else if (mr(e)) {
    for (const s in e)
      ct(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ct(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Nn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ls(i, t, n);
  }
}
function nt(e, t, n, s) {
  if (se(e)) {
    const i = Nn(e, t, n, s);
    return i && pr(i) && i.catch((r) => {
      ls(r, t, n, void 0, !0);
    }), i;
  }
  if (q(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(nt(e[r], t, n, s));
    return i;
  }
}
function ls(e, t, n, s = !0, i = !1) {
  const r = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: o } = t && t.appContext.config || fe;
  if (t) {
    let a = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const h = a.ec;
      if (h && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let m = 0; m < h.length; m++)
          if (h[m](e, c, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (l) {
      ht(), Nn(l, null, 10, [
        e,
        c,
        f
      ]), pt();
      return;
    }
  }
  bo(e, n, r, s, o);
}
function bo(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ce = [];
let je = -1;
const Je = [];
let vt = null, Jt = 0;
const Fr = /* @__PURE__ */ Promise.resolve();
let jn = null;
function Ft(e) {
  const t = jn || Fr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function vo(e) {
  let t = je + 1, n = Ce.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ce[s], r = xn(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function li(e) {
  if (!(e.flags & 1)) {
    const t = xn(e), n = Ce[Ce.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= xn(n) ? Ce.push(e) : Ce.splice(vo(t), 0, e), e.flags |= 1, Hr();
  }
}
function Hr() {
  jn || (jn = Fr.then(zr));
}
function _o(e) {
  if (!q(e))
    vt && e.id === -1 ? vt.splice(Jt + 1, 0, e) : e.flags & 1 || (Je.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Je.push(e[t]);
  Hr();
}
function Br(e, t, n, s = je + 1) {
  for (; s < Ce.length; s++) {
    const i = Ce[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Ce.splice(s, 1), s = e ? s - 1 : je, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Ur(e, t, n = 0) {
  if (Je.length) {
    let s = Je, i = 0;
    if (t) {
      s = [];
      for (let l = 0; l < Je.length; l++) {
        const o = Je[l];
        (o.i !== void 0 ? !o.i || o.i.uid < n : t.has(o)) ? Je[i++] = o : s.push(o);
      }
    }
    const r = [...new Set(s)].sort((l, o) => xn(l) - xn(o));
    if (Je.length = i, vt) {
      for (let l = 0; l < r.length; l++)
        vt.push(r[l]);
      return;
    }
    for (vt = r, Jt = 0; Jt < vt.length; Jt++) {
      const l = vt[Jt];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    vt = null, Jt = 0;
  }
}
let vs = !1;
function wo(e, t) {
  if (vs) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Je);
  e(), vs = !0;
  try {
    Br(void 0, t), Ur(void 0, n, t);
  } finally {
    vs = !1;
  }
}
const xn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function zr(e) {
  try {
    for (je = 0; je < Ce.length; je++) {
      const t = Ce[je];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Nn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; je < Ce.length; je++) {
      const t = Ce[je];
      t && (t.flags &= -2);
    }
    je = -1, Ce.length = 0, Ur(), jn = null, (Ce.length || Je.length) && zr();
  }
}
let Oe = null, jr = null;
function Kn(e) {
  const t = Oe;
  return Oe = e, jr = e && e.type.__scopeId || null, t;
}
function Cn(e, t = Oe, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && qn(-1);
    const r = Kn(t), l = Bt.length;
    let o;
    try {
      o = e(...i);
    } finally {
      for (let a = Bt.length; a > l; a--) ll();
      Kn(r), s._d && qn(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ee(e, t) {
  if (Oe === null)
    return e;
  const n = fs(Oe), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, a = fe] = t[i];
    r && (se(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && ct(l), s.push({
      dir: r,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function Tt(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const o = t && t._mount;
    o && (o._latest = e, e._mount = o);
  } else if (s === "mounted") {
    const o = e._latest;
    e._mount = e._latest = void 0, o && (i = o, o._mount = void 0);
  }
  const r = i.dirs, l = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    let a = r[o];
    l ? a.oldValue = l[o].value : s === "mounted" && a.oldValue !== void 0 && (a = Ie({}, a, { oldValue: void 0 }));
    let c = a.dir[s];
    c && (ht(), nt(c, n, 8, [
      e.el,
      a,
      i,
      t
    ]), pt());
  }
}
function _s(e, t) {
  if (Me) {
    let n = Me.provides;
    const s = Me.parent && Me.parent.provides;
    s === n && (n = Me.provides = Object.create(s)), n[e] = t;
  }
}
function Ut(e, t, n = !1) {
  const s = cl();
  if (s || nn) {
    let i = nn ? nn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && se(t) ? t.call(s && s.proxy) : t;
  }
}
const Eo = /* @__PURE__ */ Symbol.for("v-scx"), So = () => Ut(Eo);
function os(e, t, n) {
  return Ao(e, t, n);
}
function Ao(e, t, n = fe) {
  const { immediate: s, deep: i, flush: r, once: l } = n, o = Ie({}, n), a = t && s || !t && r !== "post";
  let c;
  if (Mn) {
    if (r === "sync") {
      const g = So();
      c = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!a) {
      const g = () => {
      };
      return g.stop = $t, g.resume = $t, g.pause = $t, g;
    }
  }
  const f = Me;
  o.call = (g, A, _) => nt(g, f, A, _);
  let h = !1;
  r === "post" ? o.scheduler = (g) => {
    g.i = f, ye(g, f && f.suspense);
  } : r !== "sync" && (h = !0, o.scheduler = (g, A) => {
    A ? g() : li(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, f && (g.id = f.uid, g.i = f));
  };
  const m = yo(e, t, o);
  return Mn && (c ? c.push(m) : a && m()), m;
}
const bt = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ Symbol("_vte"), as = (e) => e.__isTeleport, Nt = (e) => e && (e.disabled || e.disabled === ""), xo = (e) => e && (e.defer || e.defer === ""), ki = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Mi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Fs = (e, t) => {
  const n = e && e.to;
  return de(n) ? t ? t(n) : null : n;
}, Co = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, s, i, r, l, o, a, c) {
    const {
      mc: f,
      pc: h,
      pbc: m,
      o: { insert: g, querySelector: A, createText: _, createComment: M, parentNode: I }
    } = c, v = Nt(t.props);
    let { dynamicChildren: R } = t;
    const S = (b, V, J) => {
      b.shapeFlag & 16 && f(
        b.children,
        V,
        J,
        i,
        r,
        l,
        o,
        a
      );
    }, z = (b = t) => {
      const V = Nt(b.props), J = b.target = Fs(b.props, A), X = Hs(J, b, _, g);
      J && (l !== "svg" && ki(J) ? l = "svg" : l !== "mathml" && Mi(J) && (l = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(J), V || (S(b, J, X), hn(b, !1)));
    }, j = (b) => {
      const V = () => {
        if (bt.get(b) === V) {
          if (bt.delete(b), Nt(b.props)) {
            const J = I(b.el) || n;
            S(b, J, b.anchor), hn(b, !0);
          }
          z(b);
        }
      };
      bt.set(b, V), ye(V, r);
    };
    if (e == null) {
      const b = t.el = _(""), V = t.anchor = _("");
      if (g(b, n, s), g(V, n, s), xo(t.props) || r && r.pendingBranch) {
        j(t);
        return;
      }
      v && (S(t, n, V), hn(t, !0)), z();
    } else {
      t.el = e.el;
      const b = t.anchor = e.anchor, V = bt.get(e);
      if (V) {
        V.flags |= 8, bt.delete(e), j(t);
        return;
      }
      t.targetStart = e.targetStart;
      const J = t.target = e.target, X = t.targetAnchor = e.targetAnchor, he = Nt(e.props), Le = he ? n : J, st = he ? b : X;
      if (l === "svg" || ki(J) ? l = "svg" : (l === "mathml" || Mi(J)) && (l = "mathml"), R ? (m(
        e.dynamicChildren,
        R,
        Le,
        i,
        r,
        l,
        o
      ), di(e, t, !0)) : a || h(
        e,
        t,
        Le,
        st,
        i,
        r,
        l,
        o,
        !1
      ), v)
        he ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : $n(
          t,
          n,
          b,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const gt = Fs(t.props, A);
        gt && (t.target = gt, $n(
          t,
          gt,
          null,
          c,
          0
        ));
      } else he && $n(
        t,
        J,
        X,
        c,
        1
      );
      hn(t, v);
    }
  },
  remove(e, t, n, { um: s, o: { remove: i } }, r) {
    const {
      shapeFlag: l,
      children: o,
      anchor: a,
      targetStart: c,
      targetAnchor: f,
      target: h,
      props: m
    } = e, g = Nt(m), A = r || !g, _ = bt.get(e);
    if (_ && (_.flags |= 8, bt.delete(e)), h && (i(c), i(f)), r && i(a), !_ && (g || h) && l & 16)
      for (let M = 0; M < o.length; M++) {
        const I = o[M];
        s(
          I,
          t,
          n,
          A,
          !!I.dynamicChildren
        );
      }
  },
  move: $n,
  hydrate: Ro
};
function $n(e, t, n, { o: { insert: s }, m: i }, r = 2) {
  r === 0 && (e.targetStart && s(e.targetStart, t, n), s(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: l, anchor: o, shapeFlag: a, children: c, props: f } = e, h = r === 2;
  if (h && s(l, t, n), !bt.has(e) && (!h || Nt(f)) && a & 16)
    for (let m = 0; m < c.length; m++)
      i(
        c[m],
        t,
        n,
        2
      );
  h && s(o, t, n);
}
function Ro(e, t, n, s, i, r, {
  o: { nextSibling: l, parentNode: o, querySelector: a, insert: c, createText: f }
}, h) {
  function m(M, I) {
    let v = I;
    for (; v; ) {
      if (v && v.nodeType === 8) {
        if (v.data === "teleport start anchor")
          t.targetStart = v;
        else if (v.data === "teleport anchor") {
          t.targetAnchor = v, M._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      v = l(v);
    }
  }
  function g(M, I) {
    I.anchor = h(
      l(M),
      I,
      o(M),
      n,
      s,
      i,
      r
    );
  }
  const A = t.target = Fs(
    t.props,
    a
  ), _ = Nt(t.props);
  if (A) {
    const M = A._lpa || A.firstChild;
    t.shapeFlag & 16 && (_ ? (m(A, M), g(e, t), t.targetAnchor || Hs(
      A,
      t,
      f,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === A ? e : null
    )) : (t.anchor = l(e), m(A, M), t.targetAnchor || Hs(A, t, f, c), h(
      M && l(M),
      t,
      A,
      n,
      s,
      i,
      r
    ))), hn(t, _);
  } else _ && t.shapeFlag & 16 && (g(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const ko = Co;
function hn(e, t) {
  const n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function Hs(e, t, n, s, i = null) {
  const r = t.targetStart = n(""), l = t.targetAnchor = n("");
  return r[Kr] = l, e && (s(r, e, i), s(l, e, i)), l;
}
const ws = /* @__PURE__ */ Symbol("_leaveCb");
function Mo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ue) {
        t = n;
        break;
      }
  }
  return t;
}
function Gr(e) {
  if (!Wr(e))
    return as(e.type) && e.children ? Mo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && se(n.default))
      return n.default();
  }
}
function tn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    tn(
      as(n.type) && Gr(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && tn(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Y && q(e.children)) {
    const n = Jr(e.children, !1);
    n && tn(n, t);
  }
}
function Bs(e) {
  if (e.component)
    return Bs(e.component.subTree);
  if (e.type === Y) {
    const t = q(e.children) && Jr(e.children, !1);
    return t ? Bs(t) : void 0;
  }
  if (e.type !== Ue)
    return e;
}
// @__NO_SIDE_EFFECTS__
function De(e, t) {
  return se(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ie({ name: e.name }, t, { setup: e })
  ) : e;
}
function To(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ti(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Gn = /* @__PURE__ */ new WeakMap();
function vn(e, t, n, s, i = !1) {
  if (q(e)) {
    e.forEach(
      (_, M) => vn(
        _,
        t && (q(t) ? t[M] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Ht(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && vn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? fs(s.component) : s.el, l = i ? null : r, { i: o, r: a } = e, c = t && t.r, f = o.refs === fe ? o.refs = {} : o.refs, h = o.setupState, m = /* @__PURE__ */ te(h), g = h === fe ? dr : (_) => Ti(f, _) ? !1 : ne(m, _), A = (_, M) => !(M && Ti(f, M));
  if (c != null && c !== a) {
    if (Pi(t), de(c))
      f[c] = null, g(c) && (h[c] = null);
    else if (/* @__PURE__ */ ke(c)) {
      const _ = t;
      A(c, _.k) && (c.value = null), _.k && (f[_.k] = null);
    }
  }
  if (se(a))
    Nn(a, o, 12, [l, f]);
  else {
    const _ = de(a), M = /* @__PURE__ */ ke(a);
    if (_ || M) {
      const I = () => {
        if (e.f) {
          const v = _ ? g(a) ? h[a] : f[a] : A() || !e.k ? a.value : f[e.k];
          if (i)
            q(v) && hr(v, r);
          else if (q(v))
            v.includes(r) || v.push(r);
          else if (_)
            f[a] = [r], g(a) && (h[a] = f[a]);
          else {
            const R = [r];
            A(a, e.k) && (a.value = R), e.k && (f[e.k] = R);
          }
        } else _ ? (f[a] = l, g(a) && (h[a] = l)) : M && (A(a, e.k) && (a.value = l), e.k && (f[e.k] = l));
      };
      if (l) {
        const v = () => {
          I(), Gn.delete(e);
        };
        v.id = -1, Gn.set(e, v), ye(v, n);
      } else
        Pi(e), I();
    }
  }
}
function Pi(e) {
  const t = Gn.get(e);
  t && (t.flags |= 8, Gn.delete(e));
}
ss().requestIdleCallback;
ss().cancelIdleCallback;
const Ht = (e) => !!e.type.__asyncLoader, Wr = (e) => e.type.__isKeepAlive, Po = {
  name: "KeepAlive",
  // Marker for special handling inside the renderer. We are not using a ===
  // check directly on KeepAlive in the renderer, because importing it directly
  // would prevent it from being tree-shaken.
  __isKeepAlive: !0,
  props: {
    include: [String, RegExp, Array],
    exclude: [String, RegExp, Array],
    max: [String, Number]
  },
  setup(e, { slots: t }) {
    const n = cl(), s = n.ctx;
    if (!s.renderer)
      return () => {
        const v = t.default && t.default();
        return v && v.length === 1 ? v[0] : v;
      };
    const i = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
    let l = null;
    const o = n.suspense, {
      renderer: {
        p: a,
        m: c,
        um: f,
        o: { createElement: h }
      }
    } = s, m = h("div");
    s.activate = (v, R, S, z, j) => {
      const b = v.component;
      c(v, R, S, 0, o), a(
        b.vnode,
        v,
        R,
        S,
        b,
        o,
        z,
        v.slotScopeIds,
        j
      ), ye(() => {
        b.isDeactivated = !1, b.a && en(b.a);
        const V = v.props && v.props.onVnodeMounted;
        V && Ve(V, b.parent, v);
      }, o);
    }, s.deactivate = (v) => {
      const R = i.get(
        v.key == null ? v.type : v.key
      );
      if (!R || R.component !== v.component)
        return !1;
      const S = v.component;
      return Wn(S.m), Wn(S.a), c(v, m, null, 1, o), ye(() => {
        S.da && en(S.da);
        const z = v.props && v.props.onVnodeUnmounted;
        z && Ve(z, S.parent, v), S.isDeactivated = !0;
      }, o), !0;
    };
    function g(v) {
      Vn(v), f(v, n, o, !0);
    }
    function A(v) {
      i.forEach((R, S) => {
        const z = js(
          Ht(R) ? R.type.__asyncResolved || {} : R.type
        );
        z && !v(z) && _(S);
      });
    }
    function _(v) {
      const R = i.get(v);
      R && (!l || !Yt(R, l)) ? g(R) : l && (Vn(l), R && Vn(R)), i.delete(v), r.delete(v);
    }
    os(
      () => [e.include, e.exclude],
      ([v, R]) => {
        v && A((S) => pn(v, S)), R && A((S) => !pn(R, S));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let M = null;
    const I = () => {
      if (M != null)
        if (Zn(n.subTree.type)) {
          const v = () => {
            const R = Fn(n.subTree);
            R.component && i.set(M, R);
          };
          n.subTree.suspense.pendingBranch ? ye(v, n.subTree.suspense) : v();
        } else
          i.set(M, Fn(n.subTree));
    };
    return ai(I), Io(I), ui(() => {
      i.forEach((v) => {
        const { subTree: R, suspense: S } = n, z = Fn(R);
        if (v.type === z.type && v.key === z.key) {
          Vn(z);
          const j = z.component.da;
          j && ye(j, S);
          return;
        }
        g(v);
      });
    }), () => {
      if (M = null, !t.default)
        return l = null;
      const v = t.default(), R = v[0];
      if (v.length > 1)
        return l = null, v;
      if (!sn(R) || !(R.shapeFlag & 4) && !(R.shapeFlag & 128))
        return l = null, R;
      let S = Fn(R);
      if (S.type === Ue)
        return l = null, S;
      const z = S.type, j = js(
        Ht(S) ? S.type.__asyncResolved || {} : z
      ), { include: b, exclude: V, max: J } = e;
      if (b && (!j || !pn(b, j)) || V && j && pn(V, j))
        return S.shapeFlag &= -257, l = S, R;
      const X = S.key == null ? z : S.key, he = i.get(X);
      return S.el && (S = zt(S), R.shapeFlag & 128 && (R.ssContent = S)), M = X, he ? (S.el = he.el, S.component = he.component, S.transition && tn(S, S.transition), S.shapeFlag |= 512, r.delete(X), r.add(X)) : (r.add(X), J && r.size > parseInt(J, 10) && _(r.values().next().value)), S.shapeFlag |= 256, l = S, Zn(R.type) ? R : S;
    };
  }
}, Oo = Po;
function pn(e, t) {
  return q(e) ? e.some((n) => pn(n, t)) : de(e) ? e.split(",").includes(t) : Ol(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function Vn(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Fn(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function No(e, t, n = Me, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      ht();
      const o = hi(n), a = nt(t, n, e, l);
      return o(), pt(), a;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const oi = (e) => (t, n = Me) => {
  (!Mn || e === "sp") && No(e, (...s) => t(...s), n);
}, ai = oi("m"), Io = oi("u"), ui = oi(
  "bum"
), Do = "components", Zr = /* @__PURE__ */ Symbol.for("v-ndc");
function Lo(e) {
  return de(e) ? $o(Do, e, !1) || e : e || Zr;
}
function $o(e, t, n = !0, s = !1) {
  const i = Oe || Me;
  if (i) {
    const r = i.type;
    {
      const o = js(
        r,
        !1
      );
      if (o && (o === t || o === Re(t) || o === ns(Re(t))))
        return r;
    }
    const l = (
      // local registration
      // check instance[type] first which is resolved for options API
      Oi(i[e] || r[e], t) || // global registration
      Oi(i.appContext[e], t)
    );
    return !l && s ? r : l;
  }
}
function Oi(e, t) {
  return e && (e[t] || e[Re(t)] || e[ns(Re(t))]);
}
function we(e, t, n, s) {
  let i;
  const r = n, l = q(e);
  if (l || de(e)) {
    const o = l && /* @__PURE__ */ St(e);
    let a = !1, c = !1;
    o && (a = !/* @__PURE__ */ He(e), c = /* @__PURE__ */ tt(e), e = is(e)), i = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      i[f] = t(
        a ? c ? xt(Be(e[f])) : Be(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let o = 0; o < e; o++)
        i[o] = t(o + 1, o, void 0, r);
    }
  else if (ce(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (o, a) => t(o, a, void 0, r)
      );
    else {
      const o = Object.keys(e);
      i = new Array(o.length);
      for (let a = 0, c = o.length; a < c; a++) {
        const f = o[a];
        i[a] = t(e[f], f, a, r);
      }
    }
  else
    i = [];
  return i;
}
const Us = (e) => e ? fl(e) ? fs(e) : Us(e.parent) : null, _n = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ie(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Us(e.parent),
    $root: (e) => Us(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      li(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ft.bind(e.proxy)),
    $watch: (e) => $t
  })
), Es = (e, t) => e !== fe && !e.__isScriptSetup && ne(e, t), Vo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: l, type: o, appContext: a } = e;
    if (t[0] !== "$") {
      const m = l[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Es(s, t))
          return l[t] = 1, s[t];
        if (ne(r, t))
          return l[t] = 3, r[t];
        if (n !== fe && ne(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const c = _n[t];
    let f, h;
    if (c)
      return t === "$attrs" && Se(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== fe && ne(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, ne(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Es(i, t) ? (i[t] = n, !0) : ne(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: l }
  }, o) {
    let a;
    return !!(n[o] || Es(t, o) || ne(r, o) || ne(s, o) || ne(_n, o) || ne(i.config.globalProperties, o) || (a = l.__cssModules) && a[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ne(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function qr() {
  return {
    app: null,
    config: {
      isNativeTag: dr,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Fo = 0;
function Ho(e, t) {
  return function(s, i = null) {
    se(s) || (s = Ie({}, s)), i != null && !ce(i) && (i = null);
    const r = qr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const c = r.app = {
      _uid: Fo++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: ya,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...h) {
        return l.has(f) || (f && se(f.install) ? (l.add(f), f.install(c, ...h)) : se(f) && (l.add(f), f(c, ...h))), c;
      },
      mixin(f) {
        return c;
      },
      component(f, h) {
        return h ? (r.components[f] = h, c) : r.components[f];
      },
      directive(f, h) {
        return h ? (r.directives[f] = h, c) : r.directives[f];
      },
      mount(f, h, m) {
        if (!a) {
          const g = c._ceVNode || G(s, i);
          return g.appContext = r, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(g, f, m), a = !0, c._container = f, f.__vue_app__ = c, fs(g.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        a && (nt(
          o,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(f, h) {
        return r.provides[f] = h, c;
      },
      runWithContext(f) {
        const h = nn;
        nn = c;
        try {
          return f();
        } finally {
          nn = h;
        }
      }
    };
    return c;
  };
}
let nn = null;
const Bo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Re(t)}Modifiers`] || e[`${Kt(t)}Modifiers`];
function Uo(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || fe;
  let i = n;
  const r = t.startsWith("update:"), l = r && Bo(s, t.slice(7));
  l && (l.trim && (i = n.map((f) => de(f) ? f.trim() : f)), l.number && (i = i.map(On)));
  let o, a = s[o = ps(t)] || // also try camelCase event handler (#2249)
  s[o = ps(Re(t))];
  !a && r && (a = s[o = ps(Kt(t))]), a && nt(
    a,
    e,
    6,
    i
  );
  const c = s[o + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, nt(
      c,
      e,
      6,
      i
    );
  }
}
function zo(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {};
  return r ? (q(r) ? r.forEach((o) => l[o] = null) : Ie(l, r), ce(e) && s.set(e, l), l) : (ce(e) && s.set(e, null), null);
}
function us(e, t) {
  return !e || !Xn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ne(e, t[0].toLowerCase() + t.slice(1)) || ne(e, Kt(t)) || ne(e, t));
}
function Ni(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: a,
    render: c,
    renderCache: f,
    props: h,
    data: m,
    setupState: g,
    ctx: A,
    inheritAttrs: _
  } = e, M = Kn(e);
  let I, v;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, z = S;
      I = Ye(
        c.call(
          z,
          S,
          f,
          h,
          g,
          m,
          A
        )
      ), v = o;
    } else {
      const S = t;
      I = Ye(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: l, emit: a }
        ) : S(
          h,
          null
        )
      ), v = t.props ? o : jo(o);
    }
  } catch (S) {
    Bt.length = 0, ls(S, e, 1), I = G(Ue);
  }
  let R = I;
  if (v && _ !== !1) {
    const S = Object.keys(v), { shapeFlag: z } = R;
    S.length && z & 7 && (r && S.some(es) && (v = Ko(
      v,
      r
    )), R = zt(R, v, !1, !0));
  }
  if (n.dirs && (R = zt(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const S = as(R.type) && Gr(R) || R;
    tn(S, n.transition);
  }
  return I = R, Kn(M), I;
}
function Jr(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (sn(i)) {
      if (i.type !== Ue || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const jo = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Xn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ko = (e, t) => {
  const n = {};
  for (const s in e)
    (!es(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Go(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: l, children: o, patchFlag: a } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Ii(s, l, c) : !!l;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        const m = f[h];
        if (Yr(l, s, m) && !us(c, m))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : s === l ? !1 : s ? l ? Ii(s, l, c) : !0 : !!l;
  return !1;
}
function Ii(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (!ne(e, r) || Yr(t, e, r) && !us(n, r))
      return !0;
  }
  return !1;
}
function Yr(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ce(s) && ce(i) ? !dt(s, i) : s !== i;
}
function Wo({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const Qr = {}, Xr = () => Object.create(Qr), el = (e) => Object.getPrototypeOf(e) === Qr;
function Zo(e, t, n, s = !1) {
  const i = {}, r = Xr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), tl(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Lr(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function qo(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ te(i), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const f = e.vnode.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        let m = f[h];
        if (us(e.emitsOptions, m))
          continue;
        const g = t[m];
        if (a)
          if (ne(r, m))
            g !== r[m] && (r[m] = g, c = !0);
          else {
            const A = Re(m);
            i[A] = zs(
              a,
              o,
              A,
              g,
              e,
              !1
            );
          }
        else
          g !== r[m] && (r[m] = g, c = !0);
      }
    }
  } else {
    tl(e, t, i, r) && (c = !0);
    let f;
    for (const h in o)
      (!t || // for camelCase
      !ne(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Kt(h)) === h || !ne(t, f))) && (a ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[h] = zs(
        a,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete i[h]);
    if (r !== o)
      for (const h in r)
        (!t || !ne(t, h)) && (delete r[h], c = !0);
  }
  c && ut(e.attrs, "set", "");
}
function tl(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (mn(a))
        continue;
      const c = t[a];
      let f;
      i && ne(i, f = Re(a)) ? !r || !r.includes(f) ? n[f] = c : (o || (o = {}))[f] = c : us(e.emitsOptions, a) || (!(a in s) || c !== s[a]) && (s[a] = c, l = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ te(n), c = o || fe;
    for (let f = 0; f < r.length; f++) {
      const h = r[f];
      n[h] = zs(
        i,
        a,
        h,
        c[h],
        e,
        !ne(c, h)
      );
    }
  }
  return l;
}
function zs(e, t, n, s, i, r) {
  const l = e[n];
  if (l != null) {
    const o = ne(l, "default");
    if (o && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && se(a)) {
        const { propsDefaults: c } = i;
        if (n in c)
          s = c[n];
        else {
          const f = hi(i);
          s = c[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? s = !1 : l[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Kt(n)) && (s = !0));
  }
  return s;
}
function Jo(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  if (!r)
    return ce(e) && s.set(e, It), It;
  if (q(r))
    for (let c = 0; c < r.length; c++) {
      const f = Re(r[c]);
      Di(f) && (l[f] = fe);
    }
  else if (r)
    for (const c in r) {
      const f = Re(c);
      if (Di(f)) {
        const h = r[c], m = l[f] = q(h) || se(h) ? { type: h } : Ie({}, h), g = m.type;
        let A = !1, _ = !0;
        if (q(g))
          for (let M = 0; M < g.length; ++M) {
            const I = g[M], v = se(I) && I.name;
            if (v === "Boolean") {
              A = !0;
              break;
            } else v === "String" && (_ = !1);
          }
        else
          A = se(g) && g.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = A, m[
          1
          /* shouldCastTrue */
        ] = _, (A || ne(m, "default")) && o.push(f);
      }
    }
  const a = [l, o];
  return ce(e) && s.set(e, a), a;
}
function Di(e) {
  return e[0] !== "$" && !mn(e);
}
const ci = (e) => e === "_" || e === "_ctx" || e === "$stable", fi = (e) => q(e) ? e.map(Ye) : [Ye(e)], Yo = (e, t, n) => {
  if (t._n)
    return t;
  const s = Cn((...i) => fi(t(...i)), n);
  return s._c = !1, s;
}, nl = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (ci(i)) continue;
    const r = e[i];
    if (se(r))
      t[i] = Yo(i, r, s);
    else if (r != null) {
      const l = fi(r);
      t[i] = () => l;
    }
  }
}, sl = (e, t) => {
  const n = fi(t);
  e.slots.default = () => n;
}, il = (e, t, n) => {
  for (const s in t)
    (n || !ci(s)) && (e[s] = t[s]);
}, Qo = (e, t, n) => {
  const s = e.slots = Xr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (il(s, t, n), n && yr(s, "_", i, !0)) : nl(t, s);
  } else t && sl(e, t);
}, Xo = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, l = fe;
  if (s.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? r = !1 : il(i, t, n) : (r = !t.$stable, nl(t, i)), l = t;
  } else t && (sl(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !ci(o) && l[o] == null && delete i[o];
}, ye = ra;
function ea(e) {
  return ta(e);
}
function ta(e, t) {
  const n = ss();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: a,
    setText: c,
    setElementText: f,
    parentNode: h,
    nextSibling: m,
    setScopeId: g = $t,
    insertStaticContent: A
  } = e, _ = (u, p, y, w = null, E = null, C = null, T = void 0, N = null, O = !!p.dynamicChildren) => {
    if (u === p)
      return;
    u && !Yt(u, p) && (w = x(u), Te(u, E, C, !0), u = null), p.patchFlag === -2 && (O = !1, p.dynamicChildren = null), p.dynamicChildren && u && u.dynamicChildren && u.dynamicChildren.hasOnce && (p.dynamicChildren === It && (p.dynamicChildren = []), p.dynamicChildren.hasOnce = !0);
    const { type: k, ref: B, shapeFlag: $ } = p;
    switch (k) {
      case cs:
        M(u, p, y, w);
        break;
      case Ue:
        I(u, p, y, w);
        break;
      case As:
        u == null && v(p, y, w, T);
        break;
      case Y:
        Le(
          u,
          p,
          y,
          w,
          E,
          C,
          T,
          N,
          O
        );
        break;
      default:
        $ & 1 ? z(
          u,
          p,
          y,
          w,
          E,
          C,
          T,
          N,
          O
        ) : $ & 6 ? st(
          u,
          p,
          y,
          w,
          E,
          C,
          T,
          N,
          O
        ) : ($ & 64 || $ & 128) && k.process(
          u,
          p,
          y,
          w,
          E,
          C,
          T,
          N,
          O,
          L
        );
    }
    B != null && E ? vn(B, u && u.ref, C, p || u, !p) : B == null && u && u.ref != null && vn(u.ref, null, C, u, !0);
  }, M = (u, p, y, w) => {
    if (u == null)
      s(
        p.el = o(p.children),
        y,
        w
      );
    else {
      const E = p.el = u.el;
      p.children !== u.children && c(E, p.children);
    }
  }, I = (u, p, y, w) => {
    u == null ? s(
      p.el = a(p.children || ""),
      y,
      w
    ) : p.el = u.el;
  }, v = (u, p, y, w) => {
    [u.el, u.anchor] = A(
      u.children,
      p,
      y,
      w,
      u.el,
      u.anchor
    );
  }, R = ({ el: u, anchor: p }, y, w) => {
    let E;
    for (; u && u !== p; )
      E = m(u), s(u, y, w), u = E;
    s(p, y, w);
  }, S = ({ el: u, anchor: p }) => {
    let y;
    for (; u && u !== p; )
      y = m(u), i(u), u = y;
    i(p);
  }, z = (u, p, y, w, E, C, T, N, O) => {
    if (p.type === "svg" ? T = "svg" : p.type === "math" && (T = "mathml"), u == null)
      j(
        p,
        y,
        w,
        E,
        C,
        T,
        N,
        O
      );
    else {
      const k = u.el && u.el._isVueCE ? u.el : null;
      try {
        k && k._beginPatch(), J(
          u,
          p,
          E,
          C,
          T,
          N,
          O
        );
      } finally {
        k && k._endPatch();
      }
    }
  }, j = (u, p, y, w, E, C, T, N) => {
    let O, k;
    const { props: B, shapeFlag: $, transition: U, dirs: W } = u;
    if (O = u.el = l(
      u.type,
      C,
      B && B.is,
      B
    ), $ & 8 ? f(O, u.children) : $ & 16 && V(
      u.children,
      O,
      null,
      w,
      E,
      Ss(u, C),
      T,
      N
    ), W && Tt(u, null, w, "created"), b(O, u, u.scopeId, T, w), B) {
      for (const oe in B)
        oe !== "value" && !mn(oe) && r(O, oe, null, B[oe], C, w);
      "value" in B && r(O, "value", null, B.value, C), (k = B.onVnodeBeforeMount) && Ve(k, w, u);
    }
    W && Tt(u, null, w, "beforeMount");
    const Q = na(E, U);
    Q ? U.beforeEnter(O) : U && !U.persisted && (O[ia] = !0), s(O, p, y), ((k = B && B.onVnodeMounted) || Q || W) && ye(() => {
      try {
        k && Ve(k, w, u), Q && U.enter(O), W && Tt(u, null, w, "mounted");
      } finally {
      }
    }, E);
  }, b = (u, p, y, w, E) => {
    if (y && g(u, y), w)
      for (let C = 0; C < w.length; C++)
        g(u, w[C]);
    if (E) {
      let C = E.subTree;
      if (p === C || Zn(C.type) && (C.ssContent === p || C.ssFallback === p)) {
        const T = E.vnode;
        b(
          u,
          T,
          T.scopeId,
          T.slotScopeIds,
          E.parent
        );
      }
    }
  }, V = (u, p, y, w, E, C, T, N, O = 0) => {
    for (let k = O; k < u.length; k++) {
      const B = u[k] = N ? at(u[k]) : Ye(u[k]);
      _(
        null,
        B,
        p,
        y,
        w,
        E,
        C,
        T,
        N
      );
    }
  }, J = (u, p, y, w, E, C, T) => {
    const N = p.el = u.el;
    let { patchFlag: O, dynamicChildren: k, dirs: B } = p;
    O |= u.patchFlag & 16;
    const $ = u.props || fe, U = p.props || fe;
    let W;
    if (y && Pt(y, !1), (W = U.onVnodeBeforeUpdate) && Ve(W, y, p, u), B && Tt(p, u, y, "beforeUpdate"), y && Pt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    k && (!u.dynamicChildren || u.dynamicChildren.length !== k.length) && (O = 0, T = !1, k = null), ($.innerHTML && U.innerHTML == null || $.textContent && U.textContent == null) && f(N, ""), k ? X(
      u.dynamicChildren,
      k,
      N,
      y,
      w,
      Ss(p, E),
      C
    ) : T || Ct(
      u,
      p,
      N,
      null,
      y,
      w,
      Ss(p, E),
      C,
      !1
    ), O > 0) {
      if (O & 16)
        he(N, $, U, y, E);
      else if (O & 2 && $.class !== U.class && r(N, "class", null, U.class, E), O & 4 && r(N, "style", $.style, U.style, E), O & 8) {
        const Q = p.dynamicProps;
        for (let oe = 0; oe < Q.length; oe++) {
          const ie = Q[oe], me = $[ie], ve = U[ie];
          (ve !== me || ie === "value") && r(N, ie, me, ve, E, y);
        }
      }
      O & 1 && u.children !== p.children && f(N, p.children);
    } else !T && k == null && he(N, $, U, y, E);
    ((W = U.onVnodeUpdated) || B) && ye(() => {
      W && Ve(W, y, p, u), B && Tt(p, u, y, "updated");
    }, w);
  }, X = (u, p, y, w, E, C, T) => {
    for (let N = 0; N < p.length; N++) {
      const O = u[N], k = p[N], B = O.el || wn(O), $ = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        B && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === Y || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(O, k) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? h(B) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      _(
        O,
        k,
        $,
        null,
        w,
        E,
        C,
        T,
        !0
      );
    }
  }, he = (u, p, y, w, E) => {
    if (p !== y) {
      if (p !== fe)
        for (const C in p)
          !mn(C) && !(C in y) && r(
            u,
            C,
            p[C],
            null,
            E,
            w
          );
      for (const C in y) {
        if (mn(C)) continue;
        const T = y[C], N = p[C];
        T !== N && C !== "value" && r(u, C, N, T, E, w);
      }
      "value" in y && r(u, "value", p.value, y.value, E);
    }
  }, Le = (u, p, y, w, E, C, T, N, O) => {
    const k = p.el = u ? u.el : o(""), B = p.anchor = u ? u.anchor : o("");
    let { patchFlag: $, dynamicChildren: U, slotScopeIds: W } = p;
    W && (N = N ? N.concat(W) : W), u == null ? (s(k, y, w), s(B, y, w), V(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      y,
      B,
      E,
      C,
      T,
      N,
      O
    )) : $ > 0 && $ & 64 && U && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === U.length ? (X(
      u.dynamicChildren,
      U,
      y,
      E,
      C,
      T,
      N
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || E && p === E.subTree) && di(
      u,
      p,
      !0
      /* shallow */
    )) : Ct(
      u,
      p,
      y,
      B,
      E,
      C,
      T,
      N,
      O
    );
  }, st = (u, p, y, w, E, C, T, N, O) => {
    p.slotScopeIds = N, u == null ? p.shapeFlag & 512 ? E.ctx.activate(
      p,
      y,
      w,
      T,
      O
    ) : gt(
      p,
      y,
      w,
      E,
      C,
      T,
      O
    ) : an(u, p, O);
  }, gt = (u, p, y, w, E, C, T) => {
    const N = u.component = fa(
      u,
      w,
      E
    );
    if (Wr(u) && (N.ctx.renderer = L), da(N, !1, T), N.asyncDep) {
      if (E && E.registerDep(
        N,
        un,
        T,
        C
      ), !u.el) {
        const O = N.subTree = G(Ue);
        I(null, O, p, y), u.placeholder = O.el;
      }
    } else
      un(
        N,
        u,
        p,
        y,
        E,
        C,
        T
      );
  }, an = (u, p, y) => {
    const w = p.component = u.component;
    if (Go(u, p, y))
      if (w.asyncDep && !w.asyncResolved) {
        p.el = u.el, p.placeholder = u.placeholder, mt(w, p, y);
        return;
      } else
        w.next = p, w.update();
    else
      p.el = u.el, p.placeholder = u.placeholder, w.vnode = p;
  }, un = (u, p, y, w, E, C, T) => {
    const N = () => {
      if (u.isMounted) {
        let { next: $, bu: U, u: W, parent: Q, vnode: oe } = u;
        {
          const We = rl(u);
          if (We) {
            $ && ($.el = oe.el, mt(u, $, T)), We.asyncDep.then(() => {
              const it = () => {
                u.job.flags & 8 || (E && E.pendingBranch ? ye(it, E) : k());
              };
              it.flags = 48, ye(it, E);
            });
            return;
          }
        }
        let ie = $, me;
        Pt(u, !1), $ ? ($.el = oe.el, mt(u, $, T)) : $ = oe, U && en(U), (me = $.props && $.props.onVnodeBeforeUpdate) && Ve(me, Q, $, oe), Pt(u, !0);
        const ve = Ni(u), ze = u.subTree;
        u.subTree = ve, _(
          ze,
          ve,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          h(
            ze.el || wn(ze)
          ),
          // anchor may have changed if it's in a fragment
          x(ze),
          u,
          E,
          C
        ), $.el = ve.el, ie === null && Wo(u, ve.el), W && ye(W, E), (me = $.props && $.props.onVnodeUpdated) && ye(
          () => Ve(me, Q, $, oe),
          E
        );
      } else {
        let $;
        const { el: U, props: W } = p, { bm: Q, m: oe, parent: ie, root: me, type: ve } = u, ze = Ht(p);
        Pt(u, !1), Q && en(Q), !ze && ($ = W && W.onVnodeBeforeMount) && Ve($, ie, p), Pt(u, !0);
        {
          me.ce && me.ce._hasShadowRoot() && me.ce._injectChildStyle(
            ve,
            u.parent ? u.parent.type : void 0
          );
          const We = u.subTree = Ni(u);
          _(
            null,
            We,
            y,
            w,
            u,
            E,
            C
          ), p.el = We.el;
        }
        if (oe && ye(oe, E), !ze && ($ = W && W.onVnodeMounted)) {
          const We = p;
          ye(
            () => Ve($, ie, We),
            E
          );
        }
        (p.shapeFlag & 256 || ie && Ht(ie.vnode) && ie.vnode.shapeFlag & 256) && u.a && ye(u.a, E), u.isMounted = !0, p = y = w = null;
      }
    };
    u.scope.on();
    const O = u.effect = new wr(N);
    u.scope.off();
    const k = u.update = O.run.bind(O), B = u.job = O.runIfDirty.bind(O);
    B.i = u, B.id = u.uid, O.scheduler = () => li(B), Pt(u, !0), k();
  }, mt = (u, p, y) => {
    p.component = u;
    const w = u.vnode.props;
    u.vnode = p, u.next = null, qo(u, p.props, w, y), Xo(u, p.children, y), ht(), Br(u), pt();
  }, Ct = (u, p, y, w, E, C, T, N, O = !1) => {
    const k = u && u.children, B = u ? u.shapeFlag : 0, $ = p.children, { patchFlag: U, shapeFlag: W } = p;
    if (U > 0) {
      if (U & 128) {
        Gt(
          k,
          $,
          y,
          w,
          E,
          C,
          T,
          N,
          O
        );
        return;
      } else if (U & 256) {
        hs(
          k,
          $,
          y,
          w,
          E,
          C,
          T,
          N,
          O
        );
        return;
      }
    }
    W & 8 ? (B & 16 && $e(k, E, C), $ !== k && f(y, $)) : B & 16 ? W & 16 ? Gt(
      k,
      $,
      y,
      w,
      E,
      C,
      T,
      N,
      O
    ) : $e(k, E, C, !0) : (B & 8 && f(y, ""), W & 16 && V(
      $,
      y,
      w,
      E,
      C,
      T,
      N,
      O
    ));
  }, hs = (u, p, y, w, E, C, T, N, O) => {
    u = u || It, p = p || It;
    const k = u.length, B = p.length, $ = Math.min(k, B);
    let U;
    for (U = 0; U < $; U++) {
      const W = p[U] = O ? at(p[U]) : Ye(p[U]);
      _(
        u[U],
        W,
        y,
        null,
        E,
        C,
        T,
        N,
        O
      );
    }
    k > B ? $e(
      u,
      E,
      C,
      !0,
      !1,
      $
    ) : V(
      p,
      y,
      w,
      E,
      C,
      T,
      N,
      O,
      $
    );
  }, Gt = (u, p, y, w, E, C, T, N, O) => {
    let k = 0;
    const B = p.length;
    let $ = u.length - 1, U = B - 1;
    for (; k <= $ && k <= U; ) {
      const W = u[k], Q = p[k] = O ? at(p[k]) : Ye(p[k]);
      if (Yt(W, Q))
        _(
          W,
          Q,
          y,
          null,
          E,
          C,
          T,
          N,
          O
        );
      else
        break;
      k++;
    }
    for (; k <= $ && k <= U; ) {
      const W = u[$], Q = p[U] = O ? at(p[U]) : Ye(p[U]);
      if (Yt(W, Q))
        _(
          W,
          Q,
          y,
          null,
          E,
          C,
          T,
          N,
          O
        );
      else
        break;
      $--, U--;
    }
    if (k > $) {
      if (k <= U) {
        const W = U + 1, Q = W < B ? p[W].el : w;
        for (; k <= U; )
          _(
            null,
            p[k] = O ? at(p[k]) : Ye(p[k]),
            y,
            Q,
            E,
            C,
            T,
            N,
            O
          ), k++;
      }
    } else if (k > U)
      for (; k <= $; )
        Te(u[k], E, C, !0), k++;
    else {
      const W = k, Q = k, oe = /* @__PURE__ */ new Map();
      for (k = Q; k <= U; k++) {
        const Pe = p[k] = O ? at(p[k]) : Ye(p[k]);
        Pe.key != null && oe.set(Pe.key, k);
      }
      let ie, me = 0;
      const ve = U - Q + 1;
      let ze = !1, We = 0;
      const it = new Array(ve);
      for (k = 0; k < ve; k++) it[k] = 0;
      for (k = W; k <= $; k++) {
        const Pe = u[k];
        if (me >= ve) {
          Te(Pe, E, C, !0);
          continue;
        }
        let Ze;
        if (Pe.key != null)
          Ze = oe.get(Pe.key);
        else
          for (ie = Q; ie <= U; ie++)
            if (it[ie - Q] === 0 && Yt(Pe, p[ie])) {
              Ze = ie;
              break;
            }
        Ze === void 0 ? Te(Pe, E, C, !0) : (it[Ze - Q] = k + 1, Ze >= We ? We = Ze : ze = !0, _(
          Pe,
          p[Ze],
          y,
          null,
          E,
          C,
          T,
          N,
          O
        ), me++);
      }
      const yi = ze ? sa(it) : It;
      for (ie = yi.length - 1, k = ve - 1; k >= 0; k--) {
        const Pe = Q + k, Ze = p[Pe], bi = p[Pe + 1], vi = Pe + 1 < B ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          bi.el || wn(bi)
        ) : w;
        it[k] === 0 ? _(
          null,
          Ze,
          y,
          vi,
          E,
          C,
          T,
          N,
          O
        ) : ze && (ie < 0 || k !== yi[ie] ? Rt(Ze, y, vi, 2) : ie--);
      }
    }
  }, Rt = (u, p, y, w, E = null) => {
    const { el: C, type: T, transition: N, children: O, shapeFlag: k } = u;
    if (k & 6) {
      Rt(u.component.subTree, p, y, w);
      return;
    }
    if (k & 128) {
      u.suspense.move(p, y, w);
      return;
    }
    if (k & 64) {
      T.move(u, p, y, L);
      return;
    }
    if (T === Y) {
      s(C, p, y);
      for (let $ = 0; $ < O.length; $++)
        Rt(O[$], p, y, w);
      s(u.anchor, p, y);
      return;
    }
    if (T === As) {
      R(u, p, y);
      return;
    }
    if (w !== 2 && k & 1 && N)
      if (w === 0)
        N.persisted && !C[ws] ? s(C, p, y) : (N.beforeEnter(C), s(C, p, y), ye(() => N.enter(C), E));
      else {
        const { leave: $, delayLeave: U, afterLeave: W } = N, Q = () => {
          u.ctx.isUnmounted ? i(C) : s(C, p, y);
        }, oe = () => {
          const ie = C._isLeaving || !!C[ws];
          C._isLeaving && C[ws](
            !0
            /* cancelled */
          ), N.persisted && !ie ? Q() : $(C, () => {
            Q(), W && W();
          });
        };
        U ? U(C, Q, oe) : oe();
      }
    else
      s(C, p, y);
  }, Te = (u, p, y, w = !1, E = !1) => {
    const {
      type: C,
      props: T,
      ref: N,
      children: O,
      dynamicChildren: k,
      shapeFlag: B,
      patchFlag: $,
      dirs: U,
      cacheIndex: W,
      memo: Q
    } = u;
    if (($ === -2 || k && k.hasOnce) && (E = !1), N != null && (ht(), vn(N, null, y, u, !0), pt()), W != null && (!u.ctx || u.ctx === p) && (p.renderCache[W] = void 0), B & 256 && p.ctx.deactivate(u))
      return;
    const oe = B & 1 && U, ie = !Ht(u);
    let me;
    if (ie && (me = T && T.onVnodeBeforeUnmount) && Ve(me, p, u), B & 6)
      Mt(u.component, y, w);
    else {
      if (B & 128) {
        u.suspense.unmount(y, w);
        return;
      }
      oe && Tt(u, null, p, "beforeUnmount"), B & 64 ? u.type.remove(
        u,
        p,
        y,
        L,
        w
      ) : k && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !k.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (C !== Y || $ > 0 && $ & 64) ? $e(
        k,
        p,
        y,
        !1,
        !0
      ) : (C === Y && $ & 384 || !E && B & 16) && $e(O, p, y), w && Wt(u);
    }
    const ve = Q != null && W == null;
    (ie && (me = T && T.onVnodeUnmounted) || oe || ve) && ye(() => {
      me && Ve(me, p, u), oe && Tt(u, null, p, "unmounted"), ve && (u.el = null);
    }, y);
  }, Wt = (u) => {
    const { type: p, el: y, anchor: w, transition: E } = u, C = p === Y;
    if (C && !E) {
      kt(y, w);
      return;
    }
    if (p === As) {
      S(u), E && !E.persisted && E.afterLeave && E.afterLeave();
      return;
    }
    const T = C ? Bs(u) : u, N = () => {
      C ? h(y) && kt(y, w) : i(y), E && !E.persisted && E.afterLeave && E.afterLeave();
    };
    if (T && T.shapeFlag & 1 && E && !E.persisted) {
      const { leave: O, delayLeave: k } = E, B = T.el, $ = () => O(B, N);
      k ? k(B, N, $) : $();
    } else
      N();
  }, kt = (u, p) => {
    let y;
    for (; u !== p; )
      y = m(u), i(u), u = y;
    i(p);
  }, Mt = (u, p, y) => {
    const { bum: w, scope: E, job: C, subTree: T, um: N, m: O, a: k } = u;
    Wn(O), Wn(k), w && en(w), E.stop(), C ? (C.flags |= 8, Te(T, u, p, y)) : T && (T.transition = u.vnode.transition, Te(T, u, p, y)), N && ye(N, p);
    const B = () => {
      u.isUnmounted = !0;
    };
    B.flags = 16, ye(B, p);
  }, $e = (u, p, y, w = !1, E = !1, C = 0) => {
    for (let T = C; T < u.length; T++)
      Te(u[T], p, y, w, E);
  }, x = (u) => {
    if (u.shapeFlag & 6)
      return x(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const p = m(u.anchor || u.el), y = p && p[Kr];
    return y ? m(y) : p;
  }, H = (u, p, y) => {
    const w = u && p._vnode ? void 0 : u && u.component ? u.component.uid : ca();
    wo(() => {
      u == null ? p._vnode && Te(p._vnode, null, null, !0) : _(
        p._vnode || null,
        u,
        p,
        null,
        null,
        null,
        y
      ), p._vnode = u;
    }, w);
  }, L = {
    p: _,
    um: Te,
    m: Rt,
    r: Wt,
    mt: gt,
    mc: V,
    pc: Ct,
    pbc: X,
    n: x,
    o: e
  };
  return {
    render: H,
    hydrate: void 0,
    createApp: Ho(H)
  };
}
function Ss({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Pt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function na(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function di(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (q(s) && q(i))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = at(i[r]), o.el = l.el), !n && o.patchFlag !== -2 && di(l, o)), o.type === cs && (o.patchFlag === -1 && (o = i[r] = at(o)), o.el = l.el), o.type === Ue && !o.el && (o.el = l.el);
    }
}
function sa(e) {
  const t = e.slice(), n = [0];
  let s, i, r, l, o;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const c = e[s];
    if (c !== 0) {
      if (i = n[n.length - 1], e[i] < c) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        o = r + l >> 1, e[n[o]] < c ? r = o + 1 : l = o;
      c < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function rl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : rl(t);
}
function Wn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function wn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return wn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? wn(n.activeBranch) : null;
}
const Zn = (e) => e.__isSuspense, ia = /* @__PURE__ */ Symbol("_deferredEnter");
function ra(e, t) {
  t && t.pendingBranch ? q(e) ? t.effects.push(...e) : t.effects.push(e) : _o(e);
}
const Y = /* @__PURE__ */ Symbol.for("v-fgt"), cs = /* @__PURE__ */ Symbol.for("v-txt"), Ue = /* @__PURE__ */ Symbol.for("v-cmt"), As = /* @__PURE__ */ Symbol.for("v-stc"), Bt = [];
let Ne = null;
function P(e = !1) {
  Bt.push(Ne = e ? null : []);
}
function ll() {
  Bt.pop(), Ne = Bt[Bt.length - 1] || null;
}
let Rn = 1;
function qn(e, t = !1) {
  Rn += e, e < 0 && Ne && t && (Ne.hasOnce = !0);
}
function ol(e) {
  return e.dynamicChildren = Rn > 0 ? Ne || It : null, ll(), Rn > 0 && Ne && Ne.push(e), e;
}
function D(e, t, n, s, i, r) {
  return ol(
    d(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function At(e, t, n, s, i) {
  return ol(
    G(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function sn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const al = ({ key: e }) => e ?? null, Un = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? de(e) || /* @__PURE__ */ ke(e) || se(e) ? { i: Oe, r: e, k: t, f: !!n } : e : null);
function d(e, t = null, n = null, s = 0, i = null, r = e === Y ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && al(t),
    ref: t && Un(t),
    scopeId: jr,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Oe
  };
  return o ? (Jn(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= de(n) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ne && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ne.push(a), a;
}
const G = la;
function la(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Zr) && (e = Ue), sn(e)) {
    const o = zt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Jn(o, n), Rn > 0 && !r && Ne && (o.shapeFlag & 6 ? Ne[Ne.indexOf(e)] = o : Ne.push(o)), o.patchFlag = -2, o;
  }
  if (ma(e) && (e = e.__vccOpts), t) {
    t = oa(t);
    let { class: o, style: a } = t;
    o && !de(o) && (t.class = Fe(o)), ce(a) && (/* @__PURE__ */ ri(a) && !q(a) && (a = Ie({}, a)), t.style = Dt(a));
  }
  const l = de(e) ? 1 : Zn(e) ? 128 : as(e) ? 64 : ce(e) ? 4 : se(e) ? 2 : 0;
  return d(
    e,
    t,
    n,
    s,
    i,
    l,
    r,
    !0
  );
}
function oa(e) {
  return e ? /* @__PURE__ */ ri(e) ? Ie({}, e) : el(e) ? Ie({}, e[hl] || e) : e : null;
}
function zt(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: a } = e, c = t ? aa(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && al(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? q(r) ? r.concat(Un(t)) : [r, Un(t)] : Un(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Y ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && zt(e.ssContent),
    ssFallback: e.ssFallback && zt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && tn(
    f,
    a.clone(f)
  ), f;
}
function Z(e = " ", t = 0) {
  return G(cs, null, e, t);
}
function le(e = "", t = !1) {
  return t ? (P(), At(Ue, null, e)) : G(Ue, null, e);
}
function Ye(e) {
  return e == null || typeof e == "boolean" ? G(Ue) : q(e) ? G(
    Y,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sn(e) ? at(e) : G(cs, null, String(e));
}
function at(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : zt(e);
}
function Jn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (q(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Jn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !el(t) ? t._ctx = Oe : i === 3 && Oe && (Oe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (se(t)) {
    if (s & 65) {
      Jn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Oe }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Z(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function aa(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Fe([t.class, s.class]));
      else if (i === "style")
        t.style = Dt([t.style, s.style]);
      else if (Xn(i)) {
        const r = t[i], l = s[i];
        l && r !== l && !(q(r) && r.includes(l)) ? t[i] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !es(i) && (t[i] = l);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function Ve(e, t, n, s = null) {
  nt(e, t, 7, [
    n,
    s
  ]);
}
const ua = /* @__PURE__ */ qr();
let ul = 0;
function ca() {
  return ul;
}
function fa(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || ua, r = {
    uid: ul++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Kl(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Jo(s, i),
    emitsOptions: zo(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Uo.bind(null, r), e.ce && e.ce(r), r;
}
let Me = null;
const cl = () => Me || Oe;
let Yn, kn;
{
  const e = ss(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Yn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Me = n
  ), kn = t(
    "__VUE_SSR_SETTERS__",
    (n) => Mn = n
  );
}
const hi = (e) => {
  const t = Me;
  return Yn(e), e.scope.on(), () => {
    e.scope.off(), Yn(t);
  };
}, Li = () => {
  Me && Me.scope.off(), Yn(null);
};
function fl(e) {
  return e.vnode.shapeFlag & 4;
}
let Mn = !1;
function da(e, t = !1, n = !1) {
  t && kn(t);
  const { props: s, children: i } = e.vnode, r = fl(e);
  Zo(e, s, r, t), Qo(e, i, n || t);
  const l = r ? ha(e, t) : void 0;
  return t && kn(!1), l;
}
function ha(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Vo);
  const { setup: s } = n;
  if (s) {
    ht();
    const i = e.setupContext = s.length > 1 ? ga(e) : null, r = hi(e), l = Nn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = pr(l);
    if (pt(), r(), (o || e.sp) && !Ht(e) && To(e), o) {
      if (l.then(Li, Li), t)
        return l.then((a) => {
          kn(!0);
          try {
            $i(e, a, t);
          } finally {
            kn(!1);
          }
        }).catch((a) => {
          ls(a, e, 0, void 0, !0), e.ssrRender = (c, f) => f("<!---->");
        });
      e.asyncDep = l;
    } else
      $i(e, l);
  } else
    dl(e);
}
function $i(e, t, n) {
  se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ce(t) && (e.setupState = Vr(t)), dl(e);
}
function dl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || $t);
}
const hl = /* @__PURE__ */ Symbol(), pa = {
  get(e, t) {
    return Se(e, "get", ""), t === hl ? e : e[t];
  }
};
function ga(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, pa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function fs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Vr(uo(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in _n)
        return _n[n](e);
    },
    has(t, n) {
      return n in t || n in _n;
    }
  })) : e.proxy;
}
function js(e, t = !0) {
  return se(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ma(e) {
  return se(e) && "__vccOpts" in e;
}
const ge = (e, t) => /* @__PURE__ */ go(e, t, Mn);
function pl(e, t, n) {
  try {
    qn(-1);
    const s = arguments.length;
    return s === 2 ? ce(t) && !q(t) ? sn(t) ? G(e, null, [t]) : G(e, t) : G(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && sn(n) && (n = [n]), G(e, t, n));
  } finally {
    qn(1);
  }
}
const ya = "3.5.46";
/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ks;
const Vi = typeof window < "u" && window.trustedTypes;
if (Vi)
  try {
    Ks = /* @__PURE__ */ Vi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const gl = Ks ? (e) => Ks.createHTML(e) : (e) => e, ba = "http://www.w3.org/2000/svg", va = "http://www.w3.org/1998/Math/MathML", ot = typeof document < "u" ? document : null, Fi = ot && /* @__PURE__ */ ot.createElement("template"), _a = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? ot.createElementNS(ba, e) : t === "mathml" ? ot.createElementNS(va, e) : n ? ot.createElement(e, { is: n }) : ot.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => ot.createTextNode(e),
  createComment: (e) => ot.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ot.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const l = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Fi.innerHTML = gl(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Fi.content;
      if (s === "svg" || s === "mathml") {
        const a = o.firstChild;
        for (; a.firstChild; )
          o.appendChild(a.firstChild);
        o.removeChild(a);
      }
      t.insertBefore(o, n);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, wa = /* @__PURE__ */ Symbol("_vtc");
function Ea(e, t, n) {
  const s = e[wa];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Qn = /* @__PURE__ */ Symbol("_vod"), ml = /* @__PURE__ */ Symbol("_vsh"), Qt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Qn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : fn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), fn(e, !0), s.enter(e)) : s.leave(e, () => {
      fn(e, !1);
    }) : fn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fn(e, t);
  }
};
function fn(e, t) {
  e.style.display = t ? e[Qn] : "none", e[ml] = !t;
}
const Sa = /* @__PURE__ */ Symbol(""), Aa = /(?:^|;)\s*display\s*:/;
function xa(e, t, n) {
  const s = e.style, i = de(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (de(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          n[o] == null && gn(s, o, "");
        }
      else
        for (const l in t)
          n[l] == null && gn(s, l, "");
    for (const l in n) {
      l === "display" && (r = !0);
      const o = n[l];
      o != null ? Ra(
        e,
        l,
        !de(t) && t ? t[l] : void 0,
        o
      ) || gn(s, l, o) : gn(s, l, "");
    }
  } else if (i) {
    if (t !== n) {
      const l = s[Sa];
      l && (n += ";" + l), s.cssText = n, r = Aa.test(n);
    }
  } else t && e.removeAttribute("style");
  Qn in e && ((!i || t !== n) && (e[Qn] = r ? s.display : ""), e[ml] && (s.display = "none"));
}
const Hn = /\s*!important$/;
function gn(e, t, n) {
  if (q(n))
    n.forEach((s) => gn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Hn.test(n) ? e.setProperty(t, n.replace(Hn, ""), "important") : e.setProperty(t, n);
  else {
    const s = Ca(e, t);
    Hn.test(n) ? e.setProperty(
      Kt(s),
      n.replace(Hn, ""),
      "important"
    ) : e[s] = n;
  }
}
const Hi = ["Webkit", "Moz", "ms"], xs = {};
function Ca(e, t) {
  const n = xs[t];
  if (n)
    return n;
  let s = Re(t);
  if (s !== "filter" && s in e)
    return xs[t] = s;
  s = ns(s);
  for (let i = 0; i < Hi.length; i++) {
    const r = Hi[i] + s;
    if (r in e)
      return xs[t] = r;
  }
  return t;
}
function Ra(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && de(s) && n === s;
}
const Bi = "http://www.w3.org/1999/xlink";
function Ui(e, t, n, s, i, r = Ul(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Bi, t.slice(6, t.length)) : e.setAttributeNS(Bi, t, n) : n == null || r && !br(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : et(n) ? String(n) : n
  );
}
function zi(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? gl(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let l = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = br(n) : n == null && o === "string" ? (n = "", l = !0) : o === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function wt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ka(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ji = /* @__PURE__ */ Symbol("_vei");
function Ma(e, t, n, s, i = null) {
  const r = e[ji] || (e[ji] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [o, a] = Oa(t);
    if (s) {
      const c = r[t] = Da(
        s,
        i
      );
      wt(e, o, c, a);
    } else l && (ka(e, o, l, a), r[t] = void 0);
  }
}
const Ta = /(Once|Passive|Capture)$/, Pa = /^on:?(?:Once|Passive|Capture)$/;
function Oa(e) {
  let t, n;
  for (; (n = e.match(Ta)) && !Pa.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Kt(e.slice(2)), t];
}
let Cs = 0;
const Na = /* @__PURE__ */ Promise.resolve(), Ia = () => Cs || (Na.then(() => Cs = 0), Cs = Date.now());
function Da(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (q(i)) {
      const r = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        r.call(s), s._stopped = !0;
      };
      const l = i.slice(), o = [s];
      for (let a = 0; a < l.length && !s._stopped; a++) {
        const c = l[a];
        c && nt(
          c,
          t,
          5,
          o
        );
      }
    } else
      nt(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Ia(), n;
}
const Ki = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, La = (e, t, n, s, i, r) => {
  const l = i === "svg";
  t === "class" ? Ea(e, s, l) : t === "style" ? xa(e, n, s) : Xn(t) ? es(t) || Ma(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : $a(e, t, s, l)) ? (zi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ui(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Va(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !de(s))) ? zi(e, Re(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ui(e, t, s, l));
};
function $a(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ki(t) && se(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ki(t) && de(n) ? !1 : t in e;
}
function Va(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Re(t);
  return Array.isArray(n) ? n.some((i) => Re(i) === s) : Object.keys(n).some((i) => Re(i) === s);
}
const rn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return q(t) ? (n) => en(t, n) : t;
};
function Fa(e) {
  e.target.composing = !0;
}
function Gi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Xe = /* @__PURE__ */ Symbol("_assign"), Bn = /* @__PURE__ */ Symbol("_initialValue");
function Rs(e, t, n) {
  return t && (e = e.trim()), n && (e = On(e)), e;
}
const qt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Bn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Bn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Xe] = rn(i);
    const r = s || i.props && i.props.type === "number";
    wt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Xe](Rs(e.value, n, r));
    }), (n || r) && wt(e, "change", () => {
      e.value = Rs(e.value, n, r);
    }), t || (wt(e, "compositionstart", Fa), wt(e, "compositionend", Gi), wt(e, "change", Gi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", r = e[Bn];
    delete e[Bn], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Xe](Rs(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, l) {
    if (e[Xe] = rn(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? On(e.value) : e.value, a = t ?? "";
    if (o === a)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, ks = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Xe] = rn(n), wt(e, "change", () => {
      const s = e._modelValue, i = Tn(e), r = e.checked, l = e[Xe];
      if (q(s)) {
        const o = Qs(s, i), a = o !== -1;
        if (r && !a)
          l(s.concat(i));
        else if (!r && a) {
          const c = [...s];
          c.splice(o, 1), l(c);
        }
      } else if (ft(s)) {
        const o = new Set(s);
        r ? o.add(i) : o.delete(i), l(o);
      } else
        l(yl(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Wi,
  beforeUpdate(e, t, n) {
    e[Xe] = rn(n), Wi(e, t, n);
  }
};
function Wi(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (q(t))
    i = Qs(t, s.props.value) > -1;
  else if (ft(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = dt(t, yl(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const Ha = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, wt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? On(Tn(a)) : Tn(a)
      ), r = e.multiple, l = r ? ft(e._modelValue) ? new Set(i) : i : i[0], o = e._pendingValue = [
        r,
        r ? q(l) ? i.slice() : i : l
      ];
      try {
        e[Xe](l);
      } finally {
        Ft(() => {
          e._pendingValue === o && (e._pendingValue = void 0);
        });
      }
    }), e[Xe] = rn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    Zi(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Xe] = rn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !Ba(t, s[1], s[0])) && Zi(e, t, n);
  }
};
function Ba(e, t, n) {
  if (!n || q(e)) return dt(e, t);
  if (ft(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function Zi(e, t, n = !1) {
  const s = e.multiple, i = q(t);
  if (!(s && !i && !ft(t))) {
    for (let r = 0, l = e.options.length; r < l; r++) {
      const o = e.options[r], a = Tn(o);
      if (s)
        if (i) {
          const c = typeof a;
          c === "string" || c === "number" ? o.selected = t.some((f) => String(f) === String(a)) : o.selected = Qs(t, a) > -1;
        } else
          o.selected = t.has(a) || n && typeof a == "string" && t.has(On(a));
      else if (dt(Tn(o), t)) {
        e.selectedIndex !== r && (e.selectedIndex = r);
        return;
      }
    }
    !s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Tn(e) {
  return "_value" in e ? e._value : e.value;
}
function yl(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ua = ["ctrl", "shift", "alt", "meta"], za = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Ua.some((n) => e[`${n}Key`] && !t.includes(n))
}, bl = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = za[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, ja = /* @__PURE__ */ Ie({ patchProp: La }, _a);
let qi;
function Ka() {
  return qi || (qi = ea(ja));
}
const Ga = ((...e) => {
  const t = Ka().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Za(s);
    if (!i) return;
    const r = t._component;
    !se(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = n(i, !1, Wa(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function Wa(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Za(e) {
  return de(e) ? document.querySelector(e) : e;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const Xt = typeof document < "u";
function vl(e) {
  return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function qa(e) {
  return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && vl(e.default);
}
const ue = Object.assign;
function Ms(e, t) {
  const n = {};
  for (const s in t) {
    const i = t[s];
    n[s] = Ge(i) ? i.map(e) : e(i);
  }
  return n;
}
const En = () => {
}, Ge = Array.isArray;
function Ji(e, t) {
  const n = {};
  for (const s in e) n[s] = s in t ? t[s] : e[s];
  return n;
}
const _l = /#/g, Ja = /&/g, Ya = /\//g, Qa = /=/g, Xa = /\?/g, wl = /\+/g, eu = /%5B/g, tu = /%5D/g, El = /%5E/g, nu = /%60/g, Sl = /%7B/g, su = /%7C/g, Al = /%7D/g, iu = /%20/g;
function pi(e) {
  return e == null ? "" : encodeURI("" + e).replace(su, "|").replace(eu, "[").replace(tu, "]");
}
function ru(e) {
  return pi(e).replace(Sl, "{").replace(Al, "}").replace(El, "^");
}
function Gs(e) {
  return pi(e).replace(wl, "%2B").replace(iu, "+").replace(_l, "%23").replace(Ja, "%26").replace(nu, "`").replace(Sl, "{").replace(Al, "}").replace(El, "^");
}
function lu(e) {
  return Gs(e).replace(Qa, "%3D");
}
function ou(e) {
  return pi(e).replace(_l, "%23").replace(Xa, "%3F");
}
function au(e) {
  return ou(e).replace(Ya, "%2F");
}
function Pn(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {
  }
  return "" + e;
}
const uu = /\/$/, cu = (e) => e.replace(uu, "");
function Ts(e, t, n = "/") {
  let s, i = {}, r = "", l = "";
  const o = t.indexOf("#");
  let a = t.indexOf("?");
  return a = o >= 0 && a > o ? -1 : a, a >= 0 && (s = t.slice(0, a), r = t.slice(a, o > 0 ? o : t.length), i = e(r.slice(1))), o >= 0 && (s = s || t.slice(0, o), l = t.slice(o, t.length)), s = pu(s ?? t, n), {
    fullPath: s + r + l,
    path: s,
    query: i,
    hash: Pn(l)
  };
}
function fu(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function du(e, t, n) {
  const s = t.matched.length - 1, i = n.matched.length - 1;
  return s > -1 && s === i && ln(t.matched[s], n.matched[i]) && xl(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function ln(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function xl(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!hu(e[n], t[n])) return !1;
  return !0;
}
function hu(e, t) {
  return Ge(e) ? Yi(e, t) : Ge(t) ? Yi(t, e) : e?.valueOf() === t?.valueOf();
}
function Yi(e, t) {
  return Ge(t) ? e.length === t.length && e.every((n, s) => n === t[s]) : e.length === 1 && e[0] === t;
}
function pu(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const n = t.split("/"), s = e.split("/"), i = s[s.length - 1];
  (i === ".." || i === ".") && s.push("");
  let r = n.length - 1, l, o;
  for (l = 0; l < s.length; l++)
    if (o = s[l], o !== ".")
      if (o === "..")
        r > 1 && r--;
      else break;
  return n.slice(0, r).join("/") + "/" + s.slice(l).join("/");
}
const yt = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
let Ws = /* @__PURE__ */ (function(e) {
  return e.pop = "pop", e.push = "push", e;
})({}), Qi = /* @__PURE__ */ (function(e) {
  return e.back = "back", e.forward = "forward", e.unknown = "", e;
})({});
const Ps = "";
function gu(e) {
  if (!e) if (Xt) {
    const t = document.querySelector("base");
    e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^\/]+/, "");
  } else e = "/";
  return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), cu(e);
}
const mu = /^[^#]+#/;
function yu(e, t) {
  return e.replace(mu, "#") + t;
}
function bu(e, t) {
  const n = document.documentElement.getBoundingClientRect(), s = e.getBoundingClientRect();
  return {
    behavior: t.behavior,
    left: s.left - n.left - (t.left || 0),
    top: s.top - n.top - (t.top || 0)
  };
}
const vu = () => ({
  left: window.scrollX,
  top: window.scrollY
});
function _u(e) {
  let t;
  if ("el" in e) {
    const n = e.el, s = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? s ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
    if (!i)
      return;
    t = bu(i, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY);
}
function Xi(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const Zs = /* @__PURE__ */ new Map();
function wu(e, t) {
  Zs.set(e, t);
}
function Eu(e) {
  const t = Zs.get(e);
  return Zs.delete(e), t;
}
function Su(e) {
  return typeof e == "string" || e && typeof e == "object";
}
function Cl(e) {
  return typeof e == "string" || typeof e == "symbol";
}
let pe = /* @__PURE__ */ (function(e) {
  return e[e.MATCHER_NOT_FOUND = 1] = "MATCHER_NOT_FOUND", e[e.NAVIGATION_GUARD_REDIRECT = 2] = "NAVIGATION_GUARD_REDIRECT", e[e.NAVIGATION_ABORTED = 4] = "NAVIGATION_ABORTED", e[e.NAVIGATION_CANCELLED = 8] = "NAVIGATION_CANCELLED", e[e.NAVIGATION_DUPLICATED = 16] = "NAVIGATION_DUPLICATED", e;
})({});
const Rl = Symbol("");
pe.MATCHER_NOT_FOUND + "", pe.NAVIGATION_GUARD_REDIRECT + "", pe.NAVIGATION_ABORTED + "", pe.NAVIGATION_CANCELLED + "", pe.NAVIGATION_DUPLICATED + "";
function on(e, t) {
  return ue(/* @__PURE__ */ new Error(), {
    type: e,
    [Rl]: !0
  }, t);
}
function lt(e, t) {
  return e instanceof Error && Rl in e && (t == null || !!(e.type & t));
}
const Au = [
  "params",
  "query",
  "hash"
];
function xu(e) {
  if (typeof e == "string") return e;
  if (e.path != null) return e.path;
  const t = {};
  for (const n of Au) n in e && (t[n] = e[n]);
  return JSON.stringify(t, null, 2);
}
function Cu(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let s = 0; s < n.length; ++s) {
    const i = n[s].replace(wl, " "), r = i.indexOf("="), l = Pn(r < 0 ? i : i.slice(0, r)), o = r < 0 ? null : Pn(i.slice(r + 1));
    if (l in t) {
      let a = t[l];
      Ge(a) || (a = t[l] = [a]), a.push(o);
    } else t[l] = o;
  }
  return t;
}
function er(e) {
  let t = "";
  for (let n in e) {
    const s = e[n];
    if (n = lu(n), s == null) {
      s !== void 0 && (t += (t.length ? "&" : "") + n);
      continue;
    }
    (Ge(s) ? s.map((i) => i && Gs(i)) : [s && Gs(s)]).forEach((i) => {
      i !== void 0 && (t += (t.length ? "&" : "") + n, i != null && (t += "=" + i));
    });
  }
  return t;
}
function Ru(e) {
  const t = {};
  for (const n in e) {
    const s = e[n];
    s !== void 0 && (t[n] = Ge(s) ? s.map((i) => i == null ? null : "" + i) : s == null ? s : "" + s);
  }
  return t;
}
const ku = Symbol(""), tr = Symbol(""), gi = Symbol(""), mi = Symbol(""), qs = Symbol("");
function dn() {
  let e = [];
  function t(s) {
    return e.push(s), () => {
      const i = e.indexOf(s);
      i > -1 && e.splice(i, 1);
    };
  }
  function n() {
    e = [];
  }
  return {
    add: t,
    list: () => e.slice(),
    reset: n
  };
}
function _t(e, t, n, s, i, r = (l) => l()) {
  const l = s && (s.enterCallbacks[i] = s.enterCallbacks[i] || []);
  return () => new Promise((o, a) => {
    const c = (m) => {
      m === !1 ? a(on(pe.NAVIGATION_ABORTED, {
        from: n,
        to: t
      })) : m instanceof Error ? a(m) : Su(m) ? a(on(pe.NAVIGATION_GUARD_REDIRECT, {
        from: t,
        to: m
      })) : (l && s.enterCallbacks[i] === l && typeof m == "function" && l.push(m), o());
    }, f = r(() => e.call(s && s.instances[i], t, n, c));
    let h = Promise.resolve(f);
    e.length < 3 && (h = h.then(c)), h.catch((m) => a(m));
  });
}
function Os(e, t, n, s, i = (r) => r()) {
  const r = [];
  for (const l of e)
    for (const o in l.components) {
      let a = l.components[o];
      if (!(t !== "beforeRouteEnter" && !l.instances[o]))
        if (vl(a)) {
          const c = (a.__vccOpts || a)[t];
          c && r.push(_t(c, n, s, l, o, i));
        } else {
          let c = a();
          r.push(() => c.then((f) => {
            if (!f) throw new Error(`Couldn't resolve component "${o}" at "${l.path}"`);
            const h = qa(f) ? f.default : f;
            l.mods[o] = f, l.components[o] = h;
            const m = (h.__vccOpts || h)[t];
            return m && _t(m, n, s, l, o, i)();
          }));
        }
    }
  return r;
}
function Mu(e, t) {
  const n = [], s = [], i = [], r = Math.max(t.matched.length, e.matched.length);
  for (let l = 0; l < r; l++) {
    const o = t.matched[l];
    o && (e.matched.find((c) => ln(c, o)) ? s.push(o) : n.push(o));
    const a = e.matched[l];
    a && (t.matched.find((c) => ln(c, a)) || i.push(a));
  }
  return [
    n,
    s,
    i
  ];
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
function Tu(e = "") {
  let t = [], n = [[Ps, {}]], s = 0;
  e = gu(e);
  function i(o, a = {}) {
    s++, s !== n.length && n.splice(s), n.push([o, a]);
  }
  function r(o, a, { direction: c, delta: f }) {
    const h = {
      direction: c,
      delta: f,
      type: Ws.pop
    };
    for (const m of t) m(o, a, h);
  }
  const l = {
    location: Ps,
    state: {},
    base: e,
    createHref: yu.bind(null, e),
    replace(o, a) {
      n.splice(s--, 1), i(o, a);
    },
    push(o, a) {
      i(o, a);
    },
    listen(o) {
      return t.push(o), () => {
        const a = t.indexOf(o);
        a > -1 && t.splice(a, 1);
      };
    },
    destroy() {
      t = [], n = [[Ps, {}]], s = 0;
    },
    go(o, a = !0) {
      const c = this.location, f = o < 0 ? Qi.back : Qi.forward;
      s = Math.max(0, Math.min(s + o, n.length - 1)), a && r(this.location, c, {
        direction: f,
        delta: o
      });
    }
  };
  return Object.defineProperty(l, "location", {
    enumerable: !0,
    get: () => n[s][0]
  }), Object.defineProperty(l, "state", {
    enumerable: !0,
    get: () => n[s][1]
  }), l;
}
let Lt = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.Group = 2] = "Group", e;
})({});
var be = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.ParamRegExp = 2] = "ParamRegExp", e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd", e[e.EscapeNext = 4] = "EscapeNext", e;
})(be || {});
const Pu = {
  type: Lt.Static,
  value: ""
}, Ou = /[a-zA-Z0-9_]/;
function Nu(e) {
  if (!e) return [[]];
  if (e === "/") return [[Pu]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(g) {
    throw new Error(`ERR (${n})/"${c}": ${g}`);
  }
  let n = be.Static, s = n;
  const i = [];
  let r;
  function l() {
    r && i.push(r), r = [];
  }
  let o = 0, a, c = "", f = "";
  function h() {
    c && (n === be.Static ? r.push({
      type: Lt.Static,
      value: c
    }) : n === be.Param || n === be.ParamRegExp || n === be.ParamRegExpEnd ? (r.length > 1 && (a === "*" || a === "+") && t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`), r.push({
      type: Lt.Param,
      value: c,
      regexp: f,
      repeatable: a === "*" || a === "+",
      optional: a === "*" || a === "?"
    })) : t("Invalid state to consume buffer"), c = "");
  }
  function m() {
    c += a;
  }
  for (; o < e.length; ) {
    if (a = e[o++], a === "\\" && n !== be.ParamRegExp) {
      s = n, n = be.EscapeNext;
      continue;
    }
    switch (n) {
      case be.Static:
        a === "/" ? (c && h(), l()) : a === ":" ? (h(), n = be.Param) : m();
        break;
      case be.EscapeNext:
        m(), n = s;
        break;
      case be.Param:
        a === "(" ? n = be.ParamRegExp : Ou.test(a) ? m() : (h(), n = be.Static, a !== "*" && a !== "?" && a !== "+" && o--);
        break;
      case be.ParamRegExp:
        a === ")" ? f[f.length - 1] == "\\" ? f = f.slice(0, -1) + a : n = be.ParamRegExpEnd : f += a;
        break;
      case be.ParamRegExpEnd:
        h(), n = be.Static, a !== "*" && a !== "?" && a !== "+" && o--, f = "";
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return n === be.ParamRegExp && t(`Unfinished custom RegExp for param "${c}"`), h(), l(), i;
}
const nr = "[^/]+?", Iu = {
  sensitive: !1,
  strict: !1,
  start: !0,
  end: !0
};
var xe = /* @__PURE__ */ (function(e) {
  return e[e._multiplier = 10] = "_multiplier", e[e.Root = 90] = "Root", e[e.Segment = 40] = "Segment", e[e.SubSegment = 30] = "SubSegment", e[e.Static = 40] = "Static", e[e.Dynamic = 20] = "Dynamic", e[e.BonusCustomRegExp = 10] = "BonusCustomRegExp", e[e.BonusWildcard = -50] = "BonusWildcard", e[e.BonusRepeatable = -20] = "BonusRepeatable", e[e.BonusOptional = -8] = "BonusOptional", e[e.BonusStrict = 0.7000000000000001] = "BonusStrict", e[e.BonusCaseSensitive = 0.25] = "BonusCaseSensitive", e;
})(xe || {});
const Du = /[.+*?^${}()[\]/\\]/g;
function Lu(e, t) {
  const n = ue({}, Iu, t), s = [];
  let i = n.start ? "^" : "";
  const r = [];
  for (const c of e) {
    const f = c.length ? [] : [xe.Root];
    n.strict && !c.length && (i += "/");
    for (let h = 0; h < c.length; h++) {
      const m = c[h];
      let g = xe.Segment + (n.sensitive ? xe.BonusCaseSensitive : 0);
      if (m.type === Lt.Static)
        h || (i += "/"), i += m.value.replace(Du, "\\$&"), g += xe.Static;
      else if (m.type === Lt.Param) {
        const { value: A, repeatable: _, optional: M, regexp: I } = m;
        r.push({
          name: A,
          repeatable: _,
          optional: M
        });
        const v = I || nr;
        if (v !== nr) {
          g += xe.BonusCustomRegExp;
          try {
            `${v}`;
          } catch (S) {
            throw new Error(`Invalid custom RegExp for param "${A}" (${v}): ` + S.message);
          }
        }
        let R = _ ? `((?:${v})(?:/(?:${v}))*)` : `(${v})`;
        h || (R = M && c.length < 2 ? `(?:/${R})` : "/" + R), M && (R += "?"), i += R, g += xe.Dynamic, M && (g += xe.BonusOptional), _ && (g += xe.BonusRepeatable), v === ".*" && (g += xe.BonusWildcard);
      }
      f.push(g);
    }
    s.push(f);
  }
  if (n.strict && n.end) {
    const c = s.length - 1;
    s[c][s[c].length - 1] += xe.BonusStrict;
  }
  n.strict || (i += "/?"), n.end ? i += "$" : n.strict && !i.endsWith("/") && (i += "(?:/|$)");
  const l = new RegExp(i, n.sensitive ? "" : "i");
  function o(c) {
    const f = c.match(l), h = {};
    if (!f) return null;
    for (let m = 1; m < f.length; m++) {
      const g = f[m] || "", A = r[m - 1];
      h[A.name] = g && A.repeatable ? g.split("/") : g;
    }
    return h;
  }
  function a(c) {
    let f = "", h = !1;
    for (const m of e) {
      (!h || !f.endsWith("/")) && (f += "/"), h = !1;
      for (const g of m) if (g.type === Lt.Static) f += g.value;
      else if (g.type === Lt.Param) {
        const { value: A, repeatable: _, optional: M } = g, I = A in c ? c[A] : "";
        if (Ge(I) && !_) throw new Error(`Provided param "${A}" is an array but it is not repeatable (* or + modifiers)`);
        const v = Ge(I) ? I.join("/") : I;
        if (!v) if (M)
          m.length < 2 && (f.endsWith("/") ? f = f.slice(0, -1) : h = !0);
        else throw new Error(`Missing required param "${A}"`);
        f += v;
      }
    }
    return f || "/";
  }
  return {
    re: l,
    score: s,
    keys: r,
    parse: o,
    stringify: a
  };
}
function $u(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const s = t[n] - e[n];
    if (s) return s;
    n++;
  }
  return e.length < t.length ? e.length === 1 && e[0] === xe.Static + xe.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === xe.Static + xe.Segment ? 1 : -1 : 0;
}
function kl(e, t) {
  let n = 0;
  const s = e.score, i = t.score;
  for (; n < s.length && n < i.length; ) {
    const r = $u(s[n], i[n]);
    if (r) return r;
    n++;
  }
  if (Math.abs(i.length - s.length) === 1) {
    if (sr(s)) return 1;
    if (sr(i)) return -1;
  }
  return i.length - s.length;
}
function sr(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const Vu = {
  strict: !1,
  end: !0,
  sensitive: !1
};
function Fu(e, t, n) {
  const s = Lu(Nu(e.path), n), i = ue(s, {
    record: e,
    parent: t,
    children: [],
    alias: []
  });
  return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function Hu(e, t) {
  const n = [], s = /* @__PURE__ */ new Map();
  t = Ji(Vu, t);
  function i(h) {
    return s.get(h);
  }
  function r(h, m, g) {
    const A = !g, _ = rr(h);
    _.aliasOf = g && g.record;
    const M = Ji(t, h), I = [_];
    if ("alias" in h) {
      const S = typeof h.alias == "string" ? [h.alias] : h.alias;
      for (const z of S) I.push(rr(ue({}, _, {
        components: g ? g.record.components : _.components,
        path: z,
        aliasOf: g ? g.record : _
      })));
    }
    let v, R;
    for (const S of I) {
      const { path: z } = S;
      if (m && z[0] !== "/") {
        const j = m.record.path, b = j[j.length - 1] === "/" ? "" : "/";
        S.path = m.record.path + (z && b + z);
      }
      if (v = Fu(S, m, M), g ? g.alias.push(v) : (R = R || v, R !== v && R.alias.push(v), A && h.name && !lr(v) && l(h.name)), Ml(v) && a(v), _.children) {
        const j = _.children;
        for (let b = 0; b < j.length; b++) r(j[b], v, g && g.children[b]);
      }
      g = g || v;
    }
    return R ? () => {
      l(R);
    } : En;
  }
  function l(h) {
    if (Cl(h)) {
      const m = s.get(h);
      m && (s.delete(h), n.splice(n.indexOf(m), 1), m.children.forEach(l), m.alias.forEach(l));
    } else {
      const m = n.indexOf(h);
      m > -1 && (n.splice(m, 1), h.record.name && s.delete(h.record.name), h.children.forEach(l), h.alias.forEach(l));
    }
  }
  function o() {
    return n;
  }
  function a(h) {
    const m = zu(h, n);
    n.splice(m, 0, h), h.record.name && !lr(h) && s.set(h.record.name, h);
  }
  function c(h, m) {
    let g, A = {}, _, M;
    if ("name" in h && h.name) {
      if (g = s.get(h.name), !g) throw on(pe.MATCHER_NOT_FOUND, { location: h });
      M = g.record.name, A = ue(ir(m.params, g.keys.filter((R) => !R.optional).concat(g.parent ? g.parent.keys.filter((R) => R.optional) : []).map((R) => R.name)), h.params && ir(h.params, g.keys.map((R) => R.name))), _ = g.stringify(A);
    } else if (h.path != null)
      _ = h.path, g = n.find((R) => R.re.test(_)), g && (A = g.parse(_), M = g.record.name);
    else {
      if (g = m.name ? s.get(m.name) : n.find((R) => R.re.test(m.path)), !g) throw on(pe.MATCHER_NOT_FOUND, {
        location: h,
        currentLocation: m
      });
      M = g.record.name, A = ue({}, m.params, h.params), _ = g.stringify(A);
    }
    const I = [];
    let v = g;
    for (; v; )
      I.unshift(v.record), v = v.parent;
    return {
      name: M,
      path: _,
      params: A,
      matched: I,
      meta: Uu(I)
    };
  }
  e.forEach((h) => r(h));
  function f() {
    n.length = 0, s.clear();
  }
  return {
    addRoute: r,
    resolve: c,
    removeRoute: l,
    clearRoutes: f,
    getRoutes: o,
    getRecordMatcher: i
  };
}
function ir(e, t) {
  const n = {};
  for (const s of t) s in e && (n[s] = e[s]);
  return n;
}
function rr(e) {
  const t = {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: e.aliasOf,
    beforeEnter: e.beforeEnter,
    props: Bu(e),
    children: e.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in e ? e.components || null : e.component && { default: e.component }
  };
  return Object.defineProperty(t, "mods", { value: {} }), t;
}
function Bu(e) {
  const t = {}, n = e.props || !1;
  if ("component" in e) t.default = n;
  else for (const s in e.components) t[s] = typeof n == "object" ? n[s] : n;
  return t;
}
function lr(e) {
  for (; e; ) {
    if (e.record.aliasOf) return !0;
    e = e.parent;
  }
  return !1;
}
function Uu(e) {
  return e.reduce((t, n) => ue(t, n.meta), {});
}
function zu(e, t) {
  let n = 0, s = t.length;
  for (; n !== s; ) {
    const r = n + s >> 1;
    kl(e, t[r]) < 0 ? s = r : n = r + 1;
  }
  const i = ju(e);
  return i && (s = t.lastIndexOf(i, s - 1)), s;
}
function ju(e) {
  let t = e;
  for (; t = t.parent; ) if (Ml(t) && kl(e, t) === 0) return t;
}
function Ml({ record: e }) {
  return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function or(e) {
  const t = Ut(gi), n = Ut(mi), s = ge(() => {
    const a = Ae(e.to);
    return t.resolve(a);
  }), i = ge(() => {
    const { matched: a } = s.value, { length: c } = a, f = a[c - 1], h = n.matched;
    if (!f || !h.length) return -1;
    const m = h.findIndex(ln.bind(null, f));
    if (m > -1) return m;
    const g = ar(a[c - 2]);
    return c > 1 && ar(f) === g && h[h.length - 1].path !== g ? h.findIndex(ln.bind(null, a[c - 2])) : m;
  }), r = ge(() => i.value > -1 && Zu(n.params, s.value.params)), l = ge(() => i.value > -1 && i.value === n.matched.length - 1 && xl(n.params, s.value.params));
  function o(a = {}) {
    if (Wu(a)) {
      const c = t[Ae(e.replace) ? "replace" : "push"](Ae(e.to)).catch(En);
      return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => c), c;
    }
    return Promise.resolve();
  }
  return {
    route: s,
    href: ge(() => s.value.href),
    isActive: r,
    isExactActive: l,
    navigate: o
  };
}
function Ku(e) {
  return e.length === 1 ? e[0] : e;
}
const Gu = /* @__PURE__ */ De({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: !0
    },
    replace: Boolean,
    activeClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    },
    viewTransition: Boolean
  },
  useLink: or,
  setup(e, { slots: t }) {
    const n = /* @__PURE__ */ rs(or(e)), { options: s } = Ut(gi), i = ge(() => ({
      [ur(e.activeClass, s.linkActiveClass, "router-link-active")]: n.isActive,
      [ur(e.exactActiveClass, s.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const r = t.default && Ku(t.default(n));
      return e.custom ? r : pl("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: i.value
      }, r);
    };
  }
}), ds = Gu;
function Wu(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function Zu(e, t) {
  for (const n in t) {
    const s = t[n], i = e[n];
    if (typeof s == "string") {
      if (s !== i) return !1;
    } else if (!Ge(i) || i.length !== s.length || s.some((r, l) => r.valueOf() !== i[l].valueOf())) return !1;
  }
  return !0;
}
function ar(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const ur = (e, t, n) => e ?? t ?? n, qu = /* @__PURE__ */ De({
  name: "RouterView",
  inheritAttrs: !1,
  props: {
    name: {
      type: String,
      default: "default"
    },
    route: Object
  },
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t, slots: n }) {
    const s = Ut(qs), i = ge(() => e.route || s.value), r = Ut(tr, 0), l = ge(() => {
      let c = Ae(r);
      const { matched: f } = i.value;
      let h;
      for (; (h = f[c]) && !h.components; ) c++;
      return c;
    }), o = ge(() => i.value.matched[l.value]);
    _s(tr, ge(() => l.value + 1)), _s(ku, o), _s(qs, i);
    const a = /* @__PURE__ */ ee();
    return os(() => [
      a.value,
      o.value,
      e.name
    ], ([c, f, h], [m, g, A]) => {
      f && (f.instances[h] = c, g && g !== f && c && c === m && (f.leaveGuards.size || (f.leaveGuards = g.leaveGuards), f.updateGuards.size || (f.updateGuards = g.updateGuards))), c && f && (!g || !ln(f, g) || !m) && (f.enterCallbacks[h] || []).forEach((_) => _(c));
    }, { flush: "post" }), () => {
      const c = i.value, f = e.name, h = o.value, m = h && h.components[f];
      if (!m) return cr(n.default, {
        Component: m,
        route: c
      });
      const g = h.props[f], A = g ? g === !0 ? c.params : typeof g == "function" ? g(c) : g : null, M = pl(m, ue({}, A, t, {
        onVnodeUnmounted: (I) => {
          I.component.isUnmounted && (h.instances[f] = null);
        },
        ref: a
      }));
      return cr(n.default, {
        Component: M,
        route: c
      }) || M;
    };
  }
});
function cr(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const Tl = qu;
function Ju(e) {
  const t = Hu(e.routes, e), n = e.parseQuery || Cu, s = e.stringifyQuery || er, i = e.history, r = dn(), l = dn(), o = dn(), a = /* @__PURE__ */ co(yt);
  let c = yt;
  Xt && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const f = Ms.bind(null, (x) => "" + x), h = Ms.bind(null, au), m = Ms.bind(null, Pn);
  function g(x, H) {
    let L, K;
    return Cl(x) ? (L = t.getRecordMatcher(x), K = H) : K = x, t.addRoute(K, L);
  }
  function A(x) {
    const H = t.getRecordMatcher(x);
    H && t.removeRoute(H);
  }
  function _() {
    return t.getRoutes().map((x) => x.record);
  }
  function M(x) {
    return !!t.getRecordMatcher(x);
  }
  function I(x, H) {
    if (H = ue({}, H || a.value), typeof x == "string") {
      const w = Ts(n, x, H.path), E = t.resolve({ path: w.path }, H), C = i.createHref(w.fullPath);
      return ue(w, E, {
        params: m(E.params),
        hash: Pn(w.hash),
        redirectedFrom: void 0,
        href: C
      });
    }
    let L;
    if (x.path != null)
      L = ue({}, x, { path: Ts(n, x.path, H.path).path });
    else {
      const w = ue({}, x.params);
      for (const E in w) w[E] == null && delete w[E];
      L = ue({}, x, { params: h(w) }), H.params = h(H.params);
    }
    const K = t.resolve(L, H), u = x.hash || "";
    K.params = f(m(K.params));
    const p = fu(s, ue({}, x, {
      hash: ru(u),
      path: K.path
    })), y = i.createHref(p);
    return ue({
      fullPath: p,
      hash: u,
      query: s === er ? Ru(x.query) : x.query || {}
    }, K, {
      redirectedFrom: void 0,
      href: y
    });
  }
  function v(x) {
    return typeof x == "string" ? Ts(n, x, a.value.path) : ue({}, x);
  }
  function R(x, H) {
    if (c !== x) return on(pe.NAVIGATION_CANCELLED, {
      from: H,
      to: x
    });
  }
  function S(x) {
    return b(x);
  }
  function z(x) {
    return S(ue(v(x), { replace: !0 }));
  }
  function j(x, H) {
    const L = x.matched[x.matched.length - 1];
    if (L && L.redirect) {
      const { redirect: K } = L;
      let u = typeof K == "function" ? K(x, H) : K;
      return typeof u == "string" && (u = u.includes("?") || u.includes("#") ? u = v(u) : { path: u }, u.params = {}), ue({
        query: x.query,
        hash: x.hash,
        params: u.path != null ? {} : x.params
      }, u);
    }
  }
  function b(x, H) {
    const L = c = I(x), K = a.value, u = x.state, p = x.force, y = x.replace === !0, w = j(L, K);
    if (w) return b(ue(v(w), {
      state: typeof w == "object" ? ue({}, u, w.state) : u,
      force: p,
      replace: y
    }), H || L);
    const E = L;
    E.redirectedFrom = H;
    let C;
    return !p && du(s, K, L) && (C = on(pe.NAVIGATION_DUPLICATED, {
      to: E,
      from: K
    }), Rt(K, K, !0, !1)), (C ? Promise.resolve(C) : X(E, K)).catch((T) => lt(T) ? lt(T, pe.NAVIGATION_GUARD_REDIRECT) ? T : Gt(T) : Ct(T, E, K)).then((T) => {
      if (T) {
        if (lt(T, pe.NAVIGATION_GUARD_REDIRECT))
          return b(ue({ replace: y }, v(T.to), {
            state: typeof T.to == "object" ? ue({}, u, T.to.state) : u,
            force: p
          }), H || E);
      } else T = Le(E, K, !0, y, u);
      return he(E, K, T), T;
    });
  }
  function V(x, H) {
    const L = R(x, H);
    return L ? Promise.reject(L) : Promise.resolve();
  }
  function J(x) {
    const H = kt.values().next().value;
    return H && typeof H.runWithContext == "function" ? H.runWithContext(x) : x();
  }
  function X(x, H) {
    let L;
    const [K, u, p] = Mu(x, H);
    L = Os(K.reverse(), "beforeRouteLeave", x, H);
    for (const w of K) w.leaveGuards.forEach((E) => {
      L.push(_t(E, x, H));
    });
    const y = V.bind(null, x, H);
    return L.push(y), $e(L).then(() => {
      L = [];
      for (const w of r.list()) L.push(_t(w, x, H));
      return L.push(y), $e(L);
    }).then(() => {
      L = Os(u, "beforeRouteUpdate", x, H);
      for (const w of u) w.updateGuards.forEach((E) => {
        L.push(_t(E, x, H));
      });
      return L.push(y), $e(L);
    }).then(() => {
      L = [];
      for (const w of p) if (w.beforeEnter) if (Ge(w.beforeEnter)) for (const E of w.beforeEnter) L.push(_t(E, x, H));
      else L.push(_t(w.beforeEnter, x, H));
      return L.push(y), $e(L);
    }).then(() => (x.matched.forEach((w) => w.enterCallbacks = {}), L = Os(p, "beforeRouteEnter", x, H, J), L.push(y), $e(L))).then(() => {
      L = [];
      for (const w of l.list()) L.push(_t(w, x, H));
      return L.push(y), $e(L);
    }).catch((w) => lt(w, pe.NAVIGATION_CANCELLED) ? w : Promise.reject(w));
  }
  function he(x, H, L) {
    o.list().forEach((K) => J(() => K(x, H, L)));
  }
  function Le(x, H, L, K, u) {
    const p = R(x, H);
    if (p) return p;
    const y = H === yt, w = Xt ? history.state : {};
    L && (K || y ? i.replace(x.fullPath, ue({ scroll: y && w && w.scroll }, u)) : i.push(x.fullPath, u)), a.value = x, Rt(x, H, L, y), Gt();
  }
  let st;
  function gt() {
    st || (st = i.listen((x, H, L) => {
      if (!Mt.listening) return;
      const K = I(x), u = j(K, Mt.currentRoute.value);
      if (u) {
        b(ue(u, {
          replace: !0,
          force: !0
        }), K).catch(En);
        return;
      }
      c = K;
      const p = a.value;
      Xt && wu(Xi(p.fullPath, L.delta), vu()), X(K, p).catch((y) => lt(y, pe.NAVIGATION_ABORTED | pe.NAVIGATION_CANCELLED) ? y : lt(y, pe.NAVIGATION_GUARD_REDIRECT) ? (b(ue(v(y.to), { force: !0 }), K).then((w) => {
        lt(w, pe.NAVIGATION_ABORTED | pe.NAVIGATION_DUPLICATED) && !L.delta && L.type === Ws.pop && i.go(-1, !1);
      }).catch(En), Promise.reject()) : (L.delta && i.go(-L.delta, !1), Ct(y, K, p))).then((y) => {
        y = y || Le(K, p, !1), y && (L.delta && !lt(y, pe.NAVIGATION_CANCELLED) ? i.go(-L.delta, !1) : L.type === Ws.pop && lt(y, pe.NAVIGATION_ABORTED | pe.NAVIGATION_DUPLICATED) && i.go(-1, !1)), he(K, p, y);
      }).catch(En);
    }));
  }
  let an = dn(), un = dn(), mt;
  function Ct(x, H, L) {
    Gt(x);
    const K = un.list();
    return K.length ? K.forEach((u) => u(x, H, L)) : console.error(x), Promise.reject(x);
  }
  function hs() {
    return mt && a.value !== yt ? Promise.resolve() : new Promise((x, H) => {
      an.add([x, H]);
    });
  }
  function Gt(x) {
    return mt || (mt = !x, gt(), an.list().forEach(([H, L]) => x ? L(x) : H()), an.reset()), x;
  }
  function Rt(x, H, L, K) {
    const { scrollBehavior: u } = e;
    if (!Xt || !u) return Promise.resolve();
    const p = !L && Eu(Xi(x.fullPath, 0)) || (K || !L) && history.state && history.state.scroll || null;
    return Ft().then(() => u(x, H, p)).then((y) => y && _u(y)).catch((y) => Ct(y, x, H));
  }
  const Te = (x) => i.go(x);
  let Wt;
  const kt = /* @__PURE__ */ new Set(), Mt = {
    currentRoute: a,
    listening: !0,
    addRoute: g,
    removeRoute: A,
    clearRoutes: t.clearRoutes,
    hasRoute: M,
    getRoutes: _,
    resolve: I,
    options: e,
    push: S,
    replace: z,
    go: Te,
    back: () => Te(-1),
    forward: () => Te(1),
    beforeEach: r.add,
    beforeResolve: l.add,
    afterEach: o.add,
    onError: un.add,
    isReady: hs,
    install(x) {
      x.component("RouterLink", ds), x.component("RouterView", Tl), x.config.globalProperties.$router = Mt, Object.defineProperty(x.config.globalProperties, "$route", {
        enumerable: !0,
        get: () => Ae(a)
      }), Xt && !Wt && a.value === yt && (Wt = !0, S(i.location).catch((K) => {
      }));
      const H = {};
      for (const K in yt) Object.defineProperty(H, K, {
        get: () => a.value[K],
        enumerable: !0
      });
      x.provide(gi, Mt), x.provide(mi, /* @__PURE__ */ Lr(H)), x.provide(qs, a);
      const L = x.unmount;
      kt.add(x), x.unmount = function() {
        kt.delete(x), kt.size < 1 && (c = yt, st && st(), st = null, a.value = yt, Wt = !1, mt = !1), L();
      };
    }
  };
  function $e(x) {
    return x.reduce((H, L) => H.then(() => J(L)), Promise.resolve());
  }
  return Mt;
}
function Yu(e) {
  return Ut(mi);
}
const Qu = {
  class: "icon",
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}, Xu = ["d"], re = /* @__PURE__ */ De({
  __name: "UiIcon",
  props: {
    name: {}
  },
  setup(e) {
    const t = {
      home: "M3 11 12 4l9 7M5 10v10h14V10",
      settings: "M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z",
      menu: "M4 6h16M4 12h16M4 18h16",
      sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
      moon: "M20.5 13a8.5 8.5 0 1 1-9.5-9.5A7 7 0 0 0 20.5 13Z",
      arrow: "M5 12h14m-5-5 5 5-5 5",
      chevron: "m6 9 6 6 6-6",
      drop: "M12 3C9 8 5 11 5 15a7 7 0 0 0 14 0c0-4-4-7-7-12ZM8 15a4 4 0 0 0 4 4",
      thermo: "M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0ZM12 10v7",
      pump: "M8 3h8m-4 0v4m-4 14h8m-4 0v-4M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M3 9v6m18-6v6m-18-3h4m10 0h4m-9-3v6m-3-3h6",
      clock: "M20.5 12a8.5 8.5 0 1 0-17 0 8.5 8.5 0 0 0 17 0M12 7v5l3 2",
      calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2",
      sliders: "M4 7h4m4 0h8M4 17h9m4 0h3M12 7a2 2 0 1 0-4 0 2 2 0 0 0 4 0M17 17a2 2 0 1 0-4 0 2 2 0 0 0 4 0",
      link: "m10 13 4-4m-5 8-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 6a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2",
      plus: "M12 5v14M5 12h14",
      trash: "M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6",
      check: "m5 12 4 4L19 6",
      info: "M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0M12 11v6m0-10v.1",
      eye: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0",
      play: "m8 4 12 8-12 8Z",
      warning: "m12 3 10 18H2L12 3ZM12 9v5m0 3v.1",
      refresh: "M20 7v5h-5M4 17v-5h5M5.5 7a8 8 0 0 1 13 0L20 12M4 12l1.5 5a8 8 0 0 0 13 0",
      close: "m6 6 12 12M6 18 18 6"
    };
    return (n, s) => (P(), D("svg", Qu, [
      d("path", {
        d: t[e.name] || t.info
      }, null, 8, Xu)
    ]));
  }
}), ec = {
  class: "app-navigation",
  "aria-label": "Hauptnavigation"
}, tc = /* @__PURE__ */ De({
  __name: "AppNavigation",
  setup(e) {
    const t = Yu(), n = [
      { to: "/", name: "dashboard", label: "Übersicht", icon: "home" },
      { to: "/settings", name: "settings", label: "Einstellungen", icon: "settings" }
    ];
    return (s, i) => (P(), D("nav", ec, [
      (P(), D(Y, null, we(n, (r) => G(Ae(ds), {
        key: r.name,
        to: r.to,
        class: Fe({ active: Ae(t).name === r.name })
      }, {
        default: Cn(() => [
          G(re, {
            name: r.icon
          }, null, 8, ["name"]),
          d("span", null, F(r.label), 1)
        ]),
        _: 2
      }, 1032, ["to", "class"])), 64))
    ]));
  }
});
function nc(e) {
  const t = /* @__PURE__ */ ee(!1);
  let n;
  const s = () => {
    t.value = n?.matches ?? !1;
  };
  return ai(() => {
    n = window.matchMedia?.(e), s(), n?.addEventListener("change", s);
  }), ui(() => n?.removeEventListener("change", s)), t;
}
const sc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%2310151d'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", ic = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%23eef4fc'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", rc = ["data-theme"], lc = { class: "app-header" }, oc = { class: "header-inner" }, ac = ["src"], uc = { class: "header-actions" }, cc = ["disabled", "aria-label"], fc = ["aria-label"], dc = { class: "panel-viewport" }, hc = { class: "page-footer" }, pc = /* @__PURE__ */ De({
  __name: "App",
  props: {
    state: {},
    saveSettings: {},
    importHistory: {},
    resetLearning: {}
  },
  emits: ["refresh"],
  setup(e) {
    const t = e, n = nc("(max-width: 640px)"), s = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), r = ge(() => i.value ?? !!t.state.darkMode);
    return (l, o) => (P(), D("div", {
      class: "app-shell",
      "data-theme": r.value ? "dark" : "light"
    }, [
      d("header", lc, [
        d("div", oc, [
          G(Ae(ds), {
            class: "brand",
            to: "/",
            "aria-label": "Zirkulation – zur Übersicht"
          }, {
            default: Cn(() => [
              d("img", {
                class: "brand-logo",
                src: r.value ? Ae(ic) : Ae(sc),
                alt: "",
                width: "38",
                height: "38"
              }, null, 8, ac),
              o[3] || (o[3] = d("span", { class: "brand-wordmark" }, [
                d("strong", null, "Warmwasser"),
                d("span", null, "Zirkulation")
              ], -1))
            ]),
            _: 1
          }),
          (P(), At(ko, {
            to: s.value || "body",
            disabled: !Ae(n) || !s.value
          }, [
            G(tc)
          ], 8, ["to", "disabled"])),
          d("div", uc, [
            d("button", {
              class: "icon-button refresh-button",
              disabled: e.state.loading,
              "aria-label": e.state.loading ? "Wird geladen …" : "Aktualisieren",
              title: "Aktualisieren",
              onClick: o[0] || (o[0] = (a) => l.$emit("refresh"))
            }, [
              G(re, { name: "refresh" })
            ], 8, cc),
            d("button", {
              class: "icon-button theme-button",
              "aria-label": r.value ? "Helle Ansicht aktivieren" : "Dunkle Ansicht aktivieren",
              onClick: o[1] || (o[1] = (a) => i.value = !r.value)
            }, [
              G(re, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, fc)
          ])
        ])
      ]),
      d("div", dc, [
        G(Ae(Tl), null, {
          default: Cn(({ Component: a }) => [
            (P(), At(Oo, null, [
              (P(), At(Lo(a), {
                state: e.state,
                "save-settings": e.saveSettings,
                "import-history": e.importHistory,
                "reset-learning": e.resetLearning,
                onRefresh: o[2] || (o[2] = (c) => l.$emit("refresh"))
              }, null, 40, ["state", "save-settings", "import-history", "reset-learning"]))
            ], 1024))
          ]),
          _: 1
        }),
        d("footer", hc, [
          d("span", null, [
            o[4] || (o[4] = d("i", { class: "status-dot" }, null, -1)),
            e.state.error ? (P(), D(Y, { key: 0 }, [
              Z("Verbindung unterbrochen")
            ], 64)) : e.state.updatedAt ? (P(), D(Y, { key: 1 }, [
              Z("Aktualisiert " + F(new Date(e.state.updatedAt).toLocaleTimeString("de-DE")) + " · alle 15 Sekunden", 1)
            ], 64)) : (P(), D(Y, { key: 2 }, [
              Z("Verbindung mit Home Assistant")
            ], 64))
          ]),
          o[5] || (o[5] = d("span", null, "Warmwasser-Zirkulation", -1))
        ])
      ]),
      d("div", {
        ref_key: "bottomNavigation",
        ref: s,
        class: "bottom-navigation"
      }, null, 512)
    ], 8, rc));
  }
}), fr = () => ({
  darkMode: !1,
  entries: [],
  loading: !0,
  error: null,
  updatedAt: null
});
function gc() {
  const e = /* @__PURE__ */ rs(fr());
  return {
    state: e,
    reset() {
      Object.assign(e, fr());
    },
    setTheme(t) {
      e.darkMode = t;
    },
    receive(t) {
      if (!t || !Array.isArray(t.entries)) throw new Error("invalid_response");
      e.entries = t.entries, e.error = null, e.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    }
  };
}
function mc() {
  const e = gc();
  let t = null, n = !1, s = null, i = !1, r = !1, l = 0, o = 0;
  function a(g) {
    const A = t === null;
    t = g, e.setTheme(!!g.themes?.darkMode), A && n && e.state.updatedAt === null && m();
  }
  function c() {
    n || (n = !0, e.reset(), e.setTheme(!!t?.themes?.darkMode), s = window.setInterval(() => {
      document.visibilityState !== "hidden" && m();
    }, 15e3), m());
  }
  function f() {
    n = !1, l++, o++, s !== null && window.clearInterval(s), s = null, i = !1, r = !1;
  }
  async function h(g) {
    const A = t;
    if (!A || !n) throw new Error("unavailable");
    if (r) throw new Error("busy");
    r = !0, o++;
    const _ = l;
    try {
      if (await A.callWS(g), !n || _ !== l) throw new Error("unavailable");
      const M = await A.callWS({ type: "warmwasser_zirkulation/status" });
      if (!n || _ !== l) throw new Error("unavailable");
      e.receive(M);
    } finally {
      _ === l && (r = !1);
    }
  }
  async function m() {
    if (!t || !n || i || r) return;
    const g = l, A = ++o;
    i = !0, e.state.loading = !0;
    try {
      const _ = await t.callWS({ type: "warmwasser_zirkulation/status" });
      if (!n || g !== l || A !== o) return;
      e.receive(_);
    } catch {
      n && g === l && A === o && (e.state.error = "Betriebsdaten konnten nicht geladen werden. Verbindung und Administratorrechte prüfen.");
    } finally {
      g === l && (i = !1, e.state.loading = !1);
    }
  }
  return {
    state: e.state,
    setHass: a,
    connect: c,
    disconnect: f,
    refresh: m,
    configure: (g, A, _) => h({
      type: "warmwasser_zirkulation/configure",
      entry_id: g,
      settings: A,
      revision: _
    }),
    importHistory: (g) => h({ type: "warmwasser_zirkulation/import_history", entry_id: g }),
    resetLearning: (g) => h({ type: "warmwasser_zirkulation/reset_learning", entry_id: g, confirm: !0 })
  };
}
function yc(e, t) {
  let n = null;
  const s = () => {
    n = null;
  };
  function i(o) {
    if (s(), o.touches.length !== 1) return;
    const a = o.touches[0], c = a.clientX - e.getBoundingClientRect().left;
    c < 0 || c > 28 || o.composedPath().some((f) => f instanceof HTMLElement && f.matches('button, a, input, select, textarea, [contenteditable="true"]')) || (n = { id: a.identifier, x: a.clientX, y: a.clientY, at: performance.now() });
  }
  function r(o) {
    if (!n) return;
    if (o.touches.length !== 1) {
      s();
      return;
    }
    const a = Array.from(o.touches).find((h) => h.identifier === n.id);
    if (!a) {
      s();
      return;
    }
    const c = a.clientX - n.x, f = a.clientY - n.y;
    (c < -12 || Math.abs(f) > 24 && Math.abs(f) > Math.abs(c)) && s();
  }
  function l(o) {
    const a = n;
    if (s(), !a || o.touches.length) return;
    const c = Array.from(o.changedTouches).find((g) => g.identifier === a.id);
    if (!c) return;
    const f = c.clientX - a.x, h = Math.abs(c.clientY - a.y), m = performance.now() - a.at;
    m >= 0 && m <= 700 && f >= 70 && h <= 48 && f >= h * 1.75 && t();
  }
  return e.addEventListener("touchstart", i, { passive: !0 }), e.addEventListener("touchmove", r, { passive: !0 }), e.addEventListener("touchend", l, { passive: !0 }), e.addEventListener("touchcancel", s, { passive: !0 }), () => {
    s(), e.removeEventListener("touchstart", i), e.removeEventListener("touchmove", r), e.removeEventListener("touchend", l), e.removeEventListener("touchcancel", s);
  };
}
const bc = {
  class: "heatmap heatmap-card surface",
  "aria-label": "Zapfmuster nach Wochentag"
}, vc = { class: "heatmap-header" }, _c = {
  key: 0,
  class: "planning-note"
}, wc = {
  key: 1,
  class: "empty-heatmap"
}, Ec = { class: "heatmap-controls" }, Sc = { class: "overlay-toggles" }, Ac = { class: "heatmap-scroll" }, xc = { key: 0 }, Cc = {
  key: 1,
  class: "visually-hidden"
}, Rc = { scope: "row" }, kc = ["data-row", "data-slot", "tabindex", "onFocus", "onKeydown", "title", "aria-label", "onClick"], Mc = { class: "legend" }, Tc = {
  class: "cell-detail",
  "aria-live": "polite"
}, Pc = { class: "heatmap-help" }, Oc = { class: "subtle" }, Nc = {
  key: 2,
  class: "calendar-hint"
}, Ic = /* @__PURE__ */ De({
  __name: "UsageHeatmap",
  props: {
    data: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(!0), s = /* @__PURE__ */ ee(!0), i = /* @__PURE__ */ ee(!0), r = /* @__PURE__ */ ee({ row: 0, slot: 0 }), l = /* @__PURE__ */ ee(null), o = ge(() => {
      if (!l.value) return "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
      const A = t.data.rows.find((_) => _.key === l.value.row);
      return A ? h(A.key, l.value.slot, A.cells[l.value.slot]) : "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
    }), a = { mon: "Montag", tue: "Dienstag", wed: "Mittwoch", thu: "Donnerstag", fri: "Freitag", sat: "Samstag", sun_holiday: "Sonn-/Feiertage" }, c = (A) => `${String(Math.floor(A / 2)).padStart(2, "0")}:${A % 2 ? "30" : "00"}`, f = new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: 0 });
    function h(A, _, M) {
      const I = `${a[A]} · ${c(_)}–${c(_ + 1)}`, v = M.ratio === null ? `${I}: Keine ausreichend beobachteten Tage. ${M.partial_days} Tage mit Teilmessungen.` : `${I}: ${M.event_days} von ${M.observed_days} beobachteten Tagen mit Zapfvorgang (${f.format(M.ratio)}).${M.sufficient ? "" : " Vorläufig: noch zu wenige Beobachtungstage."}`, R = (M.allowed_windows ?? []).map((j) => `Freigabe ${j.start}–${j.end}`).join("; "), S = (M.planned_runs ?? []).map((j) => `Geplantes Vorwärmen ${j.date} ${j.start}–${j.end}`).join("; "), z = (M.actual_runs ?? []).map(m).join("; ");
      return [v, R, S, z].filter(Boolean).join(" ");
    }
    function m(A) {
      const _ = A.today ? "heute" : (/* @__PURE__ */ new Date(`${A.date}T12:00:00`)).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
      return A.running ? `Zirkulation ${_} seit ${A.start} · läuft` : `Zirkulation ${_} ${A.start}–${A.end}`;
    }
    function g(A, _, M) {
      let I = _, v = M;
      if (A.key === "ArrowRight") v = Math.min(47, M + 1);
      else if (A.key === "ArrowLeft") v = Math.max(0, M - 1);
      else if (A.key === "ArrowDown") I = Math.min(t.data.rows.length - 1, _ + 1);
      else if (A.key === "ArrowUp") I = Math.max(0, _ - 1);
      else if (A.key === "Home")
        v = 0, A.ctrlKey && (I = 0);
      else if (A.key === "End")
        v = 47, A.ctrlKey && (I = t.data.rows.length - 1);
      else return;
      A.preventDefault(), r.value = { row: I, slot: v };
      const R = A.currentTarget.closest("table");
      Ft(() => R?.querySelector(`button[data-row="${I}"][data-slot="${v}"]`)?.focus());
    }
    return (A, _) => (P(), D("section", bc, [
      d("div", vc, [
        _[3] || (_[3] = d("h3", null, "Dein Warmwasser-Rhythmus", -1)),
        d("span", null, "Letzte " + F(e.data.retention_days) + " Tage", 1)
      ]),
      _[18] || (_[18] = d("p", { class: "subtle" }, "Die Farbsättigung zeigt stufenlos den Anteil beobachteter Tage mit erkanntem Zapfvorgang je halber Stunde.", -1)),
      e.data.planning ? (P(), D("p", _c, [
        Z(F(e.data.planning.mode === "monitoring" ? "Planungsvorschau im Monitoring · automatische Schaltbefehle sind ausgeschaltet." : "Planung der nächsten " + e.data.planning.horizon_days + " Tage · Ausführung bei gültigen Live-Werten und freigegebener Steuerung."), 1),
        e.data.planning.vacation_active ? (P(), D(Y, { key: 0 }, [
          Z(" Das Urlaubsprofil bestimmt die dargestellten Freigaben.")
        ], 64)) : le("", !0)
      ])) : le("", !0),
      e.data.observed_dates ? le("", !0) : (P(), D("p", wc, "Noch keine ausreichenden Beobachtungen vorhanden. Vorhandene HA-Historie wird zum Lernstart eingelesen. Vorhandene Lücken werden nicht als „kein Verbrauch“ gewertet.")),
      d("div", Ec, [
        _[7] || (_[7] = d("span", { class: "view-label" }, "ENTNAHMEN PRO HALBER STUNDE", -1)),
        d("div", Sc, [
          d("label", null, [
            Ee(d("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (M) => n.value = M),
              type: "checkbox"
            }, null, 512), [
              [ks, n.value]
            ]),
            _[4] || (_[4] = Z("Freigaben", -1))
          ]),
          d("label", null, [
            Ee(d("input", {
              "onUpdate:modelValue": _[1] || (_[1] = (M) => s.value = M),
              type: "checkbox"
            }, null, 512), [
              [ks, s.value]
            ]),
            _[5] || (_[5] = Z("Vorwärmen", -1))
          ]),
          d("label", null, [
            Ee(d("input", {
              "onUpdate:modelValue": _[2] || (_[2] = (M) => i.value = M),
              type: "checkbox"
            }, null, 512), [
              [ks, i.value]
            ]),
            _[6] || (_[6] = Z("Zirkulationen", -1))
          ])
        ])
      ]),
      d("div", Ac, [
        d("table", null, [
          _[9] || (_[9] = d("caption", { class: "visually-hidden" }, "Zapfvorgänge nach Wochentag und halber Stunde", -1)),
          d("thead", null, [
            d("tr", null, [
              _[8] || (_[8] = d("th", { scope: "col" }, "Tag", -1)),
              (P(), D(Y, null, we(48, (M) => d("th", {
                key: M,
                scope: "col"
              }, [
                (M - 1) % 6 === 0 ? (P(), D("span", xc, F(c(M - 1)), 1)) : (P(), D("span", Cc, F(c(M - 1)), 1))
              ])), 64))
            ])
          ]),
          d("tbody", null, [
            (P(!0), D(Y, null, we(e.data.rows, (M, I) => (P(), D("tr", {
              key: M.key
            }, [
              d("th", Rc, F(a[M.key]), 1),
              (P(!0), D(Y, null, we(M.cells, (v, R) => (P(), D("td", { key: R }, [
                d("button", {
                  type: "button",
                  class: Fe(["heat-cell", { "no-data": v.ratio === null, provisional: v.ratio !== null && !v.sufficient }]),
                  "data-row": I,
                  "data-slot": R,
                  tabindex: r.value.row === I && r.value.slot === R ? 0 : -1,
                  onFocus: (S) => r.value = { row: I, slot: R },
                  onKeydown: (S) => g(S, I, R),
                  style: Dt(v.ratio === null ? void 0 : { "--usage": v.ratio }),
                  title: h(M.key, R, v),
                  "aria-label": h(M.key, R, v),
                  onClick: (S) => l.value = { row: M.key, slot: R }
                }, [
                  (P(!0), D(Y, null, we(n.value ? v.allowed_windows ?? [] : [], (S, z) => (P(), D("span", {
                    key: `allowed-${z}`,
                    class: "allowed-window",
                    "aria-hidden": "true",
                    style: Dt({ left: S.offset + "%", width: S.width + "%" })
                  }, null, 4))), 128)),
                  (P(!0), D(Y, null, we(s.value ? v.planned_runs ?? [] : [], (S, z) => (P(), D("span", {
                    key: `planned-${z}`,
                    class: "planned-run",
                    "aria-hidden": "true",
                    style: Dt({ left: S.offset + "%", width: S.width + "%" })
                  }, null, 4))), 128)),
                  (P(!0), D(Y, null, we(i.value ? v.actual_runs ?? [] : [], (S, z) => (P(), D("span", {
                    key: `actual-${z}`,
                    class: Fe(["actual-run", { today: S.today, past: !S.today, running: S.running }]),
                    "aria-hidden": "true",
                    style: Dt({ left: `clamp(4px, ${S.offset}%, calc(100% - 4px))` })
                  }, null, 6))), 128))
                ], 46, kc)
              ]))), 128))
            ]))), 128))
          ])
        ])
      ]),
      d("div", Mc, [
        _[12] || (_[12] = d("span", {
          class: "usage-scale",
          role: "img",
          "aria-label": "Entnahmequote: stufenlos von 0 bis 100 Prozent"
        }, [
          d("span", null, "0 %"),
          d("i", {
            class: "usage-gradient",
            "aria-hidden": "true"
          }),
          d("span", null, "100 %")
        ], -1)),
        _[13] || (_[13] = d("span", null, [
          d("i", {
            class: "no-data",
            "aria-hidden": "true"
          }),
          Z("Keine Messbasis")
        ], -1)),
        _[14] || (_[14] = d("span", null, [
          d("i", {
            class: "legend-provisional provisional",
            "aria-hidden": "true"
          }),
          Z("Vorläufig")
        ], -1)),
        e.data.planning ? (P(), D(Y, { key: 0 }, [
          _[10] || (_[10] = d("span", null, [
            d("i", {
              class: "legend-allowed",
              "aria-hidden": "true"
            }),
            Z("Freigabezeit")
          ], -1)),
          _[11] || (_[11] = d("span", null, [
            d("i", {
              class: "legend-planned",
              "aria-hidden": "true"
            }),
            Z("Geplantes Vorwärmen")
          ], -1))
        ], 64)) : le("", !0),
        _[15] || (_[15] = d("span", null, [
          d("i", {
            class: "legend-run today",
            "aria-hidden": "true"
          }),
          Z("Zirkulation heute")
        ], -1)),
        _[16] || (_[16] = d("span", null, [
          d("i", {
            class: "legend-run past",
            "aria-hidden": "true"
          }),
          Z("Zirkulation letzte 6 Tage")
        ], -1))
      ]),
      d("p", Tc, F(o.value), 1),
      d("details", Pc, [
        _[17] || (_[17] = d("summary", null, "Wie wird die Heatmap berechnet?", -1)),
        d("p", Oc, "Ein Tag zählt pro Zelle ab " + F(e.data.minimum_coverage_minutes) + " Minuten gültiger Messungen bei ausgeschalteter Pumpe. Ab " + F(e.data.minimum_observed_days) + " Tagen gilt die Messbasis als ausreichend. Sonntage und konfigurierte Feiertage werden gemeinsam gezählt; jeder Kalendertag zählt einmal.", 1)
      ]),
      e.data.calendar_enabled ? le("", !0) : (P(), D("p", Nc, "Feiertage sind noch nicht konfiguriert. Land und Bundesland/Region unter „Konfigurieren → Feiertagskalender“ auswählen."))
    ]));
  }
}), Dc = {
  class: "history-status",
  "aria-label": "Historie und Lernplanung"
}, Lc = { role: "status" }, $c = {
  key: 0,
  class: "calendar-hint"
}, Vc = ["disabled"], Fc = {
  key: 1,
  role: "status"
}, Hc = {
  key: 2,
  role: "alert",
  class: "error"
}, Bc = /* @__PURE__ */ De({
  __name: "HistoryStatus",
  props: {
    entry: {},
    importHistory: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), r = { idle: "Die Lernbasis wird aus Live-Messungen aufgebaut.", loading: "HA-Historie wird eingelesen", complete: "HA-Historie eingelesen", unavailable: "HA-Recorder ist nicht verfügbar. Die Integration lernt aus Live-Messungen.", error: "HA-Historie konnte nicht vollständig eingelesen werden. Live-Messungen werden weiter ausgewertet." }, l = ge(() => r[t.entry.history_import?.state ?? "idle"]), o = ge(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE") : null);
    async function a() {
      if (!(n.value || t.entry.history_import?.state === "loading")) {
        n.value = !0, s.value = "", i.value = "";
        try {
          if (!t.importHistory) throw new Error("unavailable");
          await t.importHistory(t.entry.entry_id), i.value = "Historienimport angefordert.";
        } catch {
          s.value = "Historienimport konnte nicht gestartet werden. Recorder, Verbindung und Administratorrechte prüfen.";
        } finally {
          n.value = !1;
        }
      }
    }
    return (c, f) => (P(), D("section", Dc, [
      f[0] || (f[0] = d("h3", null, "Historie und Lernplanung", -1)),
      d("p", Lc, [
        Z(F(l.value), 1),
        e.entry.history_import && ["loading", "complete"].includes(e.entry.history_import.state) ? (P(), D(Y, { key: 0 }, [
          Z(" · " + F(e.entry.history_import.days) + "/28 Tage geprüft · " + F(e.entry.history_import.events) + " zusätzliche Lernereignisse", 1)
        ], 64)) : le("", !0)
      ]),
      e.entry.history_import?.assumed_pump_off ? (P(), D("p", $c, "Bei fehlenden historischen Pumpenaufzeichnungen wurde „Pumpe aus“ angenommen. Die daraus gelernten Muster bitte anhand der Heatmap prüfen.")) : le("", !0),
      d("p", null, [
        d("strong", null, F(o.value ? "Nächster Muster-Vorschlag: " + o.value : "Noch kein freigegebener Musterstart mit ausreichender Messbasis."), 1)
      ]),
      f[1] || (f[1] = d("p", { class: "hint" }, "Zum Vorwärmen braucht ein Zeitabschnitt mindestens drei ausreichend beobachtete Tage und Entnahmen an mindestens 60 % dieser Tage. Es gelten Freigabezeiten, Laufzeit und Tageslimit sowie mindestens 20 Minuten Abstand zwischen Starts. Schaltbefehle sind nur bei „Steuerung aktiv“ freigegeben.", -1)),
      d("button", {
        type: "button",
        disabled: n.value || e.entry.history_import?.state === "loading",
        onClick: a
      }, F(n.value || e.entry.history_import?.state === "loading" ? "Historienimport läuft …" : "HA-Historie erneut einlesen"), 9, Vc),
      i.value ? (P(), D("p", Fc, F(i.value), 1)) : le("", !0),
      s.value ? (P(), D("p", Hc, F(s.value), 1)) : le("", !0)
    ]));
  }
}), Uc = { class: "dialog-head" }, zc = /* @__PURE__ */ De({
  __name: "HistoryDialog",
  props: {
    entry: {},
    importHistory: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = t, s = /* @__PURE__ */ ee(), i = document.activeElement;
    return ai(() => s.value?.showModal()), ui(() => {
      s.value?.close(), i?.focus();
    }), (r, l) => (P(), D("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "history-dialog",
      "aria-label": "Historie und Lernplanung",
      onCancel: l[1] || (l[1] = bl((o) => n("close"), ["prevent"])),
      onClick: l[2] || (l[2] = (o) => {
        o.target === s.value && n("close");
      })
    }, [
      d("div", Uc, [
        l[3] || (l[3] = d("span", { class: "eyebrow" }, "DEINE LERNBASIS", -1)),
        d("button", {
          class: "icon-button",
          "aria-label": "Dialog schließen",
          onClick: l[0] || (l[0] = (o) => n("close"))
        }, [
          G(re, { name: "close" })
        ])
      ]),
      G(Bc, {
        entry: e.entry,
        "import-history": e.importHistory
      }, null, 8, ["entry", "import-history"])
    ], 544));
  }
}), jc = { class: "system-card" }, Kc = { class: "system-label" }, Gc = { class: "status-illustration" }, Wc = { class: "status-copy" }, Zc = { class: "status-label" }, qc = { class: "status-action" }, Jc = { class: "next-time" }, Yc = {
  key: 0,
  class: "info-note vacation-status"
}, Qc = { class: "metrics" }, Xc = { class: "metric surface" }, ef = { class: "metric-label" }, tf = { key: 0 }, nf = { class: "metric-foot" }, sf = { class: "metric surface" }, rf = { class: "metric-label" }, lf = { key: 0 }, of = { class: "metric-foot" }, af = { class: "metric surface start-quota" }, uf = { class: "metric-label" }, cf = { class: "metric-foot" }, ff = { class: "metric surface" }, df = { class: "metric-label" }, hf = { class: "bottom-grid" }, pf = { class: "surface plan-card" }, gf = { class: "card-head" }, mf = { class: "subtle" }, yf = {
  key: 0,
  class: "timeline"
}, bf = {
  key: 1,
  class: "empty-plan"
}, vf = { class: "surface learn-card" }, _f = { class: "card-head" }, wf = { class: "learn-row" }, Ef = { class: "small-tag" }, Sf = { class: "calendar-summary" }, Af = /* @__PURE__ */ De({
  __name: "WarmwasserDashboard",
  props: {
    entry: {},
    importHistory: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(!1), s = { learned_schedule: "Vorausschauendes Vorwärmen", cooldown: "Wartezeit zwischen Starts", outside_schedule: "Außerhalb der Freigabezeiten", waiting_for_demand: "Steuerung aktiv · wartet auf Bedarf", calendar_unavailable: "Feiertagskalender nicht verfügbar", control_failed: "Steuerung gestört", monitoring: "Monitoring", started: "Pumpe gestartet", demand_event: "Pumpe gestartet", pump_entity_missing: "Pumpenschalter fehlt", pump_unreachable: "Pumpenfehler · Steuerung pausiert", fresh_flow_value_missing: "Frische Temperaturwerte fehlen", pump_state_unknown: "Pumpenzustand unbekannt", daily_limit_reached: "Startlimit erreicht", no_draw_event: "Kein Zapfvorgang", pump_already_running: "Pumpe läuft" }, i = ge(() => s[t.entry.reason] || "Status unbekannt"), r = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }), l = (m) => m?.value == null || m.stale ? "—" : r.format(m.value), o = ge(() => ({ on: "Läuft", off: "Aus", unknown: "Unbekannt" })[t.entry.pump.state] || "Unbekannt"), a = ge(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : "Noch kein Vorschlag"), c = ge(() => t.entry.pump_until ? new Date(t.entry.pump_until).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : null), f = ge(() => t.entry.heatmap?.planning?.starts?.slice(0, 3) ?? []), h = (m) => new Date(m).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" });
    return (m, g) => (P(), D("article", jc, [
      d("p", Kc, F(e.entry.title), 1),
      d("section", {
        class: Fe(["surface status-banner", { warning: e.entry.status_level === "warning", "error-state": e.entry.status_level === "error", monitor: !e.entry.enabled }])
      }, [
        d("div", Gc, [
          G(re, {
            name: e.entry.status_level !== "normal" ? "warning" : e.entry.enabled ? "pump" : "eye"
          }, null, 8, ["name"])
        ]),
        d("div", Wc, [
          d("span", Zc, [
            g[2] || (g[2] = d("i", { class: "status-dot" }, null, -1)),
            Z(F(i.value), 1)
          ]),
          d("h3", null, "Zirkulationspumpe · " + F(o.value), 1),
          d("p", null, F(e.entry.enabled ? "Steuerfreigabe ist gesetzt." : "Monitoring: Die Messwertbeobachtung schaltet die Pumpe nicht.") + " Bedarfsautomatik: " + F(e.entry.demand_automation ? "freigegeben" : "ausgeschaltet") + ".", 1)
        ]),
        d("div", qc, [
          d("small", null, F(c.value ? "Bestätigte Endzeit des laufenden Laufs" : e.entry.enabled ? "Nächster Muster-Vorschlag" : "Planungsvorschau · keine Ausführung"), 1),
          d("span", Jc, F(c.value ?? a.value), 1)
        ])
      ], 2),
      e.entry.settings.vacation_active ? (P(), D("p", Yc, [
        G(re, { name: "sun" }),
        g[3] || (g[3] = Z("Urlaubsprofil aktiv · ersetzt den Wochen- und Feiertagsplan.", -1))
      ])) : le("", !0),
      d("div", Qc, [
        d("section", Xc, [
          d("div", ef, [
            g[4] || (g[4] = Z("Vorlauf", -1)),
            G(re, { name: "thermo" })
          ]),
          d("strong", null, [
            Z(F(l(e.entry.flow)), 1),
            e.entry.flow?.value != null && !e.entry.flow.stale ? (P(), D("small", tf, F(e.entry.flow.unit), 1)) : le("", !0)
          ]),
          d("span", nf, F(e.entry.flow?.stale ? "Messwert veraltet" : e.entry.flow?.name || "Nicht konfiguriert"), 1)
        ]),
        d("section", sf, [
          d("div", rf, [
            g[5] || (g[5] = Z("Warmwasserpuffer", -1)),
            G(re, { name: "drop" })
          ]),
          d("strong", null, [
            Z(F(l(e.entry.buffer)), 1),
            e.entry.buffer?.value != null && !e.entry.buffer.stale ? (P(), D("small", lf, F(e.entry.buffer.unit), 1)) : le("", !0)
          ]),
          d("span", of, F(e.entry.buffer?.stale ? "Messwert veraltet" : e.entry.buffer?.name || "Nicht konfiguriert"), 1)
        ]),
        d("section", af, [
          d("div", uf, [
            g[6] || (g[6] = Z("Starts heute", -1)),
            G(re, { name: "pump" })
          ]),
          d("strong", null, [
            Z(F(e.entry.daily_starts), 1),
            d("small", null, "von " + F(e.entry.max_starts) + " genutzt", 1)
          ]),
          d("span", cf, F(e.entry.remaining_starts > 0 ? `Noch ${e.entry.remaining_starts} ${e.entry.remaining_starts === 1 ? "Start" : "Starts"} verfügbar` : "Tageslimit erreicht · ab Mitternacht wieder frei"), 1)
        ]),
        d("section", ff, [
          d("div", df, [
            g[7] || (g[7] = Z("Laufzeit pro Start", -1)),
            G(re, { name: "clock" })
          ]),
          d("strong", null, [
            Z(F(Ae(r).format(e.entry.runtime_seconds / 60)), 1),
            g[8] || (g[8] = d("small", null, "min", -1))
          ]),
          g[9] || (g[9] = d("span", { class: "metric-foot" }, "Innerhalb deiner Freigaben", -1))
        ])
      ]),
      e.entry.heatmap ? (P(), At(Ic, {
        key: 1,
        data: e.entry.heatmap
      }, null, 8, ["data"])) : le("", !0),
      d("div", hf, [
        d("section", pf, [
          d("div", gf, [
            d("h3", null, F(e.entry.enabled ? "Als Nächstes geplant" : "Deine Planungsvorschau"), 1),
            G(Ae(ds), {
              class: "text-button",
              to: "/settings"
            }, {
              default: Cn(() => [
                g[10] || (g[10] = Z("Zeitplan bearbeiten ", -1)),
                G(re, { name: "arrow" })
              ]),
              _: 1
            })
          ]),
          d("p", mf, F(e.entry.enabled ? "Ausführung bei gültigen Live-Werten und freigegebener Steuerung." : "Auch im Monitoring sichtbar · ohne automatische Starts."), 1),
          f.value.length ? (P(), D("div", yf, [
            (P(!0), D(Y, null, we(f.value, (A, _) => (P(), D("div", {
              key: A.at,
              class: Fe(["timeline-item", { next: _ === 0 }])
            }, [
              g[11] || (g[11] = d("i", { class: "timeline-point" }, null, -1)),
              d("strong", null, F(h(A.at)), 1),
              g[12] || (g[12] = d("span", null, "Vorwärmen", -1))
            ], 2))), 128))
          ])) : (P(), D("p", bf, "Noch kein freigegebener Musterstart mit ausreichender Messbasis."))
        ]),
        d("section", vf, [
          d("div", _f, [
            g[14] || (g[14] = d("h3", null, "Ein System, das dazulernt.", -1)),
            d("button", {
              class: "text-button",
              onClick: g[0] || (g[0] = (A) => n.value = !0)
            }, [
              g[13] || (g[13] = Z("Lernbasis ansehen ", -1)),
              G(re, { name: "arrow" })
            ])
          ]),
          d("div", wf, [
            d("strong", null, [
              Z(F(e.entry.heatmap?.observed_dates ?? 0) + " ", 1),
              g[15] || (g[15] = d("small", null, "Tage beobachtet", -1))
            ]),
            d("span", Ef, F(e.entry.learning_ready ? "Lernbasis ausreichend" : "Messdaten werden gesammelt"), 1)
          ]),
          d("p", null, F(e.entry.sample_size) + " erkannte Ereignisse · Erkennungsschwelle " + F(Ae(r).format(e.entry.threshold)) + " °C/min", 1),
          d("p", Sf, "Feiertagskalender: " + F(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
        ])
      ]),
      n.value ? (P(), At(zc, {
        key: 2,
        entry: e.entry,
        "import-history": e.importHistory,
        onClose: g[1] || (g[1] = (A) => n.value = !1)
      }, null, 8, ["entry", "import-history"])) : le("", !0)
    ]));
  }
}), xf = {
  class: "page",
  id: "overview"
}, Cf = {
  key: 0,
  class: "error",
  role: "alert"
}, Rf = {
  key: 1,
  class: "surface empty",
  role: "status"
}, kf = {
  key: 0,
  class: "surface empty"
}, Mf = /* @__PURE__ */ De({
  __name: "DashboardView",
  props: {
    state: {},
    importHistory: {}
  },
  emits: ["refresh"],
  setup(e) {
    return (t, n) => (P(), D("main", xf, [
      n[1] || (n[1] = d("h1", { class: "visually-hidden" }, "Übersicht", -1)),
      n[2] || (n[2] = d("section", { class: "intro" }, [
        d("div", null, [
          d("span", { class: "eyebrow" }, "WARMWASSER ZU HAUSE"),
          d("h2", null, "Dein Warmwasser im Blick."),
          d("p", { class: "subtext" }, "Dein Alltag als Taktgeber. Dein System lernt mit.")
        ])
      ], -1)),
      e.state.error ? (P(), D("div", Cf, [
        Z(F(e.state.error) + " ", 1),
        d("button", {
          class: "secondary-button",
          onClick: n[0] || (n[0] = (s) => t.$emit("refresh"))
        }, "Erneut versuchen")
      ])) : e.state.loading && !e.state.entries.length ? (P(), D("p", Rf, "Die Betriebsdaten werden aus Home Assistant geladen …")) : (P(), D(Y, { key: 2 }, [
        e.state.entries.length ? le("", !0) : (P(), D("p", kf, "Keine geladene Warmwasser-Zirkulation gefunden. Die Integration unter „Geräte & Dienste“ einrichten.")),
        (P(!0), D(Y, null, we(e.state.entries, (s) => (P(), At(Af, {
          key: s.entry_id,
          entry: s,
          "import-history": e.importHistory
        }, null, 8, ["entry", "import-history"]))), 128))
      ], 64))
    ]));
  }
}), Tf = ["aria-busy"], Pf = {
  key: 0,
  class: "calendar-hint"
}, Of = {
  key: 1,
  class: "subtle"
}, Nf = {
  key: 2,
  role: "status"
}, If = ["disabled"], Df = {
  key: 4,
  class: "reset-confirmation",
  role: "group",
  "aria-label": "Zurücksetzen bestätigen"
}, Lf = { class: "button-group" }, $f = ["disabled"], Vf = ["disabled"], Ff = {
  key: 5,
  role: "status",
  class: "success-message"
}, Hf = {
  key: 6,
  role: "alert",
  class: "error-message"
}, Bf = /* @__PURE__ */ De({
  __name: "LearningDataSettings",
  props: {
    entry: {},
    resetLearning: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), r = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(), o = /* @__PURE__ */ ee();
    async function a() {
      n.value = !0, r.value = "", i.value = "", await Ft(), o.value?.focus();
    }
    async function c() {
      n.value = !1, i.value = "", await Ft(), l.value?.focus();
    }
    async function f() {
      if (!(!n.value || s.value || t.disabled || !t.resetLearning)) {
        s.value = !0, i.value = "", r.value = "";
        try {
          await t.resetLearning(t.entry.entry_id), n.value = !1, r.value = "Lerndaten zurückgesetzt. Das Live-Lernen beginnt neu.", await Ft(), l.value?.focus();
        } catch {
          i.value = "Zurücksetzen konnte nicht bestätigt werden. Verbindung und Administratorrechte prüfen, Betriebsdaten aktualisieren und erneut versuchen.";
        } finally {
          s.value = !1;
        }
      }
    }
    return (h, m) => (P(), D("section", {
      class: "learning-data-settings settings-card surface",
      "aria-label": "Lerndaten verwalten",
      "aria-busy": s.value
    }, [
      m[1] || (m[1] = d("h3", null, "Lerndaten", -1)),
      m[2] || (m[2] = d("p", { class: "settings-description" }, "Änderungen an Sensoren, Pumpenaktor oder Konfiguration erhalten deine Lerndaten. Wenn bisherige Muster nicht mehr zur Anlage passen, kannst du sie hier gezielt zurücksetzen.", -1)),
      m[3] || (m[3] = d("p", { class: "subtle" }, "Gelöscht werden Tagesprofile und Heatmap, Lernproben, gelernte Schwelle und Importfortschritt dieses Systems. Freigabezeiten, Betriebsart, Tageszähler und die HA-Recorder-Historie bleiben erhalten.", -1)),
      m[4] || (m[4] = d("p", { class: "subtle" }, "Danach beginnt das Live-Lernen neu. Auch nach einem Neustart wird alte Historie nicht automatisch erneut importiert. Über „HA-Historie erneut einlesen“ auf der Übersicht kannst du sie wieder übernehmen.", -1)),
      e.entry.settings.mode === "active" ? (P(), D("p", Pf, "Die Steuerung bleibt aktiv. Bedarfsstarts bleiben möglich; Musterstarts benötigen erst wieder eine ausreichende Lernbasis.")) : (P(), D("p", Of, "Monitoring bleibt aktiv: Es werden keine automatischen Schaltbefehle freigegeben.")),
      e.disabled ? (P(), D("p", Nf, "Zurücksetzen ist bei unterbrochener Verbindung pausiert.")) : le("", !0),
      n.value ? (P(), D("div", Df, [
        d("p", null, [
          d("strong", null, "Lerndaten für „" + F(e.entry.title) + "“ unwiderruflich löschen?", 1),
          m[0] || (m[0] = Z(" Ein laufender Historienimport wird abgebrochen.", -1))
        ]),
        d("div", Lf, [
          d("button", {
            ref_key: "cancelButton",
            ref: o,
            type: "button",
            class: "secondary-button",
            disabled: s.value,
            onClick: c
          }, "Abbrechen", 8, $f),
          d("button", {
            type: "button",
            class: "primary-button",
            disabled: s.value || e.disabled || !e.resetLearning,
            onClick: f
          }, F(s.value ? "Wird zurückgesetzt …" : "Lerndaten endgültig löschen"), 9, Vf)
        ])
      ])) : (P(), D("button", {
        key: 3,
        ref_key: "resetButton",
        ref: l,
        type: "button",
        class: "secondary-button",
        disabled: e.disabled || !e.resetLearning,
        onClick: a
      }, "Lerndaten zurücksetzen", 8, If)),
      r.value ? (P(), D("p", Ff, F(r.value), 1)) : le("", !0),
      i.value ? (P(), D("p", Hf, F(i.value), 1)) : le("", !0)
    ], 8, Tf));
  }
}), Uf = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, zf = /* @__PURE__ */ Uf(Bf, [["__scopeId", "data-v-fab8c742"]]), jf = {
  class: "control-settings settings-layout",
  "aria-label": "Zirkulation konfigurieren"
}, Kf = {
  class: "settings-nav",
  "aria-label": "Einstellungsbereiche"
}, Gf = ["aria-current", "onClick"], Wf = ["disabled"], Zf = { class: "section-heading" }, qf = { class: "schedule-actions" }, Jf = ["data-day"], Yf = ["aria-expanded", "onClick"], Qf = { class: "day-name" }, Xf = { class: "day-chips" }, ed = {
  key: 0,
  class: "time-chip blocked-day"
}, td = {
  key: 0,
  class: "day-editor"
}, nd = { class: "time-windows" }, sd = ["onUpdate:modelValue", "aria-label"], id = ["onUpdate:modelValue", "aria-label"], rd = ["aria-label", "onClick"], ld = ["disabled", "aria-label", "onClick"], od = ["disabled"], ad = { class: "section-heading" }, ud = { class: "mode-grid" }, cd = ["aria-pressed", "onClick"], fd = ["disabled"], dd = { class: "section-heading" }, hd = { class: "setting-row" }, pd = ["aria-checked"], gd = {
  class: "vacation-fields",
  "data-day": "vacation"
}, md = { class: "time-windows" }, yd = ["onUpdate:modelValue", "aria-label"], bd = ["onUpdate:modelValue", "aria-label"], vd = ["aria-label", "onClick"], _d = ["disabled"], wd = {
  key: 0,
  class: "subtle"
}, Ed = ["disabled"], Sd = { class: "section-heading" }, Ad = { class: "field-grid" }, xd = { class: "field" }, Cd = ["max"], Rd = { class: "field" }, kd = ["max"], Md = { class: "surface settings-card" }, Td = { class: "section-heading" }, Pd = { class: "device-list" }, Od = {
  class: "secondary-button native-config-link",
  href: "/config/integrations/integration/warmwasser_zirkulation",
  title: "Das Zahnrad am gewünschten Eintrag öffnet die native Konfiguration"
}, Nd = { class: "settings-info" }, Id = { class: "surface settings-card" }, Dd = { class: "section-heading" }, Ld = { class: "device-list" }, $d = {
  key: 0,
  class: "error"
}, Vd = {
  key: 1,
  class: "error",
  role: "alert"
}, Fd = {
  key: 2,
  class: "error",
  role: "alert"
}, Hd = {
  key: 3,
  class: "success-message",
  role: "status"
}, Bd = { class: "save-bar" }, Ud = { class: "button-group" }, zd = ["disabled"], jd = ["disabled"], Kd = /* @__PURE__ */ De({
  __name: "ControlSettings",
  props: {
    entry: {},
    saveSettings: {},
    resetLearning: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const t = e, n = (j) => JSON.parse(JSON.stringify(j)), s = /* @__PURE__ */ ee(n(t.entry.settings)), i = /* @__PURE__ */ ee(String(t.entry.runtime_seconds / 60)), r = /* @__PURE__ */ ee(t.entry.max_starts), l = /* @__PURE__ */ ee(t.entry.settings_revision), o = /* @__PURE__ */ ee(!1), a = /* @__PURE__ */ ee(!1), c = /* @__PURE__ */ ee(""), f = /* @__PURE__ */ ee(""), h = /* @__PURE__ */ ee("schedule"), m = /* @__PURE__ */ ee("mon"), g = ge(() => l.value !== t.entry.settings_revision), A = ge(() => (t.entry.runtime_max_seconds ?? 86400) / 60), _ = [["mon", "Montag"], ["tue", "Dienstag"], ["wed", "Mittwoch"], ["thu", "Donnerstag"], ["fri", "Freitag"], ["sat", "Samstag"], ["sun_holiday", "Sonn-/Feiertage"]];
    os(() => t.entry.settings_revision, () => {
      !o.value && !a.value && M();
    });
    function M() {
      s.value = n(t.entry.settings), l.value = t.entry.settings_revision, i.value = String(t.entry.runtime_seconds / 60), r.value = t.entry.max_starts, o.value = !1, c.value = "", f.value = "";
    }
    function I() {
      o.value = !0, c.value = "", f.value = "";
    }
    function v(j) {
      j.length < 12 && (j.push({ start: "06:00", end: "08:00" }), I());
    }
    function R(j, b) {
      j.splice(b, 1), I();
    }
    function S() {
      for (const j of ["tue", "wed", "thu", "fri"]) s.value.schedule[j] = s.value.schedule.mon.map((b) => ({ ...b }));
      I();
    }
    async function z() {
      if (a.value || g.value || t.disabled) return;
      const j = Number(i.value), b = Number(r.value);
      if (!Number.isFinite(j) || j < 1 / 60 || j > A.value || !Number.isInteger(b) || b < 1 || b > (t.entry.max_daily_starts ?? 100)) {
        h.value = "operation", f.value = "Laufzeit und Tageslimit prüfen. Die Laufzeit muss mindestens eine Sekunde betragen und innerhalb der angegebenen Grenzen liegen.";
        return;
      }
      a.value = !0, f.value = "", c.value = "";
      try {
        if (!t.saveSettings) throw new Error("unavailable");
        await t.saveSettings(t.entry.entry_id, { ...n(s.value), runtime_seconds: Math.round(j * 60), max_starts: b }, l.value), o.value = !1, M(), c.value = "Konfiguration gespeichert.";
      } catch (V) {
        const J = V?.code;
        f.value = J === "invalid_settings" ? "Zeitfenster prüfen: gültige Uhrzeiten, von vor bis und keine Überschneidungen. Auch Laufzeit und Tageslimit müssen innerhalb ihrer Grenzen liegen." : J === "settings_conflict" ? "Die Konfiguration wurde inzwischen geändert. Gespeicherten Stand neu laden." : "Speichern oder Bestätigung fehlgeschlagen. Verbindung und Administratorrechte prüfen. Die Eingaben bleiben erhalten.";
      } finally {
        a.value = !1;
      }
    }
    return (j, b) => (P(), D("section", jf, [
      d("aside", Kf, [
        (P(), D(Y, null, we([{ key: "schedule", label: "Freigabezeiten", icon: "calendar" }, { key: "operation", label: "Betrieb & Urlaub", icon: "sliders" }, { key: "devices", label: "Sensoren & Region", icon: "link" }, { key: "learning", label: "Lerndaten", icon: "refresh" }], (V) => d("button", {
          key: V.key,
          type: "button",
          class: Fe({ active: h.value === V.key }),
          "aria-current": h.value === V.key ? "page" : void 0,
          onClick: (J) => h.value = V.key
        }, [
          G(re, {
            name: V.icon
          }, null, 8, ["name"]),
          Z(F(V.label), 1)
        ], 10, Gf)), 64)),
        b[4] || (b[4] = d("p", { class: "nav-description" }, "Freigaben erlauben gezielte Starts. Die Pumpe läuft innerhalb dieser Zeiten nicht dauerhaft.", -1))
      ]),
      d("form", {
        class: "settings-content",
        novalidate: "",
        onSubmit: bl(z, ["prevent"]),
        onInput: I,
        onChange: I
      }, [
        Ee(d("fieldset", {
          class: "settings-card surface",
          disabled: a.value || e.disabled
        }, [
          b[12] || (b[12] = d("legend", { class: "visually-hidden" }, "Wochenplan", -1)),
          d("div", Zf, [
            G(re, { name: "calendar" }),
            b[5] || (b[5] = d("h3", null, "Deine Freigabezeiten", -1))
          ]),
          b[13] || (b[13] = d("p", { class: "settings-description" }, "Lege fest, wann automatisch zirkuliert werden darf. Mehrere Zeiträume pro Tag sind möglich – etwa morgens und abends. Es gilt die Home-Assistant-Zeitzone.", -1)),
          d("div", qf, [
            b[7] || (b[7] = d("span", null, "WOCHENPLAN", -1)),
            d("button", {
              type: "button",
              class: "text-button",
              onClick: S
            }, [
              b[6] || (b[6] = Z("Montag auf Di–Fr übertragen ", -1)),
              G(re, { name: "arrow" })
            ])
          ]),
          (P(), D(Y, null, we(_, ([V, J]) => d("section", {
            key: V,
            class: Fe(["schedule-day day", { open: m.value === V }]),
            "data-day": V
          }, [
            d("button", {
              class: "day-head",
              type: "button",
              "aria-expanded": m.value === V,
              onClick: (X) => m.value = m.value === V ? "" : V
            }, [
              d("span", Qf, F(J), 1),
              d("span", Xf, [
                (P(!0), D(Y, null, we(s.value.schedule[V], (X, he) => (P(), D("span", {
                  key: he,
                  class: "time-chip"
                }, F(X.start) + " – " + F(X.end), 1))), 128)),
                s.value.schedule[V].length ? le("", !0) : (P(), D("span", ed, "Keine Freigabe"))
              ]),
              G(re, { name: "chevron" })
            ], 8, Yf),
            m.value === V ? (P(), D("div", td, [
              d("ul", nd, [
                (P(!0), D(Y, null, we(s.value.schedule[V], (X, he) => (P(), D("li", {
                  key: he,
                  class: "time-line"
                }, [
                  d("label", null, [
                    b[8] || (b[8] = Z("Von ", -1)),
                    Ee(d("input", {
                      "onUpdate:modelValue": (Le) => X.start = Le,
                      type: "time",
                      required: "",
                      "aria-label": `${J} Abschnitt ${he + 1} von`
                    }, null, 8, sd), [
                      [qt, X.start]
                    ])
                  ]),
                  b[10] || (b[10] = d("span", { class: "dash" }, "—", -1)),
                  d("label", null, [
                    b[9] || (b[9] = Z("Bis ", -1)),
                    Ee(d("input", {
                      "onUpdate:modelValue": (Le) => X.end = Le,
                      type: "text",
                      inputmode: "numeric",
                      pattern: "([01][0-9]|2[0-3]):[0-5][0-9]|24:00",
                      placeholder: "HH:MM",
                      required: "",
                      "aria-label": `${J} Abschnitt ${he + 1} bis`
                    }, null, 8, id), [
                      [qt, X.end]
                    ])
                  ]),
                  d("button", {
                    class: "icon-button",
                    type: "button",
                    "aria-label": `${J} Abschnitt ${he + 1} entfernen`,
                    onClick: (Le) => R(s.value.schedule[V], he)
                  }, [
                    G(re, { name: "trash" })
                  ], 8, rd)
                ]))), 128))
              ]),
              d("button", {
                class: "add-window",
                type: "button",
                disabled: s.value.schedule[V].length >= 12,
                "aria-label": `${J} Zeitraum hinzufügen`,
                onClick: (X) => v(s.value.schedule[V])
              }, [
                G(re, { name: "plus" }),
                b[11] || (b[11] = Z("Zeitraum hinzufügen", -1))
              ], 8, ld)
            ])) : le("", !0)
          ], 10, Jf)), 64)),
          b[14] || (b[14] = d("p", { class: "settings-info" }, "Sonn- und Feiertage verwenden dieselben Zeitfenster. Maximal zwölf Abschnitte pro Tag, Ende bis 24:00. Ein kompletter Lauf muss in einen Abschnitt passen.", -1))
        ], 8, Wf), [
          [Qt, h.value === "schedule"]
        ]),
        Ee(d("div", null, [
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[17] || (b[17] = d("legend", { class: "visually-hidden" }, "Betriebsart", -1)),
            d("div", ad, [
              G(re, { name: "sliders" }),
              b[15] || (b[15] = d("h3", null, "Betriebsart", -1))
            ]),
            b[18] || (b[18] = d("p", { class: "settings-description" }, "Du entscheidest, ob dein System beobachtet oder die Zirkulation übernimmt.", -1)),
            d("div", ud, [
              (P(), D(Y, null, we([{ key: "monitoring", label: "Nur Monitoring", icon: "eye", description: "Beobachten und lernen. Die Planung bleibt sichtbar, automatische Starts sind aus." }, { key: "active", label: "Automatische Steuerung", icon: "play", description: "Bei Bedarf und vor gelernten Entnahmezeiten vorwärmen – innerhalb deiner Freigaben." }], (V) => d("button", {
                key: V.key,
                type: "button",
                class: Fe(["mode-option", { selected: s.value.mode === V.key }]),
                "aria-pressed": s.value.mode === V.key,
                onClick: (J) => {
                  s.value.mode = V.key, I();
                }
              }, [
                b[16] || (b[16] = d("span", { class: "radio-circle" }, null, -1)),
                G(re, {
                  name: V.icon
                }, null, 8, ["name"]),
                d("strong", null, F(V.label), 1),
                d("p", null, F(V.description), 1)
              ], 10, cd)), 64))
            ]),
            b[19] || (b[19] = d("p", { class: "settings-info" }, "Beim Wechsel ins Monitoring wird ein von dieser Integration gestarteter Lauf beendet.", -1))
          ], 8, od),
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[27] || (b[27] = d("legend", { class: "visually-hidden" }, "Urlaubsprofil", -1)),
            d("div", dd, [
              G(re, { name: "sun" }),
              b[20] || (b[20] = d("h3", null, "Urlaubsprofil", -1))
            ]),
            b[28] || (b[28] = d("p", { class: "settings-description" }, "Ein eigener Tagesrhythmus für die Zeit zu Hause – oder keine Freigabe, wenn du unterwegs bist.", -1)),
            d("div", hd, [
              b[21] || (b[21] = d("div", null, [
                d("strong", null, "Urlaubsprofil verwenden"),
                d("p", null, "Ersetzt den gesamten Wochen- und Feiertagsplan, bis du es wieder ausschaltest.")
              ], -1)),
              d("button", {
                class: "switch",
                type: "button",
                role: "switch",
                "aria-checked": s.value.vacation_active,
                "aria-label": "Urlaubsprofil aktivieren",
                onClick: b[0] || (b[0] = (V) => {
                  s.value.vacation_active = !s.value.vacation_active, I();
                })
              }, null, 8, pd)
            ]),
            Ee(d("div", gd, [
              b[26] || (b[26] = d("p", { class: "subtle" }, "Diese Freigaben gelten an jedem Urlaubstag.", -1)),
              d("ul", md, [
                (P(!0), D(Y, null, we(s.value.vacation_windows, (V, J) => (P(), D("li", {
                  key: J,
                  class: "time-line"
                }, [
                  d("label", null, [
                    b[22] || (b[22] = Z("Von ", -1)),
                    Ee(d("input", {
                      "onUpdate:modelValue": (X) => V.start = X,
                      type: "time",
                      "aria-label": `Urlaub Abschnitt ${J + 1} von`
                    }, null, 8, yd), [
                      [qt, V.start]
                    ])
                  ]),
                  b[24] || (b[24] = d("span", { class: "dash" }, "—", -1)),
                  d("label", null, [
                    b[23] || (b[23] = Z("Bis ", -1)),
                    Ee(d("input", {
                      "onUpdate:modelValue": (X) => V.end = X,
                      type: "text",
                      inputmode: "numeric",
                      placeholder: "HH:MM",
                      "aria-label": `Urlaub Abschnitt ${J + 1} bis`
                    }, null, 8, bd), [
                      [qt, V.end]
                    ])
                  ]),
                  d("button", {
                    class: "icon-button",
                    type: "button",
                    "aria-label": `Urlaub Abschnitt ${J + 1} entfernen`,
                    onClick: (X) => R(s.value.vacation_windows, J)
                  }, [
                    G(re, { name: "trash" })
                  ], 8, vd)
                ]))), 128))
              ]),
              d("button", {
                class: "add-window",
                type: "button",
                disabled: s.value.vacation_windows.length >= 12,
                "aria-label": "Urlaub Zeitraum hinzufügen",
                onClick: b[1] || (b[1] = (V) => v(s.value.vacation_windows))
              }, [
                G(re, { name: "plus" }),
                b[25] || (b[25] = Z("Zeitraum hinzufügen", -1))
              ], 8, _d),
              s.value.vacation_windows.length ? le("", !0) : (P(), D("p", wd, "Keine Zeiträume: automatische Starts sind im Urlaub gesperrt."))
            ], 512), [
              [Qt, s.value.vacation_active]
            ])
          ], 8, fd),
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[32] || (b[32] = d("legend", { class: "visually-hidden" }, "Grenzen für die Automatik", -1)),
            d("div", Sd, [
              G(re, { name: "clock" }),
              b[29] || (b[29] = d("h3", null, "Grenzen für die Automatik", -1))
            ]),
            b[33] || (b[33] = d("p", { class: "settings-description" }, "Wähle deine Pumpenlaufzeit frei in Minuten. Dezimalwerte sind möglich; gespeichert wird sekundengenau.", -1)),
            d("div", Ad, [
              d("label", xd, [
                b[30] || (b[30] = d("span", null, "Laufzeit pro Start · Minuten", -1)),
                Ee(d("input", {
                  "onUpdate:modelValue": b[2] || (b[2] = (V) => i.value = V),
                  type: "number",
                  min: 1 / 60,
                  max: A.value,
                  step: "any",
                  inputmode: "decimal",
                  "aria-label": "Pumpenlaufzeit in Minuten"
                }, null, 8, Cd), [
                  [qt, i.value]
                ]),
                d("small", null, "1 Sekunde bis " + F(A.value.toLocaleString("de-DE")) + " Minuten", 1)
              ]),
              d("label", Rd, [
                b[31] || (b[31] = d("span", null, "Maximale Starts pro Tag", -1)),
                Ee(d("input", {
                  "onUpdate:modelValue": b[3] || (b[3] = (V) => r.value = V),
                  type: "number",
                  min: "1",
                  max: e.entry.max_daily_starts ?? 100,
                  step: "1",
                  "aria-label": "Maximale Starts pro Tag"
                }, null, 8, kd), [
                  [qt, r.value]
                ])
              ])
            ]),
            b[34] || (b[34] = d("p", { class: "settings-info" }, "Änderungen gelten für künftige Starts. Ein laufender Pumpenlauf behält seine bestätigte Endzeit.", -1))
          ], 8, Ed)
        ], 512), [
          [Qt, h.value === "operation"]
        ]),
        Ee(d("div", null, [
          d("section", Md, [
            d("div", Td, [
              G(re, { name: "link" }),
              b[35] || (b[35] = d("h3", null, "Deine Geräte", -1))
            ]),
            b[40] || (b[40] = d("p", { class: "settings-description" }, "Sensoren und Pumpenschalter werden mit Home Assistants durchsuchbarer Geräteauswahl eingerichtet.", -1)),
            d("dl", Pd, [
              d("div", null, [
                b[36] || (b[36] = d("dt", null, "Vorlauftemperatur", -1)),
                d("dd", null, F(e.entry.flow?.name || "Nicht konfiguriert"), 1)
              ]),
              d("div", null, [
                b[37] || (b[37] = d("dt", null, "Warmwasserpuffer", -1)),
                d("dd", null, F(e.entry.buffer?.name || "Nicht konfiguriert"), 1)
              ]),
              d("div", null, [
                b[38] || (b[38] = d("dt", null, "Zirkulationspumpe", -1)),
                d("dd", null, F(e.entry.pump.entity_id), 1)
              ])
            ]),
            d("a", Od, [
              b[39] || (b[39] = Z("Geräte in Home Assistant auswählen ", -1)),
              G(re, { name: "arrow" })
            ]),
            d("p", Nd, "Über das Zahnrad am Eintrag „" + F(e.entry.title) + "“ die Konfiguration öffnen.", 1)
          ]),
          d("section", Id, [
            d("div", Dd, [
              G(re, { name: "calendar" }),
              b[41] || (b[41] = d("h3", null, "Feiertage & Region", -1))
            ]),
            b[43] || (b[43] = d("p", { class: "settings-description" }, "An gesetzlichen Feiertagen gilt derselbe Plan wie an Sonntagen.", -1)),
            d("dl", Ld, [
              d("div", null, [
                b[42] || (b[42] = d("dt", null, "Land / Region", -1)),
                d("dd", null, F(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
              ])
            ]),
            b[44] || (b[44] = d("p", { class: "settings-info" }, "Land und Bundesland/Region sind in derselben HA-Konfiguration änderbar.", -1))
          ])
        ], 512), [
          [Qt, h.value === "devices"]
        ]),
        Ee(G(zf, {
          entry: e.entry,
          "reset-learning": e.resetLearning,
          disabled: e.disabled || a.value
        }, null, 8, ["entry", "reset-learning", "disabled"]), [
          [Qt, h.value === "learning"]
        ]),
        e.entry.reason === "pump_unreachable" ? (P(), D("p", $d, "Pumpenfehler: Gerät und Erreichbarkeit prüfen. Erneutes Speichern quittiert den Fehler und gibt die gewählte Betriebsart wieder frei.")) : le("", !0),
        g.value ? (P(), D("p", Vd, "Die Konfiguration wurde inzwischen geändert. Deine Eingaben wurden erhalten. Vor weiteren Änderungen den gespeicherten Stand neu laden.")) : le("", !0),
        f.value ? (P(), D("p", Fd, F(f.value), 1)) : le("", !0),
        c.value ? (P(), D("p", Hd, F(c.value), 1)) : le("", !0),
        d("div", Bd, [
          d("span", {
            class: Fe(["save-caption", { dirty: o.value }])
          }, [
            b[45] || (b[45] = d("i", { class: "status-dot" }, null, -1)),
            Z(F(o.value ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"), 1)
          ], 2),
          d("div", Ud, [
            d("button", {
              class: "secondary-button",
              type: "button",
              disabled: a.value,
              onClick: M
            }, "Gespeicherten Stand neu laden", 8, zd),
            d("button", {
              class: "primary-button",
              type: "submit",
              disabled: a.value || e.disabled || g.value || !o.value && e.entry.reason !== "pump_unreachable"
            }, [
              G(re, { name: "check" }),
              Z(F(a.value ? "Wird gespeichert …" : "Änderungen speichern"), 1)
            ], 8, jd)
          ])
        ]),
        b[46] || (b[46] = d("p", { class: "settings-info" }, "Automatische Starts benötigen frische Messwerte, eine bestätigte Pumpe und ausreichend Freigabezeit.", -1))
      ], 32)
    ]));
  }
}), Gd = {
  class: "page",
  id: "settings"
}, Wd = { class: "intro" }, Zd = {
  key: 0,
  class: "field"
}, qd = ["value"], Jd = {
  key: 0,
  class: "error",
  role: "alert"
}, Yd = {
  key: 1,
  class: "surface empty",
  role: "status"
}, Qd = /* @__PURE__ */ De({
  __name: "SettingsView",
  props: {
    state: {},
    saveSettings: {},
    resetLearning: {}
  },
  emits: ["refresh"],
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(t.state.entries[0]?.entry_id ?? "");
    return os(() => t.state.entries.map((s) => s.entry_id), (s) => {
      s.includes(n.value) || (n.value = s[0] ?? "");
    }), (s, i) => (P(), D("main", Gd, [
      i[4] || (i[4] = d("h1", { class: "visually-hidden" }, "Einstellungen", -1)),
      d("section", Wd, [
        i[3] || (i[3] = d("div", null, [
          d("span", { class: "eyebrow" }, "DEIN SYSTEM. DEINE EINSTELLUNGEN."),
          d("h2", null, "So passt es zu deinem Alltag."),
          d("p", { class: "subtext" }, "Freigaben, Betriebsart und Geräte an einem Ort.")
        ], -1)),
        e.state.entries.length > 1 ? (P(), D("label", Zd, [
          i[2] || (i[2] = Z("System", -1)),
          Ee(d("select", {
            "onUpdate:modelValue": i[0] || (i[0] = (r) => n.value = r)
          }, [
            (P(!0), D(Y, null, we(e.state.entries, (r) => (P(), D("option", {
              key: r.entry_id,
              value: r.entry_id
            }, F(r.title), 9, qd))), 128))
          ], 512), [
            [Ha, n.value]
          ])
        ])) : le("", !0)
      ]),
      e.state.error ? (P(), D("div", Jd, [
        Z(F(e.state.error) + " Deine Eingaben bleiben erhalten. ", 1),
        d("button", {
          class: "secondary-button",
          onClick: i[1] || (i[1] = (r) => s.$emit("refresh"))
        }, "Erneut versuchen")
      ])) : le("", !0),
      e.state.entries.length ? le("", !0) : (P(), D("p", Yd, F(e.state.loading ? "Konfiguration wird geladen …" : "Kein geladenes System verfügbar."), 1)),
      (P(!0), D(Y, null, we(e.state.entries, (r) => Ee((P(), At(Kd, {
        key: r.entry_id,
        entry: r,
        "save-settings": e.saveSettings,
        "reset-learning": e.resetLearning,
        disabled: !!e.state.error
      }, null, 8, ["entry", "save-settings", "reset-learning", "disabled"])), [
        [Qt, r.entry_id === n.value]
      ])), 128))
    ]));
  }
}), Xd = [
  { path: "/", name: "dashboard", component: Mf },
  { path: "/settings", name: "settings", component: Qd },
  { path: "/:pathMatch(.*)*", redirect: { name: "dashboard" } }
];
function eh() {
  return Ju({ history: Tu(), routes: Xd });
}
const Ns = "/warmwasser-zirkulation-static/panel.css";
function th(e) {
  try {
    const t = new URL(e, "http://localhost").searchParams.get("v");
    return t && /^[0-9a-f]{1,64}$/i.test(t) ? `${Ns}?v=${t}` : Ns;
  } catch {
    return Ns;
  }
}
class nh extends HTMLElement {
  constructor() {
    super(...arguments), this.app = null, this.#e = mc(), this.#t = null;
  }
  #e;
  #t;
  set hass(t) {
    this.#e.setHass(t);
  }
  connectedCallback() {
    if (this.app) return;
    const t = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    t.replaceChildren();
    const n = document.createElement("link");
    n.rel = "stylesheet", n.href = th(import.meta.url);
    const s = document.createElement("div");
    s.className = "panel-root", t.append(n, s), this.#t = yc(s, () => {
      this.dispatchEvent(new CustomEvent("hass-toggle-menu", { detail: { open: !0 }, bubbles: !0, composed: !0 }));
    });
    const i = eh();
    i.afterEach(() => {
      const r = s.querySelector(".panel-viewport");
      r && (r.scrollTop = 0);
    }), this.app = Ga(pc, {
      state: this.#e.state,
      saveSettings: this.#e.configure,
      importHistory: this.#e.importHistory,
      resetLearning: this.#e.resetLearning,
      onRefresh: () => void this.#e.refresh()
    }), this.app.use(i), this.app.mount(s), i.replace({ name: "dashboard" }), this.#e.connect();
  }
  disconnectedCallback() {
    this.#t?.(), this.#t = null, this.#e.disconnect(), this.app?.unmount(), this.app = null;
  }
  refresh() {
    return this.#e.refresh();
  }
  configure(t, n, s) {
    return this.#e.configure(t, n, s);
  }
  importHistory(t) {
    return this.#e.importHistory(t);
  }
  resetLearning(t) {
    return this.#e.resetLearning(t);
  }
}
customElements.get("warmwasser-panel") || customElements.define("warmwasser-panel", nh);
export {
  nh as WarmwasserPanel,
  th as stylesheetUrl
};
