var t2 = Object.defineProperty;
var e2 = (_, u, f) => u in _ ? t2(_, u, { enumerable: !0, configurable: !0, writable: !0, value: f }) : _[u] = f;
var gl = (_, u, f) => e2(_, typeof u != "symbol" ? u + "" : u, f);
function Ac(_, u) {
  for (var f = 0; f < u.length; f++) {
    const c = u[f];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const r in c)
        if (r !== "default" && !(r in _)) {
          const s = Object.getOwnPropertyDescriptor(c, r);
          s && Object.defineProperty(_, r, s.get ? s : {
            enumerable: !0,
            get: () => c[r]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(_, Symbol.toStringTag, { value: "Module" }));
}
function Mc(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var ho = { exports: {} }, ut = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var C1;
function l2() {
  if (C1) return ut;
  C1 = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function U(O) {
    return O === null || typeof O != "object" ? null : (O = C && O[C] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, L = {};
  function q(O, G, et) {
    this.props = O, this.context = G, this.refs = L, this.updater = et || T;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(O, G) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, G, "setState");
  }, q.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function V() {
  }
  V.prototype = q.prototype;
  function j(O, G, et) {
    this.props = O, this.context = G, this.refs = L, this.updater = et || T;
  }
  var w = j.prototype = new V();
  w.constructor = j, R(w, q.prototype), w.isPureReactComponent = !0;
  var J = Array.isArray;
  function Y() {
  }
  var X = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function tt(O, G, et) {
    var lt = et.ref;
    return {
      $$typeof: _,
      type: O,
      key: G,
      ref: lt !== void 0 ? lt : null,
      props: et
    };
  }
  function yt(O, G) {
    return tt(O.type, G, O.props);
  }
  function ht(O) {
    return typeof O == "object" && O !== null && O.$$typeof === _;
  }
  function St(O) {
    var G = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(et) {
      return G[et];
    });
  }
  var At = /\/+/g;
  function rt(O, G) {
    return typeof O == "object" && O !== null && O.key != null ? St("" + O.key) : G.toString(36);
  }
  function Q(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(Y, Y) : (O.status = "pending", O.then(
          function(G) {
            O.status === "pending" && (O.status = "fulfilled", O.value = G);
          },
          function(G) {
            O.status === "pending" && (O.status = "rejected", O.reason = G);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function F(O, G, et, lt, Tt) {
    var bt = typeof O;
    (bt === "undefined" || bt === "boolean") && (O = null);
    var Ot = !1;
    if (O === null) Ot = !0;
    else
      switch (bt) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case _:
            case u:
              Ot = !0;
              break;
            case v:
              return Ot = O._init, F(
                Ot(O._payload),
                G,
                et,
                lt,
                Tt
              );
          }
      }
    if (Ot)
      return Tt = Tt(O), Ot = lt === "" ? "." + rt(O, 0) : lt, J(Tt) ? (et = "", Ot != null && (et = Ot.replace(At, "$&/") + "/"), F(Tt, G, et, "", function(ql) {
        return ql;
      })) : Tt != null && (ht(Tt) && (Tt = yt(
        Tt,
        et + (Tt.key == null || O && O.key === Tt.key ? "" : ("" + Tt.key).replace(
          At,
          "$&/"
        ) + "/") + Ot
      )), G.push(Tt)), 1;
    Ot = 0;
    var I = lt === "" ? "." : lt + ":";
    if (J(O))
      for (var at = 0; at < O.length; at++)
        lt = O[at], bt = I + rt(lt, at), Ot += F(
          lt,
          G,
          et,
          bt,
          Tt
        );
    else if (at = U(O), typeof at == "function")
      for (O = at.call(O), at = 0; !(lt = O.next()).done; )
        lt = lt.value, bt = I + rt(lt, at++), Ot += F(
          lt,
          G,
          et,
          bt,
          Tt
        );
    else if (bt === "object") {
      if (typeof O.then == "function")
        return F(
          Q(O),
          G,
          et,
          lt,
          Tt
        );
      throw G = String(O), Error(
        "Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function W(O, G, et) {
    if (O == null) return O;
    var lt = [], Tt = 0;
    return F(O, lt, "", "", function(bt) {
      return G.call(et, bt, Tt++);
    }), lt;
  }
  function gt(O) {
    if (O._status === -1) {
      var G = O._result, et = G();
      et.then(
        function(lt) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = lt, et.status === void 0 && (et.status = "fulfilled", et.value = lt));
        },
        function(lt) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = lt, et.status === void 0 && (et.status = "rejected", et.reason = lt));
        }
      ), O._status === -1 && (O._status = 0, O._result = et);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var dt = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var G = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(G)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function ie(O) {
    var G = X.T, et = {};
    et.types = G !== null ? G.types : null, X.T = et;
    try {
      var lt = O(), Tt = X.S;
      Tt !== null && Tt(et, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(Y, dt);
    } catch (bt) {
      dt(bt);
    } finally {
      G !== null && et.types !== null && (G.types = et.types), X.T = G;
    }
  }
  function fe(O) {
    var G = X.T;
    if (G !== null) {
      var et = G.types;
      et === null ? G.types = [O] : et.indexOf(O) === -1 && et.push(O);
    } else ie(fe.bind(null, O));
  }
  var pl = {
    map: W,
    forEach: function(O, G, et) {
      W(
        O,
        function() {
          G.apply(this, arguments);
        },
        et
      );
    },
    count: function(O) {
      var G = 0;
      return W(O, function() {
        G++;
      }), G;
    },
    toArray: function(O) {
      return W(O, function(G) {
        return G;
      }) || [];
    },
    only: function(O) {
      if (!ht(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return ut.Activity = p, ut.Children = pl, ut.Component = q, ut.Fragment = f, ut.Profiler = r, ut.PureComponent = j, ut.StrictMode = c, ut.Suspense = y, ut.ViewTransition = b, ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, ut.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return X.H.useMemoCache(O);
    }
  }, ut.addTransitionType = fe, ut.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ut.cacheSignal = function() {
    return null;
  }, ut.cloneElement = function(O, G, et) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var lt = R({}, O.props), Tt = O.key;
    if (G != null)
      for (bt in G.key !== void 0 && (Tt = "" + G.key), G)
        !Z.call(G, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && G.ref === void 0 || (lt[bt] = G[bt]);
    var bt = arguments.length - 2;
    if (bt === 1) lt.children = et;
    else if (1 < bt) {
      for (var Ot = Array(bt), I = 0; I < bt; I++)
        Ot[I] = arguments[I + 2];
      lt.children = Ot;
    }
    return tt(O.type, Tt, lt);
  }, ut.createContext = function(O) {
    return O = {
      $$typeof: h,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: s,
      _context: O
    }, O;
  }, ut.createElement = function(O, G, et) {
    var lt, Tt = {}, bt = null;
    if (G != null)
      for (lt in G.key !== void 0 && (bt = "" + G.key), G)
        Z.call(G, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Tt[lt] = G[lt]);
    var Ot = arguments.length - 2;
    if (Ot === 1) Tt.children = et;
    else if (1 < Ot) {
      for (var I = Array(Ot), at = 0; at < Ot; at++)
        I[at] = arguments[at + 2];
      Tt.children = I;
    }
    if (O && O.defaultProps)
      for (lt in Ot = O.defaultProps, Ot)
        Tt[lt] === void 0 && (Tt[lt] = Ot[lt]);
    return tt(O, bt, Tt);
  }, ut.createRef = function() {
    return { current: null };
  }, ut.forwardRef = function(O) {
    return { $$typeof: d, render: O };
  }, ut.isValidElement = ht, ut.lazy = function(O) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: O },
      _init: gt
    };
  }, ut.memo = function(O, G) {
    return {
      $$typeof: g,
      type: O,
      compare: G === void 0 ? null : G
    };
  }, ut.startTransition = ie, ut.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, ut.use = function(O) {
    return X.H.use(O);
  }, ut.useActionState = function(O, G, et) {
    return X.H.useActionState(O, G, et);
  }, ut.useCallback = function(O, G) {
    return X.H.useCallback(O, G);
  }, ut.useContext = function(O) {
    return X.H.useContext(O);
  }, ut.useDebugValue = function() {
  }, ut.useDeferredValue = function(O, G) {
    return X.H.useDeferredValue(O, G);
  }, ut.useEffect = function(O, G) {
    return X.H.useEffect(O, G);
  }, ut.useEffectEvent = function(O) {
    return X.H.useEffectEvent(O);
  }, ut.useId = function() {
    return X.H.useId();
  }, ut.useImperativeHandle = function(O, G, et) {
    return X.H.useImperativeHandle(O, G, et);
  }, ut.useInsertionEffect = function(O, G) {
    return X.H.useInsertionEffect(O, G);
  }, ut.useLayoutEffect = function(O, G) {
    return X.H.useLayoutEffect(O, G);
  }, ut.useMemo = function(O, G) {
    return X.H.useMemo(O, G);
  }, ut.useOptimistic = function(O, G) {
    return X.H.useOptimistic(O, G);
  }, ut.useReducer = function(O, G, et) {
    return X.H.useReducer(O, G, et);
  }, ut.useRef = function(O) {
    return X.H.useRef(O);
  }, ut.useState = function(O) {
    return X.H.useState(O);
  }, ut.useSyncExternalStore = function(O, G, et) {
    return X.H.useSyncExternalStore(
      O,
      G,
      et
    );
  }, ut.useTransition = function() {
    return X.H.useTransition();
  }, ut.version = "19.3.1", ut;
}
var D1;
function Lo() {
  return D1 || (D1 = 1, ho.exports = l2()), ho.exports;
}
var lm = Lo();
const n2 = /* @__PURE__ */ Mc(lm), a2 = /* @__PURE__ */ Ac({
  __proto__: null,
  default: n2
}, [lm]);
var _o = { exports: {} }, vi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N1;
function u2() {
  if (N1) return vi;
  N1 = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function f(c, r, s) {
    var h = null;
    if (s !== void 0 && (h = "" + s), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      s = {};
      for (var d in r)
        d !== "key" && (s[d] = r[d]);
    } else s = r;
    return r = s.ref, {
      $$typeof: _,
      type: c,
      key: h,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return vi.Fragment = u, vi.jsx = f, vi.jsxs = f, vi;
}
var x1;
function i2() {
  return x1 || (x1 = 1, _o.exports = u2()), _o.exports;
}
var nm = i2();
const f2 = /* @__PURE__ */ Mc(nm), c2 = /* @__PURE__ */ Ac({
  __proto__: null,
  default: f2
}, [nm]);
var mo = { exports: {} }, me = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var R1;
function r2() {
  if (R1) return me;
  R1 = 1;
  var _ = Lo();
  function u(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f() {
  }
  var c = {
    d: {
      f,
      r: function() {
        throw Error(u(522));
      },
      D: f,
      C: f,
      L: f,
      m: f,
      X: f,
      S: f,
      M: f
    },
    p: 0,
    findDOMNode: null
  }, r = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), h = Symbol.for("react.optimistic_key");
  function d(v, p, b) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: C == null ? null : C === h ? h : "" + C,
      children: v,
      containerInfo: p,
      implementation: b
    };
  }
  var y = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(v, p) {
    if (v === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return me.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, me.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, me.createPortal = function(v, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(u(299));
    return d(v, p, null, b);
  }, me.flushSync = function(v) {
    var p = y.T, b = c.p;
    try {
      if (y.T = null, c.p = 2, v) return v();
    } finally {
      y.T = p, c.p = b, c.d.f();
    }
  }, me.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, c.d.C(v, p));
  }, me.prefetchDNS = function(v) {
    typeof v == "string" && c.d.D(v);
  }, me.preinit = function(v, p) {
    if (typeof v == "string" && p && typeof p.as == "string") {
      var b = p.as, C = g(b, p.crossOrigin), U = typeof p.integrity == "string" ? p.integrity : void 0, T = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? c.d.S(
        v,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: C,
          integrity: U,
          fetchPriority: T
        }
      ) : b === "script" && c.d.X(v, {
        crossOrigin: C,
        integrity: U,
        fetchPriority: T,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, me.preinitModule = function(v, p) {
    if (typeof v == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = g(
            p.as,
            p.crossOrigin
          );
          c.d.M(v, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && c.d.M(v);
  }, me.preload = function(v, p) {
    if (typeof v == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, C = g(b, p.crossOrigin);
      c.d.L(v, b, {
        crossOrigin: C,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, me.preloadModule = function(v, p) {
    if (typeof v == "string")
      if (p) {
        var b = g(p.as, p.crossOrigin);
        c.d.m(v, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else c.d.m(v);
  }, me.requestFormReset = function(v) {
    c.d.r(v);
  }, me.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, me.useFormState = function(v, p, b) {
    return y.H.useFormState(v, p, b);
  }, me.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, me.version = "19.3.1", me;
}
var U1;
function am() {
  if (U1) return mo.exports;
  U1 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), mo.exports = r2(), mo.exports;
}
var um = am();
const s2 = /* @__PURE__ */ Mc(um), o2 = /* @__PURE__ */ Ac({
  __proto__: null,
  default: s2
}, [um]);
var vo = { exports: {} }, yi = {}, yo = { exports: {} }, go = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H1;
function h2() {
  return H1 || (H1 = 1, (function(_) {
    function u(Q, F) {
      var W = Q.length;
      Q.push(F);
      t: for (; 0 < W; ) {
        var gt = W - 1 >>> 1, dt = Q[gt];
        if (0 < r(dt, F))
          Q[gt] = F, Q[W] = dt, W = gt;
        else break t;
      }
    }
    function f(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var F = Q[0], W = Q.pop();
      if (W !== F) {
        Q[0] = W;
        t: for (var gt = 0, dt = Q.length, ie = dt >>> 1; gt < ie; ) {
          var fe = 2 * (gt + 1) - 1, pl = Q[fe], O = fe + 1, G = Q[O];
          if (0 > r(pl, W))
            O < dt && 0 > r(G, pl) ? (Q[gt] = G, Q[O] = W, gt = O) : (Q[gt] = pl, Q[fe] = W, gt = fe);
          else if (O < dt && 0 > r(G, W))
            Q[gt] = G, Q[O] = W, gt = O;
          else break t;
        }
      }
      return F;
    }
    function r(Q, F) {
      var W = Q.sortIndex - F.sortIndex;
      return W !== 0 ? W : Q.id - F.id;
    }
    if (_.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      _.unstable_now = function() {
        return s.now();
      };
    } else {
      var h = Date, d = h.now();
      _.unstable_now = function() {
        return h.now() - d;
      };
    }
    var y = [], g = [], v = 1, p = null, b = 3, C = !1, U = !1, T = !1, R = !1, L = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function j(Q) {
      for (var F = f(g); F !== null; ) {
        if (F.callback === null) c(g);
        else if (F.startTime <= Q)
          c(g), F.sortIndex = F.expirationTime, u(y, F);
        else break;
        F = f(g);
      }
    }
    function w(Q) {
      if (T = !1, j(Q), !U)
        if (f(y) !== null)
          U = !0, J || (J = !0, ht());
        else {
          var F = f(g);
          F !== null && rt(w, F.startTime - Q);
        }
    }
    var J = !1, Y = -1, X = 5, Z = -1;
    function tt() {
      return R ? !0 : !(_.unstable_now() - Z < X);
    }
    function yt() {
      if (R = !1, J) {
        var Q = _.unstable_now();
        Z = Q;
        var F = !0;
        try {
          t: {
            U = !1, T && (T = !1, q(Y), Y = -1), C = !0;
            var W = b;
            try {
              e: {
                for (j(Q), p = f(y); p !== null && !(p.expirationTime > Q && tt()); ) {
                  var gt = p.callback;
                  if (typeof gt == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var dt = gt(
                      p.expirationTime <= Q
                    );
                    if (Q = _.unstable_now(), typeof dt == "function") {
                      p.callback = dt, j(Q), F = !0;
                      break e;
                    }
                    p === f(y) && c(y), j(Q);
                  } else c(y);
                  p = f(y);
                }
                if (p !== null) F = !0;
                else {
                  var ie = f(g);
                  ie !== null && rt(
                    w,
                    ie.startTime - Q
                  ), F = !1;
                }
              }
              break t;
            } finally {
              p = null, b = W, C = !1;
            }
            F = void 0;
          }
        } finally {
          F ? ht() : J = !1;
        }
      }
    }
    var ht;
    if (typeof V == "function")
      ht = function() {
        V(yt);
      };
    else if (typeof MessageChannel < "u") {
      var St = new MessageChannel(), At = St.port2;
      St.port1.onmessage = yt, ht = function() {
        At.postMessage(null);
      };
    } else
      ht = function() {
        L(yt, 0);
      };
    function rt(Q, F) {
      Y = L(function() {
        Q(_.unstable_now());
      }, F);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, _.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, _.unstable_next = function(Q) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = b;
      }
      var W = b;
      b = F;
      try {
        return Q();
      } finally {
        b = W;
      }
    }, _.unstable_requestPaint = function() {
      R = !0;
    }, _.unstable_runWithPriority = function(Q, F) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var W = b;
      b = Q;
      try {
        return F();
      } finally {
        b = W;
      }
    }, _.unstable_scheduleCallback = function(Q, F, W) {
      var gt = _.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? gt + W : gt) : W = gt, Q) {
        case 1:
          var dt = -1;
          break;
        case 2:
          dt = 250;
          break;
        case 5:
          dt = 1073741823;
          break;
        case 4:
          dt = 1e4;
          break;
        default:
          dt = 5e3;
      }
      return dt = W + dt, Q = {
        id: v++,
        callback: F,
        priorityLevel: Q,
        startTime: W,
        expirationTime: dt,
        sortIndex: -1
      }, W > gt ? (Q.sortIndex = W, u(g, Q), f(y) === null && Q === f(g) && (T ? (q(Y), Y = -1) : T = !0, rt(w, W - gt))) : (Q.sortIndex = dt, u(y, Q), U || C || (U = !0, J || (J = !0, ht()))), Q;
    }, _.unstable_shouldYield = tt, _.unstable_wrapCallback = function(Q) {
      var F = b;
      return function() {
        var W = b;
        b = F;
        try {
          return Q.apply(this, arguments);
        } finally {
          b = W;
        }
      };
    };
  })(go)), go;
}
var B1;
function d2() {
  return B1 || (B1 = 1, yo.exports = h2()), yo.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Y1;
function _2() {
  if (Y1) return yi;
  Y1 = 1;
  var _ = d2(), u = Lo(), f = am();
  function c(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function s(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (s(t) !== t)
      throw Error(c(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = s(t), e === null) throw Error(c(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var a = l.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (n = a.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === l) return y(a), t;
          if (i === n) return y(a), e;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== n.return) l = a, n = i;
      else {
        for (var o = !1, m = a.child; m; ) {
          if (m === l) {
            o = !0, l = a, n = i;
            break;
          }
          if (m === n) {
            o = !0, n = a, l = i;
            break;
          }
          m = m.sibling;
        }
        if (!o) {
          for (m = i.child; m; ) {
            if (m === l) {
              o = !0, l = i, n = a;
              break;
            }
            if (m === n) {
              o = !0, n = i, l = a;
              break;
            }
            m = m.sibling;
          }
          if (!o) throw Error(c(189));
        }
      }
      if (l.alternate !== n) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = v(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, l, n, a, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        l,
        n,
        a,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function C(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function U(t) {
    var e = [null, null], l = b(t);
    return l === null || T(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function T(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && T(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var L = null, q = null;
  function V(t, e, l) {
    return t === l ? !0 : t === e ? (L = t, !0) : !1;
  }
  function j(t, e, l) {
    return t === l ? (q = t, !1) : t === e ? (q !== null && (L = t), !0) : !1;
  }
  function w(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function J(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var i = e; i; i = l(i)) a++;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var Y = Object.assign, X = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), tt = Symbol.for("react.portal"), yt = Symbol.for("react.fragment"), ht = Symbol.for("react.strict_mode"), St = Symbol.for("react.profiler"), At = Symbol.for("react.consumer"), rt = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), gt = Symbol.for("react.memo"), dt = Symbol.for("react.lazy"), ie = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), pl = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), G = Symbol.for("react.recoverable"), et = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = et && t[et] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Tt = Symbol.for("react.client.reference");
  function bt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case yt:
        return "Fragment";
      case St:
        return "Profiler";
      case ht:
        return "StrictMode";
      case F:
        return "Suspense";
      case W:
        return "SuspenseList";
      case ie:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case tt:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case At:
          return (t._context.displayName || "Context") + ".Consumer";
        case Q:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case gt:
          return e = t.displayName || null, e !== null ? e : bt(t.type) || "Memo";
        case dt:
          e = t._payload, t = t._init;
          try {
            return bt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, I = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ql = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, xc = [], Sa = -1;
  function Sl(t) {
    return { current: t };
  }
  function ce(t) {
    0 > Sa || (t.current = xc[Sa], xc[Sa] = null, Sa--);
  }
  function Bt(t, e) {
    Sa++, xc[Sa] = t.current, t.current = e;
  }
  var Tl = Sl(null), bu = Sl(null), nn = Sl(null), Yi = Sl(null);
  function qi(t, e) {
    switch (Bt(nn, e), Bt(bu, t), Bt(Tl, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? q_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = q_(e), t = w_(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    ce(Tl), Bt(Tl, t);
  }
  function Ta() {
    ce(Tl), ce(bu), ce(nn);
  }
  function Rc(t) {
    var e = t.memoizedState;
    e !== null && (cu._currentValue = e.memoizedState, Bt(Yi, t)), e = Tl.current;
    var l = w_(e, t.type);
    e !== l && (Bt(bu, t), Bt(Tl, l));
  }
  function wi(t) {
    bu.current === t && (ce(Tl), ce(bu)), Yi.current === t && (ce(Yi), cu._currentValue = ql);
  }
  var Uc, ah;
  function an(t) {
    if (Uc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Uc = e && e[1] || "", ah = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Uc + t + ah;
  }
  var Hc = !1;
  function Bc(t, e) {
    if (!t || Hc) return "";
    Hc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (K) {
                  var z = K;
                }
                Reflect.construct(t, [], B);
              } else {
                try {
                  B.call();
                } catch (K) {
                  z = K;
                }
                B = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new t();
                } finally {
                  B && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                z = K;
              }
              (B = t()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (K) {
            if (K && z && typeof K.stack == "string")
              return [K.stack, z.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = n.DetermineComponentFrameRoot(), o = i[0], m = i[1];
      if (o && m) {
        var S = o.split(`
`), M = m.split(`
`);
        for (a = n = 0; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < M.length && !M[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === S.length || a === M.length)
          for (n = S.length - 1, a = M.length - 1; 1 <= n && 0 <= a && S[n] !== M[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (S[n] !== M[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || S[n] !== M[a]) {
                  var x = `
` + S[n].replace(" at new ", " at ");
                  return t.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", t.displayName)), x;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      Hc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? an(l) : "";
  }
  function av(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return an(t.type);
      case 16:
        return an("Lazy");
      case 13:
        return t.child !== e && e !== null ? an("Suspense Fallback") : an("Suspense");
      case 19:
        return an("SuspenseList");
      case 0:
      case 15:
        return Bc(t.type, !1);
      case 11:
        return Bc(t.type.render, !1);
      case 1:
        return Bc(t.type, !0);
      case 31:
        return an("Activity");
      case 30:
        return an("ViewTransition");
      default:
        return "";
    }
  }
  function uh(t) {
    try {
      var e = "", l = null;
      do
        e += av(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Yc = Object.prototype.hasOwnProperty, qc = _.unstable_scheduleCallback, wc = _.unstable_cancelCallback, uv = _.unstable_shouldYield, iv = _.unstable_requestPaint, Ye = _.unstable_now, fv = _.unstable_getCurrentPriorityLevel, ih = _.unstable_ImmediatePriority, fh = _.unstable_UserBlockingPriority, Li = _.unstable_NormalPriority, cv = _.unstable_LowPriority, ch = _.unstable_IdlePriority, rv = _.log, sv = _.unstable_setDisableYieldValue, Eu = null, qe = null;
  function un(t) {
    if (typeof rv == "function" && sv(t), qe && typeof qe.setStrictMode == "function")
      try {
        qe.setStrictMode(Eu, t);
      } catch {
      }
  }
  var we = Math.clz32 ? Math.clz32 : dv, ov = Math.log, hv = Math.LN2;
  function dv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (ov(t) / hv | 0) | 0;
  }
  var Gi = 256, Xi = 262144, Vi = 4194304;
  function Vn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ji(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~i, n !== 0 ? a = Vn(n) : (o &= m, o !== 0 ? a = Vn(o) : l || (l = m & ~t, l !== 0 && (a = Vn(l))))) : (m = n & ~i, m !== 0 ? a = Vn(m) : o !== 0 ? a = Vn(o) : l || (l = n & ~t, l !== 0 && (a = Vn(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & i) === 0 && (i = a & -a, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : a;
  }
  function Ou(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function rh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - we(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function _v(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function sh() {
    var t = Vi;
    return Vi <<= 1, (Vi & 62914560) === 0 && (Vi = 4194304), t;
  }
  function Lc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function zu(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function mv(t, e, l, n, a, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, S = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var x = 31 - we(l), B = 1 << x;
      m[x] = 0, S[x] = -1;
      var z = M[x];
      if (z !== null)
        for (M[x] = null, x = 0; x < z.length; x++) {
          var N = z[x];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~B;
    }
    n !== 0 && oh(t, n, 0), i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function oh(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - we(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function hh(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - we(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function dh(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Gc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Gc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Xc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _h() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : T1(t.type));
  }
  function mh(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), re = "__reactFiber$" + wl, Oe = "__reactProps$" + wl, ba = "__reactContainer$" + wl, vh = "__reactEvents$" + wl, vv = "__reactListeners$" + wl, yv = "__reactHandles$" + wl, yh = "__reactResources$" + wl, Au = "__reactMarker$" + wl, Qi = "__reactLoad$" + wl;
  function Zi(t) {
    delete t[re], delete t[Oe], delete t[vv], delete t[yv];
  }
  function jn(t) {
    var e;
    if (e = t[re]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[ba] || l[re]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = e1(t); t !== null; ) {
            if (l = t[re]) return l;
            t = e1(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ea(t) {
    if (t = t[re] || t[ba]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Mu(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(c(33));
  }
  function Oa(t) {
    var e = t[yh];
    return e || (e = t[yh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Au] = !0;
  }
  function gh(t) {
    t[Qi] = void 0;
  }
  var ph = /* @__PURE__ */ new Set(), Sh = {};
  function Qn(t, e) {
    za(t, e), za(t + "Capture", e);
  }
  function za(t, e) {
    for (Sh[t] = e, t = 0; t < e.length; t++)
      ph.add(e[t]);
  }
  var gv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Th = {}, bh = {};
  function pv(t) {
    return Yc.call(bh, t) ? !0 : Yc.call(Th, t) ? !1 : gv.test(t) ? bh[t] = !0 : (Th[t] = !0, !1);
  }
  var Et = !1;
  function Eh() {
    var t = Et;
    return Et = !1, t;
  }
  function Ki(t, e, l) {
    if (pv(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Ji(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Ll(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function Le(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Oh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Sv(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, i = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(o) {
          l = "" + o, i.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Vc(t) {
    if (!t._valueTracker) {
      var e = Oh(t) ? "checked" : "value";
      t._valueTracker = Sv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function zh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = Oh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Tv = /[\n"\\]/g;
  function tl(t) {
    return t.replace(
      Tv,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function jc(t, e, l, n, a, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Le(e)) : t.value !== "" + Le(e) && (t.value = "" + Le(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Qc(t, Le(t.value)) : Qc(t, Le(e)) : l != null ? Qc(t, Le(l)) : n != null && t.removeAttribute("value"), a == null && i != null && (t.defaultChecked = !!i), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Le(m) : t.removeAttribute("name");
  }
  function Ah(t, e, l, n, a, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Vc(t);
        return;
      }
      l = l != null ? "" + Le(l) : "", e = e != null ? "" + Le(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Vc(t);
  }
  function Qc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Aa(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < l.length; a++)
        e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Le(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Mh(t, e, l) {
    if (e != null && (e = "" + Le(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Le(l) : "";
  }
  function Ch(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(c(92));
        if (Ot(n)) {
          if (1 < n.length) throw Error(c(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Le(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Vc(t);
  }
  function Ma(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var bv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Dh(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || bv.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Nh(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(c(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Et = !0);
      for (var a in e)
        n = e[a], e.hasOwnProperty(a) && l[a] !== n && (Dh(t, a, n), Et = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Dh(t, i, e[i]);
  }
  function Zc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ev = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Ov = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fi(t) {
    return Ov.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function bl() {
  }
  var Kc = null;
  function Jc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ca = null, Da = null;
  function xh(t) {
    var e = Ea(t);
    if (e && (t = e.stateNode)) {
      var l = t[Oe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (jc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + tl(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[Oe] || null;
                if (!a) throw Error(c(90));
                jc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && zh(n);
          }
          break t;
        case "textarea":
          Mh(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Aa(t, !!l.multiple, e, !1);
      }
    }
  }
  var Fc = !1;
  function Rh(t, e, l) {
    if (Fc) return t(e, l);
    Fc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Fc = !1, (Ca !== null || Da !== null) && (kf(), Ca && (e = Ca, t = Da, Da = Ca = null, xh(e), t)))
        for (e = 0; e < t.length; e++) xh(t[e]);
    }
  }
  function Cu(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Oe] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        c(231, e, typeof l)
      );
    return l;
  }
  var Gl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), kc = !1;
  if (Gl)
    try {
      var Du = {};
      Object.defineProperty(Du, "passive", {
        get: function() {
          kc = !0;
        }
      }), window.addEventListener("test", Du, Du), window.removeEventListener("test", Du, Du);
    } catch {
      kc = !1;
    }
  var fn = null, $c = null, ki = null;
  function Uh() {
    if (ki) return ki;
    var t, e = $c, l = e.length, n, a = "value" in fn ? fn.value : fn.textContent, i = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[i - n]; n++) ;
    return ki = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function $i(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Wi() {
    return !0;
  }
  function Hh() {
    return !1;
  }
  function Se(t) {
    function e(l, n, a, i, o) {
      this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Wi : Hh, this.isPropagationStopped = Hh, this;
    }
    return Y(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Wi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Wi);
      },
      persist: function() {
      },
      isPersistent: Wi
    }), e;
  }
  var cn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ii = Se(cn), Nu = Y({}, cn, { view: 0, detail: 0 }), zv = Se(Nu), Wc, Ic, xu, Pi = Y({}, Nu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: tr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== xu && (xu && t.type === "mousemove" ? (Wc = t.screenX - xu.screenX, Ic = t.screenY - xu.screenY) : Ic = Wc = 0, xu = t), Wc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ic;
    }
  }), Bh = Se(Pi), Av = Y({}, Pi, { dataTransfer: 0 }), Mv = Se(Av), Cv = Y({}, Nu, { relatedTarget: 0 }), Pc = Se(Cv), Dv = Y({}, cn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Nv = Se(Dv), xv = Y({}, cn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Rv = Se(xv), Uv = Y({}, cn, { data: 0 }), Yh = Se(Uv), Hv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Bv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Yv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function qv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Yv[t]) ? !!e[t] : !1;
  }
  function tr() {
    return qv;
  }
  var wv = Y({}, Nu, {
    key: function(t) {
      if (t.key) {
        var e = Hv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = $i(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Bv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: tr,
    charCode: function(t) {
      return t.type === "keypress" ? $i(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? $i(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Lv = Se(wv), Gv = Y({}, Pi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), qh = Se(Gv), Xv = Y({}, cn, { submitter: 0 }), Vv = Se(Xv), jv = Y({}, Nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tr
  }), Qv = Se(jv), Zv = Y({}, cn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Kv = Se(Zv), Jv = Y({}, Pi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Fv = Se(Jv), kv = Y({}, cn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $v = Se(kv), Wv = [9, 13, 27, 32], er = Gl && "CompositionEvent" in window, Ru = null;
  Gl && "documentMode" in document && (Ru = document.documentMode);
  var Iv = Gl && "TextEvent" in window && !Ru, wh = Gl && (!er || Ru && 8 < Ru && 11 >= Ru), Lh = " ", Gh = !1;
  function Xh(t, e) {
    switch (t) {
      case "keyup":
        return Wv.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Vh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Na = !1;
  function Pv(t, e) {
    switch (t) {
      case "compositionend":
        return Vh(e);
      case "keypress":
        return e.which !== 32 ? null : (Gh = !0, Lh);
      case "textInput":
        return t = e.data, t === Lh && Gh ? null : t;
      default:
        return null;
    }
  }
  function ty(t, e) {
    if (Na)
      return t === "compositionend" || !er && Xh(t, e) ? (t = Uh(), ki = $c = fn = null, Na = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return wh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var ey = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function jh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!ey[t.type] : e === "textarea";
  }
  function Qh(t, e, l, n) {
    Ca ? Da ? Da.push(n) : Da = [n] : Ca = n, e = ec(e, "onChange"), 0 < e.length && (l = new Ii(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Uu = null, Hu = null;
  function ly(t) {
    x_(t, 0);
  }
  function tf(t) {
    var e = Mu(t);
    if (zh(e)) return t;
  }
  function Zh(t, e) {
    if (t === "change") return e;
  }
  var Kh = !1;
  if (Gl) {
    var lr;
    if (Gl) {
      var nr = "oninput" in document;
      if (!nr) {
        var Jh = document.createElement("div");
        Jh.setAttribute("oninput", "return;"), nr = typeof Jh.oninput == "function";
      }
      lr = nr;
    } else lr = !1;
    Kh = lr && (!document.documentMode || 9 < document.documentMode);
  }
  function Fh() {
    Uu && (Uu.detachEvent("onpropertychange", kh), Hu = Uu = null);
  }
  function kh(t) {
    if (t.propertyName === "value" && tf(Hu)) {
      var e = [];
      Qh(
        e,
        Hu,
        t,
        Jc(t)
      ), Rh(ly, e);
    }
  }
  function ny(t, e, l) {
    t === "focusin" ? (Fh(), Uu = e, Hu = l, Uu.attachEvent("onpropertychange", kh)) : t === "focusout" && Fh();
  }
  function ay(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tf(Hu);
  }
  function uy(t, e) {
    if (t === "click") return tf(e);
  }
  function iy(t, e) {
    if (t === "input" || t === "change")
      return tf(e);
  }
  function fy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ge = typeof Object.is == "function" ? Object.is : fy;
  function Bu(t, e) {
    if (Ge(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!Yc.call(e, a) || !Ge(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function ar(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function $h(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Wh(t, e) {
    var l = $h(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = $h(l);
    }
  }
  function Ih(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ih(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Ph(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = ar(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = ar(t.document);
    }
    return e;
  }
  function ur(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var cy = Gl && "documentMode" in document && 11 >= document.documentMode, xa = null, ir = null, Yu = null, fr = !1;
  function t0(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    fr || xa == null || xa !== ar(n) || (n = xa, "selectionStart" in n && ur(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Yu && Bu(Yu, n) || (Yu = n, n = ec(ir, "onSelect"), 0 < n.length && (e = new Ii(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = xa)));
  }
  function Zn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ra = {
    animationend: Zn("Animation", "AnimationEnd"),
    animationiteration: Zn("Animation", "AnimationIteration"),
    animationstart: Zn("Animation", "AnimationStart"),
    transitionrun: Zn("Transition", "TransitionRun"),
    transitionstart: Zn("Transition", "TransitionStart"),
    transitioncancel: Zn("Transition", "TransitionCancel"),
    transitionend: Zn("Transition", "TransitionEnd")
  }, cr = {}, e0 = {};
  Gl && (e0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
  function Kn(t) {
    if (cr[t]) return cr[t];
    if (!Ra[t]) return t;
    var e = Ra[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in e0)
        return cr[t] = e[l];
    return t;
  }
  var l0 = Kn("animationend"), n0 = Kn("animationiteration"), a0 = Kn("animationstart"), ry = Kn("transitionrun"), sy = Kn("transitionstart"), oy = Kn("transitioncancel"), u0 = Kn("transitionend"), i0 = /* @__PURE__ */ new Map(), rr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  rr.push("scrollEnd");
  function hl(t, e) {
    i0.set(t, e), Qn(e, [t]);
  }
  var hy = 0;
  function Xl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = vl.identifierPrefix;
    var l = hy++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function f0(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = Ia;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function Vl(t, e) {
    return t = f0(t), e = f0(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ef = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, el = [], Ua = 0, sr = 0;
  function lf() {
    for (var t = Ua, e = sr = Ua = 0; e < t; ) {
      var l = el[e];
      el[e++] = null;
      var n = el[e];
      el[e++] = null;
      var a = el[e];
      el[e++] = null;
      var i = el[e];
      if (el[e++] = null, n !== null && a !== null) {
        var o = n.pending;
        o === null ? a.next = a : (a.next = o.next, o.next = a), n.pending = a;
      }
      i !== 0 && c0(l, a, i);
    }
  }
  function nf(t, e, l, n) {
    el[Ua++] = t, el[Ua++] = e, el[Ua++] = l, el[Ua++] = n, sr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function or(t, e, l, n) {
    return nf(t, e, l, n), af(t);
  }
  function Jn(t, e) {
    return nf(t, null, null, e), af(t);
  }
  function c0(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (a = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, a && e !== null && (a = 31 - we(l), t = i.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function af(t) {
    if (50 < ai)
      throw ai = 0, Ff = null, Error(c(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ha = {};
  function dy(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ze(t, e, l, n) {
    return new dy(t, e, l, n);
  }
  function hr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function jl(t, e) {
    var l = t.alternate;
    return l === null ? (l = ze(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function r0(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function uf(t, e, l, n, a, i) {
    var o = 0;
    if (n = t, typeof n == "function") hr(n) && (o = 1);
    else if (typeof n == "string")
      o = Xg(
        t,
        l,
        Tl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case ie:
          return t = ze(31, l, e, a), t.elementType = ie, t.lanes = i, t;
        case yt:
          return Fn(l.children, a, i, e);
        case ht:
          o = 8, a |= 24;
          break;
        case St:
          return t = ze(12, l, e, a | 2), t.elementType = St, t.lanes = i, t;
        case F:
          return t = ze(13, l, e, a), t.elementType = F, t.lanes = i, t;
        case W:
          return t = ze(19, l, e, a), t.elementType = W, t.lanes = i, t;
        case fe:
        case O:
          return t = a | 32, t = ze(30, l, e, t), t.elementType = O, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case rt:
                o = 10;
                break t;
              case At:
                o = 9;
                break t;
              case Q:
                o = 11;
                break t;
              case gt:
                o = 14;
                break t;
              case dt:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            c(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = ze(o, l, e, a), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function Fn(t, e, l, n) {
    return t = ze(7, t, n, e), t.lanes = l, t;
  }
  function dr(t, e, l) {
    return t = ze(6, t, null, e), t.lanes = l, t;
  }
  function s0(t) {
    var e = ze(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function _r(t, e, l) {
    return e = ze(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var o0 = /* @__PURE__ */ new WeakMap();
  function ll(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = o0.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: uh(e)
      }, o0.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: uh(e)
    };
  }
  var Ba = [], Ya = 0, ff = null, qu = 0, nl = [], al = 0, rn = null, El = 1, Ol = "";
  function Ql(t, e) {
    Ba[Ya++] = qu, Ba[Ya++] = ff, ff = t, qu = e;
  }
  function h0(t, e, l) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = rn, rn = t;
    var n = El;
    t = Ol;
    var a = 32 - we(n) - 1;
    n &= ~(1 << a), l += 1;
    var i = 32 - we(e) + a;
    if (30 < i) {
      var o = a - a % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, a -= o, El = 1 << 32 - we(e) + a | l << a | n, Ol = i + t;
    } else
      El = 1 << i | l << a | n, Ol = t;
  }
  function cf(t) {
    t.return !== null && (Ql(t, 1), h0(t, 1, 0));
  }
  function mr(t) {
    for (; t === ff; )
      ff = Ba[--Ya], Ba[Ya] = null, qu = Ba[--Ya], Ba[Ya] = null;
    for (; t === rn; )
      rn = nl[--al], nl[al] = null, Ol = nl[--al], nl[al] = null, El = nl[--al], nl[al] = null;
  }
  function d0(t, e) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = rn, El = e.id, Ol = e.overflow, rn = t;
  }
  var le = null, Yt = null, ct = !1, sn = null, ul = !1, vr = Error(c(519));
  function on(t) {
    var e = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wu(ll(e, t)), vr;
  }
  function _0(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[re] = t, e[Oe] = n, l) {
      case "dialog":
        ot("cancel", e), ot("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ot("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ii.length; l++)
          ot(ii[l], e);
        break;
      case "source":
        ot("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ot("error", e), ot("load", e);
        break;
      case "details":
        ot("toggle", e);
        break;
      case "input":
        ot("invalid", e), Ah(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        ot("invalid", e);
        break;
      case "textarea":
        ot("invalid", e), Ch(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || B_(e.textContent, l) ? (n.popover != null && (ot("beforetoggle", e), ot("toggle", e)), n.onScroll != null && ot("scroll", e), n.onScrollEnd != null && ot("scrollend", e), n.onClick != null && (e.onclick = bl), e = !0) : e = !1, e || on(t, !0);
  }
  function rf(t) {
    for (le = t.return; le; )
      switch (le.tag) {
        case 5:
        case 31:
        case 13:
          ul = !1;
          return;
        case 27:
        case 3:
          ul = !0;
          return;
        default:
          le = le.return;
      }
  }
  function qa(t) {
    if (t !== le) return !1;
    if (!ct) return rf(t), ct = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ks(t.type, t.memoizedProps)), l = !l), l && Yt && on(t), rf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Yt = t1(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Yt = t1(t);
    } else
      e === 27 ? (e = Yt, Mn(t.type) ? (t = eo, eo = null, Yt = t) : Yt = e) : Yt = le ? fl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function kn() {
    Yt = le = null, ct = !1;
  }
  function yr() {
    var t = sn;
    return t !== null && (Ce === null ? Ce = t : Ce.push.apply(
      Ce,
      t
    ), sn = null), t;
  }
  function wu(t) {
    sn === null ? sn = [t] : sn.push(t);
  }
  var gr = Sl(null), $n = null, Zl = null;
  function hn(t, e, l) {
    Bt(gr, e._currentValue), e._currentValue = l;
  }
  function Kl(t) {
    t._currentValue = gr.current, ce(gr);
  }
  function sf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function pr(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var o = a.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var m = i;
          i = a;
          for (var S = 0; S < e.length; S++)
            if (m.context === e[S]) {
              i.lanes |= l, m = i.alternate, m !== null && (m.lanes |= l), sf(
                i.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          i = m.next;
        }
      } else if (a.tag === 18) {
        if (o = a.return, o === null) throw Error(c(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), sf(o, l, t), o = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, o = a.alternate, o !== null && (o.lanes |= l), sf(
          a.return,
          l,
          t
        ), o = a.child, o = o !== null ? o.sibling : null) : o = a.child;
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (a = o.sibling, a !== null) {
            a.return = o.return, o = a;
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function Wn(t, e, l, n) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(c(387));
        if (o = o.memoizedProps, o !== null) {
          var m = a.type;
          Ge(a.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (a === Yi.current) {
        if (o = a.alternate, o === null) throw Error(c(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(cu) : t = [cu]);
      }
      a = a.return;
    }
    return t !== null && pr(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function of(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ge(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function In(t) {
    $n = t, Zl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function se(t) {
    return m0($n, t);
  }
  function hf(t, e) {
    return $n === null && In(t), m0(t, e);
  }
  function m0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Zl === null) {
      if (t === null) throw Error(c(308));
      Zl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Zl = Zl.next = e;
    return l;
  }
  var _y = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, my = _.unstable_scheduleCallback, vy = _.unstable_NormalPriority, kt = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Sr() {
    return {
      controller: new _y(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Lu(t) {
    t.refCount--, t.refCount === 0 && my(vy, function() {
      t.controller.abort();
    });
  }
  function v0(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Gu = null;
  function yy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Xu = null, Tr = 0, Pn = 0, wa = null;
  function gy(t, e) {
    if (Xu === null) {
      var l = Xu = [];
      Tr = 0, Pn = qs(), wa = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Tr++, e.then(y0, y0), e;
  }
  function y0() {
    if (--Tr === 0 && (Gu = null, Xu !== null)) {
      wa !== null && (wa.status = "fulfilled");
      var t = Xu;
      Xu = null, Pn = 0, wa = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function py(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++) (0, l[a])(e);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), n;
  }
  var g0 = I.S;
  I.S = function(t, e) {
    if (s_ = Ye(), typeof e == "object" && e !== null && typeof e.then == "function" && gy(t, e), Gu !== null)
      for (var l = lu; l !== null; )
        v0(l, Gu), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = lu; n !== null; )
        v0(n, l), n = n.next;
      if (Pn !== 0) {
        n = Gu, n === null && (n = Gu = []);
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    g0 !== null && g0(t, e);
  };
  var ta = Sl(null);
  function br() {
    var t = ta.current;
    return t !== null ? t : Ut.pooledCache;
  }
  function df(t, e) {
    e === null ? Bt(ta, ta.current) : Bt(ta, e.pool);
  }
  function p0() {
    var t = br();
    return t === null ? null : { parent: kt._currentValue, pool: t };
  }
  var La = Error(c(460)), Er = Error(c(474)), _f = Error(c(542)), mf = { then: function() {
  } };
  function S0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function T0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(bl, bl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, E0(t), t === void 0 && !("reason" in e) ? Error(c(600)) : t;
      default:
        if (typeof e.status == "string") e.then(bl, bl);
        else {
          if (t = Ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(c(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, E0(t), t;
        }
        throw la = e, La;
    }
  }
  function ea(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (la = l, La) : l;
    }
  }
  var la = null;
  function b0() {
    if (la === null) throw Error(c(459));
    var t = la;
    return la = null, t;
  }
  function E0(t) {
    if (t === La || t === _f)
      throw Error(c(483));
  }
  var Ga = null, Vu = 0;
  function vf(t) {
    var e = Vu;
    return Vu += 1, Ga === null && (Ga = []), T0(Ga, t, e);
  }
  function dn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function yf(t, e) {
    throw e.$$typeof === X ? Error(c(525)) : (t = Object.prototype.toString.call(e), Error(
      c(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function O0(t) {
    function e(A, E) {
      if (t) {
        var D = A.deletions;
        D === null ? (A.deletions = [E], A.flags |= 16) : D.push(E);
      }
    }
    function l(A, E) {
      if (!t) return null;
      for (; E !== null; )
        e(A, E), E = E.sibling;
      return null;
    }
    function n(A) {
      for (var E = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? E.set(A.index, A) : E.set(A.key, A), A = A.sibling;
      return E;
    }
    function a(A, E) {
      return A = jl(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, D) {
      return A.index = D, t ? (D = A.alternate, D !== null ? (D = D.index, D < E ? (A.flags |= 2, E) : D) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, E, D, H) {
      return E === null || E.tag !== 6 ? (E = dr(D, A.mode, H), E.return = A, E) : (E = a(E, D), E.return = A, E);
    }
    function S(A, E, D, H) {
      var k = D.type;
      return k === yt ? (A = x(
        A,
        E,
        D.props.children,
        H,
        D.key
      ), dn(A, D), A) : E !== null && (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === dt && ea(k) === E.type) ? (E = a(E, D.props), dn(E, D), E.return = A, E) : (E = uf(
        D.type,
        D.key,
        D.props,
        null,
        A.mode,
        H
      ), dn(E, D), E.return = A, E);
    }
    function M(A, E, D, H) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== D.containerInfo || E.stateNode.implementation !== D.implementation ? (E = _r(D, A.mode, H), E.return = A, E) : (E = a(E, D.children || []), E.return = A, E);
    }
    function x(A, E, D, H, k) {
      return E === null || E.tag !== 7 ? (E = Fn(
        D,
        A.mode,
        H,
        k
      ), E.return = A, E) : (E = a(E, D), E.return = A, E);
    }
    function B(A, E, D) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = dr(
          "" + E,
          A.mode,
          D
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Z:
            return D = uf(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              D
            ), dn(D, E), D.return = A, D;
          case tt:
            return E = _r(
              E,
              A.mode,
              D
            ), E.return = A, E;
          case dt:
            return E = ea(E), B(A, E, D);
        }
        if (Ot(E) || lt(E))
          return E = Fn(
            E,
            A.mode,
            D,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return B(A, vf(E), D);
        if (E.$$typeof === rt)
          return B(
            A,
            hf(A, E),
            D
          );
        yf(A, E);
      }
      return null;
    }
    function z(A, E, D, H) {
      var k = E !== null ? E.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return k !== null ? null : m(A, E, "" + D, H);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Z:
            return D.key === k ? S(A, E, D, H) : null;
          case tt:
            return D.key === k ? M(A, E, D, H) : null;
          case dt:
            return D = ea(D), z(A, E, D, H);
        }
        if (Ot(D) || lt(D))
          return k !== null ? null : x(A, E, D, H, null);
        if (typeof D.then == "function")
          return z(
            A,
            E,
            vf(D),
            H
          );
        if (D.$$typeof === rt)
          return z(
            A,
            E,
            hf(A, D),
            H
          );
        yf(A, D);
      }
      return null;
    }
    function N(A, E, D, H, k) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(D) || null, m(E, A, "" + H, k);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Z:
            return A = A.get(
              H.key === null ? D : H.key
            ) || null, S(E, A, H, k);
          case tt:
            return A = A.get(
              H.key === null ? D : H.key
            ) || null, M(E, A, H, k);
          case dt:
            return H = ea(H), N(
              A,
              E,
              D,
              H,
              k
            );
        }
        if (Ot(H) || lt(H))
          return A = A.get(D) || null, x(E, A, H, k, null);
        if (typeof H.then == "function")
          return N(
            A,
            E,
            D,
            vf(H),
            k
          );
        if (H.$$typeof === rt)
          return N(
            A,
            E,
            D,
            hf(E, H),
            k
          );
        yf(E, H);
      }
      return null;
    }
    function K(A, E, D, H) {
      for (var k = null, mt = null, P = E, nt = E = 0, It = null; P !== null && nt < D.length; nt++) {
        P.index > nt ? (It = P, P = null) : It = P.sibling;
        var pt = z(
          A,
          P,
          D[nt],
          H
        );
        if (pt === null) {
          P === null && (P = It);
          break;
        }
        t && P && pt.alternate === null && e(A, P), E = i(pt, E, nt), mt === null ? k = pt : mt.sibling = pt, mt = pt, P = It;
      }
      if (nt === D.length)
        return l(A, P), ct && Ql(A, nt), k;
      if (P === null) {
        for (; nt < D.length; nt++)
          P = B(A, D[nt], H), P !== null && (E = i(
            P,
            E,
            nt
          ), mt === null ? k = P : mt.sibling = P, mt = P);
        return ct && Ql(A, nt), k;
      }
      for (P = n(P); nt < D.length; nt++)
        It = N(
          P,
          A,
          nt,
          D[nt],
          H
        ), It !== null && (t && (pt = It.alternate, pt !== null && P.delete(pt.key === null ? nt : pt.key)), E = i(
          It,
          E,
          nt
        ), mt === null ? k = It : mt.sibling = It, mt = It);
      return t && P.forEach(function(Rn) {
        return e(A, Rn);
      }), ct && Ql(A, nt), k;
    }
    function $(A, E, D, H) {
      if (D == null) throw Error(c(151));
      for (var k = null, mt = null, P = E, nt = E = 0, It = null, pt = D.next(); P !== null && !pt.done; nt++, pt = D.next()) {
        P.index > nt ? (It = P, P = null) : It = P.sibling;
        var Rn = z(A, P, pt.value, H);
        if (Rn === null) {
          P === null && (P = It);
          break;
        }
        t && P && Rn.alternate === null && e(A, P), E = i(Rn, E, nt), mt === null ? k = Rn : mt.sibling = Rn, mt = Rn, P = It;
      }
      if (pt.done)
        return l(A, P), ct && Ql(A, nt), k;
      if (P === null) {
        for (; !pt.done; nt++, pt = D.next())
          pt = B(A, pt.value, H), pt !== null && (E = i(pt, E, nt), mt === null ? k = pt : mt.sibling = pt, mt = pt);
        return ct && Ql(A, nt), k;
      }
      for (P = n(P); !pt.done; nt++, pt = D.next())
        pt = N(P, A, nt, pt.value, H), pt !== null && (t && (It = pt.alternate, It !== null && P.delete(
          It.key === null ? nt : It.key
        )), E = i(pt, E, nt), mt === null ? k = pt : mt.sibling = pt, mt = pt);
      return t && P.forEach(function(Pg) {
        return e(A, Pg);
      }), ct && Ql(A, nt), k;
    }
    function ft(A, E, D, H) {
      if (typeof D == "object" && D !== null && D.type === yt && D.key === null && D.props.ref === void 0 && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Z:
            t: {
              for (var k = D.key; E !== null; ) {
                if (E.key === k) {
                  if (k = D.type, k === yt) {
                    if (E.tag === 7) {
                      l(
                        A,
                        E.sibling
                      ), H = a(
                        E,
                        D.props.children
                      ), dn(H, D), H.return = A, A = H;
                      break t;
                    }
                  } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === dt && ea(k) === E.type) {
                    l(
                      A,
                      E.sibling
                    ), H = a(E, D.props), dn(H, D), H.return = A, A = H;
                    break t;
                  }
                  l(A, E);
                  break;
                } else e(A, E);
                E = E.sibling;
              }
              D.type === yt ? (H = Fn(
                D.props.children,
                A.mode,
                H,
                D.key
              ), dn(H, D), H.return = A, A = H) : (H = uf(
                D.type,
                D.key,
                D.props,
                null,
                A.mode,
                H
              ), dn(H, D), H.return = A, A = H);
            }
            return o(A);
          case tt:
            t: {
              for (k = D.key; E !== null; ) {
                if (E.key === k)
                  if (E.tag === 4 && E.stateNode.containerInfo === D.containerInfo && E.stateNode.implementation === D.implementation) {
                    l(
                      A,
                      E.sibling
                    ), H = a(E, D.children || []), H.return = A, A = H;
                    break t;
                  } else {
                    l(A, E);
                    break;
                  }
                else e(A, E);
                E = E.sibling;
              }
              H = _r(D, A.mode, H), H.return = A, A = H;
            }
            return o(A);
          case dt:
            return D = ea(D), ft(
              A,
              E,
              D,
              H
            );
        }
        if (Ot(D))
          return K(
            A,
            E,
            D,
            H
          );
        if (lt(D)) {
          if (k = lt(D), typeof k != "function") throw Error(c(150));
          return D = k.call(D), $(
            A,
            E,
            D,
            H
          );
        }
        if (typeof D.then == "function")
          return ft(
            A,
            E,
            vf(D),
            H
          );
        if (D.$$typeof === rt)
          return ft(
            A,
            E,
            hf(A, D),
            H
          );
        yf(A, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D, E !== null && E.tag === 6 ? (l(A, E.sibling), H = a(E, D), H.return = A, A = H) : (l(A, E), H = dr(D, A.mode, H), H.return = A, A = H), o(A)) : l(A, E);
    }
    return function(A, E, D, H) {
      try {
        Vu = 0;
        var k = ft(
          A,
          E,
          D,
          H
        );
        return Ga = null, k;
      } catch (P) {
        if (P === La || P === _f) throw P;
        var mt = ze(29, P, null, A.mode);
        return mt.lanes = H, mt.return = A, mt;
      } finally {
      }
    };
  }
  var na = O0(!0), z0 = O0(!1), _n = !1;
  function Or(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function zr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function mn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function vn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (zt & 2) !== 0) {
      var a = n.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = af(t), c0(t, null, l), e;
    }
    return nf(t, n, e, l), af(t);
  }
  function ju(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, hh(t, l);
    }
  }
  function Ar(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var a = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? a = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? a = i = e : i = i.next = e;
      } else a = i = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Mr = !1;
  function Qu() {
    if (Mr) {
      var t = wa;
      if (t !== null) throw t;
    }
  }
  function Zu(t, e, l, n) {
    Mr = !1;
    var a = t.updateQueue;
    _n = !1;
    var i = a.firstBaseUpdate, o = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var S = m, M = S.next;
      S.next = null, o === null ? i = M : o.next = M, o = S;
      var x = t.alternate;
      x !== null && (x = x.updateQueue, m = x.lastBaseUpdate, m !== o && (m === null ? x.firstBaseUpdate = M : m.next = M, x.lastBaseUpdate = S));
    }
    if (i !== null) {
      var B = a.baseState;
      o = 0, x = M = S = null, m = i;
      do {
        var z = m.lane & -536870913, N = z !== m.lane;
        if (N ? (_t & z) === z : (n & z) === z) {
          z !== 0 && z === Pn && (Mr = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, $ = m;
            z = e;
            var ft = l;
            switch ($.tag) {
              case 1:
                if (K = $.payload, typeof K == "function") {
                  B = K.call(ft, B, z);
                  break t;
                }
                B = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = $.payload, z = typeof K == "function" ? K.call(ft, B, z) : K, z == null) break t;
                B = Y({}, B, z);
                break t;
              case 2:
                _n = !0;
            }
          }
          z = m.callback, z !== null && (t.flags |= 64, N && (t.flags |= 8192), N = a.callbacks, N === null ? a.callbacks = [z] : N.push(z));
        } else
          N = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, x === null ? (M = x = N, S = B) : x = x.next = N, o |= z;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null)
            break;
          N = m, m = N.next, N.next = null, a.lastBaseUpdate = N, a.shared.pending = null;
        }
      } while (!0);
      x === null && (S = B), a.baseState = S, a.firstBaseUpdate = M, a.lastBaseUpdate = x, i === null && (a.shared.lanes = 0), En |= o, t.lanes = o, t.memoizedState = B;
    }
  }
  function A0(t, e) {
    if (typeof t != "function")
      throw Error(c(191, t));
    t.call(e);
  }
  function M0(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        A0(l[t], e);
  }
  var yn = Sl(null), gf = Sl(0);
  function C0(t, e) {
    t = Wl, Bt(gf, t), Bt(yn, e), Wl = t | e.baseLanes;
  }
  function Cr() {
    Bt(gf, Wl), Bt(yn, yn.current);
  }
  function Dr() {
    Wl = gf.current, ce(yn), ce(gf);
  }
  var oe = Sl(null), ye = null;
  function gn(t) {
    var e = t.alternate;
    Bt(he, he.current & 1), Bt(oe, t), ye === null && (e === null || yn.current !== null || e.memoizedState !== null) && (ye = t);
  }
  function Nr(t) {
    Bt(he, he.current), Bt(oe, t), ye === null && (ye = t);
  }
  function D0(t) {
    t.tag === 22 ? (Bt(he, he.current), Bt(oe, t), ye === null && (ye = t)) : pn();
  }
  function pn() {
    Bt(he, he.current), Bt(oe, oe.current);
  }
  function Xe(t) {
    ce(oe), ye === t && (ye = null), ce(he);
  }
  var he = Sl(0);
  function Ku(t, e) {
    Bt(oe, oe.current), Bt(he, e);
  }
  function xr(t) {
    ce(he), ce(oe), ye === t && (ye = null);
  }
  function pf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ps(l) || to(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Jl = 0, it = null, xt = null, $t = null, Sf = !1, Xa = !1, aa = !1, Tf = 0, Ju = 0, Va = null, Sy = 0;
  function Qt() {
    throw Error(c(321));
  }
  function Rr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ge(t[l], e[l])) return !1;
    return !0;
  }
  function Ur(t, e, l, n, a, i) {
    return Jl = i, it = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, I.H = t === null || t.memoizedState === null ? hd : dd, aa = !1, i = l(n, a), aa = !1, Xa && (i = x0(
      e,
      l,
      n,
      a
    )), N0(t), i;
  }
  function N0(t) {
    I.H = Cf;
    var e = xt !== null && xt.next !== null;
    if (Jl = 0, $t = xt = it = null, Sf = !1, Ju = 0, Va = null, e) throw Error(c(300));
    t === null || Wt || (t = t.dependencies, t !== null && of(t) && (Wt = !0));
  }
  function x0(t, e, l, n) {
    it = t;
    var a = 0;
    do {
      if (Xa && (Va = null), Ju = 0, Xa = !1, 25 <= a) throw Error(c(301));
      if (a += 1, $t = xt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      I.H = Cy, i = e(l, n);
    } while (Xa);
    return i;
  }
  function Ty() {
    var t = I.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Fu(e) : e, t = t.useState()[0], (xt !== null ? xt.memoizedState : null) !== t && (it.flags |= 1024), e;
  }
  function Hr() {
    var t = Tf !== 0;
    return Tf = 0, t;
  }
  function Br(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Yr(t) {
    if (Sf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Sf = !1;
    }
    Jl = 0, $t = xt = it = null, Xa = !1, Ju = Tf = 0, Va = null;
  }
  function Te() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $t === null ? it.memoizedState = $t = t : $t = $t.next = t, $t;
  }
  function Jt() {
    if (xt === null) {
      var t = it.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = xt.next;
    var e = $t === null ? it.memoizedState : $t.next;
    if (e !== null)
      $t = e, xt = t;
    else {
      if (t === null)
        throw it.alternate === null ? Error(c(467)) : Error(c(310));
      xt = t, t = {
        memoizedState: xt.memoizedState,
        baseState: xt.baseState,
        baseQueue: xt.baseQueue,
        queue: xt.queue,
        next: null
      }, $t === null ? it.memoizedState = $t = t : $t = $t.next = t;
    }
    return $t;
  }
  function bf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fu(t) {
    var e = Ju;
    return Ju += 1, Va === null && (Va = []), t = T0(Va, t, e), e = it, ($t === null ? e.memoizedState : $t.next) === null && (e = e.alternate, I.H = e === null || e.memoizedState === null ? hd : dd), t;
  }
  function Ef(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fu(t);
      if (t.$$typeof === G) return;
      if (t.$$typeof === rt) return se(t);
    }
    throw Error(c(438, String(t)));
  }
  function qr(t) {
    var e = null, l = it.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = it.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bf(), it.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = pl;
    return e.index++, l;
  }
  function Fl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Of(t) {
    var e = Jt();
    return wr(e, xt, t);
  }
  function wr(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var o = a.next;
        a.next = i.next, i.next = o;
      }
      e.baseQueue = a = i, n.pending = null;
    }
    if (i = t.baseState, a === null) t.memoizedState = i;
    else {
      e = a.next;
      var m = o = null, S = null, M = e, x = !1;
      do {
        var B = M.lane & -536870913;
        if (B !== M.lane ? (_t & B) === B : (Jl & B) === B) {
          var z = M.revertLane;
          if (z === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), B === Pn && (x = !0);
          else if ((Jl & z) === z) {
            M = M.next, z === Pn && (x = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, S === null ? (m = S = B, o = i) : S = S.next = B, it.lanes |= z, En |= z;
          B = M.action, aa && l(i, B), i = M.hasEagerState ? M.eagerState : l(i, B);
        } else
          z = {
            lane: B,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, S === null ? (m = S = z, o = i) : S = S.next = z, it.lanes |= B, En |= B;
        M = M.next;
      } while (M !== null && M !== e);
      if (S === null ? o = i : S.next = m, !Ge(i, t.memoizedState) && (Wt = !0, x && (l = wa, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = S, n.lastRenderedState = i;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Lr(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, i = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = a = a.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== a);
      Ge(i, e.memoizedState) || (Wt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function R0(t, e, l) {
    var n = it, a = Jt(), i = ct;
    if (i) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = e();
    var o = !Ge(
      (xt || a).memoizedState,
      l
    );
    if (o && (a.memoizedState = l, Wt = !0), a = a.queue, Vr(B0.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || o || $t !== null && ($t.memoizedState.tag & 1) !== 0, ja(
      t ? 9 : 8,
      { destroy: void 0 },
      H0.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Ut === null) throw Error(c(349));
      i || (Jl & 127) !== 0 || U0(n, e, l);
    }
    return l;
  }
  function U0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = it.updateQueue, e === null ? (e = bf(), it.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function H0(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Y0(e) && q0(t);
  }
  function B0(t, e, l) {
    return l(function() {
      Y0(e) && q0(t);
    });
  }
  function Y0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ge(t, l);
    } catch {
      return !0;
    }
  }
  function q0(t) {
    var e = Jn(t, 2);
    e !== null && De(e, t, 2);
  }
  function Gr(t) {
    var e = Te();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), aa) {
        un(!0);
        try {
          l();
        } finally {
          un(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fl,
      lastRenderedState: t
    }, e;
  }
  function w0(t, e, l, n) {
    return t.baseState = l, wr(
      t,
      xt,
      typeof n == "function" ? n : Fl
    );
  }
  function by(t, e, l, n, a) {
    if (Mf(t)) throw Error(c(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          i.listeners.push(o);
        }
      };
      I.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, L0(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function L0(t, e) {
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var i = I.T, o = {};
      o.types = i !== null ? i.types : null, I.T = o;
      try {
        var m = l(a, n), S = I.S;
        S !== null && S(o, m), G0(t, e, m);
      } catch (M) {
        Xr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), I.T = i;
      }
    } else
      try {
        i = l(a, n), G0(t, e, i);
      } catch (M) {
        Xr(t, e, M);
      }
  }
  function G0(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        X0(t, e, n);
      },
      function(n) {
        return Xr(t, e, n);
      }
    ) : X0(t, e, l);
  }
  function X0(t, e, l) {
    e.status = "fulfilled", e.value = l, V0(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, L0(t, l)));
  }
  function Xr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, V0(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function V0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function j0(t, e) {
    return e;
  }
  function Q0(t, e) {
    if (ct) {
      var l = Ut.formState;
      if (l !== null) {
        t: {
          var n = it;
          if (ct) {
            if (Yt) {
              e: {
                for (var a = Yt, i = ul; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break e;
                  }
                  if (a = fl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                i = a.data, a = i === "F!" || i === "F" ? a : null;
              }
              if (a) {
                Yt = fl(
                  a.nextSibling
                ), n = a.data === "F!";
                break t;
              }
            }
            on(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = Te(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: j0,
      lastRenderedState: e
    }, l.queue = n, l = rd.bind(
      null,
      it,
      n
    ), n.dispatch = l, n = Gr(!1), i = Jr.bind(
      null,
      it,
      !1,
      n.queue
    ), n = Te(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, l = by.bind(
      null,
      it,
      a,
      i,
      l
    ), a.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Z0(t) {
    var e = Jt();
    return K0(e, xt, t);
  }
  function K0(t, e, l) {
    if (e = wr(
      t,
      e,
      j0
    )[0], t = Of(Fl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Fu(e);
      } catch (o) {
        throw o === La ? _f : o;
      }
    else n = e;
    e = Jt();
    var a = e.queue, i = a.dispatch;
    return l !== e.memoizedState && (it.flags |= 2048, ja(
      9,
      { destroy: void 0 },
      Ey.bind(null, a, l),
      null
    )), [n, i, t];
  }
  function Ey(t, e) {
    t.action = e;
  }
  function J0(t) {
    var e = Jt(), l = xt;
    if (l !== null)
      return K0(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function ja(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = it.updateQueue, e === null && (e = bf(), it.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function F0() {
    return Jt().memoizedState;
  }
  function zf(t, e, l, n) {
    var a = Te();
    it.flags |= t, a.memoizedState = ja(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Af(t, e, l, n) {
    var a = Jt();
    n = n === void 0 ? null : n;
    var i = a.memoizedState.inst;
    xt !== null && n !== null && Rr(n, xt.memoizedState.deps) ? a.memoizedState = ja(e, i, l, n) : (it.flags |= t, a.memoizedState = ja(
      1 | e,
      i,
      l,
      n
    ));
  }
  function k0(t, e) {
    zf(8390656, 8, t, e);
  }
  function Vr(t, e) {
    Af(2048, 8, t, e);
  }
  function Oy(t) {
    it.flags |= 4;
    var e = it.updateQueue;
    if (e === null)
      e = bf(), it.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function $0(t) {
    var e = Jt().memoizedState;
    return Oy({ ref: e, nextImpl: t }), function() {
      if ((zt & 2) !== 0) throw Error(c(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function W0(t, e) {
    return Af(4, 2, t, e);
  }
  function I0(t, e) {
    return Af(4, 4, t, e);
  }
  function P0(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function td(t, e, l) {
    l = l != null ? l.concat([t]) : null, Af(4, 4, P0.bind(null, e, t), l);
  }
  function jr() {
  }
  function ed(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Rr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function ld(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Rr(e, n[1]))
      return n[0];
    if (n = t(), aa) {
      un(!0);
      try {
        t();
      } finally {
        un(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Qr(t, e, l) {
    return l === void 0 || (Jl & 1073741824) !== 0 && (_t & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = h_(), it.lanes |= t, En |= t, l);
  }
  function nd(t, e, l, n) {
    return Ge(l, e) ? l : yn.current !== null ? (t = Qr(t, l, n), Ge(t, e) || (Wt = !0), t) : (Jl & 106) === 0 || (Jl & 1073741824) !== 0 && (_t & 261930) === 0 ? (Wt = !0, t.memoizedState = l) : (t = h_(), it.lanes |= t, En |= t, e);
  }
  function ad(t, e, l, n, a) {
    var i = at.p;
    at.p = i !== 0 && 8 > i ? i : 8;
    var o = I.T, m = {};
    m.types = o !== null ? o.types : null, I.T = m, Jr(t, !1, e, l);
    try {
      var S = a(), M = I.S;
      if (M !== null && M(m, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var x = py(
          S,
          n
        );
        ku(
          t,
          e,
          x,
          Ze(t)
        );
      } else
        ku(
          t,
          e,
          n,
          Ze(t)
        );
    } catch (B) {
      ku(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: B },
        Ze()
      );
    } finally {
      at.p = i, o !== null && m.types !== null && (o.types = m.types), I.T = o;
    }
  }
  function zy() {
  }
  function Zr(t, e, l, n) {
    if (t.tag !== 5) throw Error(c(476));
    var a = ud(t).queue;
    ad(
      t,
      a,
      e,
      ql,
      l === null ? zy : function() {
        return id(t), l(n);
      }
    );
  }
  function ud(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ql,
      baseState: ql,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: ql
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function id(t) {
    var e = ud(t);
    e.next === null && (e = t.alternate.memoizedState), ku(
      t,
      e.next.queue,
      {},
      Ze()
    );
  }
  function Kr() {
    return se(cu);
  }
  function fd() {
    return Jt().memoizedState;
  }
  function cd() {
    return Jt().memoizedState;
  }
  function Ay(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ze();
          t = mn(l);
          var n = vn(e, t, l);
          n !== null && (De(n, e, l), ju(n, e, l)), e = { cache: Sr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function My(t, e, l) {
    var n = Ze();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t) ? sd(e, l) : (l = or(t, e, l, n), l !== null && (De(l, t, n), od(l, e, n)));
  }
  function rd(t, e, l) {
    var n = Ze();
    ku(t, e, l, n);
  }
  function ku(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Mf(t)) sd(e, a);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (a.hasEagerState = !0, a.eagerState = m, Ge(m, o))
            return nf(t, e, a, 0), Ut === null && lf(), !1;
        } catch {
        } finally {
        }
      if (l = or(t, e, a, n), l !== null)
        return De(l, t, n), od(l, e, n), !0;
    }
    return !1;
  }
  function Jr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: qs(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t)) {
      if (e) throw Error(c(479));
    } else
      e = or(
        t,
        l,
        n,
        2
      ), e !== null && De(e, t, 2);
  }
  function Mf(t) {
    var e = t.alternate;
    return t === it || e !== null && e === it;
  }
  function sd(t, e) {
    Xa = Sf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function od(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, hh(t, l);
    }
  }
  var Cf = {
    readContext: se,
    use: Ef,
    useCallback: Qt,
    useContext: Qt,
    useEffect: Qt,
    useImperativeHandle: Qt,
    useLayoutEffect: Qt,
    useInsertionEffect: Qt,
    useMemo: Qt,
    useReducer: Qt,
    useRef: Qt,
    useState: Qt,
    useDebugValue: Qt,
    useDeferredValue: Qt,
    useTransition: Qt,
    useSyncExternalStore: Qt,
    useId: Qt,
    useHostTransitionStatus: Qt,
    useFormState: Qt,
    useActionState: Qt,
    useOptimistic: Qt,
    useMemoCache: Qt,
    useCacheRefresh: Qt,
    useEffectEvent: Qt
  }, hd = {
    readContext: se,
    use: Ef,
    useCallback: function(t, e) {
      return Te().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: se,
    useEffect: k0,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, zf(
        4194308,
        4,
        P0.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return zf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      zf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Te();
      e = e === void 0 ? null : e;
      var n = t();
      if (aa) {
        un(!0);
        try {
          t();
        } finally {
          un(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = Te();
      if (l !== void 0) {
        var a = l(e);
        if (aa) {
          un(!0);
          try {
            l(e);
          } finally {
            un(!1);
          }
        }
      } else a = e;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = My.bind(
        null,
        it,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Te();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Gr(t);
      var e = t.queue, l = rd.bind(null, it, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: jr,
    useDeferredValue: function(t, e) {
      var l = Te();
      return Qr(l, t, e);
    },
    useTransition: function() {
      var t = Gr(!1);
      return t = ad.bind(
        null,
        it,
        t.queue,
        !0,
        !1
      ), Te().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = it, a = Te();
      if (ct) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = e(), Ut === null)
          throw Error(c(349));
        (_t & 127) !== 0 || U0(n, e, l);
      }
      a.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return a.queue = i, k0(B0.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, ja(
        9,
        { destroy: void 0 },
        H0.bind(
          null,
          n,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Te(), e = Ut.identifierPrefix;
      if (ct) {
        var l = Ol, n = El;
        l = (n & ~(1 << 32 - we(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Tf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Sy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Kr,
    useFormState: Q0,
    useActionState: Q0,
    useOptimistic: function(t) {
      var e = Te();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Jr.bind(
        null,
        it,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: qr,
    useCacheRefresh: function() {
      return Te().memoizedState = Ay.bind(
        null,
        it
      );
    },
    useEffectEvent: function(t) {
      var e = Te(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((zt & 2) !== 0)
          throw Error(c(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, dd = {
    readContext: se,
    use: Ef,
    useCallback: ed,
    useContext: se,
    useEffect: Vr,
    useImperativeHandle: td,
    useInsertionEffect: W0,
    useLayoutEffect: I0,
    useMemo: ld,
    useReducer: Of,
    useRef: F0,
    useState: function() {
      return Of(Fl);
    },
    useDebugValue: jr,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return nd(
        l,
        xt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Of(Fl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Fu(t),
        e
      ];
    },
    useSyncExternalStore: R0,
    useId: fd,
    useHostTransitionStatus: Kr,
    useFormState: Z0,
    useActionState: Z0,
    useOptimistic: function(t, e) {
      var l = Jt();
      return w0(l, xt, t, e);
    },
    useMemoCache: qr,
    useCacheRefresh: cd,
    useEffectEvent: $0
  }, Cy = {
    readContext: se,
    use: Ef,
    useCallback: ed,
    useContext: se,
    useEffect: Vr,
    useImperativeHandle: td,
    useInsertionEffect: W0,
    useLayoutEffect: I0,
    useMemo: ld,
    useReducer: Lr,
    useRef: F0,
    useState: function() {
      return Lr(Fl);
    },
    useDebugValue: jr,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return xt === null ? Qr(l, t, e) : nd(
        l,
        xt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Lr(Fl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Fu(t),
        e
      ];
    },
    useSyncExternalStore: R0,
    useId: fd,
    useHostTransitionStatus: Kr,
    useFormState: J0,
    useActionState: J0,
    useOptimistic: function(t, e) {
      var l = Jt();
      return xt !== null ? w0(l, xt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: qr,
    useCacheRefresh: cd,
    useEffectEvent: $0
  };
  function Fr(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : Y({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var kr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Ze(), a = mn(n);
      a.payload = e, l != null && (a.callback = l), e = vn(t, a, n), e !== null && (De(e, t, n), ju(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Ze(), a = mn(n);
      a.tag = 1, a.payload = e, l != null && (a.callback = l), e = vn(t, a, n), e !== null && (De(e, t, n), ju(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ze(), n = mn(l);
      n.tag = 2, e != null && (n.callback = e), e = vn(t, n, l), e !== null && (De(e, t, l), ju(e, t, l));
    }
  };
  function _d(t, e, l, n, a, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !Bu(l, n) || !Bu(a, i) : !0;
  }
  function md(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && kr.enqueueReplaceState(e, e.state, null);
  }
  function ua(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = Y({}, l));
      for (var a in t)
        l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function vd(t) {
    ef(t);
  }
  function yd(t) {
    console.error(t);
  }
  function gd(t) {
    ef(t);
  }
  function Df(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function pd(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $r(t, e, l) {
    return l = mn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Df(t, e);
    }, l;
  }
  function Sd(t) {
    return t = mn(t), t.tag = 3, t;
  }
  function Td(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = n.value;
      t.payload = function() {
        return a(i);
      }, t.callback = function() {
        pd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      pd(e, l, n), typeof a != "function" && (On === null ? On = /* @__PURE__ */ new Set([this]) : On.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function Dy(t, e, l, n, a) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && Wn(
        e,
        l,
        a,
        !0
      ), l = oe.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ye === null ? $f() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Hs(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Hs(t, n, a)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return Hs(t, n, a), $f(), !1;
    }
    if (ct)
      return e = oe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== vr && (t = Error(c(422), { cause: n }), wu(ll(t, l)))) : (n !== vr && (e = Error(c(423), {
        cause: n
      }), wu(
        ll(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = ll(n, l), a = $r(
        t.stateNode,
        n,
        a
      ), Ar(t, a), Zt !== 4 && (Zt = 2)), !1;
    var i = Error(c(520), { cause: n });
    if (i = ll(i, l), ni === null ? ni = [i] : ni.push(i), Zt !== 4 && (Zt = 2), e === null) return !0;
    n = ll(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = $r(l.stateNode, n, t), Ar(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (On === null || !On.has(i))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = Sd(a), Td(
              a,
              t,
              l,
              n
            ), Ar(l, a), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Wr = Error(c(461)), Wt = !1;
  function te(t, e, l, n) {
    e.child = t === null ? z0(e, null, l, n) : na(
      e,
      t.child,
      l,
      n
    );
  }
  function bd(t, e, l, n, a) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var m in n)
        m !== "ref" && (o[m] = n[m]);
    } else o = n;
    return In(e), n = Ur(
      t,
      e,
      l,
      o,
      i,
      a
    ), m = Hr(), t !== null && !Wt ? (Br(t, e, a), kl(t, e, a)) : (ct && m && cf(e), e.flags |= 1, te(t, e, n, a), e.child);
  }
  function Ed(t, e, l, n, a) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !hr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Od(
        t,
        e,
        i,
        n,
        a
      )) : (t = uf(
        l.type,
        null,
        n,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !us(t, a)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Bu, l(o, n) && t.ref === e.ref)
        return kl(t, e, a);
    }
    return e.flags |= 1, t = jl(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Od(t, e, l, n, a) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Bu(i, n) && t.ref === e.ref)
        if (Wt = !1, e.pendingProps = n = i, us(t, a))
          (t.flags & 131072) !== 0 && (Wt = !0);
        else
          return e.lanes = t.lanes, kl(t, e, a);
    }
    return Ir(
      t,
      e,
      l,
      n,
      a
    );
  }
  function zd(t, e, l, n) {
    var a = n.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~i;
        } else n = 0, e.child = null;
        return Ad(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && df(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? C0(e, i) : Cr(), D0(e);
      else
        return n = e.lanes = 536870912, Ad(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (df(e, i.cachePool), C0(e, i), pn(), e.memoizedState = null) : (t !== null && df(e, null), Cr(), pn());
    return te(t, e, a, l), e.child;
  }
  function $u(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Ad(t, e, l, n, a) {
    var i = br();
    return i = i === null ? null : { parent: kt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && df(e, null), Cr(), D0(e), t !== null && Wn(t, e, n, !0), e.childLanes = a, null;
  }
  function Nf(t, e) {
    return e = xf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Md(t, e, l) {
    return na(e, t.child, null, l), t = Nf(e, e.pendingProps), t.flags |= 2, Xe(e), e.memoizedState = null, t;
  }
  function Ny(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ct) {
        if (n.mode === "hidden")
          return t = Nf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, $u(null, t);
        if (Nr(e), (t = Yt) ? (t = P_(
          t,
          ul
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rn !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = s0(t), l.return = e, e.child = l, le = e, Yt = null)) : t = null, t === null) throw on(e);
        return e.lanes = 536870912, null;
      }
      return Nf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Nr(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = Md(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(c(558));
      else if (Wt || Wn(t, e, l, !1), a = (l & t.childLanes) !== 0, Wt || a) {
        if (yn.current === null) {
          if (n = Ut, n !== null && (o = dh(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, Jn(t, o), De(n, t, o), Wr;
          $f();
        }
        e = Md(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Yt = fl(o.nextSibling), le = e, ct = !0, sn = null, ul = !1, t !== null && d0(e, t), e = Nf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = jl(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Qa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Ir(t, e, l, n, a) {
    return In(e), l = Ur(
      t,
      e,
      l,
      n,
      void 0,
      a
    ), n = Hr(), t !== null && !Wt ? (Br(t, e, a), kl(t, e, a)) : (ct && n && cf(e), e.flags |= 1, te(t, e, l, a), e.child);
  }
  function Cd(t, e, l, n, a, i) {
    return In(e), e.updateQueue = null, l = x0(
      e,
      n,
      l,
      a
    ), N0(t), n = Hr(), t !== null && !Wt ? (Br(t, e, i), kl(t, e, i)) : (ct && n && cf(e), e.flags |= 1, te(t, e, l, i), e.child);
  }
  function Dd(t, e, l, n, a) {
    if (In(e), e.stateNode === null) {
      var i = Ha, o = l.contextType;
      typeof o == "object" && o !== null && (i = se(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = kr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, Or(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? se(o) : Ha, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Fr(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && kr.enqueueReplaceState(i, i.state, null), Zu(e, n, i, a), Qu(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, S = ua(l, m);
      i.props = S;
      var M = i.context, x = l.contextType;
      o = Ha, typeof x == "object" && x !== null && (o = se(x));
      var B = l.getDerivedStateFromProps;
      x = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, x || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && md(
        e,
        i,
        n,
        o
      ), _n = !1;
      var z = e.memoizedState;
      i.state = z, Zu(e, n, i, a), Qu(), M = e.memoizedState, m || z !== M || _n ? (typeof B == "function" && (Fr(
        e,
        l,
        B,
        n
      ), M = e.memoizedState), (S = _n || _d(
        e,
        l,
        S,
        n,
        z,
        M,
        o
      )) ? (x || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = S) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, zr(t, e), o = e.memoizedProps, x = ua(l, o), i.props = x, B = e.pendingProps, z = i.context, M = l.contextType, S = Ha, typeof M == "object" && M !== null && (S = se(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== B || z !== S) && md(
        e,
        i,
        n,
        S
      ), _n = !1, z = e.memoizedState, i.state = z, Zu(e, n, i, a), Qu();
      var N = e.memoizedState;
      o !== B || z !== N || _n || t !== null && t.dependencies !== null && of(t.dependencies) ? (typeof m == "function" && (Fr(
        e,
        l,
        m,
        n
      ), N = e.memoizedState), (x = _n || _d(
        e,
        l,
        x,
        n,
        z,
        N,
        S
      ) || t !== null && t.dependencies !== null && of(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, N, S), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        N,
        S
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = N), i.props = n, i.state = N, i.context = S, n = x) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Qa(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = na(
      e,
      t.child,
      null,
      a
    ), e.child = na(
      e,
      null,
      l,
      a
    )) : te(t, e, l, a), e.memoizedState = i.state, t = e.child) : t = kl(
      t,
      e,
      a
    ), t;
  }
  function Nd(t, e, l, n) {
    return kn(), e.flags |= 256, te(t, e, l, n), e.child;
  }
  var Pr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ts(t) {
    return { baseLanes: t, cachePool: p0() };
  }
  function es(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Qe), t;
  }
  function xd(t, e, l) {
    var n = e.pendingProps, a = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (he.current & 2) !== 0), o && (a = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ct) {
        if (a ? gn(e) : pn(), (t = Yt) ? (t = P_(
          t,
          ul
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rn !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = s0(t), l.return = e, e.child = l, le = e, Yt = null)) : t = null, t === null) throw on(e);
        return to(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, a ? (pn(), a = e.mode, i = xf(
        { mode: "hidden", children: i },
        a
      ), n = Fn(
        n,
        a,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = ts(l), n.childLanes = es(
        t,
        o,
        l
      ), e.memoizedState = Pr, $u(null, n)) : (gn(e), ls(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var S = m.dehydrated;
      if (S !== null)
        return xy(
          t,
          e,
          i,
          o,
          n,
          S,
          m,
          l
        );
    }
    return a ? (pn(), a = n.fallback, i = e.mode, m = t.child, S = m.sibling, n = jl(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, S !== null ? a = jl(S, a) : (a = Fn(
      a,
      i,
      l,
      null
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, $u(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = ts(l) : (i = a.cachePool, i !== null ? (m = kt._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = p0(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: i
    }), n.memoizedState = a, n.childLanes = es(
      t,
      o,
      l
    ), e.memoizedState = Pr, $u(t.child, n)) : (gn(e), l = t.child, t = l.sibling, l = jl(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function ls(t, e) {
    return e = xf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function xf(t, e) {
    return t = ze(22, t, null, e), t.lanes = 0, t;
  }
  function Rf(t, e, l) {
    return na(e, t.child, null, l), t = ls(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function xy(t, e, l, n, a, i, o, m) {
    if (l)
      return e.flags & 256 ? (gn(e), e.flags &= -257, Rf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (pn(), e.child = t.child, e.flags |= 128, null) : (pn(), i = a.fallback, o = e.mode, a = xf(
        { mode: "visible", children: a.children },
        o
      ), i = Fn(
        i,
        o,
        m,
        null
      ), i.flags |= 2, a.return = e, i.return = e, a.sibling = i, e.child = a, na(e, t.child, null, m), a = e.child, a.memoizedState = ts(m), a.childLanes = es(
        t,
        n,
        m
      ), e.memoizedState = Pr, $u(null, a));
    if (gn(e), to(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var S = n.dgst;
      return n = S, n !== "" && (a = Error(c(419)), a.stack = "", a.digest = n, wu({ value: a, source: null, stack: null })), Rf(
        t,
        e,
        m
      );
    }
    if (Wt || Wn(t, e, m, !1), n = (m & t.childLanes) !== 0, Wt || n) {
      if (yn.current !== null)
        return Rf(
          t,
          e,
          m
        );
      if (n = Ut, n !== null && (a = dh(
        n,
        m
      ), a !== 0 && a !== o.retryLane))
        throw o.retryLane = a, Jn(t, a), De(n, t, a), Wr;
      return Ps(i) || $f(), Rf(
        t,
        e,
        m
      );
    }
    return Ps(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, Yt = fl(i.nextSibling), le = e, ct = !0, sn = null, ul = !1, t !== null && d0(e, t), e = ls(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function Rd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), sf(t.return, e, l);
  }
  function Ud(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && pf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Uf(t, e, l, n, a, i) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: a,
      treeForkCount: i
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = n, o.tail = l, o.tailMode = a, o.treeForkCount = i);
  }
  function ns(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function as(t, e, l) {
    var n = e.pendingProps, a = n.revealOrder, i = n.tail;
    n = n.children;
    var o = he.current;
    if (e.flags & 128)
      return Ku(e, o), null;
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Ku(e, o), a === "backwards" && t !== null ? (ns(t), te(t, e, n, l), ns(t)) : te(t, e, n, l), n = ct ? qu : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Rd(t, l, e);
        else if (t.tag === 19)
          Rd(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        l = Ud(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, ns(e)), Uf(
          e,
          !0,
          a,
          null,
          i,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && pf(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = l, l = a, a = t;
        }
        Uf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Uf(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Ud(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), Uf(
          e,
          !1,
          a,
          l,
          i,
          n
        );
    }
    return e.child;
  }
  function Hd(t, e, l) {
    var n = e.pendingProps;
    return hn(e, e.type, n.value), te(t, e, n.children, l), e.child;
  }
  function kl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), En |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Wn(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(c(153));
    if (e.child !== null) {
      for (t = e.child, l = jl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = jl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function us(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && of(t)));
  }
  function Ry(t, e, l) {
    switch (e.tag) {
      case 3:
        qi(e, e.stateNode.containerInfo), hn(e, kt, t.memoizedState.cache), kn();
        break;
      case 27:
      case 5:
        Rc(e);
        break;
      case 4:
        qi(e, e.stateNode.containerInfo);
        break;
      case 10:
        hn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Nr(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return gn(e), e.flags |= 128, null;
          n = Wn(
            t,
            e,
            l,
            !1
          );
          var a = e.child.childLanes;
          return n || (l & a) !== 0 ? xd(t, e, l) : (gn(e), t = kl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        gn(e);
        break;
      case 19:
        if (e.flags & 128)
          return as(
            t,
            e,
            l
          );
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (Wn(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), a) {
          if (n)
            return as(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Ku(e, he.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        hn(e, kt, t.memoizedState.cache);
    }
    return kl(t, e, l);
  }
  function Bd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Wt = !0;
      else {
        if (!us(t, l) && (e.flags & 128) === 0)
          return Wt = !1, Ry(
            t,
            e,
            l
          );
        Wt = (t.flags & 131072) !== 0;
      }
    else
      Wt = !1, ct && (e.flags & 1048576) !== 0 && h0(e, qu, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = ea(e.elementType), e.type = t, typeof t == "function")
            hr(t) ? (n = ua(t, n), e.tag = 1, e = Dd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Ir(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === Q) {
                e.tag = 11, e = bd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === gt) {
                e.tag = 14, e = Ed(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === rt) {
                e.tag = 10, e.type = t, e = Hd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = bt(t) || t, Error(c(306, e, ""));
          }
        }
        return e;
      case 0:
        return Ir(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, a = ua(
          n,
          e.pendingProps
        ), Dd(
          t,
          e,
          n,
          a,
          l
        );
      case 3:
        t: {
          if (qi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(c(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          a = i.element, zr(t, e), Zu(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, hn(e, kt, n), n !== i.cache && pr(
            e,
            [kt],
            l,
            !0
          ), Qu(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Nd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== a) {
              a = ll(
                Error(c(424)),
                e
              ), wu(a), e = Nd(
                t,
                e,
                n,
                l
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Yt = fl(t.firstChild), le = e, ct = !0, sn = null, ul = !0, l = z0(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (kn(), n === a) {
              e = kl(
                t,
                e,
                l
              );
              break t;
            }
            te(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Qa(t, e), t === null ? (l = i1(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ct || (e.stateNode = L_(
          e.type,
          e.pendingProps,
          nn.current,
          e
        )) : e.memoizedState = i1(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Rc(e), t === null && ct && (n = e.stateNode = l1(
          e.type,
          e.pendingProps,
          nn.current
        ), le = e, ul = !0, a = Yt, Mn(e.type) ? (eo = a, Yt = fl(n.firstChild)) : Yt = a), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Qa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ct && ((a = n = Yt) && (n = Ag(
          n,
          e.type,
          e.pendingProps,
          ul
        ), n !== null ? (e.stateNode = n, le = e, Yt = fl(n.firstChild), ul = !1, a = !0) : a = !1), a || on(e)), Rc(e), a = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Ks(a, i) ? n = null : o !== null && Ks(a, o) && (e.flags |= 32), e.memoizedState !== null && (a = Ur(
          t,
          e,
          Ty,
          null,
          null,
          l
        ), cu._currentValue = a), Qa(t, e), te(t, e, n, l), e.child;
      case 6:
        return t === null && ct && ((t = l = Yt) && (l = Mg(
          l,
          e.pendingProps,
          ul
        ), l !== null ? (e.stateNode = l, le = e, Yt = null, t = !0) : t = !1), t || on(e)), null;
      case 13:
        return xd(t, e, l);
      case 4:
        return qi(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = na(
          e,
          null,
          n,
          l
        ) : te(t, e, n, l), e.child;
      case 11:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Qa(t, e), te(t, e, n, l), e.child;
      case 8:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Hd(t, e, l);
      case 9:
        return a = e.type._context, n = e.pendingProps.children, In(e), a = se(a), n = n(a), e.flags |= 1, te(t, e, n, l), e.child;
      case 14:
        return Ed(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Od(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return as(t, e, l);
      case 31:
        return Ny(t, e, l);
      case 22:
        return zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return In(e), n = se(kt), t === null ? (a = br(), a === null && (a = Ut, i = Sr(), a.pooledCache = i, i.refCount++, i !== null && (a.pooledCacheLanes |= l), a = i), e.memoizedState = { parent: n, cache: a }, Or(e), hn(e, kt, a)) : ((t.lanes & l) !== 0 && (zr(t, e), Zu(e, null, null, l), Qu()), a = t.memoizedState, i = e.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), hn(e, kt, n)) : (n = i.cache, hn(e, kt, n), n !== a.cache && pr(
          e,
          [kt],
          l,
          !0
        ))), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ct && cf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Qa(t, e), te(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(c(156, e.tag));
  }
  function $l(t) {
    t.flags |= 4;
  }
  function is(t, e, l, n, a) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? s1(e, n) : s1(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (v_()) t.flags |= 8192;
        else
          throw la = mf, Er;
    } else t.flags &= -16777217;
  }
  function Yd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !o1(e))
      if (v_()) t.flags |= 8192;
      else
        throw la = mf, Er;
  }
  function Hf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? sh() : 536870912, t.lanes |= e, ka |= e);
  }
  function Wu(t, e) {
    if (!ct)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function Uy(t, e, l) {
    var n = e.pendingProps;
    switch (mr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Kl(kt), Ta(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (qa(e) ? $l(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, yr())), qt(e), null;
      case 26:
        var a = e.type, i = e.memoizedState;
        return t === null ? ($l(e), i !== null ? (qt(e), Yd(e, i)) : (qt(e), is(
          e,
          a,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? ($l(e), qt(e), Yd(e, i)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && $l(e), qt(e), is(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (wi(e), l = nn.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && $l(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Tl.current, qa(e) ? _0(e) : (t = l1(a, n, l), e.stateNode = t, $l(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (wi(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && $l(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Tl.current, qa(e))
            _0(e);
          else {
            var o = ci(
              nn.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    i = o.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof n.is == "string" ? o.createElement("select", {
                      is: n.is
                    }) : o.createElement("select"), n.multiple ? i.multiple = !0 : n.size && (i.size = n.size);
                    break;
                  default:
                    i = typeof n.is == "string" ? o.createElement(a, { is: n.is }) : o.createElement(a);
                }
            }
            i[re] = e, i[Oe] = n;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                i.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === e)
                  break t;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            e.stateNode = i;
            t: switch (_e(i, a, n), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && $l(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, is(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && $l(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(c(166));
          if (t = nn.current, qa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, a = le, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[re] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || B_(t.nodeValue, l)), t || on(e, !0);
          } else
            t = ci(t).createTextNode(
              n
            ), t[re] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = qa(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(c(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(557));
              t[re] = e;
            } else
              kn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Xe(e), e) : (Xe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(c(558));
        }
        return qt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = qa(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(c(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(c(317));
              a[re] = e;
            } else
              kn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), a = !1;
          } else
            a = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Xe(e), e) : (Xe(e), null);
        }
        return Xe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Hf(e, e.updateQueue), qt(e), null);
      case 4:
        return Ta(), t === null && Xs(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return Kl(e.type), qt(e), null;
      case 19:
        if (xr(e), n = e.memoizedState, n === null) return qt(e), null;
        if (a = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (a) Wu(n, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = pf(t), i !== null) {
                  for (e.flags |= 128, Wu(n, !1), t = i.updateQueue, e.updateQueue = t, Hf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    r0(l, t), l = l.sibling;
                  return Ku(
                    e,
                    he.current & 1 | 2
                  ), ct && Ql(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ye() > Kf && (e.flags |= 128, a = !0, Wu(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = pf(i), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Hf(e, t), Wu(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !ct)
                return qt(e), null;
            } else
              2 * Ye() - n.renderingStartTime > Kf && l !== 536870912 && (e.flags |= 128, a = !0, Wu(n, !1), e.lanes = 4194304);
          n.isBackwards ? (i.sibling = e.child, e.child = i) : (t = n.last, t !== null ? t.sibling = i : e.child = i, n.last = i);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ye(), t.sibling = null, i = he.current, i = a ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || ct ? Ku(e, i) : (l = i, Bt(oe, e), Bt(he, l), ye === null && (ye = e)), ct && Ql(e, n.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return Xe(e), Dr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && Hf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && ce(ta), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Kl(kt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(c(156, e.tag));
  }
  function Hy(t, e) {
    switch (mr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Kl(kt), Ta(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return wi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Xe(e), e.alternate === null)
            throw Error(c(340));
          kn();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Xe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(c(340));
          kn();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return xr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ta(), null;
      case 10:
        return Kl(e.type), null;
      case 22:
      case 23:
        return Xe(e), Dr(), t !== null && ce(ta), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Kl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qd(t, e) {
    switch (mr(e), e.tag) {
      case 3:
        Kl(kt), Ta();
        break;
      case 26:
      case 27:
      case 5:
        wi(e);
        break;
      case 4:
        Ta();
        break;
      case 31:
        e.memoizedState !== null && Xe(e);
        break;
      case 13:
        Xe(e);
        break;
      case 19:
        xr(e);
        break;
      case 10:
        Kl(e.type);
        break;
      case 22:
      case 23:
        Xe(e), Dr(), t !== null && ce(ta);
        break;
      case 24:
        Kl(kt);
    }
  }
  function Iu(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var i = l.create, o = l.inst;
            n = i(), o.destroy = n;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (m) {
      Dt(e, e.return, m);
    }
  }
  function Sn(t, e, l) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, m = o.destroy;
            if (m !== void 0) {
              o.destroy = void 0, a = e;
              var S = l, M = m;
              try {
                M();
              } catch (x) {
                Dt(
                  a,
                  S,
                  x
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (x) {
      Dt(e, e.return, x);
    }
  }
  function wd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        M0(e, l);
      } catch (n) {
        Dt(t, t.return, n);
      }
    }
  }
  function Ld(t, e, l) {
    l.props = ua(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Dt(t, e, n);
    }
  }
  function zl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, i = Xl(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== i) && (a.ref = K_(i)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new Ke(t);
              p(
                t.child,
                !1,
                Og,
                o,
                void 0,
                void 0
              ), t.stateNode = o;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (m) {
      Dt(t, e, m);
    }
  }
  function de(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Dt(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Dt(t, e, a);
        }
      else l.current = null;
  }
  function Bf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        I_(
          t.stateNode,
          e[l]
        );
  }
  function Gd(t) {
    for (var e = t.return; e !== null && (cs(e) && I_(t.stateNode, e.stateNode), !fs(e)); )
      e = e.return;
  }
  function Pu(t) {
    for (var e = t.return; e !== null && (cs(e) && zg(t.stateNode, e.stateNode), !fs(e)); )
      e = e.return;
  }
  function fs(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function cs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function rs(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function ss(t, e, l) {
    try {
      var n = t.stateNode;
      ig(n, t.type, l, e), n[Oe] = e;
    } catch (a) {
      Dt(t, t.return, a);
    }
  }
  function Xd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Mn(t.type) || t.tag === 4;
  }
  function os(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Xd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Mn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function hs(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = bl)), Bf(t, n), Et = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, Mn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (hs(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        hs(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Yf(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), Bf(t, n), Et = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, Mn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Yf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Yf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Vd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      _e(e, n, l), e[re] = t, e[Oe] = l;
    } catch (i) {
      Dt(t, t.return, i);
    }
  }
  var qf = !1, Ve = null;
  function jd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (qf = !0);
  }
  var Al = null;
  function Qd() {
    var t = Al;
    return Al = null, t;
  }
  var Ae = 0;
  function Za(t, e, l, n, a) {
    return Ae = 0, Zd(
      t.child,
      e,
      l,
      n,
      a
    );
  }
  function Zd(t, e, l, n, a) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var m = ks(o);
          n.push(m), m.view && (i = !0);
        } else
          i || ks(o).view && (i = !0);
        qf = !0, Q_(
          o,
          Ae === 0 ? e : e + "_" + Ae,
          l
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Zd(
        t.child,
        e,
        l,
        n,
        a
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Ml(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Z_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ml(
        t.child,
        e
      )), t = t.sibling;
  }
  function wf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (wf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(c(544));
          var l = e.name;
          e = Vl(e.default, e.share), e !== "none" && (Za(
            t,
            l,
            e,
            null,
            !1
          ) || Ml(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function ds(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, a = Xl(n, l), i = Vl(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Za(t, a, i, null, !1) ? (wf(t), l.paired || e || Pa(t, n.onEnter)) : Ml(t.child, !1) : wf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ds(t, e), t = t.sibling;
    else wf(t);
  }
  function _s(t) {
    if (Ve !== null && Ve.size !== 0) {
      var e = Ve;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var i = Vl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Za(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, a.paired = i, i.paired = a, Pa(t, l.onShare)) : Ml(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            _s(t);
          }
          t = t.sibling;
        }
    }
  }
  function ms(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Xl(e, t.stateNode), n = Ve !== null ? Ve.get(l) : void 0, a = Vl(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      a !== "none" && (Za(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Ve.delete(l), Pa(t, e.onShare)) : Pa(t, e.onExit) : Ml(t.child, !1)), Ve !== null && _s(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ms(t), t = t.sibling;
    else
      Ve !== null && _s(t);
  }
  function Kd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Xl(e, t.stateNode);
        e = Vl(e.default, e.update), t.flags &= -5, e !== "none" && Za(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Kd(t);
      t = t.sibling;
    }
  }
  function vs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Ml(t.child, !1));
          }
          vs(t);
        }
        t = t.sibling;
      }
  }
  function Lf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ml(t.child, !1), vs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Lf(t), t = t.sibling;
    else vs(t);
  }
  function Jd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ml(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Jd(t), t = t.sibling;
  }
  function ys(t, e, l, n, a, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var S = e.stateNode;
        if (i !== null && Ae < i.length) {
          var M = i[Ae], x = ks(S);
          (M.view || x.view) && (m = !0);
          var B;
          if (B = (t.flags & 4) === 0)
            if (x.clip) B = !0;
            else {
              B = M.rect;
              var z = x.rect;
              B = B.y !== z.y || B.x !== z.x || B.height !== z.height || B.width !== z.width;
            }
          B && (t.flags |= 4), x.abs ? x = !M.abs : (M = M.rect, x = x.rect, x = M.height !== x.height || M.width !== x.width), x && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Q_(
          S,
          Ae === 0 ? l : l + "_" + Ae,
          a
        ), m && (t.flags & 4) !== 0 || (Al === null && (Al = []), Al.push(
          S,
          Ae === 0 ? n : n + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : ys(
        t,
        e.child,
        l,
        n,
        a,
        i,
        o
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function Fd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, a = Xl(l, n), i = Vl(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var m = t.child;
        Ae = 0, a = ys(
          n,
          m,
          a,
          a,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && a && Pa(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Fd(t);
      t = t.sibling;
    }
  }
  var ne = !1, Mt = !1, Cl = !1, gs = !1, kd = typeof WeakSet == "function" ? WeakSet : Set, ae = null, Dl = !1, ti = !1, Gf = !1, ps = !1;
  function By(t, e, l) {
    if (t = t.containerInfo, Qs = ru, t = Ph(t), ur(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var i = a.anchorOffset, o = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break t;
            }
            var m = 0, S = -1, M = -1, x = 0, B = 0, z = t, N = null;
            e: for (; ; ) {
              for (var K; z !== n || i !== 0 && z.nodeType !== 3 || (S = m + i), z !== o || a !== 0 && z.nodeType !== 3 || (M = m + a), z.nodeType === 3 && (m += z.nodeValue.length), (K = z.firstChild) !== null; )
                N = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (N === n && ++x === i && (S = m), N === o && ++B === a && (M = m), (K = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = K;
            }
            n = S === -1 || M === -1 ? null : { start: S, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Zs = { focusedElem: t, selectionRange: n }, ru = !1, l = (l & 335544064) === l, ae = e, e = l ? 9270 : 1024; ae !== null; ) {
      if (t = ae, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ms(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && jd(t), Xf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ms(n), Xf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && jd(t), Xf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ae = n) : (l && Kd(t), Xf(l));
      }
    }
    Ve = null;
  }
  function Xf(t) {
    for (; ae !== null; ) {
      var e = ae, l = t, n = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            l = void 0, a = n.memoizedProps, n = n.memoizedState;
            var i = e.stateNode;
            try {
              var o = ua(
                e.type,
                a
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (m) {
              Dt(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Is(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Is(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && n !== null && (l = Xl(
            n.memoizedProps,
            n.stateNode
          ), a = e.memoizedProps, a = Vl(a.default, a.update), a !== "none" && Za(
            n,
            l,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(c(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ae = n;
        break;
      }
      ae = e.return;
    }
  }
  function $d(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Nl(t, l), n & 4 && Iu(5, l);
        break;
      case 1:
        if (Nl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Dt(l, l.return, o);
            }
          else {
            var a = ua(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Dt(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && wd(l), n & 512 && zl(l, l.return);
        break;
      case 3:
        if (Nl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            M0(t, e);
          } catch (o) {
            Dt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && Vd(l);
      case 26:
      case 5:
        Nl(t, l), e === null && n & 4 && rs(l), n & 512 && zl(l, l.return);
        break;
      case 12:
        Nl(t, l);
        break;
      case 31:
        Nl(t, l), n & 4 && t_(t, l);
        break;
      case 13:
        Nl(t, l), n & 4 && e_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Jy.bind(
          null,
          l
        ), Cg(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ne, !n) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ne, a = Mt, ne = n, (Mt = i) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), ml(
            t,
            l,
            n
          )) : Nl(t, l), ne = e, Mt = a;
        }
        break;
      case 30:
        Nl(t, l), n & 512 && zl(l, l.return);
        break;
      case 7:
        n & 512 && zl(l, l.return);
      default:
        Nl(t, l);
    }
  }
  function Ss(t, e) {
    for (t = t.child; t !== null; )
      Wd(t, e), t = t.sibling;
  }
  function Wd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, i = t.memoizedProps.style, o = i != null && i.hasOwnProperty("display") ? i.display : null;
            a.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (S) {
          Dt(t, t.return, S);
        }
        Ts(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Et = !0;
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? j_(m, !0) : j_(t.stateNode, !1);
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Ss(t, e);
        break;
      default:
        Ss(t, e);
    }
  }
  function Ts(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              Wd(l, n);
              break t;
            case 22:
              l.memoizedState === null && Ts(l, n);
              break t;
            default:
              Ts(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function Id(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Id(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Zi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var wt = null, Me = !1;
  function dl(t, e, l) {
    for (l = l.child; l !== null; )
      Pd(t, e, l), l = l.sibling;
  }
  function Pd(t, e, l) {
    if (qe && typeof qe.onCommitFiberUnmount == "function")
      try {
        qe.onCommitFiberUnmount(Eu, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || de(l, e), dl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || de(l, e), Pu(l);
        var n = wt, a = Me;
        Mn(l.type) && (wt = l.stateNode, Me = !1), dl(
          t,
          e,
          l
        ), n1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), wt = n, Me = a;
        break;
      case 5:
        Mt || de(l, e), Pu(l);
      case 6:
        if (l.tag === 6 && Pu(l), n = wt, a = Me, wt = null, dl(
          t,
          e,
          l
        ), wt = n, Me = a, wt !== null)
          if (Me)
            try {
              (wt.nodeType === 9 ? wt.body : wt.nodeName === "HTML" ? wt.ownerDocument.body : wt).removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
          else
            try {
              wt.removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        wt !== null && (Me ? (t = wt, V_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), su(t)) : V_(wt, l.stateNode));
        break;
      case 4:
        n = wt, a = Me, wt = l.stateNode.containerInfo, Me = !0, dl(
          t,
          e,
          l
        ), wt = n, Me = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sn(2, l, e), Mt || Sn(4, l, e), dl(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (de(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Ld(
          l,
          e,
          n
        )), dl(
          t,
          e,
          l
        );
        break;
      case 21:
        dl(
          t,
          e,
          l
        );
        break;
      case 22:
        Mt = (n = Mt) || l.memoizedState !== null, dl(
          t,
          e,
          l
        ), Mt = n;
        break;
      case 30:
        de(l, e), dl(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || de(l, e), dl(
          t,
          e,
          l
        );
        break;
      default:
        dl(
          t,
          e,
          l
        );
    }
  }
  function t_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        su(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
    }
  }
  function e_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        su(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function Yy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new kd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new kd()), e;
      default:
        throw Error(c(435, t.tag));
    }
  }
  function Vf(t, e) {
    var l = Yy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var a = Fy.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function be(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a], o = t, m = e, S = m;
        t: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Mn(S.type)) {
                wt = S.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              wt = S.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              wt = S.stateNode.containerInfo, Me = !0;
              break t;
          }
          S = S.return;
        }
        if (wt === null) throw Error(c(160));
        Pd(o, m, i), wt = null, Me = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        l_(e, t, l), e = e.sibling;
  }
  var _l = null;
  function l_(t, e, l) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var i = 0; i < n.length; i++) {
            var o = n[i];
            o.ref.impl = o.nextImpl;
          }
        be(e, t, l), Ee(t), a & 4 && (Sn(3, t, t.return), Iu(3, t), Sn(5, t, t.return));
        break;
      case 1:
        be(e, t, l), Ee(t), a & 512 && (Mt || n === null || de(n, n.return)), a & 64 && ne && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = _l, be(e, t, l), Ee(t), a & 512 && (Mt || n === null || de(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (ne)
                  t.stateNode = L_(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, a = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[Au] || n[re] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), _e(n, e, l), n[re] = t, ee(n), e = n;
                        break t;
                      case "link":
                        if (i = r1(
                          "link",
                          "href",
                          a
                        ).get(e + (l.href || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), _e(n, e, l), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = r1(
                          "meta",
                          "content",
                          a
                        ).get(e + (l.content || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), _e(n, e, l), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(c(468, e));
                    }
                    n[re] = t, ee(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ne || uo(i, t.type, t.stateNode);
            else
              t.stateNode = c1(
                i,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : a.count--, l === null ? ne || uo(i, t.type, t.stateNode) : c1(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && ss(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        be(e, t, l), Ee(t), a & 512 && (Mt || n === null || de(n, n.return)), n !== null && a & 4 && ss(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = Cl, Cl = !1, be(e, t, l), Cl = i, Ee(t), a & 512 && (Mt || n === null || de(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ma(e, ""), Et = !0;
          } catch (x) {
            Dt(t, t.return, x);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, ss(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), a & 1024 && (gs = !0);
        break;
      case 6:
        if (be(e, t, l), Ee(t), a & 4) {
          if (t.stateNode === null)
            throw Error(c(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Et = !0;
          } catch (x) {
            Dt(t, t.return, x);
          }
        }
        break;
      case 3:
        if (Et = !1, nc = null, i = _l, _l = ri(e.containerInfo), be(e, t, l), _l = i, Ee(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            su(e.containerInfo);
          } catch (x) {
            Dt(t, t.return, x);
          }
        gs && (gs = !1, n_(t)), Et = !1;
        break;
      case 4:
        a = Cl, Cl = ne, n = Eh(), i = _l, _l = ri(
          t.stateNode.containerInfo
        ), be(e, t, l), Ee(t), _l = i, Et && ti && (Gf = !0), Et = n, Cl = a;
        break;
      case 12:
        be(e, t, l), Ee(t);
        break;
      case 31:
        be(e, t, l), Ee(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 13:
        be(e, t, l), Ee(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zf = Ye()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = ne, S = Mt, M = Cl;
        ne = m || i, Cl = M || i, Mt = S || o, be(e, t, l), Mt = S, Cl = M, ne = m, Ee(t), a & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || ne || Mt || (e = o || Mt, l = ne, n = Mt, ne = i || ne, Mt = e, Tn(t, 2), ne = l, Mt = n), !i && Cl || Ss(t, i)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Vf(t, l))));
        break;
      case 19:
        be(e, t, l), Ee(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 30:
        a & 512 && (Mt || n === null || de(n, n.return)), a = Eh(), i = ti, o = (l & 335544064) === l, m = t.memoizedProps, ti = o && Vl(
          m.default,
          m.update
        ) !== "none", be(e, t, l), Ee(t), o && n !== null && Et && (t.flags |= 4), ti = i, Et = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Mt || n === null || de(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        be(e, t, l), Ee(t);
    }
  }
  function Ee(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Xd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null; ) {
          if (cs(a)) {
            var i = a.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (fs(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var m = l.stateNode, S = os(t);
            Yf(
              t,
              S,
              m,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Ma(M, ""), l.flags &= -33);
            var x = os(t);
            Yf(
              t,
              x,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var B = l.stateNode.containerInfo, z = os(t);
            hs(
              t,
              z,
              B,
              o
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (N) {
        Dt(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function n_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        n_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ru = !0, e.reset(), ru = !1), t = t.sibling;
      }
  }
  function Ka(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        a_(e, t), e = e.sibling;
    else Fd(e);
  }
  function a_(t, e) {
    var l = t.alternate;
    if (l === null) ds(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ps = Dl = !1, Qd(), Ka(e, t), !Dl && !Gf) {
            if (t = Al, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                Z_(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), ps = !0;
          }
          Al = null;
          break;
        case 5:
          Ka(e, t);
          break;
        case 4:
          n = Dl, Dl = !1, Ka(e, t), Dl && (Gf = !0), Dl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? ds(t, !1) : Ka(e, t));
          break;
        case 30:
          n = Dl, a = Qd(), Dl = !1, Ka(e, t), Dl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Xl(i, o), o = Xl(l.memoizedProps, o);
          var m = Vl(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Ae = 0, e = ys(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), Ae !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Pa(
            t,
            t.memoizedProps.onUpdate
          ), Al = a) : a !== null && (a.push.apply(a, Al), Al = a), Dl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Ka(e, t);
      }
  }
  function Nl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        $d(t, e.alternate, e), e = e.sibling;
  }
  function Tn(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sn(4, l, l.return), Tn(
            l,
            n
          );
          break;
        case 1:
          de(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && Ld(
            l,
            l.return,
            a
          ), Tn(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && n1(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          de(l, l.return), l.tag !== 5 && l.tag !== 27 || Pu(l), Tn(
            l,
            n
          );
          break;
        case 6:
          Pu(l);
          break;
        case 26:
          de(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || Mt || a.parentNode.removeChild(a), Tn(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && Tn(
            l,
            n
          );
          break;
        case 30:
          de(l, l.return), Tn(
            l,
            n
          );
          break;
        case 7:
          de(l, l.return);
        default:
          Tn(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ml(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, a = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ml(
            a,
            i,
            l
          ), Iu(4, i);
          break;
        case 1:
          if (ml(
            a,
            i,
            l
          ), n = i, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (x) {
              Dt(n, n.return, x);
            }
          if (n = i, a = n.updateQueue, a !== null) {
            var S = n.stateNode;
            try {
              var M = a.shared.hiddenCallbacks;
              if (M !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < M.length; a++)
                  A0(M[a], S);
            } catch (x) {
              Dt(n, n.return, x);
            }
          }
          m && o & 64 && wd(i), zl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Vd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Gd(i), ml(
            a,
            i,
            l
          ), m && n === null && o & 4 && rs(i), zl(i, i.return);
          break;
        case 6:
          Gd(i);
          break;
        case 26:
          S = i.stateNode, i.memoizedState !== null || S === null || ne || uo(
            ri(S.ownerDocument),
            i.type,
            S
          ), ml(
            a,
            i,
            l
          ), m && n === null && o & 4 && rs(i), zl(i, i.return);
          break;
        case 12:
          ml(
            a,
            i,
            l
          );
          break;
        case 31:
          ml(
            a,
            i,
            l
          ), m && o & 4 && t_(a, i);
          break;
        case 13:
          ml(
            a,
            i,
            l
          ), m && o & 4 && e_(a, i);
          break;
        case 22:
          i.memoizedState === null && ml(
            a,
            i,
            l
          ), zl(i, i.return);
          break;
        case 30:
          ml(
            a,
            i,
            l
          ), zl(i, i.return);
          break;
        case 7:
          zl(i, i.return);
        default:
          ml(
            a,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function bs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Lu(l));
  }
  function Es(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Lu(t));
  }
  function il(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        u_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else a && Jd(e);
  }
  function u_(t, e, l, n) {
    var a = (l & 335544064) === l;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Lf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        il(
          t,
          e,
          l,
          n
        ), i & 2048 && Iu(9, e);
        break;
      case 1:
        il(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        il(
          t,
          e,
          l,
          n
        ), a && ps && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Lu(i)));
        break;
      case 12:
        if (i & 2048) {
          il(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var o = e.memoizedProps, m = o.id, S = o.onPostCommit;
            typeof S == "function" && S(
              m,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Dt(e, e.return, M);
          }
        } else
          il(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        il(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        il(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (a && m !== null && m.memoizedState === null && Lf(m), o._visibility & 2 ? il(
          t,
          e,
          l,
          n
        ) : ei(
          t,
          e
        )) : (a && m !== null && m.memoizedState !== null && Lf(e), o._visibility & 2 ? il(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, Ja(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && bs(m, e);
        break;
      case 24:
        il(
          t,
          e,
          l,
          n
        ), i & 2048 && Es(e.alternate, e);
        break;
      case 30:
        a && (i = e.alternate, i !== null && (Ml(i.child, !0), Ml(e.child, !0))), il(
          t,
          e,
          l,
          n
        );
        break;
      default:
        il(
          t,
          e,
          l,
          n
        );
    }
  }
  function Ja(t, e, l, n, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, S = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Ja(
            i,
            o,
            m,
            S,
            a
          ), Iu(8, o);
          break;
        case 23:
          break;
        case 22:
          var x = o.stateNode;
          o.memoizedState !== null ? x._visibility & 2 ? Ja(
            i,
            o,
            m,
            S,
            a
          ) : ei(
            i,
            o
          ) : (x._visibility |= 2, Ja(
            i,
            o,
            m,
            S,
            a
          )), a && M & 2048 && bs(
            o.alternate,
            o
          );
          break;
        case 24:
          Ja(
            i,
            o,
            m,
            S,
            a
          ), a && M & 2048 && Es(o.alternate, o);
          break;
        default:
          Ja(
            i,
            o,
            m,
            S,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ei(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, a = n.flags;
        switch (n.tag) {
          case 22:
            ei(l, n), a & 2048 && bs(
              n.alternate,
              n
            );
            break;
          case 24:
            ei(l, n), a & 2048 && Es(n.alternate, n);
            break;
          default:
            ei(l, n);
        }
        e = e.sibling;
      }
  }
  var ia = 8192;
  function fa(t, e, l) {
    if (t.subtreeFlags & ia)
      for (t = t.child; t !== null; )
        i_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function i_(t, e, l) {
    switch (t.tag) {
      case 26:
        fa(
          t,
          e,
          l
        ), t.flags & ia && (t.memoizedState !== null ? Vg(
          l,
          _l,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && d1(l, t)));
        break;
      case 5:
        fa(
          t,
          e,
          l
        ), t.flags & ia && (t = t.stateNode, (e & 335544128) === e && d1(l, t));
        break;
      case 3:
      case 4:
        var n = _l;
        _l = ri(t.stateNode.containerInfo), fa(
          t,
          e,
          l
        ), _l = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = ia, ia = 16777216, fa(
          t,
          e,
          l
        ), ia = n) : fa(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ia) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Ve === null && (Ve = /* @__PURE__ */ new Map()), Ve.set(n, a);
        }
        fa(
          t,
          e,
          l
        );
        break;
      default:
        fa(
          t,
          e,
          l
        );
    }
  }
  function f_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function li(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ae = n, r_(
            n,
            t
          );
        }
      f_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        c_(t), t = t.sibling;
  }
  function c_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        li(t), t.flags & 2048 && Sn(9, t, t.return);
        break;
      case 3:
        li(t);
        break;
      case 12:
        li(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, jf(t)) : li(t);
        break;
      default:
        li(t);
    }
  }
  function jf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ae = n, r_(
            n,
            t
          );
        }
      f_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Sn(8, e, e.return), jf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, jf(e));
          break;
        default:
          jf(e);
      }
      t = t.sibling;
    }
  }
  function r_(t, e) {
    for (; ae !== null; ) {
      var l = ae;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Sn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Lu(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ae = n;
      else
        t: for (l = t; ae !== null; ) {
          n = ae;
          var a = n.sibling, i = n.return;
          if (Id(n), n === l) {
            ae = null;
            break t;
          }
          if (a !== null) {
            a.return = i, ae = a;
            break t;
          }
          ae = i;
        }
    }
  }
  var qy = {
    getCacheForType: function(t) {
      var e = se(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return se(kt).controller.signal;
    }
  }, wy = typeof WeakMap == "function" ? WeakMap : Map, zt = 0, Ut = null, st = null, _t = 0, Ct = 0, je = null, bn = !1, Fa = !1, Os = !1, Wl = 0, Zt = 0, En = 0, ca = 0, Qf = 0, Qe = 0, ka = 0, ni = null, Ce = null, zs = !1, Zf = 0, s_ = 0, Kf = 1 / 0, Jf = null, On = null, Gt = 0, vl = null, ra = null, xl = 0, As = 0, Ms = null, o_ = null, $a = null, Wa = null, Ia = null, ai = 0, Ff = null;
  function Ze() {
    return (zt & 2) !== 0 && _t !== 0 ? _t & -_t : I.T !== null ? qs() : _h();
  }
  function h_() {
    if (Qe === 0)
      if ((_t & 536870912) === 0 || ct) {
        var t = Xi;
        Xi <<= 1, (Xi & 3932160) === 0 && (Xi = 262144), Qe = t;
      } else Qe = 536870912;
    return t = oe.current, t !== null && (t.flags |= 32), Qe;
  }
  function Pa(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = K_(
        Xl(t.memoizedProps, l)
      )), Wa === null && (Wa = []), Wa.push(e.bind(null, n));
    }
  }
  function De(t, e, l) {
    (t === Ut && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null) && (tu(t, 0), zn(
      t,
      _t,
      Qe,
      !1
    )), zu(t, l), ((zt & 2) === 0 || t !== Ut) && (t === Ut && ((zt & 2) === 0 && (ca |= l), Zt === 4 && zn(
      t,
      _t,
      Qe,
      !1
    )), Rl(t));
  }
  function d_(t, e, l) {
    if ((zt & 6) !== 0) throw Error(c(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ou(t, e), a = n ? Xy(t, e) : Ds(t, e, !0), i = n;
    do {
      if (a === 0) {
        Fa && !n && zn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Ly(l)) {
          a = Ds(t, e, !1), i = !1;
          continue;
        }
        if (a === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var m = t;
              a = ni;
              var S = m.current.memoizedState.isDehydrated;
              if (S && (tu(m, o).flags |= 256), o = Ds(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Os && !S) {
                  m.errorRecoveryDisabledLanes |= i, ca |= i, a = 4;
                  break t;
                }
                i = Ce, Ce = a, i !== null && (Ce === null ? Ce = i : Ce.push.apply(
                  Ce,
                  i
                ));
              }
              a = o;
            }
            if (i = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          tu(t, 0), zn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, i = a, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              zn(
                n,
                e,
                Qe,
                !bn
              );
              break t;
            case 2:
              Ce = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((e & 62914560) === e && (a = Zf + 300 - Ye(), 10 < a)) {
            if (zn(
              n,
              e,
              Qe,
              !bn
            ), ji(n, 0, !0) !== 0) break t;
            xl = e, n.timeoutHandle = Fs(
              __.bind(
                null,
                n,
                l,
                Ce,
                Jf,
                zs,
                e,
                Qe,
                ca,
                ka,
                bn,
                i,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          __(
            n,
            l,
            Ce,
            Jf,
            zs,
            e,
            Qe,
            ca,
            ka,
            bn,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Rl(t);
  }
  function __(t, e, l, n, a, i, o, m, S, M, x, B, z, N) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, $ = (i & 335544064) === i;
    if (B = null, ($ || K & 8192 || (K & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: bl
    }, Ve = null, i_(
      e,
      i,
      B
    ), $ && (K = B, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (K.count++, K.waitingForViewTransition = !0, K = hi.bind(K), $.finished.then(K, K))), K = (i & 62914560) === i ? Zf - Ye() : (i & 4194048) === i ? s_ - Ye() : 0, K = jg(
      B,
      K
    ), K !== null)) {
      xl = i, t.cancelPendingCommit = K(
        b_.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          a,
          o,
          m,
          S,
          M,
          x,
          B,
          null,
          z,
          N
        )
      ), zn(t, i, o, !M);
      return;
    }
    b_(
      t,
      e,
      i,
      l,
      n,
      a,
      o,
      m,
      S,
      M,
      x,
      B
    );
  }
  function Ly(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], i = a.getSnapshot;
          a = a.value;
          try {
            if (!Ge(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function zn(t, e, l, n) {
    e = rh(t, e), e &= ~Qf, e &= ~ca, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var i = 31 - we(a), o = 1 << i;
      n[i] = -1, a &= ~o;
    }
    l !== 0 && oh(t, l, e);
  }
  function kf() {
    return (zt & 6) === 0 ? (ui(0), !1) : !0;
  }
  function Cs() {
    if (st !== null) {
      if (Ct === 0)
        var t = st.return;
      else
        t = st, Zl = $n = null, Yr(t), Ga = null, Vu = 0, t = st;
      for (; t !== null; )
        qd(t.alternate, t), t = t.return;
      st = null;
    }
  }
  function tu(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, rg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), xl = 0, Cs(), Ut = t, st = l = jl(t.current, null), _t = e, Ct = 0, je = null, bn = !1, Fa = Ou(t, e), Os = !1, ka = Qe = Qf = ca = En = Zt = 0, Ce = ni = null, zs = !1, Wl = rh(t, e), lf(), l;
  }
  function m_(t, e) {
    it = null, I.H = Cf, e === La || e === _f ? (e = b0(), Ct = 3) : e === Er ? (e = b0(), Ct = 4) : Ct = e === Wr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, st === null && (Zt = 1, Df(
      t,
      ll(e, t.current)
    ));
  }
  function v_() {
    var t = oe.current;
    return t === null ? !0 : (_t & 4194048) === _t ? ye === null : (_t & 62914560) === _t || (_t & 536870912) !== 0 ? t === ye : !1;
  }
  function y_() {
    var t = I.H;
    return I.H = Cf, t === null ? Cf : t;
  }
  function g_() {
    var t = I.A;
    return I.A = qy, t;
  }
  function $f() {
    Zt = 4, bn || (_t & 4194048) !== _t && oe.current !== null || (Fa = !0), (En & 134217727) === 0 && (ca & 134217727) === 0 || Ut === null || zn(
      Ut,
      _t,
      Qe,
      !1
    );
  }
  function Ds(t, e, l) {
    var n = zt;
    zt |= 2;
    var a = y_(), i = g_();
    (Ut !== t || _t !== e) && (Jf = null, tu(t, e)), e = !1;
    var o = Zt;
    t: do
      try {
        if (Ct !== 0 && st !== null) {
          var m = st, S = je;
          switch (Ct) {
            case 8:
              Cs(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              oe.current === null && (e = !0);
              var M = Ct;
              if (Ct = 0, je = null, eu(t, m, S, M), l && Fa) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Ct, Ct = 0, je = null, eu(t, m, S, M);
          }
        }
        Gy(), o = Zt;
        break;
      } catch (x) {
        m_(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Zl = $n = null, zt = n, I.H = a, I.A = i, st === null && (Ut = null, _t = 0, lf()), o;
  }
  function Gy() {
    for (; st !== null; ) p_(st);
  }
  function Xy(t, e) {
    var l = zt;
    zt |= 2;
    var n = y_(), a = g_();
    Ut !== t || _t !== e ? (Jf = null, Kf = Ye() + 500, tu(t, e)) : Fa = Ou(
      t,
      e
    );
    t: do
      try {
        if (Ct !== 0 && st !== null) {
          e = st;
          var i = je;
          e: switch (Ct) {
            case 1:
              Ct = 0, je = null, eu(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (S0(i)) {
                Ct = 0, je = null, S_(e);
                break;
              }
              e = function() {
                Ct !== 2 && Ct !== 9 || Ut !== t || (Ct = 7), Rl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Ct = 7;
              break t;
            case 4:
              Ct = 5;
              break t;
            case 7:
              S0(i) ? (Ct = 0, je = null, S_(e)) : (Ct = 0, je = null, eu(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (st.tag) {
                case 26:
                  o = st.memoizedState;
                case 5:
                case 27:
                  var m = st;
                  if (o ? o1(o) : m.stateNode.complete) {
                    Ct = 0, je = null;
                    var S = m.sibling;
                    if (S !== null) st = S;
                    else {
                      var M = m.return;
                      M !== null ? (st = M, Wf(M)) : st = null;
                    }
                    break e;
                  }
              }
              Ct = 0, je = null, eu(t, e, i, 5);
              break;
            case 6:
              Ct = 0, je = null, eu(t, e, i, 6);
              break;
            case 8:
              Cs(), Zt = 6;
              break t;
            default:
              throw Error(c(462));
          }
        }
        Vy();
        break;
      } catch (x) {
        m_(t, x);
      }
    while (!0);
    return Zl = $n = null, I.H = n, I.A = a, zt = l, st !== null ? 0 : (Ut = null, _t = 0, lf(), Zt);
  }
  function Vy() {
    for (; st !== null && !uv(); )
      p_(st);
  }
  function p_(t) {
    var e = Bd(t.alternate, t, Wl);
    t.memoizedProps = t.pendingProps, e === null ? Wf(t) : st = e;
  }
  function S_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Cd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          _t
        );
        break;
      case 11:
        e = Cd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          _t
        );
        break;
      case 5:
        Yr(e);
        var n = e;
        n === le && (ct ? (rf(n), n.tag === 5 && n.stateNode != null && (Yt = n.stateNode)) : (rf(n), ct = !0));
      default:
        qd(l, e), e = st = r0(e, Wl), e = Bd(l, e, Wl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Wf(t) : st = e;
  }
  function eu(t, e, l, n) {
    Zl = $n = null, Yr(e), Ga = null, Vu = 0;
    var a = e.return;
    try {
      if (Dy(
        t,
        a,
        e,
        l,
        _t
      )) {
        Zt = 1, Df(
          t,
          ll(l, t.current)
        ), st = null;
        return;
      }
    } catch (i) {
      if (a !== null) throw st = a, i;
      Zt = 1, Df(
        t,
        ll(l, t.current)
      ), st = null;
      return;
    }
    e.flags & 32768 ? (ct || n === 1 ? t = !0 : Fa || (_t & 536870912) !== 0 ? t = !1 : (bn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = oe.current, n !== null && n.tag === 13 && (n.flags |= 16384))), T_(e, t)) : Wf(e);
  }
  function Wf(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        T_(
          e,
          bn
        );
        return;
      }
      t = e.return;
      var l = Uy(
        e.alternate,
        e,
        Wl
      );
      if (l !== null) {
        st = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        st = e;
        return;
      }
      st = e = t;
    } while (e !== null);
    Zt === 0 && (Zt = 5);
  }
  function T_(t, e) {
    do {
      var l = Hy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, st = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        st = t;
        return;
      }
      st = t = l;
    } while (t !== null);
    Zt = 6, st = null;
  }
  function b_(t, e, l, n, a, i, o, m, S, M, x, B) {
    t.cancelPendingCommit = null;
    do
      If();
    while (Gt !== 0);
    if ((zt & 6) !== 0) throw Error(c(327));
    if (e !== null) {
      if (e === t.current) throw Error(c(177));
      t === Ut && (st = Ut = null, _t = 0), ra = e, vl = t, xl = l, Ms = a, o_ = n, jy(
        t,
        e,
        l,
        o,
        m,
        S,
        B
      );
    }
  }
  function jy(t, e, l, n, a, i, o) {
    var m = e.lanes | e.childLanes;
    if (As = m, m |= sr, mv(
      t,
      l,
      m,
      n,
      a,
      i
    ), Wa = null, (l & 335544064) === l ? (Ia = yy(t), n = 10262) : (Ia = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ky(Li, function() {
      return Us(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), qf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = I.T, I.T = null, a = at.p, at.p = 2, i = zt, zt |= 4;
      try {
        By(t, e, l);
      } finally {
        zt = i, at.p = a, I.T = n;
      }
    }
    Gt = 1, qf ? $a = mg(
      o,
      t.containerInfo,
      Ia,
      Ns,
      xs,
      Zy,
      Rs,
      Us,
      Qy
    ) : (Ns(), xs(), Rs());
  }
  function Qy(t) {
    if (Gt !== 0) {
      var e = vl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Zy() {
    Gt === 3 && (Gt = 0, a_(ra, vl), Gt = 4);
  }
  function Ns() {
    if (Gt === 1) {
      Gt = 0;
      var t = vl, e = ra, l = xl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = I.T, I.T = null;
        var a = at.p;
        at.p = 2;
        var i = zt;
        zt |= 4;
        try {
          ti = Gf = !1, l_(e, t, l), l = Zs;
          var o = Ph(t.containerInfo), m = l.focusedElem, S = l.selectionRange;
          if (o !== m && m && m.ownerDocument && Ih(
            m.ownerDocument.documentElement,
            m
          )) {
            if (S !== null && ur(m)) {
              var M = S.start, x = S.end;
              if (x === void 0 && (x = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  x,
                  m.value.length
                );
              else {
                var B = m.ownerDocument || document, z = B && B.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), K = m.textContent.length, $ = Math.min(S.start, K), ft = S.end === void 0 ? $ : Math.min(S.end, K);
                  !N.extend && $ > ft && (o = ft, ft = $, $ = o);
                  var A = Wh(
                    m,
                    $
                  ), E = Wh(
                    m,
                    ft
                  );
                  if (A && E && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== E.node || N.focusOffset !== E.offset)) {
                    var D = B.createRange();
                    D.setStart(A.node, A.offset), N.removeAllRanges(), $ > ft ? (N.addRange(D), N.extend(E.node, E.offset)) : (D.setEnd(E.node, E.offset), N.addRange(D));
                  }
                }
              }
            }
            for (B = [], N = m; N = N.parentNode; )
              N.nodeType === 1 && B.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var H = B[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          ru = !!Qs, Zs = Qs = null;
        } finally {
          zt = i, at.p = a, I.T = n;
        }
      }
      t.current = e, Gt = 2;
    }
  }
  function xs() {
    if (Gt === 2) {
      Gt = 0;
      var t = vl, e = ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = I.T, I.T = null;
        var n = at.p;
        at.p = 2;
        var a = zt;
        zt |= 4;
        try {
          $d(t, e.alternate, e);
        } finally {
          zt = a, at.p = n, I.T = l;
        }
      }
      Gt = 3;
    }
  }
  function Rs() {
    if (Gt === 4 || Gt === 3) {
      Gt = 0;
      var t = $a;
      $a = null, iv();
      var e = vl, l = ra, n = xl, a = o_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Gt = 5 : (Gt = 0, ra = vl = null, E_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (On = null), Xc(n), l = l.stateNode, qe && typeof qe.onCommitFiberRoot == "function")
        try {
          qe.onCommitFiberRoot(
            Eu,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = I.T, i = at.p, at.p = 2, I.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < a.length; m++) {
            var S = a[m];
            o(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          I.T = l, at.p = i;
        }
      }
      if (a = Wa, o = Ia, Ia = null, a !== null && (Wa = null, o === null && (o = []), t !== null))
        for (S = 0; S < a.length; S++)
          l = (0, a[S])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (xl & 3) !== 0 && If(), Rl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ff ? ai++ : (ai = 0, Ff = e) : (ai = 0, Ff = null), ui(0);
    }
  }
  function E_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Lu(e)));
  }
  function If() {
    return $a !== null && ($a.skipTransition(), $a = null), Ns(), xs(), Rs(), Us();
  }
  function Us() {
    if (Gt !== 5) return !1;
    var t = vl, e = As;
    As = 0;
    var l = Xc(xl), n = I.T, a = at.p;
    try {
      at.p = 32 > l ? 32 : l, I.T = null, l = Ms, Ms = null;
      var i = vl, o = xl;
      if (Gt = 0, ra = vl = null, xl = 0, (zt & 6) !== 0) throw Error(c(331));
      var m = zt;
      if (zt |= 4, c_(i.current), u_(
        i,
        i.current,
        o,
        l
      ), zt = m, ui(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function")
        try {
          qe.onPostCommitFiberRoot(Eu, i);
        } catch {
        }
      return !0;
    } finally {
      at.p = a, I.T = n, E_(t, e);
    }
  }
  function O_(t, e, l) {
    e = ll(l, e), e = $r(t.stateNode, e, 2), t = vn(t, e, 2), t !== null && (zu(t, 2), Rl(t));
  }
  function Dt(t, e, l) {
    if (t.tag === 3)
      O_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          O_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (On === null || !On.has(n))) {
            t = ll(l, t), l = Sd(2), n = vn(e, l, 2), n !== null && (Td(
              l,
              n,
              e,
              t
            ), zu(n, 2), Rl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function Hs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new wy();
      var a = /* @__PURE__ */ new Set();
      n.set(e, a);
    } else
      a = n.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(e, a));
    a.has(l) || (Os = !0, a.add(l), t = Ky.bind(null, t, e, l), e.then(t, t));
  }
  function Ky(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ut === t && (_t & l) === l && ((Zt === 4 || Zt === 3 && (_t & 62914560) === _t && 300 > Ye() - Zf) && (zt & 2) === 0 ? tu(t, 0) : Qf |= l, ka === _t && (ka = 0)), Rl(t);
  }
  function z_(t, e) {
    e === 0 && (e = sh()), t = Jn(t, e), t !== null && (zu(t, e), Rl(t));
  }
  function Jy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), z_(t, l);
  }
  function Fy(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    n !== null && n.delete(e), z_(t, l);
  }
  function ky(t, e) {
    return qc(t, e);
  }
  var lu = null, nu = null, Bs = !1, Pf = !1, Ys = !1, An = 0;
  function Rl(t) {
    t !== nu && t.next === null && (nu === null ? lu = nu = t : nu = nu.next = t), Pf = !0, Bs || (Bs = !0, Wy());
  }
  function ui(t, e) {
    if (!Ys && Pf) {
      Ys = !0;
      do
        for (var l = !1, n = lu; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - we(42 | t) + 1) - 1, i &= a & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, D_(n, i));
          } else
            i = _t, i = ji(
              n,
              n === Ut ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Ou(n, i) || (l = !0, D_(n, i));
          n = n.next;
        }
      while (l);
      Ys = !1;
    }
  }
  function $y() {
    A_();
  }
  function A_() {
    Pf = Bs = !1;
    var t = 0;
    An !== 0 && cg() && (t = An);
    for (var e = Ye(), l = null, n = lu; n !== null; ) {
      var a = n.next, i = M_(n, e);
      i === 0 ? (n.next = null, l === null ? lu = a : l.next = a, a === null && (nu = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (Pf = !0)), n = a;
    }
    Gt !== 0 && Gt !== 5 || ui(t), An !== 0 && (An = 0);
  }
  function M_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - we(i), m = 1 << o, S = a[o];
      S === -1 ? ((m & l) === 0 || (m & n) !== 0) && (a[o] = _v(m, e)) : S <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Ut, l = _t, l = ji(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && wc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Ou(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && wc(n), Xc(l)) {
        case 2:
        case 8:
          l = fh;
          break;
        case 32:
          l = Li;
          break;
        case 268435456:
          l = ch;
          break;
        default:
          l = Li;
      }
      return n = C_.bind(null, t), l = qc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && wc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function C_(t, e) {
    if (Gt !== 0 && Gt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (If() && t.callbackNode !== l)
      return null;
    var n = _t;
    return n = ji(
      t,
      t === Ut ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (d_(t, n, e), M_(t, Ye()), t.callbackNode != null && t.callbackNode === l ? C_.bind(null, t) : null);
  }
  function D_(t, e) {
    if (If()) return null;
    d_(t, e, !0);
  }
  function Wy() {
    sg(function() {
      (zt & 6) !== 0 ? qc(
        ih,
        $y
      ) : A_();
    });
  }
  function qs() {
    if (An === 0) {
      var t = Pn;
      t === 0 && (t = Gi, Gi <<= 1, (Gi & 261888) === 0 && (Gi = 256)), An = t;
    }
    return An;
  }
  function N_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fi(t);
  }
  function Iy(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var i = N_(
        (a[Oe] || null).action
      ), o = n.submitter;
      o && (e = (e = o[Oe] || null) ? N_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var m = new Ii(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (An !== 0) {
                  var S = new FormData(a, o);
                  Zr(
                    l,
                    {
                      pending: !0,
                      data: S,
                      method: a.method,
                      action: i
                    },
                    null,
                    S
                  );
                }
              } else
                typeof i == "function" && (m.preventDefault(), S = new FormData(a, o), Zr(
                  l,
                  {
                    pending: !0,
                    data: S,
                    method: a.method,
                    action: i
                  },
                  i,
                  S
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var ws = 0; ws < rr.length; ws++) {
    var Ls = rr[ws], Py = Ls.toLowerCase(), tg = Ls[0].toUpperCase() + Ls.slice(1);
    hl(
      Py,
      "on" + tg
    );
  }
  hl(l0, "onAnimationEnd"), hl(n0, "onAnimationIteration"), hl(a0, "onAnimationStart"), hl("dblclick", "onDoubleClick"), hl("focusin", "onFocus"), hl("focusout", "onBlur"), hl(ry, "onTransitionRun"), hl(sy, "onTransitionStart"), hl(oy, "onTransitionCancel"), hl(u0, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), Qn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Qn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Qn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Qn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Qn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Qn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ii = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ii)
  );
  function x_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], a = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var m = n[o], S = m.instance, M = m.currentTarget;
            if (m = m.listener, S !== i && a.isPropagationStopped())
              break t;
            i = m, a.currentTarget = M;
            try {
              i(a);
            } catch (x) {
              ef(x);
            }
            a.currentTarget = null, i = S;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (m = n[o], S = m.instance, M = m.currentTarget, m = m.listener, S !== i && a.isPropagationStopped())
              break t;
            i = m, a.currentTarget = M;
            try {
              i(a);
            } catch (x) {
              ef(x);
            }
            a.currentTarget = null, i = S;
          }
      }
    }
  }
  function ot(t, e) {
    var l = e[vh];
    l === void 0 && (l = e[vh] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (R_(e, t, 2, !1), l.add(n));
  }
  function Gs(t, e, l) {
    var n = 0;
    e && (n |= 4), R_(
      l,
      t,
      n,
      e
    );
  }
  var tc = "_reactListening" + Math.random().toString(36).slice(2);
  function Xs(t) {
    if (!t[tc]) {
      t[tc] = !0, ph.forEach(function(l) {
        l !== "selectionchange" && (eg.has(l) || Gs(l, !1, t), Gs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tc] || (e[tc] = !0, Gs("selectionchange", !1, e));
    }
  }
  function R_(t, e, l, n) {
    switch (T1(e)) {
      case 2:
        var a = Jg;
        break;
      case 8:
        a = Fg;
        break;
      default:
        a = fo;
    }
    l = a.bind(
      null,
      e,
      l,
      t
    ), a = void 0, !kc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
      passive: a
    }) : t.addEventListener(e, l, !1);
  }
  function Vs(t, e, l, n, a) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var m = n.stateNode.containerInfo;
          if (m === a) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; m !== null; ) {
            if (o = jn(m), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    Rh(function() {
      var M = i, x = Jc(l), B = [];
      t: {
        var z = i0.get(t);
        if (z !== void 0) {
          var N = Ii, K = t;
          switch (t) {
            case "keypress":
              if ($i(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = Lv;
              break;
            case "focusin":
              K = "focus", N = Pc;
              break;
            case "focusout":
              K = "blur", N = Pc;
              break;
            case "beforeblur":
            case "afterblur":
              N = Pc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = Bh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Mv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Qv;
              break;
            case l0:
            case n0:
            case a0:
              N = Nv;
              break;
            case u0:
              N = Kv;
              break;
            case "scroll":
            case "scrollend":
              N = zv;
              break;
            case "wheel":
              N = Fv;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Rv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = qh;
              break;
            case "submit":
              N = Vv;
              break;
            case "toggle":
            case "beforetoggle":
              N = $v;
          }
          var $ = (e & 4) !== 0, ft = !$ && (t === "scroll" || t === "scrollend"), A = $ ? z !== null ? z + "Capture" : null : z;
          $ = [];
          for (var E = M, D; E !== null; ) {
            var H = E;
            if (D = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || D === null || A === null || (H = Cu(E, A), H != null && $.push(
              fi(E, H, D)
            )), ft) break;
            E = E.return;
          }
          0 < $.length && (z = new N(
            z,
            K,
            null,
            l,
            x
          ), B.push({ event: z, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== Kc && (K = l.relatedTarget || l.fromElement) && (jn(K) || K[ba]))
            break t;
          (z || N) && (K = x.window === x ? x : (N = x.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? jn(N) : null, N !== null && (ft = s(N), $ = N.tag, N !== ft || $ !== 5 && $ !== 27 && $ !== 6) && (N = null)) : (z = null, N = M), z !== N && ($ = Bh, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && ($ = qh, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ft = z == null ? K : Mu(z), D = N == null ? K : Mu(N), K = new $(
            H,
            E + "leave",
            z,
            l,
            x
          ), K.target = ft, K.relatedTarget = D, H = null, jn(x) === M && ($ = new $(
            A,
            E + "enter",
            N,
            l,
            x
          ), $.target = D, $.relatedTarget = ft, H = $), ft = H, $ = z && N ? J(
            z,
            N,
            lg
          ) : null, z !== null && U_(
            B,
            K,
            z,
            $,
            !1
          ), N !== null && ft !== null && U_(
            B,
            ft,
            N,
            $,
            !0
          )));
        }
        t: {
          if (z = M ? Mu(M) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var k = Zh;
          else if (jh(z))
            if (Kh)
              k = iy;
            else {
              k = ay;
              var mt = ny;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Zc(M.elementType) && (k = Zh) : k = uy;
          if (k && (k = k(t, M))) {
            Qh(
              B,
              k,
              l,
              x
            );
            break t;
          }
          mt && mt(t, z, M);
        }
        switch (mt = M ? Mu(M) : window, t) {
          case "focusin":
            (jh(mt) || mt.contentEditable === "true") && (xa = mt, ir = M, Yu = null);
            break;
          case "focusout":
            Yu = ir = xa = null;
            break;
          case "mousedown":
            fr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            fr = !1, t0(B, l, x);
            break;
          case "selectionchange":
            if (cy) break;
          case "keydown":
          case "keyup":
            t0(B, l, x);
        }
        var P;
        if (er)
          t: {
            switch (t) {
              case "compositionstart":
                var nt = "onCompositionStart";
                break t;
              case "compositionend":
                nt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                nt = "onCompositionUpdate";
                break t;
            }
            nt = void 0;
          }
        else
          Na ? Xh(t, l) && (nt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (nt = "onCompositionStart");
        nt && (wh && l.locale !== "ko" && (Na || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && Na && (P = Uh()) : (fn = x, $c = "value" in fn ? fn.value : fn.textContent, Na = !0)), mt = ec(M, nt), 0 < mt.length && (nt = new Yh(
          nt,
          t,
          null,
          l,
          x
        ), B.push({ event: nt, listeners: mt }), P ? nt.data = P : (P = Vh(l), P !== null && (nt.data = P)))), (P = Iv ? Pv(t, l) : ty(t, l)) && (nt = ec(M, "onBeforeInput"), 0 < nt.length && (mt = new Yh(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), B.push({
          event: mt,
          listeners: nt
        }), mt.data = P)), Iy(
          B,
          t,
          M,
          l,
          x
        );
      }
      x_(B, e);
    });
  }
  function fi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ec(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var a = t, i = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || i === null || (a = Cu(t, l), a != null && n.unshift(
        fi(t, a, i)
      ), a = Cu(t, e), a != null && n.push(
        fi(t, a, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function lg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function U_(t, e, l, n, a) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var m = l, S = m.alternate, M = m.stateNode;
      if (m = m.tag, S !== null && S === n) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (S = M, a ? (M = Cu(l, i), M != null && o.unshift(
        fi(l, M, S)
      )) : a || (M = Cu(l, i), M != null && o.push(
        fi(l, M, S)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var ng = /\r\n?/g, ag = /\u0000|\uFFFD/g;
  function H_(t) {
    return (typeof t == "string" ? t : "" + t).replace(ng, `
`).replace(ag, "");
  }
  function B_(t, e) {
    return e = H_(e), H_(t) === e;
  }
  function Nt(t, e, l, n, a, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Ma(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Ma(t, "" + n);
        else return;
        break;
      case "className":
        Ji(t, "class", n);
        break;
      case "tabIndex":
        Ji(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ji(t, l, n);
        break;
      case "style":
        Nh(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          Ji(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Nt(t, e, "name", a.name, a, null), Nt(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Nt(t, e, "encType", a.encType, a, null), Nt(t, e, "method", a.method, a, null), Nt(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = bl);
        return;
      case "onScroll":
        n != null && ot("scroll", t);
        return;
      case "onScrollEnd":
        n != null && ot("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(c(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(c(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Fi(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        ot("beforetoggle", t), ot("toggle", t), Ki(t, "popover", n);
        break;
      case "xlinkActuate":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Ll(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Ll(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Ll(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Ll(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Ki(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Ev.get(l) || l, Ki(t, l, n);
        else return;
    }
    Et = !0;
  }
  function js(t, e, l, n, a, i) {
    switch (l) {
      case "style":
        Nh(t, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(c(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(c(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Ma(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Ma(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && ot("scroll", t);
        return;
      case "onScrollEnd":
        n != null && ot("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = bl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Sh.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), i = l.slice(2, a ? l.length - 7 : void 0), e = t[Oe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, a);
              break t;
            }
            Et = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Ki(t, l, n);
          }
        return;
    }
    Et = !0;
  }
  function _e(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ot("error", t), ot("load", t);
        var n = !1, a = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, e));
                default:
                  Nt(t, e, i, o, l, null);
              }
          }
        a && Nt(t, e, "srcSet", l.srcSet, l, null), n && Nt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ot("invalid", t);
        var m = i = o = a = null, S = null, M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var x = l[n];
            if (x != null)
              switch (n) {
                case "name":
                  a = x;
                  break;
                case "type":
                  o = x;
                  break;
                case "checked":
                  S = x;
                  break;
                case "defaultChecked":
                  M = x;
                  break;
                case "value":
                  i = x;
                  break;
                case "defaultValue":
                  m = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null)
                    throw Error(c(137, e));
                  break;
                default:
                  Nt(t, e, n, x, l, null);
              }
          }
        Ah(
          t,
          i,
          m,
          S,
          M,
          o,
          a,
          !1
        );
        return;
      case "select":
        ot("invalid", t), n = o = i = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (m = l[a], m != null))
            switch (a) {
              case "value":
                i = m;
                break;
              case "defaultValue":
                o = m;
                break;
              case "multiple":
                n = m;
              default:
                Nt(t, e, a, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Aa(t, !!n, e, !1) : l != null && Aa(t, !!n, l, !0);
        return;
      case "textarea":
        ot("invalid", t), i = a = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (m = l[o], m != null))
            switch (o) {
              case "value":
                n = m;
                break;
              case "defaultValue":
                a = m;
                break;
              case "children":
                i = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(c(91));
                break;
              default:
                Nt(t, e, o, m, l, null);
            }
        Ch(t, n, a, i);
        return;
      case "option":
        for (S in l)
          if (l.hasOwnProperty(S) && (n = l[S], n != null))
            switch (S) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Nt(t, e, S, n, l, null);
            }
        return;
      case "dialog":
        ot("beforetoggle", t), ot("toggle", t), ot("cancel", t), ot("close", t);
        break;
      case "iframe":
      case "object":
        ot("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ii.length; n++)
          ot(ii[n], t);
        break;
      case "image":
        ot("error", t), ot("load", t);
        break;
      case "details":
        ot("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ot("error", t), ot("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (M in l)
          if (l.hasOwnProperty(M) && (n = l[M], n != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, e));
              default:
                Nt(t, e, M, n, l, null);
            }
        return;
      default:
        if (Zc(e)) {
          for (x in l)
            l.hasOwnProperty(x) && (n = l[x], n !== void 0 && js(
              t,
              e,
              x,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (m in l)
      l.hasOwnProperty(m) && (n = l[m], n != null && Nt(t, e, m, n, l, null));
  }
  var ug = {};
  function ig(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null, i = null, o = null, m = null, S = null, M = null, x = null;
        for (N in l) {
          var B = l[N];
          if (l.hasOwnProperty(N) && B != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = B;
              default:
                n.hasOwnProperty(N) || Nt(t, e, N, null, n, B);
            }
        }
        for (var z in n) {
          var N = n[z];
          if (B = l[z], n.hasOwnProperty(z) && (N != null || B != null))
            switch (z) {
              case "type":
                N !== B && (Et = !0), i = N;
                break;
              case "name":
                N !== B && (Et = !0), a = N;
                break;
              case "checked":
                N !== B && (Et = !0), M = N;
                break;
              case "defaultChecked":
                N !== B && (Et = !0), x = N;
                break;
              case "value":
                N !== B && (Et = !0), o = N;
                break;
              case "defaultValue":
                N !== B && (Et = !0), m = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(c(137, e));
                break;
              default:
                N !== B && Nt(
                  t,
                  e,
                  z,
                  N,
                  n,
                  B
                );
            }
        }
        jc(
          t,
          o,
          m,
          S,
          M,
          x,
          i,
          a
        );
        return;
      case "select":
        N = o = m = z = null;
        for (i in l)
          if (S = l[i], l.hasOwnProperty(i) && S != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = S;
              default:
                n.hasOwnProperty(i) || Nt(
                  t,
                  e,
                  i,
                  null,
                  n,
                  S
                );
            }
        for (a in n)
          if (i = n[a], S = l[a], n.hasOwnProperty(a) && (i != null || S != null))
            switch (a) {
              case "value":
                i !== S && (Et = !0), z = i;
                break;
              case "defaultValue":
                i !== S && (Et = !0), m = i;
                break;
              case "multiple":
                i !== S && (Et = !0), o = i;
              default:
                i !== S && Nt(
                  t,
                  e,
                  a,
                  i,
                  n,
                  S
                );
            }
        e = m, l = o, n = N, z != null ? Aa(t, !!l, z, !1) : !!n != !!l && (e != null ? Aa(t, !!l, e, !0) : Aa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = z = null;
        for (m in l)
          if (a = l[m], l.hasOwnProperty(m) && a != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, m, null, n, a);
            }
        for (o in n)
          if (a = n[o], i = l[o], n.hasOwnProperty(o) && (a != null || i != null))
            switch (o) {
              case "value":
                a !== i && (Et = !0), z = a;
                break;
              case "defaultValue":
                a !== i && (Et = !0), N = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(c(91));
                break;
              default:
                a !== i && Nt(t, e, o, a, n, i);
            }
        Mh(t, z, N);
        return;
      case "option":
        for (var K in l)
          if (z = l[K], l.hasOwnProperty(K) && z != null && !n.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Nt(
                  t,
                  e,
                  K,
                  null,
                  n,
                  z
                );
            }
        for (S in n)
          if (z = n[S], N = l[S], n.hasOwnProperty(S) && z !== N && (z != null || N != null))
            switch (S) {
              case "selected":
                z !== N && (Et = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Nt(
                  t,
                  e,
                  S,
                  z,
                  n,
                  N
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var $ in l)
          z = l[$], l.hasOwnProperty($) && z != null && !n.hasOwnProperty($) && Nt(t, e, $, null, n, z);
        for (M in n)
          if (z = n[M], N = l[M], n.hasOwnProperty(M) && z !== N && (z != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(c(137, e));
                break;
              default:
                Nt(
                  t,
                  e,
                  M,
                  z,
                  n,
                  N
                );
            }
        return;
      default:
        if (Zc(e)) {
          for (var ft in l)
            z = l[ft], l.hasOwnProperty(ft) && z !== void 0 && !n.hasOwnProperty(ft) && js(
              t,
              e,
              ft,
              void 0,
              n,
              z
            );
          for (x in n)
            z = n[x], N = l[x], !n.hasOwnProperty(x) || z === N || z === void 0 && N === void 0 || js(
              t,
              e,
              x,
              z,
              n,
              N
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Nt(t, e, A, null, n, z);
    for (B in n)
      z = n[B], N = l[B], !n.hasOwnProperty(B) || z === N || z == null && N == null || Nt(t, e, B, z, n, N);
  }
  function Y_(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function fg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var a = l[n], i = a.transferSize, o = a.initiatorType, m = a.duration;
        if (i && m && Y_(o)) {
          for (o = 0, m = a.responseEnd, n += 1; n < l.length; n++) {
            var S = l[n], M = S.startTime;
            if (M > m) break;
            var x = S.transferSize, B = S.initiatorType;
            x && Y_(B) && (S = S.responseEnd, o += x * (S < m ? 1 : (m - M) / (S - M)));
          }
          if (--n, e += 8 * (i + o) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Qs = null, Zs = null;
  function ci(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function q_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function w_(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function L_(t, e, l, n) {
    return l = ci(
      l
    ).createElement(t), l[re] = n, l[Oe] = e, _e(l, t, e), ee(l), l;
  }
  function Ks(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Js = null;
  function cg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Js ? !1 : (Js = t, !0) : (Js = null, !1);
  }
  var Fs = typeof setTimeout == "function" ? setTimeout : void 0, rg = typeof clearTimeout == "function" ? clearTimeout : void 0, G_ = typeof Promise == "function" ? Promise : void 0, X_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Fs, sg = typeof queueMicrotask == "function" ? queueMicrotask : typeof G_ < "u" ? function(t) {
    return G_.resolve(null).then(t).catch(og);
  } : Fs;
  function og(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Mn(t) {
    return t === "head";
  }
  function V_(t, e) {
    var l = e, n = 0;
    do {
      var a = l.nextSibling;
      if (t.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(a), su(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          lo(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, lo(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, m = i.nodeName;
            i[Au] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && lo(t.ownerDocument.body);
      l = a;
    } while (l);
    su(e);
  }
  function j_(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function Q_(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var a = n = 0; a < e.length; a++) {
          var i = e[a];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Z_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function hg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ks(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return hg(e, l, t);
  }
  function dg(t) {
    return t.documentElement.clientHeight;
  }
  function _g(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function mg(t, e, l, n, a, i, o, m, S) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var x = M.startViewTransition({
        update: function() {
          var z = M.defaultView, N = z.navigation && z.navigation.transition, K = M.fonts.status;
          n();
          var $ = [];
          if (K === "loaded" && (dg(M), M.fonts.status === "loading" && $.push(M.fonts.ready)), K = $.length, t !== null)
            for (var ft = t.suspenseyImages, A = 0, E = 0; E < ft.length; E++) {
              var D = ft[E];
              if (!D.complete) {
                var H = D.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += h1(D), A > ac) {
                    $.length = K;
                    break;
                  }
                  D = new Promise(
                    _g.bind(D)
                  ), $.push(D);
                }
              }
            }
          if (0 < $.length)
            return z = Promise.race([
              Promise.all($),
              new Promise(function(k) {
                return setTimeout(k, 500);
              })
            ]).then(a, a), (N ? Promise.allSettled([N.finished, z]) : z).then(i, i);
          if (a(), N)
            return N.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      M.__reactViewTransition = x;
      var B = [];
      return x.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < z.length; N++) {
            var K = z[N], $ = K.effect, ft = $.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              B.push(K), K = $.getKeyframes();
              for (var A = ft = void 0, E = !0, D = 0; D < K.length; D++) {
                var H = K[D], k = H.width;
                if (ft === void 0) ft = k;
                else if (ft !== k) {
                  E = !1;
                  break;
                }
                if (k = H.height, A === void 0) A = k;
                else if (A !== k) {
                  E = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              E && ft !== void 0 && A !== void 0 && ($.setKeyframes(K), E = getComputedStyle(
                $.target,
                $.pseudoElement
              ), E.width !== ft || E.height !== A) && (E = K[0], E.width = ft, E.height = A, E = K[K.length - 1], E.width = ft, E.height = A, $.setKeyframes(K));
            }
          }
          o();
        },
        function(z) {
          M.__reactViewTransition === x && (M.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && S(z);
          } finally {
            n(), a(), o();
          }
        }
      ), x.finished.finally(function() {
        for (var z = 0; z < B.length; z++)
          B[z].cancel();
        M.__reactViewTransition === x && (M.__reactViewTransition = null), m();
      }), x;
    } catch {
      return n(), a(), o(), null;
    }
  }
  function sa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  sa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Y({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, sa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < l.length; a++) {
      var i = l[a].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[a]);
    }
    return n;
  }, sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function K_(t) {
    return {
      name: t,
      group: new sa("group", t),
      imagePair: new sa("image-pair", t),
      old: new sa("old", t),
      new: new sa("new", t)
    };
  }
  function Ke(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ke.prototype.addEventListener = function(t, e, l) {
    var n = null, a = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (F_(i, t, e, l) === -1) {
        var o = this, m = e;
        l != null && typeof l != "boolean" && l.once === !0 && (m = function(S) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, S) : e.handleEvent(S);
        }), n !== null && (a = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = au(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: a
        }), p(
          this._fragmentFiber.child,
          !1,
          vg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function vg(t, e, l, n) {
    return R(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  Ke.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = F_(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var i = a.cleanup;
      a = au(a.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        yg,
        t,
        l,
        a
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function yg(t, e, l, n) {
    return R(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function au(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function J_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function F_(t, e, l, n) {
    if (t.length === 0) return -1;
    n = J_(n);
    for (var a = 0; a < t.length; a++) {
      var i = t[a];
      if (i.type === e && i.listener === l && J_(i.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  Ke.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = R(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.addEventListener(
            i.type,
            i.attachedListener,
            au(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (a = 0; a < l.length; a++)
          i = l[a], n.removeEventListener(
            i.type,
            i.attachedListener,
            au(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, Ke.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      k_,
      t,
      void 0,
      void 0
    );
  };
  function k_(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), Dg(t, e));
  }
  Ke.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      $s,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !k_(e[l], t); l--) ;
  };
  function $s(t, e) {
    return e.push(t), !1;
  }
  Ke.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = R(t), t = ci(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      gg,
      t,
      void 0,
      void 0
    ));
  };
  function gg(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ke.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    );
  };
  function pg(t, e) {
    return t.tag === 6 || (t = R(t), e.observe(t)), !1;
  }
  Ke.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        Sg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < yl.length; l++) {
        var n = yl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : yl[e++] = n;
      }
      yl.length = e;
    }
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = R(t), e.unobserve(t)), !1;
  }
  var yl = [], Ws = !1;
  function Tg(t, e, l) {
    yl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ws || (Ws = !0, Ng(function() {
      Ws = !1;
      var n = yl;
      yl = [];
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Ke.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    ), t;
  };
  function bg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = R(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ke.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : R(e).getRootNode(t);
  }, Ke.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      $s,
      l,
      void 0,
      void 0
    );
    var n = R(e);
    if (l.length === 0) {
      if (l = n, C(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var a = n = l.compareDocumentPosition(t);
      return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = R(l).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = R(l[0]), a = R(l[l.length - 1]);
    var i = C(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), m = a.compareDocumentPosition(t), S = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && a === t || S || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Eg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Eg(t, e, l, n, a) {
    var i = jn(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = a.ownerDocument, a === i || a === i.documentElement || a === i.body;
      t: {
        for (i = e, e = b(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = J(
      l,
      i,
      w
    ), e === null ? e = !1 : (p(
      e,
      !0,
      V,
      i,
      l
    ), i = L, L = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = J(
      n,
      i,
      w
    ), e === null ? e = !1 : (p(
      e,
      !0,
      j,
      i,
      n
    ), i = L, q = L = null, e = i !== null)), e) : !1;
  }
  function $_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ke.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(c(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      $s,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = U(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || b(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = R(n), $_(t, l);
        return;
      }
      if (n = R(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var a = e[n];
      a.tag === 6 ? (a = R(a), $_(a, l)) : R(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Og(t, e) {
    return t = R(t), W_(t, e), !1;
  }
  function W_(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function I_(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          au(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, m = 0; m < yl.length; m++) {
        var S = yl[m];
        (S.fragmentInstance !== e || S.observer !== i || S.instance !== t) && (yl[o++] = S);
      }
      yl.length = o, i.observe(t);
    }), W_(t, e));
  }
  function zg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          au(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Tg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Is(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Is(l), Zi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Ag(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Au])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = fl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Mg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = fl(t.nextSibling), t === null)) return null;
    return t;
  }
  function P_(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = fl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ps(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function to(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Cg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function fl(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var eo = null;
  function t1(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return fl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function e1(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Dg(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function Ng(t) {
    X_(function() {
      X_(function(e) {
        return t(e);
      });
    });
  }
  function l1(t, e, l) {
    switch (e = ci(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(c(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(c(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function n1(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Nt(t, e, n, null, ug, a);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === bl && (t.onclick = null), Zi(t);
  }
  function lo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Zi(t);
  }
  var cl = /* @__PURE__ */ new Map(), a1 = /* @__PURE__ */ new Set();
  function ri(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Il = at.d;
  at.d = {
    f: xg,
    r: Rg,
    D: Ug,
    C: Hg,
    L: Bg,
    m: Yg,
    X: wg,
    S: qg,
    M: Lg
  };
  function xg() {
    var t = Il.f(), e = kf();
    return t || e;
  }
  function Rg(t) {
    var e = Ea(t);
    e !== null && e.tag === 5 && e.type === "form" ? id(e) : Il.r(t);
  }
  var uu = typeof document > "u" ? null : document;
  function u1(t, e, l) {
    var n = uu;
    if (n && typeof e == "string" && e) {
      var a = tl(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), a1.has(a) || (a1.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), _e(e, "link", t), ee(e), n.head.appendChild(e)));
    }
  }
  function Ug(t) {
    Il.D(t), u1("dns-prefetch", t, null);
  }
  function Hg(t, e) {
    Il.C(t, e), u1("preconnect", t, e);
  }
  function Bg(t, e, l) {
    Il.L(t, e, l);
    var n = uu;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + tl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + tl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + tl(
        l.imageSizes
      ) + '"]')) : a += '[href="' + tl(t) + '"]';
      var i = a;
      switch (e) {
        case "style":
          i = iu(t);
          break;
        case "script":
          i = fu(t);
      }
      if (!(cl.has(i) || (t = Y(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), cl.set(i, t), n.querySelector(a) !== null || e === "style" && n.querySelector(si(i)) || e === "script" && n.querySelector(oi(i))))) {
        var o = n.createElement("link");
        _e(o, "link", t), e === "style" && (o[Qi] = !0, o.onload = o.onerror = function() {
          gh(o);
        }), ee(o), n.head.appendChild(o);
      }
    }
  }
  function Yg(t, e) {
    Il.m(t, e);
    var l = uu;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + tl(n) + '"][href="' + tl(t) + '"]', i = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = fu(t);
      }
      if (!cl.has(i) && (t = Y({ rel: "modulepreload", href: t }, e), cl.set(i, t), l.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(oi(i)))
              return;
        }
        n = l.createElement("link"), _e(n, "link", t), ee(n), l.head.appendChild(n);
      }
    }
  }
  function qg(t, e, l) {
    Il.S(t, e, l);
    var n = uu;
    if (n && t) {
      var a = Oa(n).hoistableStyles, i = iu(t);
      e = e || "default";
      var o = a.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          si(i)
        ))
          m.loading = 5;
        else {
          t = Y(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = cl.get(i)) && no(t, l);
          var S = o = n.createElement("link");
          ee(S), _e(S, "link", t), S._p = new Promise(function(M, x) {
            S.onload = M, S.onerror = x;
          }), S.addEventListener("load", function() {
            m.loading |= 1;
          }), S.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, lc(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: m
        }, a.set(i, o);
      }
    }
  }
  function wg(t, e) {
    Il.X(t, e);
    var l = uu;
    if (l && t) {
      var n = Oa(l).hoistableScripts, a = fu(t), i = n.get(a);
      i || (i = l.querySelector(oi(a)), i || (t = Y({ src: t, async: !0 }, e), (e = cl.get(a)) && ao(t, e), i = l.createElement("script"), ee(i), _e(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function Lg(t, e) {
    Il.M(t, e);
    var l = uu;
    if (l && t) {
      var n = Oa(l).hoistableScripts, a = fu(t), i = n.get(a);
      i || (i = l.querySelector(oi(a)), i || (t = Y({ src: t, async: !0, type: "module" }, e), (e = cl.get(a)) && ao(t, e), i = l.createElement("script"), ee(i), _e(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function i1(t, e, l, n) {
    var a = (a = nn.current) ? ri(a) : null;
    if (!a) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = iu(l.href), e = Oa(
          a
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = iu(l.href);
          var i = Oa(
            a
          ).hoistableStyles, o = i.get(t);
          if (o || (a = a.ownerDocument || a, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = a.querySelector(
            si(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = cl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, cl.set(t, i)), Gg(
            a,
            t,
            i,
            o.state
          ))), e && n === null)
            throw Error(c(528, ""));
          return o;
        }
        if (e && n !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = fu(l), e = Oa(
          a
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, t));
    }
  }
  function iu(t) {
    return 'href="' + tl(t) + '"';
  }
  function si(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function f1(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Gg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Qi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Qi] = !0, e.onload = e.onerror = gh.bind(null, e), _e(e, "link", l), ee(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function fu(t) {
    return '[src="' + tl(t) + '"]';
  }
  function oi(t) {
    return "script[async]" + t;
  }
  function c1(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + tl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, ee(n), n;
          var a = Y({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), ee(n), _e(n, "style", a), lc(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = iu(l.href);
          var i = t.querySelector(
            si(a)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ee(i), i;
          n = f1(l), (a = cl.get(a)) && no(n, a), i = (t.ownerDocument || t).createElement("link"), ee(i);
          var o = i;
          return o._p = new Promise(function(m, S) {
            o.onload = m, o.onerror = S;
          }), _e(i, "link", n), e.state.loading |= 4, lc(i, l.precedence, t), e.instance = i;
        case "script":
          return i = fu(l.src), (a = t.querySelector(
            oi(i)
          )) ? (e.instance = a, ee(a), a) : (n = l, (a = cl.get(i)) && (n = Y({}, l), ao(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), ee(a), _e(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(c(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, lc(n, l.precedence, t));
    return e.instance;
  }
  function lc(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, i = a, o = 0; o < n.length; o++) {
      var m = n[o];
      if (m.dataset.precedence === e) i = m;
      else if (i !== a) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function no(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function ao(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var nc = null;
  function r1(t, e, l) {
    if (nc === null) {
      var n = /* @__PURE__ */ new Map(), a = nc = /* @__PURE__ */ new Map();
      a.set(l, n);
    } else
      a = nc, n = a.get(l), n || (n = /* @__PURE__ */ new Map(), a.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
      var i = l[a];
      if (!(i[Au] || i[re] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var m = n.get(o);
        m ? m.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function uo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Xg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function s1(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function o1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function h1(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function d1(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += h1(e), t.suspenseyImages.push(e)), t = Qg.bind(t), e.decode().then(t, t));
  }
  function Vg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var a = iu(n.href), i = e.querySelector(
          si(a)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = hi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ee(i);
          return;
        }
        i = e.ownerDocument || e, n = f1(n), (a = cl.get(a)) && no(n, a), i = i.createElement("link"), ee(i);
        var o = i;
        o._p = new Promise(function(m, S) {
          o.onload = m, o.onerror = S;
        }), _e(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = hi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var ac = 0;
  function jg(t, e) {
    return t.stylesheets && t.count === 0 && ic(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && ic(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ac === 0 && (ac = 62500 * fg());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ic(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > ac ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function _1(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ic(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function hi() {
    this.count--, _1(this);
  }
  function Qg() {
    this.imgCount--, _1(this);
  }
  var uc = null;
  function ic(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, uc = /* @__PURE__ */ new Map(), e.forEach(Zg, t), uc = null, hi.call(t));
  }
  function Zg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = uc.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), uc.set(t, l);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < a.length; i++) {
          var o = a[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      a = e.instance, o = a.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, a), l.set(o, a), this.count++, n = hi.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), i ? i.parentNode.insertBefore(a, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var cu = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: ql,
    _currentValue2: ql,
    _threadCount: 0
  };
  function Kg(t, e, l, n, a, i, o, m, S) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Lc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Lc(0), this.hiddenUpdates = Lc(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function m1(t, e, l, n, a, i, o, m, S, M, x, B) {
    return t = new Kg(
      t,
      e,
      l,
      o,
      S,
      M,
      x,
      B,
      m
    ), e = 1, i === !0 && (e |= 24), i = ze(3, null, null, e), t.current = i, i.stateNode = t, e = Sr(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Or(i), t;
  }
  function v1(t) {
    return t ? (t = Ha, t) : Ha;
  }
  function y1(t, e, l, n, a, i) {
    a = v1(a), n.context === null ? n.context = a : n.pendingContext = a, n = mn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = vn(t, n, e), l !== null && (De(l, t, e), ju(l, t, e));
  }
  function g1(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function io(t, e) {
    g1(t, e), (t = t.alternate) && g1(t, e);
  }
  function p1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Jn(t, 67108864);
      e !== null && De(e, t, 67108864), io(t, 67108864);
    }
  }
  function S1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ze();
      e = Gc(e);
      var l = Jn(t, e);
      l !== null && De(l, t, e), io(t, e);
    }
  }
  var ru = !0;
  function Jg(t, e, l, n) {
    var a = I.T;
    I.T = null;
    var i = at.p;
    try {
      at.p = 2, fo(t, e, l, n);
    } finally {
      at.p = i, I.T = a;
    }
  }
  function Fg(t, e, l, n) {
    var a = I.T;
    I.T = null;
    var i = at.p;
    try {
      at.p = 8, fo(t, e, l, n);
    } finally {
      at.p = i, I.T = a;
    }
  }
  function fo(t, e, l, n) {
    if (ru) {
      var a = co(n);
      if (a === null)
        Vs(
          t,
          e,
          n,
          fc,
          l
        ), b1(t, n);
      else if ($g(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (b1(t, n), e & 4 && -1 < kg.indexOf(t)) {
        for (; a !== null; ) {
          var i = Ea(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Vn(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - we(o);
                      m.entanglements[1] |= S, o &= ~S;
                    }
                    Rl(i), (zt & 6) === 0 && (Kf = Ye() + 500, ui(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Jn(i, 2), m !== null && De(m, i, 2), kf(), io(i, 2);
            }
          if (i = co(n), i === null && Vs(
            t,
            e,
            n,
            fc,
            l
          ), i === a) break;
          a = i;
        }
        a !== null && n.stopPropagation();
      } else
        Vs(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function co(t) {
    return t = Jc(t), ro(t);
  }
  var fc = null;
  function ro(t) {
    if (fc = null, t = jn(t), t !== null) {
      var e = s(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return fc = t, null;
  }
  function T1(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (fv()) {
          case ih:
            return 2;
          case fh:
            return 8;
          case Li:
          case cv:
            return 32;
          case ch:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var so = !1, Cn = null, Dn = null, Nn = null, di = /* @__PURE__ */ new Map(), _i = /* @__PURE__ */ new Map(), xn = [], kg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function b1(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Cn = null;
        break;
      case "dragenter":
      case "dragleave":
        Dn = null;
        break;
      case "mouseover":
      case "mouseout":
        Nn = null;
        break;
      case "pointerover":
      case "pointerout":
        di.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _i.delete(e.pointerId);
    }
  }
  function mi(t, e, l, n, a, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [a]
    }, e !== null && (e = Ea(e), e !== null && p1(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function $g(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return Cn = mi(
          Cn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "dragenter":
        return Dn = mi(
          Dn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "mouseover":
        return Nn = mi(
          Nn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "pointerover":
        var i = a.pointerId;
        return di.set(
          i,
          mi(
            di.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return i = a.pointerId, _i.set(
          i,
          mi(
            _i.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function E1(t) {
    var e = jn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, mh(t.priority, function() {
              S1(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, mh(t.priority, function() {
              S1(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function cc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = co(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Kc = n, l.target.dispatchEvent(n), Kc = null;
      } else
        return e = Ea(l), e !== null && p1(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function O1(t, e, l) {
    cc(t) && l.delete(e);
  }
  function Wg() {
    so = !1, Cn !== null && cc(Cn) && (Cn = null), Dn !== null && cc(Dn) && (Dn = null), Nn !== null && cc(Nn) && (Nn = null), di.forEach(O1), _i.forEach(O1);
  }
  function rc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, so || (so = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      Wg
    )));
  }
  var sc = null;
  function z1(t) {
    sc !== t && (sc = t, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      function() {
        sc === t && (sc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], a = t[e + 2];
          if (typeof n != "function") {
            if (ro(n || l) === null)
              continue;
            break;
          }
          var i = Ea(l);
          i !== null && (t.splice(e, 3), e -= 3, Zr(
            i,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function su(t) {
    function e(S) {
      return rc(S, t);
    }
    Cn !== null && rc(Cn, t), Dn !== null && rc(Dn, t), Nn !== null && rc(Nn, t), di.forEach(e), _i.forEach(e);
    for (var l = 0; l < xn.length; l++) {
      var n = xn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < xn.length && (l = xn[0], l.blockedOn === null); )
      E1(l), l.blockedOn === null && xn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], i = l[n + 1], o = a[Oe] || null;
        if (typeof i == "function")
          o || z1(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (a = i, o = i[Oe] || null)
              m = o.formAction;
            else if (ro(a) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), z1(l);
        }
      }
  }
  function A1() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return a = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function oo(t) {
    this._internalRoot = t;
  }
  oc.prototype.render = oo.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(c(409));
    var l = e.current, n = Ze();
    y1(l, n, t, e, null, null);
  }, oc.prototype.unmount = oo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      y1(t.current, 2, null, t, null, null), kf(), e[ba] = null;
    }
  };
  function oc(t) {
    this._internalRoot = t;
  }
  oc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = _h();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < xn.length && e !== 0 && e < xn[l].priority; l++) ;
      xn.splice(l, 0, t), l === 0 && E1(t);
    }
  };
  var M1 = u.version;
  if (M1 !== "19.3.1")
    throw Error(
      c(
        527,
        M1,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(c(188)) : (t = Object.keys(t).join(","), Error(c(268, t)));
    return t = g(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ig = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: I,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var hc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hc.isDisabled && hc.supportsFiber)
      try {
        Eu = hc.inject(
          Ig
        ), qe = hc;
      } catch {
      }
  }
  return yi.createRoot = function(t, e) {
    if (!r(t)) throw Error(c(299));
    var l = !1, n = "", a = vd, i = yd, o = gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = m1(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      a,
      i,
      o,
      A1
    ), t[ba] = e.current, Xs(t), new oo(e);
  }, yi.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(c(299));
    var n = !1, a = "", i = vd, o = yd, m = gd, S = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (S = l.formState)), e = m1(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      a,
      S,
      i,
      o,
      m,
      A1
    ), e.context = v1(null), l = e.current, n = Ze(), n = Gc(n), a = mn(n), a.callback = null, vn(l, a, n), l = n, e.current.lanes = l, zu(e, l), Rl(e), t[ba] = e.current, Xs(t), new oc(e);
  }, yi.version = "19.3.1", yi;
}
var q1;
function m2() {
  if (q1) return vo.exports;
  q1 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), vo.exports = _2(), vo.exports;
}
var im = m2();
const v2 = /* @__PURE__ */ Mc(im), y2 = /* @__PURE__ */ Ac({
  __proto__: null,
  default: v2
}, [im]);
function Pl(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function fm(_, u) {
  _.prototype = Object.create(u.prototype), _.prototype.constructor = _, _.__proto__ = u;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var We = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ai = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Go, ve, Lt, sl = 1e8, Rt = 1 / sl, Mo = Math.PI * 2, g2 = Mo / 4, p2 = 0, cm = Math.sqrt, S2 = Math.cos, T2 = Math.sin, ue = function(u) {
  return typeof u == "string";
}, Kt = function(u) {
  return typeof u == "function";
}, en = function(u) {
  return typeof u == "number";
}, Xo = function(u) {
  return typeof u > "u";
}, Yl = function(u) {
  return typeof u == "object";
}, xe = function(u) {
  return u !== !1;
}, Vo = function() {
  return typeof window < "u";
}, dc = function(u) {
  return Kt(u) || ue(u);
}, rm = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, pe = Array.isArray, b2 = /random\([^)]+\)/g, E2 = /,\s*/g, w1 = /(?:-?\.?\d|\.)+/gi, sm = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, hu = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, po = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, om = /[+-]=-?[.\d]+/, O2 = /[^,'"\[\]\s]+/gi, z2 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Vt, Ul, Co, jo, Ie = {}, yc = {}, hm, dm = function(u) {
  return (yc = yu(u, Ie)) && Be;
}, Qo = function(u, f) {
  return console.warn("Invalid property", u, "set to", f, "Missing plugin? gsap.registerPlugin()");
}, Mi = function(u, f) {
  return !f && console.warn(u);
}, _m = function(u, f) {
  return u && (Ie[u] = f) && yc && (yc[u] = f) || Ie;
}, Ci = function() {
  return 0;
}, A2 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, _c = {
  suppressEvents: !0,
  kill: !1
}, M2 = {
  suppressEvents: !0
}, Zo = {}, Yn = [], Do = {}, mm, Je = {}, So = {}, L1 = 30, mc = [], Ko = "", Jo = function(u) {
  var f = u[0], c, r;
  if (Yl(f) || Kt(f) || (u = [u]), !(c = (f._gsap || {}).harness)) {
    for (r = mc.length; r-- && !mc[r].targetTest(f); )
      ;
    c = mc[r];
  }
  for (r = u.length; r--; )
    u[r] && (u[r]._gsap || (u[r]._gsap = new qm(u[r], c))) || u.splice(r, 1);
  return u;
}, ma = function(u) {
  return u._gsap || Jo(ol(u))[0]._gsap;
}, vm = function(u, f, c) {
  return (c = u[f]) && Kt(c) ? u[f]() : Xo(c) && u.getAttribute && u.getAttribute(f) || c;
}, Re = function(u, f) {
  return (u = u.split(",")).forEach(f) || u;
}, Ft = function(u) {
  return Math.round(u * 1e5) / 1e5 || 0;
}, Xt = function(u) {
  return Math.round(u * 1e7) / 1e7 || 0;
}, _u = function(u, f) {
  var c = f.charAt(0), r = parseFloat(f.substr(2));
  return u = parseFloat(u), c === "+" ? u + r : c === "-" ? u - r : c === "*" ? u * r : u / r;
}, C2 = function(u, f) {
  for (var c = f.length, r = 0; u.indexOf(f[r]) < 0 && ++r < c; )
    ;
  return r < c;
}, gc = function() {
  var u = Yn.length, f = Yn.slice(0), c, r;
  for (Do = {}, Yn.length = 0, c = 0; c < u; c++)
    r = f[c], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Fo = function(u) {
  return !!(u._initted || u._startAt || u.add);
}, ym = function(u, f, c, r) {
  Yn.length && !ve && gc(), u.render(f, c, !!(ve && f < 0 && Fo(u))), Yn.length && !ve && gc();
}, gm = function(u) {
  var f = parseFloat(u);
  return (f || f === 0) && (u + "").match(O2).length < 2 ? f : ue(u) ? u.trim() : u;
}, pm = function(u) {
  return u;
}, Pe = function(u, f) {
  for (var c in f)
    c in u || (u[c] = f[c]);
  return u;
}, D2 = function(u) {
  return function(f, c) {
    for (var r in c)
      r in f || r === "duration" && u || r === "ease" || (f[r] = c[r]);
  };
}, yu = function(u, f) {
  for (var c in f)
    u[c] = f[c];
  return u;
}, G1 = function _(u, f) {
  for (var c in f)
    c !== "__proto__" && c !== "constructor" && c !== "prototype" && (u[c] = Yl(f[c]) ? _(u[c] || (u[c] = {}), f[c]) : f[c]);
  return u;
}, pc = function(u, f) {
  var c = {}, r;
  for (r in u)
    r in f || (c[r] = u[r]);
  return c;
}, bi = function(u) {
  var f = u.parent || Vt, c = u.keyframes ? D2(pe(u.keyframes)) : Pe;
  if (xe(u.inherit))
    for (; f; )
      c(u, f.vars.defaults), f = f.parent || f._dp;
  return u;
}, N2 = function(u, f) {
  for (var c = u.length, r = c === f.length; r && c-- && u[c] === f[c]; )
    ;
  return c < 0;
}, Sm = function(u, f, c, r, s) {
  var h = u[r], d;
  if (s)
    for (d = f[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (f._next = h._next, h._next = f) : (f._next = u[c], u[c] = f), f._next ? f._next._prev = f : u[r] = f, f._prev = h, f.parent = f._dp = u, f;
}, Cc = function(u, f, c, r) {
  c === void 0 && (c = "_first"), r === void 0 && (r = "_last");
  var s = f._prev, h = f._next;
  s ? s._next = h : u[c] === f && (u[c] = h), h ? h._prev = s : u[r] === f && (u[r] = s), f._next = f._prev = f.parent = null;
}, wn = function(u, f) {
  u.parent && (!f || u.parent.autoRemoveChildren) && u.parent.remove && u.parent.remove(u), u._act = 0;
}, va = function(u, f) {
  if (u && (!f || f._end > u._dur || f._start < 0))
    for (var c = u; c; )
      c._dirty = 1, c = c.parent;
  return u;
}, x2 = function(u) {
  for (var f = u.parent; f && f.parent; )
    f._dirty = 1, f.totalDuration(), f = f.parent;
  return u;
}, No = function(u, f, c, r) {
  return u._startAt && (ve ? u._startAt.revert(_c) : u.vars.immediateRender && !u.vars.autoRevert || u._startAt.render(f, !0, r));
}, R2 = function _(u) {
  return !u || u._ts && _(u.parent);
}, X1 = function(u) {
  return u._repeat ? gu(u._tTime, u = u.duration() + u._rDelay) * u : 0;
}, gu = function(u, f) {
  var c = Math.floor(u = Xt(u / f));
  return u && c === u ? c - 1 : c;
}, Sc = function(u, f) {
  return (u - f._start) * f._ts + (f._ts >= 0 ? 0 : f._dirty ? f.totalDuration() : f._tDur);
}, Dc = function(u) {
  return u._end = Xt(u._start + (u._tDur / Math.abs(u._ts || u._rts || Rt) || 0));
}, Nc = function(u, f) {
  var c = u._dp;
  return c && c.smoothChildTiming && u._ts && (u._start = Xt(c._time - (u._ts > 0 ? f / u._ts : ((u._dirty ? u.totalDuration() : u._tDur) - f) / -u._ts)), Dc(u), c._dirty || va(c, u)), u;
}, Tm = function(u, f) {
  var c;
  if ((f._time || !f._dur && f._initted || f._start < u._time && (f._dur || !f.add)) && (c = Sc(u.rawTime(), f), (!f._dur || Bi(0, f.totalDuration(), c) - f._tTime > Rt) && f.render(c, !0)), va(u, f)._dp && u._initted && u._time >= u._dur && u._ts) {
    if (u._dur < u.duration())
      for (c = u; c._dp; )
        c.rawTime() >= 0 && c.totalTime(c._tTime), c = c._dp;
    u._zTime = -Rt;
  }
}, Hl = function(u, f, c, r) {
  return f.parent && wn(f), f._start = Xt((en(c) ? c : !c && Tc(f) && (!u._last || u._last._start >= u._time) ? u._last ? u._last._start : u._time : c || u !== Vt ? rl(u, c, f) : u._time) + f._delay), f._end = Xt(f._start + (f.totalDuration() / Math.abs(f.timeScale()) || 0)), Sm(u, f, "_first", "_last", u._sort ? "_start" : 0), Tc(f) || (u._recent = f), r || Tm(u, f), u._ts < 0 && Nc(u, u._tTime), u;
}, bm = function(u, f) {
  return (Ie.ScrollTrigger || Qo("scrollTrigger", f)) && Ie.ScrollTrigger.create(f, u);
}, Em = function(u, f, c, r, s) {
  if ($o(u, f, s), !u._initted)
    return 1;
  if (!c && u._pt && !ve && (u._dur && u.vars.lazy !== !1 || !u._dur && u.vars.lazy) && mm !== Fe.frame)
    return Yn.push(u), u._lazy = [s, r], 1;
}, U2 = function _(u) {
  var f = u.parent;
  return f && f._ts && f._initted && !f._lock && (f.rawTime() < 0 || _(f));
}, Tc = function(u) {
  var f = u.data;
  return f === "isFromStart" || f === "isStart";
}, H2 = function(u, f, c, r) {
  var s = u.ratio, h = f < 0 || !f && (!u._start && U2(u) && !(!u._initted && Tc(u)) || (u._ts < 0 || u._dp._ts < 0) && !Tc(u)) ? 0 : 1, d = u._rDelay, y = 0, g, v, p;
  if (d && u._repeat && (y = Bi(0, u._tDur, f), v = gu(y, d), u._yoyo && v & 1 && (h = 1 - h), v !== gu(u._tTime, d) && (s = 1 - h, u.vars.repeatRefresh && u._initted && u.invalidate())), h !== s || ve || r || u._zTime === Rt || !f && u._zTime) {
    if (!u._initted && Em(u, f, r, c, y))
      return;
    for (p = u._zTime, u._zTime = f || (c ? Rt : 0), c || (c = f && !p), u.ratio = h, u._from && (h = 1 - h), u._time = 0, u._tTime = y, g = u._pt; g; )
      g.r(h, g.d), g = g._next;
    f < 0 && No(u, f, c, !0), u._onUpdate && !c && ke(u, "onUpdate"), y && u._repeat && !c && u.parent && ke(u, "onRepeat"), (f >= u._tDur || f < 0) && u.ratio === h && (h && wn(u, 1), !c && !ve && (ke(u, h ? "onComplete" : "onReverseComplete", !0), u._prom && u._prom()));
  } else u._zTime || (u._zTime = f);
}, B2 = function(u, f, c) {
  var r;
  if (c > f)
    for (r = u._first; r && r._start <= c; ) {
      if (r.data === "isPause" && r._start > f)
        return r;
      r = r._next;
    }
  else
    for (r = u._last; r && r._start >= c; ) {
      if (r.data === "isPause" && r._start < f)
        return r;
      r = r._prev;
    }
}, pu = function(u, f, c, r) {
  var s = u._repeat, h = Xt(f) || 0, d = u._tTime / u._tDur;
  return d && !r && (u._time *= h / u._dur), u._dur = h, u._tDur = s ? s < 0 ? 1e10 : Xt(h * (s + 1) + u._rDelay * s) : h, d > 0 && !r && Nc(u, u._tTime = u._tDur * d), u.parent && Dc(u), c || va(u.parent, u), u;
}, V1 = function(u) {
  return u instanceof Ne ? va(u) : pu(u, u._dur);
}, Y2 = {
  _start: 0,
  endTime: Ci,
  totalDuration: Ci
}, rl = function _(u, f, c) {
  var r = u.labels, s = u._recent || Y2, h = u.duration() >= sl ? s.endTime(!1) : u._dur, d, y, g;
  return ue(f) && (isNaN(f) || f in r) ? (y = f.charAt(0), g = f.substr(-1) === "%", d = f.indexOf("="), y === "<" || y === ">" ? (d >= 0 && (f = f.replace(/=/, "")), (y === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(f.substr(1)) || 0) * (g ? (d < 0 ? s : c).totalDuration() / 100 : 1)) : d < 0 ? (f in r || (r[f] = h), r[f]) : (y = parseFloat(f.charAt(d - 1) + f.substr(d + 1)), g && c && (y = y / 100 * (pe(c) ? c[0] : c).totalDuration()), d > 1 ? _(u, f.substr(0, d - 1), c) + y : h + y)) : f == null ? h : +f;
}, Ei = function(u, f, c) {
  var r = en(f[1]), s = (r ? 2 : 1) + (u < 2 ? 0 : 1), h = f[s], d, y;
  if (r && (h.duration = f[1]), h.parent = c, u) {
    for (d = h, y = c; y && !("immediateRender" in d); )
      d = y.vars.defaults || {}, y = xe(y.vars.inherit) && y.parent;
    h.immediateRender = xe(d.immediateRender), u < 2 ? h.runBackwards = 1 : h.startAt = f[s - 1];
  }
  return new Pt(f[0], h, f[s + 1]);
}, Xn = function(u, f) {
  return u || u === 0 ? f(u) : f;
}, Bi = function(u, f, c) {
  return c < u ? u : c > f ? f : c;
}, ge = function(u, f) {
  return !ue(u) || !(f = z2.exec(u)) ? "" : f[1];
}, q2 = function(u, f, c) {
  return Xn(c, function(r) {
    return Bi(u, f, r);
  });
}, xo = [].slice, Om = function(u, f) {
  return u && Yl(u) && "length" in u && (!f && !u.length || u.length - 1 in u && Yl(u[0])) && !u.nodeType && u !== Ul;
}, w2 = function(u, f, c) {
  return c === void 0 && (c = []), u.forEach(function(r) {
    var s;
    return ue(r) && !f || Om(r, 1) ? (s = c).push.apply(s, ol(r)) : c.push(r);
  }) || c;
}, ol = function(u, f, c) {
  return Lt && !f && Lt.selector ? Lt.selector(u) : ue(u) && !c && (Co || !Su()) ? xo.call((f || jo).querySelectorAll(u), 0) : pe(u) ? w2(u, c) : Om(u) ? xo.call(u, 0) : u ? [u] : [];
}, Ro = function(u) {
  return u = ol(u)[0] || Mi("Invalid scope") || {}, function(f) {
    var c = u.current || u.nativeElement || u;
    return ol(f, c.querySelectorAll ? c : c === u ? Mi("Invalid scope") || jo.createElement("div") : u);
  };
}, zm = function(u) {
  return u.sort(function() {
    return 0.5 - Math.random();
  });
}, Am = function(u) {
  if (Kt(u))
    return u;
  var f = Yl(u) ? u : {
    each: u
  }, c = ya(f.ease), r = f.from || 0, s = parseFloat(f.base) || 0, h = {}, d = r > 0 && r < 1, y = isNaN(r) || d, g = f.axis, v = r, p = r;
  return ue(r) ? v = p = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && y && (v = r[0], p = r[1]), function(b, C, U) {
    var T = (U || f).length, R = h[T], L, q, V, j, w, J, Y, X, Z;
    if (!R) {
      if (Z = f.grid === "auto" ? 0 : (f.grid || [1, sl])[1], !Z) {
        for (Y = -sl; Y < (Y = U[Z++].getBoundingClientRect().left) && Z < T; )
          ;
        Z < T && Z--;
      }
      for (R = h[T] = [], L = y ? Math.min(Z, T) * v - 0.5 : r % Z, q = Z === sl ? 0 : y ? T * p / Z - 0.5 : r / Z | 0, Y = 0, X = sl, J = 0; J < T; J++)
        V = J % Z - L, j = q - (J / Z | 0), R[J] = w = g ? Math.abs(g === "y" ? j : V) : cm(V * V + j * j), w > Y && (Y = w), w < X && (X = w);
      r === "random" && zm(R), R.max = Y - X, R.min = X, R.v = T = (parseFloat(f.amount) || parseFloat(f.each) * (Z > T ? T - 1 : g ? g === "y" ? T / Z : Z : Math.max(Z, T / Z)) || 0) * (r === "edges" ? -1 : 1), R.b = T < 0 ? s - T : s, R.u = ge(f.amount || f.each) || 0, c = c && T < 0 ? W2(c) : c;
    }
    return T = (R[b] - R.min) / R.max || 0, Xt(R.b + (c ? c(T) : T) * R.v) + R.u;
  };
}, Uo = function(u) {
  var f = Math.pow(10, ((u + "").split(".")[1] || "").length);
  return function(c) {
    var r = Xt(Math.round(parseFloat(c) / u) * u * f);
    return (r - r % 1) / f + (en(c) ? 0 : ge(c));
  };
}, Mm = function(u, f) {
  var c = pe(u), r, s;
  return !c && Yl(u) && (r = c = u.radius || sl, u.values ? (u = ol(u.values), (s = !en(u[0])) && (r *= r)) : u = Uo(u.increment)), Xn(f, c ? Kt(u) ? function(h) {
    return s = u(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), y = parseFloat(s ? h.y : 0), g = sl, v = 0, p = u.length, b, C; p--; )
      s ? (b = u[p].x - d, C = u[p].y - y, b = b * b + C * C) : b = Math.abs(u[p] - d), b < g && (g = b, v = p);
    return v = !r || g <= r ? u[v] : h, s || v === h || en(h) ? v : v + ge(h);
  } : Uo(u));
}, Cm = function(u, f, c, r) {
  return Xn(pe(u) ? !f : c === !0 ? !!(c = 0) : !r, function() {
    return pe(u) ? u[~~(Math.random() * u.length)] : (c = c || 1e-5) && (r = c < 1 ? Math.pow(10, (c + "").length - 2) : 1) && Math.floor(Math.round((u - c / 2 + Math.random() * (f - u + c * 0.99)) / c) * c * r) / r;
  });
}, L2 = function() {
  for (var u = arguments.length, f = new Array(u), c = 0; c < u; c++)
    f[c] = arguments[c];
  return function(r) {
    return f.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, G2 = function(u, f) {
  return function(c) {
    return u(parseFloat(c)) + (f || ge(c));
  };
}, X2 = function(u, f, c) {
  return Nm(u, f, 0, 1, c);
}, Dm = function(u, f, c) {
  return Xn(c, function(r) {
    return u[~~f(r)];
  });
}, V2 = function _(u, f, c) {
  var r = f - u;
  return pe(u) ? Dm(u, _(0, u.length), f) : Xn(c, function(s) {
    return (r + (s - u) % r) % r + u;
  });
}, j2 = function _(u, f, c) {
  var r = f - u, s = r * 2;
  return pe(u) ? Dm(u, _(0, u.length - 1), f) : Xn(c, function(h) {
    return h = (s + (h - u) % s) % s || 0, u + (h > r ? s - h : h);
  });
}, Di = function(u) {
  return u.replace(b2, function(f) {
    var c = f.indexOf("[") + 1, r = f.substring(c || 7, c ? f.indexOf("]") : f.length - 1).split(E2);
    return Cm(c ? r : +r[0], c ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Nm = function(u, f, c, r, s) {
  var h = f - u, d = r - c;
  return Xn(s, function(y) {
    return c + ((y - u) / h * d || 0);
  });
}, Q2 = function _(u, f, c, r) {
  var s = isNaN(u + f) ? 0 : function(C) {
    return (1 - C) * u + C * f;
  };
  if (!s) {
    var h = ue(u), d = {}, y, g, v, p, b;
    if (c === !0 && (r = 1) && (c = null), h)
      u = {
        p: u
      }, f = {
        p: f
      };
    else if (pe(u) && !pe(f)) {
      for (v = [], p = u.length, b = p - 2, g = 1; g < p; g++)
        v.push(_(u[g - 1], u[g]));
      p--, s = function(U) {
        U *= p;
        var T = Math.min(b, ~~U);
        return v[T](U - T);
      }, c = f;
    } else r || (u = yu(pe(u) ? [] : {}, u));
    if (!v) {
      for (y in f)
        ko.call(d, u, y, "get", f[y]);
      s = function(U) {
        return Po(U, d) || (h ? u.p : u);
      };
    }
  }
  return Xn(c, s);
}, j1 = function(u, f, c) {
  var r = u.labels, s = sl, h, d, y;
  for (h in r)
    d = r[h] - f, d < 0 == !!c && d && s > (d = Math.abs(d)) && (y = h, s = d);
  return y;
}, ke = function(u, f, c) {
  var r = u.vars, s = r[f], h = Lt, d = u._ctx, y, g, v;
  if (s)
    return y = r[f + "Params"], g = r.callbackScope || u, c && Yn.length && gc(), d && (Lt = d), v = y ? s.apply(g, y) : s.call(g), Lt = h, v;
}, Si = function(u) {
  return wn(u), u.scrollTrigger && u.scrollTrigger.kill(!!ve), u.progress() < 1 && ke(u, "onInterrupt"), u;
}, du, xm = [], Rm = function(u) {
  if (u)
    if (u = !u.name && u.default || u, Vo() || u.headless) {
      var f = u.name, c = Kt(u), r = f && !c && u.init ? function() {
        this._props = [];
      } : u, s = {
        init: Ci,
        render: Po,
        add: ko,
        kill: fp,
        modifier: ip,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: Io,
        aliases: {},
        register: 0
      };
      if (Su(), u !== r) {
        if (Je[f])
          return;
        Pe(r, Pe(pc(u, s), h)), yu(r.prototype, yu(s, pc(u, h))), Je[r.prop = f] = r, u.targetTest && (mc.push(r), Zo[f] = 1), f = (f === "css" ? "CSS" : f.charAt(0).toUpperCase() + f.substr(1)) + "Plugin";
      }
      _m(f, r), u.register && u.register(Be, r, Ue);
    } else
      xm.push(u);
}, Ht = 255, Ti = {
  aqua: [0, Ht, Ht],
  lime: [0, Ht, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Ht],
  navy: [0, 0, 128],
  white: [Ht, Ht, Ht],
  olive: [128, 128, 0],
  yellow: [Ht, Ht, 0],
  orange: [Ht, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Ht, 0, 0],
  pink: [Ht, 192, 203],
  cyan: [0, Ht, Ht],
  transparent: [Ht, Ht, Ht, 0]
}, To = function(u, f, c) {
  return u += u < 0 ? 1 : u > 1 ? -1 : 0, (u * 6 < 1 ? f + (c - f) * u * 6 : u < 0.5 ? c : u * 3 < 2 ? f + (c - f) * (2 / 3 - u) * 6 : f) * Ht + 0.5 | 0;
}, Um = function(u, f, c) {
  var r = u ? en(u) ? [u >> 16, u >> 8 & Ht, u & Ht] : 0 : Ti.black, s, h, d, y, g, v, p, b, C, U;
  if (!r) {
    if (u.substr(-1) === "," && (u = u.substr(0, u.length - 1)), Ti[u])
      r = Ti[u];
    else if (u.charAt(0) === "#") {
      if (u.length < 6 && (s = u.charAt(1), h = u.charAt(2), d = u.charAt(3), u = "#" + s + s + h + h + d + d + (u.length === 5 ? u.charAt(4) + u.charAt(4) : "")), u.length === 9)
        return r = parseInt(u.substr(1, 6), 16), [r >> 16, r >> 8 & Ht, r & Ht, parseInt(u.substr(7), 16) / 255];
      u = parseInt(u.substr(1), 16), r = [u >> 16, u >> 8 & Ht, u & Ht];
    } else if (u.substr(0, 3) === "hsl") {
      if (r = U = u.match(w1), !f)
        y = +r[0] % 360 / 360, g = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (g + 1) : v + g - v * g, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = To(y + 1 / 3, s, h), r[1] = To(y, s, h), r[2] = To(y - 1 / 3, s, h);
      else if (~u.indexOf("="))
        return r = u.match(sm), c && r.length < 4 && (r[3] = 1), r;
    } else
      r = u.match(w1) || Ti.transparent;
    r = r.map(Number);
  }
  return f && !U && (s = r[0] / Ht, h = r[1] / Ht, d = r[2] / Ht, p = Math.max(s, h, d), b = Math.min(s, h, d), v = (p + b) / 2, p === b ? y = g = 0 : (C = p - b, g = v > 0.5 ? C / (2 - p - b) : C / (p + b), y = p === s ? (h - d) / C + (h < d ? 6 : 0) : p === h ? (d - s) / C + 2 : (s - h) / C + 4, y *= 60), r[0] = ~~(y + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), c && r.length < 4 && (r[3] = 1), r;
}, Hm = function(u) {
  var f = [], c = [], r = -1;
  return u.split(qn).forEach(function(s) {
    var h = s.match(hu) || [];
    f.push.apply(f, h), c.push(r += h.length + 1);
  }), f.c = c, f;
}, Q1 = function(u, f, c) {
  var r = "", s = (u + r).match(qn), h = f ? "hsla(" : "rgba(", d = 0, y, g, v, p;
  if (!s)
    return u;
  if (s = s.map(function(b) {
    return (b = Um(b, f, 1)) && h + (f ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), c && (v = Hm(u), y = c.c, y.join(r) !== v.c.join(r)))
    for (g = u.replace(qn, "1").split(hu), p = g.length - 1; d < p; d++)
      r += g[d] + (~y.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : c).shift());
  if (!g)
    for (g = u.split(qn), p = g.length - 1; d < p; d++)
      r += g[d] + s[d];
  return r + g[p];
}, qn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", u;
  for (u in Ti)
    _ += "|" + u + "\\b";
  return new RegExp(_ + ")", "gi");
})(), Z2 = /hsl[a]?\(/, Bm = function(u) {
  var f = u.join(" "), c;
  if (qn.lastIndex = 0, qn.test(f))
    return c = Z2.test(f), u[1] = Q1(u[1], c), u[0] = Q1(u[0], c, Hm(u[1])), !0;
}, Ni, Fe = (function() {
  var _ = Date.now, u = 500, f = 33, c = _(), r = c, s = 1e3 / 240, h = s, d = [], y, g, v, p, b, C, U = function T(R) {
    var L = _() - r, q = R === !0, V, j, w, J;
    if ((L > u || L < 0) && (c += L - f), r += L, w = r - c, V = w - h, (V > 0 || q) && (J = ++p.frame, b = w - p.time * 1e3, p.time = w = w / 1e3, h += V + (V >= s ? 0 : s - V), j = 1), q || (y = g(T)), j)
      for (C = 0; C < d.length; C++)
        d[C](w, b, J, R);
  };
  return p = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(R) {
      return b / (1e3 / (R || 60));
    },
    wake: function() {
      hm && (!Co && Vo() && (Ul = Co = window, jo = Ul.document || {}, Ie.gsap = Be, (Ul.gsapVersions || (Ul.gsapVersions = [])).push(Be.version), dm(yc || Ul.GreenSockGlobals || !Ul.gsap && Ul || {}), xm.forEach(Rm)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, y && p.sleep(), g = v || function(R) {
        return setTimeout(R, h - p.time * 1e3 + 1 | 0);
      }, Ni = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(y), Ni = 0, g = Ci;
    },
    lagSmoothing: function(R, L) {
      u = R || 1 / 0, f = Math.min(L || 33, u);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), h = p.time * 1e3 + s;
    },
    add: function(R, L, q) {
      var V = L ? function(j, w, J, Y) {
        R(j, w, J, Y), p.remove(V);
      } : R;
      return p.remove(R), d[q ? "unshift" : "push"](V), Su(), V;
    },
    remove: function(R, L) {
      ~(L = d.indexOf(R)) && d.splice(L, 1) && C >= L && C--;
    },
    _listeners: d
  }, p;
})(), Su = function() {
  return !Ni && Fe.wake();
}, vt = {}, K2 = /^[\d.\-M][\d.\-,\s]/, J2 = /["']/g, F2 = function(u) {
  for (var f = {}, c = u.substr(1, u.length - 3).split(":"), r = c[0], s = 1, h = c.length, d, y, g; s < h; s++)
    y = c[s], d = s !== h - 1 ? y.lastIndexOf(",") : y.length, g = y.substr(0, d), f[r] = isNaN(g) ? g.replace(J2, "").trim() : +g, r = y.substr(d + 1).trim();
  return f;
}, k2 = function(u) {
  var f = u.indexOf("(") + 1, c = u.indexOf(")"), r = u.indexOf("(", f);
  return u.substring(f, ~r && r < c ? u.indexOf(")", c + 1) : c);
}, $2 = function(u) {
  var f = (u + "").split("("), c = vt[f[0]];
  return c && f.length > 1 && c.config ? c.config.apply(null, ~u.indexOf("{") ? [F2(f[1])] : k2(u).split(",").map(gm)) : vt._CE && K2.test(u) ? vt._CE("", u) : c;
}, W2 = function(u) {
  return function(f) {
    return 1 - u(1 - f);
  };
}, ya = function(u, f) {
  return u && (Kt(u) ? u : vt[u] || $2(u)) || f;
}, pa = function(u, f, c, r) {
  c === void 0 && (c = function(y) {
    return 1 - f(1 - y);
  }), r === void 0 && (r = function(y) {
    return y < 0.5 ? f(y * 2) / 2 : 1 - f((1 - y) * 2) / 2;
  });
  var s = {
    easeIn: f,
    easeOut: c,
    easeInOut: r
  }, h;
  return Re(u, function(d) {
    vt[d] = Ie[d] = s, vt[h = d.toLowerCase()] = c;
    for (var y in s)
      vt[h + (y === "easeIn" ? ".in" : y === "easeOut" ? ".out" : ".inOut")] = vt[d + "." + y] = s[y];
  }), s;
}, Ym = function(u) {
  return function(f) {
    return f < 0.5 ? (1 - u(1 - f * 2)) / 2 : 0.5 + u((f - 0.5) * 2) / 2;
  };
}, bo = function _(u, f, c) {
  var r = f >= 1 ? f : 1, s = (c || (u ? 0.3 : 0.45)) / (f < 1 ? f : 1), h = s / Mo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * T2((v - h) * s) + 1;
  }, y = u === "out" ? d : u === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Ym(d);
  return s = Mo / s, y.config = function(g, v) {
    return _(u, g, v);
  }, y;
}, Eo = function _(u, f) {
  f === void 0 && (f = 1.70158);
  var c = function(h) {
    return h ? --h * h * ((f + 1) * h + f) + 1 : 0;
  }, r = u === "out" ? c : u === "in" ? function(s) {
    return 1 - c(1 - s);
  } : Ym(c);
  return r.config = function(s) {
    return _(u, s);
  }, r;
};
Re("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, u) {
  var f = u < 5 ? u + 1 : u;
  pa(_ + ",Power" + (f - 1), u ? function(c) {
    return Math.pow(c, f);
  } : function(c) {
    return c;
  }, function(c) {
    return 1 - Math.pow(1 - c, f);
  }, function(c) {
    return c < 0.5 ? Math.pow(c * 2, f) / 2 : 1 - Math.pow((1 - c) * 2, f) / 2;
  });
});
vt.Linear.easeNone = vt.none = vt.Linear.easeIn;
pa("Elastic", bo("in"), bo("out"), bo());
(function(_, u) {
  var f = 1 / u, c = 2 * f, r = 2.5 * f, s = function(d) {
    return d < f ? _ * d * d : d < c ? _ * Math.pow(d - 1.5 / u, 2) + 0.75 : d < r ? _ * (d -= 2.25 / u) * d + 0.9375 : _ * Math.pow(d - 2.625 / u, 2) + 0.984375;
  };
  pa("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
pa("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
pa("Circ", function(_) {
  return -(cm(1 - _ * _) - 1);
});
pa("Sine", function(_) {
  return _ === 1 ? 1 : -S2(_ * g2) + 1;
});
pa("Back", Eo("in"), Eo("out"), Eo());
vt.SteppedEase = vt.steps = Ie.SteppedEase = {
  config: function(u, f) {
    u === void 0 && (u = 1);
    var c = 1 / u, r = u + (f ? 0 : 1), s = f ? 1 : 0, h = 1 - Rt;
    return function(d) {
      return ((r * Bi(0, h, d) | 0) + s) * c;
    };
  }
};
Ai.ease = vt["quad.out"];
Re("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Ko += _ + "," + _ + "Params,";
});
var qm = function(u, f) {
  this.id = p2++, u._gsap = this, this.target = u, this.harness = f, this.get = f ? f.get : vm, this.set = f ? f.getSetter : Io;
}, xi = /* @__PURE__ */ (function() {
  function _(f) {
    this.vars = f, this._delay = +f.delay || 0, (this._repeat = f.repeat === 1 / 0 ? -2 : f.repeat || 0) && (this._rDelay = f.repeatDelay || 0, this._yoyo = !!f.yoyo || !!f.yoyoEase), this._ts = 1, pu(this, +f.duration, 1, 1), this.data = f.data, Lt && (this._ctx = Lt, Lt.data.push(this)), Ni || Fe.wake();
  }
  var u = _.prototype;
  return u.delay = function(c) {
    return c || c === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + c - this._delay), this._delay = c, this) : this._delay;
  }, u.duration = function(c) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? c + (c + this._rDelay) * this._repeat : c) : this.totalDuration() && this._dur;
  }, u.totalDuration = function(c) {
    return arguments.length ? (this._dirty = 0, pu(this, this._repeat < 0 ? c : (c - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, u.totalTime = function(c, r) {
    if (Su(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Nc(this, c), !s._dp || s.parent || Tm(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && c < this._tDur || this._ts < 0 && c > 0 || !this._tDur && !c) && Hl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== c || !this._dur && !r || this._initted && Math.abs(this._zTime) === Rt || !this._initted && this._dur && c || !c && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = c), ym(this, c, r)), this;
  }, u.time = function(c, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), c + X1(this)) % (this._dur + this._rDelay) || (c ? this._dur : 0), r) : this._time;
  }, u.totalProgress = function(c, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * c, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, u.progress = function(c, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - c : c) + X1(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, u.iteration = function(c, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (c - 1) * s, r) : this._repeat ? gu(this._tTime, s) + 1 : 1;
  }, u.timeScale = function(c, r) {
    if (!arguments.length)
      return this._rts === -Rt ? 0 : this._rts;
    if (this._rts === c)
      return this;
    var s = this.parent && this._ts ? Sc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +c || 0, this._ts = this._ps || c === -Rt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Bi(-Math.abs(this._delay), d, s), r !== !1), Dc(this), x2(this);
  }, u.paused = function(c) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== c)
      if (this._ps = c, c)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Su(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Rt, h;
        if (s)
          for (this._tTime -= Rt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Rt) {
              s = !1;
              break;
            }
            h = h._next;
          }
        this.totalTime(r, s);
      }
    return this;
  }, u.startTime = function(c) {
    if (arguments.length) {
      this._start = Xt(c);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Hl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, u.endTime = function(c) {
    return this._start + (xe(c) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, u.rawTime = function(c) {
    var r = this.parent || this._dp;
    return r ? c && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Sc(r.rawTime(c), this) : this._tTime : this._tTime;
  }, u.revert = function(c) {
    c === void 0 && (c = M2);
    var r = ve;
    return ve = c, Fo(this) && (this.timeline && this.timeline.revert(c), this.totalTime(-0.01, c.suppressEvents)), this.data !== "nested" && c.kill !== !1 && this.kill(), ve = r, this;
  }, u.globalTime = function(c) {
    for (var r = this, s = arguments.length ? c : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(c) : s;
  }, u.repeat = function(c) {
    return arguments.length ? (this._repeat = c === 1 / 0 ? -2 : c, V1(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, u.repeatDelay = function(c) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = c, V1(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, u.yoyo = function(c) {
    return arguments.length ? (this._yoyo = c, this) : this._yoyo;
  }, u.seek = function(c, r) {
    return this.totalTime(rl(this, c), xe(r));
  }, u.restart = function(c, r) {
    return this.play().totalTime(c ? -this._delay : 0, xe(r)), this._dur || (this._zTime = -Rt), this;
  }, u.play = function(c, r) {
    return c != null && this.seek(c, r), this.reversed(!1).paused(!1);
  }, u.reverse = function(c, r) {
    return c != null && this.seek(c || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, u.pause = function(c, r) {
    return c != null && this.seek(c, r), this.paused(!0);
  }, u.resume = function() {
    return this.paused(!1);
  }, u.reversed = function(c) {
    return arguments.length ? (!!c !== this.reversed() && this.timeScale(-this._rts || (c ? -Rt : 0)), this) : this._rts < 0;
  }, u.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Rt, this;
  }, u.isActive = function() {
    var c = this.parent || this._dp, r = this._start, s;
    return !!(!c || this._ts && this._initted && c.isActive() && (s = c.rawTime(!0)) >= r && s < this.endTime(!0) - Rt);
  }, u.eventCallback = function(c, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[c] = r, s && (h[c + "Params"] = s), c === "onUpdate" && (this._onUpdate = r)) : delete h[c], this) : h[c];
  }, u.then = function(c) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Kt(c) ? c : pm, y = function() {
        var v = r.then;
        r.then = null, s && s(), Kt(d) && (d = d(r)) && (d.then || d === r) && (r.then = v), h(d), r.then = v;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? y() : r._prom = y;
    });
  }, u.kill = function() {
    Si(this);
  }, _;
})();
Pe(xi.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -Rt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Ne = /* @__PURE__ */ (function(_) {
  fm(u, _);
  function u(c, r) {
    var s;
    return c === void 0 && (c = {}), s = _.call(this, c) || this, s.labels = {}, s.smoothChildTiming = !!c.smoothChildTiming, s.autoRemoveChildren = !!c.autoRemoveChildren, s._sort = xe(c.sortChildren), Vt && Hl(c.parent || Vt, Pl(s), r), c.reversed && s.reverse(), c.paused && s.paused(!0), c.scrollTrigger && bm(Pl(s), c.scrollTrigger), s;
  }
  var f = u.prototype;
  return f.to = function(r, s, h) {
    return Ei(0, arguments, this), this;
  }, f.from = function(r, s, h) {
    return Ei(1, arguments, this), this;
  }, f.fromTo = function(r, s, h, d) {
    return Ei(2, arguments, this), this;
  }, f.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, bi(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new Pt(r, s, rl(this, h), 1), this;
  }, f.call = function(r, s, h) {
    return Hl(this, Pt.delayedCall(0, r, s), h);
  }, f.staggerTo = function(r, s, h, d, y, g, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = v, h.parent = this, new Pt(r, h, rl(this, y)), this;
  }, f.staggerFrom = function(r, s, h, d, y, g, v) {
    return h.runBackwards = 1, bi(h).immediateRender = xe(h.immediateRender), this.staggerTo(r, s, h, d, y, g, v);
  }, f.staggerFromTo = function(r, s, h, d, y, g, v, p) {
    return d.startAt = h, bi(d).immediateRender = xe(d.immediateRender), this.staggerTo(r, s, d, y, g, v, p);
  }, f.render = function(r, s, h) {
    var d = this._time, y = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, v = r <= 0 ? 0 : Xt(r), p = this._zTime < 0 != r < 0 && (this._initted || !g), b, C, U, T, R, L, q, V, j, w, J, Y;
    if (this !== Vt && v > y && r >= 0 && (v = y), v !== this._tTime || h || p) {
      if (d !== this._time && g && (v += this._time - d, r += this._time - d), b = v, j = this._start, V = this._ts, L = !V, p && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (J = this._yoyo, R = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(R * 100 + r, s, h);
        if (b = Xt(v % R), v === y ? (T = this._repeat, b = g) : (w = Xt(v / R), T = ~~w, T && T === w && (b = g, T--), b > g && (b = g)), w = gu(this._tTime, R), !d && this._tTime && w !== T && this._tTime - w * R - this._dur <= 0 && (w = T), J && T & 1 && (b = g - b, Y = 1), T !== w && !this._lock) {
          var X = J && w & 1, Z = X === (J && T & 1);
          if (T < w && (X = !X), d = X ? 0 : v % g ? g : v, this._lock = 1, this.render(d || (Y ? 0 : Xt(T * R)), s, !g)._lock = 0, this._tTime = v, !s && this.parent && ke(this, "onRepeat"), this.vars.repeatRefresh && !Y && (this.invalidate()._lock = 1, w = T), d && d !== this._time || L !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, y = this._tDur, Z && (this._lock = 2, d = X ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !Y && this.invalidate()), this._lock = 0, !this._ts && !L)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (q = B2(this, Xt(d), Xt(b)), q && (v -= b - (b = q._start))), this._tTime = v, this._time = b, this._act = !!V, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && g && !s && !w && (ke(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (C = this._first; C; ) {
          if (U = C._next, (C._act || b >= C._start) && C._ts && q !== C) {
            if (C.parent !== this)
              return this.render(r, s, h);
            if (C.render(C._ts > 0 ? (b - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (b - C._start) * C._ts, s, h), b !== this._time || !this._ts && !L) {
              q = 0, U && (v += this._zTime = -Rt);
              break;
            }
          }
          C = U;
        }
      else {
        C = this._last;
        for (var tt = r < 0 ? r : b; C; ) {
          if (U = C._prev, (C._act || tt <= C._end) && C._ts && q !== C) {
            if (C.parent !== this)
              return this.render(r, s, h);
            if (C.render(C._ts > 0 ? (tt - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (tt - C._start) * C._ts, s, h || ve && Fo(C)), b !== this._time || !this._ts && !L) {
              q = 0, U && (v += this._zTime = tt ? -Rt : Rt);
              break;
            }
          }
          C = U;
        }
      }
      if (q && !s && (this.pause(), q.render(b >= d ? 0 : -Rt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = j, Dc(this), this.render(r, s, h);
      this._onUpdate && !s && ke(this, "onUpdate", !0), (v === y && this._tTime >= this.totalDuration() || !v && d) && (j === this._start || Math.abs(V) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (v === y && this._ts > 0 || !v && this._ts < 0) && wn(this, 1), !s && !(r < 0 && !d) && (v || d || !y) && (ke(this, v === y && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < y && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, f.add = function(r, s) {
    var h = this;
    if (en(s) || (s = rl(this, s, r)), !(r instanceof xi)) {
      if (pe(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (ue(r))
        return this.addLabel(r, s);
      if (Kt(r))
        r = Pt.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Hl(this, r, s) : this;
  }, f.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -sl);
    for (var y = [], g = this._first; g; )
      g._start >= d && (g instanceof Pt ? s && y.push(g) : (h && y.push(g), r && y.push.apply(y, g.getChildren(!0, s, h)))), g = g._next;
    return y;
  }, f.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, f.remove = function(r) {
    return ue(r) ? this.removeLabel(r) : Kt(r) ? this.killTweensOf(r) : (r.parent === this && Cc(this, r), r === this._recent && (this._recent = this._last), va(this));
  }, f.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Xt(Fe.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, f.addLabel = function(r, s) {
    return this.labels[r] = rl(this, s), this;
  }, f.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, f.addPause = function(r, s, h) {
    var d = Pt.delayedCall(0, s || Ci, h);
    return d.data = "isPause", this._hasPause = 1, Hl(this, d, rl(this, r));
  }, f.removePause = function(r) {
    var s = this._first;
    for (r = rl(this, r); s; )
      s._start === r && s.data === "isPause" && wn(s), s = s._next;
  }, f.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), y = d.length; y--; )
      Un !== d[y] && d[y].kill(r, s);
    return this;
  }, f.getTweensOf = function(r, s) {
    for (var h = [], d = ol(r), y = this._first, g = en(s), v; y; )
      y instanceof Pt ? C2(y._targets, d) && (g ? (!Un || y._initted && y._ts) && y.globalTime(0) <= s && y.globalTime(y.totalDuration()) > s : !s || y.isActive()) && h.push(y) : (v = y.getTweensOf(d, s)).length && h.push.apply(h, v), y = y._next;
    return h;
  }, f.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = rl(h, r), y = s, g = y.startAt, v = y.onStart, p = y.onStartParams, b = y.immediateRender, C, U = Pt.to(h, Pe({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Rt,
      onStart: function() {
        if (h.pause(), !C) {
          var R = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== R && pu(U, R, 0, 1).render(U._time, !0, !0), C = 1;
        }
        v && v.apply(U, p || []);
      }
    }, s));
    return b ? U.render(0) : U;
  }, f.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, Pe({
      startAt: {
        time: rl(this, r)
      }
    }, h));
  }, f.recent = function() {
    return this._recent;
  }, f.nextLabel = function(r) {
    return r === void 0 && (r = this._time), j1(this, rl(this, r));
  }, f.previousLabel = function(r) {
    return r === void 0 && (r = this._time), j1(this, rl(this, r), 1);
  }, f.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Rt);
  }, f.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, y = this.labels, g;
    for (r = Xt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in y)
        y[g] >= h && (y[g] += r);
    return va(this);
  }, f.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, f.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), va(this);
  }, f.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, y = sl, g, v, p;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (p = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), v = d._start, v > y && h._sort && d._ts && !h._lock ? (h._lock = 1, Hl(h, d, v - d._delay, 1)._lock = 0) : y = v, v < 0 && d._ts && (s -= v, (!p && !h._dp || p && p.smoothChildTiming) && (h._start += Xt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), y = 0), d._end > s && d._ts && (s = d._end), d = g;
      pu(h, h === Vt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, u.updateRoot = function(r) {
    if (Vt._ts && (ym(Vt, Sc(r, Vt)), mm = Fe.frame), Fe.frame >= L1) {
      L1 += We.autoSleep || 120;
      var s = Vt._first;
      if ((!s || !s._ts) && We.autoSleep && Fe._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || Fe.sleep();
      }
    }
  }, u;
})(xi);
Pe(Ne.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var I2 = function(u, f, c, r, s, h, d) {
  var y = new Ue(this._pt, u, f, 0, 1, Vm, null, s), g = 0, v = 0, p, b, C, U, T, R, L, q;
  for (y.b = c, y.e = r, c += "", r += "", (L = ~r.indexOf("random(")) && (r = Di(r)), h && (q = [c, r], h(q, u, f), c = q[0], r = q[1]), b = c.match(po) || []; p = po.exec(r); )
    U = p[0], T = r.substring(g, p.index), C ? C = (C + 1) % 5 : T.substr(-5) === "rgba(" && (C = 1), U !== b[v++] && (R = parseFloat(b[v - 1]) || 0, y._pt = {
      _next: y._pt,
      p: T || v === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: U.charAt(1) === "=" ? _u(R, U) - R : parseFloat(U) - R,
      m: C && C < 4 ? Math.round : 0
    }, g = po.lastIndex);
  return y.c = g < r.length ? r.substring(g, r.length) : "", y.fp = d, (om.test(r) || L) && (y.e = 0), this._pt = y, y;
}, ko = function(u, f, c, r, s, h, d, y, g, v) {
  Kt(r) && (r = r(s || 0, u, h));
  var p = u[f], b = c !== "get" ? c : Kt(p) ? g ? u[f.indexOf("set") || !Kt(u["get" + f.substr(3)]) ? f : "get" + f.substr(3)](g) : u[f]() : p, C = Kt(p) ? g ? np : Gm : Wo, U;
  if (ue(r) && (~r.indexOf("random(") && (r = Di(r)), r.charAt(1) === "=" && (U = _u(b, r) + (ge(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Ho)
    return !isNaN(b * r) && r !== "" ? (U = new Ue(this._pt, u, f, +b || 0, r - (b || 0), typeof p == "boolean" ? up : Xm, 0, C), g && (U.fp = g), d && U.modifier(d, this, u), this._pt = U) : (!p && !(f in u) && Qo(f, r), I2.call(this, u, f, b, r, C, y || We.stringFilter, g));
}, P2 = function(u, f, c, r, s) {
  if (Kt(u) && (u = Oi(u, s, f, c, r)), !Yl(u) || u.style && u.nodeType || pe(u) || rm(u))
    return ue(u) ? Oi(u, s, f, c, r) : u;
  var h = {}, d;
  for (d in u)
    h[d] = Oi(u[d], s, f, c, r);
  return h;
}, wm = function(u, f, c, r, s, h) {
  var d, y, g, v;
  if (Je[u] && (d = new Je[u]()).init(s, d.rawVars ? f[u] : P2(f[u], r, s, h, c), c, r, h) !== !1 && (c._pt = y = new Ue(c._pt, s, u, 0, 1, d.render, d, 0, d.priority), c !== du))
    for (g = c._ptLookup[c._targets.indexOf(s)], v = d._props.length; v--; )
      g[d._props[v]] = y;
  return d;
}, Un, Ho, $o = function _(u, f, c) {
  var r = u.vars, s = r.ease, h = r.startAt, d = r.immediateRender, y = r.lazy, g = r.onUpdate, v = r.runBackwards, p = r.yoyoEase, b = r.keyframes, C = r.autoRevert, U = u._dur, T = u._startAt, R = u._targets, L = u.parent, q = L && L.data === "nested" ? L.vars.targets : R, V = u._overwrite === "auto" && !Go, j = u.timeline, w = r.easeReverse || p, J, Y, X, Z, tt, yt, ht, St, At, rt, Q, F, W;
  if (j && (!b || !s) && (s = "none"), u._ease = ya(s, Ai.ease), u._rEase = w && (ya(w) || u._ease), u._from = !j && !!r.runBackwards, u._from && (u.ratio = 1), !j || b && !r.stagger) {
    if (St = R[0] ? ma(R[0]).harness : 0, F = St && r[St.prop], J = pc(r, Zo), T && (T._zTime < 0 && T.progress(1), f < 0 && v && d && !C ? T.render(-1, !0) : T.revert(v && U ? _c : A2), T._lazy = 0), h) {
      if (wn(u._startAt = Pt.set(R, Pe({
        data: "isStart",
        overwrite: !1,
        parent: L,
        immediateRender: !0,
        lazy: !T && xe(y),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return ke(u, "onUpdate");
        },
        stagger: 0
      }, h))), u._startAt._dp = 0, u._startAt._sat = u, f < 0 && (ve || !d && !C) && u._startAt.revert(_c), d && U && f <= 0 && c <= 0) {
        f && (u._zTime = f);
        return;
      }
    } else if (v && U && !T) {
      if (f && (d = !1), X = Pe({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && xe(y),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: L
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), F && (X[St.prop] = F), wn(u._startAt = Pt.set(R, X)), u._startAt._dp = 0, u._startAt._sat = u, f < 0 && (ve ? u._startAt.revert(_c) : u._startAt.render(-1, !0)), u._zTime = f, !d)
        _(u._startAt, Rt, Rt);
      else if (!f)
        return;
    }
    for (u._pt = u._ptCache = 0, y = U && xe(y) || y && !U, Y = 0; Y < R.length; Y++) {
      if (tt = R[Y], ht = tt._gsap || Jo(R)[Y]._gsap, u._ptLookup[Y] = rt = {}, Do[ht.id] && Yn.length && gc(), Q = q === R ? Y : q.indexOf(tt), St && (At = new St()).init(tt, F || J, u, Q, q) !== !1 && (u._pt = Z = new Ue(u._pt, tt, At.name, 0, 1, At.render, At, 0, At.priority), At._props.forEach(function(gt) {
        rt[gt] = Z;
      }), At.priority && (yt = 1)), !St || F)
        for (X in J)
          Je[X] && (At = wm(X, J, u, Q, tt, q)) ? At.priority && (yt = 1) : rt[X] = Z = ko.call(u, tt, X, "get", J[X], Q, q, 0, r.stringFilter);
      u._op && u._op[Y] && u.kill(tt, u._op[Y]), V && u._pt && (Un = u, Vt.killTweensOf(tt, rt, u.globalTime(f)), W = !u.parent, Un = 0), u._pt && y && (Do[ht.id] = 1);
    }
    yt && jm(u), u._onInit && u._onInit(u);
  }
  u._onUpdate = g, u._initted = (!u._op || u._pt) && !W, b && f <= 0 && j.render(sl, !0, !0);
}, tp = function(u, f, c, r, s, h, d, y) {
  var g = (u._pt && u._ptCache || (u._ptCache = {}))[f], v, p, b, C;
  if (!g)
    for (g = u._ptCache[f] = [], b = u._ptLookup, C = u._targets.length; C--; ) {
      if (v = b[C][f], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== f && v.fp !== f; )
          v = v._next;
      if (!v)
        return Ho = 1, u.vars[f] = "+=0", $o(u, d), Ho = 0, y ? Mi(f + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(v);
    }
  for (C = g.length; C--; )
    p = g[C], v = p._pt || p, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = c - v.s, p.e && (p.e = Ft(c) + ge(p.e)), p.b && (p.b = v.s + ge(p.b));
}, ep = function(u, f) {
  var c = u[0] ? ma(u[0]).harness : 0, r = c && c.aliases, s, h, d, y;
  if (!r)
    return f;
  s = yu({}, f);
  for (h in r)
    if (h in s)
      for (y = r[h].split(","), d = y.length; d--; )
        s[y[d]] = s[h];
  return s;
}, lp = function(u, f, c, r) {
  var s = f.ease || r || "power1.inOut", h, d;
  if (pe(f))
    d = c[u] || (c[u] = []), f.forEach(function(y, g) {
      return d.push({
        t: g / (f.length - 1) * 100,
        v: y,
        e: s
      });
    });
  else
    for (h in f)
      d = c[h] || (c[h] = []), h === "ease" || d.push({
        t: parseFloat(u),
        v: f[h],
        e: s
      });
}, Oi = function(u, f, c, r, s) {
  return Kt(u) ? u.call(f, c, r, s) : ue(u) && ~u.indexOf("random(") ? Di(u) : u;
}, bc = Ko + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Lm = {};
Re(bc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Lm[_] = 1;
});
bc = bc.split(",");
var Pt = /* @__PURE__ */ (function(_) {
  fm(u, _);
  function u(c, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : bi(r)) || this;
    var y = d.vars, g = y.duration, v = y.delay, p = y.immediateRender, b = y.stagger, C = y.overwrite, U = y.keyframes, T = y.defaults, R = y.scrollTrigger, L = r.parent || Vt, q = (pe(c) || rm(c) ? en(c[0]) : "length" in r) ? [c] : ol(c), V, j, w, J, Y, X, Z, tt;
    if (d._targets = q.length ? Jo(q) : Mi("GSAP target " + c + " not found. https://gsap.com", !We.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = C, U || b || dc(g) || dc(v)) {
      r = d.vars;
      var yt = r.easeReverse || r.yoyoEase;
      if (V = d.timeline = new Ne({
        data: "nested",
        defaults: T || {},
        targets: L && L.data === "nested" ? L.vars.targets : q
      }), V.kill(), V.parent = V._dp = Pl(d), V._start = 0, b || dc(g) || dc(v)) {
        if (J = q.length, Z = b && Am(b), Yl(b))
          for (Y in b)
            ~bc.indexOf(Y) && (tt || (tt = {}), tt[Y] = b[Y]);
        for (j = 0; j < J; j++)
          w = pc(r, Lm), w.stagger = 0, yt && (w.easeReverse = yt), tt && yu(w, tt), X = q[j], w.duration = +Oi(g, Pl(d), j, X, q), w.delay = (+Oi(v, Pl(d), j, X, q) || 0) - d._delay, !b && J === 1 && w.delay && (d._delay = v = w.delay, d._start += v, w.delay = 0), V.to(X, w, Z ? Z(j, X, q) : 0), V._ease = vt.none;
        V.duration() ? g = v = 0 : d.timeline = 0;
      } else if (U) {
        bi(Pe(V.vars.defaults, {
          ease: "none"
        })), V._ease = ya(U.ease || r.ease || "none");
        var ht = 0, St, At, rt;
        if (pe(U))
          U.forEach(function(Q) {
            return V.to(q, Q, ">");
          }), V.duration();
        else {
          w = {};
          for (Y in U)
            Y === "ease" || Y === "easeEach" || lp(Y, U[Y], w, U.easeEach);
          for (Y in w)
            for (St = w[Y].sort(function(Q, F) {
              return Q.t - F.t;
            }), ht = 0, j = 0; j < St.length; j++)
              At = St[j], rt = {
                ease: At.e,
                duration: (At.t - (j ? St[j - 1].t : 0)) / 100 * g
              }, rt[Y] = At.v, V.to(q, rt, ht), ht += rt.duration;
          V.duration() < g && V.to({}, {
            duration: g - V.duration()
          });
        }
      }
      g || d.duration(g = V.duration());
    } else
      d.timeline = 0;
    return C === !0 && !Go && (Un = Pl(d), Vt.killTweensOf(q), Un = 0), Hl(L, Pl(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (p || !g && !U && d._start === Xt(L._time) && xe(p) && R2(Pl(d)) && L.data !== "nested") && (d._tTime = -Rt, d.render(Math.max(0, -v) || 0)), R && bm(Pl(d), R), d;
  }
  var f = u.prototype;
  return f.render = function(r, s, h) {
    var d = this._time, y = this._tDur, g = this._dur, v = r < 0, p = r > y - Rt && !v ? y : r < Rt ? 0 : r, b, C, U, T, R, L, q, V;
    if (!g)
      H2(this, r, s, h);
    else if (p !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = p, V = this.timeline, this._repeat) {
        if (T = g + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(T * 100 + r, s, h);
        if (b = Xt(p % T), p === y ? (U = this._repeat, b = g) : (R = Xt(p / T), U = ~~R, U && U === R ? (b = g, U--) : b > g && (b = g)), L = this._yoyo && U & 1, L && (b = g - b), R = gu(this._tTime, T), b === d && !h && this._initted && U === R)
          return this._tTime = p, this;
        U !== R && this.vars.repeatRefresh && !L && !this._lock && b !== T && this._initted && (this._lock = h = 1, this.render(Xt(T * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Em(this, v ? r : b, h, s, p))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== R))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var j = b < d;
        if (j !== this._inv) {
          var w = j ? d : g - d;
          this._inv = j, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = w ? (j ? -1 : 1) / w : 0, this._invScale = j ? -this.ratio : 1 - this.ratio, this._invEase = j ? this._rEase : this._ease;
        }
        this.ratio = q = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = q = this._ease(b / g);
      if (this._from && (this.ratio = q = 1 - q), this._tTime = p, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && p && !s && !R && (ke(this, "onStart"), this._tTime !== p))
        return this;
      for (C = this._pt; C; )
        C.r(q, C.d), C = C._next;
      V && V.render(r < 0 ? r : V._dur * V._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && No(this, r, s, h), ke(this, "onUpdate")), this._repeat && U !== R && this.vars.onRepeat && !s && this.parent && ke(this, "onRepeat"), (p === this._tDur || !p) && this._tTime === p && (v && !this._onUpdate && No(this, r, !0, !0), (r || !g) && (p === this._tDur && this._ts > 0 || !p && this._ts < 0) && wn(this, 1), !s && !(v && !d) && (p || d || L) && (ke(this, p === y ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < y && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, f.targets = function() {
    return this._targets;
  }, f.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, f.resetTo = function(r, s, h, d, y) {
    Ni || Fe.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || $o(this, g), v = this._ease(g / this._dur), tp(this, r, s, h, d, v, g, y) ? this.resetTo(r, s, h, d, 1) : (Nc(this, 0), this.parent || Sm(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, f.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Si(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ve), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Un && Un.vars.overwrite !== !0)._first || Si(this), this.parent && h !== this.timeline.totalDuration() && pu(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, y = r ? ol(r) : d, g = this._ptLookup, v = this._pt, p, b, C, U, T, R, L;
    if ((!s || s === "all") && N2(d, y))
      return s === "all" && (this._pt = 0), Si(this);
    for (p = this._op = this._op || [], s !== "all" && (ue(s) && (T = {}, Re(s, function(q) {
      return T[q] = 1;
    }), s = T), s = ep(d, s)), L = d.length; L--; )
      if (~y.indexOf(d[L])) {
        b = g[L], s === "all" ? (p[L] = s, U = b, C = {}) : (C = p[L] = p[L] || {}, U = s);
        for (T in U)
          R = b && b[T], R && ((!("kill" in R.d) || R.d.kill(T) === !0) && Cc(this, R, "_pt"), delete b[T]), C !== "all" && (C[T] = 1);
      }
    return this._initted && !this._pt && v && Si(this), this;
  }, u.to = function(r, s) {
    return new u(r, s, arguments[2]);
  }, u.from = function(r, s) {
    return Ei(1, arguments);
  }, u.delayedCall = function(r, s, h, d) {
    return new u(s, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: r,
      onComplete: s,
      onReverseComplete: s,
      onCompleteParams: h,
      onReverseCompleteParams: h,
      callbackScope: d
    });
  }, u.fromTo = function(r, s, h) {
    return Ei(2, arguments);
  }, u.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new u(r, s);
  }, u.killTweensOf = function(r, s, h) {
    return Vt.killTweensOf(r, s, h);
  }, u;
})(xi);
Pe(Pt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Re("staggerTo,staggerFrom,staggerFromTo", function(_) {
  Pt[_] = function() {
    var u = new Ne(), f = xo.call(arguments, 0);
    return f.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), u[_].apply(u, f);
  };
});
var Wo = function(u, f, c) {
  return u[f] = c;
}, Gm = function(u, f, c) {
  return u[f](c);
}, np = function(u, f, c, r) {
  return u[f](r.fp, c);
}, ap = function(u, f, c) {
  return u.setAttribute(f, c);
}, Io = function(u, f) {
  return Kt(u[f]) ? Gm : Xo(u[f]) && u.setAttribute ? ap : Wo;
}, Xm = function(u, f) {
  return f.set(f.t, f.p, Math.round((f.s + f.c * u) * 1e6) / 1e6, f);
}, up = function(u, f) {
  return f.set(f.t, f.p, !!(f.s + f.c * u), f);
}, Vm = function(u, f) {
  var c = f._pt, r = "";
  if (!u && f.b)
    r = f.b;
  else if (u === 1 && f.e)
    r = f.e;
  else {
    for (; c; )
      r = c.p + (c.m ? c.m(c.s + c.c * u) : Math.round((c.s + c.c * u) * 1e4) / 1e4) + r, c = c._next;
    r += f.c;
  }
  f.set(f.t, f.p, r, f);
}, Po = function(u, f) {
  for (var c = f._pt; c; )
    c.r(u, c.d), c = c._next;
}, ip = function(u, f, c, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(u, f, c), s = h;
}, fp = function(u) {
  for (var f = this._pt, c, r; f; )
    r = f._next, f.p === u && !f.op || f.op === u ? Cc(this, f, "_pt") : f.dep || (c = 1), f = r;
  return !c;
}, cp = function(u, f, c, r) {
  r.mSet(u, f, r.m.call(r.tween, c, r.mt), r);
}, jm = function(u) {
  for (var f = u._pt, c, r, s, h; f; ) {
    for (c = f._next, r = s; r && r.pr > f.pr; )
      r = r._next;
    (f._prev = r ? r._prev : h) ? f._prev._next = f : s = f, (f._next = r) ? r._prev = f : h = f, f = c;
  }
  u._pt = s;
}, Ue = /* @__PURE__ */ (function() {
  function _(f, c, r, s, h, d, y, g, v) {
    this.t = c, this.s = s, this.c = h, this.p = r, this.r = d || Xm, this.d = y || this, this.set = g || Wo, this.pr = v || 0, this._next = f, f && (f._prev = this);
  }
  var u = _.prototype;
  return u.modifier = function(c, r, s) {
    this.mSet = this.mSet || this.set, this.set = cp, this.m = c, this.mt = s, this.tween = r;
  }, _;
})();
Re(Ko + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return Zo[_] = 1;
});
Ie.TweenMax = Ie.TweenLite = Pt;
Ie.TimelineLite = Ie.TimelineMax = Ne;
Vt = new Ne({
  sortChildren: !1,
  defaults: Ai,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
We.stringFilter = Bm;
var ga = [], vc = {}, rp = [], Z1 = 0, sp = 0, Oo = function(u) {
  return (vc[u] || rp).map(function(f) {
    return f();
  });
}, Ri = function() {
  var u = Date.now(), f = [];
  u - Z1 > 2 && (Oo("matchMediaInit"), ga.forEach(function(c) {
    var r = c.queries, s = c.conditions, h, d, y, g;
    for (d in r)
      h = Ul.matchMedia(r[d]).matches, h && (y = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (c.revert(), y && f.push(c));
  }), Oo("matchMediaRevert"), f.forEach(function(c) {
    return c.onMatch(c, function(r) {
      return c.add(null, r);
    });
  }), Z1 = u, Oo("matchMedia"));
}, Qm = /* @__PURE__ */ (function() {
  function _(f, c) {
    this.selector = c && Ro(c), this.data = [], this._r = [], this.isReverted = !1, this.id = sp++, f && this.add(f);
  }
  var u = _.prototype;
  return u.add = function(c, r, s) {
    Kt(c) && (s = r, r = c, c = Kt);
    var h = this, d = function() {
      var g = Lt, v = h.selector, p;
      return g && g !== h && g.data.push(h), s && (h.selector = Ro(s)), Lt = h, p = r.apply(h, arguments), Kt(p) && h._r.push(p), Lt = g, h.selector = v, h.isReverted = !1, p;
    };
    return h.last = d, c === Kt ? d(h, function(y) {
      return h.add(null, y);
    }) : c ? h[c] = d : d;
  }, u.ignore = function(c) {
    var r = Lt;
    Lt = null, c(this), Lt = r;
  }, u.getTweens = function() {
    var c = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? c.push.apply(c, r.getTweens()) : r instanceof Pt && !(r.parent && r.parent.data === "nested") && c.push(r);
    }), c;
  }, u.clear = function() {
    this._r.length = this.data.length = 0;
  }, u.kill = function(c, r) {
    var s = this;
    if (c ? (function() {
      for (var d = s.getTweens(), y = s.data.length, g; y--; )
        g = s.data[y], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(v) {
          return d.splice(d.indexOf(v), 1);
        }));
      for (d.map(function(v) {
        return {
          g: v._dur || v._delay || v._sat && !v._sat.vars.immediateRender ? v.globalTime(0) : -1 / 0,
          t: v
        };
      }).sort(function(v, p) {
        return p.g - v.g || -1 / 0;
      }).forEach(function(v) {
        return v.t.revert(c);
      }), y = s.data.length; y--; )
        g = s.data[y], g instanceof Ne ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof Pt) && g.revert && g.revert(c);
      s._r.forEach(function(v) {
        return v(c, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = ga.length; h--; )
        ga[h].id === this.id && ga.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Ri) : d.removeEventListener("change", Ri);
      }), this._mqs = null;
    }
  }, u.revert = function(c) {
    this.kill(c || {});
  }, _;
})(), op = /* @__PURE__ */ (function() {
  function _(f) {
    this.contexts = [], this.scope = f, Lt && Lt.data.push(this);
  }
  var u = _.prototype;
  return u.add = function(c, r, s) {
    Yl(c) || (c = {
      matches: c
    });
    var h = new Qm(0, s || this.scope), d = h.conditions = {}, y, g, v;
    Lt && !h.selector && (h.selector = Lt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = c;
    for (g in c)
      g === "all" ? v = 1 : (y = Ul.matchMedia(c[g]), y && (ga.indexOf(h) < 0 && ga.push(h), (d[g] = y.matches) && (v = 1), y.addListener ? y.addListener(Ri) : y.addEventListener("change", Ri), (h._mqs || (h._mqs = [])).push(y)));
    return v && r(h, function(p) {
      return h.add(null, p);
    }), this;
  }, u.revert = function(c) {
    this.kill(c || {});
  }, u.kill = function(c) {
    this.contexts.forEach(function(r) {
      return r.kill(c, !0);
    });
  }, _;
})(), Ec = {
  registerPlugin: function() {
    for (var u = arguments.length, f = new Array(u), c = 0; c < u; c++)
      f[c] = arguments[c];
    f.forEach(function(r) {
      return Rm(r);
    });
  },
  timeline: function(u) {
    return new Ne(u);
  },
  getTweensOf: function(u, f) {
    return Vt.getTweensOf(u, f);
  },
  getProperty: function(u, f, c, r) {
    ue(u) && (u = ol(u)[0]);
    var s = ma(u || {}).get, h = c ? pm : gm;
    return c === "native" && (c = ""), u && (f ? h((Je[f] && Je[f].get || s)(u, f, c, r)) : function(d, y, g) {
      return h((Je[d] && Je[d].get || s)(u, d, y, g));
    });
  },
  quickSetter: function(u, f, c) {
    if (u = ol(u), u.length > 1) {
      var r = u.map(function(v) {
        return Be.quickSetter(v, f, c);
      }), s = r.length;
      return function(v) {
        for (var p = s; p--; )
          r[p](v);
      };
    }
    u = u[0] || {};
    var h = Je[f], d = ma(u), y = d.harness && (d.harness.aliases || {})[f] || f, g = h ? function(v) {
      var p = new h();
      du._pt = 0, p.init(u, c ? v + c : v, du, 0, [u]), p.render(1, p), du._pt && Po(1, du);
    } : d.set(u, y);
    return h ? g : function(v) {
      return g(u, y, c ? v + c : v, d, 1);
    };
  },
  quickTo: function(u, f, c) {
    var r, s = Be.to(u, Pe((r = {}, r[f] = "+=0.1", r.paused = !0, r.stagger = 0, r), c || {})), h = function(y, g, v) {
      return s.resetTo(f, y, g, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(u) {
    return Vt.getTweensOf(u, !0).length > 0;
  },
  defaults: function(u) {
    return u && u.ease && (u.ease = ya(u.ease, Ai.ease)), G1(Ai, u || {});
  },
  config: function(u) {
    return G1(We, u || {});
  },
  registerEffect: function(u) {
    var f = u.name, c = u.effect, r = u.plugins, s = u.defaults, h = u.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !Je[d] && !Ie[d] && Mi(f + " effect requires " + d + " plugin.");
    }), So[f] = function(d, y, g) {
      return c(ol(d), Pe(y || {}, s), g);
    }, h && (Ne.prototype[f] = function(d, y, g) {
      return this.add(So[f](d, Yl(y) ? y : (g = y) && {}, this), g);
    });
  },
  registerEase: function(u, f) {
    vt[u] = ya(f);
  },
  parseEase: function(u, f) {
    return arguments.length ? ya(u, f) : vt;
  },
  getById: function(u) {
    return Vt.getById(u);
  },
  exportRoot: function(u, f) {
    u === void 0 && (u = {});
    var c = new Ne(u), r, s;
    for (c.smoothChildTiming = xe(u.smoothChildTiming), Vt.remove(c), c._dp = 0, c._time = c._tTime = Vt._time, r = Vt._first; r; )
      s = r._next, (f || !(!r._dur && r instanceof Pt && r.vars.onComplete === r._targets[0])) && Hl(c, r, r._start - r._delay), r = s;
    return Hl(Vt, c, 0), c;
  },
  context: function(u, f) {
    return u ? new Qm(u, f) : Lt;
  },
  matchMedia: function(u) {
    return new op(u);
  },
  matchMediaRefresh: function() {
    return ga.forEach(function(u) {
      var f = u.conditions, c, r;
      for (r in f)
        f[r] && (f[r] = !1, c = 1);
      c && u.revert();
    }) || Ri();
  },
  addEventListener: function(u, f) {
    var c = vc[u] || (vc[u] = []);
    ~c.indexOf(f) || c.push(f);
  },
  removeEventListener: function(u, f) {
    var c = vc[u], r = c && c.indexOf(f);
    r >= 0 && c.splice(r, 1);
  },
  utils: {
    wrap: V2,
    wrapYoyo: j2,
    distribute: Am,
    random: Cm,
    snap: Mm,
    normalize: X2,
    getUnit: ge,
    clamp: q2,
    splitColor: Um,
    toArray: ol,
    selector: Ro,
    mapRange: Nm,
    pipe: L2,
    unitize: G2,
    interpolate: Q2,
    shuffle: zm
  },
  install: dm,
  effects: So,
  ticker: Fe,
  updateRoot: Ne.updateRoot,
  plugins: Je,
  globalTimeline: Vt,
  core: {
    PropTween: Ue,
    globals: _m,
    Tween: Pt,
    Timeline: Ne,
    Animation: xi,
    getCache: ma,
    _removeLinkedListItem: Cc,
    reverting: function() {
      return ve;
    },
    context: function(u) {
      return u && Lt && (Lt.data.push(u), u._ctx = Lt), Lt;
    },
    suppressOverwrites: function(u) {
      return Go = u;
    }
  }
};
Re("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return Ec[_] = Pt[_];
});
Fe.add(Ne.updateRoot);
du = Ec.to({}, {
  duration: 0
});
var hp = function(u, f) {
  for (var c = u._pt; c && c.p !== f && c.op !== f && c.fp !== f; )
    c = c._next;
  return c;
}, dp = function(u, f) {
  var c = u._targets, r, s, h;
  for (r in f)
    for (s = c.length; s--; )
      h = u._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = hp(h, r)), h && h.modifier && h.modifier(f[r], u, c[s], r));
}, zo = function(u, f) {
  return {
    name: u,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var y, g;
        if (ue(s) && (y = {}, Re(s, function(v) {
          return y[v] = 1;
        }), s = y), f) {
          y = {};
          for (g in s)
            y[g] = f(s[g]);
          s = y;
        }
        dp(d, s);
      };
    }
  };
}, Be = Ec.registerPlugin({
  name: "attr",
  init: function(u, f, c, r, s) {
    var h, d, y;
    this.tween = c;
    for (h in f)
      y = u.getAttribute(h) || "", d = this.add(u, "setAttribute", (y || 0) + "", f[h], r, s, 0, 0, h), d.op = h, d.b = y, this._props.push(h);
  },
  render: function(u, f) {
    for (var c = f._pt; c; )
      ve ? c.set(c.t, c.p, c.b, c) : c.r(u, c.d), c = c._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(u, f) {
    for (var c = f.length; c--; )
      this.add(u, c, u[c] || 0, f[c], 0, 0, 0, 0, 0, 1);
  }
}, zo("roundProps", Uo), zo("modifiers"), zo("snap", Mm)) || Ec;
Pt.version = Ne.version = Be.version = "3.15.1";
hm = 1;
Vo() && Su();
vt.Power0;
vt.Power1;
vt.Power2;
vt.Power3;
vt.Power4;
vt.Linear;
vt.Quad;
vt.Cubic;
vt.Quart;
vt.Quint;
vt.Strong;
vt.Elastic;
vt.Back;
vt.SteppedEase;
vt.Bounce;
vt.Sine;
vt.Expo;
vt.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var K1, Hn, mu, th, _a, J1, eh, _p = function() {
  return typeof window < "u";
}, ln = {}, da = 180 / Math.PI, vu = Math.PI / 180, ou = Math.atan2, F1 = 1e8, lh = /([A-Z])/g, mp = /(left|right|width|margin|padding|x)/i, vp = /[\s,\(]\S/, Bl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Bo = function(u, f) {
  return f.set(f.t, f.p, Math.round((f.s + f.c * u) * 1e4) / 1e4 + f.u, f);
}, yp = function(u, f) {
  return f.set(f.t, f.p, u === 1 ? f.e : Math.round((f.s + f.c * u) * 1e4) / 1e4 + f.u, f);
}, gp = function(u, f) {
  return f.set(f.t, f.p, u ? Math.round((f.s + f.c * u) * 1e4) / 1e4 + f.u : f.b, f);
}, pp = function(u, f) {
  return f.set(f.t, f.p, u === 1 ? f.e : u ? Math.round((f.s + f.c * u) * 1e4) / 1e4 + f.u : f.b, f);
}, Sp = function(u, f) {
  var c = f.s + f.c * u;
  f.set(f.t, f.p, ~~(c + (c < 0 ? -0.5 : 0.5)) + f.u, f);
}, Zm = function(u, f) {
  return f.set(f.t, f.p, u ? f.e : f.b, f);
}, Km = function(u, f) {
  return f.set(f.t, f.p, u !== 1 ? f.b : f.e, f);
}, Tp = function(u, f, c) {
  return u.style[f] = c;
}, bp = function(u, f, c) {
  return u.style.setProperty(f, c);
}, Ep = function(u, f, c) {
  return u._gsap[f] = c;
}, Op = function(u, f, c) {
  return u._gsap.scaleX = u._gsap.scaleY = c;
}, zp = function(u, f, c, r, s) {
  var h = u._gsap;
  h.scaleX = h.scaleY = c, h.renderTransform(s, h);
}, Ap = function(u, f, c, r, s) {
  var h = u._gsap;
  h[f] = c, h.renderTransform(s, h);
}, jt = "transform", He = jt + "Origin", Mp = function _(u, f) {
  var c = this, r = this.target, s = r.style, h = r._gsap;
  if (u in ln && s) {
    if (this.tfm = this.tfm || {}, u !== "transform")
      u = Bl[u] || u, ~u.indexOf(",") ? u.split(",").forEach(function(d) {
        return c.tfm[d] = tn(r, d);
      }) : this.tfm[u] = h.x ? h[u] : tn(r, u), u === He && (this.tfm.zOrigin = h.zOrigin);
    else
      return Bl.transform.split(",").forEach(function(d) {
        return _.call(c, d, f);
      });
    if (this.props.indexOf(jt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(He, f, "")), u = jt;
  }
  (s || f) && this.props.push(u, f, s[u]);
}, Jm = function(u) {
  u.translate && (u.removeProperty("translate"), u.removeProperty("scale"), u.removeProperty("rotate"));
}, Cp = function() {
  var u = this.props, f = this.target, c = f.style, r = f._gsap, s, h;
  for (s = 0; s < u.length; s += 3)
    u[s + 1] ? u[s + 1] === 2 ? f[u[s]](u[s + 2]) : f[u[s]] = u[s + 2] : u[s + 2] ? c[u[s]] = u[s + 2] : c.removeProperty(u[s].substr(0, 2) === "--" ? u[s] : u[s].replace(lh, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), f.setAttribute("data-svg-origin", this.svgo || "")), s = eh(), (!s || !s.isStart) && !c[jt] && (Jm(c), r.zOrigin && c[He] && (c[He] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Fm = function(u, f) {
  var c = {
    target: u,
    props: [],
    revert: Cp,
    save: Mp
  };
  return u._gsap || Be.core.getCache(u), f && u.style && u.nodeType && f.split(",").forEach(function(r) {
    return c.save(r);
  }), c;
}, km, Yo = function(u, f) {
  var c = Hn.createElementNS ? Hn.createElementNS((f || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), u) : Hn.createElement(u);
  return c && c.style ? c : Hn.createElement(u);
}, $e = function _(u, f, c) {
  var r = getComputedStyle(u);
  return r[f] || r.getPropertyValue(f.replace(lh, "-$1").toLowerCase()) || r.getPropertyValue(f) || !c && _(u, Tu(f) || f, 1) || "";
}, k1 = "O,Moz,ms,Ms,Webkit".split(","), Tu = function(u, f, c) {
  var r = f || _a, s = r.style, h = 5;
  if (u in s && !c)
    return u;
  for (u = u.charAt(0).toUpperCase() + u.substr(1); h-- && !(k1[h] + u in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? k1[h] : "") + u;
}, qo = function() {
  _p() && window.document && (K1 = window, Hn = K1.document, mu = Hn.documentElement, _a = Yo("div") || {
    style: {}
  }, Yo("div"), jt = Tu(jt), He = jt + "Origin", _a.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", km = !!Tu("perspective"), eh = Be.core.reverting, th = 1);
}, $1 = function(u) {
  var f = u.ownerSVGElement, c = Yo("svg", f && f.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = u.cloneNode(!0), s;
  r.style.display = "block", c.appendChild(r), mu.appendChild(c);
  try {
    s = r.getBBox();
  } catch {
  }
  return c.removeChild(r), mu.removeChild(c), s;
}, W1 = function(u, f) {
  for (var c = f.length; c--; )
    if (u.hasAttribute(f[c]))
      return u.getAttribute(f[c]);
}, $m = function(u) {
  var f, c;
  try {
    f = u.getBBox();
  } catch {
    f = $1(u), c = 1;
  }
  return f && (f.width || f.height) || c || (f = $1(u)), f && !f.width && !f.x && !f.y ? {
    x: +W1(u, ["x", "cx", "x1"]) || 0,
    y: +W1(u, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : f;
}, Wm = function(u) {
  return !!(u.getCTM && (!u.parentNode || u.ownerSVGElement) && $m(u));
}, Ln = function(u, f) {
  if (f) {
    var c = u.style, r;
    f in ln && f !== He && (f = jt), c.removeProperty ? (r = f.substr(0, 2), (r === "ms" || f.substr(0, 6) === "webkit") && (f = "-" + f), c.removeProperty(r === "--" ? f : f.replace(lh, "-$1").toLowerCase())) : c.removeAttribute(f);
  }
}, Bn = function(u, f, c, r, s, h) {
  var d = new Ue(u._pt, f, c, 0, 1, h ? Km : Zm);
  return u._pt = d, d.b = r, d.e = s, u._props.push(c), d;
}, I1 = {
  deg: 1,
  rad: 1,
  turn: 1
}, Dp = {
  grid: 1,
  flex: 1
}, Gn = function _(u, f, c, r) {
  var s = parseFloat(c) || 0, h = (c + "").trim().substr((s + "").length) || "px", d = _a.style, y = mp.test(f), g = u.tagName.toLowerCase() === "svg", v = (g ? "client" : "offset") + (y ? "Width" : "Height"), p = 100, b = r === "px", C = r === "%", U, T, R, L;
  if (r === h || !s || I1[r] || I1[h])
    return s;
  if (h !== "px" && !b && (s = _(u, f, c, "px")), L = u.getCTM && Wm(u), (C || h === "%") && (ln[f] || ~f.indexOf("adius")))
    return U = L ? u.getBBox()[y ? "width" : "height"] : u[v], Ft(C ? s / U * p : s / 100 * U);
  if (d[y ? "width" : "height"] = p + (b ? h : r), T = r !== "rem" && ~f.indexOf("adius") || r === "em" && u.appendChild && !g ? u : u.parentNode, L && (T = (u.ownerSVGElement || {}).parentNode), (!T || T === Hn || !T.appendChild) && (T = Hn.body), R = T._gsap, R && C && R.width && y && R.time === Fe.time && !R.uncache)
    return Ft(s / R.width * p);
  if (C && (f === "height" || f === "width")) {
    var q = u.style[f];
    u.style[f] = p + r, U = u[v], q ? u.style[f] = q : Ln(u, f);
  } else
    (C || h === "%") && !Dp[$e(T, "display")] && (d.position = $e(u, "position")), T === u && (d.position = "static"), T.appendChild(_a), U = _a[v], T.removeChild(_a), d.position = "absolute";
  return y && C && (R = ma(T), R.time = Fe.time, R.width = T[v]), Ft(b ? U * s / p : U && s ? p / U * s : 0);
}, tn = function(u, f, c, r) {
  var s;
  return th || qo(), f in Bl && f !== "transform" && (f = Bl[f], ~f.indexOf(",") && (f = f.split(",")[0])), ln[f] && f !== "transform" ? (s = Hi(u, r), s = f !== "transformOrigin" ? s[f] : s.svg ? s.origin : zc($e(u, He)) + " " + s.zOrigin + "px") : (s = u.style[f], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Oc[f] && Oc[f](u, f, c) || $e(u, f) || vm(u, f) || (f === "opacity" ? 1 : 0))), c && !~(s + "").trim().indexOf(" ") ? Gn(u, f, s, c) + c : s;
}, Np = function(u, f, c, r) {
  if (!c || c === "none") {
    var s = Tu(f, u, 1), h = s && $e(u, s, 1);
    h && h !== c ? (f = s, c = h) : f === "borderColor" && (c = $e(u, "borderTopColor"));
  }
  var d = new Ue(this._pt, u.style, f, 0, 1, Vm), y = 0, g = 0, v, p, b, C, U, T, R, L, q, V, j, w;
  if (d.b = c, d.e = r, c += "", r += "", r.substring(0, 6) === "var(--" && (r = $e(u, r.substring(4, r.indexOf(")")))), r === "auto" && (T = u.style[f], u.style[f] = r, r = $e(u, f) || r, T ? u.style[f] = T : Ln(u, f)), v = [c, r], Bm(v), c = v[0], r = v[1], b = c.match(hu) || [], w = r.match(hu) || [], w.length) {
    for (; p = hu.exec(r); )
      R = p[0], q = r.substring(y, p.index), U ? U = (U + 1) % 5 : (q.substr(-5) === "rgba(" || q.substr(-5) === "hsla(") && (U = 1), R !== (T = b[g++] || "") && (C = parseFloat(T) || 0, j = T.substr((C + "").length), R.charAt(1) === "=" && (R = _u(C, R) + j), L = parseFloat(R), V = R.substr((L + "").length), y = hu.lastIndex - V.length, V || (V = V || We.units[f] || j, y === r.length && (r += V, d.e += V)), j !== V && (C = Gn(u, f, T, V) || 0), d._pt = {
        _next: d._pt,
        p: q || g === 1 ? q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: C,
        c: L - C,
        m: U && U < 4 || f === "zIndex" ? Math.round : 0
      });
    d.c = y < r.length ? r.substring(y, r.length) : "";
  } else
    d.r = f === "display" && r === "none" ? Km : Zm;
  return om.test(r) && (d.e = 0), this._pt = d, d;
}, P1 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, xp = function(u) {
  var f = u.split(" "), c = f[0], r = f[1] || "50%";
  return (c === "top" || c === "bottom" || r === "left" || r === "right") && (u = c, c = r, r = u), f[0] = P1[c] || c, f[1] = P1[r] || r, f.join(" ");
}, Rp = function(u, f) {
  if (f.tween && f.tween._time === f.tween._dur) {
    var c = f.t, r = c.style, s = f.u, h = c._gsap, d, y, g;
    if (s === "all" || s === !0)
      r.cssText = "", y = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], ln[d] && (y = 1, d = d === "transformOrigin" ? He : jt), Ln(c, d);
    y && (Ln(c, jt), h && (h.svg && c.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Hi(c, 1), h.uncache = 1, Jm(r)));
  }
}, Oc = {
  clearProps: function(u, f, c, r, s) {
    if (s.data !== "isFromStart") {
      var h = u._pt = new Ue(u._pt, f, c, 0, 0, Rp);
      return h.u = r, h.pr = -10, h.tween = s, u._props.push(c), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, Ui = [1, 0, 0, 1, 0, 0], Im = {}, Pm = function(u) {
  return u === "matrix(1, 0, 0, 1, 0, 0)" || u === "none" || !u;
}, tm = function(u) {
  var f = $e(u, jt);
  return Pm(f) ? Ui : f.substr(7).match(sm).map(Ft);
}, nh = function(u, f) {
  var c = u._gsap || ma(u), r = u.style, s = tm(u), h, d, y, g;
  return c.svg && u.getAttribute("transform") ? (y = u.transform.baseVal.consolidate().matrix, s = [y.a, y.b, y.c, y.d, y.e, y.f], s.join(",") === "1,0,0,1,0,0" ? Ui : s) : (s === Ui && !u.offsetParent && u !== mu && !c.svg && (y = r.display, r.display = "block", h = u.parentNode, (!h || !u.offsetParent && !u.getBoundingClientRect().width) && (g = 1, d = u.nextElementSibling, mu.appendChild(u)), s = tm(u), y ? r.display = y : Ln(u, "display"), g && (d ? h.insertBefore(u, d) : h ? h.appendChild(u) : mu.removeChild(u))), f && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, wo = function(u, f, c, r, s, h) {
  var d = u._gsap, y = s || nh(u, !0), g = d.xOrigin || 0, v = d.yOrigin || 0, p = d.xOffset || 0, b = d.yOffset || 0, C = y[0], U = y[1], T = y[2], R = y[3], L = y[4], q = y[5], V = f.split(" "), j = parseFloat(V[0]) || 0, w = parseFloat(V[1]) || 0, J, Y, X, Z;
  c ? y !== Ui && (Y = C * R - U * T) && (X = j * (R / Y) + w * (-T / Y) + (T * q - R * L) / Y, Z = j * (-U / Y) + w * (C / Y) - (C * q - U * L) / Y, j = X, w = Z) : (J = $m(u), j = J.x + (~V[0].indexOf("%") ? j / 100 * J.width : j), w = J.y + (~(V[1] || V[0]).indexOf("%") ? w / 100 * J.height : w)), r || r !== !1 && d.smooth ? (L = j - g, q = w - v, d.xOffset = p + (L * C + q * T) - L, d.yOffset = b + (L * U + q * R) - q) : d.xOffset = d.yOffset = 0, d.xOrigin = j, d.yOrigin = w, d.smooth = !!r, d.origin = f, d.originIsAbsolute = !!c, u.style[He] = "0px 0px", h && (Bn(h, d, "xOrigin", g, j), Bn(h, d, "yOrigin", v, w), Bn(h, d, "xOffset", p, d.xOffset), Bn(h, d, "yOffset", b, d.yOffset)), u.setAttribute("data-svg-origin", j + " " + w);
}, Hi = function(u, f) {
  var c = u._gsap || new qm(u);
  if ("x" in c && !f && !c.uncache)
    return c;
  var r = u.style, s = c.scaleX < 0, h = "px", d = "deg", y = getComputedStyle(u), g = $e(u, He) || "0", v, p, b, C, U, T, R, L, q, V, j, w, J, Y, X, Z, tt, yt, ht, St, At, rt, Q, F, W, gt, dt, ie, fe, pl, O, G;
  return v = p = b = T = R = L = q = V = j = 0, C = U = 1, c.svg = !!(u.getCTM && Wm(u)), y.translate && ((y.translate !== "none" || y.scale !== "none" || y.rotate !== "none") && (r[jt] = (y.translate !== "none" ? "translate3d(" + (y.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (y.rotate !== "none" ? "rotate(" + y.rotate + ") " : "") + (y.scale !== "none" ? "scale(" + y.scale.split(" ").join(",") + ") " : "") + (y[jt] !== "none" ? y[jt] : "")), r.scale = r.rotate = r.translate = "none"), Y = nh(u, c.svg), c.svg && (c.uncache ? (W = u.getBBox(), g = c.xOrigin - W.x + "px " + (c.yOrigin - W.y) + "px", F = "") : F = !f && u.getAttribute("data-svg-origin"), wo(u, F || g, !!F || c.originIsAbsolute, c.smooth !== !1, Y)), w = c.xOrigin || 0, J = c.yOrigin || 0, Y !== Ui && (yt = Y[0], ht = Y[1], St = Y[2], At = Y[3], v = rt = Y[4], p = Q = Y[5], Y.length === 6 ? (C = Math.sqrt(yt * yt + ht * ht), U = Math.sqrt(At * At + St * St), T = yt || ht ? ou(ht, yt) * da : 0, q = St || At ? ou(St, At) * da + T : 0, q && (U *= Math.abs(Math.cos(q * vu))), c.svg && (v -= w - (w * yt + J * St), p -= J - (w * ht + J * At))) : (G = Y[6], pl = Y[7], dt = Y[8], ie = Y[9], fe = Y[10], O = Y[11], v = Y[12], p = Y[13], b = Y[14], X = ou(G, fe), R = X * da, X && (Z = Math.cos(-X), tt = Math.sin(-X), F = rt * Z + dt * tt, W = Q * Z + ie * tt, gt = G * Z + fe * tt, dt = rt * -tt + dt * Z, ie = Q * -tt + ie * Z, fe = G * -tt + fe * Z, O = pl * -tt + O * Z, rt = F, Q = W, G = gt), X = ou(-St, fe), L = X * da, X && (Z = Math.cos(-X), tt = Math.sin(-X), F = yt * Z - dt * tt, W = ht * Z - ie * tt, gt = St * Z - fe * tt, O = At * tt + O * Z, yt = F, ht = W, St = gt), X = ou(ht, yt), T = X * da, X && (Z = Math.cos(X), tt = Math.sin(X), F = yt * Z + ht * tt, W = rt * Z + Q * tt, ht = ht * Z - yt * tt, Q = Q * Z - rt * tt, yt = F, rt = W), R && Math.abs(R) + Math.abs(T) > 359.9 && (R = T = 0, L = 180 - L), C = Ft(Math.sqrt(yt * yt + ht * ht + St * St)), U = Ft(Math.sqrt(Q * Q + G * G)), X = ou(rt, Q), q = Math.abs(X) > 2e-4 ? X * da : 0, j = O ? 1 / (O < 0 ? -O : O) : 0), c.svg && (F = u.getAttribute("transform"), c.forceCSS = u.setAttribute("transform", "") || !Pm($e(u, jt)), F && u.setAttribute("transform", F))), Math.abs(q) > 90 && Math.abs(q) < 270 && (s ? (C *= -1, q += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (U *= -1, q += q <= 0 ? 180 : -180)), f = f || c.uncache, c.x = v - ((c.xPercent = v && (!f && c.xPercent || (Math.round(u.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? u.offsetWidth * c.xPercent / 100 : 0) + h, c.y = p - ((c.yPercent = p && (!f && c.yPercent || (Math.round(u.offsetHeight / 2) === Math.round(-p) ? -50 : 0))) ? u.offsetHeight * c.yPercent / 100 : 0) + h, c.z = b + h, c.scaleX = Ft(C), c.scaleY = Ft(U), c.rotation = Ft(T) + d, c.rotationX = Ft(R) + d, c.rotationY = Ft(L) + d, c.skewX = q + d, c.skewY = V + d, c.transformPerspective = j + h, (c.zOrigin = parseFloat(g.split(" ")[2]) || !f && c.zOrigin || 0) && (r[He] = zc(g)), c.xOffset = c.yOffset = 0, c.force3D = We.force3D, c.renderTransform = c.svg ? Hp : km ? tv : Up, c.uncache = 0, c;
}, zc = function(u) {
  return (u = u.split(" "))[0] + " " + u[1];
}, Ao = function(u, f, c) {
  var r = ge(f);
  return Ft(parseFloat(f) + parseFloat(Gn(u, "x", c + "px", r))) + r;
}, Up = function(u, f) {
  f.z = "0px", f.rotationY = f.rotationX = "0deg", f.force3D = 0, tv(u, f);
}, oa = "0deg", gi = "0px", ha = ") ", tv = function(u, f) {
  var c = f || this, r = c.xPercent, s = c.yPercent, h = c.x, d = c.y, y = c.z, g = c.rotation, v = c.rotationY, p = c.rotationX, b = c.skewX, C = c.skewY, U = c.scaleX, T = c.scaleY, R = c.transformPerspective, L = c.force3D, q = c.target, V = c.zOrigin, j = "", w = L === "auto" && u && u !== 1 || L === !0;
  if (V && (p !== oa || v !== oa)) {
    var J = parseFloat(v) * vu, Y = Math.sin(J), X = Math.cos(J), Z;
    J = parseFloat(p) * vu, Z = Math.cos(J), h = Ao(q, h, Y * Z * -V), d = Ao(q, d, -Math.sin(J) * -V), y = Ao(q, y, X * Z * -V + V);
  }
  R !== gi && (j += "perspective(" + R + ha), (r || s) && (j += "translate(" + r + "%, " + s + "%) "), (w || h !== gi || d !== gi || y !== gi) && (j += y !== gi || w ? "translate3d(" + h + ", " + d + ", " + y + ") " : "translate(" + h + ", " + d + ha), g !== oa && (j += "rotate(" + g + ha), v !== oa && (j += "rotateY(" + v + ha), p !== oa && (j += "rotateX(" + p + ha), (b !== oa || C !== oa) && (j += "skew(" + b + ", " + C + ha), (U !== 1 || T !== 1) && (j += "scale(" + U + ", " + T + ha), q.style[jt] = j || "translate(0, 0)";
}, Hp = function(u, f) {
  var c = f || this, r = c.xPercent, s = c.yPercent, h = c.x, d = c.y, y = c.rotation, g = c.skewX, v = c.skewY, p = c.scaleX, b = c.scaleY, C = c.target, U = c.xOrigin, T = c.yOrigin, R = c.xOffset, L = c.yOffset, q = c.forceCSS, V = parseFloat(h), j = parseFloat(d), w, J, Y, X, Z;
  y = parseFloat(y), g = parseFloat(g), v = parseFloat(v), v && (v = parseFloat(v), g += v, y += v), y || g ? (y *= vu, g *= vu, w = Math.cos(y) * p, J = Math.sin(y) * p, Y = Math.sin(y - g) * -b, X = Math.cos(y - g) * b, g && (v *= vu, Z = Math.tan(g - v), Z = Math.sqrt(1 + Z * Z), Y *= Z, X *= Z, v && (Z = Math.tan(v), Z = Math.sqrt(1 + Z * Z), w *= Z, J *= Z)), w = Ft(w), J = Ft(J), Y = Ft(Y), X = Ft(X)) : (w = p, X = b, J = Y = 0), (V && !~(h + "").indexOf("px") || j && !~(d + "").indexOf("px")) && (V = Gn(C, "x", h, "px"), j = Gn(C, "y", d, "px")), (U || T || R || L) && (V = Ft(V + U - (U * w + T * Y) + R), j = Ft(j + T - (U * J + T * X) + L)), (r || s) && (Z = C.getBBox(), V = Ft(V + r / 100 * Z.width), j = Ft(j + s / 100 * Z.height)), Z = "matrix(" + w + "," + J + "," + Y + "," + X + "," + V + "," + j + ")", C.setAttribute("transform", Z), q && (C.style[jt] = Z);
}, Bp = function(u, f, c, r, s) {
  var h = 360, d = ue(s), y = parseFloat(s) * (d && ~s.indexOf("rad") ? da : 1), g = y - r, v = r + g + "deg", p, b;
  return d && (p = s.split("_")[1], p === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), p === "cw" && g < 0 ? g = (g + h * F1) % h - ~~(g / h) * h : p === "ccw" && g > 0 && (g = (g - h * F1) % h - ~~(g / h) * h)), u._pt = b = new Ue(u._pt, f, c, r, g, yp), b.e = v, b.u = "deg", u._props.push(c), b;
}, em = function(u, f) {
  for (var c in f)
    u[c] = f[c];
  return u;
}, Yp = function(u, f, c) {
  var r = em({}, c._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = c.style, d, y, g, v, p, b, C, U;
  r.svg ? (g = c.getAttribute("transform"), c.setAttribute("transform", ""), h[jt] = f, d = Hi(c, 1), Ln(c, jt), c.setAttribute("transform", g)) : (g = getComputedStyle(c)[jt], h[jt] = f, d = Hi(c, 1), h[jt] = g);
  for (y in ln)
    g = r[y], v = d[y], g !== v && s.indexOf(y) < 0 && (C = ge(g), U = ge(v), p = C !== U ? Gn(c, y, g, U) : parseFloat(g), b = parseFloat(v), u._pt = new Ue(u._pt, d, y, p, b - p, Bo), u._pt.u = U || 0, u._props.push(y));
  em(d, r);
};
Re("padding,margin,Width,Radius", function(_, u) {
  var f = "Top", c = "Right", r = "Bottom", s = "Left", h = (u < 3 ? [f, c, r, s] : [f + s, f + c, r + c, r + s]).map(function(d) {
    return u < 2 ? _ + d : "border" + d + _;
  });
  Oc[u > 1 ? "border" + _ : _] = function(d, y, g, v, p) {
    var b, C;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return tn(d, U, g);
      }), C = b.join(" "), C.split(b[0]).length === 5 ? b[0] : C;
    b = (v + "").split(" "), C = {}, h.forEach(function(U, T) {
      return C[U] = b[T] = b[T] || b[(T - 1) / 2 | 0];
    }), d.init(y, C, p);
  };
});
var ev = {
  name: "css",
  register: qo,
  targetTest: function(u) {
    return u.style && u.nodeType;
  },
  init: function(u, f, c, r, s) {
    var h = this._props, d = u.style, y = c.vars.startAt, g, v, p, b, C, U, T, R, L, q, V, j, w, J, Y, X, Z;
    th || qo(), this.styles = this.styles || Fm(u), X = this.styles.props, this.tween = c;
    for (T in f)
      if (T !== "autoRound" && (v = f[T], !(Je[T] && wm(T, f, c, r, u, s)))) {
        if (C = typeof v, U = Oc[T], C === "function" && (v = v.call(c, r, u, s), C = typeof v), C === "string" && ~v.indexOf("random(") && (v = Di(v)), U)
          U(this, u, T, v, c) && (Y = 1);
        else if (T.substr(0, 2) === "--")
          g = (getComputedStyle(u).getPropertyValue(T) + "").trim(), v += "", qn.lastIndex = 0, qn.test(g) || (R = ge(g), L = ge(v), L ? R !== L && (g = Gn(u, T, g, L) + L) : R && (v += R)), this.add(d, "setProperty", g, v, r, s, 0, 0, T), h.push(T), X.push(T, 0, d[T]);
        else if (C !== "undefined") {
          if (y && T in y ? (g = typeof y[T] == "function" ? y[T].call(c, r, u, s) : y[T], ue(g) && ~g.indexOf("random(") && (g = Di(g)), ge(g + "") || g === "auto" || (g += We.units[T] || ge(tn(u, T)) || ""), (g + "").charAt(1) === "=" && (g = tn(u, T))) : g = tn(u, T), b = parseFloat(g), q = C === "string" && v.charAt(1) === "=" && v.substr(0, 2), q && (v = v.substr(2)), p = parseFloat(v), T in Bl && (T === "autoAlpha" && (b === 1 && tn(u, "visibility") === "hidden" && p && (b = 0), X.push("visibility", 0, d.visibility), Bn(this, d, "visibility", b ? "inherit" : "hidden", p ? "inherit" : "hidden", !p)), T !== "scale" && T !== "transform" && (T = Bl[T], ~T.indexOf(",") && (T = T.split(",")[0]))), V = T in ln, V) {
            if (this.styles.save(T), Z = v, C === "string" && v.substring(0, 6) === "var(--") {
              if (v = $e(u, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var tt = u.style.perspective;
                u.style.perspective = v, v = $e(u, "perspective"), tt ? u.style.perspective = tt : Ln(u, "perspective");
              }
              p = parseFloat(v);
            }
            if (j || (w = u._gsap, w.renderTransform && !f.parseTransform || Hi(u, f.parseTransform), J = f.smoothOrigin !== !1 && w.smooth, j = this._pt = new Ue(this._pt, d, jt, 0, 1, w.renderTransform, w, 0, -1), j.dep = 1), T === "scale")
              this._pt = new Ue(this._pt, w, "scaleY", w.scaleY, (q ? _u(w.scaleY, q + p) : p) - w.scaleY || 0, Bo), this._pt.u = 0, h.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              X.push(He, 0, d[He]), v = xp(v), w.svg ? wo(u, v, 0, J, 0, this) : (L = parseFloat(v.split(" ")[2]) || 0, L !== w.zOrigin && Bn(this, w, "zOrigin", w.zOrigin, L), Bn(this, d, T, zc(g), zc(v)));
              continue;
            } else if (T === "svgOrigin") {
              wo(u, v, 1, J, 0, this);
              continue;
            } else if (T in Im) {
              Bp(this, w, T, b, q ? _u(b, q + v) : v);
              continue;
            } else if (T === "smoothOrigin") {
              Bn(this, w, "smooth", w.smooth, v);
              continue;
            } else if (T === "force3D") {
              w[T] = v;
              continue;
            } else if (T === "transform") {
              Yp(this, v, u);
              continue;
            }
          } else T in d || (T = Tu(T) || T);
          if (V || (p || p === 0) && (b || b === 0) && !vp.test(v) && T in d)
            R = (g + "").substr((b + "").length), p || (p = 0), L = ge(v) || (T in We.units ? We.units[T] : R), R !== L && (b = Gn(u, T, g, L)), this._pt = new Ue(this._pt, V ? w : d, T, b, (q ? _u(b, q + p) : p) - b, !V && (L === "px" || T === "zIndex") && f.autoRound !== !1 ? Sp : Bo), this._pt.u = L || 0, V && Z !== v ? (this._pt.b = g, this._pt.e = Z, this._pt.r = pp) : R !== L && L !== "%" && (this._pt.b = g, this._pt.r = gp);
          else if (T in d)
            Np.call(this, u, T, g, q ? q + v : v);
          else if (T in u)
            this.add(u, T, g || u[T], q ? q + v : v, r, s);
          else if (T !== "parseTransform") {
            Qo(T, v);
            continue;
          }
          V || (T in d ? X.push(T, 0, d[T]) : typeof u[T] == "function" ? X.push(T, 2, u[T]()) : X.push(T, 1, g || u[T])), h.push(T);
        }
      }
    Y && jm(this);
  },
  render: function(u, f) {
    if (f.tween._time || !eh())
      for (var c = f._pt; c; )
        c.r(u, c.d), c = c._next;
    else
      f.styles.revert();
  },
  get: tn,
  aliases: Bl,
  getSetter: function(u, f, c) {
    var r = Bl[f];
    return r && r.indexOf(",") < 0 && (f = r), f in ln && f !== He && (u._gsap.x || tn(u, "x")) ? c && J1 === c ? f === "scale" ? Op : Ep : (J1 = c || {}) && (f === "scale" ? zp : Ap) : u.style && !Xo(u.style[f]) ? Tp : ~f.indexOf("-") ? bp : Io(u, f);
  },
  core: {
    _removeProperty: Ln,
    _getMatrix: nh
  }
};
Be.utils.checkPrefix = Tu;
Be.core.getStyleSaver = Fm;
(function(_, u, f, c) {
  var r = Re(_ + "," + u + "," + f, function(s) {
    ln[s] = 1;
  });
  Re(u, function(s) {
    We.units[s] = "deg", Im[s] = 1;
  }), Bl[r[13]] = _ + "," + u, Re(c, function(s) {
    var h = s.split(":");
    Bl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Re("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  We.units[_] = "px";
});
Be.registerPlugin(ev);
var lv = Be.registerPlugin(ev) || Be;
lv.core.Tween;
const pi = /* @__PURE__ */ new Map(), zi = {
  /**
   * Register a compiled movie definition into the global runtime.
   */
  register(_) {
    if (!_ || !_.manifest || !_.manifest.id) {
      console.warn("[FlashPlayer] Attempted to register invalid movie definition:", _);
      return;
    }
    pi.set(_.manifest.id, _);
  },
  /**
   * Retrieve a movie definition by identifier.
   */
  get(_) {
    return pi.get(_);
  },
  /**
   * Check whether a movie identifier is registered.
   */
  has(_) {
    return pi.has(_);
  },
  /**
   * List all registered movie identifiers.
   */
  list() {
    return Array.from(pi.keys());
  },
  /**
   * Clear all registered movies (used in test harnesses).
   */
  clear() {
    pi.clear();
  }
}, qp = {
  version: "0.7.0",
  registry: zi,
  registerMovie(_) {
    zi.register(_);
  },
  getMovie(_) {
    return zi.get(_);
  }
};
if (typeof window < "u") {
  const _ = window;
  _.FlashPlayer = qp;
}
const wp = [
  "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z",
  "M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 Z",
  "M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 Z",
  "M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z",
  "M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 Z",
  "M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z",
  "M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 Z"
], Lp = `
:host {
  display: block;
  position: relative;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  background-color: transparent;
  width: 100%;
  height: 100%;
  min-height: 120px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.flash-stage-viewport {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  overscroll-behavior: none;
}

.flash-stage-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Scale mode: showAll (letterboxed / contain) */
:host([scale-mode="showAll"]) .flash-stage-canvas {
  max-width: 100%;
  max-height: 100%;
}

/* Scale mode: exactFit (stretch 100%) */
:host([scale-mode="exactFit"]) .flash-stage-canvas {
  width: 100% !important;
  height: 100% !important;
}

/* Scale mode: noScale (fixed natural center) */
:host([scale-mode="noScale"]) .flash-stage-canvas {
  width: auto;
  height: auto;
}

.flash-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #111318;
  color: #f4f4f5;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  z-index: 50;
  transition: opacity 0.25s ease-out;
  pointer-events: none;
  padding: 16px;
  text-align: center;
}

.flash-loading-overlay.hidden {
  opacity: 0;
  visibility: hidden;
}

.flash-preloader-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 220px;
  max-width: 90%;
}

.flash-preloader-logo {
  display: block;
  height: 64px;
  width: auto;
  overflow: visible;
}

.flash-preloader-track {
  width: 220px;
  max-width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  overflow: hidden;
}

.flash-preloader-fill {
  height: 100%;
  width: 0%;
  background: #f4f4f5;
  border-radius: 999px;
  transition: width 0.12s linear;
}

.flash-preloader-fill.indeterminate {
  width: 40%;
  animation: flash-preloader-slide 1.1s ease-in-out infinite;
}

.flash-preloader-status {
  font-size: 11px;
  color: #a1a1aa;
}

@keyframes flash-preloader-slide {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(260%); }
}

.flash-error-banner {
  padding: 16px 20px;
  background: #18181B;
  border: 1px solid #EF4444;
  border-radius: 6px;
  color: #F87171;
  font-family: monospace;
  font-size: 12px;
  max-width: 90%;
  text-align: center;
}
`;
class nv extends HTMLElement {
  constructor() {
    super();
    gl(this, "shadow");
    gl(this, "viewportEl");
    gl(this, "canvasEl");
    gl(this, "overlayEl");
    gl(this, "preloaderFillEl");
    gl(this, "preloaderStatusEl");
    gl(this, "activeInstance", null);
    gl(this, "activeDefinition", null);
    gl(this, "audioCtx", null);
    gl(this, "loadingAnimations", []);
    this.shadow = this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return [
      "src",
      "movie",
      "width",
      "height",
      "aspect-ratio",
      "scale-mode",
      "background",
      "color",
      "autoplay",
      "loop",
      "speed",
      "sound-enabled",
      "headline",
      "tagline",
      "cta-label",
      "href",
      "target"
    ];
  }
  get definition() {
    return this.activeDefinition;
  }
  connectedCallback() {
    this.renderInitialChrome(), this.applyHostStyles(), this.resolveAndMountMovie();
  }
  disconnectedCallback() {
    this.stopLoadingAnimation(), this.destroyActiveMovie();
  }
  attributeChangedCallback(f, c, r) {
    c !== r && (f === "src" || f === "movie" ? this.isConnected && this.resolveAndMountMovie() : f === "width" || f === "height" || f === "aspect-ratio" || f === "background" || f === "color" ? this.applyHostStyles() : this.activeInstance && this.activeInstance.setProps(this.collectProps()));
  }
  /**
   * Programmatic API: Load a movie by URL or registered ID.
   */
  async load(f, c) {
    f.includes("/") || f.endsWith(".js") ? this.setAttribute("src", f) : this.setAttribute("movie", f), c && Object.entries(c).forEach(([r, s]) => {
      (typeof s == "string" || typeof s == "number" || typeof s == "boolean") && this.setAttribute(`data-${r}`, String(s));
    }), await this.resolveAndMountMovie();
  }
  /**
   * Programmatic API: Trigger movie playback.
   */
  play() {
    var f;
    (f = this.activeInstance) == null || f.play(), this.dispatchCustomEvent("flash:play");
  }
  /**
   * Programmatic API: Pause movie playback.
   */
  pause() {
    var f;
    (f = this.activeInstance) == null || f.pause(), this.dispatchCustomEvent("flash:pause");
  }
  /**
   * Programmatic API: Stop movie playback and reset to initial state.
   */
  stop() {
    var f;
    (f = this.activeInstance) == null || f.stop(), this.dispatchCustomEvent("flash:stop");
  }
  /**
   * Programmatic API: Dynamically update movie properties.
   */
  setProps(f) {
    var c;
    (c = this.activeInstance) == null || c.setProps(f);
  }
  /**
   * Programmatic API: Clean up the movie instance.
   */
  destroy() {
    this.destroyActiveMovie();
  }
  renderInitialChrome() {
    if (this.shadow.querySelector(".flash-stage-viewport")) return;
    const f = document.createElement("style");
    f.textContent = Lp, this.viewportEl = document.createElement("div"), this.viewportEl.className = "flash-stage-viewport", this.canvasEl = document.createElement("div"), this.canvasEl.className = "flash-stage-canvas", this.overlayEl = document.createElement("div"), this.overlayEl.className = "flash-loading-overlay hidden", this.overlayEl.innerHTML = `
      <div class="flash-preloader-card" role="status" aria-live="polite">
        <svg class="flash-preloader-logo" viewBox="155 25 205 175" aria-hidden="true">
          ${wp.map(
      (c, r) => `<path data-flash-ray="${r}" d="${c}" fill="#FCFF20" fill-rule="nonzero" />`
    ).join("")}
        </svg>
        <div class="flash-preloader-track">
          <div class="flash-preloader-fill indeterminate"></div>
        </div>
        <span class="flash-preloader-status">Loading…</span>
      </div>
    `, this.preloaderFillEl = this.overlayEl.querySelector(".flash-preloader-fill"), this.preloaderStatusEl = this.overlayEl.querySelector(".flash-preloader-status"), this.viewportEl.appendChild(this.canvasEl), this.viewportEl.appendChild(this.overlayEl), this.shadow.appendChild(f), this.shadow.appendChild(this.viewportEl);
  }
  applyHostStyles() {
    const f = this.getAttribute("width"), c = this.getAttribute("height"), r = this.getAttribute("aspect-ratio"), s = this.getAttribute("background") || this.getAttribute("color"), h = this.getAttribute("scale-mode") || "showAll";
    f && (this.style.width = f), c && (this.style.height = c), r && (this.style.aspectRatio = r), s && (this.style.backgroundColor = s), this.setAttribute("scale-mode", h);
  }
  collectProps() {
    const f = {};
    return Object.entries({
      headline: "headline",
      tagline: "tagline",
      "cta-label": "ctaLabel",
      href: "href",
      target: "target",
      speed: "speed",
      autoplay: "autoPlay",
      loop: "loop",
      "sound-enabled": "soundEnabled",
      "show-domain-badge": "showDomainBadge"
    }).forEach(([r, s]) => {
      if (this.hasAttribute(r)) {
        const h = this.getAttribute(r);
        h === "" || h === "true" ? f[s] = !0 : h === "false" ? f[s] = !1 : s === "speed" && h !== null ? f[s] = parseFloat(h) || 1 : f[s] = h;
      }
    }), Array.from(this.attributes).forEach((r) => {
      if (r.name.startsWith("data-")) {
        const s = r.name.slice(5).replace(/-([a-z])/g, (h, d) => d.toUpperCase());
        f[s] = r.value;
      }
    }), f;
  }
  async resolveAndMountMovie() {
    var h, d, y, g;
    const f = this.getAttribute("src"), c = this.getAttribute("movie");
    if (!f && !c) return;
    this.destroyActiveMovie(), this.showLoading(!0), this.dispatchCustomEvent("flash:loading", { src: f, movieId: c });
    const r = performance.now(), s = window.__MTS_TELEMETRY_CLIENT__;
    try {
      let v;
      if (c && zi.has(c) ? v = zi.get(c) : f && (v = await this.loadMovieAsset(f)), !v)
        throw new Error(`Flash Movie could not be resolved from src="${f}" or movie="${c}".`);
      this.activeDefinition = v, this.preloaderFillEl && (this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = "100%"), this.preloaderStatusEl && (this.preloaderStatusEl.textContent = "Loading complete"), await new Promise((b) => setTimeout(b, 250)), this.mountMovie(v), this.showLoading(!1), this.dispatchCustomEvent("flash:loaded", {
        manifest: v.manifest,
        scaleMode: this.getAttribute("scale-mode") || "showAll"
      });
      const p = Math.round(performance.now() - r);
      (d = s == null ? void 0 : s.track) == null || d.call(s, "swf_load", {
        movieId: ((h = v.manifest) == null ? void 0 : h.id) ?? c ?? "unknown",
        loadMs: p
      }), (y = s == null ? void 0 : s.trackVital) == null || y.call(s, "SWF_LOAD_MS", p);
    } catch (v) {
      this.showLoading(!1), this.renderError(v.message), this.dispatchCustomEvent("flash:error", { error: v }), (g = s == null ? void 0 : s.trackError) == null || g.call(s, v, "flash");
    }
  }
  extractFilename(f) {
    try {
      return new URL(f, document.baseURI).pathname.split("/").filter(Boolean).pop() || f;
    } catch {
      return f.split("/").filter(Boolean).pop() || f;
    }
  }
  formatBytes(f) {
    return !Number.isFinite(f) || f <= 0 ? "0B" : f < 1024 ? `${f}B` : f < 1024 * 1024 ? `${parseFloat((f / 1024).toFixed(1))}KB` : `${parseFloat((f / (1024 * 1024)).toFixed(2))}MB`;
  }
  updatePreloader(f, c, r) {
    if (this.overlayEl)
      if (r > 0) {
        const s = Math.min(100, Math.round(c / r * 100));
        this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = `${s}%`, this.preloaderStatusEl.textContent = `Loading ${f} (${this.formatBytes(c)} of ${this.formatBytes(r)})`;
      } else
        this.preloaderFillEl.classList.add("indeterminate"), this.preloaderFillEl.style.width = "", this.preloaderStatusEl.textContent = c > 0 ? `Loading ${f} (${this.formatBytes(c)})` : f ? `Loading ${f}…` : "Loading…";
  }
  async loadMovieAsset(f) {
    const c = new URL(f, document.baseURI).href, r = this.extractFilename(f);
    this.updatePreloader(r, 0, 0);
    try {
      const d = await fetch(c);
      if (!d.ok)
        throw new Error(`Failed to fetch "${f}" (HTTP ${d.status}).`);
      const y = Number(d.headers.get("content-length")) || 0;
      let g = 0;
      if (this.updatePreloader(r, 0, y), d.body) {
        const v = d.body.getReader();
        for (; ; ) {
          const { done: p, value: b } = await v.read();
          if (p) break;
          b && (g += b.byteLength, this.updatePreloader(r, g, y), this.dispatchCustomEvent("flash:progress", {
            filename: r,
            loadedBytes: g,
            totalBytes: y
          }));
        }
      } else
        g = (await d.arrayBuffer()).byteLength, this.updatePreloader(r, g, y || g);
    } catch (d) {
      if (d instanceof Error && d.message.startsWith('Failed to fetch "'))
        throw d;
    }
    const s = await import(
      /* @vite-ignore */
      c
    ), h = s.default || s.FlashMovie || s.definition;
    if (!h || typeof h.mount != "function")
      throw new Error(`Movie module at "${f}" does not export a valid FlashMovieDefinition.`);
    return h;
  }
  mountMovie(f) {
    var h, d;
    const c = this.getAttribute("scale-mode") || "showAll", r = {
      ...f.manifest.defaultProps,
      ...this.collectProps()
    };
    !this.getAttribute("background") && !this.getAttribute("color") && (h = f.manifest.stage) != null && h.backgroundColor && (this.style.backgroundColor = f.manifest.stage.backgroundColor), !this.getAttribute("aspect-ratio") && ((d = f.manifest.stage) != null && d.aspectRatio) && (this.style.aspectRatio = f.manifest.stage.aspectRatio);
    const s = {
      container: this.canvasEl,
      shadowRoot: this.shadow,
      manifest: f.manifest,
      props: r,
      audioContext: this.getAudioContext(),
      scaleMode: c,
      onComplete: () => {
        this.dispatchCustomEvent("flash:complete", { id: f.manifest.id });
      },
      dispatchEvent: (y, g) => {
        this.dispatchCustomEvent(y, g);
      }
    };
    this.activeInstance = f.mount(s);
  }
  destroyActiveMovie() {
    if (this.activeInstance) {
      try {
        this.activeInstance.destroy();
      } catch (f) {
        console.error("[FlashPlayer] Error destroying active movie instance:", f);
      }
      this.activeInstance = null;
    }
    this.canvasEl && (this.canvasEl.innerHTML = ""), this.activeDefinition = null;
  }
  startLoadingAnimation() {
    var r;
    if (this.stopLoadingAnimation(), !this.overlayEl || typeof window < "u" && ((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches))
      return;
    const f = this.overlayEl.querySelector(".flash-preloader-logo"), c = this.overlayEl.querySelectorAll("[data-flash-ray]");
    !f || typeof f.animate != "function" || (this.loadingAnimations.push(
      f.animate(
        [
          { transform: "rotate(0deg)" },
          { transform: "rotate(6deg)" },
          { transform: "rotate(0deg)" }
        ],
        {
          duration: 1200,
          iterations: 1 / 0,
          easing: "ease-in-out"
        }
      )
    ), c.forEach((s, h) => {
      s.style.transformOrigin = "256px 112px", this.loadingAnimations.push(
        s.animate(
          [
            { transform: "scale(0.35)", opacity: 0.2, fill: "#FCFF20" },
            { transform: "scale(1)", opacity: 1, fill: "#FCFF20", offset: 0.35 },
            { transform: "scale(1.07)", opacity: 1, fill: "#FFFFFF", offset: 0.52 },
            { transform: "scale(1)", opacity: 1, fill: "#FCFF20", offset: 0.72 },
            { transform: "scale(0.35)", opacity: 0.2, fill: "#FCFF20" }
          ],
          {
            duration: 1200,
            delay: h * 55,
            iterations: 1 / 0,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
          }
        )
      );
    }));
  }
  stopLoadingAnimation() {
    this.loadingAnimations.forEach((f) => {
      try {
        f.cancel();
      } catch {
      }
    }), this.loadingAnimations = [];
  }
  showLoading(f) {
    this.overlayEl && (f ? (this.overlayEl.classList.remove("hidden"), this.startLoadingAnimation()) : (this.overlayEl.classList.add("hidden"), this.stopLoadingAnimation()));
  }
  renderError(f) {
    this.canvasEl && (this.canvasEl.innerHTML = `
      <div class="flash-error-banner" role="alert">
        <strong>Flash Player Error</strong><br />
        <span>${f}</span>
      </div>
    `);
  }
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const f = window.AudioContext || window.webkitAudioContext;
      f && (this.audioCtx = new f());
    }
    return this.audioCtx;
  }
  dispatchCustomEvent(f, c) {
    this.dispatchEvent(
      new CustomEvent(f, {
        bubbles: !0,
        composed: !0,
        detail: c
      })
    );
  }
}
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", nv);
typeof globalThis < "u" && (globalThis.__MODERN_FLASH_RUNTIME__ = {
  React: a2,
  ReactJSXRuntime: c2,
  ReactDOM: o2,
  ReactDOMClient: y2,
  gsap: lv
});
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", nv);
export {
  qp as FlashPlayerAPI,
  nv as FlashPlayerElement,
  zi as FlashRegistry,
  qp as default
};
