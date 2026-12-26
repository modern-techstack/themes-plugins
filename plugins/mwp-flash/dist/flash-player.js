var tp = Object.defineProperty;
var ep = (_, u, c) => u in _ ? tp(_, u, { enumerable: !0, configurable: !0, writable: !0, value: c }) : _[u] = c;
var gl = (_, u, c) => ep(_, typeof u != "symbol" ? u + "" : u, c);
function Ac(_, u) {
  for (var c = 0; c < u.length; c++) {
    const f = u[c];
    if (typeof f != "string" && !Array.isArray(f)) {
      for (const r in f)
        if (r !== "default" && !(r in _)) {
          const s = Object.getOwnPropertyDescriptor(f, r);
          s && Object.defineProperty(_, r, s.get ? s : {
            enumerable: !0,
            get: () => f[r]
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
var Cm;
function lp() {
  if (Cm) return ut;
  Cm = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), C = Symbol.iterator;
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
  }, R = Object.assign, G = {};
  function w(O, X, et) {
    this.props = O, this.context = X, this.refs = G, this.updater = et || T;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(O, X) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, X, "setState");
  }, w.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function V() {
  }
  V.prototype = w.prototype;
  function j(O, X, et) {
    this.props = O, this.context = X, this.refs = G, this.updater = et || T;
  }
  var q = j.prototype = new V();
  q.constructor = j, R(q, w.prototype), q.isPureReactComponent = !0;
  var J = Array.isArray;
  function Y() {
  }
  var L = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function tt(O, X, et) {
    var lt = et.ref;
    return {
      $$typeof: _,
      type: O,
      key: X,
      ref: lt !== void 0 ? lt : null,
      props: et
    };
  }
  function yt(O, X) {
    return tt(O.type, X, O.props);
  }
  function ht(O) {
    return typeof O == "object" && O !== null && O.$$typeof === _;
  }
  function St(O) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(et) {
      return X[et];
    });
  }
  var At = /\/+/g;
  function rt(O, X) {
    return typeof O == "object" && O !== null && O.key != null ? St("" + O.key) : X.toString(36);
  }
  function Q(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(Y, Y) : (O.status = "pending", O.then(
          function(X) {
            O.status === "pending" && (O.status = "fulfilled", O.value = X);
          },
          function(X) {
            O.status === "pending" && (O.status = "rejected", O.reason = X);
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
  function F(O, X, et, lt, Tt) {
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
                X,
                et,
                lt,
                Tt
              );
          }
      }
    if (Ot)
      return Tt = Tt(O), Ot = lt === "" ? "." + rt(O, 0) : lt, J(Tt) ? (et = "", Ot != null && (et = Ot.replace(At, "$&/") + "/"), F(Tt, X, et, "", function(wl) {
        return wl;
      })) : Tt != null && (ht(Tt) && (Tt = yt(
        Tt,
        et + (Tt.key == null || O && O.key === Tt.key ? "" : ("" + Tt.key).replace(
          At,
          "$&/"
        ) + "/") + Ot
      )), X.push(Tt)), 1;
    Ot = 0;
    var I = lt === "" ? "." : lt + ":";
    if (J(O))
      for (var at = 0; at < O.length; at++)
        lt = O[at], bt = I + rt(lt, at), Ot += F(
          lt,
          X,
          et,
          bt,
          Tt
        );
    else if (at = U(O), typeof at == "function")
      for (O = at.call(O), at = 0; !(lt = O.next()).done; )
        lt = lt.value, bt = I + rt(lt, at++), Ot += F(
          lt,
          X,
          et,
          bt,
          Tt
        );
    else if (bt === "object") {
      if (typeof O.then == "function")
        return F(
          Q(O),
          X,
          et,
          lt,
          Tt
        );
      throw X = String(O), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function $(O, X, et) {
    if (O == null) return O;
    var lt = [], Tt = 0;
    return F(O, lt, "", "", function(bt) {
      return X.call(et, bt, Tt++);
    }), lt;
  }
  function gt(O) {
    if (O._status === -1) {
      var X = O._result, et = X();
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
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function ie(O) {
    var X = L.T, et = {};
    et.types = X !== null ? X.types : null, L.T = et;
    try {
      var lt = O(), Tt = L.S;
      Tt !== null && Tt(et, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(Y, dt);
    } catch (bt) {
      dt(bt);
    } finally {
      X !== null && et.types !== null && (X.types = et.types), L.T = X;
    }
  }
  function fe(O) {
    var X = L.T;
    if (X !== null) {
      var et = X.types;
      et === null ? X.types = [O] : et.indexOf(O) === -1 && et.push(O);
    } else ie(fe.bind(null, O));
  }
  var pl = {
    map: $,
    forEach: function(O, X, et) {
      $(
        O,
        function() {
          X.apply(this, arguments);
        },
        et
      );
    },
    count: function(O) {
      var X = 0;
      return $(O, function() {
        X++;
      }), X;
    },
    toArray: function(O) {
      return $(O, function(X) {
        return X;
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
  return ut.Activity = p, ut.Children = pl, ut.Component = w, ut.Fragment = c, ut.Profiler = r, ut.PureComponent = j, ut.StrictMode = f, ut.Suspense = y, ut.ViewTransition = b, ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ut.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return L.H.useMemoCache(O);
    }
  }, ut.addTransitionType = fe, ut.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ut.cacheSignal = function() {
    return null;
  }, ut.cloneElement = function(O, X, et) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var lt = R({}, O.props), Tt = O.key;
    if (X != null)
      for (bt in X.key !== void 0 && (Tt = "" + X.key), X)
        !Z.call(X, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && X.ref === void 0 || (lt[bt] = X[bt]);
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
  }, ut.createElement = function(O, X, et) {
    var lt, Tt = {}, bt = null;
    if (X != null)
      for (lt in X.key !== void 0 && (bt = "" + X.key), X)
        Z.call(X, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Tt[lt] = X[lt]);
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
  }, ut.memo = function(O, X) {
    return {
      $$typeof: g,
      type: O,
      compare: X === void 0 ? null : X
    };
  }, ut.startTransition = ie, ut.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ut.use = function(O) {
    return L.H.use(O);
  }, ut.useActionState = function(O, X, et) {
    return L.H.useActionState(O, X, et);
  }, ut.useCallback = function(O, X) {
    return L.H.useCallback(O, X);
  }, ut.useContext = function(O) {
    return L.H.useContext(O);
  }, ut.useDebugValue = function() {
  }, ut.useDeferredValue = function(O, X) {
    return L.H.useDeferredValue(O, X);
  }, ut.useEffect = function(O, X) {
    return L.H.useEffect(O, X);
  }, ut.useEffectEvent = function(O) {
    return L.H.useEffectEvent(O);
  }, ut.useId = function() {
    return L.H.useId();
  }, ut.useImperativeHandle = function(O, X, et) {
    return L.H.useImperativeHandle(O, X, et);
  }, ut.useInsertionEffect = function(O, X) {
    return L.H.useInsertionEffect(O, X);
  }, ut.useLayoutEffect = function(O, X) {
    return L.H.useLayoutEffect(O, X);
  }, ut.useMemo = function(O, X) {
    return L.H.useMemo(O, X);
  }, ut.useOptimistic = function(O, X) {
    return L.H.useOptimistic(O, X);
  }, ut.useReducer = function(O, X, et) {
    return L.H.useReducer(O, X, et);
  }, ut.useRef = function(O) {
    return L.H.useRef(O);
  }, ut.useState = function(O) {
    return L.H.useState(O);
  }, ut.useSyncExternalStore = function(O, X, et) {
    return L.H.useSyncExternalStore(
      O,
      X,
      et
    );
  }, ut.useTransition = function() {
    return L.H.useTransition();
  }, ut.version = "19.3.1", ut;
}
var Dm;
function Go() {
  return Dm || (Dm = 1, ho.exports = lp()), ho.exports;
}
var lv = Go();
const np = /* @__PURE__ */ Mc(lv), ap = /* @__PURE__ */ Ac({
  __proto__: null,
  default: np
}, [lv]);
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
var Nm;
function up() {
  if (Nm) return vi;
  Nm = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function c(f, r, s) {
    var h = null;
    if (s !== void 0 && (h = "" + s), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      s = {};
      for (var d in r)
        d !== "key" && (s[d] = r[d]);
    } else s = r;
    return r = s.ref, {
      $$typeof: _,
      type: f,
      key: h,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return vi.Fragment = u, vi.jsx = c, vi.jsxs = c, vi;
}
var xm;
function ip() {
  return xm || (xm = 1, _o.exports = up()), _o.exports;
}
var nv = ip();
const fp = /* @__PURE__ */ Mc(nv), cp = /* @__PURE__ */ Ac({
  __proto__: null,
  default: fp
}, [nv]);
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
var Rm;
function rp() {
  if (Rm) return me;
  Rm = 1;
  var _ = Go();
  function u(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var f = {
    d: {
      f: c,
      r: function() {
        throw Error(u(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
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
  return me.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, me.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, me.createPortal = function(v, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(u(299));
    return d(v, p, null, b);
  }, me.flushSync = function(v) {
    var p = y.T, b = f.p;
    try {
      if (y.T = null, f.p = 2, v) return v();
    } finally {
      y.T = p, f.p = b, f.d.f();
    }
  }, me.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, f.d.C(v, p));
  }, me.prefetchDNS = function(v) {
    typeof v == "string" && f.d.D(v);
  }, me.preinit = function(v, p) {
    if (typeof v == "string" && p && typeof p.as == "string") {
      var b = p.as, C = g(b, p.crossOrigin), U = typeof p.integrity == "string" ? p.integrity : void 0, T = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? f.d.S(
        v,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: C,
          integrity: U,
          fetchPriority: T
        }
      ) : b === "script" && f.d.X(v, {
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
          f.d.M(v, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && f.d.M(v);
  }, me.preload = function(v, p) {
    if (typeof v == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, C = g(b, p.crossOrigin);
      f.d.L(v, b, {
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
        f.d.m(v, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else f.d.m(v);
  }, me.requestFormReset = function(v) {
    f.d.r(v);
  }, me.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, me.useFormState = function(v, p, b) {
    return y.H.useFormState(v, p, b);
  }, me.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, me.version = "19.3.1", me;
}
var Um;
function av() {
  if (Um) return mo.exports;
  Um = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), mo.exports = rp(), mo.exports;
}
var uv = av();
const sp = /* @__PURE__ */ Mc(uv), op = /* @__PURE__ */ Ac({
  __proto__: null,
  default: sp
}, [uv]);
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
var Hm;
function hp() {
  return Hm || (Hm = 1, (function(_) {
    function u(Q, F) {
      var $ = Q.length;
      Q.push(F);
      t: for (; 0 < $; ) {
        var gt = $ - 1 >>> 1, dt = Q[gt];
        if (0 < r(dt, F))
          Q[gt] = F, Q[$] = dt, $ = gt;
        else break t;
      }
    }
    function c(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function f(Q) {
      if (Q.length === 0) return null;
      var F = Q[0], $ = Q.pop();
      if ($ !== F) {
        Q[0] = $;
        t: for (var gt = 0, dt = Q.length, ie = dt >>> 1; gt < ie; ) {
          var fe = 2 * (gt + 1) - 1, pl = Q[fe], O = fe + 1, X = Q[O];
          if (0 > r(pl, $))
            O < dt && 0 > r(X, pl) ? (Q[gt] = X, Q[O] = $, gt = O) : (Q[gt] = pl, Q[fe] = $, gt = fe);
          else if (O < dt && 0 > r(X, $))
            Q[gt] = X, Q[O] = $, gt = O;
          else break t;
        }
      }
      return F;
    }
    function r(Q, F) {
      var $ = Q.sortIndex - F.sortIndex;
      return $ !== 0 ? $ : Q.id - F.id;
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
    var y = [], g = [], v = 1, p = null, b = 3, C = !1, U = !1, T = !1, R = !1, G = typeof setTimeout == "function" ? setTimeout : null, w = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function j(Q) {
      for (var F = c(g); F !== null; ) {
        if (F.callback === null) f(g);
        else if (F.startTime <= Q)
          f(g), F.sortIndex = F.expirationTime, u(y, F);
        else break;
        F = c(g);
      }
    }
    function q(Q) {
      if (T = !1, j(Q), !U)
        if (c(y) !== null)
          U = !0, J || (J = !0, ht());
        else {
          var F = c(g);
          F !== null && rt(q, F.startTime - Q);
        }
    }
    var J = !1, Y = -1, L = 5, Z = -1;
    function tt() {
      return R ? !0 : !(_.unstable_now() - Z < L);
    }
    function yt() {
      if (R = !1, J) {
        var Q = _.unstable_now();
        Z = Q;
        var F = !0;
        try {
          t: {
            U = !1, T && (T = !1, w(Y), Y = -1), C = !0;
            var $ = b;
            try {
              e: {
                for (j(Q), p = c(y); p !== null && !(p.expirationTime > Q && tt()); ) {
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
                    p === c(y) && f(y), j(Q);
                  } else f(y);
                  p = c(y);
                }
                if (p !== null) F = !0;
                else {
                  var ie = c(g);
                  ie !== null && rt(
                    q,
                    ie.startTime - Q
                  ), F = !1;
                }
              }
              break t;
            } finally {
              p = null, b = $, C = !1;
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
        G(yt, 0);
      };
    function rt(Q, F) {
      Y = G(function() {
        Q(_.unstable_now());
      }, F);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, _.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < Q ? Math.floor(1e3 / Q) : 5;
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
      var $ = b;
      b = F;
      try {
        return Q();
      } finally {
        b = $;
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
      var $ = b;
      b = Q;
      try {
        return F();
      } finally {
        b = $;
      }
    }, _.unstable_scheduleCallback = function(Q, F, $) {
      var gt = _.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? gt + $ : gt) : $ = gt, Q) {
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
      return dt = $ + dt, Q = {
        id: v++,
        callback: F,
        priorityLevel: Q,
        startTime: $,
        expirationTime: dt,
        sortIndex: -1
      }, $ > gt ? (Q.sortIndex = $, u(g, Q), c(y) === null && Q === c(g) && (T ? (w(Y), Y = -1) : T = !0, rt(q, $ - gt))) : (Q.sortIndex = dt, u(y, Q), U || C || (U = !0, J || (J = !0, ht()))), Q;
    }, _.unstable_shouldYield = tt, _.unstable_wrapCallback = function(Q) {
      var F = b;
      return function() {
        var $ = b;
        b = F;
        try {
          return Q.apply(this, arguments);
        } finally {
          b = $;
        }
      };
    };
  })(go)), go;
}
var Bm;
function dp() {
  return Bm || (Bm = 1, yo.exports = hp()), yo.exports;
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
var Ym;
function _p() {
  if (Ym) return yi;
  Ym = 1;
  var _ = dp(), u = Go(), c = av();
  function f(t) {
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
      throw Error(f(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = s(t), e === null) throw Error(f(188));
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
        throw Error(f(188));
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
          if (!o) throw Error(f(189));
        }
      }
      if (l.alternate !== n) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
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
        throw Error(f(559));
    }
  }
  var G = null, w = null;
  function V(t, e, l) {
    return t === l ? !0 : t === e ? (G = t, !0) : !1;
  }
  function j(t, e, l) {
    return t === l ? (w = t, !1) : t === e ? (w !== null && (G = t), !0) : !1;
  }
  function q(t) {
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
  var Y = Object.assign, L = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), tt = Symbol.for("react.portal"), yt = Symbol.for("react.fragment"), ht = Symbol.for("react.strict_mode"), St = Symbol.for("react.profiler"), At = Symbol.for("react.consumer"), rt = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), gt = Symbol.for("react.memo"), dt = Symbol.for("react.lazy"), ie = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), pl = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), et = Symbol.iterator;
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
      case $:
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
  var Ot = Array.isArray, I = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, wl = {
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
  function wi(t, e) {
    switch (Bt(nn, e), Bt(bu, t), Bt(Tl, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? w_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = w_(e), t = q_(e, t);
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
    var l = q_(e, t.type);
    e !== l && (Bt(bu, t), Bt(Tl, l));
  }
  function qi(t) {
    bu.current === t && (ce(Tl), ce(bu)), Yi.current === t && (ce(Yi), cu._currentValue = wl);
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
  function a1(t, e) {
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
        e += a1(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Yc = Object.prototype.hasOwnProperty, wc = _.unstable_scheduleCallback, qc = _.unstable_cancelCallback, u1 = _.unstable_shouldYield, i1 = _.unstable_requestPaint, Ye = _.unstable_now, f1 = _.unstable_getCurrentPriorityLevel, ih = _.unstable_ImmediatePriority, fh = _.unstable_UserBlockingPriority, Gi = _.unstable_NormalPriority, c1 = _.unstable_LowPriority, ch = _.unstable_IdlePriority, r1 = _.log, s1 = _.unstable_setDisableYieldValue, Eu = null, we = null;
  function un(t) {
    if (typeof r1 == "function" && s1(t), we && typeof we.setStrictMode == "function")
      try {
        we.setStrictMode(Eu, t);
      } catch {
      }
  }
  var qe = Math.clz32 ? Math.clz32 : d1, o1 = Math.log, h1 = Math.LN2;
  function d1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (o1(t) / h1 | 0) | 0;
  }
  var Xi = 256, Li = 262144, Vi = 4194304;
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
        var n = 31 - qe(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function _1(t, e) {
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
  function Gc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function zu(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function m1(t, e, l, n, a, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, S = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var x = 31 - qe(l), B = 1 << x;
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
    var n = 31 - qe(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function hh(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - qe(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function dh(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Xc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Xc(t) {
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
  function Lc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _h() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Tm(t.type));
  }
  function mh(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var ql = Math.random().toString(36).slice(2), re = "__reactFiber$" + ql, Oe = "__reactProps$" + ql, ba = "__reactContainer$" + ql, vh = "__reactEvents$" + ql, v1 = "__reactListeners$" + ql, y1 = "__reactHandles$" + ql, yh = "__reactResources$" + ql, Au = "__reactMarker$" + ql, Qi = "__reactLoad$" + ql;
  function Zi(t) {
    delete t[re], delete t[Oe], delete t[v1], delete t[y1];
  }
  function jn(t) {
    var e;
    if (e = t[re]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[ba] || l[re]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = em(t); t !== null; ) {
            if (l = t[re]) return l;
            t = em(t);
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
    throw Error(f(33));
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
  var g1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Th = {}, bh = {};
  function p1(t) {
    return Yc.call(bh, t) ? !0 : Yc.call(Th, t) ? !1 : g1.test(t) ? bh[t] = !0 : (Th[t] = !0, !1);
  }
  var Et = !1;
  function Eh() {
    var t = Et;
    return Et = !1, t;
  }
  function Ki(t, e, l) {
    if (p1(e))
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
  function Gl(t, e, l, n) {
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
  function Ge(t) {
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
  function S1(t, e, l) {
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
      t._valueTracker = S1(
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
  var T1 = /[\n"\\]/g;
  function tl(t) {
    return t.replace(
      T1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function jc(t, e, l, n, a, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ge(e)) : t.value !== "" + Ge(e) && (t.value = "" + Ge(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Qc(t, Ge(t.value)) : Qc(t, Ge(e)) : l != null ? Qc(t, Ge(l)) : n != null && t.removeAttribute("value"), a == null && i != null && (t.defaultChecked = !!i), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Ge(m) : t.removeAttribute("name");
  }
  function Ah(t, e, l, n, a, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Vc(t);
        return;
      }
      l = l != null ? "" + Ge(l) : "", e = e != null ? "" + Ge(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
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
      for (l = "" + Ge(l), e = null, a = 0; a < t.length; a++) {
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
    if (e != null && (e = "" + Ge(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ge(l) : "";
  }
  function Ch(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (Ot(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Ge(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Vc(t);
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
  var b1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Dh(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || b1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Nh(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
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
  var E1 = /* @__PURE__ */ new Map([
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
  ]), O1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fi(t) {
    return O1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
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
                if (!a) throw Error(f(90));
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
        f(231, e, typeof l)
      );
    return l;
  }
  var Xl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), kc = !1;
  if (Xl)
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
  var fn = null, Wc = null, ki = null;
  function Uh() {
    if (ki) return ki;
    var t, e = Wc, l = e.length, n, a = "value" in fn ? fn.value : fn.textContent, i = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[i - n]; n++) ;
    return ki = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function Wi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function $i() {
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
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $i : Hh, this.isPropagationStopped = Hh, this;
    }
    return Y(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = $i);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = $i);
      },
      persist: function() {
      },
      isPersistent: $i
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
  }, Ii = Se(cn), Nu = Y({}, cn, { view: 0, detail: 0 }), z1 = Se(Nu), $c, Ic, xu, Pi = Y({}, Nu, {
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
      return "movementX" in t ? t.movementX : (t !== xu && (xu && t.type === "mousemove" ? ($c = t.screenX - xu.screenX, Ic = t.screenY - xu.screenY) : Ic = $c = 0, xu = t), $c);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ic;
    }
  }), Bh = Se(Pi), A1 = Y({}, Pi, { dataTransfer: 0 }), M1 = Se(A1), C1 = Y({}, Nu, { relatedTarget: 0 }), Pc = Se(C1), D1 = Y({}, cn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), N1 = Se(D1), x1 = Y({}, cn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), R1 = Se(x1), U1 = Y({}, cn, { data: 0 }), Yh = Se(U1), H1 = {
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
  }, B1 = {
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
  }, Y1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function w1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Y1[t]) ? !!e[t] : !1;
  }
  function tr() {
    return w1;
  }
  var q1 = Y({}, Nu, {
    key: function(t) {
      if (t.key) {
        var e = H1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? B1[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? Wi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Wi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), G1 = Se(q1), X1 = Y({}, Pi, {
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
  }), wh = Se(X1), L1 = Y({}, cn, { submitter: 0 }), V1 = Se(L1), j1 = Y({}, Nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tr
  }), Q1 = Se(j1), Z1 = Y({}, cn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K1 = Se(Z1), J1 = Y({}, Pi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), F1 = Se(J1), k1 = Y({}, cn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), W1 = Se(k1), $1 = [9, 13, 27, 32], er = Xl && "CompositionEvent" in window, Ru = null;
  Xl && "documentMode" in document && (Ru = document.documentMode);
  var I1 = Xl && "TextEvent" in window && !Ru, qh = Xl && (!er || Ru && 8 < Ru && 11 >= Ru), Gh = " ", Xh = !1;
  function Lh(t, e) {
    switch (t) {
      case "keyup":
        return $1.indexOf(e.keyCode) !== -1;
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
  function P1(t, e) {
    switch (t) {
      case "compositionend":
        return Vh(e);
      case "keypress":
        return e.which !== 32 ? null : (Xh = !0, Gh);
      case "textInput":
        return t = e.data, t === Gh && Xh ? null : t;
      default:
        return null;
    }
  }
  function ty(t, e) {
    if (Na)
      return t === "compositionend" || !er && Lh(t, e) ? (t = Uh(), ki = Wc = fn = null, Na = !1, t) : null;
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
        return qh && e.locale !== "ko" ? null : e.data;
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
  if (Xl) {
    var lr;
    if (Xl) {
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
  var Xe = typeof Object.is == "function" ? Object.is : fy;
  function Bu(t, e) {
    if (Xe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!Yc.call(e, a) || !Xe(t[a], e[a]))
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
  function Wh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function $h(t, e) {
    var l = Wh(t);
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
      l = Wh(l);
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
  var cy = Xl && "documentMode" in document && 11 >= document.documentMode, xa = null, ir = null, Yu = null, fr = !1;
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
  Xl && (e0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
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
  function Ll(t, e) {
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
    return t.tag === 3 ? (i = t.stateNode, a && e !== null && (a = 31 - qe(l), t = i.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function af(t) {
    if (50 < ai)
      throw ai = 0, Ff = null, Error(f(185));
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
      o = Lg(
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
        case $:
          return t = ze(19, l, e, a), t.elementType = $, t.lanes = i, t;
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
            f(130, t === null ? "null" : typeof t, "")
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
  var Ba = [], Ya = 0, ff = null, wu = 0, nl = [], al = 0, rn = null, El = 1, Ol = "";
  function Ql(t, e) {
    Ba[Ya++] = wu, Ba[Ya++] = ff, ff = t, wu = e;
  }
  function h0(t, e, l) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = rn, rn = t;
    var n = El;
    t = Ol;
    var a = 32 - qe(n) - 1;
    n &= ~(1 << a), l += 1;
    var i = 32 - qe(e) + a;
    if (30 < i) {
      var o = a - a % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, a -= o, El = 1 << 32 - qe(e) + a | l << a | n, Ol = i + t;
    } else
      El = 1 << i | l << a | n, Ol = t;
  }
  function cf(t) {
    t.return !== null && (Ql(t, 1), h0(t, 1, 0));
  }
  function mr(t) {
    for (; t === ff; )
      ff = Ba[--Ya], Ba[Ya] = null, wu = Ba[--Ya], Ba[Ya] = null;
    for (; t === rn; )
      rn = nl[--al], nl[al] = null, Ol = nl[--al], nl[al] = null, El = nl[--al], nl[al] = null;
  }
  function d0(t, e) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = rn, El = e.id, Ol = e.overflow, rn = t;
  }
  var le = null, Yt = null, ct = !1, sn = null, ul = !1, vr = Error(f(519));
  function on(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qu(ll(e, t)), vr;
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
  function wa(t) {
    if (t !== le) return !1;
    if (!ct) return rf(t), ct = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ks(t.type, t.memoizedProps)), l = !l), l && Yt && on(t), rf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Yt = tm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Yt = tm(t);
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
  function qu(t) {
    sn === null ? sn = [t] : sn.push(t);
  }
  var gr = Sl(null), Wn = null, Zl = null;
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
        if (o = a.return, o === null) throw Error(f(341));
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
  function $n(t, e, l, n) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var m = a.type;
          Xe(a.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (a === Yi.current) {
        if (o = a.alternate, o === null) throw Error(f(387));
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
      if (!Xe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function In(t) {
    Wn = t, Zl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function se(t) {
    return m0(Wn, t);
  }
  function hf(t, e) {
    return Wn === null && In(t), m0(t, e);
  }
  function m0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Zl === null) {
      if (t === null) throw Error(f(308));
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
  function Gu(t) {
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
  var Xu = null;
  function yy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Lu = null, Tr = 0, Pn = 0, qa = null;
  function gy(t, e) {
    if (Lu === null) {
      var l = Lu = [];
      Tr = 0, Pn = ws(), qa = {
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
    if (--Tr === 0 && (Xu = null, Lu !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var t = Lu;
      Lu = null, Pn = 0, qa = null;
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
    if (s_ = Ye(), typeof e == "object" && e !== null && typeof e.then == "function" && gy(t, e), Xu !== null)
      for (var l = lu; l !== null; )
        v0(l, Xu), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = lu; n !== null; )
        v0(n, l), n = n.next;
      if (Pn !== 0) {
        n = Xu, n === null && (n = Xu = []);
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
  var Ga = Error(f(460)), Er = Error(f(474)), _f = Error(f(542)), mf = { then: function() {
  } };
  function S0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function T0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(bl, bl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, E0(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(bl, bl);
        else {
          if (t = Ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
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
        throw la = e, Ga;
    }
  }
  function ea(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (la = l, Ga) : l;
    }
  }
  var la = null;
  function b0() {
    if (la === null) throw Error(f(459));
    var t = la;
    return la = null, t;
  }
  function E0(t) {
    if (t === Ga || t === _f)
      throw Error(f(483));
  }
  var Xa = null, Vu = 0;
  function vf(t) {
    var e = Vu;
    return Vu += 1, Xa === null && (Xa = []), T0(Xa, t, e);
  }
  function dn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function yf(t, e) {
    throw e.$$typeof === L ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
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
    function W(A, E, D, H) {
      if (D == null) throw Error(f(151));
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
          if (k = lt(D), typeof k != "function") throw Error(f(150));
          return D = k.call(D), W(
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
        return Xa = null, k;
      } catch (P) {
        if (P === Ga || P === _f) throw P;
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
      var t = qa;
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
            var K = t, W = m;
            z = e;
            var ft = l;
            switch (W.tag) {
              case 1:
                if (K = W.payload, typeof K == "function") {
                  B = K.call(ft, B, z);
                  break t;
                }
                B = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = W.payload, z = typeof K == "function" ? K.call(ft, B, z) : K, z == null) break t;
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
      throw Error(f(191, t));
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
    t = $l, Bt(gf, t), Bt(yn, e), $l = t | e.baseLanes;
  }
  function Cr() {
    Bt(gf, $l), Bt(yn, yn.current);
  }
  function Dr() {
    $l = gf.current, ce(yn), ce(gf);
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
  function Le(t) {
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
  var Jl = 0, it = null, xt = null, Wt = null, Sf = !1, La = !1, aa = !1, Tf = 0, Ju = 0, Va = null, Sy = 0;
  function Qt() {
    throw Error(f(321));
  }
  function Rr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Xe(t[l], e[l])) return !1;
    return !0;
  }
  function Ur(t, e, l, n, a, i) {
    return Jl = i, it = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, I.H = t === null || t.memoizedState === null ? hd : dd, aa = !1, i = l(n, a), aa = !1, La && (i = x0(
      e,
      l,
      n,
      a
    )), N0(t), i;
  }
  function N0(t) {
    I.H = Cf;
    var e = xt !== null && xt.next !== null;
    if (Jl = 0, Wt = xt = it = null, Sf = !1, Ju = 0, Va = null, e) throw Error(f(300));
    t === null || $t || (t = t.dependencies, t !== null && of(t) && ($t = !0));
  }
  function x0(t, e, l, n) {
    it = t;
    var a = 0;
    do {
      if (La && (Va = null), Ju = 0, La = !1, 25 <= a) throw Error(f(301));
      if (a += 1, Wt = xt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      I.H = Cy, i = e(l, n);
    } while (La);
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
    Jl = 0, Wt = xt = it = null, La = !1, Ju = Tf = 0, Va = null;
  }
  function Te() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Wt === null ? it.memoizedState = Wt = t : Wt = Wt.next = t, Wt;
  }
  function Jt() {
    if (xt === null) {
      var t = it.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = xt.next;
    var e = Wt === null ? it.memoizedState : Wt.next;
    if (e !== null)
      Wt = e, xt = t;
    else {
      if (t === null)
        throw it.alternate === null ? Error(f(467)) : Error(f(310));
      xt = t, t = {
        memoizedState: xt.memoizedState,
        baseState: xt.baseState,
        baseQueue: xt.baseQueue,
        queue: xt.queue,
        next: null
      }, Wt === null ? it.memoizedState = Wt = t : Wt = Wt.next = t;
    }
    return Wt;
  }
  function bf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fu(t) {
    var e = Ju;
    return Ju += 1, Va === null && (Va = []), t = T0(Va, t, e), e = it, (Wt === null ? e.memoizedState : Wt.next) === null && (e = e.alternate, I.H = e === null || e.memoizedState === null ? hd : dd), t;
  }
  function Ef(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fu(t);
      if (t.$$typeof === X) return;
      if (t.$$typeof === rt) return se(t);
    }
    throw Error(f(438, String(t)));
  }
  function wr(t) {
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
    return qr(e, xt, t);
  }
  function qr(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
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
      if (S === null ? o = i : S.next = m, !Xe(i, t.memoizedState) && ($t = !0, x && (l = qa, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = S, n.lastRenderedState = i;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Gr(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, i = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = a = a.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== a);
      Xe(i, e.memoizedState) || ($t = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function R0(t, e, l) {
    var n = it, a = Jt(), i = ct;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Xe(
      (xt || a).memoizedState,
      l
    );
    if (o && (a.memoizedState = l, $t = !0), a = a.queue, Vr(B0.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || o || Wt !== null && (Wt.memoizedState.tag & 1) !== 0, ja(
      t ? 9 : 8,
      { destroy: void 0 },
      H0.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Ut === null) throw Error(f(349));
      i || (Jl & 127) !== 0 || U0(n, e, l);
    }
    return l;
  }
  function U0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = it.updateQueue, e === null ? (e = bf(), it.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function H0(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Y0(e) && w0(t);
  }
  function B0(t, e, l) {
    return l(function() {
      Y0(e) && w0(t);
    });
  }
  function Y0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Xe(t, l);
    } catch {
      return !0;
    }
  }
  function w0(t) {
    var e = Jn(t, 2);
    e !== null && De(e, t, 2);
  }
  function Xr(t) {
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
  function q0(t, e, l, n) {
    return t.baseState = l, qr(
      t,
      xt,
      typeof n == "function" ? n : Fl
    );
  }
  function by(t, e, l, n, a) {
    if (Mf(t)) throw Error(f(485));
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
      I.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, G0(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function G0(t, e) {
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var i = I.T, o = {};
      o.types = i !== null ? i.types : null, I.T = o;
      try {
        var m = l(a, n), S = I.S;
        S !== null && S(o, m), X0(t, e, m);
      } catch (M) {
        Lr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), I.T = i;
      }
    } else
      try {
        i = l(a, n), X0(t, e, i);
      } catch (M) {
        Lr(t, e, M);
      }
  }
  function X0(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        L0(t, e, n);
      },
      function(n) {
        return Lr(t, e, n);
      }
    ) : L0(t, e, l);
  }
  function L0(t, e, l) {
    e.status = "fulfilled", e.value = l, V0(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, G0(t, l)));
  }
  function Lr(t, e, l) {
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
    ), n.dispatch = l, n = Xr(!1), i = Jr.bind(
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
    if (e = qr(
      t,
      e,
      j0
    )[0], t = Of(Fl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Fu(e);
      } catch (o) {
        throw o === Ga ? _f : o;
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
  function W0(t) {
    var e = Jt().memoizedState;
    return Oy({ ref: e, nextImpl: t }), function() {
      if ((zt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function $0(t, e) {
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
    return Xe(l, e) ? l : yn.current !== null ? (t = Qr(t, l, n), Xe(t, e) || ($t = !0), t) : (Jl & 106) === 0 || (Jl & 1073741824) !== 0 && (_t & 261930) === 0 ? ($t = !0, t.memoizedState = l) : (t = h_(), it.lanes |= t, En |= t, e);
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
    if (t.tag !== 5) throw Error(f(476));
    var a = ud(t).queue;
    ad(
      t,
      a,
      e,
      wl,
      l === null ? zy : function() {
        return id(t), l(n);
      }
    );
  }
  function ud(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: wl,
      baseState: wl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: wl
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
          if (a.hasEagerState = !0, a.eagerState = m, Xe(m, o))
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
      revertLane: ws(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t)) {
      if (e) throw Error(f(479));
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
    La = Sf = !0;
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
      t = Xr(t);
      var e = t.queue, l = rd.bind(null, it, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: jr,
    useDeferredValue: function(t, e) {
      var l = Te();
      return Qr(l, t, e);
    },
    useTransition: function() {
      var t = Xr(!1);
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
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Ut === null)
          throw Error(f(349));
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
        l = (n & ~(1 << 32 - qe(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Tf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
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
    useMemoCache: wr,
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
          throw Error(f(440));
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
    useInsertionEffect: $0,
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
      return q0(l, xt, t, e);
    },
    useMemoCache: wr,
    useCacheRefresh: cd,
    useEffectEvent: W0
  }, Cy = {
    readContext: se,
    use: Ef,
    useCallback: ed,
    useContext: se,
    useEffect: Vr,
    useImperativeHandle: td,
    useInsertionEffect: $0,
    useLayoutEffect: I0,
    useMemo: ld,
    useReducer: Gr,
    useRef: F0,
    useState: function() {
      return Gr(Fl);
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
      var t = Gr(Fl)[0], e = Jt().memoizedState;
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
      return xt !== null ? q0(l, xt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: wr,
    useCacheRefresh: cd,
    useEffectEvent: W0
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
  function Wr(t, e, l) {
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
      if (e = l.alternate, e !== null && $n(
        e,
        l,
        a,
        !0
      ), l = oe.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ye === null ? Wf() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Hs(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Hs(t, n, a)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Hs(t, n, a), Wf(), !1;
    }
    if (ct)
      return e = oe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== vr && (t = Error(f(422), { cause: n }), qu(ll(t, l)))) : (n !== vr && (e = Error(f(423), {
        cause: n
      }), qu(
        ll(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = ll(n, l), a = Wr(
        t.stateNode,
        n,
        a
      ), Ar(t, a), Zt !== 4 && (Zt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = ll(i, l), ni === null ? ni = [i] : ni.push(i), Zt !== 4 && (Zt = 2), e === null) return !0;
    n = ll(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = Wr(l.stateNode, n, t), Ar(l, t), !1;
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
  var $r = Error(f(461)), $t = !1;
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
    ), m = Hr(), t !== null && !$t ? (Br(t, e, a), kl(t, e, a)) : (ct && m && cf(e), e.flags |= 1, te(t, e, n, a), e.child);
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
        if ($t = !1, e.pendingProps = n = i, us(t, a))
          (t.flags & 131072) !== 0 && ($t = !0);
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
  function Wu(t, e) {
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
    }, t !== null && df(e, null), Cr(), D0(e), t !== null && $n(t, e, n, !0), e.childLanes = a, null;
  }
  function Nf(t, e) {
    return e = xf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Md(t, e, l) {
    return na(e, t.child, null, l), t = Nf(e, e.pendingProps), t.flags |= 2, Le(e), e.memoizedState = null, t;
  }
  function Ny(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ct) {
        if (n.mode === "hidden")
          return t = Nf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Wu(null, t);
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
        else throw Error(f(558));
      else if ($t || $n(t, e, l, !1), a = (l & t.childLanes) !== 0, $t || a) {
        if (yn.current === null) {
          if (n = Ut, n !== null && (o = dh(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, Jn(t, o), De(n, t, o), $r;
          Wf();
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
        throw Error(f(284));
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
    ), n = Hr(), t !== null && !$t ? (Br(t, e, a), kl(t, e, a)) : (ct && n && cf(e), e.flags |= 1, te(t, e, l, a), e.child);
  }
  function Cd(t, e, l, n, a, i) {
    return In(e), e.updateQueue = null, l = x0(
      e,
      n,
      l,
      a
    ), N0(t), n = Hr(), t !== null && !$t ? (Br(t, e, i), kl(t, e, i)) : (ct && n && cf(e), e.flags |= 1, te(t, e, l, i), e.child);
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
      ), e.memoizedState = Pr, Wu(null, n)) : (gn(e), ls(e, i));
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
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, Wu(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = ts(l) : (i = a.cachePool, i !== null ? (m = kt._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = p0(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: i
    }), n.memoizedState = a, n.childLanes = es(
      t,
      o,
      l
    ), e.memoizedState = Pr, Wu(t.child, n)) : (gn(e), l = t.child, t = l.sibling, l = jl(l, {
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
      ), e.memoizedState = Pr, Wu(null, a));
    if (gn(e), to(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var S = n.dgst;
      return n = S, n !== "" && (a = Error(f(419)), a.stack = "", a.digest = n, qu({ value: a, source: null, stack: null })), Rf(
        t,
        e,
        m
      );
    }
    if ($t || $n(t, e, m, !1), n = (m & t.childLanes) !== 0, $t || n) {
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
        throw o.retryLane = a, Jn(t, a), De(n, t, a), $r;
      return Ps(i) || Wf(), Rf(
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
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Ku(e, o), a === "backwards" && t !== null ? (ns(t), te(t, e, n, l), ns(t)) : te(t, e, n, l), n = ct ? wu : 0, !m && t !== null && (t.flags & 128) !== 0)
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
        if ($n(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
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
        wi(e, e.stateNode.containerInfo), hn(e, kt, t.memoizedState.cache), kn();
        break;
      case 27:
      case 5:
        Rc(e);
        break;
      case 4:
        wi(e, e.stateNode.containerInfo);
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
          n = $n(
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
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || ($n(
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
        $t = !0;
      else {
        if (!us(t, l) && (e.flags & 128) === 0)
          return $t = !1, Ry(
            t,
            e,
            l
          );
        $t = (t.flags & 131072) !== 0;
      }
    else
      $t = !1, ct && (e.flags & 1048576) !== 0 && h0(e, wu, e.index);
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
            throw e = bt(t) || t, Error(f(306, e, ""));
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
          if (wi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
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
                Error(f(424)),
                e
              ), qu(a), e = Nd(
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
        return Qa(t, e), t === null ? (l = im(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ct || (e.stateNode = G_(
          e.type,
          e.pendingProps,
          nn.current,
          e
        )) : e.memoizedState = im(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Rc(e), t === null && ct && (n = e.stateNode = lm(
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
        return wi(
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
    throw Error(f(156, e.tag));
  }
  function Wl(t) {
    t.flags |= 4;
  }
  function is(t, e, l, n, a) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? sm(e, n) : sm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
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
    else if (t.flags |= 16777216, !om(e))
      if (v_()) t.flags |= 8192;
      else
        throw la = mf, Er;
  }
  function Hf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? sh() : 536870912, t.lanes |= e, ka |= e);
  }
  function $u(t, e) {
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
  function wt(t) {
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
        return wt(e), null;
      case 1:
        return wt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Kl(kt), Ta(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (wa(e) ? Wl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, yr())), wt(e), null;
      case 26:
        var a = e.type, i = e.memoizedState;
        return t === null ? (Wl(e), i !== null ? (wt(e), Yd(e, i)) : (wt(e), is(
          e,
          a,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Wl(e), wt(e), Yd(e, i)) : (wt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Wl(e), wt(e), is(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (qi(e), l = nn.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Tl.current, wa(e) ? _0(e) : (t = lm(a, n, l), e.stateNode = t, Wl(e));
        }
        return wt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (qi(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Tl.current, wa(e))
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
            n && Wl(e);
          }
        }
        return wt(e), e.subtreeFlags &= -33554433, is(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = nn.current, wa(e)) {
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
        return wt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = wa(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[re] = e;
            } else
              kn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), t = !1;
          } else
            l = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return wt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = wa(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(f(317));
              a[re] = e;
            } else
              kn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), a = !1;
          } else
            a = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
        }
        return Le(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Hf(e, e.updateQueue), wt(e), null);
      case 4:
        return Ta(), t === null && Ls(e.stateNode.containerInfo), e.flags |= 67108864, wt(e), null;
      case 10:
        return Kl(e.type), wt(e), null;
      case 19:
        if (xr(e), n = e.memoizedState, n === null) return wt(e), null;
        if (a = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (a) $u(n, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = pf(t), i !== null) {
                  for (e.flags |= 128, $u(n, !1), t = i.updateQueue, e.updateQueue = t, Hf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    r0(l, t), l = l.sibling;
                  return Ku(
                    e,
                    he.current & 1 | 2
                  ), ct && Ql(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ye() > Kf && (e.flags |= 128, a = !0, $u(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = pf(i), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Hf(e, t), $u(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !ct)
                return wt(e), null;
            } else
              2 * Ye() - n.renderingStartTime > Kf && l !== 536870912 && (e.flags |= 128, a = !0, $u(n, !1), e.lanes = 4194304);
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
        return wt(e), null;
      case 22:
      case 23:
        return Le(e), Dr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : wt(e), l = e.updateQueue, l !== null && Hf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && ce(ta), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Kl(kt), wt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, wt(e), null;
    }
    throw Error(f(156, e.tag));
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
        return qi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Le(e), e.alternate === null)
            throw Error(f(340));
          kn();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Le(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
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
        return Le(e), Dr(), t !== null && ce(ta), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Kl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wd(t, e) {
    switch (mr(e), e.tag) {
      case 3:
        Kl(kt), Ta();
        break;
      case 26:
      case 27:
      case 5:
        qi(e);
        break;
      case 4:
        Ta();
        break;
      case 31:
        e.memoizedState !== null && Le(e);
        break;
      case 13:
        Le(e);
        break;
      case 19:
        xr(e);
        break;
      case 10:
        Kl(e.type);
        break;
      case 22:
      case 23:
        Le(e), Dr(), t !== null && ce(ta);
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
  function qd(t) {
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
  function Gd(t, e, l) {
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
            var a = t.stateNode, i = Ll(t.memoizedProps, a);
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
  function Xd(t) {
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
  function Ld(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Mn(t.type) || t.tag === 4;
  }
  function os(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ld(t.return)) return null;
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
  var wf = !1, Ve = null;
  function jd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (wf = !0);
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
        wf = !0, Q_(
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
  function qf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (qf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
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
      var l = t.stateNode, n = t.memoizedProps, a = Ll(n, l), i = Vl(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Za(t, a, i, null, !1) ? (qf(t), l.paired || e || Pa(t, n.onEnter)) : Ml(t.child, !1) : qf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ds(t, e), t = t.sibling;
    else qf(t);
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
      var e = t.memoizedProps, l = Ll(e, t.stateNode), n = Ve !== null ? Ve.get(l) : void 0, a = Vl(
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
        var e = t.memoizedProps, l = Ll(e, t.stateNode);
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
  function Gf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ml(t.child, !1), vs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gf(t), t = t.sibling;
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
        var l = t.memoizedProps, n = t.stateNode, a = Ll(l, n), i = Vl(l.default, l.update), o;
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
  var ne = !1, Mt = !1, Cl = !1, gs = !1, kd = typeof WeakSet == "function" ? WeakSet : Set, ae = null, Dl = !1, ti = !1, Xf = !1, ps = !1;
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
        l && jd(t), Lf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ms(n), Lf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && jd(t), Lf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ae = n) : (l && Kd(t), Lf(l));
      }
    }
    Ve = null;
  }
  function Lf(t) {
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
          l && n !== null && (l = Ll(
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
          if ((a & 1024) !== 0) throw Error(f(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ae = n;
        break;
      }
      ae = e.return;
    }
  }
  function Wd(t, e, l) {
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
        n & 64 && qd(l), n & 512 && zl(l, l.return);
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
      $d(t, e), t = t.sibling;
  }
  function $d(t, e) {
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
              $d(l, n);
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
  var qt = null, Me = !1;
  function dl(t, e, l) {
    for (l = l.child; l !== null; )
      Pd(t, e, l), l = l.sibling;
  }
  function Pd(t, e, l) {
    if (we && typeof we.onCommitFiberUnmount == "function")
      try {
        we.onCommitFiberUnmount(Eu, l);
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
        var n = qt, a = Me;
        Mn(l.type) && (qt = l.stateNode, Me = !1), dl(
          t,
          e,
          l
        ), nm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qt = n, Me = a;
        break;
      case 5:
        Mt || de(l, e), Pu(l);
      case 6:
        if (l.tag === 6 && Pu(l), n = qt, a = Me, qt = null, dl(
          t,
          e,
          l
        ), qt = n, Me = a, qt !== null)
          if (Me)
            try {
              (qt.nodeType === 9 ? qt.body : qt.nodeName === "HTML" ? qt.ownerDocument.body : qt).removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
          else
            try {
              qt.removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        qt !== null && (Me ? (t = qt, V_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), su(t)) : V_(qt, l.stateNode));
        break;
      case 4:
        n = qt, a = Me, qt = l.stateNode.containerInfo, Me = !0, dl(
          t,
          e,
          l
        ), qt = n, Me = a;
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
        Mt || (de(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Gd(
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
        throw Error(f(435, t.tag));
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
                qt = S.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              qt = S.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              qt = S.stateNode.containerInfo, Me = !0;
              break t;
          }
          S = S.return;
        }
        if (qt === null) throw Error(f(160));
        Pd(o, m, i), qt = null, Me = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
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
                  t.stateNode = G_(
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
                        if (i = rm(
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
                        if (i = rm(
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
                        throw Error(f(468, e));
                    }
                    n[re] = t, ee(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ne || uo(i, t.type, t.stateNode);
            else
              t.stateNode = cm(
                i,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : a.count--, l === null ? ne || uo(i, t.type, t.stateNode) : cm(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && ss(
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
            throw Error(f(162));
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
        ), be(e, t, l), Ee(t), _l = i, Et && ti && (Xf = !0), Et = n, Cl = a;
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
          if (Ld(n)) {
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
        if (l == null) throw Error(f(160));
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
            throw Error(f(161));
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
          if (ps = Dl = !1, Qd(), Ka(e, t), !Dl && !Xf) {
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
          n = Dl, Dl = !1, Ka(e, t), Dl && (Xf = !0), Dl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? ds(t, !1) : Ka(e, t));
          break;
        case 30:
          n = Dl, a = Qd(), Dl = !1, Ka(e, t), Dl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Ll(i, o), o = Ll(l.memoizedProps, o);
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
        Wd(t, e.alternate, e), e = e.sibling;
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
          typeof a.componentWillUnmount == "function" && Gd(
            l,
            l.return,
            a
          ), Tn(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && nm(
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
          m && o & 64 && qd(i), zl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Vd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Xd(i), ml(
            a,
            i,
            l
          ), m && n === null && o & 4 && rs(i), zl(i, i.return);
          break;
        case 6:
          Xd(i);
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
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Gu(l));
  }
  function Es(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Gu(t));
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
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Gf(e);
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
        ), a && ps && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Gu(i)));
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
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (a && m !== null && m.memoizedState === null && Gf(m), o._visibility & 2 ? il(
          t,
          e,
          l,
          n
        ) : ei(
          t,
          e
        )) : (a && m !== null && m.memoizedState !== null && Gf(e), o._visibility & 2 ? il(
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
        ) : (t = t.stateNode, (e & 335544128) === e && dm(l, t)));
        break;
      case 5:
        fa(
          t,
          e,
          l
        ), t.flags & ia && (t = t.stateNode, (e & 335544128) === e && dm(l, t));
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
          Gu(l.memoizedState.cache);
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
  var wy = {
    getCacheForType: function(t) {
      var e = se(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return se(kt).controller.signal;
    }
  }, qy = typeof WeakMap == "function" ? WeakMap : Map, zt = 0, Ut = null, st = null, _t = 0, Ct = 0, je = null, bn = !1, Fa = !1, Os = !1, $l = 0, Zt = 0, En = 0, ca = 0, Qf = 0, Qe = 0, ka = 0, ni = null, Ce = null, zs = !1, Zf = 0, s_ = 0, Kf = 1 / 0, Jf = null, On = null, Xt = 0, vl = null, ra = null, xl = 0, As = 0, Ms = null, o_ = null, Wa = null, $a = null, Ia = null, ai = 0, Ff = null;
  function Ze() {
    return (zt & 2) !== 0 && _t !== 0 ? _t & -_t : I.T !== null ? ws() : _h();
  }
  function h_() {
    if (Qe === 0)
      if ((_t & 536870912) === 0 || ct) {
        var t = Li;
        Li <<= 1, (Li & 3932160) === 0 && (Li = 262144), Qe = t;
      } else Qe = 536870912;
    return t = oe.current, t !== null && (t.flags |= 32), Qe;
  }
  function Pa(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = K_(
        Ll(t.memoizedProps, l)
      )), $a === null && ($a = []), $a.push(e.bind(null, n));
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
    if ((zt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ou(t, e), a = n ? Ly(t, e) : Ds(t, e, !0), i = n;
    do {
      if (a === 0) {
        Fa && !n && zn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Gy(l)) {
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
              throw Error(f(345));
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
              throw Error(f(329));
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
    var K = e.subtreeFlags, W = (i & 335544064) === i;
    if (B = null, (W || K & 8192 || (K & 16785408) === 16785408) && (B = {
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
    ), W && (K = B, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (K.count++, K.waitingForViewTransition = !0, K = hi.bind(K), W.finished.then(K, K))), K = (i & 62914560) === i ? Zf - Ye() : (i & 4194048) === i ? s_ - Ye() : 0, K = jg(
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
  function Gy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], i = a.getSnapshot;
          a = a.value;
          try {
            if (!Xe(i(), a)) return !1;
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
      var i = 31 - qe(a), o = 1 << i;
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
        t = st, Zl = Wn = null, Yr(t), Xa = null, Vu = 0, t = st;
      for (; t !== null; )
        wd(t.alternate, t), t = t.return;
      st = null;
    }
  }
  function tu(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, rg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), xl = 0, Cs(), Ut = t, st = l = jl(t.current, null), _t = e, Ct = 0, je = null, bn = !1, Fa = Ou(t, e), Os = !1, ka = Qe = Qf = ca = En = Zt = 0, Ce = ni = null, zs = !1, $l = rh(t, e), lf(), l;
  }
  function m_(t, e) {
    it = null, I.H = Cf, e === Ga || e === _f ? (e = b0(), Ct = 3) : e === Er ? (e = b0(), Ct = 4) : Ct = e === $r ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, st === null && (Zt = 1, Df(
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
    return I.A = wy, t;
  }
  function Wf() {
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
        Xy(), o = Zt;
        break;
      } catch (x) {
        m_(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Zl = Wn = null, zt = n, I.H = a, I.A = i, st === null && (Ut = null, _t = 0, lf()), o;
  }
  function Xy() {
    for (; st !== null; ) p_(st);
  }
  function Ly(t, e) {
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
                  if (o ? om(o) : m.stateNode.complete) {
                    Ct = 0, je = null;
                    var S = m.sibling;
                    if (S !== null) st = S;
                    else {
                      var M = m.return;
                      M !== null ? (st = M, $f(M)) : st = null;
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
              throw Error(f(462));
          }
        }
        Vy();
        break;
      } catch (x) {
        m_(t, x);
      }
    while (!0);
    return Zl = Wn = null, I.H = n, I.A = a, zt = l, st !== null ? 0 : (Ut = null, _t = 0, lf(), Zt);
  }
  function Vy() {
    for (; st !== null && !u1(); )
      p_(st);
  }
  function p_(t) {
    var e = Bd(t.alternate, t, $l);
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : st = e;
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
        wd(l, e), e = st = r0(e, $l), e = Bd(l, e, $l);
    }
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : st = e;
  }
  function eu(t, e, l, n) {
    Zl = Wn = null, Yr(e), Xa = null, Vu = 0;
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
    e.flags & 32768 ? (ct || n === 1 ? t = !0 : Fa || (_t & 536870912) !== 0 ? t = !1 : (bn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = oe.current, n !== null && n.tag === 13 && (n.flags |= 16384))), T_(e, t)) : $f(e);
  }
  function $f(t) {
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
        $l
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
    while (Xt !== 0);
    if ((zt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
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
    if (As = m, m |= sr, m1(
      t,
      l,
      m,
      n,
      a,
      i
    ), $a = null, (l & 335544064) === l ? (Ia = yy(t), n = 10262) : (Ia = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ky(Gi, function() {
      return Us(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), wf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = I.T, I.T = null, a = at.p, at.p = 2, i = zt, zt |= 4;
      try {
        By(t, e, l);
      } finally {
        zt = i, at.p = a, I.T = n;
      }
    }
    Xt = 1, wf ? Wa = mg(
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
    if (Xt !== 0) {
      var e = vl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Zy() {
    Xt === 3 && (Xt = 0, a_(ra, vl), Xt = 4);
  }
  function Ns() {
    if (Xt === 1) {
      Xt = 0;
      var t = vl, e = ra, l = xl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = I.T, I.T = null;
        var a = at.p;
        at.p = 2;
        var i = zt;
        zt |= 4;
        try {
          ti = Xf = !1, l_(e, t, l), l = Zs;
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
                  var N = z.getSelection(), K = m.textContent.length, W = Math.min(S.start, K), ft = S.end === void 0 ? W : Math.min(S.end, K);
                  !N.extend && W > ft && (o = ft, ft = W, W = o);
                  var A = $h(
                    m,
                    W
                  ), E = $h(
                    m,
                    ft
                  );
                  if (A && E && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== E.node || N.focusOffset !== E.offset)) {
                    var D = B.createRange();
                    D.setStart(A.node, A.offset), N.removeAllRanges(), W > ft ? (N.addRange(D), N.extend(E.node, E.offset)) : (D.setEnd(E.node, E.offset), N.addRange(D));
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
      t.current = e, Xt = 2;
    }
  }
  function xs() {
    if (Xt === 2) {
      Xt = 0;
      var t = vl, e = ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = I.T, I.T = null;
        var n = at.p;
        at.p = 2;
        var a = zt;
        zt |= 4;
        try {
          Wd(t, e.alternate, e);
        } finally {
          zt = a, at.p = n, I.T = l;
        }
      }
      Xt = 3;
    }
  }
  function Rs() {
    if (Xt === 4 || Xt === 3) {
      Xt = 0;
      var t = Wa;
      Wa = null, i1();
      var e = vl, l = ra, n = xl, a = o_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Xt = 5 : (Xt = 0, ra = vl = null, E_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (On = null), Lc(n), l = l.stateNode, we && typeof we.onCommitFiberRoot == "function")
        try {
          we.onCommitFiberRoot(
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
      if (a = $a, o = Ia, Ia = null, a !== null && ($a = null, o === null && (o = []), t !== null))
        for (S = 0; S < a.length; S++)
          l = (0, a[S])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (xl & 3) !== 0 && If(), Rl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ff ? ai++ : (ai = 0, Ff = e) : (ai = 0, Ff = null), ui(0);
    }
  }
  function E_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Gu(e)));
  }
  function If() {
    return Wa !== null && (Wa.skipTransition(), Wa = null), Ns(), xs(), Rs(), Us();
  }
  function Us() {
    if (Xt !== 5) return !1;
    var t = vl, e = As;
    As = 0;
    var l = Lc(xl), n = I.T, a = at.p;
    try {
      at.p = 32 > l ? 32 : l, I.T = null, l = Ms, Ms = null;
      var i = vl, o = xl;
      if (Xt = 0, ra = vl = null, xl = 0, (zt & 6) !== 0) throw Error(f(331));
      var m = zt;
      if (zt |= 4, c_(i.current), u_(
        i,
        i.current,
        o,
        l
      ), zt = m, ui(0, !1), we && typeof we.onPostCommitFiberRoot == "function")
        try {
          we.onPostCommitFiberRoot(Eu, i);
        } catch {
        }
      return !0;
    } finally {
      at.p = a, I.T = n, E_(t, e);
    }
  }
  function O_(t, e, l) {
    e = ll(l, e), e = Wr(t.stateNode, e, 2), t = vn(t, e, 2), t !== null && (zu(t, 2), Rl(t));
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
      n = t.pingCache = new qy();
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
        throw Error(f(314));
    }
    n !== null && n.delete(e), z_(t, l);
  }
  function ky(t, e) {
    return wc(t, e);
  }
  var lu = null, nu = null, Bs = !1, Pf = !1, Ys = !1, An = 0;
  function Rl(t) {
    t !== nu && t.next === null && (nu === null ? lu = nu = t : nu = nu.next = t), Pf = !0, Bs || (Bs = !0, $y());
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
              i = (1 << 31 - qe(42 | t) + 1) - 1, i &= a & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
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
  function Wy() {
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
    Xt !== 0 && Xt !== 5 || ui(t), An !== 0 && (An = 0);
  }
  function M_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - qe(i), m = 1 << o, S = a[o];
      S === -1 ? ((m & l) === 0 || (m & n) !== 0) && (a[o] = _1(m, e)) : S <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Ut, l = _t, l = ji(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && qc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Ou(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && qc(n), Lc(l)) {
        case 2:
        case 8:
          l = fh;
          break;
        case 32:
          l = Gi;
          break;
        case 268435456:
          l = ch;
          break;
        default:
          l = Gi;
      }
      return n = C_.bind(null, t), l = wc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && qc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function C_(t, e) {
    if (Xt !== 0 && Xt !== 5)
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
  function $y() {
    sg(function() {
      (zt & 6) !== 0 ? wc(
        ih,
        Wy
      ) : A_();
    });
  }
  function ws() {
    if (An === 0) {
      var t = Pn;
      t === 0 && (t = Xi, Xi <<= 1, (Xi & 261888) === 0 && (Xi = 256)), An = t;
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
  for (var qs = 0; qs < rr.length; qs++) {
    var Gs = rr[qs], Py = Gs.toLowerCase(), tg = Gs[0].toUpperCase() + Gs.slice(1);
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
  function Xs(t, e, l) {
    var n = 0;
    e && (n |= 4), R_(
      l,
      t,
      n,
      e
    );
  }
  var tc = "_reactListening" + Math.random().toString(36).slice(2);
  function Ls(t) {
    if (!t[tc]) {
      t[tc] = !0, ph.forEach(function(l) {
        l !== "selectionchange" && (eg.has(l) || Xs(l, !1, t), Xs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tc] || (e[tc] = !0, Xs("selectionchange", !1, e));
    }
  }
  function R_(t, e, l, n) {
    switch (Tm(e)) {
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
              if (Wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = G1;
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
              N = M1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Q1;
              break;
            case l0:
            case n0:
            case a0:
              N = N1;
              break;
            case u0:
              N = K1;
              break;
            case "scroll":
            case "scrollend":
              N = z1;
              break;
            case "wheel":
              N = F1;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = R1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = wh;
              break;
            case "submit":
              N = V1;
              break;
            case "toggle":
            case "beforetoggle":
              N = W1;
          }
          var W = (e & 4) !== 0, ft = !W && (t === "scroll" || t === "scrollend"), A = W ? z !== null ? z + "Capture" : null : z;
          W = [];
          for (var E = M, D; E !== null; ) {
            var H = E;
            if (D = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || D === null || A === null || (H = Cu(E, A), H != null && W.push(
              fi(E, H, D)
            )), ft) break;
            E = E.return;
          }
          0 < W.length && (z = new N(
            z,
            K,
            null,
            l,
            x
          ), B.push({ event: z, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== Kc && (K = l.relatedTarget || l.fromElement) && (jn(K) || K[ba]))
            break t;
          (z || N) && (K = x.window === x ? x : (N = x.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? jn(N) : null, N !== null && (ft = s(N), W = N.tag, N !== ft || W !== 5 && W !== 27 && W !== 6) && (N = null)) : (z = null, N = M), z !== N && (W = Bh, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (W = wh, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ft = z == null ? K : Mu(z), D = N == null ? K : Mu(N), K = new W(
            H,
            E + "leave",
            z,
            l,
            x
          ), K.target = ft, K.relatedTarget = D, H = null, jn(x) === M && (W = new W(
            A,
            E + "enter",
            N,
            l,
            x
          ), W.target = D, W.relatedTarget = ft, H = W), ft = H, W = z && N ? J(
            z,
            N,
            lg
          ) : null, z !== null && U_(
            B,
            K,
            z,
            W,
            !1
          ), N !== null && ft !== null && U_(
            B,
            ft,
            N,
            W,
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
          Na ? Lh(t, l) && (nt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (nt = "onCompositionStart");
        nt && (qh && l.locale !== "ko" && (Na || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && Na && (P = Uh()) : (fn = x, Wc = "value" in fn ? fn.value : fn.textContent, Na = !0)), mt = ec(M, nt), 0 < mt.length && (nt = new Yh(
          nt,
          t,
          null,
          l,
          x
        ), B.push({ event: nt, listeners: mt }), P ? nt.data = P : (P = Vh(l), P !== null && (nt.data = P)))), (P = I1 ? P1(t, l) : ty(t, l)) && (nt = ec(M, "onBeforeInput"), 0 < nt.length && (mt = new Yh(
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
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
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
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Gl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Gl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Gl(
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
          l = E1.get(l) || l, Ki(t, l, n);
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
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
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
                  throw Error(f(137, e));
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
                    throw Error(f(137, e));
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
                if (m != null) throw Error(f(91));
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
                throw Error(f(137, e));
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
                  throw Error(f(137, e));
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
                if (a != null) throw Error(f(91));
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
        for (var W in l)
          z = l[W], l.hasOwnProperty(W) && z != null && !n.hasOwnProperty(W) && Nt(t, e, W, null, n, z);
        for (M in n)
          if (z = n[M], N = l[M], n.hasOwnProperty(M) && z !== N && (z != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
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
  function w_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function q_(t, e) {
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
  function G_(t, e, l, n) {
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
  var Fs = typeof setTimeout == "function" ? setTimeout : void 0, rg = typeof clearTimeout == "function" ? clearTimeout : void 0, X_ = typeof Promise == "function" ? Promise : void 0, L_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Fs, sg = typeof queueMicrotask == "function" ? queueMicrotask : typeof X_ < "u" ? function(t) {
    return X_.resolve(null).then(t).catch(og);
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
          var W = [];
          if (K === "loaded" && (dg(M), M.fonts.status === "loading" && W.push(M.fonts.ready)), K = W.length, t !== null)
            for (var ft = t.suspenseyImages, A = 0, E = 0; E < ft.length; E++) {
              var D = ft[E];
              if (!D.complete) {
                var H = D.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += hm(D), A > ac) {
                    W.length = K;
                    break;
                  }
                  D = new Promise(
                    _g.bind(D)
                  ), W.push(D);
                }
              }
            }
          if (0 < W.length)
            return z = Promise.race([
              Promise.all(W),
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
            var K = z[N], W = K.effect, ft = W.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              B.push(K), K = W.getKeyframes();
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
              E && ft !== void 0 && A !== void 0 && (W.setKeyframes(K), E = getComputedStyle(
                W.target,
                W.pseudoElement
              ), E.width !== ft || E.height !== A) && (E = K[0], E.width = ft, E.height = A, E = K[K.length - 1], E.width = ft, E.height = A, W.setKeyframes(K));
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
      Ws,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !k_(e[l], t); l--) ;
  };
  function Ws(t, e) {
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
  var yl = [], $s = !1;
  function Tg(t, e, l) {
    yl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), $s || ($s = !0, Ng(function() {
      $s = !1;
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
      Ws,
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
      q
    ), e === null ? e = !1 : (p(
      e,
      !0,
      V,
      i,
      l
    ), i = G, G = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = J(
      n,
      i,
      q
    ), e === null ? e = !1 : (p(
      e,
      !0,
      j,
      i,
      n
    ), i = G, w = G = null, e = i !== null)), e) : !1;
  }
  function W_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ke.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Ws,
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
        t = R(n), W_(t, l);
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
      a.tag === 6 ? (a = R(a), W_(a, l)) : R(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Og(t, e) {
    return t = R(t), $_(t, e), !1;
  }
  function $_(t, e) {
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
    }), $_(t, e));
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
  function tm(t) {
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
  function em(t) {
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
    L_(function() {
      L_(function(e) {
        return t(e);
      });
    });
  }
  function lm(t, e, l) {
    switch (e = ci(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function nm(t, e, l) {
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
  var cl = /* @__PURE__ */ new Map(), am = /* @__PURE__ */ new Set();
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
    X: qg,
    S: wg,
    M: Gg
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
  function um(t, e, l) {
    var n = uu;
    if (n && typeof e == "string" && e) {
      var a = tl(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), am.has(a) || (am.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), _e(e, "link", t), ee(e), n.head.appendChild(e)));
    }
  }
  function Ug(t) {
    Il.D(t), um("dns-prefetch", t, null);
  }
  function Hg(t, e) {
    Il.C(t, e), um("preconnect", t, e);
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
  function wg(t, e, l) {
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
  function qg(t, e) {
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
  function Gg(t, e) {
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
  function im(t, e, l, n) {
    var a = (a = nn.current) ? ri(a) : null;
    if (!a) throw Error(f(446));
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
          }, cl.set(t, i)), Xg(
            a,
            t,
            i,
            o.state
          ))), e && n === null)
            throw Error(f(528, ""));
          return o;
        }
        if (e && n !== null)
          throw Error(f(529, ""));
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
        throw Error(f(444, t));
    }
  }
  function iu(t) {
    return 'href="' + tl(t) + '"';
  }
  function si(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function fm(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Xg(t, e, l, n) {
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
  function cm(t, e, l) {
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
          n = fm(l), (a = cl.get(a)) && no(n, a), i = (t.ownerDocument || t).createElement("link"), ee(i);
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
          throw Error(f(443, e.type));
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
  function rm(t, e, l) {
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
  function Lg(t, e, l) {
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
  function sm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function om(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function hm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function dm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += hm(e), t.suspenseyImages.push(e)), t = Qg.bind(t), e.decode().then(t, t));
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
        i = e.ownerDocument || e, n = fm(n), (a = cl.get(a)) && no(n, a), i = i.createElement("link"), ee(i);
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
  function _m(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ic(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function hi() {
    this.count--, _m(this);
  }
  function Qg() {
    this.imgCount--, _m(this);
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
    _currentValue: wl,
    _currentValue2: wl,
    _threadCount: 0
  };
  function Kg(t, e, l, n, a, i, o, m, S) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gc(0), this.hiddenUpdates = Gc(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mm(t, e, l, n, a, i, o, m, S, M, x, B) {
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
  function vm(t) {
    return t ? (t = Ha, t) : Ha;
  }
  function ym(t, e, l, n, a, i) {
    a = vm(a), n.context === null ? n.context = a : n.pendingContext = a, n = mn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = vn(t, n, e), l !== null && (De(l, t, e), ju(l, t, e));
  }
  function gm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function io(t, e) {
    gm(t, e), (t = t.alternate) && gm(t, e);
  }
  function pm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Jn(t, 67108864);
      e !== null && De(e, t, 67108864), io(t, 67108864);
    }
  }
  function Sm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ze();
      e = Xc(e);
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
        ), bm(t, n);
      else if (Wg(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (bm(t, n), e & 4 && -1 < kg.indexOf(t)) {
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
                      var S = 1 << 31 - qe(o);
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
  function Tm(t) {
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
        switch (f1()) {
          case ih:
            return 2;
          case fh:
            return 8;
          case Gi:
          case c1:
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
  function bm(t, e) {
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
    }, e !== null && (e = Ea(e), e !== null && pm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function Wg(t, e, l, n, a) {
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
  function Em(t) {
    var e = jn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, mh(t.priority, function() {
              Sm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, mh(t.priority, function() {
              Sm(l);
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
        return e = Ea(l), e !== null && pm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Om(t, e, l) {
    cc(t) && l.delete(e);
  }
  function $g() {
    so = !1, Cn !== null && cc(Cn) && (Cn = null), Dn !== null && cc(Dn) && (Dn = null), Nn !== null && cc(Nn) && (Nn = null), di.forEach(Om), _i.forEach(Om);
  }
  function rc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, so || (so = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      $g
    )));
  }
  var sc = null;
  function zm(t) {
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
      Em(l), l.blockedOn === null && xn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], i = l[n + 1], o = a[Oe] || null;
        if (typeof i == "function")
          o || zm(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (a = i, o = i[Oe] || null)
              m = o.formAction;
            else if (ro(a) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), zm(l);
        }
      }
  }
  function Am() {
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
    if (e === null) throw Error(f(409));
    var l = e.current, n = Ze();
    ym(l, n, t, e, null, null);
  }, oc.prototype.unmount = oo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      ym(t.current, 2, null, t, null, null), kf(), e[ba] = null;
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
      xn.splice(l, 0, t), l === 0 && Em(t);
    }
  };
  var Mm = u.version;
  if (Mm !== "19.3.1")
    throw Error(
      f(
        527,
        Mm,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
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
        ), we = hc;
      } catch {
      }
  }
  return yi.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", a = vd, i = yd, o = gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = mm(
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
      Am
    ), t[ba] = e.current, Ls(t), new oo(e);
  }, yi.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, a = "", i = vd, o = yd, m = gd, S = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (S = l.formState)), e = mm(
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
      Am
    ), e.context = vm(null), l = e.current, n = Ze(), n = Xc(n), a = mn(n), a.callback = null, vn(l, a, n), l = n, e.current.lanes = l, zu(e, l), Rl(e), t[ba] = e.current, Ls(t), new oc(e);
  }, yi.version = "19.3.1", yi;
}
var wm;
function mp() {
  if (wm) return vo.exports;
  wm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), vo.exports = _p(), vo.exports;
}
var iv = mp();
const vp = /* @__PURE__ */ Mc(iv), yp = /* @__PURE__ */ Ac({
  __proto__: null,
  default: vp
}, [iv]);
function Pl(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function fv(_, u) {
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
var $e = {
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
}, Xo, ve, Gt, sl = 1e8, Rt = 1 / sl, Mo = Math.PI * 2, gp = Mo / 4, pp = 0, cv = Math.sqrt, Sp = Math.cos, Tp = Math.sin, ue = function(u) {
  return typeof u == "string";
}, Kt = function(u) {
  return typeof u == "function";
}, en = function(u) {
  return typeof u == "number";
}, Lo = function(u) {
  return typeof u > "u";
}, Yl = function(u) {
  return typeof u == "object";
}, xe = function(u) {
  return u !== !1;
}, Vo = function() {
  return typeof window < "u";
}, dc = function(u) {
  return Kt(u) || ue(u);
}, rv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, pe = Array.isArray, bp = /random\([^)]+\)/g, Ep = /,\s*/g, qm = /(?:-?\.?\d|\.)+/gi, sv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, hu = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, po = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, ov = /[+-]=-?[.\d]+/, Op = /[^,'"\[\]\s]+/gi, zp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Vt, Ul, Co, jo, Ie = {}, yc = {}, hv, dv = function(u) {
  return (yc = yu(u, Ie)) && Be;
}, Qo = function(u, c) {
  return console.warn("Invalid property", u, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Mi = function(u, c) {
  return !c && console.warn(u);
}, _v = function(u, c) {
  return u && (Ie[u] = c) && yc && (yc[u] = c) || Ie;
}, Ci = function() {
  return 0;
}, Ap = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, _c = {
  suppressEvents: !0,
  kill: !1
}, Mp = {
  suppressEvents: !0
}, Zo = {}, Yn = [], Do = {}, mv, Je = {}, So = {}, Gm = 30, mc = [], Ko = "", Jo = function(u) {
  var c = u[0], f, r;
  if (Yl(c) || Kt(c) || (u = [u]), !(f = (c._gsap || {}).harness)) {
    for (r = mc.length; r-- && !mc[r].targetTest(c); )
      ;
    f = mc[r];
  }
  for (r = u.length; r--; )
    u[r] && (u[r]._gsap || (u[r]._gsap = new wv(u[r], f))) || u.splice(r, 1);
  return u;
}, ma = function(u) {
  return u._gsap || Jo(ol(u))[0]._gsap;
}, vv = function(u, c, f) {
  return (f = u[c]) && Kt(f) ? u[c]() : Lo(f) && u.getAttribute && u.getAttribute(c) || f;
}, Re = function(u, c) {
  return (u = u.split(",")).forEach(c) || u;
}, Ft = function(u) {
  return Math.round(u * 1e5) / 1e5 || 0;
}, Lt = function(u) {
  return Math.round(u * 1e7) / 1e7 || 0;
}, _u = function(u, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return u = parseFloat(u), f === "+" ? u + r : f === "-" ? u - r : f === "*" ? u * r : u / r;
}, Cp = function(u, c) {
  for (var f = c.length, r = 0; u.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, gc = function() {
  var u = Yn.length, c = Yn.slice(0), f, r;
  for (Do = {}, Yn.length = 0, f = 0; f < u; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Fo = function(u) {
  return !!(u._initted || u._startAt || u.add);
}, yv = function(u, c, f, r) {
  Yn.length && !ve && gc(), u.render(c, f, !!(ve && c < 0 && Fo(u))), Yn.length && !ve && gc();
}, gv = function(u) {
  var c = parseFloat(u);
  return (c || c === 0) && (u + "").match(Op).length < 2 ? c : ue(u) ? u.trim() : u;
}, pv = function(u) {
  return u;
}, Pe = function(u, c) {
  for (var f in c)
    f in u || (u[f] = c[f]);
  return u;
}, Dp = function(u) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && u || r === "ease" || (c[r] = f[r]);
  };
}, yu = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, Xm = function _(u, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (u[f] = Yl(c[f]) ? _(u[f] || (u[f] = {}), c[f]) : c[f]);
  return u;
}, pc = function(u, c) {
  var f = {}, r;
  for (r in u)
    r in c || (f[r] = u[r]);
  return f;
}, bi = function(u) {
  var c = u.parent || Vt, f = u.keyframes ? Dp(pe(u.keyframes)) : Pe;
  if (xe(u.inherit))
    for (; c; )
      f(u, c.vars.defaults), c = c.parent || c._dp;
  return u;
}, Np = function(u, c) {
  for (var f = u.length, r = f === c.length; r && f-- && u[f] === c[f]; )
    ;
  return f < 0;
}, Sv = function(u, c, f, r, s) {
  var h = u[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = u[f], u[f] = c), c._next ? c._next._prev = c : u[r] = c, c._prev = h, c.parent = c._dp = u, c;
}, Cc = function(u, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : u[f] === c && (u[f] = h), h ? h._prev = s : u[r] === c && (u[r] = s), c._next = c._prev = c.parent = null;
}, qn = function(u, c) {
  u.parent && (!c || u.parent.autoRemoveChildren) && u.parent.remove && u.parent.remove(u), u._act = 0;
}, va = function(u, c) {
  if (u && (!c || c._end > u._dur || c._start < 0))
    for (var f = u; f; )
      f._dirty = 1, f = f.parent;
  return u;
}, xp = function(u) {
  for (var c = u.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return u;
}, No = function(u, c, f, r) {
  return u._startAt && (ve ? u._startAt.revert(_c) : u.vars.immediateRender && !u.vars.autoRevert || u._startAt.render(c, !0, r));
}, Rp = function _(u) {
  return !u || u._ts && _(u.parent);
}, Lm = function(u) {
  return u._repeat ? gu(u._tTime, u = u.duration() + u._rDelay) * u : 0;
}, gu = function(u, c) {
  var f = Math.floor(u = Lt(u / c));
  return u && f === u ? f - 1 : f;
}, Sc = function(u, c) {
  return (u - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, Dc = function(u) {
  return u._end = Lt(u._start + (u._tDur / Math.abs(u._ts || u._rts || Rt) || 0));
}, Nc = function(u, c) {
  var f = u._dp;
  return f && f.smoothChildTiming && u._ts && (u._start = Lt(f._time - (u._ts > 0 ? c / u._ts : ((u._dirty ? u.totalDuration() : u._tDur) - c) / -u._ts)), Dc(u), f._dirty || va(f, u)), u;
}, Tv = function(u, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < u._time && (c._dur || !c.add)) && (f = Sc(u.rawTime(), c), (!c._dur || Bi(0, c.totalDuration(), f) - c._tTime > Rt) && c.render(f, !0)), va(u, c)._dp && u._initted && u._time >= u._dur && u._ts) {
    if (u._dur < u.duration())
      for (f = u; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    u._zTime = -Rt;
  }
}, Hl = function(u, c, f, r) {
  return c.parent && qn(c), c._start = Lt((en(f) ? f : !f && Tc(c) && (!u._last || u._last._start >= u._time) ? u._last ? u._last._start : u._time : f || u !== Vt ? rl(u, f, c) : u._time) + c._delay), c._end = Lt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), Sv(u, c, "_first", "_last", u._sort ? "_start" : 0), Tc(c) || (u._recent = c), r || Tv(u, c), u._ts < 0 && Nc(u, u._tTime), u;
}, bv = function(u, c) {
  return (Ie.ScrollTrigger || Qo("scrollTrigger", c)) && Ie.ScrollTrigger.create(c, u);
}, Ev = function(u, c, f, r, s) {
  if (Wo(u, c, s), !u._initted)
    return 1;
  if (!f && u._pt && !ve && (u._dur && u.vars.lazy !== !1 || !u._dur && u.vars.lazy) && mv !== Fe.frame)
    return Yn.push(u), u._lazy = [s, r], 1;
}, Up = function _(u) {
  var c = u.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Tc = function(u) {
  var c = u.data;
  return c === "isFromStart" || c === "isStart";
}, Hp = function(u, c, f, r) {
  var s = u.ratio, h = c < 0 || !c && (!u._start && Up(u) && !(!u._initted && Tc(u)) || (u._ts < 0 || u._dp._ts < 0) && !Tc(u)) ? 0 : 1, d = u._rDelay, y = 0, g, v, p;
  if (d && u._repeat && (y = Bi(0, u._tDur, c), v = gu(y, d), u._yoyo && v & 1 && (h = 1 - h), v !== gu(u._tTime, d) && (s = 1 - h, u.vars.repeatRefresh && u._initted && u.invalidate())), h !== s || ve || r || u._zTime === Rt || !c && u._zTime) {
    if (!u._initted && Ev(u, c, r, f, y))
      return;
    for (p = u._zTime, u._zTime = c || (f ? Rt : 0), f || (f = c && !p), u.ratio = h, u._from && (h = 1 - h), u._time = 0, u._tTime = y, g = u._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && No(u, c, f, !0), u._onUpdate && !f && ke(u, "onUpdate"), y && u._repeat && !f && u.parent && ke(u, "onRepeat"), (c >= u._tDur || c < 0) && u.ratio === h && (h && qn(u, 1), !f && !ve && (ke(u, h ? "onComplete" : "onReverseComplete", !0), u._prom && u._prom()));
  } else u._zTime || (u._zTime = c);
}, Bp = function(u, c, f) {
  var r;
  if (f > c)
    for (r = u._first; r && r._start <= f; ) {
      if (r.data === "isPause" && r._start > c)
        return r;
      r = r._next;
    }
  else
    for (r = u._last; r && r._start >= f; ) {
      if (r.data === "isPause" && r._start < c)
        return r;
      r = r._prev;
    }
}, pu = function(u, c, f, r) {
  var s = u._repeat, h = Lt(c) || 0, d = u._tTime / u._tDur;
  return d && !r && (u._time *= h / u._dur), u._dur = h, u._tDur = s ? s < 0 ? 1e10 : Lt(h * (s + 1) + u._rDelay * s) : h, d > 0 && !r && Nc(u, u._tTime = u._tDur * d), u.parent && Dc(u), f || va(u.parent, u), u;
}, Vm = function(u) {
  return u instanceof Ne ? va(u) : pu(u, u._dur);
}, Yp = {
  _start: 0,
  endTime: Ci,
  totalDuration: Ci
}, rl = function _(u, c, f) {
  var r = u.labels, s = u._recent || Yp, h = u.duration() >= sl ? s.endTime(!1) : u._dur, d, y, g;
  return ue(c) && (isNaN(c) || c in r) ? (y = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), y === "<" || y === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (y === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (y = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (y = y / 100 * (pe(f) ? f[0] : f).totalDuration()), d > 1 ? _(u, c.substr(0, d - 1), f) + y : h + y)) : c == null ? h : +c;
}, Ei = function(u, c, f) {
  var r = en(c[1]), s = (r ? 2 : 1) + (u < 2 ? 0 : 1), h = c[s], d, y;
  if (r && (h.duration = c[1]), h.parent = f, u) {
    for (d = h, y = f; y && !("immediateRender" in d); )
      d = y.vars.defaults || {}, y = xe(y.vars.inherit) && y.parent;
    h.immediateRender = xe(d.immediateRender), u < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new Pt(c[0], h, c[s + 1]);
}, Ln = function(u, c) {
  return u || u === 0 ? c(u) : c;
}, Bi = function(u, c, f) {
  return f < u ? u : f > c ? c : f;
}, ge = function(u, c) {
  return !ue(u) || !(c = zp.exec(u)) ? "" : c[1];
}, wp = function(u, c, f) {
  return Ln(f, function(r) {
    return Bi(u, c, r);
  });
}, xo = [].slice, Ov = function(u, c) {
  return u && Yl(u) && "length" in u && (!c && !u.length || u.length - 1 in u && Yl(u[0])) && !u.nodeType && u !== Ul;
}, qp = function(u, c, f) {
  return f === void 0 && (f = []), u.forEach(function(r) {
    var s;
    return ue(r) && !c || Ov(r, 1) ? (s = f).push.apply(s, ol(r)) : f.push(r);
  }) || f;
}, ol = function(u, c, f) {
  return Gt && !c && Gt.selector ? Gt.selector(u) : ue(u) && !f && (Co || !Su()) ? xo.call((c || jo).querySelectorAll(u), 0) : pe(u) ? qp(u, f) : Ov(u) ? xo.call(u, 0) : u ? [u] : [];
}, Ro = function(u) {
  return u = ol(u)[0] || Mi("Invalid scope") || {}, function(c) {
    var f = u.current || u.nativeElement || u;
    return ol(c, f.querySelectorAll ? f : f === u ? Mi("Invalid scope") || jo.createElement("div") : u);
  };
}, zv = function(u) {
  return u.sort(function() {
    return 0.5 - Math.random();
  });
}, Av = function(u) {
  if (Kt(u))
    return u;
  var c = Yl(u) ? u : {
    each: u
  }, f = ya(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, y = isNaN(r) || d, g = c.axis, v = r, p = r;
  return ue(r) ? v = p = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && y && (v = r[0], p = r[1]), function(b, C, U) {
    var T = (U || c).length, R = h[T], G, w, V, j, q, J, Y, L, Z;
    if (!R) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, sl])[1], !Z) {
        for (Y = -sl; Y < (Y = U[Z++].getBoundingClientRect().left) && Z < T; )
          ;
        Z < T && Z--;
      }
      for (R = h[T] = [], G = y ? Math.min(Z, T) * v - 0.5 : r % Z, w = Z === sl ? 0 : y ? T * p / Z - 0.5 : r / Z | 0, Y = 0, L = sl, J = 0; J < T; J++)
        V = J % Z - G, j = w - (J / Z | 0), R[J] = q = g ? Math.abs(g === "y" ? j : V) : cv(V * V + j * j), q > Y && (Y = q), q < L && (L = q);
      r === "random" && zv(R), R.max = Y - L, R.min = L, R.v = T = (parseFloat(c.amount) || parseFloat(c.each) * (Z > T ? T - 1 : g ? g === "y" ? T / Z : Z : Math.max(Z, T / Z)) || 0) * (r === "edges" ? -1 : 1), R.b = T < 0 ? s - T : s, R.u = ge(c.amount || c.each) || 0, f = f && T < 0 ? $p(f) : f;
    }
    return T = (R[b] - R.min) / R.max || 0, Lt(R.b + (f ? f(T) : T) * R.v) + R.u;
  };
}, Uo = function(u) {
  var c = Math.pow(10, ((u + "").split(".")[1] || "").length);
  return function(f) {
    var r = Lt(Math.round(parseFloat(f) / u) * u * c);
    return (r - r % 1) / c + (en(f) ? 0 : ge(f));
  };
}, Mv = function(u, c) {
  var f = pe(u), r, s;
  return !f && Yl(u) && (r = f = u.radius || sl, u.values ? (u = ol(u.values), (s = !en(u[0])) && (r *= r)) : u = Uo(u.increment)), Ln(c, f ? Kt(u) ? function(h) {
    return s = u(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), y = parseFloat(s ? h.y : 0), g = sl, v = 0, p = u.length, b, C; p--; )
      s ? (b = u[p].x - d, C = u[p].y - y, b = b * b + C * C) : b = Math.abs(u[p] - d), b < g && (g = b, v = p);
    return v = !r || g <= r ? u[v] : h, s || v === h || en(h) ? v : v + ge(h);
  } : Uo(u));
}, Cv = function(u, c, f, r) {
  return Ln(pe(u) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return pe(u) ? u[~~(Math.random() * u.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((u - f / 2 + Math.random() * (c - u + f * 0.99)) / f) * f * r) / r;
  });
}, Gp = function() {
  for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, Xp = function(u, c) {
  return function(f) {
    return u(parseFloat(f)) + (c || ge(f));
  };
}, Lp = function(u, c, f) {
  return Nv(u, c, 0, 1, f);
}, Dv = function(u, c, f) {
  return Ln(f, function(r) {
    return u[~~c(r)];
  });
}, Vp = function _(u, c, f) {
  var r = c - u;
  return pe(u) ? Dv(u, _(0, u.length), c) : Ln(f, function(s) {
    return (r + (s - u) % r) % r + u;
  });
}, jp = function _(u, c, f) {
  var r = c - u, s = r * 2;
  return pe(u) ? Dv(u, _(0, u.length - 1), c) : Ln(f, function(h) {
    return h = (s + (h - u) % s) % s || 0, u + (h > r ? s - h : h);
  });
}, Di = function(u) {
  return u.replace(bp, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(Ep);
    return Cv(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Nv = function(u, c, f, r, s) {
  var h = c - u, d = r - f;
  return Ln(s, function(y) {
    return f + ((y - u) / h * d || 0);
  });
}, Qp = function _(u, c, f, r) {
  var s = isNaN(u + c) ? 0 : function(C) {
    return (1 - C) * u + C * c;
  };
  if (!s) {
    var h = ue(u), d = {}, y, g, v, p, b;
    if (f === !0 && (r = 1) && (f = null), h)
      u = {
        p: u
      }, c = {
        p: c
      };
    else if (pe(u) && !pe(c)) {
      for (v = [], p = u.length, b = p - 2, g = 1; g < p; g++)
        v.push(_(u[g - 1], u[g]));
      p--, s = function(U) {
        U *= p;
        var T = Math.min(b, ~~U);
        return v[T](U - T);
      }, f = c;
    } else r || (u = yu(pe(u) ? [] : {}, u));
    if (!v) {
      for (y in c)
        ko.call(d, u, y, "get", c[y]);
      s = function(U) {
        return Po(U, d) || (h ? u.p : u);
      };
    }
  }
  return Ln(f, s);
}, jm = function(u, c, f) {
  var r = u.labels, s = sl, h, d, y;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (y = h, s = d);
  return y;
}, ke = function(u, c, f) {
  var r = u.vars, s = r[c], h = Gt, d = u._ctx, y, g, v;
  if (s)
    return y = r[c + "Params"], g = r.callbackScope || u, f && Yn.length && gc(), d && (Gt = d), v = y ? s.apply(g, y) : s.call(g), Gt = h, v;
}, Si = function(u) {
  return qn(u), u.scrollTrigger && u.scrollTrigger.kill(!!ve), u.progress() < 1 && ke(u, "onInterrupt"), u;
}, du, xv = [], Rv = function(u) {
  if (u)
    if (u = !u.name && u.default || u, Vo() || u.headless) {
      var c = u.name, f = Kt(u), r = c && !f && u.init ? function() {
        this._props = [];
      } : u, s = {
        init: Ci,
        render: Po,
        add: ko,
        kill: fS,
        modifier: iS,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: Io,
        aliases: {},
        register: 0
      };
      if (Su(), u !== r) {
        if (Je[c])
          return;
        Pe(r, Pe(pc(u, s), h)), yu(r.prototype, yu(s, pc(u, h))), Je[r.prop = c] = r, u.targetTest && (mc.push(r), Zo[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      _v(c, r), u.register && u.register(Be, r, Ue);
    } else
      xv.push(u);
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
}, To = function(u, c, f) {
  return u += u < 0 ? 1 : u > 1 ? -1 : 0, (u * 6 < 1 ? c + (f - c) * u * 6 : u < 0.5 ? f : u * 3 < 2 ? c + (f - c) * (2 / 3 - u) * 6 : c) * Ht + 0.5 | 0;
}, Uv = function(u, c, f) {
  var r = u ? en(u) ? [u >> 16, u >> 8 & Ht, u & Ht] : 0 : Ti.black, s, h, d, y, g, v, p, b, C, U;
  if (!r) {
    if (u.substr(-1) === "," && (u = u.substr(0, u.length - 1)), Ti[u])
      r = Ti[u];
    else if (u.charAt(0) === "#") {
      if (u.length < 6 && (s = u.charAt(1), h = u.charAt(2), d = u.charAt(3), u = "#" + s + s + h + h + d + d + (u.length === 5 ? u.charAt(4) + u.charAt(4) : "")), u.length === 9)
        return r = parseInt(u.substr(1, 6), 16), [r >> 16, r >> 8 & Ht, r & Ht, parseInt(u.substr(7), 16) / 255];
      u = parseInt(u.substr(1), 16), r = [u >> 16, u >> 8 & Ht, u & Ht];
    } else if (u.substr(0, 3) === "hsl") {
      if (r = U = u.match(qm), !c)
        y = +r[0] % 360 / 360, g = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (g + 1) : v + g - v * g, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = To(y + 1 / 3, s, h), r[1] = To(y, s, h), r[2] = To(y - 1 / 3, s, h);
      else if (~u.indexOf("="))
        return r = u.match(sv), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = u.match(qm) || Ti.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Ht, h = r[1] / Ht, d = r[2] / Ht, p = Math.max(s, h, d), b = Math.min(s, h, d), v = (p + b) / 2, p === b ? y = g = 0 : (C = p - b, g = v > 0.5 ? C / (2 - p - b) : C / (p + b), y = p === s ? (h - d) / C + (h < d ? 6 : 0) : p === h ? (d - s) / C + 2 : (s - h) / C + 4, y *= 60), r[0] = ~~(y + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, Hv = function(u) {
  var c = [], f = [], r = -1;
  return u.split(wn).forEach(function(s) {
    var h = s.match(hu) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Qm = function(u, c, f) {
  var r = "", s = (u + r).match(wn), h = c ? "hsla(" : "rgba(", d = 0, y, g, v, p;
  if (!s)
    return u;
  if (s = s.map(function(b) {
    return (b = Uv(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (v = Hv(u), y = f.c, y.join(r) !== v.c.join(r)))
    for (g = u.replace(wn, "1").split(hu), p = g.length - 1; d < p; d++)
      r += g[d] + (~y.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : f).shift());
  if (!g)
    for (g = u.split(wn), p = g.length - 1; d < p; d++)
      r += g[d] + s[d];
  return r + g[p];
}, wn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", u;
  for (u in Ti)
    _ += "|" + u + "\\b";
  return new RegExp(_ + ")", "gi");
})(), Zp = /hsl[a]?\(/, Bv = function(u) {
  var c = u.join(" "), f;
  if (wn.lastIndex = 0, wn.test(c))
    return f = Zp.test(c), u[1] = Qm(u[1], f), u[0] = Qm(u[0], f, Hv(u[1])), !0;
}, Ni, Fe = (function() {
  var _ = Date.now, u = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], y, g, v, p, b, C, U = function T(R) {
    var G = _() - r, w = R === !0, V, j, q, J;
    if ((G > u || G < 0) && (f += G - c), r += G, q = r - f, V = q - h, (V > 0 || w) && (J = ++p.frame, b = q - p.time * 1e3, p.time = q = q / 1e3, h += V + (V >= s ? 0 : s - V), j = 1), w || (y = g(T)), j)
      for (C = 0; C < d.length; C++)
        d[C](q, b, J, R);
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
      hv && (!Co && Vo() && (Ul = Co = window, jo = Ul.document || {}, Ie.gsap = Be, (Ul.gsapVersions || (Ul.gsapVersions = [])).push(Be.version), dv(yc || Ul.GreenSockGlobals || !Ul.gsap && Ul || {}), xv.forEach(Rv)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, y && p.sleep(), g = v || function(R) {
        return setTimeout(R, h - p.time * 1e3 + 1 | 0);
      }, Ni = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(y), Ni = 0, g = Ci;
    },
    lagSmoothing: function(R, G) {
      u = R || 1 / 0, c = Math.min(G || 33, u);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), h = p.time * 1e3 + s;
    },
    add: function(R, G, w) {
      var V = G ? function(j, q, J, Y) {
        R(j, q, J, Y), p.remove(V);
      } : R;
      return p.remove(R), d[w ? "unshift" : "push"](V), Su(), V;
    },
    remove: function(R, G) {
      ~(G = d.indexOf(R)) && d.splice(G, 1) && C >= G && C--;
    },
    _listeners: d
  }, p;
})(), Su = function() {
  return !Ni && Fe.wake();
}, vt = {}, Kp = /^[\d.\-M][\d.\-,\s]/, Jp = /["']/g, Fp = function(u) {
  for (var c = {}, f = u.substr(1, u.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, y, g; s < h; s++)
    y = f[s], d = s !== h - 1 ? y.lastIndexOf(",") : y.length, g = y.substr(0, d), c[r] = isNaN(g) ? g.replace(Jp, "").trim() : +g, r = y.substr(d + 1).trim();
  return c;
}, kp = function(u) {
  var c = u.indexOf("(") + 1, f = u.indexOf(")"), r = u.indexOf("(", c);
  return u.substring(c, ~r && r < f ? u.indexOf(")", f + 1) : f);
}, Wp = function(u) {
  var c = (u + "").split("("), f = vt[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~u.indexOf("{") ? [Fp(c[1])] : kp(u).split(",").map(gv)) : vt._CE && Kp.test(u) ? vt._CE("", u) : f;
}, $p = function(u) {
  return function(c) {
    return 1 - u(1 - c);
  };
}, ya = function(u, c) {
  return u && (Kt(u) ? u : vt[u] || Wp(u)) || c;
}, pa = function(u, c, f, r) {
  f === void 0 && (f = function(y) {
    return 1 - c(1 - y);
  }), r === void 0 && (r = function(y) {
    return y < 0.5 ? c(y * 2) / 2 : 1 - c((1 - y) * 2) / 2;
  });
  var s = {
    easeIn: c,
    easeOut: f,
    easeInOut: r
  }, h;
  return Re(u, function(d) {
    vt[d] = Ie[d] = s, vt[h = d.toLowerCase()] = f;
    for (var y in s)
      vt[h + (y === "easeIn" ? ".in" : y === "easeOut" ? ".out" : ".inOut")] = vt[d + "." + y] = s[y];
  }), s;
}, Yv = function(u) {
  return function(c) {
    return c < 0.5 ? (1 - u(1 - c * 2)) / 2 : 0.5 + u((c - 0.5) * 2) / 2;
  };
}, bo = function _(u, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (u ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / Mo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * Tp((v - h) * s) + 1;
  }, y = u === "out" ? d : u === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Yv(d);
  return s = Mo / s, y.config = function(g, v) {
    return _(u, g, v);
  }, y;
}, Eo = function _(u, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = u === "out" ? f : u === "in" ? function(s) {
    return 1 - f(1 - s);
  } : Yv(f);
  return r.config = function(s) {
    return _(u, s);
  }, r;
};
Re("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, u) {
  var c = u < 5 ? u + 1 : u;
  pa(_ + ",Power" + (c - 1), u ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
vt.Linear.easeNone = vt.none = vt.Linear.easeIn;
pa("Elastic", bo("in"), bo("out"), bo());
(function(_, u) {
  var c = 1 / u, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / u, 2) + 0.75 : d < r ? _ * (d -= 2.25 / u) * d + 0.9375 : _ * Math.pow(d - 2.625 / u, 2) + 0.984375;
  };
  pa("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
pa("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
pa("Circ", function(_) {
  return -(cv(1 - _ * _) - 1);
});
pa("Sine", function(_) {
  return _ === 1 ? 1 : -Sp(_ * gp) + 1;
});
pa("Back", Eo("in"), Eo("out"), Eo());
vt.SteppedEase = vt.steps = Ie.SteppedEase = {
  config: function(u, c) {
    u === void 0 && (u = 1);
    var f = 1 / u, r = u + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Rt;
    return function(d) {
      return ((r * Bi(0, h, d) | 0) + s) * f;
    };
  }
};
Ai.ease = vt["quad.out"];
Re("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Ko += _ + "," + _ + "Params,";
});
var wv = function(u, c) {
  this.id = pp++, u._gsap = this, this.target = u, this.harness = c, this.get = c ? c.get : vv, this.set = c ? c.getSetter : Io;
}, xi = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, pu(this, +c.duration, 1, 1), this.data = c.data, Gt && (this._ctx = Gt, Gt.data.push(this)), Ni || Fe.wake();
  }
  var u = _.prototype;
  return u.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, u.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, u.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, pu(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, u.totalTime = function(f, r) {
    if (Su(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Nc(this, f), !s._dp || s.parent || Tv(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Hl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Rt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), yv(this, f, r)), this;
  }, u.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Lm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, u.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, u.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Lm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, u.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? gu(this._tTime, s) + 1 : 1;
  }, u.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Rt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? Sc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Rt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Bi(-Math.abs(this._delay), d, s), r !== !1), Dc(this), xp(this);
  }, u.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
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
  }, u.startTime = function(f) {
    if (arguments.length) {
      this._start = Lt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Hl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, u.endTime = function(f) {
    return this._start + (xe(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, u.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Sc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, u.revert = function(f) {
    f === void 0 && (f = Mp);
    var r = ve;
    return ve = f, Fo(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), ve = r, this;
  }, u.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, u.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, Vm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, u.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, Vm(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, u.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, u.seek = function(f, r) {
    return this.totalTime(rl(this, f), xe(r));
  }, u.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, xe(r)), this._dur || (this._zTime = -Rt), this;
  }, u.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, u.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, u.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, u.resume = function() {
    return this.paused(!1);
  }, u.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Rt : 0)), this) : this._rts < 0;
  }, u.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Rt, this;
  }, u.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Rt);
  }, u.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, u.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Kt(f) ? f : pv, y = function() {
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
  fv(u, _);
  function u(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = xe(f.sortChildren), Vt && Hl(f.parent || Vt, Pl(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && bv(Pl(s), f.scrollTrigger), s;
  }
  var c = u.prototype;
  return c.to = function(r, s, h) {
    return Ei(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Ei(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Ei(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, bi(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new Pt(r, s, rl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Hl(this, Pt.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, y, g, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = v, h.parent = this, new Pt(r, h, rl(this, y)), this;
  }, c.staggerFrom = function(r, s, h, d, y, g, v) {
    return h.runBackwards = 1, bi(h).immediateRender = xe(h.immediateRender), this.staggerTo(r, s, h, d, y, g, v);
  }, c.staggerFromTo = function(r, s, h, d, y, g, v, p) {
    return d.startAt = h, bi(d).immediateRender = xe(d.immediateRender), this.staggerTo(r, s, d, y, g, v, p);
  }, c.render = function(r, s, h) {
    var d = this._time, y = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, v = r <= 0 ? 0 : Lt(r), p = this._zTime < 0 != r < 0 && (this._initted || !g), b, C, U, T, R, G, w, V, j, q, J, Y;
    if (this !== Vt && v > y && r >= 0 && (v = y), v !== this._tTime || h || p) {
      if (d !== this._time && g && (v += this._time - d, r += this._time - d), b = v, j = this._start, V = this._ts, G = !V, p && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (J = this._yoyo, R = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(R * 100 + r, s, h);
        if (b = Lt(v % R), v === y ? (T = this._repeat, b = g) : (q = Lt(v / R), T = ~~q, T && T === q && (b = g, T--), b > g && (b = g)), q = gu(this._tTime, R), !d && this._tTime && q !== T && this._tTime - q * R - this._dur <= 0 && (q = T), J && T & 1 && (b = g - b, Y = 1), T !== q && !this._lock) {
          var L = J && q & 1, Z = L === (J && T & 1);
          if (T < q && (L = !L), d = L ? 0 : v % g ? g : v, this._lock = 1, this.render(d || (Y ? 0 : Lt(T * R)), s, !g)._lock = 0, this._tTime = v, !s && this.parent && ke(this, "onRepeat"), this.vars.repeatRefresh && !Y && (this.invalidate()._lock = 1, q = T), d && d !== this._time || G !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, y = this._tDur, Z && (this._lock = 2, d = L ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !Y && this.invalidate()), this._lock = 0, !this._ts && !G)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (w = Bp(this, Lt(d), Lt(b)), w && (v -= b - (b = w._start))), this._tTime = v, this._time = b, this._act = !!V, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && g && !s && !q && (ke(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (C = this._first; C; ) {
          if (U = C._next, (C._act || b >= C._start) && C._ts && w !== C) {
            if (C.parent !== this)
              return this.render(r, s, h);
            if (C.render(C._ts > 0 ? (b - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (b - C._start) * C._ts, s, h), b !== this._time || !this._ts && !G) {
              w = 0, U && (v += this._zTime = -Rt);
              break;
            }
          }
          C = U;
        }
      else {
        C = this._last;
        for (var tt = r < 0 ? r : b; C; ) {
          if (U = C._prev, (C._act || tt <= C._end) && C._ts && w !== C) {
            if (C.parent !== this)
              return this.render(r, s, h);
            if (C.render(C._ts > 0 ? (tt - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (tt - C._start) * C._ts, s, h || ve && Fo(C)), b !== this._time || !this._ts && !G) {
              w = 0, U && (v += this._zTime = tt ? -Rt : Rt);
              break;
            }
          }
          C = U;
        }
      }
      if (w && !s && (this.pause(), w.render(b >= d ? 0 : -Rt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = j, Dc(this), this.render(r, s, h);
      this._onUpdate && !s && ke(this, "onUpdate", !0), (v === y && this._tTime >= this.totalDuration() || !v && d) && (j === this._start || Math.abs(V) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (v === y && this._ts > 0 || !v && this._ts < 0) && qn(this, 1), !s && !(r < 0 && !d) && (v || d || !y) && (ke(this, v === y && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < y && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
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
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -sl);
    for (var y = [], g = this._first; g; )
      g._start >= d && (g instanceof Pt ? s && y.push(g) : (h && y.push(g), r && y.push.apply(y, g.getChildren(!0, s, h)))), g = g._next;
    return y;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return ue(r) ? this.removeLabel(r) : Kt(r) ? this.killTweensOf(r) : (r.parent === this && Cc(this, r), r === this._recent && (this._recent = this._last), va(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Lt(Fe.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = rl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = Pt.delayedCall(0, s || Ci, h);
    return d.data = "isPause", this._hasPause = 1, Hl(this, d, rl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = rl(this, r); s; )
      s._start === r && s.data === "isPause" && qn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), y = d.length; y--; )
      Un !== d[y] && d[y].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = ol(r), y = this._first, g = en(s), v; y; )
      y instanceof Pt ? Cp(y._targets, d) && (g ? (!Un || y._initted && y._ts) && y.globalTime(0) <= s && y.globalTime(y.totalDuration()) > s : !s || y.isActive()) && h.push(y) : (v = y.getTweensOf(d, s)).length && h.push.apply(h, v), y = y._next;
    return h;
  }, c.tweenTo = function(r, s) {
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
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, Pe({
      startAt: {
        time: rl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), jm(this, rl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), jm(this, rl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Rt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, y = this.labels, g;
    for (r = Lt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in y)
        y[g] >= h && (y[g] += r);
    return va(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), va(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, y = sl, g, v, p;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (p = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), v = d._start, v > y && h._sort && d._ts && !h._lock ? (h._lock = 1, Hl(h, d, v - d._delay, 1)._lock = 0) : y = v, v < 0 && d._ts && (s -= v, (!p && !h._dp || p && p.smoothChildTiming) && (h._start += Lt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), y = 0), d._end > s && d._ts && (s = d._end), d = g;
      pu(h, h === Vt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, u.updateRoot = function(r) {
    if (Vt._ts && (yv(Vt, Sc(r, Vt)), mv = Fe.frame), Fe.frame >= Gm) {
      Gm += $e.autoSleep || 120;
      var s = Vt._first;
      if ((!s || !s._ts) && $e.autoSleep && Fe._listeners.length < 2) {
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
var Ip = function(u, c, f, r, s, h, d) {
  var y = new Ue(this._pt, u, c, 0, 1, Vv, null, s), g = 0, v = 0, p, b, C, U, T, R, G, w;
  for (y.b = f, y.e = r, f += "", r += "", (G = ~r.indexOf("random(")) && (r = Di(r)), h && (w = [f, r], h(w, u, c), f = w[0], r = w[1]), b = f.match(po) || []; p = po.exec(r); )
    U = p[0], T = r.substring(g, p.index), C ? C = (C + 1) % 5 : T.substr(-5) === "rgba(" && (C = 1), U !== b[v++] && (R = parseFloat(b[v - 1]) || 0, y._pt = {
      _next: y._pt,
      p: T || v === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: U.charAt(1) === "=" ? _u(R, U) - R : parseFloat(U) - R,
      m: C && C < 4 ? Math.round : 0
    }, g = po.lastIndex);
  return y.c = g < r.length ? r.substring(g, r.length) : "", y.fp = d, (ov.test(r) || G) && (y.e = 0), this._pt = y, y;
}, ko = function(u, c, f, r, s, h, d, y, g, v) {
  Kt(r) && (r = r(s || 0, u, h));
  var p = u[c], b = f !== "get" ? f : Kt(p) ? g ? u[c.indexOf("set") || !Kt(u["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : u[c]() : p, C = Kt(p) ? g ? nS : Xv : $o, U;
  if (ue(r) && (~r.indexOf("random(") && (r = Di(r)), r.charAt(1) === "=" && (U = _u(b, r) + (ge(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Ho)
    return !isNaN(b * r) && r !== "" ? (U = new Ue(this._pt, u, c, +b || 0, r - (b || 0), typeof p == "boolean" ? uS : Lv, 0, C), g && (U.fp = g), d && U.modifier(d, this, u), this._pt = U) : (!p && !(c in u) && Qo(c, r), Ip.call(this, u, c, b, r, C, y || $e.stringFilter, g));
}, Pp = function(u, c, f, r, s) {
  if (Kt(u) && (u = Oi(u, s, c, f, r)), !Yl(u) || u.style && u.nodeType || pe(u) || rv(u))
    return ue(u) ? Oi(u, s, c, f, r) : u;
  var h = {}, d;
  for (d in u)
    h[d] = Oi(u[d], s, c, f, r);
  return h;
}, qv = function(u, c, f, r, s, h) {
  var d, y, g, v;
  if (Je[u] && (d = new Je[u]()).init(s, d.rawVars ? c[u] : Pp(c[u], r, s, h, f), f, r, h) !== !1 && (f._pt = y = new Ue(f._pt, s, u, 0, 1, d.render, d, 0, d.priority), f !== du))
    for (g = f._ptLookup[f._targets.indexOf(s)], v = d._props.length; v--; )
      g[d._props[v]] = y;
  return d;
}, Un, Ho, Wo = function _(u, c, f) {
  var r = u.vars, s = r.ease, h = r.startAt, d = r.immediateRender, y = r.lazy, g = r.onUpdate, v = r.runBackwards, p = r.yoyoEase, b = r.keyframes, C = r.autoRevert, U = u._dur, T = u._startAt, R = u._targets, G = u.parent, w = G && G.data === "nested" ? G.vars.targets : R, V = u._overwrite === "auto" && !Xo, j = u.timeline, q = r.easeReverse || p, J, Y, L, Z, tt, yt, ht, St, At, rt, Q, F, $;
  if (j && (!b || !s) && (s = "none"), u._ease = ya(s, Ai.ease), u._rEase = q && (ya(q) || u._ease), u._from = !j && !!r.runBackwards, u._from && (u.ratio = 1), !j || b && !r.stagger) {
    if (St = R[0] ? ma(R[0]).harness : 0, F = St && r[St.prop], J = pc(r, Zo), T && (T._zTime < 0 && T.progress(1), c < 0 && v && d && !C ? T.render(-1, !0) : T.revert(v && U ? _c : Ap), T._lazy = 0), h) {
      if (qn(u._startAt = Pt.set(R, Pe({
        data: "isStart",
        overwrite: !1,
        parent: G,
        immediateRender: !0,
        lazy: !T && xe(y),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return ke(u, "onUpdate");
        },
        stagger: 0
      }, h))), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (ve || !d && !C) && u._startAt.revert(_c), d && U && c <= 0 && f <= 0) {
        c && (u._zTime = c);
        return;
      }
    } else if (v && U && !T) {
      if (c && (d = !1), L = Pe({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && xe(y),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: G
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), F && (L[St.prop] = F), qn(u._startAt = Pt.set(R, L)), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (ve ? u._startAt.revert(_c) : u._startAt.render(-1, !0)), u._zTime = c, !d)
        _(u._startAt, Rt, Rt);
      else if (!c)
        return;
    }
    for (u._pt = u._ptCache = 0, y = U && xe(y) || y && !U, Y = 0; Y < R.length; Y++) {
      if (tt = R[Y], ht = tt._gsap || Jo(R)[Y]._gsap, u._ptLookup[Y] = rt = {}, Do[ht.id] && Yn.length && gc(), Q = w === R ? Y : w.indexOf(tt), St && (At = new St()).init(tt, F || J, u, Q, w) !== !1 && (u._pt = Z = new Ue(u._pt, tt, At.name, 0, 1, At.render, At, 0, At.priority), At._props.forEach(function(gt) {
        rt[gt] = Z;
      }), At.priority && (yt = 1)), !St || F)
        for (L in J)
          Je[L] && (At = qv(L, J, u, Q, tt, w)) ? At.priority && (yt = 1) : rt[L] = Z = ko.call(u, tt, L, "get", J[L], Q, w, 0, r.stringFilter);
      u._op && u._op[Y] && u.kill(tt, u._op[Y]), V && u._pt && (Un = u, Vt.killTweensOf(tt, rt, u.globalTime(c)), $ = !u.parent, Un = 0), u._pt && y && (Do[ht.id] = 1);
    }
    yt && jv(u), u._onInit && u._onInit(u);
  }
  u._onUpdate = g, u._initted = (!u._op || u._pt) && !$, b && c <= 0 && j.render(sl, !0, !0);
}, tS = function(u, c, f, r, s, h, d, y) {
  var g = (u._pt && u._ptCache || (u._ptCache = {}))[c], v, p, b, C;
  if (!g)
    for (g = u._ptCache[c] = [], b = u._ptLookup, C = u._targets.length; C--; ) {
      if (v = b[C][c], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== c && v.fp !== c; )
          v = v._next;
      if (!v)
        return Ho = 1, u.vars[c] = "+=0", Wo(u, d), Ho = 0, y ? Mi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(v);
    }
  for (C = g.length; C--; )
    p = g[C], v = p._pt || p, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = f - v.s, p.e && (p.e = Ft(f) + ge(p.e)), p.b && (p.b = v.s + ge(p.b));
}, eS = function(u, c) {
  var f = u[0] ? ma(u[0]).harness : 0, r = f && f.aliases, s, h, d, y;
  if (!r)
    return c;
  s = yu({}, c);
  for (h in r)
    if (h in s)
      for (y = r[h].split(","), d = y.length; d--; )
        s[y[d]] = s[h];
  return s;
}, lS = function(u, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (pe(c))
    d = f[u] || (f[u] = []), c.forEach(function(y, g) {
      return d.push({
        t: g / (c.length - 1) * 100,
        v: y,
        e: s
      });
    });
  else
    for (h in c)
      d = f[h] || (f[h] = []), h === "ease" || d.push({
        t: parseFloat(u),
        v: c[h],
        e: s
      });
}, Oi = function(u, c, f, r, s) {
  return Kt(u) ? u.call(c, f, r, s) : ue(u) && ~u.indexOf("random(") ? Di(u) : u;
}, bc = Ko + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Gv = {};
Re(bc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Gv[_] = 1;
});
bc = bc.split(",");
var Pt = /* @__PURE__ */ (function(_) {
  fv(u, _);
  function u(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : bi(r)) || this;
    var y = d.vars, g = y.duration, v = y.delay, p = y.immediateRender, b = y.stagger, C = y.overwrite, U = y.keyframes, T = y.defaults, R = y.scrollTrigger, G = r.parent || Vt, w = (pe(f) || rv(f) ? en(f[0]) : "length" in r) ? [f] : ol(f), V, j, q, J, Y, L, Z, tt;
    if (d._targets = w.length ? Jo(w) : Mi("GSAP target " + f + " not found. https://gsap.com", !$e.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = C, U || b || dc(g) || dc(v)) {
      r = d.vars;
      var yt = r.easeReverse || r.yoyoEase;
      if (V = d.timeline = new Ne({
        data: "nested",
        defaults: T || {},
        targets: G && G.data === "nested" ? G.vars.targets : w
      }), V.kill(), V.parent = V._dp = Pl(d), V._start = 0, b || dc(g) || dc(v)) {
        if (J = w.length, Z = b && Av(b), Yl(b))
          for (Y in b)
            ~bc.indexOf(Y) && (tt || (tt = {}), tt[Y] = b[Y]);
        for (j = 0; j < J; j++)
          q = pc(r, Gv), q.stagger = 0, yt && (q.easeReverse = yt), tt && yu(q, tt), L = w[j], q.duration = +Oi(g, Pl(d), j, L, w), q.delay = (+Oi(v, Pl(d), j, L, w) || 0) - d._delay, !b && J === 1 && q.delay && (d._delay = v = q.delay, d._start += v, q.delay = 0), V.to(L, q, Z ? Z(j, L, w) : 0), V._ease = vt.none;
        V.duration() ? g = v = 0 : d.timeline = 0;
      } else if (U) {
        bi(Pe(V.vars.defaults, {
          ease: "none"
        })), V._ease = ya(U.ease || r.ease || "none");
        var ht = 0, St, At, rt;
        if (pe(U))
          U.forEach(function(Q) {
            return V.to(w, Q, ">");
          }), V.duration();
        else {
          q = {};
          for (Y in U)
            Y === "ease" || Y === "easeEach" || lS(Y, U[Y], q, U.easeEach);
          for (Y in q)
            for (St = q[Y].sort(function(Q, F) {
              return Q.t - F.t;
            }), ht = 0, j = 0; j < St.length; j++)
              At = St[j], rt = {
                ease: At.e,
                duration: (At.t - (j ? St[j - 1].t : 0)) / 100 * g
              }, rt[Y] = At.v, V.to(w, rt, ht), ht += rt.duration;
          V.duration() < g && V.to({}, {
            duration: g - V.duration()
          });
        }
      }
      g || d.duration(g = V.duration());
    } else
      d.timeline = 0;
    return C === !0 && !Xo && (Un = Pl(d), Vt.killTweensOf(w), Un = 0), Hl(G, Pl(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (p || !g && !U && d._start === Lt(G._time) && xe(p) && Rp(Pl(d)) && G.data !== "nested") && (d._tTime = -Rt, d.render(Math.max(0, -v) || 0)), R && bv(Pl(d), R), d;
  }
  var c = u.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, y = this._tDur, g = this._dur, v = r < 0, p = r > y - Rt && !v ? y : r < Rt ? 0 : r, b, C, U, T, R, G, w, V;
    if (!g)
      Hp(this, r, s, h);
    else if (p !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = p, V = this.timeline, this._repeat) {
        if (T = g + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(T * 100 + r, s, h);
        if (b = Lt(p % T), p === y ? (U = this._repeat, b = g) : (R = Lt(p / T), U = ~~R, U && U === R ? (b = g, U--) : b > g && (b = g)), G = this._yoyo && U & 1, G && (b = g - b), R = gu(this._tTime, T), b === d && !h && this._initted && U === R)
          return this._tTime = p, this;
        U !== R && this.vars.repeatRefresh && !G && !this._lock && b !== T && this._initted && (this._lock = h = 1, this.render(Lt(T * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Ev(this, v ? r : b, h, s, p))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== R))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var j = b < d;
        if (j !== this._inv) {
          var q = j ? d : g - d;
          this._inv = j, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = q ? (j ? -1 : 1) / q : 0, this._invScale = j ? -this.ratio : 1 - this.ratio, this._invEase = j ? this._rEase : this._ease;
        }
        this.ratio = w = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = w = this._ease(b / g);
      if (this._from && (this.ratio = w = 1 - w), this._tTime = p, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && p && !s && !R && (ke(this, "onStart"), this._tTime !== p))
        return this;
      for (C = this._pt; C; )
        C.r(w, C.d), C = C._next;
      V && V.render(r < 0 ? r : V._dur * V._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && No(this, r, s, h), ke(this, "onUpdate")), this._repeat && U !== R && this.vars.onRepeat && !s && this.parent && ke(this, "onRepeat"), (p === this._tDur || !p) && this._tTime === p && (v && !this._onUpdate && No(this, r, !0, !0), (r || !g) && (p === this._tDur && this._ts > 0 || !p && this._ts < 0) && qn(this, 1), !s && !(v && !d) && (p || d || G) && (ke(this, p === y ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < y && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, y) {
    Ni || Fe.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || Wo(this, g), v = this._ease(g / this._dur), tS(this, r, s, h, d, v, g, y) ? this.resetTo(r, s, h, d, 1) : (Nc(this, 0), this.parent || Sv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Si(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ve), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Un && Un.vars.overwrite !== !0)._first || Si(this), this.parent && h !== this.timeline.totalDuration() && pu(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, y = r ? ol(r) : d, g = this._ptLookup, v = this._pt, p, b, C, U, T, R, G;
    if ((!s || s === "all") && Np(d, y))
      return s === "all" && (this._pt = 0), Si(this);
    for (p = this._op = this._op || [], s !== "all" && (ue(s) && (T = {}, Re(s, function(w) {
      return T[w] = 1;
    }), s = T), s = eS(d, s)), G = d.length; G--; )
      if (~y.indexOf(d[G])) {
        b = g[G], s === "all" ? (p[G] = s, U = b, C = {}) : (C = p[G] = p[G] || {}, U = s);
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
    var u = new Ne(), c = xo.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), u[_].apply(u, c);
  };
});
var $o = function(u, c, f) {
  return u[c] = f;
}, Xv = function(u, c, f) {
  return u[c](f);
}, nS = function(u, c, f, r) {
  return u[c](r.fp, f);
}, aS = function(u, c, f) {
  return u.setAttribute(c, f);
}, Io = function(u, c) {
  return Kt(u[c]) ? Xv : Lo(u[c]) && u.setAttribute ? aS : $o;
}, Lv = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e6) / 1e6, c);
}, uS = function(u, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * u), c);
}, Vv = function(u, c) {
  var f = c._pt, r = "";
  if (!u && c.b)
    r = c.b;
  else if (u === 1 && c.e)
    r = c.e;
  else {
    for (; f; )
      r = f.p + (f.m ? f.m(f.s + f.c * u) : Math.round((f.s + f.c * u) * 1e4) / 1e4) + r, f = f._next;
    r += c.c;
  }
  c.set(c.t, c.p, r, c);
}, Po = function(u, c) {
  for (var f = c._pt; f; )
    f.r(u, f.d), f = f._next;
}, iS = function(u, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(u, c, f), s = h;
}, fS = function(u) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === u && !c.op || c.op === u ? Cc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, cS = function(u, c, f, r) {
  r.mSet(u, c, r.m.call(r.tween, f, r.mt), r);
}, jv = function(u) {
  for (var c = u._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  u._pt = s;
}, Ue = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, y, g, v) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Lv, this.d = y || this, this.set = g || $o, this.pr = v || 0, this._next = c, c && (c._prev = this);
  }
  var u = _.prototype;
  return u.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = cS, this.m = f, this.mt = s, this.tween = r;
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
$e.stringFilter = Bv;
var ga = [], vc = {}, rS = [], Zm = 0, sS = 0, Oo = function(u) {
  return (vc[u] || rS).map(function(c) {
    return c();
  });
}, Ri = function() {
  var u = Date.now(), c = [];
  u - Zm > 2 && (Oo("matchMediaInit"), ga.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, y, g;
    for (d in r)
      h = Ul.matchMedia(r[d]).matches, h && (y = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), y && c.push(f));
  }), Oo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), Zm = u, Oo("matchMedia"));
}, Qv = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && Ro(f), this.data = [], this._r = [], this.isReverted = !1, this.id = sS++, c && this.add(c);
  }
  var u = _.prototype;
  return u.add = function(f, r, s) {
    Kt(f) && (s = r, r = f, f = Kt);
    var h = this, d = function() {
      var g = Gt, v = h.selector, p;
      return g && g !== h && g.data.push(h), s && (h.selector = Ro(s)), Gt = h, p = r.apply(h, arguments), Kt(p) && h._r.push(p), Gt = g, h.selector = v, h.isReverted = !1, p;
    };
    return h.last = d, f === Kt ? d(h, function(y) {
      return h.add(null, y);
    }) : f ? h[f] = d : d;
  }, u.ignore = function(f) {
    var r = Gt;
    Gt = null, f(this), Gt = r;
  }, u.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof Pt && !(r.parent && r.parent.data === "nested") && f.push(r);
    }), f;
  }, u.clear = function() {
    this._r.length = this.data.length = 0;
  }, u.kill = function(f, r) {
    var s = this;
    if (f ? (function() {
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
        return v.t.revert(f);
      }), y = s.data.length; y--; )
        g = s.data[y], g instanceof Ne ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof Pt) && g.revert && g.revert(f);
      s._r.forEach(function(v) {
        return v(f, s);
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
  }, u.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), oS = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, Gt && Gt.data.push(this);
  }
  var u = _.prototype;
  return u.add = function(f, r, s) {
    Yl(f) || (f = {
      matches: f
    });
    var h = new Qv(0, s || this.scope), d = h.conditions = {}, y, g, v;
    Gt && !h.selector && (h.selector = Gt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? v = 1 : (y = Ul.matchMedia(f[g]), y && (ga.indexOf(h) < 0 && ga.push(h), (d[g] = y.matches) && (v = 1), y.addListener ? y.addListener(Ri) : y.addEventListener("change", Ri), (h._mqs || (h._mqs = [])).push(y)));
    return v && r(h, function(p) {
      return h.add(null, p);
    }), this;
  }, u.revert = function(f) {
    this.kill(f || {});
  }, u.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, _;
})(), Ec = {
  registerPlugin: function() {
    for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return Rv(r);
    });
  },
  timeline: function(u) {
    return new Ne(u);
  },
  getTweensOf: function(u, c) {
    return Vt.getTweensOf(u, c);
  },
  getProperty: function(u, c, f, r) {
    ue(u) && (u = ol(u)[0]);
    var s = ma(u || {}).get, h = f ? pv : gv;
    return f === "native" && (f = ""), u && (c ? h((Je[c] && Je[c].get || s)(u, c, f, r)) : function(d, y, g) {
      return h((Je[d] && Je[d].get || s)(u, d, y, g));
    });
  },
  quickSetter: function(u, c, f) {
    if (u = ol(u), u.length > 1) {
      var r = u.map(function(v) {
        return Be.quickSetter(v, c, f);
      }), s = r.length;
      return function(v) {
        for (var p = s; p--; )
          r[p](v);
      };
    }
    u = u[0] || {};
    var h = Je[c], d = ma(u), y = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(v) {
      var p = new h();
      du._pt = 0, p.init(u, f ? v + f : v, du, 0, [u]), p.render(1, p), du._pt && Po(1, du);
    } : d.set(u, y);
    return h ? g : function(v) {
      return g(u, y, f ? v + f : v, d, 1);
    };
  },
  quickTo: function(u, c, f) {
    var r, s = Be.to(u, Pe((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(y, g, v) {
      return s.resetTo(c, y, g, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(u) {
    return Vt.getTweensOf(u, !0).length > 0;
  },
  defaults: function(u) {
    return u && u.ease && (u.ease = ya(u.ease, Ai.ease)), Xm(Ai, u || {});
  },
  config: function(u) {
    return Xm($e, u || {});
  },
  registerEffect: function(u) {
    var c = u.name, f = u.effect, r = u.plugins, s = u.defaults, h = u.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !Je[d] && !Ie[d] && Mi(c + " effect requires " + d + " plugin.");
    }), So[c] = function(d, y, g) {
      return f(ol(d), Pe(y || {}, s), g);
    }, h && (Ne.prototype[c] = function(d, y, g) {
      return this.add(So[c](d, Yl(y) ? y : (g = y) && {}, this), g);
    });
  },
  registerEase: function(u, c) {
    vt[u] = ya(c);
  },
  parseEase: function(u, c) {
    return arguments.length ? ya(u, c) : vt;
  },
  getById: function(u) {
    return Vt.getById(u);
  },
  exportRoot: function(u, c) {
    u === void 0 && (u = {});
    var f = new Ne(u), r, s;
    for (f.smoothChildTiming = xe(u.smoothChildTiming), Vt.remove(f), f._dp = 0, f._time = f._tTime = Vt._time, r = Vt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof Pt && r.vars.onComplete === r._targets[0])) && Hl(f, r, r._start - r._delay), r = s;
    return Hl(Vt, f, 0), f;
  },
  context: function(u, c) {
    return u ? new Qv(u, c) : Gt;
  },
  matchMedia: function(u) {
    return new oS(u);
  },
  matchMediaRefresh: function() {
    return ga.forEach(function(u) {
      var c = u.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && u.revert();
    }) || Ri();
  },
  addEventListener: function(u, c) {
    var f = vc[u] || (vc[u] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(u, c) {
    var f = vc[u], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: Vp,
    wrapYoyo: jp,
    distribute: Av,
    random: Cv,
    snap: Mv,
    normalize: Lp,
    getUnit: ge,
    clamp: wp,
    splitColor: Uv,
    toArray: ol,
    selector: Ro,
    mapRange: Nv,
    pipe: Gp,
    unitize: Xp,
    interpolate: Qp,
    shuffle: zv
  },
  install: dv,
  effects: So,
  ticker: Fe,
  updateRoot: Ne.updateRoot,
  plugins: Je,
  globalTimeline: Vt,
  core: {
    PropTween: Ue,
    globals: _v,
    Tween: Pt,
    Timeline: Ne,
    Animation: xi,
    getCache: ma,
    _removeLinkedListItem: Cc,
    reverting: function() {
      return ve;
    },
    context: function(u) {
      return u && Gt && (Gt.data.push(u), u._ctx = Gt), Gt;
    },
    suppressOverwrites: function(u) {
      return Xo = u;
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
var hS = function(u, c) {
  for (var f = u._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, dS = function(u, c) {
  var f = u._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = u._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = hS(h, r)), h && h.modifier && h.modifier(c[r], u, f[s], r));
}, zo = function(u, c) {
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
        }), s = y), c) {
          y = {};
          for (g in s)
            y[g] = c(s[g]);
          s = y;
        }
        dS(d, s);
      };
    }
  };
}, Be = Ec.registerPlugin({
  name: "attr",
  init: function(u, c, f, r, s) {
    var h, d, y;
    this.tween = f;
    for (h in c)
      y = u.getAttribute(h) || "", d = this.add(u, "setAttribute", (y || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = y, this._props.push(h);
  },
  render: function(u, c) {
    for (var f = c._pt; f; )
      ve ? f.set(f.t, f.p, f.b, f) : f.r(u, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(u, c) {
    for (var f = c.length; f--; )
      this.add(u, f, u[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, zo("roundProps", Uo), zo("modifiers"), zo("snap", Mv)) || Ec;
Pt.version = Ne.version = Be.version = "3.15.1";
hv = 1;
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
var Km, Hn, mu, th, _a, Jm, eh, _S = function() {
  return typeof window < "u";
}, ln = {}, da = 180 / Math.PI, vu = Math.PI / 180, ou = Math.atan2, Fm = 1e8, lh = /([A-Z])/g, mS = /(left|right|width|margin|padding|x)/i, vS = /[\s,\(]\S/, Bl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Bo = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, yS = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, gS = function(u, c) {
  return c.set(c.t, c.p, u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, pS = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, SS = function(u, c) {
  var f = c.s + c.c * u;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, Zv = function(u, c) {
  return c.set(c.t, c.p, u ? c.e : c.b, c);
}, Kv = function(u, c) {
  return c.set(c.t, c.p, u !== 1 ? c.b : c.e, c);
}, TS = function(u, c, f) {
  return u.style[c] = f;
}, bS = function(u, c, f) {
  return u.style.setProperty(c, f);
}, ES = function(u, c, f) {
  return u._gsap[c] = f;
}, OS = function(u, c, f) {
  return u._gsap.scaleX = u._gsap.scaleY = f;
}, zS = function(u, c, f, r, s) {
  var h = u._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, AS = function(u, c, f, r, s) {
  var h = u._gsap;
  h[c] = f, h.renderTransform(s, h);
}, jt = "transform", He = jt + "Origin", MS = function _(u, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (u in ln && s) {
    if (this.tfm = this.tfm || {}, u !== "transform")
      u = Bl[u] || u, ~u.indexOf(",") ? u.split(",").forEach(function(d) {
        return f.tfm[d] = tn(r, d);
      }) : this.tfm[u] = h.x ? h[u] : tn(r, u), u === He && (this.tfm.zOrigin = h.zOrigin);
    else
      return Bl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf(jt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(He, c, "")), u = jt;
  }
  (s || c) && this.props.push(u, c, s[u]);
}, Jv = function(u) {
  u.translate && (u.removeProperty("translate"), u.removeProperty("scale"), u.removeProperty("rotate"));
}, CS = function() {
  var u = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < u.length; s += 3)
    u[s + 1] ? u[s + 1] === 2 ? c[u[s]](u[s + 2]) : c[u[s]] = u[s + 2] : u[s + 2] ? f[u[s]] = u[s + 2] : f.removeProperty(u[s].substr(0, 2) === "--" ? u[s] : u[s].replace(lh, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = eh(), (!s || !s.isStart) && !f[jt] && (Jv(f), r.zOrigin && f[He] && (f[He] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Fv = function(u, c) {
  var f = {
    target: u,
    props: [],
    revert: CS,
    save: MS
  };
  return u._gsap || Be.core.getCache(u), c && u.style && u.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, kv, Yo = function(u, c) {
  var f = Hn.createElementNS ? Hn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), u) : Hn.createElement(u);
  return f && f.style ? f : Hn.createElement(u);
}, We = function _(u, c, f) {
  var r = getComputedStyle(u);
  return r[c] || r.getPropertyValue(c.replace(lh, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(u, Tu(c) || c, 1) || "";
}, km = "O,Moz,ms,Ms,Webkit".split(","), Tu = function(u, c, f) {
  var r = c || _a, s = r.style, h = 5;
  if (u in s && !f)
    return u;
  for (u = u.charAt(0).toUpperCase() + u.substr(1); h-- && !(km[h] + u in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? km[h] : "") + u;
}, wo = function() {
  _S() && window.document && (Km = window, Hn = Km.document, mu = Hn.documentElement, _a = Yo("div") || {
    style: {}
  }, Yo("div"), jt = Tu(jt), He = jt + "Origin", _a.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", kv = !!Tu("perspective"), eh = Be.core.reverting, th = 1);
}, Wm = function(u) {
  var c = u.ownerSVGElement, f = Yo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = u.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), mu.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), mu.removeChild(f), s;
}, $m = function(u, c) {
  for (var f = c.length; f--; )
    if (u.hasAttribute(c[f]))
      return u.getAttribute(c[f]);
}, Wv = function(u) {
  var c, f;
  try {
    c = u.getBBox();
  } catch {
    c = Wm(u), f = 1;
  }
  return c && (c.width || c.height) || f || (c = Wm(u)), c && !c.width && !c.x && !c.y ? {
    x: +$m(u, ["x", "cx", "x1"]) || 0,
    y: +$m(u, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, $v = function(u) {
  return !!(u.getCTM && (!u.parentNode || u.ownerSVGElement) && Wv(u));
}, Gn = function(u, c) {
  if (c) {
    var f = u.style, r;
    c in ln && c !== He && (c = jt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(lh, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, Bn = function(u, c, f, r, s, h) {
  var d = new Ue(u._pt, c, f, 0, 1, h ? Kv : Zv);
  return u._pt = d, d.b = r, d.e = s, u._props.push(f), d;
}, Im = {
  deg: 1,
  rad: 1,
  turn: 1
}, DS = {
  grid: 1,
  flex: 1
}, Xn = function _(u, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = _a.style, y = mS.test(c), g = u.tagName.toLowerCase() === "svg", v = (g ? "client" : "offset") + (y ? "Width" : "Height"), p = 100, b = r === "px", C = r === "%", U, T, R, G;
  if (r === h || !s || Im[r] || Im[h])
    return s;
  if (h !== "px" && !b && (s = _(u, c, f, "px")), G = u.getCTM && $v(u), (C || h === "%") && (ln[c] || ~c.indexOf("adius")))
    return U = G ? u.getBBox()[y ? "width" : "height"] : u[v], Ft(C ? s / U * p : s / 100 * U);
  if (d[y ? "width" : "height"] = p + (b ? h : r), T = r !== "rem" && ~c.indexOf("adius") || r === "em" && u.appendChild && !g ? u : u.parentNode, G && (T = (u.ownerSVGElement || {}).parentNode), (!T || T === Hn || !T.appendChild) && (T = Hn.body), R = T._gsap, R && C && R.width && y && R.time === Fe.time && !R.uncache)
    return Ft(s / R.width * p);
  if (C && (c === "height" || c === "width")) {
    var w = u.style[c];
    u.style[c] = p + r, U = u[v], w ? u.style[c] = w : Gn(u, c);
  } else
    (C || h === "%") && !DS[We(T, "display")] && (d.position = We(u, "position")), T === u && (d.position = "static"), T.appendChild(_a), U = _a[v], T.removeChild(_a), d.position = "absolute";
  return y && C && (R = ma(T), R.time = Fe.time, R.width = T[v]), Ft(b ? U * s / p : U && s ? p / U * s : 0);
}, tn = function(u, c, f, r) {
  var s;
  return th || wo(), c in Bl && c !== "transform" && (c = Bl[c], ~c.indexOf(",") && (c = c.split(",")[0])), ln[c] && c !== "transform" ? (s = Hi(u, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : zc(We(u, He)) + " " + s.zOrigin + "px") : (s = u.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Oc[c] && Oc[c](u, c, f) || We(u, c) || vv(u, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? Xn(u, c, s, f) + f : s;
}, NS = function(u, c, f, r) {
  if (!f || f === "none") {
    var s = Tu(c, u, 1), h = s && We(u, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = We(u, "borderTopColor"));
  }
  var d = new Ue(this._pt, u.style, c, 0, 1, Vv), y = 0, g = 0, v, p, b, C, U, T, R, G, w, V, j, q;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = We(u, r.substring(4, r.indexOf(")")))), r === "auto" && (T = u.style[c], u.style[c] = r, r = We(u, c) || r, T ? u.style[c] = T : Gn(u, c)), v = [f, r], Bv(v), f = v[0], r = v[1], b = f.match(hu) || [], q = r.match(hu) || [], q.length) {
    for (; p = hu.exec(r); )
      R = p[0], w = r.substring(y, p.index), U ? U = (U + 1) % 5 : (w.substr(-5) === "rgba(" || w.substr(-5) === "hsla(") && (U = 1), R !== (T = b[g++] || "") && (C = parseFloat(T) || 0, j = T.substr((C + "").length), R.charAt(1) === "=" && (R = _u(C, R) + j), G = parseFloat(R), V = R.substr((G + "").length), y = hu.lastIndex - V.length, V || (V = V || $e.units[c] || j, y === r.length && (r += V, d.e += V)), j !== V && (C = Xn(u, c, T, V) || 0), d._pt = {
        _next: d._pt,
        p: w || g === 1 ? w : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: C,
        c: G - C,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = y < r.length ? r.substring(y, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? Kv : Zv;
  return ov.test(r) && (d.e = 0), this._pt = d, d;
}, Pm = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, xS = function(u) {
  var c = u.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (u = f, f = r, r = u), c[0] = Pm[f] || f, c[1] = Pm[r] || r, c.join(" ");
}, RS = function(u, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, y, g;
    if (s === "all" || s === !0)
      r.cssText = "", y = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], ln[d] && (y = 1, d = d === "transformOrigin" ? He : jt), Gn(f, d);
    y && (Gn(f, jt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Hi(f, 1), h.uncache = 1, Jv(r)));
  }
}, Oc = {
  clearProps: function(u, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = u._pt = new Ue(u._pt, c, f, 0, 0, RS);
      return h.u = r, h.pr = -10, h.tween = s, u._props.push(f), 1;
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
}, Ui = [1, 0, 0, 1, 0, 0], Iv = {}, Pv = function(u) {
  return u === "matrix(1, 0, 0, 1, 0, 0)" || u === "none" || !u;
}, tv = function(u) {
  var c = We(u, jt);
  return Pv(c) ? Ui : c.substr(7).match(sv).map(Ft);
}, nh = function(u, c) {
  var f = u._gsap || ma(u), r = u.style, s = tv(u), h, d, y, g;
  return f.svg && u.getAttribute("transform") ? (y = u.transform.baseVal.consolidate().matrix, s = [y.a, y.b, y.c, y.d, y.e, y.f], s.join(",") === "1,0,0,1,0,0" ? Ui : s) : (s === Ui && !u.offsetParent && u !== mu && !f.svg && (y = r.display, r.display = "block", h = u.parentNode, (!h || !u.offsetParent && !u.getBoundingClientRect().width) && (g = 1, d = u.nextElementSibling, mu.appendChild(u)), s = tv(u), y ? r.display = y : Gn(u, "display"), g && (d ? h.insertBefore(u, d) : h ? h.appendChild(u) : mu.removeChild(u))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, qo = function(u, c, f, r, s, h) {
  var d = u._gsap, y = s || nh(u, !0), g = d.xOrigin || 0, v = d.yOrigin || 0, p = d.xOffset || 0, b = d.yOffset || 0, C = y[0], U = y[1], T = y[2], R = y[3], G = y[4], w = y[5], V = c.split(" "), j = parseFloat(V[0]) || 0, q = parseFloat(V[1]) || 0, J, Y, L, Z;
  f ? y !== Ui && (Y = C * R - U * T) && (L = j * (R / Y) + q * (-T / Y) + (T * w - R * G) / Y, Z = j * (-U / Y) + q * (C / Y) - (C * w - U * G) / Y, j = L, q = Z) : (J = Wv(u), j = J.x + (~V[0].indexOf("%") ? j / 100 * J.width : j), q = J.y + (~(V[1] || V[0]).indexOf("%") ? q / 100 * J.height : q)), r || r !== !1 && d.smooth ? (G = j - g, w = q - v, d.xOffset = p + (G * C + w * T) - G, d.yOffset = b + (G * U + w * R) - w) : d.xOffset = d.yOffset = 0, d.xOrigin = j, d.yOrigin = q, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, u.style[He] = "0px 0px", h && (Bn(h, d, "xOrigin", g, j), Bn(h, d, "yOrigin", v, q), Bn(h, d, "xOffset", p, d.xOffset), Bn(h, d, "yOffset", b, d.yOffset)), u.setAttribute("data-svg-origin", j + " " + q);
}, Hi = function(u, c) {
  var f = u._gsap || new wv(u);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = u.style, s = f.scaleX < 0, h = "px", d = "deg", y = getComputedStyle(u), g = We(u, He) || "0", v, p, b, C, U, T, R, G, w, V, j, q, J, Y, L, Z, tt, yt, ht, St, At, rt, Q, F, $, gt, dt, ie, fe, pl, O, X;
  return v = p = b = T = R = G = w = V = j = 0, C = U = 1, f.svg = !!(u.getCTM && $v(u)), y.translate && ((y.translate !== "none" || y.scale !== "none" || y.rotate !== "none") && (r[jt] = (y.translate !== "none" ? "translate3d(" + (y.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (y.rotate !== "none" ? "rotate(" + y.rotate + ") " : "") + (y.scale !== "none" ? "scale(" + y.scale.split(" ").join(",") + ") " : "") + (y[jt] !== "none" ? y[jt] : "")), r.scale = r.rotate = r.translate = "none"), Y = nh(u, f.svg), f.svg && (f.uncache ? ($ = u.getBBox(), g = f.xOrigin - $.x + "px " + (f.yOrigin - $.y) + "px", F = "") : F = !c && u.getAttribute("data-svg-origin"), qo(u, F || g, !!F || f.originIsAbsolute, f.smooth !== !1, Y)), q = f.xOrigin || 0, J = f.yOrigin || 0, Y !== Ui && (yt = Y[0], ht = Y[1], St = Y[2], At = Y[3], v = rt = Y[4], p = Q = Y[5], Y.length === 6 ? (C = Math.sqrt(yt * yt + ht * ht), U = Math.sqrt(At * At + St * St), T = yt || ht ? ou(ht, yt) * da : 0, w = St || At ? ou(St, At) * da + T : 0, w && (U *= Math.abs(Math.cos(w * vu))), f.svg && (v -= q - (q * yt + J * St), p -= J - (q * ht + J * At))) : (X = Y[6], pl = Y[7], dt = Y[8], ie = Y[9], fe = Y[10], O = Y[11], v = Y[12], p = Y[13], b = Y[14], L = ou(X, fe), R = L * da, L && (Z = Math.cos(-L), tt = Math.sin(-L), F = rt * Z + dt * tt, $ = Q * Z + ie * tt, gt = X * Z + fe * tt, dt = rt * -tt + dt * Z, ie = Q * -tt + ie * Z, fe = X * -tt + fe * Z, O = pl * -tt + O * Z, rt = F, Q = $, X = gt), L = ou(-St, fe), G = L * da, L && (Z = Math.cos(-L), tt = Math.sin(-L), F = yt * Z - dt * tt, $ = ht * Z - ie * tt, gt = St * Z - fe * tt, O = At * tt + O * Z, yt = F, ht = $, St = gt), L = ou(ht, yt), T = L * da, L && (Z = Math.cos(L), tt = Math.sin(L), F = yt * Z + ht * tt, $ = rt * Z + Q * tt, ht = ht * Z - yt * tt, Q = Q * Z - rt * tt, yt = F, rt = $), R && Math.abs(R) + Math.abs(T) > 359.9 && (R = T = 0, G = 180 - G), C = Ft(Math.sqrt(yt * yt + ht * ht + St * St)), U = Ft(Math.sqrt(Q * Q + X * X)), L = ou(rt, Q), w = Math.abs(L) > 2e-4 ? L * da : 0, j = O ? 1 / (O < 0 ? -O : O) : 0), f.svg && (F = u.getAttribute("transform"), f.forceCSS = u.setAttribute("transform", "") || !Pv(We(u, jt)), F && u.setAttribute("transform", F))), Math.abs(w) > 90 && Math.abs(w) < 270 && (s ? (C *= -1, w += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (U *= -1, w += w <= 0 ? 180 : -180)), c = c || f.uncache, f.x = v - ((f.xPercent = v && (!c && f.xPercent || (Math.round(u.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? u.offsetWidth * f.xPercent / 100 : 0) + h, f.y = p - ((f.yPercent = p && (!c && f.yPercent || (Math.round(u.offsetHeight / 2) === Math.round(-p) ? -50 : 0))) ? u.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = Ft(C), f.scaleY = Ft(U), f.rotation = Ft(T) + d, f.rotationX = Ft(R) + d, f.rotationY = Ft(G) + d, f.skewX = w + d, f.skewY = V + d, f.transformPerspective = j + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[He] = zc(g)), f.xOffset = f.yOffset = 0, f.force3D = $e.force3D, f.renderTransform = f.svg ? HS : kv ? t1 : US, f.uncache = 0, f;
}, zc = function(u) {
  return (u = u.split(" "))[0] + " " + u[1];
}, Ao = function(u, c, f) {
  var r = ge(c);
  return Ft(parseFloat(c) + parseFloat(Xn(u, "x", f + "px", r))) + r;
}, US = function(u, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, t1(u, c);
}, oa = "0deg", gi = "0px", ha = ") ", t1 = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.z, g = f.rotation, v = f.rotationY, p = f.rotationX, b = f.skewX, C = f.skewY, U = f.scaleX, T = f.scaleY, R = f.transformPerspective, G = f.force3D, w = f.target, V = f.zOrigin, j = "", q = G === "auto" && u && u !== 1 || G === !0;
  if (V && (p !== oa || v !== oa)) {
    var J = parseFloat(v) * vu, Y = Math.sin(J), L = Math.cos(J), Z;
    J = parseFloat(p) * vu, Z = Math.cos(J), h = Ao(w, h, Y * Z * -V), d = Ao(w, d, -Math.sin(J) * -V), y = Ao(w, y, L * Z * -V + V);
  }
  R !== gi && (j += "perspective(" + R + ha), (r || s) && (j += "translate(" + r + "%, " + s + "%) "), (q || h !== gi || d !== gi || y !== gi) && (j += y !== gi || q ? "translate3d(" + h + ", " + d + ", " + y + ") " : "translate(" + h + ", " + d + ha), g !== oa && (j += "rotate(" + g + ha), v !== oa && (j += "rotateY(" + v + ha), p !== oa && (j += "rotateX(" + p + ha), (b !== oa || C !== oa) && (j += "skew(" + b + ", " + C + ha), (U !== 1 || T !== 1) && (j += "scale(" + U + ", " + T + ha), w.style[jt] = j || "translate(0, 0)";
}, HS = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.rotation, g = f.skewX, v = f.skewY, p = f.scaleX, b = f.scaleY, C = f.target, U = f.xOrigin, T = f.yOrigin, R = f.xOffset, G = f.yOffset, w = f.forceCSS, V = parseFloat(h), j = parseFloat(d), q, J, Y, L, Z;
  y = parseFloat(y), g = parseFloat(g), v = parseFloat(v), v && (v = parseFloat(v), g += v, y += v), y || g ? (y *= vu, g *= vu, q = Math.cos(y) * p, J = Math.sin(y) * p, Y = Math.sin(y - g) * -b, L = Math.cos(y - g) * b, g && (v *= vu, Z = Math.tan(g - v), Z = Math.sqrt(1 + Z * Z), Y *= Z, L *= Z, v && (Z = Math.tan(v), Z = Math.sqrt(1 + Z * Z), q *= Z, J *= Z)), q = Ft(q), J = Ft(J), Y = Ft(Y), L = Ft(L)) : (q = p, L = b, J = Y = 0), (V && !~(h + "").indexOf("px") || j && !~(d + "").indexOf("px")) && (V = Xn(C, "x", h, "px"), j = Xn(C, "y", d, "px")), (U || T || R || G) && (V = Ft(V + U - (U * q + T * Y) + R), j = Ft(j + T - (U * J + T * L) + G)), (r || s) && (Z = C.getBBox(), V = Ft(V + r / 100 * Z.width), j = Ft(j + s / 100 * Z.height)), Z = "matrix(" + q + "," + J + "," + Y + "," + L + "," + V + "," + j + ")", C.setAttribute("transform", Z), w && (C.style[jt] = Z);
}, BS = function(u, c, f, r, s) {
  var h = 360, d = ue(s), y = parseFloat(s) * (d && ~s.indexOf("rad") ? da : 1), g = y - r, v = r + g + "deg", p, b;
  return d && (p = s.split("_")[1], p === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), p === "cw" && g < 0 ? g = (g + h * Fm) % h - ~~(g / h) * h : p === "ccw" && g > 0 && (g = (g - h * Fm) % h - ~~(g / h) * h)), u._pt = b = new Ue(u._pt, c, f, r, g, yS), b.e = v, b.u = "deg", u._props.push(f), b;
}, ev = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, YS = function(u, c, f) {
  var r = ev({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, y, g, v, p, b, C, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[jt] = c, d = Hi(f, 1), Gn(f, jt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[jt], h[jt] = c, d = Hi(f, 1), h[jt] = g);
  for (y in ln)
    g = r[y], v = d[y], g !== v && s.indexOf(y) < 0 && (C = ge(g), U = ge(v), p = C !== U ? Xn(f, y, g, U) : parseFloat(g), b = parseFloat(v), u._pt = new Ue(u._pt, d, y, p, b - p, Bo), u._pt.u = U || 0, u._props.push(y));
  ev(d, r);
};
Re("padding,margin,Width,Radius", function(_, u) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (u < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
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
var e1 = {
  name: "css",
  register: wo,
  targetTest: function(u) {
    return u.style && u.nodeType;
  },
  init: function(u, c, f, r, s) {
    var h = this._props, d = u.style, y = f.vars.startAt, g, v, p, b, C, U, T, R, G, w, V, j, q, J, Y, L, Z;
    th || wo(), this.styles = this.styles || Fv(u), L = this.styles.props, this.tween = f;
    for (T in c)
      if (T !== "autoRound" && (v = c[T], !(Je[T] && qv(T, c, f, r, u, s)))) {
        if (C = typeof v, U = Oc[T], C === "function" && (v = v.call(f, r, u, s), C = typeof v), C === "string" && ~v.indexOf("random(") && (v = Di(v)), U)
          U(this, u, T, v, f) && (Y = 1);
        else if (T.substr(0, 2) === "--")
          g = (getComputedStyle(u).getPropertyValue(T) + "").trim(), v += "", wn.lastIndex = 0, wn.test(g) || (R = ge(g), G = ge(v), G ? R !== G && (g = Xn(u, T, g, G) + G) : R && (v += R)), this.add(d, "setProperty", g, v, r, s, 0, 0, T), h.push(T), L.push(T, 0, d[T]);
        else if (C !== "undefined") {
          if (y && T in y ? (g = typeof y[T] == "function" ? y[T].call(f, r, u, s) : y[T], ue(g) && ~g.indexOf("random(") && (g = Di(g)), ge(g + "") || g === "auto" || (g += $e.units[T] || ge(tn(u, T)) || ""), (g + "").charAt(1) === "=" && (g = tn(u, T))) : g = tn(u, T), b = parseFloat(g), w = C === "string" && v.charAt(1) === "=" && v.substr(0, 2), w && (v = v.substr(2)), p = parseFloat(v), T in Bl && (T === "autoAlpha" && (b === 1 && tn(u, "visibility") === "hidden" && p && (b = 0), L.push("visibility", 0, d.visibility), Bn(this, d, "visibility", b ? "inherit" : "hidden", p ? "inherit" : "hidden", !p)), T !== "scale" && T !== "transform" && (T = Bl[T], ~T.indexOf(",") && (T = T.split(",")[0]))), V = T in ln, V) {
            if (this.styles.save(T), Z = v, C === "string" && v.substring(0, 6) === "var(--") {
              if (v = We(u, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var tt = u.style.perspective;
                u.style.perspective = v, v = We(u, "perspective"), tt ? u.style.perspective = tt : Gn(u, "perspective");
              }
              p = parseFloat(v);
            }
            if (j || (q = u._gsap, q.renderTransform && !c.parseTransform || Hi(u, c.parseTransform), J = c.smoothOrigin !== !1 && q.smooth, j = this._pt = new Ue(this._pt, d, jt, 0, 1, q.renderTransform, q, 0, -1), j.dep = 1), T === "scale")
              this._pt = new Ue(this._pt, q, "scaleY", q.scaleY, (w ? _u(q.scaleY, w + p) : p) - q.scaleY || 0, Bo), this._pt.u = 0, h.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              L.push(He, 0, d[He]), v = xS(v), q.svg ? qo(u, v, 0, J, 0, this) : (G = parseFloat(v.split(" ")[2]) || 0, G !== q.zOrigin && Bn(this, q, "zOrigin", q.zOrigin, G), Bn(this, d, T, zc(g), zc(v)));
              continue;
            } else if (T === "svgOrigin") {
              qo(u, v, 1, J, 0, this);
              continue;
            } else if (T in Iv) {
              BS(this, q, T, b, w ? _u(b, w + v) : v);
              continue;
            } else if (T === "smoothOrigin") {
              Bn(this, q, "smooth", q.smooth, v);
              continue;
            } else if (T === "force3D") {
              q[T] = v;
              continue;
            } else if (T === "transform") {
              YS(this, v, u);
              continue;
            }
          } else T in d || (T = Tu(T) || T);
          if (V || (p || p === 0) && (b || b === 0) && !vS.test(v) && T in d)
            R = (g + "").substr((b + "").length), p || (p = 0), G = ge(v) || (T in $e.units ? $e.units[T] : R), R !== G && (b = Xn(u, T, g, G)), this._pt = new Ue(this._pt, V ? q : d, T, b, (w ? _u(b, w + p) : p) - b, !V && (G === "px" || T === "zIndex") && c.autoRound !== !1 ? SS : Bo), this._pt.u = G || 0, V && Z !== v ? (this._pt.b = g, this._pt.e = Z, this._pt.r = pS) : R !== G && G !== "%" && (this._pt.b = g, this._pt.r = gS);
          else if (T in d)
            NS.call(this, u, T, g, w ? w + v : v);
          else if (T in u)
            this.add(u, T, g || u[T], w ? w + v : v, r, s);
          else if (T !== "parseTransform") {
            Qo(T, v);
            continue;
          }
          V || (T in d ? L.push(T, 0, d[T]) : typeof u[T] == "function" ? L.push(T, 2, u[T]()) : L.push(T, 1, g || u[T])), h.push(T);
        }
      }
    Y && jv(this);
  },
  render: function(u, c) {
    if (c.tween._time || !eh())
      for (var f = c._pt; f; )
        f.r(u, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: tn,
  aliases: Bl,
  getSetter: function(u, c, f) {
    var r = Bl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in ln && c !== He && (u._gsap.x || tn(u, "x")) ? f && Jm === f ? c === "scale" ? OS : ES : (Jm = f || {}) && (c === "scale" ? zS : AS) : u.style && !Lo(u.style[c]) ? TS : ~c.indexOf("-") ? bS : Io(u, c);
  },
  core: {
    _removeProperty: Gn,
    _getMatrix: nh
  }
};
Be.utils.checkPrefix = Tu;
Be.core.getStyleSaver = Fv;
(function(_, u, c, f) {
  var r = Re(_ + "," + u + "," + c, function(s) {
    ln[s] = 1;
  });
  Re(u, function(s) {
    $e.units[s] = "deg", Iv[s] = 1;
  }), Bl[r[13]] = _ + "," + u, Re(f, function(s) {
    var h = s.split(":");
    Bl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Re("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  $e.units[_] = "px";
});
Be.registerPlugin(e1);
var l1 = Be.registerPlugin(e1) || Be;
l1.core.Tween;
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
}, wS = {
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
  _.FlashPlayer = wS;
}
const qS = `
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
  background-color: #ffffff;
  color: #0f172a;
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
  background: rgba(56, 88, 233, 0.16);
  border-radius: 999px;
  overflow: hidden;
}

.flash-preloader-fill {
  height: 100%;
  width: 0%;
  background: var(--mpw-color-blueberry-1, #3858e9);
  border-radius: 999px;
  transition: width 0.12s linear;
}

.flash-preloader-fill.indeterminate {
  width: 40%;
  animation: flash-preloader-slide 1.1s ease-in-out infinite;
}

.flash-preloader-status {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--mpw-color-blueberry-1, #3858e9);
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
class n1 extends HTMLElement {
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
  attributeChangedCallback(c, f, r) {
    f !== r && (c === "src" || c === "movie" ? this.isConnected && this.resolveAndMountMovie() : c === "width" || c === "height" || c === "aspect-ratio" || c === "background" || c === "color" ? this.applyHostStyles() : this.activeInstance && this.activeInstance.setProps(this.collectProps()));
  }
  /**
   * Programmatic API: Load a movie by URL or registered ID.
   */
  async load(c, f) {
    c.includes("/") || c.endsWith(".js") ? this.setAttribute("src", c) : this.setAttribute("movie", c), f && Object.entries(f).forEach(([r, s]) => {
      (typeof s == "string" || typeof s == "number" || typeof s == "boolean") && this.setAttribute(`data-${r}`, String(s));
    }), await this.resolveAndMountMovie();
  }
  /**
   * Programmatic API: Trigger movie playback.
   */
  play() {
    var c;
    (c = this.activeInstance) == null || c.play(), this.dispatchCustomEvent("flash:play");
  }
  /**
   * Programmatic API: Pause movie playback.
   */
  pause() {
    var c;
    (c = this.activeInstance) == null || c.pause(), this.dispatchCustomEvent("flash:pause");
  }
  /**
   * Programmatic API: Stop movie playback and reset to initial state.
   */
  stop() {
    var c;
    (c = this.activeInstance) == null || c.stop(), this.dispatchCustomEvent("flash:stop");
  }
  /**
   * Programmatic API: Dynamically update movie properties.
   */
  setProps(c) {
    var f;
    (f = this.activeInstance) == null || f.setProps(c);
  }
  /**
   * Programmatic API: Clean up the movie instance.
   */
  destroy() {
    this.destroyActiveMovie();
  }
  renderInitialChrome() {
    if (this.shadow.querySelector(".flash-stage-viewport")) return;
    const c = document.createElement("style");
    c.textContent = qS, this.viewportEl = document.createElement("div"), this.viewportEl.className = "flash-stage-viewport", this.canvasEl = document.createElement("div"), this.canvasEl.className = "flash-stage-canvas", this.overlayEl = document.createElement("div"), this.overlayEl.className = "flash-loading-overlay hidden", this.overlayEl.innerHTML = `
      <div class="flash-preloader-card" role="status" aria-live="polite">
        <svg class="flash-preloader-logo" viewBox="0 0 365.270812 750" aria-hidden="true">
          <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
            <polygon
              fill="rgba(56, 88, 233, 0.18)"
              points="174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
            />
            <polygon
              fill="var(--mpw-color-blueberry-3, #c7d1ff)"
              points="147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
            />
            <path
              d="M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z"
              stroke="var(--mpw-color-deep-blueberry, #213fd4)"
              stroke-width="10"
              fill="var(--mpw-color-blueberry-1, #3858e9)"
              fill-rule="nonzero"
            />
          </g>
        </svg>
        <div class="flash-preloader-track">
          <div class="flash-preloader-fill indeterminate"></div>
        </div>
        <span class="flash-preloader-status">Flash</span>
      </div>
    `, this.preloaderFillEl = this.overlayEl.querySelector(".flash-preloader-fill"), this.preloaderStatusEl = this.overlayEl.querySelector(".flash-preloader-status"), this.viewportEl.appendChild(this.canvasEl), this.viewportEl.appendChild(this.overlayEl), this.shadow.appendChild(c), this.shadow.appendChild(this.viewportEl);
  }
  applyHostStyles() {
    const c = this.getAttribute("width"), f = this.getAttribute("height"), r = this.getAttribute("aspect-ratio"), s = this.getAttribute("background") || this.getAttribute("color"), h = this.getAttribute("scale-mode") || "showAll";
    c && (this.style.width = c), f && (this.style.height = f), r && (this.style.aspectRatio = r), s && (this.style.backgroundColor = s), this.setAttribute("scale-mode", h);
  }
  collectProps() {
    const c = {};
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
        h === "" || h === "true" ? c[s] = !0 : h === "false" ? c[s] = !1 : s === "speed" && h !== null ? c[s] = parseFloat(h) || 1 : c[s] = h;
      }
    }), Array.from(this.attributes).forEach((r) => {
      if (r.name.startsWith("data-")) {
        const s = r.name.slice(5).replace(/-([a-z])/g, (h, d) => d.toUpperCase());
        c[s] = r.value;
      }
    }), c;
  }
  async resolveAndMountMovie() {
    var h, d, y, g;
    const c = this.getAttribute("src"), f = this.getAttribute("movie");
    if (!c && !f) return;
    this.destroyActiveMovie(), this.showLoading(!0), this.dispatchCustomEvent("flash:loading", { src: c, movieId: f });
    const r = performance.now(), s = window.__MTS_TELEMETRY_CLIENT__;
    try {
      let v;
      if (f && zi.has(f) ? v = zi.get(f) : c && (v = await this.loadMovieAsset(c)), !v)
        throw new Error(`Flash Movie could not be resolved from src="${c}" or movie="${f}".`);
      this.activeDefinition = v, this.preloaderFillEl && (this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = "100%"), this.preloaderStatusEl && (this.preloaderStatusEl.textContent = "Flash"), await new Promise((b) => setTimeout(b, 250)), this.mountMovie(v), this.showLoading(!1), this.dispatchCustomEvent("flash:loaded", {
        manifest: v.manifest,
        scaleMode: this.getAttribute("scale-mode") || "showAll"
      });
      const p = Math.round(performance.now() - r);
      (d = s == null ? void 0 : s.track) == null || d.call(s, "swf_load", {
        movieId: ((h = v.manifest) == null ? void 0 : h.id) ?? f ?? "unknown",
        loadMs: p
      }), (y = s == null ? void 0 : s.trackVital) == null || y.call(s, "SWF_LOAD_MS", p);
    } catch (v) {
      this.showLoading(!1), this.renderError(v.message), this.dispatchCustomEvent("flash:error", { error: v }), (g = s == null ? void 0 : s.trackError) == null || g.call(s, v, "flash");
    }
  }
  extractFilename(c) {
    try {
      return new URL(c, document.baseURI).pathname.split("/").filter(Boolean).pop() || c;
    } catch {
      return c.split("/").filter(Boolean).pop() || c;
    }
  }
  updatePreloader(c, f, r) {
    if (this.overlayEl) {
      if (r > 0) {
        const s = Math.min(100, Math.round(f / r * 100));
        this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = `${s}%`;
      } else
        this.preloaderFillEl.classList.add("indeterminate"), this.preloaderFillEl.style.width = "";
      this.preloaderStatusEl.textContent = "Flash";
    }
  }
  async loadMovieAsset(c) {
    const f = new URL(c, document.baseURI).href, r = this.extractFilename(c);
    this.updatePreloader(r, 0, 0);
    try {
      const d = await fetch(f);
      if (!d.ok)
        throw new Error(`Failed to fetch "${c}" (HTTP ${d.status}).`);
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
      f
    ), h = s.default || s.FlashMovie || s.definition;
    if (!h || typeof h.mount != "function")
      throw new Error(`Movie module at "${c}" does not export a valid FlashMovieDefinition.`);
    return h;
  }
  mountMovie(c) {
    var h, d;
    const f = this.getAttribute("scale-mode") || "showAll", r = {
      ...c.manifest.defaultProps,
      ...this.collectProps()
    };
    !this.getAttribute("background") && !this.getAttribute("color") && (h = c.manifest.stage) != null && h.backgroundColor && (this.style.backgroundColor = c.manifest.stage.backgroundColor), !this.getAttribute("aspect-ratio") && ((d = c.manifest.stage) != null && d.aspectRatio) && (this.style.aspectRatio = c.manifest.stage.aspectRatio);
    const s = {
      container: this.canvasEl,
      shadowRoot: this.shadow,
      manifest: c.manifest,
      props: r,
      audioContext: this.getAudioContext(),
      scaleMode: f,
      onComplete: () => {
        this.dispatchCustomEvent("flash:complete", { id: c.manifest.id });
      },
      dispatchEvent: (y, g) => {
        this.dispatchCustomEvent(y, g);
      }
    };
    this.activeInstance = c.mount(s);
  }
  destroyActiveMovie() {
    if (this.activeInstance) {
      try {
        this.activeInstance.destroy();
      } catch (c) {
        console.error("[FlashPlayer] Error destroying active movie instance:", c);
      }
      this.activeInstance = null;
    }
    this.canvasEl && (this.canvasEl.innerHTML = ""), this.activeDefinition = null;
  }
  startLoadingAnimation() {
    var f;
    if (this.stopLoadingAnimation(), !this.overlayEl || typeof window < "u" && ((f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches))
      return;
    const c = this.overlayEl.querySelector(".flash-preloader-logo");
    !c || typeof c.animate != "function" || this.loadingAnimations.push(
      c.animate(
        [
          { transform: "scale(0.94)", opacity: 0.78 },
          { transform: "scale(1.06)", opacity: 1 },
          { transform: "scale(0.94)", opacity: 0.78 }
        ],
        {
          duration: 1100,
          iterations: 1 / 0,
          easing: "ease-in-out"
        }
      )
    );
  }
  stopLoadingAnimation() {
    this.loadingAnimations.forEach((c) => {
      try {
        c.cancel();
      } catch {
      }
    }), this.loadingAnimations = [];
  }
  showLoading(c) {
    this.overlayEl && (c ? (this.overlayEl.classList.remove("hidden"), this.startLoadingAnimation()) : (this.overlayEl.classList.add("hidden"), this.stopLoadingAnimation()));
  }
  renderError(c) {
    this.canvasEl && (this.canvasEl.innerHTML = `
      <div class="flash-error-banner" role="alert">
        <strong>Flash Player Error</strong><br />
        <span>${c}</span>
      </div>
    `);
  }
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const c = window.AudioContext || window.webkitAudioContext;
      c && (this.audioCtx = new c());
    }
    return this.audioCtx;
  }
  dispatchCustomEvent(c, f) {
    this.dispatchEvent(
      new CustomEvent(c, {
        bubbles: !0,
        composed: !0,
        detail: f
      })
    );
  }
}
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", n1);
typeof globalThis < "u" && (globalThis.__MODERN_FLASH_RUNTIME__ = {
  React: ap,
  ReactJSXRuntime: cp,
  ReactDOM: op,
  ReactDOMClient: yp,
  gsap: l1
});
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", n1);
export {
  wS as FlashPlayerAPI,
  n1 as FlashPlayerElement,
  zi as FlashRegistry,
  wS as default
};
