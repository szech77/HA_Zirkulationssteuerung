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
const fe = {}, It = [], Lt = () => {
}, dr = () => !1, Qn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Xn = (e) => e.startsWith("onUpdate:"), Ie = Object.assign, hr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Pl = Object.prototype.hasOwnProperty, te = (e, t) => Pl.call(e, t), Z = Array.isArray, Et = (e) => jt(e) === "[object Map]", ft = (e) => jt(e) === "[object Set]", _i = (e) => jt(e) === "[object Date]", Ol = (e) => jt(e) === "[object RegExp]", ne = (e) => typeof e == "function", de = (e) => typeof e == "string", et = (e) => typeof e == "symbol", ce = (e) => e !== null && typeof e == "object", pr = (e) => (ce(e) || ne(e)) && ne(e.then) && ne(e.catch), gr = Object.prototype.toString, jt = (e) => gr.call(e), Nl = (e) => jt(e).slice(8, -1), mr = (e) => jt(e) === "[object Object]", Ys = (e) => de(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, gn = /* @__PURE__ */ Js(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Il = 1e4, es = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > Il && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Dl = /-\w/g, Re = /* @__PURE__ */ es((e) => e.replace(Dl, (t) => t.slice(1).toUpperCase())), $l = /\B([A-Z])/g, Kt = /* @__PURE__ */ es(
  (e) => e.replace($l, "-$1").toLowerCase()
), ts = /* @__PURE__ */ es((e) => e.charAt(0).toUpperCase() + e.slice(1)), ps = /* @__PURE__ */ es((e) => e ? `on${ts(e)}` : ""), Qe = (e, t) => !Object.is(e, t), Qt = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, yr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Pn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let wi;
const ns = () => wi || (wi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Dt(e) {
  if (Z(e)) {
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
const Ll = /;(?![^(]*\))/g, Vl = /:([^]+)/, Fl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Hl(e) {
  const t = {};
  return e.replace(Fl, (n) => n.startsWith("/*") ? "" : n).split(Ll).forEach((n) => {
    if (n) {
      const s = n.split(Vl);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ve(e) {
  let t = "";
  if (de(e))
    t = e;
  else if (Z(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ve(e[n]);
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
function jl(e, t, n) {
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
function Kl(e, t, n) {
  let s = Et(e), i = Et(t);
  if (s || i || (s = ft(e), i = ft(t), s || i))
    return s && i ? Ei(e, t, n) : !1;
  const r = Object.keys(e).length, l = Object.keys(t).length;
  if (r !== l)
    return !1;
  for (const o in e) {
    const a = te(e, o), c = te(t, o);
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
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = et(e), i = et(t), s || i ? e === t : (s = Z(e), i = Z(t), s || i ? s && i ? Si(e, t, n, jl) : !1 : (s = ce(e), i = ce(t), s || i ? !s || !i ? !1 : Si(e, t, n, Kl) : String(e) === String(t))));
}
function Qs(e, t) {
  return e.findIndex((n) => dt(n, t));
}
function Ai(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? jt(e) : String(e);
}
const vr = (e) => !!(e && e.__v_isRef === !0), H = (e) => de(e) ? e : e == null ? "" : Z(e) || ce(e) && (e.toString === gr || !ne(e.toString)) ? vr(e) ? H(e.value) : JSON.stringify(e, _r, 2) : String(e), _r = (e, t) => vr(t) ? _r(e, t.value) : Et(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[gs(s, r) + " =>"] = i, n),
    {}
  )
} : ft(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gs(n))
} : et(t) ? gs(t) : ce(t) && !Z(t) && !mr(t) ? String(t) : t, gs = (e, t = "") => {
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
class Gl {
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
function Wl() {
  return _e;
}
let le;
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
    const t = le, n = Ge;
    le = this, Ge = !0;
    try {
      return this.fn();
    } finally {
      xr(this), le = t, Ge = n, this.flags &= -3;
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
let Er = 0, mn, yn;
function Sr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = yn, yn = e;
    return;
  }
  e.next = mn, mn = e;
}
function Xs() {
  Er++;
}
function ei() {
  if (--Er > 0)
    return;
  if (yn) {
    let t = yn;
    for (yn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; mn; ) {
    let t = mn;
    for (mn = void 0; t; ) {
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
    s.version === -1 ? (s === n && (n = i), ti(s), zl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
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
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === En) || (e.globalVersion = En, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = le, s = Ge;
  le = e, Ge = !0;
  try {
    Ar(e);
    const i = e.fn(e._value);
    (t.version === 0 || Qe(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    le = n, Ge = s, xr(e), e.flags &= -3;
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
function zl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ge = !0;
const Rr = [];
function ht() {
  Rr.push(Ge), Ge = !1;
}
function pt() {
  const e = Rr.pop();
  Ge = e === void 0 ? !0 : e;
}
function xi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = le;
    le = void 0;
    try {
      t();
    } finally {
      le = n;
    }
  }
}
let En = 0;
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
    if (!le || !Ge || le === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== le)
      n = this.activeLink = new Zl(le, this), le.deps ? (n.prevDep = le.depsTail, le.depsTail.nextDep = n, le.depsTail = n) : le.deps = le.depsTail = n, Mr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = le.depsTail, n.nextDep = void 0, le.depsTail.nextDep = n, le.depsTail = n, le.deps === n && (le.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, En++, this.notify(t);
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
function Mr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Mr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ds = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ Symbol(
  ""
), $s = /* @__PURE__ */ Symbol(
  ""
), Sn = /* @__PURE__ */ Symbol(
  ""
);
function Ee(e, t, n) {
  if (Ge && le) {
    let s = Ds.get(e);
    s || Ds.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new ni()), i.map = s, i.key = n), i.track();
  }
}
function ut(e, t, n, s, i, r) {
  const l = Ds.get(e);
  if (!l) {
    En++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Xs(), t === "clear")
    l.forEach(o);
  else {
    const a = Z(e), c = a && Ys(n);
    if (a && n === "length") {
      const f = Number(s);
      l.forEach((h, m) => {
        (m === "length" || m === Sn || !et(m) && m >= f) && o(h);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), c && o(l.get(Sn)), t) {
        case "add":
          a ? c && o(l.get("length")) : (o(l.get(Vt)), Et(e) && o(l.get($s)));
          break;
        case "delete":
          a || (o(l.get(Vt)), Et(e) && o(l.get($s)));
          break;
        case "set":
          Et(e) && o(l.get(Vt));
          break;
      }
  }
  ei();
}
function zt(e) {
  const t = /* @__PURE__ */ ee(e);
  return t === e || (Ee(t, "iterate", Sn), /* @__PURE__ */ Fe(e)) ? t : /* @__PURE__ */ tt(e) ? /* @__PURE__ */ St(e) ? t.map((n) => xt(He(n))) : t.map(xt) : t.map(He);
}
function ss(e) {
  return Ee(e = /* @__PURE__ */ ee(e), "iterate", Sn), e;
}
function qe(e, t) {
  return /* @__PURE__ */ tt(e) ? xt(/* @__PURE__ */ St(e) ? He(t) : t) : He(t);
}
const ql = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, (e) => qe(this, e));
  },
  concat(...e) {
    return zt(this).concat(
      ...e.map((t) => Z(t) ? zt(t) : t)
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
    return zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return bs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return rt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return an(this, "pop");
  },
  push(...e) {
    return an(this, "push", e);
  },
  reduce(e, ...t) {
    return Ri(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ri(this, "reduceRight", e, t);
  },
  shift() {
    return an(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return rt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return an(this, "splice", e);
  },
  toReversed() {
    return zt(this).toReversed();
  },
  toSorted(e) {
    return zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return an(this, "unshift", e);
  },
  values() {
    return ys(this, "values", (e) => qe(this, e));
  }
};
function ys(e, t, n) {
  const s = ss(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ Fe(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const l = Object.create(Object.getPrototypeOf(r));
      return l.next = () => Ci(r.next(), n), i !== Tr[t] && Object.defineProperties(l, {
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
const Tr = Array.prototype;
function rt(e, t, n, s, i, r) {
  const l = ss(e), o = l !== e && !/* @__PURE__ */ Fe(e), a = l[t];
  if (a !== Tr[t]) {
    const h = a.apply(e, r);
    return o ? He(h) : h;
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
  const i = ss(e), r = i !== e && !/* @__PURE__ */ Fe(e);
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
  const s = /* @__PURE__ */ ee(e);
  Ee(s, "iterate", Sn);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ ri(n[0]) ? (n[0] = /* @__PURE__ */ ee(n[0]), s[t](...n)) : i;
}
function an(e, t, n = []) {
  ht(), Xs();
  const s = (/* @__PURE__ */ ee(e))[t].apply(e, n);
  return ei(), pt(), s;
}
const Jl = /* @__PURE__ */ Js("__proto__,__v_isRef,__isVue"), kr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(et)
);
function Yl(e) {
  et(e) || (e = String(e));
  const t = /* @__PURE__ */ ee(this);
  return Ee(t, "has", e), t.hasOwnProperty(e);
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
    const l = Z(t);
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
      /* @__PURE__ */ Me(t) ? t : s
    );
    if ((et(n) ? kr.has(n) : Jl(n)) || (i || Ee(t, "get", n), r))
      return o;
    if (/* @__PURE__ */ Me(o)) {
      const a = l && Ys(n) ? o : o.value;
      return i && ce(a) ? /* @__PURE__ */ Vs(a) : a;
    }
    return ce(o) ? i ? /* @__PURE__ */ Vs(o) : /* @__PURE__ */ is(o) : o;
  }
}
class Or extends Pr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const l = Z(t) && Ys(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ tt(r);
      if (!/* @__PURE__ */ Fe(s) && !/* @__PURE__ */ tt(s) && (r = /* @__PURE__ */ ee(r), s = /* @__PURE__ */ ee(s)), !l && /* @__PURE__ */ Me(r) && !/* @__PURE__ */ Me(s))
        return c || (r.value = s), !0;
    }
    const o = l ? Number(n) < t.length : te(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Me(t) ? t : i
    );
    return t === /* @__PURE__ */ ee(i) && a && (o ? Qe(s, r) && ut(t, "set", n, s) : ut(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = te(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && ut(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!et(n) || !kr.has(n)) && Ee(t, "has", n), s;
  }
  ownKeys(t) {
    return Ee(
      t,
      "iterate",
      Z(t) ? "length" : Vt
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
const Ls = (e) => e, Nn = (e) => Reflect.getPrototypeOf(e);
function no(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ ee(i), l = Et(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, c = i[e](...s), f = n ? Ls : t ? xt : He;
    return !t && Ee(
      r,
      "iterate",
      a ? $s : Vt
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
function In(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function so(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ ee(r), o = /* @__PURE__ */ ee(i);
      e || (Qe(i, o) && Ee(l, "get", i), Ee(l, "get", o));
      const { has: a } = Nn(l), c = t ? Ls : e ? xt : He;
      if (a.call(l, i))
        return c(r.get(i));
      if (a.call(l, o))
        return c(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ee(/* @__PURE__ */ ee(i), "iterate", Vt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ ee(r), o = /* @__PURE__ */ ee(i);
      return e || (Qe(i, o) && Ee(l, "has", i), Ee(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = /* @__PURE__ */ ee(o), c = t ? Ls : e ? xt : He;
      return !e && Ee(a, "iterate", Vt), o.forEach((f, h) => i.call(r, c(f), c(h), l));
    }
  };
  return Ie(
    n,
    e ? {
      add: In("add"),
      set: In("set"),
      delete: In("delete"),
      clear: In("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ ee(this), l = Nn(r), o = /* @__PURE__ */ ee(i), a = !t && !/* @__PURE__ */ Fe(i) && !/* @__PURE__ */ tt(i) ? o : i;
        return l.has.call(r, a) || Qe(i, a) && l.has.call(r, i) || Qe(o, a) && l.has.call(r, o) || (r.add(a), ut(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ Fe(r) && !/* @__PURE__ */ tt(r) && (r = /* @__PURE__ */ ee(r));
        const l = /* @__PURE__ */ ee(this), { has: o, get: a } = Nn(l);
        let c = o.call(l, i);
        c || (i = /* @__PURE__ */ ee(i), c = o.call(l, i));
        const f = a.call(l, i);
        return l.set(i, r), c ? Qe(r, f) && ut(l, "set", i, r) : ut(l, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ ee(this), { has: l, get: o } = Nn(r);
        let a = l.call(r, i);
        a || (i = /* @__PURE__ */ ee(i), a = l.call(r, i)), o && o.call(r, i);
        const c = r.delete(i);
        return a && ut(r, "delete", i, void 0), c;
      },
      clear() {
        const i = /* @__PURE__ */ ee(this), r = i.size !== 0, l = i.clear();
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
    te(n, i) && i in s ? n : s,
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
function is(e) {
  return /* @__PURE__ */ tt(e) ? e : ii(
    e,
    !1,
    Xl,
    io,
    Nr
  );
}
// @__NO_SIDE_EFFECTS__
function $r(e) {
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
function Fe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ri(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ee(t) : e;
}
function uo(e) {
  return !te(e, "__v_skip") && Object.isExtensible(e) && yr(e, "__v_skip", !0), e;
}
const He = (e) => ce(e) ? /* @__PURE__ */ is(e) : e, xt = (e) => ce(e) ? /* @__PURE__ */ Vs(e) : e;
// @__NO_SIDE_EFFECTS__
function Me(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ae(e) {
  return Lr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function co(e) {
  return Lr(e, !0);
}
function Lr(e, t) {
  return /* @__PURE__ */ Me(e) ? e : new fo(e, t);
}
class fo {
  constructor(t, n) {
    this.dep = new ni(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ee(t), this._value = n ? t : He(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Fe(t) || /* @__PURE__ */ tt(t);
    t = s ? t : /* @__PURE__ */ ee(t), Qe(t, n) && (this._rawValue = t, this._value = s ? t : He(t), this.dep.trigger());
  }
}
function Se(e) {
  return /* @__PURE__ */ Me(e) ? e.value : e;
}
const ho = {
  get: (e, t, n) => t === "__v_raw" ? e : Se(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Me(i) && !/* @__PURE__ */ Me(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Vr(e) {
  return /* @__PURE__ */ St(e) ? e : new Proxy(e, ho);
}
class po {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ni(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = En - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    le !== this)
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
  return ne(e) ? s = e : (s = e.get, i = e.set), new po(s, i, n);
}
const Dn = {}, Un = /* @__PURE__ */ new WeakMap();
let Ot;
function mo(e, t = !1, n = Ot) {
  if (n) {
    let s = Un.get(n);
    s || Un.set(n, s = []), s.push(e);
  }
}
function yo(e, t, n = fe) {
  const { immediate: s, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = n, c = (S) => i ? S : /* @__PURE__ */ Fe(S) || i === !1 || i === 0 ? ct(S, 1) : ct(S);
  let f, h, m, g, A = !1, _ = !1;
  if (/* @__PURE__ */ Me(e) ? (h = () => e.value, A = /* @__PURE__ */ Fe(e)) : /* @__PURE__ */ St(e) ? (h = () => c(e), A = !0) : Z(e) ? (_ = !0, A = e.some((S) => /* @__PURE__ */ St(S) || /* @__PURE__ */ Fe(S)), h = () => e.map((S) => {
    if (/* @__PURE__ */ Me(S))
      return S.value;
    if (/* @__PURE__ */ St(S))
      return c(S);
    if (ne(S))
      return a ? a(S, 2) : S();
  })) : ne(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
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
  } : h = Lt, t && i) {
    const S = h, j = i === !0 ? 1 / 0 : i;
    h = () => ct(S(), j);
  }
  const T = Wl(), N = () => {
    f.stop(), T && T.active && hr(T.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...j) => {
      try {
        return S(...j);
      } finally {
        N();
      }
    };
  }
  let v = _ ? new Array(e.length).fill(Dn) : Dn;
  const R = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const j = f.run();
        if (S || i || A || (_ ? j.some((K, b) => Qe(K, v[b])) : Qe(j, v))) {
          const K = Ot;
          ht();
          try {
            m && m(), Ot = f;
            const b = [
              j,
              // pass undefined as the old value when it's changed for the first time
              v === Dn ? void 0 : _ && v[0] === Dn ? [] : v,
              g
            ];
            v = j, a ? a(t, 3, b) : (
              // @ts-expect-error
              t(...b)
            );
          } finally {
            Ot = K, pt();
          }
        }
      } else
        f.run();
  };
  return o && o(R), f = new wr(h), f.scheduler = l ? () => l(R, !1) : R, g = (S) => mo(S, !1, f), m = f.onStop = () => {
    const S = Un.get(f);
    if (S) {
      if (a)
        a(S, 4);
      else
        for (const j of S) j();
      Un.delete(f);
    }
  }, t ? s ? R(!0) : v = f.run() : l ? l(R.bind(null, !0), !0) : f.run(), N.pause = f.pause.bind(f), N.resume = f.resume.bind(f), N.stop = N, N;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !ce(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Me(e))
    ct(e.value, t, n);
  else if (Z(e))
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
function On(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    rs(i, t, n);
  }
}
function nt(e, t, n, s) {
  if (ne(e)) {
    const i = On(e, t, n, s);
    return i && pr(i) && i.catch((r) => {
      rs(r, t, n, void 0, !0);
    }), i;
  }
  if (Z(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(nt(e[r], t, n, s));
    return i;
  }
}
function rs(e, t, n, s = !0, i = !1) {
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
      ht(), On(l, null, 10, [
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
let Ke = -1;
const Je = [];
let vt = null, qt = 0;
const Fr = /* @__PURE__ */ Promise.resolve();
let jn = null;
function ls(e) {
  const t = jn || Fr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function vo(e) {
  let t = Ke + 1, n = Ce.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ce[s], r = An(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function li(e) {
  if (!(e.flags & 1)) {
    const t = An(e), n = Ce[Ce.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= An(n) ? Ce.push(e) : Ce.splice(vo(t), 0, e), e.flags |= 1, Hr();
  }
}
function Hr() {
  jn || (jn = Fr.then(jr));
}
function _o(e) {
  if (!Z(e))
    vt && e.id === -1 ? vt.splice(qt + 1, 0, e) : e.flags & 1 || (Je.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Je.push(e[t]);
  Hr();
}
function Br(e, t, n, s = Ke + 1) {
  for (; s < Ce.length; s++) {
    const i = Ce[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Ce.splice(s, 1), s = e ? s - 1 : Ke, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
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
    const r = [...new Set(s)].sort((l, o) => An(l) - An(o));
    if (Je.length = i, vt) {
      for (let l = 0; l < r.length; l++)
        vt.push(r[l]);
      return;
    }
    for (vt = r, qt = 0; qt < vt.length; qt++) {
      const l = vt[qt];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    vt = null, qt = 0;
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
const An = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function jr(e) {
  try {
    for (Ke = 0; Ke < Ce.length; Ke++) {
      const t = Ce[Ke];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), On(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ke < Ce.length; Ke++) {
      const t = Ce[Ke];
      t && (t.flags &= -2);
    }
    Ke = -1, Ce.length = 0, Ur(), jn = null, (Ce.length || Je.length) && jr();
  }
}
let Oe = null, Kr = null;
function Kn(e) {
  const t = Oe;
  return Oe = e, Kr = e && e.type.__scopeId || null, t;
}
function xn(e, t = Oe, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Zn(-1);
    const r = Kn(t), l = Ht.length;
    let o;
    try {
      o = e(...i);
    } finally {
      for (let a = Ht.length; a > l; a--) ll();
      Kn(r), s._d && Zn(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ae(e, t) {
  if (Oe === null)
    return e;
  const n = fs(Oe), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, a = fe] = t[i];
    r && (ne(r) && (r = {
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
function kt(e, t, n, s) {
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
  if (Te) {
    let n = Te.provides;
    const s = Te.parent && Te.parent.provides;
    s === n && (n = Te.provides = Object.create(s)), n[e] = t;
  }
}
function Bt(e, t, n = !1) {
  const s = cl();
  if (s || en) {
    let i = en ? en._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(s && s.proxy) : t;
  }
}
const Eo = /* @__PURE__ */ Symbol.for("v-scx"), So = () => Bt(Eo);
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
      return g.stop = Lt, g.resume = Lt, g.pause = Lt, g;
    }
  }
  const f = Te;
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
const bt = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ Symbol("_vte"), as = (e) => e.__isTeleport, Nt = (e) => e && (e.disabled || e.disabled === ""), xo = (e) => e && (e.defer || e.defer === ""), Mi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ti = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Fs = (e, t) => {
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
      o: { insert: g, querySelector: A, createText: _, createComment: T, parentNode: N }
    } = c, v = Nt(t.props);
    let { dynamicChildren: R } = t;
    const S = (b, L, J) => {
      b.shapeFlag & 16 && f(
        b.children,
        L,
        J,
        i,
        r,
        l,
        o,
        a
      );
    }, j = (b = t) => {
      const L = Nt(b.props), J = b.target = Fs(b.props, A), X = Hs(J, b, _, g);
      J && (l !== "svg" && Mi(J) ? l = "svg" : l !== "mathml" && Ti(J) && (l = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(J), L || (S(b, J, X), fn(b, !1)));
    }, K = (b) => {
      const L = () => {
        if (bt.get(b) === L) {
          if (bt.delete(b), Nt(b.props)) {
            const J = N(b.el) || n;
            S(b, J, b.anchor), fn(b, !0);
          }
          j(b);
        }
      };
      bt.set(b, L), ye(L, r);
    };
    if (e == null) {
      const b = t.el = _(""), L = t.anchor = _("");
      if (g(b, n, s), g(L, n, s), xo(t.props) || r && r.pendingBranch) {
        K(t);
        return;
      }
      v && (S(t, n, L), fn(t, !0)), j();
    } else {
      t.el = e.el;
      const b = t.anchor = e.anchor, L = bt.get(e);
      if (L) {
        L.flags |= 8, bt.delete(e), K(t);
        return;
      }
      t.targetStart = e.targetStart;
      const J = t.target = e.target, X = t.targetAnchor = e.targetAnchor, he = Nt(e.props), De = he ? n : J, st = he ? b : X;
      if (l === "svg" || Mi(J) ? l = "svg" : (l === "mathml" || Ti(J)) && (l = "mathml"), R ? (m(
        e.dynamicChildren,
        R,
        De,
        i,
        r,
        l,
        o
      ), di(e, t, !0)) : a || h(
        e,
        t,
        De,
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
      fn(t, v);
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
      for (let T = 0; T < o.length; T++) {
        const N = o[T];
        s(
          N,
          t,
          n,
          A,
          !!N.dynamicChildren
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
  function m(T, N) {
    let v = N;
    for (; v; ) {
      if (v && v.nodeType === 8) {
        if (v.data === "teleport start anchor")
          t.targetStart = v;
        else if (v.data === "teleport anchor") {
          t.targetAnchor = v, T._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      v = l(v);
    }
  }
  function g(T, N) {
    N.anchor = h(
      l(T),
      N,
      o(T),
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
    const T = A._lpa || A.firstChild;
    t.shapeFlag & 16 && (_ ? (m(A, T), g(e, t), t.targetAnchor || Hs(
      A,
      t,
      f,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === A ? e : null
    )) : (t.anchor = l(e), m(A, T), t.targetAnchor || Hs(A, t, f, c), h(
      T && l(T),
      t,
      A,
      n,
      s,
      i,
      r
    ))), fn(t, _);
  } else _ && t.shapeFlag & 16 && (g(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const Mo = Co;
function fn(e, t) {
  const n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function Hs(e, t, n, s, i = null) {
  const r = t.targetStart = n(""), l = t.targetAnchor = n("");
  return r[Gr] = l, e && (s(r, e, i), s(l, e, i)), l;
}
const ws = /* @__PURE__ */ Symbol("_leaveCb");
function To(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Be) {
        t = n;
        break;
      }
  }
  return t;
}
function Wr(e) {
  if (!zr(e))
    return as(e.type) && e.children ? To(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && ne(n.default))
      return n.default();
  }
}
function Xt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Xt(
      as(n.type) && Wr(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Xt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Y && Z(e.children)) {
    const n = Jr(e.children, !1);
    n && Xt(n, t);
  }
}
function Bs(e) {
  if (e.component)
    return Bs(e.component.subTree);
  if (e.type === Y) {
    const t = Z(e.children) && Jr(e.children, !1);
    return t ? Bs(t) : void 0;
  }
  if (e.type !== Be)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Ue(e, t) {
  return ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ie({ name: e.name }, t, { setup: e })
  ) : e;
}
function ko(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function ki(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Gn = /* @__PURE__ */ new WeakMap();
function bn(e, t, n, s, i = !1) {
  if (Z(e)) {
    e.forEach(
      (_, T) => bn(
        _,
        t && (Z(t) ? t[T] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Ft(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && bn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? fs(s.component) : s.el, l = i ? null : r, { i: o, r: a } = e, c = t && t.r, f = o.refs === fe ? o.refs = {} : o.refs, h = o.setupState, m = /* @__PURE__ */ ee(h), g = h === fe ? dr : (_) => ki(f, _) ? !1 : te(m, _), A = (_, T) => !(T && ki(f, T));
  if (c != null && c !== a) {
    if (Pi(t), de(c))
      f[c] = null, g(c) && (h[c] = null);
    else if (/* @__PURE__ */ Me(c)) {
      const _ = t;
      A(c, _.k) && (c.value = null), _.k && (f[_.k] = null);
    }
  }
  if (ne(a))
    On(a, o, 12, [l, f]);
  else {
    const _ = de(a), T = /* @__PURE__ */ Me(a);
    if (_ || T) {
      const N = () => {
        if (e.f) {
          const v = _ ? g(a) ? h[a] : f[a] : A() || !e.k ? a.value : f[e.k];
          if (i)
            Z(v) && hr(v, r);
          else if (Z(v))
            v.includes(r) || v.push(r);
          else if (_)
            f[a] = [r], g(a) && (h[a] = f[a]);
          else {
            const R = [r];
            A(a, e.k) && (a.value = R), e.k && (f[e.k] = R);
          }
        } else _ ? (f[a] = l, g(a) && (h[a] = l)) : T && (A(a, e.k) && (a.value = l), e.k && (f[e.k] = l));
      };
      if (l) {
        const v = () => {
          N(), Gn.delete(e);
        };
        v.id = -1, Gn.set(e, v), ye(v, n);
      } else
        Pi(e), N();
    }
  }
}
function Pi(e) {
  const t = Gn.get(e);
  t && (t.flags |= 8, Gn.delete(e));
}
ns().requestIdleCallback;
ns().cancelIdleCallback;
const Ft = (e) => !!e.type.__asyncLoader, zr = (e) => e.type.__isKeepAlive, Po = {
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
    s.activate = (v, R, S, j, K) => {
      const b = v.component;
      c(v, R, S, 0, o), a(
        b.vnode,
        v,
        R,
        S,
        b,
        o,
        j,
        v.slotScopeIds,
        K
      ), ye(() => {
        b.isDeactivated = !1, b.a && Qt(b.a);
        const L = v.props && v.props.onVnodeMounted;
        L && Le(L, b.parent, v);
      }, o);
    }, s.deactivate = (v) => {
      const R = i.get(
        v.key == null ? v.type : v.key
      );
      if (!R || R.component !== v.component)
        return !1;
      const S = v.component;
      return Wn(S.m), Wn(S.a), c(v, m, null, 1, o), ye(() => {
        S.da && Qt(S.da);
        const j = v.props && v.props.onVnodeUnmounted;
        j && Le(j, S.parent, v), S.isDeactivated = !0;
      }, o), !0;
    };
    function g(v) {
      Ln(v), f(v, n, o, !0);
    }
    function A(v) {
      i.forEach((R, S) => {
        const j = Ks(
          Ft(R) ? R.type.__asyncResolved || {} : R.type
        );
        j && !v(j) && _(S);
      });
    }
    function _(v) {
      const R = i.get(v);
      R && (!l || !Jt(R, l)) ? g(R) : l && (Ln(l), R && Ln(R)), i.delete(v), r.delete(v);
    }
    os(
      () => [e.include, e.exclude],
      ([v, R]) => {
        v && A((S) => dn(v, S)), R && A((S) => !dn(R, S));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let T = null;
    const N = () => {
      if (T != null)
        if (zn(n.subTree.type)) {
          const v = () => {
            const R = Vn(n.subTree);
            R.component && i.set(T, R);
          };
          n.subTree.suspense.pendingBranch ? ye(v, n.subTree.suspense) : v();
        } else
          i.set(T, Vn(n.subTree));
    };
    return ai(N), Io(N), ui(() => {
      i.forEach((v) => {
        const { subTree: R, suspense: S } = n, j = Vn(R);
        if (v.type === j.type && v.key === j.key) {
          Ln(j);
          const K = j.component.da;
          K && ye(K, S);
          return;
        }
        g(v);
      });
    }), () => {
      if (T = null, !t.default)
        return l = null;
      const v = t.default(), R = v[0];
      if (v.length > 1)
        return l = null, v;
      if (!tn(R) || !(R.shapeFlag & 4) && !(R.shapeFlag & 128))
        return l = null, R;
      let S = Vn(R);
      if (S.type === Be)
        return l = null, S;
      const j = S.type, K = Ks(
        Ft(S) ? S.type.__asyncResolved || {} : j
      ), { include: b, exclude: L, max: J } = e;
      if (b && (!K || !dn(b, K)) || L && K && dn(L, K))
        return S.shapeFlag &= -257, l = S, R;
      const X = S.key == null ? j : S.key, he = i.get(X);
      return S.el && (S = Ut(S), R.shapeFlag & 128 && (R.ssContent = S)), T = X, he ? (S.el = he.el, S.component = he.component, S.transition && Xt(S, S.transition), S.shapeFlag |= 512, r.delete(X), r.add(X)) : (r.add(X), J && r.size > parseInt(J, 10) && _(r.values().next().value)), S.shapeFlag |= 256, l = S, zn(R.type) ? R : S;
    };
  }
}, Oo = Po;
function dn(e, t) {
  return Z(e) ? e.some((n) => dn(n, t)) : de(e) ? e.split(",").includes(t) : Ol(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function Ln(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Vn(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function No(e, t, n = Te, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      ht();
      const o = hi(n), a = nt(t, n, e, l);
      return o(), pt(), a;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const oi = (e) => (t, n = Te) => {
  (!Mn || e === "sp") && No(e, (...s) => t(...s), n);
}, ai = oi("m"), Io = oi("u"), ui = oi(
  "bum"
), Do = "components", Zr = /* @__PURE__ */ Symbol.for("v-ndc");
function $o(e) {
  return de(e) ? Lo(Do, e, !1) || e : e || Zr;
}
function Lo(e, t, n = !0, s = !1) {
  const i = Oe || Te;
  if (i) {
    const r = i.type;
    {
      const o = Ks(
        r,
        !1
      );
      if (o && (o === t || o === Re(t) || o === ts(Re(t))))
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
  return e && (e[t] || e[Re(t)] || e[ts(Re(t))]);
}
function we(e, t, n, s) {
  let i;
  const r = n, l = Z(e);
  if (l || de(e)) {
    const o = l && /* @__PURE__ */ St(e);
    let a = !1, c = !1;
    o && (a = !/* @__PURE__ */ Fe(e), c = /* @__PURE__ */ tt(e), e = ss(e)), i = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      i[f] = t(
        a ? c ? xt(He(e[f])) : He(e[f]) : e[f],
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
const Us = (e) => e ? fl(e) ? fs(e) : Us(e.parent) : null, vn = (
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
    $nextTick: (e) => e.n || (e.n = ls.bind(e.proxy)),
    $watch: (e) => Lt
  })
), Es = (e, t) => e !== fe && !e.__isScriptSetup && te(e, t), Vo = {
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
        if (te(r, t))
          return l[t] = 3, r[t];
        if (n !== fe && te(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const c = vn[t];
    let f, h;
    if (c)
      return t === "$attrs" && Ee(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== fe && te(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, te(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Es(i, t) ? (i[t] = n, !0) : te(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: l }
  }, o) {
    let a;
    return !!(n[o] || Es(t, o) || te(r, o) || te(s, o) || te(vn, o) || te(i.config.globalProperties, o) || (a = l.__cssModules) && a[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : te(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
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
    ne(s) || (s = Ie({}, s)), i != null && !ce(i) && (i = null);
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
        return l.has(f) || (f && ne(f.install) ? (l.add(f), f.install(c, ...h)) : ne(f) && (l.add(f), f(c, ...h))), c;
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
          const g = c._ceVNode || W(s, i);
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
        const h = en;
        en = c;
        try {
          return f();
        } finally {
          en = h;
        }
      }
    };
    return c;
  };
}
let en = null;
const Bo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Re(t)}Modifiers`] || e[`${Kt(t)}Modifiers`];
function Uo(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || fe;
  let i = n;
  const r = t.startsWith("update:"), l = r && Bo(s, t.slice(7));
  l && (l.trim && (i = n.map((f) => de(f) ? f.trim() : f)), l.number && (i = i.map(Pn)));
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
function jo(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {};
  return r ? (Z(r) ? r.forEach((o) => l[o] = null) : Ie(l, r), ce(e) && s.set(e, l), l) : (ce(e) && s.set(e, null), null);
}
function us(e, t) {
  return !e || !Qn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), te(e, t[0].toLowerCase() + t.slice(1)) || te(e, Kt(t)) || te(e, t));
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
  } = e, T = Kn(e);
  let N, v;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, j = S;
      N = Ye(
        c.call(
          j,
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
      N = Ye(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: l, emit: a }
        ) : S(
          h,
          null
        )
      ), v = t.props ? o : Ko(o);
    }
  } catch (S) {
    Ht.length = 0, rs(S, e, 1), N = W(Be);
  }
  let R = N;
  if (v && _ !== !1) {
    const S = Object.keys(v), { shapeFlag: j } = R;
    S.length && j & 7 && (r && S.some(Xn) && (v = Go(
      v,
      r
    )), R = Ut(R, v, !1, !0));
  }
  if (n.dirs && (R = Ut(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const S = as(R.type) && Wr(R) || R;
    Xt(S, n.transition);
  }
  return N = R, Kn(T), N;
}
function Jr(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (tn(i)) {
      if (i.type !== Be || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const Ko = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Qn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Go = (e, t) => {
  const n = {};
  for (const s in e)
    (!Xn(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Wo(e, t, n) {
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
    if (!te(e, r) || Yr(t, e, r) && !us(n, r))
      return !0;
  }
  return !1;
}
function Yr(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ce(s) && ce(i) ? !dt(s, i) : s !== i;
}
function zo({ vnode: e, parent: t, suspense: n }, s) {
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
  n ? e.props = s ? i : /* @__PURE__ */ $r(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function qo(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ ee(i), [a] = e.propsOptions;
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
          if (te(r, m))
            g !== r[m] && (r[m] = g, c = !0);
          else {
            const A = Re(m);
            i[A] = js(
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
      !te(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Kt(h)) === h || !te(t, f))) && (a ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[h] = js(
        a,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete i[h]);
    if (r !== o)
      for (const h in r)
        (!t || !te(t, h)) && (delete r[h], c = !0);
  }
  c && ut(e.attrs, "set", "");
}
function tl(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (gn(a))
        continue;
      const c = t[a];
      let f;
      i && te(i, f = Re(a)) ? !r || !r.includes(f) ? n[f] = c : (o || (o = {}))[f] = c : us(e.emitsOptions, a) || (!(a in s) || c !== s[a]) && (s[a] = c, l = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ ee(n), c = o || fe;
    for (let f = 0; f < r.length; f++) {
      const h = r[f];
      n[h] = js(
        i,
        a,
        h,
        c[h],
        e,
        !te(c, h)
      );
    }
  }
  return l;
}
function js(e, t, n, s, i, r) {
  const l = e[n];
  if (l != null) {
    const o = te(l, "default");
    if (o && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && ne(a)) {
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
  if (Z(r))
    for (let c = 0; c < r.length; c++) {
      const f = Re(r[c]);
      Di(f) && (l[f] = fe);
    }
  else if (r)
    for (const c in r) {
      const f = Re(c);
      if (Di(f)) {
        const h = r[c], m = l[f] = Z(h) || ne(h) ? { type: h } : Ie({}, h), g = m.type;
        let A = !1, _ = !0;
        if (Z(g))
          for (let T = 0; T < g.length; ++T) {
            const N = g[T], v = ne(N) && N.name;
            if (v === "Boolean") {
              A = !0;
              break;
            } else v === "String" && (_ = !1);
          }
        else
          A = ne(g) && g.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = A, m[
          1
          /* shouldCastTrue */
        ] = _, (A || te(m, "default")) && o.push(f);
      }
    }
  const a = [l, o];
  return ce(e) && s.set(e, a), a;
}
function Di(e) {
  return e[0] !== "$" && !gn(e);
}
const ci = (e) => e === "_" || e === "_ctx" || e === "$stable", fi = (e) => Z(e) ? e.map(Ye) : [Ye(e)], Yo = (e, t, n) => {
  if (t._n)
    return t;
  const s = xn((...i) => fi(t(...i)), n);
  return s._c = !1, s;
}, nl = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (ci(i)) continue;
    const r = e[i];
    if (ne(r))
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
  const n = ns();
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
    setScopeId: g = Lt,
    insertStaticContent: A
  } = e, _ = (u, p, y, w = null, E = null, C = null, k = void 0, O = null, P = !!p.dynamicChildren) => {
    if (u === p)
      return;
    u && !Jt(u, p) && (w = x(u), ke(u, E, C, !0), u = null), p.patchFlag === -2 && (P = !1, p.dynamicChildren = null), p.dynamicChildren && u && u.dynamicChildren && u.dynamicChildren.hasOnce && (p.dynamicChildren === It && (p.dynamicChildren = []), p.dynamicChildren.hasOnce = !0);
    const { type: M, ref: B, shapeFlag: $ } = p;
    switch (M) {
      case cs:
        T(u, p, y, w);
        break;
      case Be:
        N(u, p, y, w);
        break;
      case As:
        u == null && v(p, y, w, k);
        break;
      case Y:
        De(
          u,
          p,
          y,
          w,
          E,
          C,
          k,
          O,
          P
        );
        break;
      default:
        $ & 1 ? j(
          u,
          p,
          y,
          w,
          E,
          C,
          k,
          O,
          P
        ) : $ & 6 ? st(
          u,
          p,
          y,
          w,
          E,
          C,
          k,
          O,
          P
        ) : ($ & 64 || $ & 128) && M.process(
          u,
          p,
          y,
          w,
          E,
          C,
          k,
          O,
          P,
          D
        );
    }
    B != null && E ? bn(B, u && u.ref, C, p || u, !p) : B == null && u && u.ref != null && bn(u.ref, null, C, u, !0);
  }, T = (u, p, y, w) => {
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
  }, N = (u, p, y, w) => {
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
  }, j = (u, p, y, w, E, C, k, O, P) => {
    if (p.type === "svg" ? k = "svg" : p.type === "math" && (k = "mathml"), u == null)
      K(
        p,
        y,
        w,
        E,
        C,
        k,
        O,
        P
      );
    else {
      const M = u.el && u.el._isVueCE ? u.el : null;
      try {
        M && M._beginPatch(), J(
          u,
          p,
          E,
          C,
          k,
          O,
          P
        );
      } finally {
        M && M._endPatch();
      }
    }
  }, K = (u, p, y, w, E, C, k, O) => {
    let P, M;
    const { props: B, shapeFlag: $, transition: U, dirs: z } = u;
    if (P = u.el = l(
      u.type,
      C,
      B && B.is,
      B
    ), $ & 8 ? f(P, u.children) : $ & 16 && L(
      u.children,
      P,
      null,
      w,
      E,
      Ss(u, C),
      k,
      O
    ), z && kt(u, null, w, "created"), b(P, u, u.scopeId, k, w), B) {
      for (const re in B)
        re !== "value" && !gn(re) && r(P, re, null, B[re], C, w);
      "value" in B && r(P, "value", null, B.value, C), (M = B.onVnodeBeforeMount) && Le(M, w, u);
    }
    z && kt(u, null, w, "beforeMount");
    const Q = na(E, U);
    Q ? U.beforeEnter(P) : U && !U.persisted && (P[ia] = !0), s(P, p, y), ((M = B && B.onVnodeMounted) || Q || z) && ye(() => {
      try {
        M && Le(M, w, u), Q && U.enter(P), z && kt(u, null, w, "mounted");
      } finally {
      }
    }, E);
  }, b = (u, p, y, w, E) => {
    if (y && g(u, y), w)
      for (let C = 0; C < w.length; C++)
        g(u, w[C]);
    if (E) {
      let C = E.subTree;
      if (p === C || zn(C.type) && (C.ssContent === p || C.ssFallback === p)) {
        const k = E.vnode;
        b(
          u,
          k,
          k.scopeId,
          k.slotScopeIds,
          E.parent
        );
      }
    }
  }, L = (u, p, y, w, E, C, k, O, P = 0) => {
    for (let M = P; M < u.length; M++) {
      const B = u[M] = O ? at(u[M]) : Ye(u[M]);
      _(
        null,
        B,
        p,
        y,
        w,
        E,
        C,
        k,
        O
      );
    }
  }, J = (u, p, y, w, E, C, k) => {
    const O = p.el = u.el;
    let { patchFlag: P, dynamicChildren: M, dirs: B } = p;
    P |= u.patchFlag & 16;
    const $ = u.props || fe, U = p.props || fe;
    let z;
    if (y && Pt(y, !1), (z = U.onVnodeBeforeUpdate) && Le(z, y, p, u), B && kt(p, u, y, "beforeUpdate"), y && Pt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    M && (!u.dynamicChildren || u.dynamicChildren.length !== M.length) && (P = 0, k = !1, M = null), ($.innerHTML && U.innerHTML == null || $.textContent && U.textContent == null) && f(O, ""), M ? X(
      u.dynamicChildren,
      M,
      O,
      y,
      w,
      Ss(p, E),
      C
    ) : k || Ct(
      u,
      p,
      O,
      null,
      y,
      w,
      Ss(p, E),
      C,
      !1
    ), P > 0) {
      if (P & 16)
        he(O, $, U, y, E);
      else if (P & 2 && $.class !== U.class && r(O, "class", null, U.class, E), P & 4 && r(O, "style", $.style, U.style, E), P & 8) {
        const Q = p.dynamicProps;
        for (let re = 0; re < Q.length; re++) {
          const se = Q[re], me = $[se], ve = U[se];
          (ve !== me || se === "value") && r(O, se, me, ve, E, y);
        }
      }
      P & 1 && u.children !== p.children && f(O, p.children);
    } else !k && M == null && he(O, $, U, y, E);
    ((z = U.onVnodeUpdated) || B) && ye(() => {
      z && Le(z, y, p, u), B && kt(p, u, y, "updated");
    }, w);
  }, X = (u, p, y, w, E, C, k) => {
    for (let O = 0; O < p.length; O++) {
      const P = u[O], M = p[O], B = P.el || _n(P), $ = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        B && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (P.type === Y || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Jt(P, M) || // - In the case of a component, it could contain anything.
        P.shapeFlag & 198) ? h(B) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      _(
        P,
        M,
        $,
        null,
        w,
        E,
        C,
        k,
        !0
      );
    }
  }, he = (u, p, y, w, E) => {
    if (p !== y) {
      if (p !== fe)
        for (const C in p)
          !gn(C) && !(C in y) && r(
            u,
            C,
            p[C],
            null,
            E,
            w
          );
      for (const C in y) {
        if (gn(C)) continue;
        const k = y[C], O = p[C];
        k !== O && C !== "value" && r(u, C, O, k, E, w);
      }
      "value" in y && r(u, "value", p.value, y.value, E);
    }
  }, De = (u, p, y, w, E, C, k, O, P) => {
    const M = p.el = u ? u.el : o(""), B = p.anchor = u ? u.anchor : o("");
    let { patchFlag: $, dynamicChildren: U, slotScopeIds: z } = p;
    z && (O = O ? O.concat(z) : z), u == null ? (s(M, y, w), s(B, y, w), L(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      y,
      B,
      E,
      C,
      k,
      O,
      P
    )) : $ > 0 && $ & 64 && U && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === U.length ? (X(
      u.dynamicChildren,
      U,
      y,
      E,
      C,
      k,
      O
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
      k,
      O,
      P
    );
  }, st = (u, p, y, w, E, C, k, O, P) => {
    p.slotScopeIds = O, u == null ? p.shapeFlag & 512 ? E.ctx.activate(
      p,
      y,
      w,
      k,
      P
    ) : gt(
      p,
      y,
      w,
      E,
      C,
      k,
      P
    ) : ln(u, p, P);
  }, gt = (u, p, y, w, E, C, k) => {
    const O = u.component = fa(
      u,
      w,
      E
    );
    if (zr(u) && (O.ctx.renderer = D), da(O, !1, k), O.asyncDep) {
      if (E && E.registerDep(
        O,
        on,
        k,
        C
      ), !u.el) {
        const P = O.subTree = W(Be);
        N(null, P, p, y), u.placeholder = P.el;
      }
    } else
      on(
        O,
        u,
        p,
        y,
        E,
        C,
        k
      );
  }, ln = (u, p, y) => {
    const w = p.component = u.component;
    if (Wo(u, p, y))
      if (w.asyncDep && !w.asyncResolved) {
        p.el = u.el, p.placeholder = u.placeholder, mt(w, p, y);
        return;
      } else
        w.next = p, w.update();
    else
      p.el = u.el, p.placeholder = u.placeholder, w.vnode = p;
  }, on = (u, p, y, w, E, C, k) => {
    const O = () => {
      if (u.isMounted) {
        let { next: $, bu: U, u: z, parent: Q, vnode: re } = u;
        {
          const ze = rl(u);
          if (ze) {
            $ && ($.el = re.el, mt(u, $, k)), ze.asyncDep.then(() => {
              const it = () => {
                u.job.flags & 8 || (E && E.pendingBranch ? ye(it, E) : M());
              };
              it.flags = 48, ye(it, E);
            });
            return;
          }
        }
        let se = $, me;
        Pt(u, !1), $ ? ($.el = re.el, mt(u, $, k)) : $ = re, U && Qt(U), (me = $.props && $.props.onVnodeBeforeUpdate) && Le(me, Q, $, re), Pt(u, !0);
        const ve = Ni(u), je = u.subTree;
        u.subTree = ve, _(
          je,
          ve,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          h(
            je.el || _n(je)
          ),
          // anchor may have changed if it's in a fragment
          x(je),
          u,
          E,
          C
        ), $.el = ve.el, se === null && zo(u, ve.el), z && ye(z, E), (me = $.props && $.props.onVnodeUpdated) && ye(
          () => Le(me, Q, $, re),
          E
        );
      } else {
        let $;
        const { el: U, props: z } = p, { bm: Q, m: re, parent: se, root: me, type: ve } = u, je = Ft(p);
        Pt(u, !1), Q && Qt(Q), !je && ($ = z && z.onVnodeBeforeMount) && Le($, se, p), Pt(u, !0);
        {
          me.ce && me.ce._hasShadowRoot() && me.ce._injectChildStyle(
            ve,
            u.parent ? u.parent.type : void 0
          );
          const ze = u.subTree = Ni(u);
          _(
            null,
            ze,
            y,
            w,
            u,
            E,
            C
          ), p.el = ze.el;
        }
        if (re && ye(re, E), !je && ($ = z && z.onVnodeMounted)) {
          const ze = p;
          ye(
            () => Le($, se, ze),
            E
          );
        }
        (p.shapeFlag & 256 || se && Ft(se.vnode) && se.vnode.shapeFlag & 256) && u.a && ye(u.a, E), u.isMounted = !0, p = y = w = null;
      }
    };
    u.scope.on();
    const P = u.effect = new wr(O);
    u.scope.off();
    const M = u.update = P.run.bind(P), B = u.job = P.runIfDirty.bind(P);
    B.i = u, B.id = u.uid, P.scheduler = () => li(B), Pt(u, !0), M();
  }, mt = (u, p, y) => {
    p.component = u;
    const w = u.vnode.props;
    u.vnode = p, u.next = null, qo(u, p.props, w, y), Xo(u, p.children, y), ht(), Br(u), pt();
  }, Ct = (u, p, y, w, E, C, k, O, P = !1) => {
    const M = u && u.children, B = u ? u.shapeFlag : 0, $ = p.children, { patchFlag: U, shapeFlag: z } = p;
    if (U > 0) {
      if (U & 128) {
        Gt(
          M,
          $,
          y,
          w,
          E,
          C,
          k,
          O,
          P
        );
        return;
      } else if (U & 256) {
        hs(
          M,
          $,
          y,
          w,
          E,
          C,
          k,
          O,
          P
        );
        return;
      }
    }
    z & 8 ? (B & 16 && $e(M, E, C), $ !== M && f(y, $)) : B & 16 ? z & 16 ? Gt(
      M,
      $,
      y,
      w,
      E,
      C,
      k,
      O,
      P
    ) : $e(M, E, C, !0) : (B & 8 && f(y, ""), z & 16 && L(
      $,
      y,
      w,
      E,
      C,
      k,
      O,
      P
    ));
  }, hs = (u, p, y, w, E, C, k, O, P) => {
    u = u || It, p = p || It;
    const M = u.length, B = p.length, $ = Math.min(M, B);
    let U;
    for (U = 0; U < $; U++) {
      const z = p[U] = P ? at(p[U]) : Ye(p[U]);
      _(
        u[U],
        z,
        y,
        null,
        E,
        C,
        k,
        O,
        P
      );
    }
    M > B ? $e(
      u,
      E,
      C,
      !0,
      !1,
      $
    ) : L(
      p,
      y,
      w,
      E,
      C,
      k,
      O,
      P,
      $
    );
  }, Gt = (u, p, y, w, E, C, k, O, P) => {
    let M = 0;
    const B = p.length;
    let $ = u.length - 1, U = B - 1;
    for (; M <= $ && M <= U; ) {
      const z = u[M], Q = p[M] = P ? at(p[M]) : Ye(p[M]);
      if (Jt(z, Q))
        _(
          z,
          Q,
          y,
          null,
          E,
          C,
          k,
          O,
          P
        );
      else
        break;
      M++;
    }
    for (; M <= $ && M <= U; ) {
      const z = u[$], Q = p[U] = P ? at(p[U]) : Ye(p[U]);
      if (Jt(z, Q))
        _(
          z,
          Q,
          y,
          null,
          E,
          C,
          k,
          O,
          P
        );
      else
        break;
      $--, U--;
    }
    if (M > $) {
      if (M <= U) {
        const z = U + 1, Q = z < B ? p[z].el : w;
        for (; M <= U; )
          _(
            null,
            p[M] = P ? at(p[M]) : Ye(p[M]),
            y,
            Q,
            E,
            C,
            k,
            O,
            P
          ), M++;
      }
    } else if (M > U)
      for (; M <= $; )
        ke(u[M], E, C, !0), M++;
    else {
      const z = M, Q = M, re = /* @__PURE__ */ new Map();
      for (M = Q; M <= U; M++) {
        const Pe = p[M] = P ? at(p[M]) : Ye(p[M]);
        Pe.key != null && re.set(Pe.key, M);
      }
      let se, me = 0;
      const ve = U - Q + 1;
      let je = !1, ze = 0;
      const it = new Array(ve);
      for (M = 0; M < ve; M++) it[M] = 0;
      for (M = z; M <= $; M++) {
        const Pe = u[M];
        if (me >= ve) {
          ke(Pe, E, C, !0);
          continue;
        }
        let Ze;
        if (Pe.key != null)
          Ze = re.get(Pe.key);
        else
          for (se = Q; se <= U; se++)
            if (it[se - Q] === 0 && Jt(Pe, p[se])) {
              Ze = se;
              break;
            }
        Ze === void 0 ? ke(Pe, E, C, !0) : (it[Ze - Q] = M + 1, Ze >= ze ? ze = Ze : je = !0, _(
          Pe,
          p[Ze],
          y,
          null,
          E,
          C,
          k,
          O,
          P
        ), me++);
      }
      const yi = je ? sa(it) : It;
      for (se = yi.length - 1, M = ve - 1; M >= 0; M--) {
        const Pe = Q + M, Ze = p[Pe], bi = p[Pe + 1], vi = Pe + 1 < B ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          bi.el || _n(bi)
        ) : w;
        it[M] === 0 ? _(
          null,
          Ze,
          y,
          vi,
          E,
          C,
          k,
          O,
          P
        ) : je && (se < 0 || M !== yi[se] ? Rt(Ze, y, vi, 2) : se--);
      }
    }
  }, Rt = (u, p, y, w, E = null) => {
    const { el: C, type: k, transition: O, children: P, shapeFlag: M } = u;
    if (M & 6) {
      Rt(u.component.subTree, p, y, w);
      return;
    }
    if (M & 128) {
      u.suspense.move(p, y, w);
      return;
    }
    if (M & 64) {
      k.move(u, p, y, D);
      return;
    }
    if (k === Y) {
      s(C, p, y);
      for (let $ = 0; $ < P.length; $++)
        Rt(P[$], p, y, w);
      s(u.anchor, p, y);
      return;
    }
    if (k === As) {
      R(u, p, y);
      return;
    }
    if (w !== 2 && M & 1 && O)
      if (w === 0)
        O.persisted && !C[ws] ? s(C, p, y) : (O.beforeEnter(C), s(C, p, y), ye(() => O.enter(C), E));
      else {
        const { leave: $, delayLeave: U, afterLeave: z } = O, Q = () => {
          u.ctx.isUnmounted ? i(C) : s(C, p, y);
        }, re = () => {
          const se = C._isLeaving || !!C[ws];
          C._isLeaving && C[ws](
            !0
            /* cancelled */
          ), O.persisted && !se ? Q() : $(C, () => {
            Q(), z && z();
          });
        };
        U ? U(C, Q, re) : re();
      }
    else
      s(C, p, y);
  }, ke = (u, p, y, w = !1, E = !1) => {
    const {
      type: C,
      props: k,
      ref: O,
      children: P,
      dynamicChildren: M,
      shapeFlag: B,
      patchFlag: $,
      dirs: U,
      cacheIndex: z,
      memo: Q
    } = u;
    if (($ === -2 || M && M.hasOnce) && (E = !1), O != null && (ht(), bn(O, null, y, u, !0), pt()), z != null && (!u.ctx || u.ctx === p) && (p.renderCache[z] = void 0), B & 256 && p.ctx.deactivate(u))
      return;
    const re = B & 1 && U, se = !Ft(u);
    let me;
    if (se && (me = k && k.onVnodeBeforeUnmount) && Le(me, p, u), B & 6)
      Tt(u.component, y, w);
    else {
      if (B & 128) {
        u.suspense.unmount(y, w);
        return;
      }
      re && kt(u, null, p, "beforeUnmount"), B & 64 ? u.type.remove(
        u,
        p,
        y,
        D,
        w
      ) : M && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !M.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (C !== Y || $ > 0 && $ & 64) ? $e(
        M,
        p,
        y,
        !1,
        !0
      ) : (C === Y && $ & 384 || !E && B & 16) && $e(P, p, y), w && Wt(u);
    }
    const ve = Q != null && z == null;
    (se && (me = k && k.onVnodeUnmounted) || re || ve) && ye(() => {
      me && Le(me, p, u), re && kt(u, null, p, "unmounted"), ve && (u.el = null);
    }, y);
  }, Wt = (u) => {
    const { type: p, el: y, anchor: w, transition: E } = u, C = p === Y;
    if (C && !E) {
      Mt(y, w);
      return;
    }
    if (p === As) {
      S(u), E && !E.persisted && E.afterLeave && E.afterLeave();
      return;
    }
    const k = C ? Bs(u) : u, O = () => {
      C ? h(y) && Mt(y, w) : i(y), E && !E.persisted && E.afterLeave && E.afterLeave();
    };
    if (k && k.shapeFlag & 1 && E && !E.persisted) {
      const { leave: P, delayLeave: M } = E, B = k.el, $ = () => P(B, O);
      M ? M(B, O, $) : $();
    } else
      O();
  }, Mt = (u, p) => {
    let y;
    for (; u !== p; )
      y = m(u), i(u), u = y;
    i(p);
  }, Tt = (u, p, y) => {
    const { bum: w, scope: E, job: C, subTree: k, um: O, m: P, a: M } = u;
    Wn(P), Wn(M), w && Qt(w), E.stop(), C ? (C.flags |= 8, ke(k, u, p, y)) : k && (k.transition = u.vnode.transition, ke(k, u, p, y)), O && ye(O, p);
    const B = () => {
      u.isUnmounted = !0;
    };
    B.flags = 16, ye(B, p);
  }, $e = (u, p, y, w = !1, E = !1, C = 0) => {
    for (let k = C; k < u.length; k++)
      ke(u[k], p, y, w, E);
  }, x = (u) => {
    if (u.shapeFlag & 6)
      return x(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const p = m(u.anchor || u.el), y = p && p[Gr];
    return y ? m(y) : p;
  }, F = (u, p, y) => {
    const w = u && p._vnode ? void 0 : u && u.component ? u.component.uid : ca();
    wo(() => {
      u == null ? p._vnode && ke(p._vnode, null, null, !0) : _(
        p._vnode || null,
        u,
        p,
        null,
        null,
        null,
        y
      ), p._vnode = u;
    }, w);
  }, D = {
    p: _,
    um: ke,
    m: Rt,
    r: Wt,
    mt: gt,
    mc: L,
    pc: Ct,
    pbc: X,
    n: x,
    o: e
  };
  return {
    render: F,
    hydrate: void 0,
    createApp: Ho(F)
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
  if (Z(s) && Z(i))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = at(i[r]), o.el = l.el), !n && o.patchFlag !== -2 && di(l, o)), o.type === cs && (o.patchFlag === -1 && (o = i[r] = at(o)), o.el = l.el), o.type === Be && !o.el && (o.el = l.el);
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
function _n(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return _n(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? _n(n.activeBranch) : null;
}
const zn = (e) => e.__isSuspense, ia = /* @__PURE__ */ Symbol("_deferredEnter");
function ra(e, t) {
  t && t.pendingBranch ? Z(e) ? t.effects.push(...e) : t.effects.push(e) : _o(e);
}
const Y = /* @__PURE__ */ Symbol.for("v-fgt"), cs = /* @__PURE__ */ Symbol.for("v-txt"), Be = /* @__PURE__ */ Symbol.for("v-cmt"), As = /* @__PURE__ */ Symbol.for("v-stc"), Ht = [];
let Ne = null;
function I(e = !1) {
  Ht.push(Ne = e ? null : []);
}
function ll() {
  Ht.pop(), Ne = Ht[Ht.length - 1] || null;
}
let Cn = 1;
function Zn(e, t = !1) {
  Cn += e, e < 0 && Ne && t && (Ne.hasOnce = !0);
}
function ol(e) {
  return e.dynamicChildren = Cn > 0 ? Ne || It : null, ll(), Cn > 0 && Ne && Ne.push(e), e;
}
function V(e, t, n, s, i, r) {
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
    W(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function tn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Jt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const al = ({ key: e }) => e ?? null, Bn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? de(e) || /* @__PURE__ */ Me(e) || ne(e) ? { i: Oe, r: e, k: t, f: !!n } : e : null);
function d(e, t = null, n = null, s = 0, i = null, r = e === Y ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && al(t),
    ref: t && Bn(t),
    scopeId: Kr,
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
  return o ? (qn(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= de(n) ? 8 : 16), Cn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ne && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ne.push(a), a;
}
const W = la;
function la(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Zr) && (e = Be), tn(e)) {
    const o = Ut(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && qn(o, n), Cn > 0 && !r && Ne && (o.shapeFlag & 6 ? Ne[Ne.indexOf(e)] = o : Ne.push(o)), o.patchFlag = -2, o;
  }
  if (ma(e) && (e = e.__vccOpts), t) {
    t = oa(t);
    let { class: o, style: a } = t;
    o && !de(o) && (t.class = Ve(o)), ce(a) && (/* @__PURE__ */ ri(a) && !Z(a) && (a = Ie({}, a)), t.style = Dt(a));
  }
  const l = de(e) ? 1 : zn(e) ? 128 : as(e) ? 64 : ce(e) ? 4 : ne(e) ? 2 : 0;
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
function Ut(e, t, n = !1, s = !1) {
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
      n && r ? Z(r) ? r.concat(Bn(t)) : [r, Bn(t)] : Bn(t)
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
    ssContent: e.ssContent && Ut(e.ssContent),
    ssFallback: e.ssFallback && Ut(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && Xt(
    f,
    a.clone(f)
  ), f;
}
function q(e = " ", t = 0) {
  return W(cs, null, e, t);
}
function ue(e = "", t = !1) {
  return t ? (I(), At(Be, null, e)) : W(Be, null, e);
}
function Ye(e) {
  return e == null || typeof e == "boolean" ? W(Be) : Z(e) ? W(
    Y,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : tn(e) ? at(e) : W(cs, null, String(e));
}
function at(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ut(e);
}
function qn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Z(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), qn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !el(t) ? t._ctx = Oe : i === 3 && Oe && (Oe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (ne(t)) {
    if (s & 65) {
      qn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Oe }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [q(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function aa(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Ve([t.class, s.class]));
      else if (i === "style")
        t.style = Dt([t.style, s.style]);
      else if (Qn(i)) {
        const r = t[i], l = s[i];
        l && r !== l && !(Z(r) && r.includes(l)) ? t[i] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Xn(i) && (t[i] = l);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function Le(e, t, n, s = null) {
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
    scope: new Gl(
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
    emitsOptions: jo(s, i),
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
let Te = null;
const cl = () => Te || Oe;
let Jn, Rn;
{
  const e = ns(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Jn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Te = n
  ), Rn = t(
    "__VUE_SSR_SETTERS__",
    (n) => Mn = n
  );
}
const hi = (e) => {
  const t = Te;
  return Jn(e), e.scope.on(), () => {
    e.scope.off(), Jn(t);
  };
}, $i = () => {
  Te && Te.scope.off(), Jn(null);
};
function fl(e) {
  return e.vnode.shapeFlag & 4;
}
let Mn = !1;
function da(e, t = !1, n = !1) {
  t && Rn(t);
  const { props: s, children: i } = e.vnode, r = fl(e);
  Zo(e, s, r, t), Qo(e, i, n || t);
  const l = r ? ha(e, t) : void 0;
  return t && Rn(!1), l;
}
function ha(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Vo);
  const { setup: s } = n;
  if (s) {
    ht();
    const i = e.setupContext = s.length > 1 ? ga(e) : null, r = hi(e), l = On(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = pr(l);
    if (pt(), r(), (o || e.sp) && !Ft(e) && ko(e), o) {
      if (l.then($i, $i), t)
        return l.then((a) => {
          Rn(!0);
          try {
            Li(e, a, t);
          } finally {
            Rn(!1);
          }
        }).catch((a) => {
          rs(a, e, 0, void 0, !0), e.ssrRender = (c, f) => f("<!---->");
        });
      e.asyncDep = l;
    } else
      Li(e, l);
  } else
    dl(e);
}
function Li(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ce(t) && (e.setupState = Vr(t)), dl(e);
}
function dl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Lt);
}
const hl = /* @__PURE__ */ Symbol(), pa = {
  get(e, t) {
    return Ee(e, "get", ""), t === hl ? e : e[t];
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
      if (n in vn)
        return vn[n](e);
    },
    has(t, n) {
      return n in t || n in vn;
    }
  })) : e.proxy;
}
function Ks(e, t = !0) {
  return ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ma(e) {
  return ne(e) && "__vccOpts" in e;
}
const ge = (e, t) => /* @__PURE__ */ go(e, t, Mn);
function pl(e, t, n) {
  try {
    Zn(-1);
    const s = arguments.length;
    return s === 2 ? ce(t) && !Z(t) ? tn(t) ? W(e, null, [t]) : W(e, t) : W(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && tn(n) && (n = [n]), W(e, t, n));
  } finally {
    Zn(1);
  }
}
const ya = "3.5.46";
/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Gs;
const Vi = typeof window < "u" && window.trustedTypes;
if (Vi)
  try {
    Gs = /* @__PURE__ */ Vi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const gl = Gs ? (e) => Gs.createHTML(e) : (e) => e, ba = "http://www.w3.org/2000/svg", va = "http://www.w3.org/1998/Math/MathML", ot = typeof document < "u" ? document : null, Fi = ot && /* @__PURE__ */ ot.createElement("template"), _a = {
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
const Yn = /* @__PURE__ */ Symbol("_vod"), ml = /* @__PURE__ */ Symbol("_vsh"), hn = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Yn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : un(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), un(e, !0), s.enter(e)) : s.leave(e, () => {
      un(e, !1);
    }) : un(e, t));
  },
  beforeUnmount(e, { value: t }) {
    un(e, t);
  }
};
function un(e, t) {
  e.style.display = t ? e[Yn] : "none", e[ml] = !t;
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
          n[o] == null && pn(s, o, "");
        }
      else
        for (const l in t)
          n[l] == null && pn(s, l, "");
    for (const l in n) {
      l === "display" && (r = !0);
      const o = n[l];
      o != null ? Ra(
        e,
        l,
        !de(t) && t ? t[l] : void 0,
        o
      ) || pn(s, l, o) : pn(s, l, "");
    }
  } else if (i) {
    if (t !== n) {
      const l = s[Sa];
      l && (n += ";" + l), s.cssText = n, r = Aa.test(n);
    }
  } else t && e.removeAttribute("style");
  Yn in e && ((!i || t !== n) && (e[Yn] = r ? s.display : ""), e[ml] && (s.display = "none"));
}
const Fn = /\s*!important$/;
function pn(e, t, n) {
  if (Z(n))
    n.forEach((s) => pn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Fn.test(n) ? e.setProperty(t, n.replace(Fn, ""), "important") : e.setProperty(t, n);
  else {
    const s = Ca(e, t);
    Fn.test(n) ? e.setProperty(
      Kt(s),
      n.replace(Fn, ""),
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
  s = ts(s);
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
function ji(e, t, n, s, i) {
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
function Ma(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ki = /* @__PURE__ */ Symbol("_vei");
function Ta(e, t, n, s, i = null) {
  const r = e[Ki] || (e[Ki] = {}), l = r[t];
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
    } else l && (Ma(e, o, l, a), r[t] = void 0);
  }
}
const ka = /(Once|Passive|Capture)$/, Pa = /^on:?(?:Once|Passive|Capture)$/;
function Oa(e) {
  let t, n;
  for (; (n = e.match(ka)) && !Pa.test(e); )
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
    if (Z(i)) {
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
const Gi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $a = (e, t, n, s, i, r) => {
  const l = i === "svg";
  t === "class" ? Ea(e, s, l) : t === "style" ? xa(e, n, s) : Qn(t) ? Xn(t) || Ta(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : La(e, t, s, l)) ? (ji(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ui(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Va(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !de(s))) ? ji(e, Re(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ui(e, t, s, l));
};
function La(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Gi(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Gi(t) && de(n) ? !1 : t in e;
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
const nn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Z(t) ? (n) => Qt(t, n) : t;
};
function Fa(e) {
  e.target.composing = !0;
}
function Wi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Xe = /* @__PURE__ */ Symbol("_assign"), Hn = /* @__PURE__ */ Symbol("_initialValue");
function Rs(e, t, n) {
  return t && (e = e.trim()), n && (e = Pn(e)), e;
}
const Zt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Hn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Hn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Xe] = nn(i);
    const r = s || i.props && i.props.type === "number";
    wt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Xe](Rs(e.value, n, r));
    }), (n || r) && wt(e, "change", () => {
      e.value = Rs(e.value, n, r);
    }), t || (wt(e, "compositionstart", Fa), wt(e, "compositionend", Wi), wt(e, "change", Wi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", r = e[Hn];
    delete e[Hn], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Xe](Rs(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, l) {
    if (e[Xe] = nn(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? Pn(e.value) : e.value, a = t ?? "";
    if (o === a)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, Ms = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Xe] = nn(n), wt(e, "change", () => {
      const s = e._modelValue, i = Tn(e), r = e.checked, l = e[Xe];
      if (Z(s)) {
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
  mounted: zi,
  beforeUpdate(e, t, n) {
    e[Xe] = nn(n), zi(e, t, n);
  }
};
function zi(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (Z(t))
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
        (a) => n ? Pn(Tn(a)) : Tn(a)
      ), r = e.multiple, l = r ? ft(e._modelValue) ? new Set(i) : i : i[0], o = e._pendingValue = [
        r,
        r ? Z(l) ? i.slice() : i : l
      ];
      try {
        e[Xe](l);
      } finally {
        ls(() => {
          e._pendingValue === o && (e._pendingValue = void 0);
        });
      }
    }), e[Xe] = nn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    Zi(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Xe] = nn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !Ba(t, s[1], s[0])) && Zi(e, t, n);
  }
};
function Ba(e, t, n) {
  if (!n || Z(e)) return dt(e, t);
  if (ft(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function Zi(e, t, n = !1) {
  const s = e.multiple, i = Z(t);
  if (!(s && !i && !ft(t))) {
    for (let r = 0, l = e.options.length; r < l; r++) {
      const o = e.options[r], a = Tn(o);
      if (s)
        if (i) {
          const c = typeof a;
          c === "string" || c === "number" ? o.selected = t.some((f) => String(f) === String(a)) : o.selected = Qs(t, a) > -1;
        } else
          o.selected = t.has(a) || n && typeof a == "string" && t.has(Pn(a));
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
const Ua = ["ctrl", "shift", "alt", "meta"], ja = {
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
      const o = ja[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Ka = /* @__PURE__ */ Ie({ patchProp: $a }, _a);
let qi;
function Ga() {
  return qi || (qi = ea(Ka));
}
const Wa = ((...e) => {
  const t = Ga().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Za(s);
    if (!i) return;
    const r = t._component;
    !ne(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = n(i, !1, za(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function za(e) {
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
const Yt = typeof document < "u";
function vl(e) {
  return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function qa(e) {
  return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && vl(e.default);
}
const oe = Object.assign;
function Ts(e, t) {
  const n = {};
  for (const s in t) {
    const i = t[s];
    n[s] = We(i) ? i.map(e) : e(i);
  }
  return n;
}
const wn = () => {
}, We = Array.isArray;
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
function Ws(e) {
  return pi(e).replace(wl, "%2B").replace(iu, "+").replace(_l, "%23").replace(Ja, "%26").replace(nu, "`").replace(Sl, "{").replace(Al, "}").replace(El, "^");
}
function lu(e) {
  return Ws(e).replace(Qa, "%3D");
}
function ou(e) {
  return pi(e).replace(_l, "%23").replace(Xa, "%3F");
}
function au(e) {
  return ou(e).replace(Ya, "%2F");
}
function kn(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {
  }
  return "" + e;
}
const uu = /\/$/, cu = (e) => e.replace(uu, "");
function ks(e, t, n = "/") {
  let s, i = {}, r = "", l = "";
  const o = t.indexOf("#");
  let a = t.indexOf("?");
  return a = o >= 0 && a > o ? -1 : a, a >= 0 && (s = t.slice(0, a), r = t.slice(a, o > 0 ? o : t.length), i = e(r.slice(1))), o >= 0 && (s = s || t.slice(0, o), l = t.slice(o, t.length)), s = pu(s ?? t, n), {
    fullPath: s + r + l,
    path: s,
    query: i,
    hash: kn(l)
  };
}
function fu(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function du(e, t, n) {
  const s = t.matched.length - 1, i = n.matched.length - 1;
  return s > -1 && s === i && sn(t.matched[s], n.matched[i]) && xl(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function sn(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function xl(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!hu(e[n], t[n])) return !1;
  return !0;
}
function hu(e, t) {
  return We(e) ? Yi(e, t) : We(t) ? Yi(t, e) : e?.valueOf() === t?.valueOf();
}
function Yi(e, t) {
  return We(t) ? e.length === t.length && e.every((n, s) => n === t[s]) : e.length === 1 && e[0] === t;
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
let zs = /* @__PURE__ */ (function(e) {
  return e.pop = "pop", e.push = "push", e;
})({}), Qi = /* @__PURE__ */ (function(e) {
  return e.back = "back", e.forward = "forward", e.unknown = "", e;
})({});
const Ps = "";
function gu(e) {
  if (!e) if (Yt) {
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
function rn(e, t) {
  return oe(/* @__PURE__ */ new Error(), {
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
    const i = n[s].replace(wl, " "), r = i.indexOf("="), l = kn(r < 0 ? i : i.slice(0, r)), o = r < 0 ? null : kn(i.slice(r + 1));
    if (l in t) {
      let a = t[l];
      We(a) || (a = t[l] = [a]), a.push(o);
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
    (We(s) ? s.map((i) => i && Ws(i)) : [s && Ws(s)]).forEach((i) => {
      i !== void 0 && (t += (t.length ? "&" : "") + n, i != null && (t += "=" + i));
    });
  }
  return t;
}
function Ru(e) {
  const t = {};
  for (const n in e) {
    const s = e[n];
    s !== void 0 && (t[n] = We(s) ? s.map((i) => i == null ? null : "" + i) : s == null ? s : "" + s);
  }
  return t;
}
const Mu = Symbol(""), tr = Symbol(""), gi = Symbol(""), mi = Symbol(""), qs = Symbol("");
function cn() {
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
      m === !1 ? a(rn(pe.NAVIGATION_ABORTED, {
        from: n,
        to: t
      })) : m instanceof Error ? a(m) : Su(m) ? a(rn(pe.NAVIGATION_GUARD_REDIRECT, {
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
function Tu(e, t) {
  const n = [], s = [], i = [], r = Math.max(t.matched.length, e.matched.length);
  for (let l = 0; l < r; l++) {
    const o = t.matched[l];
    o && (e.matched.find((c) => sn(c, o)) ? s.push(o) : n.push(o));
    const a = e.matched[l];
    a && (t.matched.find((c) => sn(c, a)) || i.push(a));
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
function ku(e = "") {
  let t = [], n = [[Ps, {}]], s = 0;
  e = gu(e);
  function i(o, a = {}) {
    s++, s !== n.length && n.splice(s), n.push([o, a]);
  }
  function r(o, a, { direction: c, delta: f }) {
    const h = {
      direction: c,
      delta: f,
      type: zs.pop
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
let $t = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.Group = 2] = "Group", e;
})({});
var be = /* @__PURE__ */ (function(e) {
  return e[e.Static = 0] = "Static", e[e.Param = 1] = "Param", e[e.ParamRegExp = 2] = "ParamRegExp", e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd", e[e.EscapeNext = 4] = "EscapeNext", e;
})(be || {});
const Pu = {
  type: $t.Static,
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
      type: $t.Static,
      value: c
    }) : n === be.Param || n === be.ParamRegExp || n === be.ParamRegExpEnd ? (r.length > 1 && (a === "*" || a === "+") && t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`), r.push({
      type: $t.Param,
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
function $u(e, t) {
  const n = oe({}, Iu, t), s = [];
  let i = n.start ? "^" : "";
  const r = [];
  for (const c of e) {
    const f = c.length ? [] : [xe.Root];
    n.strict && !c.length && (i += "/");
    for (let h = 0; h < c.length; h++) {
      const m = c[h];
      let g = xe.Segment + (n.sensitive ? xe.BonusCaseSensitive : 0);
      if (m.type === $t.Static)
        h || (i += "/"), i += m.value.replace(Du, "\\$&"), g += xe.Static;
      else if (m.type === $t.Param) {
        const { value: A, repeatable: _, optional: T, regexp: N } = m;
        r.push({
          name: A,
          repeatable: _,
          optional: T
        });
        const v = N || nr;
        if (v !== nr) {
          g += xe.BonusCustomRegExp;
          try {
            `${v}`;
          } catch (S) {
            throw new Error(`Invalid custom RegExp for param "${A}" (${v}): ` + S.message);
          }
        }
        let R = _ ? `((?:${v})(?:/(?:${v}))*)` : `(${v})`;
        h || (R = T && c.length < 2 ? `(?:/${R})` : "/" + R), T && (R += "?"), i += R, g += xe.Dynamic, T && (g += xe.BonusOptional), _ && (g += xe.BonusRepeatable), v === ".*" && (g += xe.BonusWildcard);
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
      for (const g of m) if (g.type === $t.Static) f += g.value;
      else if (g.type === $t.Param) {
        const { value: A, repeatable: _, optional: T } = g, N = A in c ? c[A] : "";
        if (We(N) && !_) throw new Error(`Provided param "${A}" is an array but it is not repeatable (* or + modifiers)`);
        const v = We(N) ? N.join("/") : N;
        if (!v) if (T)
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
function Lu(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const s = t[n] - e[n];
    if (s) return s;
    n++;
  }
  return e.length < t.length ? e.length === 1 && e[0] === xe.Static + xe.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === xe.Static + xe.Segment ? 1 : -1 : 0;
}
function Ml(e, t) {
  let n = 0;
  const s = e.score, i = t.score;
  for (; n < s.length && n < i.length; ) {
    const r = Lu(s[n], i[n]);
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
  const s = $u(Nu(e.path), n), i = oe(s, {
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
    const T = Ji(t, h), N = [_];
    if ("alias" in h) {
      const S = typeof h.alias == "string" ? [h.alias] : h.alias;
      for (const j of S) N.push(rr(oe({}, _, {
        components: g ? g.record.components : _.components,
        path: j,
        aliasOf: g ? g.record : _
      })));
    }
    let v, R;
    for (const S of N) {
      const { path: j } = S;
      if (m && j[0] !== "/") {
        const K = m.record.path, b = K[K.length - 1] === "/" ? "" : "/";
        S.path = m.record.path + (j && b + j);
      }
      if (v = Fu(S, m, T), g ? g.alias.push(v) : (R = R || v, R !== v && R.alias.push(v), A && h.name && !lr(v) && l(h.name)), Tl(v) && a(v), _.children) {
        const K = _.children;
        for (let b = 0; b < K.length; b++) r(K[b], v, g && g.children[b]);
      }
      g = g || v;
    }
    return R ? () => {
      l(R);
    } : wn;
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
    const m = ju(h, n);
    n.splice(m, 0, h), h.record.name && !lr(h) && s.set(h.record.name, h);
  }
  function c(h, m) {
    let g, A = {}, _, T;
    if ("name" in h && h.name) {
      if (g = s.get(h.name), !g) throw rn(pe.MATCHER_NOT_FOUND, { location: h });
      T = g.record.name, A = oe(ir(m.params, g.keys.filter((R) => !R.optional).concat(g.parent ? g.parent.keys.filter((R) => R.optional) : []).map((R) => R.name)), h.params && ir(h.params, g.keys.map((R) => R.name))), _ = g.stringify(A);
    } else if (h.path != null)
      _ = h.path, g = n.find((R) => R.re.test(_)), g && (A = g.parse(_), T = g.record.name);
    else {
      if (g = m.name ? s.get(m.name) : n.find((R) => R.re.test(m.path)), !g) throw rn(pe.MATCHER_NOT_FOUND, {
        location: h,
        currentLocation: m
      });
      T = g.record.name, A = oe({}, m.params, h.params), _ = g.stringify(A);
    }
    const N = [];
    let v = g;
    for (; v; )
      N.unshift(v.record), v = v.parent;
    return {
      name: T,
      path: _,
      params: A,
      matched: N,
      meta: Uu(N)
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
  return e.reduce((t, n) => oe(t, n.meta), {});
}
function ju(e, t) {
  let n = 0, s = t.length;
  for (; n !== s; ) {
    const r = n + s >> 1;
    Ml(e, t[r]) < 0 ? s = r : n = r + 1;
  }
  const i = Ku(e);
  return i && (s = t.lastIndexOf(i, s - 1)), s;
}
function Ku(e) {
  let t = e;
  for (; t = t.parent; ) if (Tl(t) && Ml(e, t) === 0) return t;
}
function Tl({ record: e }) {
  return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function or(e) {
  const t = Bt(gi), n = Bt(mi), s = ge(() => {
    const a = Se(e.to);
    return t.resolve(a);
  }), i = ge(() => {
    const { matched: a } = s.value, { length: c } = a, f = a[c - 1], h = n.matched;
    if (!f || !h.length) return -1;
    const m = h.findIndex(sn.bind(null, f));
    if (m > -1) return m;
    const g = ar(a[c - 2]);
    return c > 1 && ar(f) === g && h[h.length - 1].path !== g ? h.findIndex(sn.bind(null, a[c - 2])) : m;
  }), r = ge(() => i.value > -1 && Zu(n.params, s.value.params)), l = ge(() => i.value > -1 && i.value === n.matched.length - 1 && xl(n.params, s.value.params));
  function o(a = {}) {
    if (zu(a)) {
      const c = t[Se(e.replace) ? "replace" : "push"](Se(e.to)).catch(wn);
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
function Gu(e) {
  return e.length === 1 ? e[0] : e;
}
const Wu = /* @__PURE__ */ Ue({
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
    const n = /* @__PURE__ */ is(or(e)), { options: s } = Bt(gi), i = ge(() => ({
      [ur(e.activeClass, s.linkActiveClass, "router-link-active")]: n.isActive,
      [ur(e.exactActiveClass, s.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const r = t.default && Gu(t.default(n));
      return e.custom ? r : pl("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: i.value
      }, r);
    };
  }
}), ds = Wu;
function zu(e) {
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
    } else if (!We(i) || i.length !== s.length || s.some((r, l) => r.valueOf() !== i[l].valueOf())) return !1;
  }
  return !0;
}
function ar(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const ur = (e, t, n) => e ?? t ?? n, qu = /* @__PURE__ */ Ue({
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
    const s = Bt(qs), i = ge(() => e.route || s.value), r = Bt(tr, 0), l = ge(() => {
      let c = Se(r);
      const { matched: f } = i.value;
      let h;
      for (; (h = f[c]) && !h.components; ) c++;
      return c;
    }), o = ge(() => i.value.matched[l.value]);
    _s(tr, ge(() => l.value + 1)), _s(Mu, o), _s(qs, i);
    const a = /* @__PURE__ */ ae();
    return os(() => [
      a.value,
      o.value,
      e.name
    ], ([c, f, h], [m, g, A]) => {
      f && (f.instances[h] = c, g && g !== f && c && c === m && (f.leaveGuards.size || (f.leaveGuards = g.leaveGuards), f.updateGuards.size || (f.updateGuards = g.updateGuards))), c && f && (!g || !sn(f, g) || !m) && (f.enterCallbacks[h] || []).forEach((_) => _(c));
    }, { flush: "post" }), () => {
      const c = i.value, f = e.name, h = o.value, m = h && h.components[f];
      if (!m) return cr(n.default, {
        Component: m,
        route: c
      });
      const g = h.props[f], A = g ? g === !0 ? c.params : typeof g == "function" ? g(c) : g : null, T = pl(m, oe({}, A, t, {
        onVnodeUnmounted: (N) => {
          N.component.isUnmounted && (h.instances[f] = null);
        },
        ref: a
      }));
      return cr(n.default, {
        Component: T,
        route: c
      }) || T;
    };
  }
});
function cr(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const kl = qu;
function Ju(e) {
  const t = Hu(e.routes, e), n = e.parseQuery || Cu, s = e.stringifyQuery || er, i = e.history, r = cn(), l = cn(), o = cn(), a = /* @__PURE__ */ co(yt);
  let c = yt;
  Yt && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const f = Ts.bind(null, (x) => "" + x), h = Ts.bind(null, au), m = Ts.bind(null, kn);
  function g(x, F) {
    let D, G;
    return Cl(x) ? (D = t.getRecordMatcher(x), G = F) : G = x, t.addRoute(G, D);
  }
  function A(x) {
    const F = t.getRecordMatcher(x);
    F && t.removeRoute(F);
  }
  function _() {
    return t.getRoutes().map((x) => x.record);
  }
  function T(x) {
    return !!t.getRecordMatcher(x);
  }
  function N(x, F) {
    if (F = oe({}, F || a.value), typeof x == "string") {
      const w = ks(n, x, F.path), E = t.resolve({ path: w.path }, F), C = i.createHref(w.fullPath);
      return oe(w, E, {
        params: m(E.params),
        hash: kn(w.hash),
        redirectedFrom: void 0,
        href: C
      });
    }
    let D;
    if (x.path != null)
      D = oe({}, x, { path: ks(n, x.path, F.path).path });
    else {
      const w = oe({}, x.params);
      for (const E in w) w[E] == null && delete w[E];
      D = oe({}, x, { params: h(w) }), F.params = h(F.params);
    }
    const G = t.resolve(D, F), u = x.hash || "";
    G.params = f(m(G.params));
    const p = fu(s, oe({}, x, {
      hash: ru(u),
      path: G.path
    })), y = i.createHref(p);
    return oe({
      fullPath: p,
      hash: u,
      query: s === er ? Ru(x.query) : x.query || {}
    }, G, {
      redirectedFrom: void 0,
      href: y
    });
  }
  function v(x) {
    return typeof x == "string" ? ks(n, x, a.value.path) : oe({}, x);
  }
  function R(x, F) {
    if (c !== x) return rn(pe.NAVIGATION_CANCELLED, {
      from: F,
      to: x
    });
  }
  function S(x) {
    return b(x);
  }
  function j(x) {
    return S(oe(v(x), { replace: !0 }));
  }
  function K(x, F) {
    const D = x.matched[x.matched.length - 1];
    if (D && D.redirect) {
      const { redirect: G } = D;
      let u = typeof G == "function" ? G(x, F) : G;
      return typeof u == "string" && (u = u.includes("?") || u.includes("#") ? u = v(u) : { path: u }, u.params = {}), oe({
        query: x.query,
        hash: x.hash,
        params: u.path != null ? {} : x.params
      }, u);
    }
  }
  function b(x, F) {
    const D = c = N(x), G = a.value, u = x.state, p = x.force, y = x.replace === !0, w = K(D, G);
    if (w) return b(oe(v(w), {
      state: typeof w == "object" ? oe({}, u, w.state) : u,
      force: p,
      replace: y
    }), F || D);
    const E = D;
    E.redirectedFrom = F;
    let C;
    return !p && du(s, G, D) && (C = rn(pe.NAVIGATION_DUPLICATED, {
      to: E,
      from: G
    }), Rt(G, G, !0, !1)), (C ? Promise.resolve(C) : X(E, G)).catch((k) => lt(k) ? lt(k, pe.NAVIGATION_GUARD_REDIRECT) ? k : Gt(k) : Ct(k, E, G)).then((k) => {
      if (k) {
        if (lt(k, pe.NAVIGATION_GUARD_REDIRECT))
          return b(oe({ replace: y }, v(k.to), {
            state: typeof k.to == "object" ? oe({}, u, k.to.state) : u,
            force: p
          }), F || E);
      } else k = De(E, G, !0, y, u);
      return he(E, G, k), k;
    });
  }
  function L(x, F) {
    const D = R(x, F);
    return D ? Promise.reject(D) : Promise.resolve();
  }
  function J(x) {
    const F = Mt.values().next().value;
    return F && typeof F.runWithContext == "function" ? F.runWithContext(x) : x();
  }
  function X(x, F) {
    let D;
    const [G, u, p] = Tu(x, F);
    D = Os(G.reverse(), "beforeRouteLeave", x, F);
    for (const w of G) w.leaveGuards.forEach((E) => {
      D.push(_t(E, x, F));
    });
    const y = L.bind(null, x, F);
    return D.push(y), $e(D).then(() => {
      D = [];
      for (const w of r.list()) D.push(_t(w, x, F));
      return D.push(y), $e(D);
    }).then(() => {
      D = Os(u, "beforeRouteUpdate", x, F);
      for (const w of u) w.updateGuards.forEach((E) => {
        D.push(_t(E, x, F));
      });
      return D.push(y), $e(D);
    }).then(() => {
      D = [];
      for (const w of p) if (w.beforeEnter) if (We(w.beforeEnter)) for (const E of w.beforeEnter) D.push(_t(E, x, F));
      else D.push(_t(w.beforeEnter, x, F));
      return D.push(y), $e(D);
    }).then(() => (x.matched.forEach((w) => w.enterCallbacks = {}), D = Os(p, "beforeRouteEnter", x, F, J), D.push(y), $e(D))).then(() => {
      D = [];
      for (const w of l.list()) D.push(_t(w, x, F));
      return D.push(y), $e(D);
    }).catch((w) => lt(w, pe.NAVIGATION_CANCELLED) ? w : Promise.reject(w));
  }
  function he(x, F, D) {
    o.list().forEach((G) => J(() => G(x, F, D)));
  }
  function De(x, F, D, G, u) {
    const p = R(x, F);
    if (p) return p;
    const y = F === yt, w = Yt ? history.state : {};
    D && (G || y ? i.replace(x.fullPath, oe({ scroll: y && w && w.scroll }, u)) : i.push(x.fullPath, u)), a.value = x, Rt(x, F, D, y), Gt();
  }
  let st;
  function gt() {
    st || (st = i.listen((x, F, D) => {
      if (!Tt.listening) return;
      const G = N(x), u = K(G, Tt.currentRoute.value);
      if (u) {
        b(oe(u, {
          replace: !0,
          force: !0
        }), G).catch(wn);
        return;
      }
      c = G;
      const p = a.value;
      Yt && wu(Xi(p.fullPath, D.delta), vu()), X(G, p).catch((y) => lt(y, pe.NAVIGATION_ABORTED | pe.NAVIGATION_CANCELLED) ? y : lt(y, pe.NAVIGATION_GUARD_REDIRECT) ? (b(oe(v(y.to), { force: !0 }), G).then((w) => {
        lt(w, pe.NAVIGATION_ABORTED | pe.NAVIGATION_DUPLICATED) && !D.delta && D.type === zs.pop && i.go(-1, !1);
      }).catch(wn), Promise.reject()) : (D.delta && i.go(-D.delta, !1), Ct(y, G, p))).then((y) => {
        y = y || De(G, p, !1), y && (D.delta && !lt(y, pe.NAVIGATION_CANCELLED) ? i.go(-D.delta, !1) : D.type === zs.pop && lt(y, pe.NAVIGATION_ABORTED | pe.NAVIGATION_DUPLICATED) && i.go(-1, !1)), he(G, p, y);
      }).catch(wn);
    }));
  }
  let ln = cn(), on = cn(), mt;
  function Ct(x, F, D) {
    Gt(x);
    const G = on.list();
    return G.length ? G.forEach((u) => u(x, F, D)) : console.error(x), Promise.reject(x);
  }
  function hs() {
    return mt && a.value !== yt ? Promise.resolve() : new Promise((x, F) => {
      ln.add([x, F]);
    });
  }
  function Gt(x) {
    return mt || (mt = !x, gt(), ln.list().forEach(([F, D]) => x ? D(x) : F()), ln.reset()), x;
  }
  function Rt(x, F, D, G) {
    const { scrollBehavior: u } = e;
    if (!Yt || !u) return Promise.resolve();
    const p = !D && Eu(Xi(x.fullPath, 0)) || (G || !D) && history.state && history.state.scroll || null;
    return ls().then(() => u(x, F, p)).then((y) => y && _u(y)).catch((y) => Ct(y, x, F));
  }
  const ke = (x) => i.go(x);
  let Wt;
  const Mt = /* @__PURE__ */ new Set(), Tt = {
    currentRoute: a,
    listening: !0,
    addRoute: g,
    removeRoute: A,
    clearRoutes: t.clearRoutes,
    hasRoute: T,
    getRoutes: _,
    resolve: N,
    options: e,
    push: S,
    replace: j,
    go: ke,
    back: () => ke(-1),
    forward: () => ke(1),
    beforeEach: r.add,
    beforeResolve: l.add,
    afterEach: o.add,
    onError: on.add,
    isReady: hs,
    install(x) {
      x.component("RouterLink", ds), x.component("RouterView", kl), x.config.globalProperties.$router = Tt, Object.defineProperty(x.config.globalProperties, "$route", {
        enumerable: !0,
        get: () => Se(a)
      }), Yt && !Wt && a.value === yt && (Wt = !0, S(i.location).catch((G) => {
      }));
      const F = {};
      for (const G in yt) Object.defineProperty(F, G, {
        get: () => a.value[G],
        enumerable: !0
      });
      x.provide(gi, Tt), x.provide(mi, /* @__PURE__ */ $r(F)), x.provide(qs, a);
      const D = x.unmount;
      Mt.add(x), x.unmount = function() {
        Mt.delete(x), Mt.size < 1 && (c = yt, st && st(), st = null, a.value = yt, Wt = !1, mt = !1), D();
      };
    }
  };
  function $e(x) {
    return x.reduce((F, D) => F.then(() => J(D)), Promise.resolve());
  }
  return Tt;
}
function Yu(e) {
  return Bt(mi);
}
const Qu = {
  class: "icon",
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}, Xu = ["d"], ie = /* @__PURE__ */ Ue({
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
    return (n, s) => (I(), V("svg", Qu, [
      d("path", {
        d: t[e.name] || t.info
      }, null, 8, Xu)
    ]));
  }
}), ec = {
  class: "app-navigation",
  "aria-label": "Hauptnavigation"
}, tc = /* @__PURE__ */ Ue({
  __name: "AppNavigation",
  setup(e) {
    const t = Yu(), n = [
      { to: "/", name: "dashboard", label: "Übersicht", icon: "home" },
      { to: "/settings", name: "settings", label: "Einstellungen", icon: "settings" }
    ];
    return (s, i) => (I(), V("nav", ec, [
      (I(), V(Y, null, we(n, (r) => W(Se(ds), {
        key: r.name,
        to: r.to,
        class: Ve({ active: Se(t).name === r.name })
      }, {
        default: xn(() => [
          W(ie, {
            name: r.icon
          }, null, 8, ["name"]),
          d("span", null, H(r.label), 1)
        ]),
        _: 2
      }, 1032, ["to", "class"])), 64))
    ]));
  }
});
function nc(e) {
  const t = /* @__PURE__ */ ae(!1);
  let n;
  const s = () => {
    t.value = n?.matches ?? !1;
  };
  return ai(() => {
    n = window.matchMedia?.(e), s(), n?.addEventListener("change", s);
  }), ui(() => n?.removeEventListener("change", s)), t;
}
const sc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%2310151d'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", ic = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%23eef4fc'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", rc = ["data-theme"], lc = { class: "app-header" }, oc = { class: "header-inner" }, ac = ["src"], uc = { class: "header-actions" }, cc = ["disabled", "aria-label"], fc = ["aria-label"], dc = { class: "panel-viewport" }, hc = { class: "page-footer" }, pc = /* @__PURE__ */ Ue({
  __name: "App",
  props: {
    state: {},
    saveSettings: {},
    importHistory: {}
  },
  emits: ["refresh"],
  setup(e) {
    const t = e, n = nc("(max-width: 640px)"), s = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null), r = ge(() => i.value ?? !!t.state.darkMode);
    return (l, o) => (I(), V("div", {
      class: "app-shell",
      "data-theme": r.value ? "dark" : "light"
    }, [
      d("header", lc, [
        d("div", oc, [
          W(Se(ds), {
            class: "brand",
            to: "/",
            "aria-label": "Zirkulation – zur Übersicht"
          }, {
            default: xn(() => [
              d("img", {
                class: "brand-logo",
                src: r.value ? Se(ic) : Se(sc),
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
          (I(), At(Mo, {
            to: s.value || "body",
            disabled: !Se(n) || !s.value
          }, [
            W(tc)
          ], 8, ["to", "disabled"])),
          d("div", uc, [
            d("button", {
              class: "icon-button refresh-button",
              disabled: e.state.loading,
              "aria-label": e.state.loading ? "Wird geladen …" : "Aktualisieren",
              title: "Aktualisieren",
              onClick: o[0] || (o[0] = (a) => l.$emit("refresh"))
            }, [
              W(ie, { name: "refresh" })
            ], 8, cc),
            d("button", {
              class: "icon-button theme-button",
              "aria-label": r.value ? "Helle Ansicht aktivieren" : "Dunkle Ansicht aktivieren",
              onClick: o[1] || (o[1] = (a) => i.value = !r.value)
            }, [
              W(ie, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, fc)
          ])
        ])
      ]),
      d("div", dc, [
        W(Se(kl), null, {
          default: xn(({ Component: a }) => [
            (I(), At(Oo, null, [
              (I(), At($o(a), {
                state: e.state,
                "save-settings": e.saveSettings,
                "import-history": e.importHistory,
                onRefresh: o[2] || (o[2] = (c) => l.$emit("refresh"))
              }, null, 40, ["state", "save-settings", "import-history"]))
            ], 1024))
          ]),
          _: 1
        }),
        d("footer", hc, [
          d("span", null, [
            o[4] || (o[4] = d("i", { class: "status-dot" }, null, -1)),
            e.state.error ? (I(), V(Y, { key: 0 }, [
              q("Verbindung unterbrochen")
            ], 64)) : e.state.updatedAt ? (I(), V(Y, { key: 1 }, [
              q("Aktualisiert " + H(new Date(e.state.updatedAt).toLocaleTimeString("de-DE")) + " · alle 15 Sekunden", 1)
            ], 64)) : (I(), V(Y, { key: 2 }, [
              q("Verbindung mit Home Assistant")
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
  const e = /* @__PURE__ */ is(fr());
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
      const T = await A.callWS({ type: "warmwasser_zirkulation/status" });
      if (!n || _ !== l) throw new Error("unavailable");
      e.receive(T);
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
    importHistory: (g) => h({ type: "warmwasser_zirkulation/import_history", entry_id: g })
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
}, Rc = { scope: "row" }, Mc = ["data-row", "data-slot", "tabindex", "onFocus", "onKeydown", "title", "aria-label", "onClick"], Tc = { class: "legend" }, kc = {
  class: "cell-detail",
  "aria-live": "polite"
}, Pc = { class: "heatmap-help" }, Oc = { class: "subtle" }, Nc = {
  key: 2,
  class: "calendar-hint"
}, Ic = /* @__PURE__ */ Ue({
  __name: "UsageHeatmap",
  props: {
    data: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ae(!0), s = /* @__PURE__ */ ae(!0), i = /* @__PURE__ */ ae(!0), r = /* @__PURE__ */ ae({ row: 0, slot: 0 }), l = /* @__PURE__ */ ae(null), o = ge(() => {
      if (!l.value) return "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
      const A = t.data.rows.find((_) => _.key === l.value.row);
      return A ? h(A.key, l.value.slot, A.cells[l.value.slot]) : "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
    }), a = { mon: "Montag", tue: "Dienstag", wed: "Mittwoch", thu: "Donnerstag", fri: "Freitag", sat: "Samstag", sun_holiday: "Sonn-/Feiertage" }, c = (A) => `${String(Math.floor(A / 2)).padStart(2, "0")}:${A % 2 ? "30" : "00"}`, f = new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: 0 });
    function h(A, _, T) {
      const N = `${a[A]} · ${c(_)}–${c(_ + 1)}`, v = T.ratio === null ? `${N}: Keine ausreichend beobachteten Tage. ${T.partial_days} Tage mit Teilmessungen.` : `${N}: ${T.event_days} von ${T.observed_days} beobachteten Tagen mit Zapfvorgang (${f.format(T.ratio)}).${T.sufficient ? "" : " Vorläufig: noch zu wenige Beobachtungstage."}`, R = (T.allowed_windows ?? []).map((K) => `Freigabe ${K.start}–${K.end}`).join("; "), S = (T.planned_runs ?? []).map((K) => `Geplantes Vorwärmen ${K.date} ${K.start}–${K.end}`).join("; "), j = (T.actual_runs ?? []).map(m).join("; ");
      return [v, R, S, j].filter(Boolean).join(" ");
    }
    function m(A) {
      const _ = A.today ? "heute" : (/* @__PURE__ */ new Date(`${A.date}T12:00:00`)).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" });
      return A.running ? `Zirkulation ${_} seit ${A.start} · läuft` : `Zirkulation ${_} ${A.start}–${A.end}`;
    }
    function g(A, _, T) {
      let N = _, v = T;
      if (A.key === "ArrowRight") v = Math.min(47, T + 1);
      else if (A.key === "ArrowLeft") v = Math.max(0, T - 1);
      else if (A.key === "ArrowDown") N = Math.min(t.data.rows.length - 1, _ + 1);
      else if (A.key === "ArrowUp") N = Math.max(0, _ - 1);
      else if (A.key === "Home")
        v = 0, A.ctrlKey && (N = 0);
      else if (A.key === "End")
        v = 47, A.ctrlKey && (N = t.data.rows.length - 1);
      else return;
      A.preventDefault(), r.value = { row: N, slot: v };
      const R = A.currentTarget.closest("table");
      ls(() => R?.querySelector(`button[data-row="${N}"][data-slot="${v}"]`)?.focus());
    }
    return (A, _) => (I(), V("section", bc, [
      d("div", vc, [
        _[3] || (_[3] = d("h3", null, "Dein Warmwasser-Rhythmus", -1)),
        d("span", null, "Letzte " + H(e.data.retention_days) + " Tage", 1)
      ]),
      _[18] || (_[18] = d("p", { class: "subtle" }, "Die Farbsättigung zeigt stufenlos den Anteil beobachteter Tage mit erkanntem Zapfvorgang je halber Stunde.", -1)),
      e.data.planning ? (I(), V("p", _c, [
        q(H(e.data.planning.mode === "monitoring" ? "Planungsvorschau im Monitoring · automatische Schaltbefehle sind ausgeschaltet." : "Planung der nächsten " + e.data.planning.horizon_days + " Tage · Ausführung bei gültigen Live-Werten und freigegebener Steuerung."), 1),
        e.data.planning.vacation_active ? (I(), V(Y, { key: 0 }, [
          q(" Das Urlaubsprofil bestimmt die dargestellten Freigaben.")
        ], 64)) : ue("", !0)
      ])) : ue("", !0),
      e.data.observed_dates ? ue("", !0) : (I(), V("p", wc, "Noch keine ausreichenden Beobachtungen vorhanden. Vorhandene HA-Historie wird zum Lernstart eingelesen. Vorhandene Lücken werden nicht als „kein Verbrauch“ gewertet.")),
      d("div", Ec, [
        _[7] || (_[7] = d("span", { class: "view-label" }, "ENTNAHMEN PRO HALBER STUNDE", -1)),
        d("div", Sc, [
          d("label", null, [
            Ae(d("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (T) => n.value = T),
              type: "checkbox"
            }, null, 512), [
              [Ms, n.value]
            ]),
            _[4] || (_[4] = q("Freigaben", -1))
          ]),
          d("label", null, [
            Ae(d("input", {
              "onUpdate:modelValue": _[1] || (_[1] = (T) => s.value = T),
              type: "checkbox"
            }, null, 512), [
              [Ms, s.value]
            ]),
            _[5] || (_[5] = q("Vorwärmen", -1))
          ]),
          d("label", null, [
            Ae(d("input", {
              "onUpdate:modelValue": _[2] || (_[2] = (T) => i.value = T),
              type: "checkbox"
            }, null, 512), [
              [Ms, i.value]
            ]),
            _[6] || (_[6] = q("Zirkulationen", -1))
          ])
        ])
      ]),
      d("div", Ac, [
        d("table", null, [
          _[9] || (_[9] = d("caption", { class: "visually-hidden" }, "Zapfvorgänge nach Wochentag und halber Stunde", -1)),
          d("thead", null, [
            d("tr", null, [
              _[8] || (_[8] = d("th", { scope: "col" }, "Tag", -1)),
              (I(), V(Y, null, we(48, (T) => d("th", {
                key: T,
                scope: "col"
              }, [
                (T - 1) % 6 === 0 ? (I(), V("span", xc, H(c(T - 1)), 1)) : (I(), V("span", Cc, H(c(T - 1)), 1))
              ])), 64))
            ])
          ]),
          d("tbody", null, [
            (I(!0), V(Y, null, we(e.data.rows, (T, N) => (I(), V("tr", {
              key: T.key
            }, [
              d("th", Rc, H(a[T.key]), 1),
              (I(!0), V(Y, null, we(T.cells, (v, R) => (I(), V("td", { key: R }, [
                d("button", {
                  type: "button",
                  class: Ve(["heat-cell", { "no-data": v.ratio === null, provisional: v.ratio !== null && !v.sufficient }]),
                  "data-row": N,
                  "data-slot": R,
                  tabindex: r.value.row === N && r.value.slot === R ? 0 : -1,
                  onFocus: (S) => r.value = { row: N, slot: R },
                  onKeydown: (S) => g(S, N, R),
                  style: Dt(v.ratio === null ? void 0 : { "--usage": v.ratio }),
                  title: h(T.key, R, v),
                  "aria-label": h(T.key, R, v),
                  onClick: (S) => l.value = { row: T.key, slot: R }
                }, [
                  (I(!0), V(Y, null, we(n.value ? v.allowed_windows ?? [] : [], (S, j) => (I(), V("span", {
                    key: `allowed-${j}`,
                    class: "allowed-window",
                    "aria-hidden": "true",
                    style: Dt({ left: S.offset + "%", width: S.width + "%" })
                  }, null, 4))), 128)),
                  (I(!0), V(Y, null, we(s.value ? v.planned_runs ?? [] : [], (S, j) => (I(), V("span", {
                    key: `planned-${j}`,
                    class: "planned-run",
                    "aria-hidden": "true",
                    style: Dt({ left: S.offset + "%", width: S.width + "%" })
                  }, null, 4))), 128)),
                  (I(!0), V(Y, null, we(i.value ? v.actual_runs ?? [] : [], (S, j) => (I(), V("span", {
                    key: `actual-${j}`,
                    class: Ve(["actual-run", { today: S.today, past: !S.today, running: S.running }]),
                    "aria-hidden": "true",
                    style: Dt({ left: `clamp(4px, ${S.offset}%, calc(100% - 4px))` })
                  }, null, 6))), 128))
                ], 46, Mc)
              ]))), 128))
            ]))), 128))
          ])
        ])
      ]),
      d("div", Tc, [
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
          q("Keine Messbasis")
        ], -1)),
        _[14] || (_[14] = d("span", null, [
          d("i", {
            class: "legend-provisional provisional",
            "aria-hidden": "true"
          }),
          q("Vorläufig")
        ], -1)),
        e.data.planning ? (I(), V(Y, { key: 0 }, [
          _[10] || (_[10] = d("span", null, [
            d("i", {
              class: "legend-allowed",
              "aria-hidden": "true"
            }),
            q("Freigabezeit")
          ], -1)),
          _[11] || (_[11] = d("span", null, [
            d("i", {
              class: "legend-planned",
              "aria-hidden": "true"
            }),
            q("Geplantes Vorwärmen")
          ], -1))
        ], 64)) : ue("", !0),
        _[15] || (_[15] = d("span", null, [
          d("i", {
            class: "legend-run today",
            "aria-hidden": "true"
          }),
          q("Zirkulation heute")
        ], -1)),
        _[16] || (_[16] = d("span", null, [
          d("i", {
            class: "legend-run past",
            "aria-hidden": "true"
          }),
          q("Zirkulation letzte 6 Tage")
        ], -1))
      ]),
      d("p", kc, H(o.value), 1),
      d("details", Pc, [
        _[17] || (_[17] = d("summary", null, "Wie wird die Heatmap berechnet?", -1)),
        d("p", Oc, "Ein Tag zählt pro Zelle ab " + H(e.data.minimum_coverage_minutes) + " Minuten gültiger Messungen bei ausgeschalteter Pumpe. Ab " + H(e.data.minimum_observed_days) + " Tagen gilt die Messbasis als ausreichend. Sonntage und konfigurierte Feiertage werden gemeinsam gezählt; jeder Kalendertag zählt einmal.", 1)
      ]),
      e.data.calendar_enabled ? ue("", !0) : (I(), V("p", Nc, "Feiertage sind noch nicht konfiguriert. Land und Bundesland/Region unter „Konfigurieren → Feiertagskalender“ auswählen."))
    ]));
  }
}), Dc = {
  class: "history-status",
  "aria-label": "Historie und Lernplanung"
}, $c = { role: "status" }, Lc = {
  key: 0,
  class: "calendar-hint"
}, Vc = ["disabled"], Fc = {
  key: 1,
  role: "status"
}, Hc = {
  key: 2,
  role: "alert",
  class: "error"
}, Bc = /* @__PURE__ */ Ue({
  __name: "HistoryStatus",
  props: {
    entry: {},
    importHistory: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(""), r = { idle: "Die Lernbasis wird aus Live-Messungen aufgebaut.", loading: "HA-Historie wird eingelesen", complete: "HA-Historie eingelesen", unavailable: "HA-Recorder ist nicht verfügbar. Die Integration lernt aus Live-Messungen.", error: "HA-Historie konnte nicht vollständig eingelesen werden. Live-Messungen werden weiter ausgewertet." }, l = ge(() => r[t.entry.history_import?.state ?? "idle"]), o = ge(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE") : null);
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
    return (c, f) => (I(), V("section", Dc, [
      f[0] || (f[0] = d("h3", null, "Historie und Lernplanung", -1)),
      d("p", $c, [
        q(H(l.value), 1),
        e.entry.history_import && ["loading", "complete"].includes(e.entry.history_import.state) ? (I(), V(Y, { key: 0 }, [
          q(" · " + H(e.entry.history_import.days) + "/28 Tage geprüft · " + H(e.entry.history_import.events) + " zusätzliche Lernereignisse", 1)
        ], 64)) : ue("", !0)
      ]),
      e.entry.history_import?.assumed_pump_off ? (I(), V("p", Lc, "Bei fehlenden historischen Pumpenaufzeichnungen wurde „Pumpe aus“ angenommen. Die daraus gelernten Muster bitte anhand der Heatmap prüfen.")) : ue("", !0),
      d("p", null, [
        d("strong", null, H(o.value ? "Nächster Muster-Vorschlag: " + o.value : "Noch kein freigegebener Musterstart mit ausreichender Messbasis."), 1)
      ]),
      f[1] || (f[1] = d("p", { class: "hint" }, "Zum Vorwärmen braucht ein Zeitabschnitt mindestens drei ausreichend beobachtete Tage und Entnahmen an mindestens 60 % dieser Tage. Es gelten Freigabezeiten, Laufzeit und Tageslimit sowie mindestens 20 Minuten Abstand zwischen Starts. Schaltbefehle sind nur bei „Steuerung aktiv“ freigegeben.", -1)),
      d("button", {
        type: "button",
        disabled: n.value || e.entry.history_import?.state === "loading",
        onClick: a
      }, H(n.value || e.entry.history_import?.state === "loading" ? "Historienimport läuft …" : "HA-Historie erneut einlesen"), 9, Vc),
      i.value ? (I(), V("p", Fc, H(i.value), 1)) : ue("", !0),
      s.value ? (I(), V("p", Hc, H(s.value), 1)) : ue("", !0)
    ]));
  }
}), Uc = { class: "dialog-head" }, jc = /* @__PURE__ */ Ue({
  __name: "HistoryDialog",
  props: {
    entry: {},
    importHistory: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = t, s = /* @__PURE__ */ ae(), i = document.activeElement;
    return ai(() => s.value?.showModal()), ui(() => {
      s.value?.close(), i?.focus();
    }), (r, l) => (I(), V("dialog", {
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
          W(ie, { name: "close" })
        ])
      ]),
      W(Bc, {
        entry: e.entry,
        "import-history": e.importHistory
      }, null, 8, ["entry", "import-history"])
    ], 544));
  }
}), Kc = { class: "system-card" }, Gc = { class: "system-label" }, Wc = { class: "status-illustration" }, zc = { class: "status-copy" }, Zc = { class: "status-label" }, qc = { class: "status-action" }, Jc = { class: "next-time" }, Yc = {
  key: 0,
  class: "info-note vacation-status"
}, Qc = { class: "metrics" }, Xc = { class: "metric surface" }, ef = { class: "metric-label" }, tf = { key: 0 }, nf = { class: "metric-foot" }, sf = { class: "metric surface" }, rf = { class: "metric-label" }, lf = { key: 0 }, of = { class: "metric-foot" }, af = { class: "metric surface start-quota" }, uf = { class: "metric-label" }, cf = { class: "metric-foot" }, ff = { class: "metric surface" }, df = { class: "metric-label" }, hf = { class: "bottom-grid" }, pf = { class: "surface plan-card" }, gf = { class: "card-head" }, mf = { class: "subtle" }, yf = {
  key: 0,
  class: "timeline"
}, bf = {
  key: 1,
  class: "empty-plan"
}, vf = { class: "surface learn-card" }, _f = { class: "card-head" }, wf = { class: "learn-row" }, Ef = { class: "small-tag" }, Sf = { class: "calendar-summary" }, Af = /* @__PURE__ */ Ue({
  __name: "WarmwasserDashboard",
  props: {
    entry: {},
    importHistory: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ae(!1), s = { learned_schedule: "Vorausschauendes Vorwärmen", cooldown: "Wartezeit zwischen Starts", outside_schedule: "Außerhalb der Freigabezeiten", waiting_for_demand: "Steuerung aktiv · wartet auf Bedarf", calendar_unavailable: "Feiertagskalender nicht verfügbar", control_failed: "Steuerung gestört", monitoring: "Monitoring", started: "Pumpe gestartet", demand_event: "Pumpe gestartet", pump_entity_missing: "Pumpenschalter fehlt", pump_unreachable: "Pumpenfehler · Steuerung pausiert", fresh_flow_value_missing: "Frische Temperaturwerte fehlen", pump_state_unknown: "Pumpenzustand unbekannt", daily_limit_reached: "Startlimit erreicht", no_draw_event: "Kein Zapfvorgang", pump_already_running: "Pumpe läuft" }, i = ge(() => s[t.entry.reason] || "Status unbekannt"), r = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }), l = (m) => m?.value == null || m.stale ? "—" : r.format(m.value), o = ge(() => ({ on: "Läuft", off: "Aus", unknown: "Unbekannt" })[t.entry.pump.state] || "Unbekannt"), a = ge(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : "Noch kein Vorschlag"), c = ge(() => t.entry.pump_until ? new Date(t.entry.pump_until).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : null), f = ge(() => t.entry.heatmap?.planning?.starts?.slice(0, 3) ?? []), h = (m) => new Date(m).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" });
    return (m, g) => (I(), V("article", Kc, [
      d("p", Gc, H(e.entry.title), 1),
      d("section", {
        class: Ve(["surface status-banner", { warning: e.entry.status_level === "warning", "error-state": e.entry.status_level === "error", monitor: !e.entry.enabled }])
      }, [
        d("div", Wc, [
          W(ie, {
            name: e.entry.status_level !== "normal" ? "warning" : e.entry.enabled ? "pump" : "eye"
          }, null, 8, ["name"])
        ]),
        d("div", zc, [
          d("span", Zc, [
            g[2] || (g[2] = d("i", { class: "status-dot" }, null, -1)),
            q(H(i.value), 1)
          ]),
          d("h3", null, "Zirkulationspumpe · " + H(o.value), 1),
          d("p", null, H(e.entry.enabled ? "Steuerfreigabe ist gesetzt." : "Monitoring: Die Messwertbeobachtung schaltet die Pumpe nicht.") + " Bedarfsautomatik: " + H(e.entry.demand_automation ? "freigegeben" : "ausgeschaltet") + ".", 1)
        ]),
        d("div", qc, [
          d("small", null, H(c.value ? "Bestätigte Endzeit des laufenden Laufs" : e.entry.enabled ? "Nächster Muster-Vorschlag" : "Planungsvorschau · keine Ausführung"), 1),
          d("span", Jc, H(c.value ?? a.value), 1)
        ])
      ], 2),
      e.entry.settings.vacation_active ? (I(), V("p", Yc, [
        W(ie, { name: "sun" }),
        g[3] || (g[3] = q("Urlaubsprofil aktiv · ersetzt den Wochen- und Feiertagsplan.", -1))
      ])) : ue("", !0),
      d("div", Qc, [
        d("section", Xc, [
          d("div", ef, [
            g[4] || (g[4] = q("Vorlauf", -1)),
            W(ie, { name: "thermo" })
          ]),
          d("strong", null, [
            q(H(l(e.entry.flow)), 1),
            e.entry.flow?.value != null && !e.entry.flow.stale ? (I(), V("small", tf, H(e.entry.flow.unit), 1)) : ue("", !0)
          ]),
          d("span", nf, H(e.entry.flow?.stale ? "Messwert veraltet" : e.entry.flow?.name || "Nicht konfiguriert"), 1)
        ]),
        d("section", sf, [
          d("div", rf, [
            g[5] || (g[5] = q("Warmwasserpuffer", -1)),
            W(ie, { name: "drop" })
          ]),
          d("strong", null, [
            q(H(l(e.entry.buffer)), 1),
            e.entry.buffer?.value != null && !e.entry.buffer.stale ? (I(), V("small", lf, H(e.entry.buffer.unit), 1)) : ue("", !0)
          ]),
          d("span", of, H(e.entry.buffer?.stale ? "Messwert veraltet" : e.entry.buffer?.name || "Nicht konfiguriert"), 1)
        ]),
        d("section", af, [
          d("div", uf, [
            g[6] || (g[6] = q("Starts heute", -1)),
            W(ie, { name: "pump" })
          ]),
          d("strong", null, [
            q(H(e.entry.daily_starts), 1),
            d("small", null, "von " + H(e.entry.max_starts) + " genutzt", 1)
          ]),
          d("span", cf, H(e.entry.remaining_starts > 0 ? `Noch ${e.entry.remaining_starts} ${e.entry.remaining_starts === 1 ? "Start" : "Starts"} verfügbar` : "Tageslimit erreicht · ab Mitternacht wieder frei"), 1)
        ]),
        d("section", ff, [
          d("div", df, [
            g[7] || (g[7] = q("Laufzeit pro Start", -1)),
            W(ie, { name: "clock" })
          ]),
          d("strong", null, [
            q(H(Se(r).format(e.entry.runtime_seconds / 60)), 1),
            g[8] || (g[8] = d("small", null, "min", -1))
          ]),
          g[9] || (g[9] = d("span", { class: "metric-foot" }, "Innerhalb deiner Freigaben", -1))
        ])
      ]),
      e.entry.heatmap ? (I(), At(Ic, {
        key: 1,
        data: e.entry.heatmap
      }, null, 8, ["data"])) : ue("", !0),
      d("div", hf, [
        d("section", pf, [
          d("div", gf, [
            d("h3", null, H(e.entry.enabled ? "Als Nächstes geplant" : "Deine Planungsvorschau"), 1),
            W(Se(ds), {
              class: "text-button",
              to: "/settings"
            }, {
              default: xn(() => [
                g[10] || (g[10] = q("Zeitplan bearbeiten ", -1)),
                W(ie, { name: "arrow" })
              ]),
              _: 1
            })
          ]),
          d("p", mf, H(e.entry.enabled ? "Ausführung bei gültigen Live-Werten und freigegebener Steuerung." : "Auch im Monitoring sichtbar · ohne automatische Starts."), 1),
          f.value.length ? (I(), V("div", yf, [
            (I(!0), V(Y, null, we(f.value, (A, _) => (I(), V("div", {
              key: A.at,
              class: Ve(["timeline-item", { next: _ === 0 }])
            }, [
              g[11] || (g[11] = d("i", { class: "timeline-point" }, null, -1)),
              d("strong", null, H(h(A.at)), 1),
              g[12] || (g[12] = d("span", null, "Vorwärmen", -1))
            ], 2))), 128))
          ])) : (I(), V("p", bf, "Noch kein freigegebener Musterstart mit ausreichender Messbasis."))
        ]),
        d("section", vf, [
          d("div", _f, [
            g[14] || (g[14] = d("h3", null, "Ein System, das dazulernt.", -1)),
            d("button", {
              class: "text-button",
              onClick: g[0] || (g[0] = (A) => n.value = !0)
            }, [
              g[13] || (g[13] = q("Lernbasis ansehen ", -1)),
              W(ie, { name: "arrow" })
            ])
          ]),
          d("div", wf, [
            d("strong", null, [
              q(H(e.entry.heatmap?.observed_dates ?? 0) + " ", 1),
              g[15] || (g[15] = d("small", null, "Tage beobachtet", -1))
            ]),
            d("span", Ef, H(e.entry.learning_ready ? "Lernbasis ausreichend" : "Messdaten werden gesammelt"), 1)
          ]),
          d("p", null, H(e.entry.sample_size) + " erkannte Ereignisse · Erkennungsschwelle " + H(Se(r).format(e.entry.threshold)) + " °C/min", 1),
          d("p", Sf, "Feiertagskalender: " + H(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
        ])
      ]),
      n.value ? (I(), At(jc, {
        key: 2,
        entry: e.entry,
        "import-history": e.importHistory,
        onClose: g[1] || (g[1] = (A) => n.value = !1)
      }, null, 8, ["entry", "import-history"])) : ue("", !0)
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
}, Mf = {
  key: 0,
  class: "surface empty"
}, Tf = /* @__PURE__ */ Ue({
  __name: "DashboardView",
  props: {
    state: {},
    importHistory: {}
  },
  emits: ["refresh"],
  setup(e) {
    return (t, n) => (I(), V("main", xf, [
      n[1] || (n[1] = d("h1", { class: "visually-hidden" }, "Übersicht", -1)),
      n[2] || (n[2] = d("section", { class: "intro" }, [
        d("div", null, [
          d("span", { class: "eyebrow" }, "WARMWASSER ZU HAUSE"),
          d("h2", null, "Dein Warmwasser im Blick."),
          d("p", { class: "subtext" }, "Dein Alltag als Taktgeber. Dein System lernt mit.")
        ])
      ], -1)),
      e.state.error ? (I(), V("div", Cf, [
        q(H(e.state.error) + " ", 1),
        d("button", {
          class: "secondary-button",
          onClick: n[0] || (n[0] = (s) => t.$emit("refresh"))
        }, "Erneut versuchen")
      ])) : e.state.loading && !e.state.entries.length ? (I(), V("p", Rf, "Die Betriebsdaten werden aus Home Assistant geladen …")) : (I(), V(Y, { key: 2 }, [
        e.state.entries.length ? ue("", !0) : (I(), V("p", Mf, "Keine geladene Warmwasser-Zirkulation gefunden. Die Integration unter „Geräte & Dienste“ einrichten.")),
        (I(!0), V(Y, null, we(e.state.entries, (s) => (I(), At(Af, {
          key: s.entry_id,
          entry: s,
          "import-history": e.importHistory
        }, null, 8, ["entry", "import-history"]))), 128))
      ], 64))
    ]));
  }
}), kf = {
  class: "control-settings settings-layout",
  "aria-label": "Zirkulation konfigurieren"
}, Pf = {
  class: "settings-nav",
  "aria-label": "Einstellungsbereiche"
}, Of = ["aria-current", "onClick"], Nf = ["disabled"], If = { class: "section-heading" }, Df = { class: "schedule-actions" }, $f = ["data-day"], Lf = ["aria-expanded", "onClick"], Vf = { class: "day-name" }, Ff = { class: "day-chips" }, Hf = {
  key: 0,
  class: "time-chip blocked-day"
}, Bf = {
  key: 0,
  class: "day-editor"
}, Uf = { class: "time-windows" }, jf = ["onUpdate:modelValue", "aria-label"], Kf = ["onUpdate:modelValue", "aria-label"], Gf = ["aria-label", "onClick"], Wf = ["disabled", "aria-label", "onClick"], zf = ["disabled"], Zf = { class: "section-heading" }, qf = { class: "mode-grid" }, Jf = ["aria-pressed", "onClick"], Yf = ["disabled"], Qf = { class: "section-heading" }, Xf = { class: "setting-row" }, ed = ["aria-checked"], td = {
  class: "vacation-fields",
  "data-day": "vacation"
}, nd = { class: "time-windows" }, sd = ["onUpdate:modelValue", "aria-label"], id = ["onUpdate:modelValue", "aria-label"], rd = ["aria-label", "onClick"], ld = ["disabled"], od = {
  key: 0,
  class: "subtle"
}, ad = ["disabled"], ud = { class: "section-heading" }, cd = { class: "field-grid" }, fd = { class: "field" }, dd = ["max"], hd = { class: "field" }, pd = ["max"], gd = { class: "surface settings-card" }, md = { class: "section-heading" }, yd = { class: "device-list" }, bd = {
  class: "secondary-button native-config-link",
  href: "/config/integrations/integration/warmwasser_zirkulation",
  title: "Das Zahnrad am gewünschten Eintrag öffnet die native Konfiguration"
}, vd = { class: "settings-info" }, _d = { class: "surface settings-card" }, wd = { class: "section-heading" }, Ed = { class: "device-list" }, Sd = {
  key: 0,
  class: "error"
}, Ad = {
  key: 1,
  class: "error",
  role: "alert"
}, xd = {
  key: 2,
  class: "error",
  role: "alert"
}, Cd = {
  key: 3,
  class: "success-message",
  role: "status"
}, Rd = { class: "save-bar" }, Md = { class: "button-group" }, Td = ["disabled"], kd = ["disabled"], Pd = /* @__PURE__ */ Ue({
  __name: "ControlSettings",
  props: {
    entry: {},
    saveSettings: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const t = e, n = (K) => JSON.parse(JSON.stringify(K)), s = /* @__PURE__ */ ae(n(t.entry.settings)), i = /* @__PURE__ */ ae(String(t.entry.runtime_seconds / 60)), r = /* @__PURE__ */ ae(t.entry.max_starts), l = /* @__PURE__ */ ae(t.entry.settings_revision), o = /* @__PURE__ */ ae(!1), a = /* @__PURE__ */ ae(!1), c = /* @__PURE__ */ ae(""), f = /* @__PURE__ */ ae(""), h = /* @__PURE__ */ ae("schedule"), m = /* @__PURE__ */ ae("mon"), g = ge(() => l.value !== t.entry.settings_revision), A = ge(() => (t.entry.runtime_max_seconds ?? 86400) / 60), _ = [["mon", "Montag"], ["tue", "Dienstag"], ["wed", "Mittwoch"], ["thu", "Donnerstag"], ["fri", "Freitag"], ["sat", "Samstag"], ["sun_holiday", "Sonn-/Feiertage"]];
    os(() => t.entry.settings_revision, () => {
      !o.value && !a.value && T();
    });
    function T() {
      s.value = n(t.entry.settings), l.value = t.entry.settings_revision, i.value = String(t.entry.runtime_seconds / 60), r.value = t.entry.max_starts, o.value = !1, c.value = "", f.value = "";
    }
    function N() {
      o.value = !0, c.value = "", f.value = "";
    }
    function v(K) {
      K.length < 12 && (K.push({ start: "06:00", end: "08:00" }), N());
    }
    function R(K, b) {
      K.splice(b, 1), N();
    }
    function S() {
      for (const K of ["tue", "wed", "thu", "fri"]) s.value.schedule[K] = s.value.schedule.mon.map((b) => ({ ...b }));
      N();
    }
    async function j() {
      if (a.value || g.value || t.disabled) return;
      const K = Number(i.value), b = Number(r.value);
      if (!Number.isFinite(K) || K < 1 / 60 || K > A.value || !Number.isInteger(b) || b < 1 || b > (t.entry.max_daily_starts ?? 100)) {
        h.value = "operation", f.value = "Laufzeit und Tageslimit prüfen. Die Laufzeit muss mindestens eine Sekunde betragen und innerhalb der angegebenen Grenzen liegen.";
        return;
      }
      a.value = !0, f.value = "", c.value = "";
      try {
        if (!t.saveSettings) throw new Error("unavailable");
        await t.saveSettings(t.entry.entry_id, { ...n(s.value), runtime_seconds: Math.round(K * 60), max_starts: b }, l.value), o.value = !1, T(), c.value = "Konfiguration gespeichert.";
      } catch (L) {
        const J = L?.code;
        f.value = J === "invalid_settings" ? "Zeitfenster prüfen: gültige Uhrzeiten, von vor bis und keine Überschneidungen. Auch Laufzeit und Tageslimit müssen innerhalb ihrer Grenzen liegen." : J === "settings_conflict" ? "Die Konfiguration wurde inzwischen geändert. Gespeicherten Stand neu laden." : "Speichern oder Bestätigung fehlgeschlagen. Verbindung und Administratorrechte prüfen. Die Eingaben bleiben erhalten.";
      } finally {
        a.value = !1;
      }
    }
    return (K, b) => (I(), V("section", kf, [
      d("aside", Pf, [
        (I(), V(Y, null, we([{ key: "schedule", label: "Freigabezeiten", icon: "calendar" }, { key: "operation", label: "Betrieb & Urlaub", icon: "sliders" }, { key: "devices", label: "Sensoren & Region", icon: "link" }], (L) => d("button", {
          key: L.key,
          type: "button",
          class: Ve({ active: h.value === L.key }),
          "aria-current": h.value === L.key ? "page" : void 0,
          onClick: (J) => h.value = L.key
        }, [
          W(ie, {
            name: L.icon
          }, null, 8, ["name"]),
          q(H(L.label), 1)
        ], 10, Of)), 64)),
        b[4] || (b[4] = d("p", { class: "nav-description" }, "Freigaben erlauben gezielte Starts. Die Pumpe läuft innerhalb dieser Zeiten nicht dauerhaft.", -1))
      ]),
      d("form", {
        class: "settings-content",
        novalidate: "",
        onSubmit: bl(j, ["prevent"]),
        onInput: N,
        onChange: N
      }, [
        Ae(d("fieldset", {
          class: "settings-card surface",
          disabled: a.value || e.disabled
        }, [
          b[12] || (b[12] = d("legend", { class: "visually-hidden" }, "Wochenplan", -1)),
          d("div", If, [
            W(ie, { name: "calendar" }),
            b[5] || (b[5] = d("h3", null, "Deine Freigabezeiten", -1))
          ]),
          b[13] || (b[13] = d("p", { class: "settings-description" }, "Lege fest, wann automatisch zirkuliert werden darf. Mehrere Zeiträume pro Tag sind möglich – etwa morgens und abends. Es gilt die Home-Assistant-Zeitzone.", -1)),
          d("div", Df, [
            b[7] || (b[7] = d("span", null, "WOCHENPLAN", -1)),
            d("button", {
              type: "button",
              class: "text-button",
              onClick: S
            }, [
              b[6] || (b[6] = q("Montag auf Di–Fr übertragen ", -1)),
              W(ie, { name: "arrow" })
            ])
          ]),
          (I(), V(Y, null, we(_, ([L, J]) => d("section", {
            key: L,
            class: Ve(["schedule-day day", { open: m.value === L }]),
            "data-day": L
          }, [
            d("button", {
              class: "day-head",
              type: "button",
              "aria-expanded": m.value === L,
              onClick: (X) => m.value = m.value === L ? "" : L
            }, [
              d("span", Vf, H(J), 1),
              d("span", Ff, [
                (I(!0), V(Y, null, we(s.value.schedule[L], (X, he) => (I(), V("span", {
                  key: he,
                  class: "time-chip"
                }, H(X.start) + " – " + H(X.end), 1))), 128)),
                s.value.schedule[L].length ? ue("", !0) : (I(), V("span", Hf, "Keine Freigabe"))
              ]),
              W(ie, { name: "chevron" })
            ], 8, Lf),
            m.value === L ? (I(), V("div", Bf, [
              d("ul", Uf, [
                (I(!0), V(Y, null, we(s.value.schedule[L], (X, he) => (I(), V("li", {
                  key: he,
                  class: "time-line"
                }, [
                  d("label", null, [
                    b[8] || (b[8] = q("Von ", -1)),
                    Ae(d("input", {
                      "onUpdate:modelValue": (De) => X.start = De,
                      type: "time",
                      required: "",
                      "aria-label": `${J} Abschnitt ${he + 1} von`
                    }, null, 8, jf), [
                      [Zt, X.start]
                    ])
                  ]),
                  b[10] || (b[10] = d("span", { class: "dash" }, "—", -1)),
                  d("label", null, [
                    b[9] || (b[9] = q("Bis ", -1)),
                    Ae(d("input", {
                      "onUpdate:modelValue": (De) => X.end = De,
                      type: "text",
                      inputmode: "numeric",
                      pattern: "([01][0-9]|2[0-3]):[0-5][0-9]|24:00",
                      placeholder: "HH:MM",
                      required: "",
                      "aria-label": `${J} Abschnitt ${he + 1} bis`
                    }, null, 8, Kf), [
                      [Zt, X.end]
                    ])
                  ]),
                  d("button", {
                    class: "icon-button",
                    type: "button",
                    "aria-label": `${J} Abschnitt ${he + 1} entfernen`,
                    onClick: (De) => R(s.value.schedule[L], he)
                  }, [
                    W(ie, { name: "trash" })
                  ], 8, Gf)
                ]))), 128))
              ]),
              d("button", {
                class: "add-window",
                type: "button",
                disabled: s.value.schedule[L].length >= 12,
                "aria-label": `${J} Zeitraum hinzufügen`,
                onClick: (X) => v(s.value.schedule[L])
              }, [
                W(ie, { name: "plus" }),
                b[11] || (b[11] = q("Zeitraum hinzufügen", -1))
              ], 8, Wf)
            ])) : ue("", !0)
          ], 10, $f)), 64)),
          b[14] || (b[14] = d("p", { class: "settings-info" }, "Sonn- und Feiertage verwenden dieselben Zeitfenster. Maximal zwölf Abschnitte pro Tag, Ende bis 24:00. Ein kompletter Lauf muss in einen Abschnitt passen.", -1))
        ], 8, Nf), [
          [hn, h.value === "schedule"]
        ]),
        Ae(d("div", null, [
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[17] || (b[17] = d("legend", { class: "visually-hidden" }, "Betriebsart", -1)),
            d("div", Zf, [
              W(ie, { name: "sliders" }),
              b[15] || (b[15] = d("h3", null, "Betriebsart", -1))
            ]),
            b[18] || (b[18] = d("p", { class: "settings-description" }, "Du entscheidest, ob dein System beobachtet oder die Zirkulation übernimmt.", -1)),
            d("div", qf, [
              (I(), V(Y, null, we([{ key: "monitoring", label: "Nur Monitoring", icon: "eye", description: "Beobachten und lernen. Die Planung bleibt sichtbar, automatische Starts sind aus." }, { key: "active", label: "Automatische Steuerung", icon: "play", description: "Bei Bedarf und vor gelernten Entnahmezeiten vorwärmen – innerhalb deiner Freigaben." }], (L) => d("button", {
                key: L.key,
                type: "button",
                class: Ve(["mode-option", { selected: s.value.mode === L.key }]),
                "aria-pressed": s.value.mode === L.key,
                onClick: (J) => {
                  s.value.mode = L.key, N();
                }
              }, [
                b[16] || (b[16] = d("span", { class: "radio-circle" }, null, -1)),
                W(ie, {
                  name: L.icon
                }, null, 8, ["name"]),
                d("strong", null, H(L.label), 1),
                d("p", null, H(L.description), 1)
              ], 10, Jf)), 64))
            ]),
            b[19] || (b[19] = d("p", { class: "settings-info" }, "Beim Wechsel ins Monitoring wird ein von dieser Integration gestarteter Lauf beendet.", -1))
          ], 8, zf),
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[27] || (b[27] = d("legend", { class: "visually-hidden" }, "Urlaubsprofil", -1)),
            d("div", Qf, [
              W(ie, { name: "sun" }),
              b[20] || (b[20] = d("h3", null, "Urlaubsprofil", -1))
            ]),
            b[28] || (b[28] = d("p", { class: "settings-description" }, "Ein eigener Tagesrhythmus für die Zeit zu Hause – oder keine Freigabe, wenn du unterwegs bist.", -1)),
            d("div", Xf, [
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
                onClick: b[0] || (b[0] = (L) => {
                  s.value.vacation_active = !s.value.vacation_active, N();
                })
              }, null, 8, ed)
            ]),
            Ae(d("div", td, [
              b[26] || (b[26] = d("p", { class: "subtle" }, "Diese Freigaben gelten an jedem Urlaubstag.", -1)),
              d("ul", nd, [
                (I(!0), V(Y, null, we(s.value.vacation_windows, (L, J) => (I(), V("li", {
                  key: J,
                  class: "time-line"
                }, [
                  d("label", null, [
                    b[22] || (b[22] = q("Von ", -1)),
                    Ae(d("input", {
                      "onUpdate:modelValue": (X) => L.start = X,
                      type: "time",
                      "aria-label": `Urlaub Abschnitt ${J + 1} von`
                    }, null, 8, sd), [
                      [Zt, L.start]
                    ])
                  ]),
                  b[24] || (b[24] = d("span", { class: "dash" }, "—", -1)),
                  d("label", null, [
                    b[23] || (b[23] = q("Bis ", -1)),
                    Ae(d("input", {
                      "onUpdate:modelValue": (X) => L.end = X,
                      type: "text",
                      inputmode: "numeric",
                      placeholder: "HH:MM",
                      "aria-label": `Urlaub Abschnitt ${J + 1} bis`
                    }, null, 8, id), [
                      [Zt, L.end]
                    ])
                  ]),
                  d("button", {
                    class: "icon-button",
                    type: "button",
                    "aria-label": `Urlaub Abschnitt ${J + 1} entfernen`,
                    onClick: (X) => R(s.value.vacation_windows, J)
                  }, [
                    W(ie, { name: "trash" })
                  ], 8, rd)
                ]))), 128))
              ]),
              d("button", {
                class: "add-window",
                type: "button",
                disabled: s.value.vacation_windows.length >= 12,
                "aria-label": "Urlaub Zeitraum hinzufügen",
                onClick: b[1] || (b[1] = (L) => v(s.value.vacation_windows))
              }, [
                W(ie, { name: "plus" }),
                b[25] || (b[25] = q("Zeitraum hinzufügen", -1))
              ], 8, ld),
              s.value.vacation_windows.length ? ue("", !0) : (I(), V("p", od, "Keine Zeiträume: automatische Starts sind im Urlaub gesperrt."))
            ], 512), [
              [hn, s.value.vacation_active]
            ])
          ], 8, Yf),
          d("fieldset", {
            class: "surface settings-card",
            disabled: a.value || e.disabled
          }, [
            b[32] || (b[32] = d("legend", { class: "visually-hidden" }, "Grenzen für die Automatik", -1)),
            d("div", ud, [
              W(ie, { name: "clock" }),
              b[29] || (b[29] = d("h3", null, "Grenzen für die Automatik", -1))
            ]),
            b[33] || (b[33] = d("p", { class: "settings-description" }, "Wähle deine Pumpenlaufzeit frei in Minuten. Dezimalwerte sind möglich; gespeichert wird sekundengenau.", -1)),
            d("div", cd, [
              d("label", fd, [
                b[30] || (b[30] = d("span", null, "Laufzeit pro Start · Minuten", -1)),
                Ae(d("input", {
                  "onUpdate:modelValue": b[2] || (b[2] = (L) => i.value = L),
                  type: "number",
                  min: 1 / 60,
                  max: A.value,
                  step: "any",
                  inputmode: "decimal",
                  "aria-label": "Pumpenlaufzeit in Minuten"
                }, null, 8, dd), [
                  [Zt, i.value]
                ]),
                d("small", null, "1 Sekunde bis " + H(A.value.toLocaleString("de-DE")) + " Minuten", 1)
              ]),
              d("label", hd, [
                b[31] || (b[31] = d("span", null, "Maximale Starts pro Tag", -1)),
                Ae(d("input", {
                  "onUpdate:modelValue": b[3] || (b[3] = (L) => r.value = L),
                  type: "number",
                  min: "1",
                  max: e.entry.max_daily_starts ?? 100,
                  step: "1",
                  "aria-label": "Maximale Starts pro Tag"
                }, null, 8, pd), [
                  [Zt, r.value]
                ])
              ])
            ]),
            b[34] || (b[34] = d("p", { class: "settings-info" }, "Änderungen gelten für künftige Starts. Ein laufender Pumpenlauf behält seine bestätigte Endzeit.", -1))
          ], 8, ad)
        ], 512), [
          [hn, h.value === "operation"]
        ]),
        Ae(d("div", null, [
          d("section", gd, [
            d("div", md, [
              W(ie, { name: "link" }),
              b[35] || (b[35] = d("h3", null, "Deine Geräte", -1))
            ]),
            b[40] || (b[40] = d("p", { class: "settings-description" }, "Sensoren und Pumpenschalter werden mit Home Assistants durchsuchbarer Geräteauswahl eingerichtet.", -1)),
            d("dl", yd, [
              d("div", null, [
                b[36] || (b[36] = d("dt", null, "Vorlauftemperatur", -1)),
                d("dd", null, H(e.entry.flow?.name || "Nicht konfiguriert"), 1)
              ]),
              d("div", null, [
                b[37] || (b[37] = d("dt", null, "Warmwasserpuffer", -1)),
                d("dd", null, H(e.entry.buffer?.name || "Nicht konfiguriert"), 1)
              ]),
              d("div", null, [
                b[38] || (b[38] = d("dt", null, "Zirkulationspumpe", -1)),
                d("dd", null, H(e.entry.pump.entity_id), 1)
              ])
            ]),
            d("a", bd, [
              b[39] || (b[39] = q("Geräte in Home Assistant auswählen ", -1)),
              W(ie, { name: "arrow" })
            ]),
            d("p", vd, "Über das Zahnrad am Eintrag „" + H(e.entry.title) + "“ die Konfiguration öffnen.", 1)
          ]),
          d("section", _d, [
            d("div", wd, [
              W(ie, { name: "calendar" }),
              b[41] || (b[41] = d("h3", null, "Feiertage & Region", -1))
            ]),
            b[43] || (b[43] = d("p", { class: "settings-description" }, "An gesetzlichen Feiertagen gilt derselbe Plan wie an Sonntagen.", -1)),
            d("dl", Ed, [
              d("div", null, [
                b[42] || (b[42] = d("dt", null, "Land / Region", -1)),
                d("dd", null, H(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
              ])
            ]),
            b[44] || (b[44] = d("p", { class: "settings-info" }, "Land und Bundesland/Region sind in derselben HA-Konfiguration änderbar.", -1))
          ])
        ], 512), [
          [hn, h.value === "devices"]
        ]),
        e.entry.reason === "pump_unreachable" ? (I(), V("p", Sd, "Pumpenfehler: Gerät und Erreichbarkeit prüfen. Erneutes Speichern quittiert den Fehler und gibt die gewählte Betriebsart wieder frei.")) : ue("", !0),
        g.value ? (I(), V("p", Ad, "Die Konfiguration wurde inzwischen geändert. Deine Eingaben wurden erhalten. Vor weiteren Änderungen den gespeicherten Stand neu laden.")) : ue("", !0),
        f.value ? (I(), V("p", xd, H(f.value), 1)) : ue("", !0),
        c.value ? (I(), V("p", Cd, H(c.value), 1)) : ue("", !0),
        d("div", Rd, [
          d("span", {
            class: Ve(["save-caption", { dirty: o.value }])
          }, [
            b[45] || (b[45] = d("i", { class: "status-dot" }, null, -1)),
            q(H(o.value ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"), 1)
          ], 2),
          d("div", Md, [
            d("button", {
              class: "secondary-button",
              type: "button",
              disabled: a.value,
              onClick: T
            }, "Gespeicherten Stand neu laden", 8, Td),
            d("button", {
              class: "primary-button",
              type: "submit",
              disabled: a.value || e.disabled || g.value || !o.value && e.entry.reason !== "pump_unreachable"
            }, [
              W(ie, { name: "check" }),
              q(H(a.value ? "Wird gespeichert …" : "Änderungen speichern"), 1)
            ], 8, kd)
          ])
        ]),
        b[46] || (b[46] = d("p", { class: "settings-info" }, "Automatische Starts benötigen frische Messwerte, eine bestätigte Pumpe und ausreichend Freigabezeit.", -1))
      ], 32)
    ]));
  }
}), Od = {
  class: "page",
  id: "settings"
}, Nd = { class: "intro" }, Id = {
  key: 0,
  class: "field"
}, Dd = ["value"], $d = {
  key: 0,
  class: "error",
  role: "alert"
}, Ld = {
  key: 1,
  class: "surface empty",
  role: "status"
}, Vd = /* @__PURE__ */ Ue({
  __name: "SettingsView",
  props: {
    state: {},
    saveSettings: {}
  },
  emits: ["refresh"],
  setup(e) {
    const t = e, n = /* @__PURE__ */ ae(t.state.entries[0]?.entry_id ?? "");
    return os(() => t.state.entries.map((s) => s.entry_id), (s) => {
      s.includes(n.value) || (n.value = s[0] ?? "");
    }), (s, i) => (I(), V("main", Od, [
      i[4] || (i[4] = d("h1", { class: "visually-hidden" }, "Einstellungen", -1)),
      d("section", Nd, [
        i[3] || (i[3] = d("div", null, [
          d("span", { class: "eyebrow" }, "DEIN SYSTEM. DEINE EINSTELLUNGEN."),
          d("h2", null, "So passt es zu deinem Alltag."),
          d("p", { class: "subtext" }, "Freigaben, Betriebsart und Geräte an einem Ort.")
        ], -1)),
        e.state.entries.length > 1 ? (I(), V("label", Id, [
          i[2] || (i[2] = q("System", -1)),
          Ae(d("select", {
            "onUpdate:modelValue": i[0] || (i[0] = (r) => n.value = r)
          }, [
            (I(!0), V(Y, null, we(e.state.entries, (r) => (I(), V("option", {
              key: r.entry_id,
              value: r.entry_id
            }, H(r.title), 9, Dd))), 128))
          ], 512), [
            [Ha, n.value]
          ])
        ])) : ue("", !0)
      ]),
      e.state.error ? (I(), V("div", $d, [
        q(H(e.state.error) + " Deine Eingaben bleiben erhalten. ", 1),
        d("button", {
          class: "secondary-button",
          onClick: i[1] || (i[1] = (r) => s.$emit("refresh"))
        }, "Erneut versuchen")
      ])) : ue("", !0),
      e.state.entries.length ? ue("", !0) : (I(), V("p", Ld, H(e.state.loading ? "Konfiguration wird geladen …" : "Kein geladenes System verfügbar."), 1)),
      (I(!0), V(Y, null, we(e.state.entries, (r) => Ae((I(), At(Pd, {
        key: r.entry_id,
        entry: r,
        "save-settings": e.saveSettings,
        disabled: !!e.state.error
      }, null, 8, ["entry", "save-settings", "disabled"])), [
        [hn, r.entry_id === n.value]
      ])), 128))
    ]));
  }
}), Fd = [
  { path: "/", name: "dashboard", component: Tf },
  { path: "/settings", name: "settings", component: Vd },
  { path: "/:pathMatch(.*)*", redirect: { name: "dashboard" } }
];
function Hd() {
  return Ju({ history: ku(), routes: Fd });
}
const Ns = "/warmwasser-zirkulation-static/panel.css";
function Bd(e) {
  try {
    const t = new URL(e, "http://localhost").searchParams.get("v");
    return t && /^[0-9a-f]{1,64}$/i.test(t) ? `${Ns}?v=${t}` : Ns;
  } catch {
    return Ns;
  }
}
class Ud extends HTMLElement {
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
    n.rel = "stylesheet", n.href = Bd(import.meta.url);
    const s = document.createElement("div");
    s.className = "panel-root", t.append(n, s), this.#t = yc(s, () => {
      this.dispatchEvent(new CustomEvent("hass-toggle-menu", { detail: { open: !0 }, bubbles: !0, composed: !0 }));
    });
    const i = Hd();
    i.afterEach(() => {
      const r = s.querySelector(".panel-viewport");
      r && (r.scrollTop = 0);
    }), this.app = Wa(pc, {
      state: this.#e.state,
      saveSettings: this.#e.configure,
      importHistory: this.#e.importHistory,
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
}
customElements.get("warmwasser-panel") || customElements.define("warmwasser-panel", Ud);
export {
  Ud as WarmwasserPanel,
  Bd as stylesheetUrl
};
