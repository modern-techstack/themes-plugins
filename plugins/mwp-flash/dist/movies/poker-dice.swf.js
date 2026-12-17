var Y8 = Object.defineProperty;
var q8 = (c, i, l) => i in c ? Y8(c, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : c[i] = l;
var $n = (c, i, l) => q8(c, typeof i != "symbol" ? i + "" : i, l);
function Z1(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var f1 = { exports: {} }, ze = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dd;
function V8() {
  if (Dd) return ze;
  Dd = 1;
  var c = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), T = Symbol.iterator;
  function z(w) {
    return w === null || typeof w != "object" ? null : (w = T && w[T] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, A = Object.assign, k = {};
  function F(w, X, de) {
    this.props = w, this.context = X, this.refs = k, this.updater = de || S;
  }
  F.prototype.isReactComponent = {}, F.prototype.setState = function(w, X) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, X, "setState");
  }, F.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function D() {
  }
  D.prototype = F.prototype;
  function G(w, X, de) {
    this.props = w, this.context = X, this.refs = k, this.updater = de || S;
  }
  var Q = G.prototype = new D();
  Q.constructor = G, A(Q, F.prototype), Q.isPureReactComponent = !0;
  var Z = Array.isArray;
  function U() {
  }
  var H = { H: null, A: null, T: null, S: null }, V = Object.prototype.hasOwnProperty;
  function W(w, X, de) {
    var ce = de.ref;
    return {
      $$typeof: c,
      type: w,
      key: X,
      ref: ce !== void 0 ? ce : null,
      props: de
    };
  }
  function le(w, X) {
    return W(w.type, X, w.props);
  }
  function fe(w) {
    return typeof w == "object" && w !== null && w.$$typeof === c;
  }
  function pe(w) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(de) {
      return X[de];
    });
  }
  var ie = /\/+/g;
  function oe(w, X) {
    return typeof w == "object" && w !== null && w.key != null ? pe("" + w.key) : X.toString(36);
  }
  function K(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(U, U) : (w.status = "pending", w.then(
          function(X) {
            w.status === "pending" && (w.status = "fulfilled", w.value = X);
          },
          function(X) {
            w.status === "pending" && (w.status = "rejected", w.reason = X);
          }
        )), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function I(w, X, de, ce, ue) {
    var Se = typeof w;
    (Se === "undefined" || Se === "boolean") && (w = null);
    var we = !1;
    if (w === null) we = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          we = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case c:
            case i:
              we = !0;
              break;
            case p:
              return we = w._init, I(
                we(w._payload),
                X,
                de,
                ce,
                ue
              );
          }
      }
    if (we)
      return ue = ue(w), we = ce === "" ? "." + oe(w, 0) : ce, Z(ue) ? (de = "", we != null && (de = we.replace(ie, "$&/") + "/"), I(ue, X, de, "", function(Je) {
        return Je;
      })) : ue != null && (fe(ue) && (ue = le(
        ue,
        de + (ue.key == null || w && w.key === ue.key ? "" : ("" + ue.key).replace(
          ie,
          "$&/"
        ) + "/") + we
      )), X.push(ue)), 1;
    we = 0;
    var te = ce === "" ? "." : ce + ":";
    if (Z(w))
      for (var he = 0; he < w.length; he++)
        ce = w[he], Se = te + oe(ce, he), we += I(
          ce,
          X,
          de,
          Se,
          ue
        );
    else if (he = z(w), typeof he == "function")
      for (w = he.call(w), he = 0; !(ce = w.next()).done; )
        ce = ce.value, Se = te + oe(ce, he++), we += I(
          ce,
          X,
          de,
          Se,
          ue
        );
    else if (Se === "object") {
      if (typeof w.then == "function")
        return I(
          K(w),
          X,
          de,
          ce,
          ue
        );
      throw X = String(w), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return we;
  }
  function $(w, X, de) {
    if (w == null) return w;
    var ce = [], ue = 0;
    return I(w, ce, "", "", function(Se) {
      return X.call(de, Se, ue++);
    }), ce;
  }
  function re(w) {
    if (w._status === -1) {
      var X = w._result, de = X();
      de.then(
        function(ce) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ce, de.status === void 0 && (de.status = "fulfilled", de.value = ce));
        },
        function(ce) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ce, de.status === void 0 && (de.status = "rejected", de.reason = ce));
        }
      ), w._status === -1 && (w._status = 0, w._result = de);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var Ce = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
        error: w
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  };
  function rt(w) {
    var X = H.T, de = {};
    de.types = X !== null ? X.types : null, H.T = de;
    try {
      var ce = w(), ue = H.S;
      ue !== null && ue(de, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(U, Ce);
    } catch (Se) {
      Ce(Se);
    } finally {
      X !== null && de.types !== null && (X.types = de.types), H.T = X;
    }
  }
  function mt(w) {
    var X = H.T;
    if (X !== null) {
      var de = X.types;
      de === null ? X.types = [w] : de.indexOf(w) === -1 && de.push(w);
    } else rt(mt.bind(null, w));
  }
  var Rt = {
    map: $,
    forEach: function(w, X, de) {
      $(
        w,
        function() {
          X.apply(this, arguments);
        },
        de
      );
    },
    count: function(w) {
      var X = 0;
      return $(w, function() {
        X++;
      }), X;
    },
    toArray: function(w) {
      return $(w, function(X) {
        return X;
      }) || [];
    },
    only: function(w) {
      if (!fe(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return ze.Activity = v, ze.Children = Rt, ze.Component = F, ze.Fragment = l, ze.Profiler = o, ze.PureComponent = G, ze.StrictMode = r, ze.Suspense = g, ze.ViewTransition = b, ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, ze.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return H.H.useMemoCache(w);
    }
  }, ze.addTransitionType = mt, ze.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, ze.cacheSignal = function() {
    return null;
  }, ze.cloneElement = function(w, X, de) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var ce = A({}, w.props), ue = w.key;
    if (X != null)
      for (Se in X.key !== void 0 && (ue = "" + X.key), X)
        !V.call(X, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && X.ref === void 0 || (ce[Se] = X[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) ce.children = de;
    else if (1 < Se) {
      for (var we = Array(Se), te = 0; te < Se; te++)
        we[te] = arguments[te + 2];
      ce.children = we;
    }
    return W(w.type, ue, ce);
  }, ze.createContext = function(w) {
    return w = {
      $$typeof: d,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: f,
      _context: w
    }, w;
  }, ze.createElement = function(w, X, de) {
    var ce, ue = {}, Se = null;
    if (X != null)
      for (ce in X.key !== void 0 && (Se = "" + X.key), X)
        V.call(X, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (ue[ce] = X[ce]);
    var we = arguments.length - 2;
    if (we === 1) ue.children = de;
    else if (1 < we) {
      for (var te = Array(we), he = 0; he < we; he++)
        te[he] = arguments[he + 2];
      ue.children = te;
    }
    if (w && w.defaultProps)
      for (ce in we = w.defaultProps, we)
        ue[ce] === void 0 && (ue[ce] = we[ce]);
    return W(w, Se, ue);
  }, ze.createRef = function() {
    return { current: null };
  }, ze.forwardRef = function(w) {
    return { $$typeof: h, render: w };
  }, ze.isValidElement = fe, ze.lazy = function(w) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: w },
      _init: re
    };
  }, ze.memo = function(w, X) {
    return {
      $$typeof: y,
      type: w,
      compare: X === void 0 ? null : X
    };
  }, ze.startTransition = rt, ze.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, ze.use = function(w) {
    return H.H.use(w);
  }, ze.useActionState = function(w, X, de) {
    return H.H.useActionState(w, X, de);
  }, ze.useCallback = function(w, X) {
    return H.H.useCallback(w, X);
  }, ze.useContext = function(w) {
    return H.H.useContext(w);
  }, ze.useDebugValue = function() {
  }, ze.useDeferredValue = function(w, X) {
    return H.H.useDeferredValue(w, X);
  }, ze.useEffect = function(w, X) {
    return H.H.useEffect(w, X);
  }, ze.useEffectEvent = function(w) {
    return H.H.useEffectEvent(w);
  }, ze.useId = function() {
    return H.H.useId();
  }, ze.useImperativeHandle = function(w, X, de) {
    return H.H.useImperativeHandle(w, X, de);
  }, ze.useInsertionEffect = function(w, X) {
    return H.H.useInsertionEffect(w, X);
  }, ze.useLayoutEffect = function(w, X) {
    return H.H.useLayoutEffect(w, X);
  }, ze.useMemo = function(w, X) {
    return H.H.useMemo(w, X);
  }, ze.useOptimistic = function(w, X) {
    return H.H.useOptimistic(w, X);
  }, ze.useReducer = function(w, X, de) {
    return H.H.useReducer(w, X, de);
  }, ze.useRef = function(w) {
    return H.H.useRef(w);
  }, ze.useState = function(w) {
    return H.H.useState(w);
  }, ze.useSyncExternalStore = function(w, X, de) {
    return H.H.useSyncExternalStore(
      w,
      X,
      de
    );
  }, ze.useTransition = function() {
    return H.H.useTransition();
  }, ze.version = "19.3.1", ze;
}
var Nd;
function J1() {
  return Nd || (Nd = 1, f1.exports = V8()), f1.exports;
}
var O = J1();
const G8 = /* @__PURE__ */ Z1(O);
var d1 = { exports: {} }, pu = {}, m1 = { exports: {} }, h1 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kd;
function K8() {
  return kd || (kd = 1, (function(c) {
    function i(K, I) {
      var $ = K.length;
      K.push(I);
      e: for (; 0 < $; ) {
        var re = $ - 1 >>> 1, Ce = K[re];
        if (0 < o(Ce, I))
          K[re] = I, K[$] = Ce, $ = re;
        else break e;
      }
    }
    function l(K) {
      return K.length === 0 ? null : K[0];
    }
    function r(K) {
      if (K.length === 0) return null;
      var I = K[0], $ = K.pop();
      if ($ !== I) {
        K[0] = $;
        e: for (var re = 0, Ce = K.length, rt = Ce >>> 1; re < rt; ) {
          var mt = 2 * (re + 1) - 1, Rt = K[mt], w = mt + 1, X = K[w];
          if (0 > o(Rt, $))
            w < Ce && 0 > o(X, Rt) ? (K[re] = X, K[w] = $, re = w) : (K[re] = Rt, K[mt] = $, re = mt);
          else if (w < Ce && 0 > o(X, $))
            K[re] = X, K[w] = $, re = w;
          else break e;
        }
      }
      return I;
    }
    function o(K, I) {
      var $ = K.sortIndex - I.sortIndex;
      return $ !== 0 ? $ : K.id - I.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      c.unstable_now = function() {
        return d.now() - h;
      };
    }
    var g = [], y = [], p = 1, v = null, b = 3, T = !1, z = !1, S = !1, A = !1, k = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function G(K) {
      for (var I = l(y); I !== null; ) {
        if (I.callback === null) r(y);
        else if (I.startTime <= K)
          r(y), I.sortIndex = I.expirationTime, i(g, I);
        else break;
        I = l(y);
      }
    }
    function Q(K) {
      if (S = !1, G(K), !z)
        if (l(g) !== null)
          z = !0, Z || (Z = !0, fe());
        else {
          var I = l(y);
          I !== null && oe(Q, I.startTime - K);
        }
    }
    var Z = !1, U = -1, H = 5, V = -1;
    function W() {
      return A ? !0 : !(c.unstable_now() - V < H);
    }
    function le() {
      if (A = !1, Z) {
        var K = c.unstable_now();
        V = K;
        var I = !0;
        try {
          e: {
            z = !1, S && (S = !1, F(U), U = -1), T = !0;
            var $ = b;
            try {
              t: {
                for (G(K), v = l(g); v !== null && !(v.expirationTime > K && W()); ) {
                  var re = v.callback;
                  if (typeof re == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var Ce = re(
                      v.expirationTime <= K
                    );
                    if (K = c.unstable_now(), typeof Ce == "function") {
                      v.callback = Ce, G(K), I = !0;
                      break t;
                    }
                    v === l(g) && r(g), G(K);
                  } else r(g);
                  v = l(g);
                }
                if (v !== null) I = !0;
                else {
                  var rt = l(y);
                  rt !== null && oe(
                    Q,
                    rt.startTime - K
                  ), I = !1;
                }
              }
              break e;
            } finally {
              v = null, b = $, T = !1;
            }
            I = void 0;
          }
        } finally {
          I ? fe() : Z = !1;
        }
      }
    }
    var fe;
    if (typeof D == "function")
      fe = function() {
        D(le);
      };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), ie = pe.port2;
      pe.port1.onmessage = le, fe = function() {
        ie.postMessage(null);
      };
    } else
      fe = function() {
        k(le, 0);
      };
    function oe(K, I) {
      U = k(function() {
        K(c.unstable_now());
      }, I);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, c.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < K ? Math.floor(1e3 / K) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, c.unstable_next = function(K) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = b;
      }
      var $ = b;
      b = I;
      try {
        return K();
      } finally {
        b = $;
      }
    }, c.unstable_requestPaint = function() {
      A = !0;
    }, c.unstable_runWithPriority = function(K, I) {
      switch (K) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          K = 3;
      }
      var $ = b;
      b = K;
      try {
        return I();
      } finally {
        b = $;
      }
    }, c.unstable_scheduleCallback = function(K, I, $) {
      var re = c.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? re + $ : re) : $ = re, K) {
        case 1:
          var Ce = -1;
          break;
        case 2:
          Ce = 250;
          break;
        case 5:
          Ce = 1073741823;
          break;
        case 4:
          Ce = 1e4;
          break;
        default:
          Ce = 5e3;
      }
      return Ce = $ + Ce, K = {
        id: p++,
        callback: I,
        priorityLevel: K,
        startTime: $,
        expirationTime: Ce,
        sortIndex: -1
      }, $ > re ? (K.sortIndex = $, i(y, K), l(g) === null && K === l(y) && (S ? (F(U), U = -1) : S = !0, oe(Q, $ - re))) : (K.sortIndex = Ce, i(g, K), z || T || (z = !0, Z || (Z = !0, fe()))), K;
    }, c.unstable_shouldYield = W, c.unstable_wrapCallback = function(K) {
      var I = b;
      return function() {
        var $ = b;
        b = I;
        try {
          return K.apply(this, arguments);
        } finally {
          b = $;
        }
      };
    };
  })(h1)), h1;
}
var Fd;
function X8() {
  return Fd || (Fd = 1, m1.exports = K8()), m1.exports;
}
var p1 = { exports: {} }, Zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ud;
function Z8() {
  if (Ud) return Zt;
  Ud = 1;
  var c = J1();
  function i(p) {
    var v = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + p + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var r = {
    d: {
      f: l,
      r: function() {
        throw Error(i(522));
      },
      D: l,
      C: l,
      L: l,
      m: l,
      X: l,
      S: l,
      M: l
    },
    p: 0,
    findDOMNode: null
  }, o = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function h(p, v, b) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: T == null ? null : T === d ? d : "" + T,
      children: p,
      containerInfo: v,
      implementation: b
    };
  }
  var g = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, v) {
    if (p === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Zt.browser = function(p) {
    return { $$typeof: f, _reason: p };
  }, Zt.createPortal = function(p, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return h(p, v, null, b);
  }, Zt.flushSync = function(p) {
    var v = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, p) return p();
    } finally {
      g.T = v, r.p = b, r.d.f();
    }
  }, Zt.preconnect = function(p, v) {
    typeof p == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(p, v));
  }, Zt.prefetchDNS = function(p) {
    typeof p == "string" && r.d.D(p);
  }, Zt.preinit = function(p, v) {
    if (typeof p == "string" && v && typeof v.as == "string") {
      var b = v.as, T = y(b, v.crossOrigin), z = typeof v.integrity == "string" ? v.integrity : void 0, S = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? r.d.S(
        p,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: T,
          integrity: z,
          fetchPriority: S
        }
      ) : b === "script" && r.d.X(p, {
        crossOrigin: T,
        integrity: z,
        fetchPriority: S,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Zt.preinitModule = function(p, v) {
    if (typeof p == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(p, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(p);
  }, Zt.preload = function(p, v) {
    if (typeof p == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, T = y(b, v.crossOrigin);
      r.d.L(p, b, {
        crossOrigin: T,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, Zt.preloadModule = function(p, v) {
    if (typeof p == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        r.d.m(p, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(p);
  }, Zt.requestFormReset = function(p) {
    r.d.r(p);
  }, Zt.unstable_batchedUpdates = function(p, v) {
    return p(v);
  }, Zt.useFormState = function(p, v, b) {
    return g.H.useFormState(p, v, b);
  }, Zt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Zt.version = "19.3.1", Zt;
}
var Hd;
function E5() {
  if (Hd) return p1.exports;
  Hd = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), p1.exports = Z8(), p1.exports;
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
var Qd;
function J8() {
  if (Qd) return pu;
  Qd = 1;
  var c = X8(), i = J1(), l = E5();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var u = n.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === n) return g(u), e;
          if (s === a) return g(u), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = u, a = s;
      else {
        for (var m = !1, x = u.child; x; ) {
          if (x === n) {
            m = !0, n = u, a = s;
            break;
          }
          if (x === a) {
            m = !0, a = u, n = s;
            break;
          }
          x = x.sibling;
        }
        if (!m) {
          for (x = s.child; x; ) {
            if (x === n) {
              m = !0, n = s, a = u;
              break;
            }
            if (x === a) {
              m = !0, a = s, n = u;
              break;
            }
            x = x.sibling;
          }
          if (!m) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function p(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = p(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, u, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, u, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        u,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function T(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function z(e) {
    var t = [null, null], n = b(e);
    return n === null || S(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function S(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && S(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function A(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var k = null, F = null;
  function D(e, t, n) {
    return e === n ? !0 : e === t ? (k = e, !0) : !1;
  }
  function G(e, t, n) {
    return e === n ? (F = e, !1) : e === t ? (F !== null && (k = e), !0) : !1;
  }
  function Q(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, n) {
    for (var a = 0, u = e; u; u = n(u)) a++;
    u = 0;
    for (var s = t; s; s = n(s)) u++;
    for (; 0 < a - u; ) e = n(e), a--;
    for (; 0 < u - a; ) t = n(t), u--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var U = Object.assign, H = Symbol.for("react.element"), V = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), le = Symbol.for("react.fragment"), fe = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), oe = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), Ce = Symbol.for("react.lazy"), rt = Symbol.for("react.activity"), mt = Symbol.for("react.legacy_hidden"), Rt = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), de = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = de && e[de] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ue = Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ue ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case pe:
        return "Profiler";
      case fe:
        return "StrictMode";
      case I:
        return "Suspense";
      case $:
        return "SuspenseList";
      case rt:
        return "Activity";
      case w:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case oe:
          return e.displayName || "Context";
        case ie:
          return (e._context.displayName || "Context") + ".Consumer";
        case K:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case re:
          return t = e.displayName || null, t !== null ? t : Se(e.type) || "Memo";
        case Ce:
          t = e._payload, e = e._init;
          try {
            return Se(e(t));
          } catch {
          }
      }
    return null;
  }
  var we = Array.isArray, te = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Je = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Mt = [], Wt = -1;
  function ut(e) {
    return { current: e };
  }
  function je(e) {
    0 > Wt || (e.current = Mt[Wt], Mt[Wt] = null, Wt--);
  }
  function Le(e, t) {
    Wt++, Mt[Wt] = e.current, e.current = t;
  }
  var Ve = ut(null), at = ut(null), st = ut(null), Ut = ut(null);
  function $t(e, t) {
    switch (Le(st, t), Le(at, e), Le(Ve, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? V3(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = V3(t), e = G3(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    je(Ve), Le(Ve, e);
  }
  function Ht() {
    je(Ve), je(at), je(st);
  }
  function Yn(e) {
    var t = e.memoizedState;
    t !== null && (ur._currentValue = t.memoizedState, Le(Ut, e)), t = Ve.current;
    var n = G3(t, e.type);
    t !== n && (Le(at, e), Le(Ve, n));
  }
  function na(e) {
    at.current === e && (je(Ve), je(at)), Ut.current === e && (je(Ut), ur._currentValue = Je);
  }
  var Sn, aa;
  function nn(e) {
    if (Sn === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Sn = t && t[1] || "", aa = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Sn + e + aa;
  }
  var ca = !1;
  function Ba(e, t) {
    if (!e || ca) return "";
    ca = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (P) {
                  var B = P;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (P) {
                  B = P;
                }
                q = !1;
                try {
                  var L = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), q = !0, new e();
                } finally {
                  q && (L !== void 0 ? Object.defineProperty(e.prototype, "props", L) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (P) {
                B = P;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (P) {
            if (P && B && typeof P.stack == "string")
              return [P.stack, B.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = a.DetermineComponentFrameRoot(), m = s[0], x = s[1];
      if (m && x) {
        var C = m.split(`
`), M = x.split(`
`);
        for (u = a = 0; a < C.length && !C[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < M.length && !M[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === C.length || u === M.length)
          for (a = C.length - 1, u = M.length - 1; 1 <= a && 0 <= u && C[a] !== M[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (C[a] !== M[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || C[a] !== M[u]) {
                  var N = `
` + C[a].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ca = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? nn(n) : "";
  }
  function Ra(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return nn(e.type);
      case 16:
        return nn("Lazy");
      case 13:
        return e.child !== t && t !== null ? nn("Suspense Fallback") : nn("Suspense");
      case 19:
        return nn("SuspenseList");
      case 0:
      case 15:
        return Ba(e.type, !1);
      case 11:
        return Ba(e.type.render, !1);
      case 1:
        return Ba(e.type, !0);
      case 31:
        return nn("Activity");
      case 30:
        return nn("ViewTransition");
      default:
        return "";
    }
  }
  function an(e) {
    try {
      var t = "", n = null;
      do
        t += Ra(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var fa = Object.prototype.hasOwnProperty, Ma = c.unstable_scheduleCallback, Cn = c.unstable_cancelCallback, ve = c.unstable_shouldYield, me = c.unstable_requestPaint, ne = c.unstable_now, Qe = c.unstable_getCurrentPriorityLevel, J = c.unstable_ImmediatePriority, ee = c.unstable_UserBlockingPriority, _e = c.unstable_NormalPriority, Te = c.unstable_LowPriority, De = c.unstable_IdlePriority, Ie = c.log, ln = c.unstable_setDisableYieldValue, da = null, jt = null;
  function Tn(e) {
    if (typeof Ie == "function" && ln(e), jt && typeof jt.setStrictMode == "function")
      try {
        jt.setStrictMode(da, e);
      } catch {
      }
  }
  var Qt = Math.clz32 ? Math.clz32 : Ns, _l = Math.log, Sr = Math.LN2;
  function Ns(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_l(e) / Sr | 0) | 0;
  }
  var xl = 256, $a = 262144, Li = 4194304;
  function ma(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function Di(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var u = 0, s = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var x = a & 134217727;
    return x !== 0 ? (a = x & ~s, a !== 0 ? u = ma(a) : (m &= x, m !== 0 ? u = ma(m) : n || (n = x & ~e, n !== 0 && (u = ma(n))))) : (x = a & ~s, x !== 0 ? u = ma(x) : m !== 0 ? u = ma(m) : n || (n = a & ~e, n !== 0 && (u = ma(n)))), u === 0 ? 0 : t !== 0 && t !== u && (t & s) === 0 && (s = u & -u, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : u;
  }
  function Cr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function p2(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Qt(n), u = 1 << a;
        t |= e[a], n &= ~u;
      }
    return t;
  }
  function nm(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function g2() {
    var e = Li;
    return Li <<= 1, (Li & 62914560) === 0 && (Li = 4194304), e;
  }
  function ks(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Tr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function am(e, t, n, a, u, s) {
    var m = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, C = e.expirationTimes, M = e.hiddenUpdates;
    for (n = m & ~n; 0 < n; ) {
      var N = 31 - Qt(n), q = 1 << N;
      x[N] = 0, C[N] = -1;
      var B = M[N];
      if (B !== null)
        for (M[N] = null, N = 0; N < B.length; N++) {
          var L = B[N];
          L !== null && (L.lane &= -536870913);
        }
      n &= ~q;
    }
    a !== 0 && y2(e, a, 0), s !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function y2(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Qt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function v2(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Qt(n), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), n &= ~u;
    }
  }
  function _2(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Fs(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Fs(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Us(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function x2() {
    var e = he.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ed(e.type));
  }
  function b2(e, t) {
    var n = he.p;
    try {
      return he.p = e, t();
    } finally {
      he.p = n;
    }
  }
  var Oa = Math.random().toString(36).slice(2), Yt = "__reactFiber$" + Oa, cn = "__reactProps$" + Oa, bl = "__reactContainer$" + Oa, S2 = "__reactEvents$" + Oa, im = "__reactListeners$" + Oa, lm = "__reactHandles$" + Oa, C2 = "__reactResources$" + Oa, wr = "__reactMarker$" + Oa, Qu = "__reactLoad$" + Oa;
  function Yu(e) {
    delete e[Yt], delete e[cn], delete e[im], delete e[lm];
  }
  function Ni(e) {
    var t;
    if (t = e[Yt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bl] || n[Yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = sd(e); e !== null; ) {
            if (n = e[Yt]) return n;
            e = sd(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Sl(e) {
    if (e = e[Yt] || e[bl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function zr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Cl(e) {
    var t = e[C2];
    return t || (t = e[C2] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Lt(e) {
    e[wr] = !0;
  }
  function T2(e) {
    e[Qu] = void 0;
  }
  var w2 = /* @__PURE__ */ new Set(), z2 = {};
  function ki(e, t) {
    Tl(e, t), Tl(e + "Capture", t);
  }
  function Tl(e, t) {
    for (z2[e] = t, e = 0; e < t.length; e++)
      w2.add(t[e]);
  }
  var rm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), A2 = {}, E2 = {};
  function um(e) {
    return fa.call(E2, e) ? !0 : fa.call(A2, e) ? !1 : rm.test(e) ? E2[e] = !0 : (A2[e] = !0, !1);
  }
  var Ye = !1;
  function B2() {
    var e = Ye;
    return Ye = !1, e;
  }
  function qu(e, t, n) {
    if (um(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function Vu(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function ja(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function wn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function R2(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function sm(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, s = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          n = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(m) {
          n = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Hs(e) {
    if (!e._valueTracker) {
      var t = R2(e) ? "checked" : "value";
      e._valueTracker = sm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function M2(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = R2(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var om = /[\n"\\]/g;
  function qn(e) {
    return e.replace(
      om,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qs(e, t, n, a, u, s, m, x) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + wn(t)) : e.value !== "" + wn(t) && (e.value = "" + wn(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? Ys(e, wn(e.value)) : Ys(e, wn(t)) : n != null ? Ys(e, wn(n)) : a != null && e.removeAttribute("value"), u == null && s != null && (e.defaultChecked = !!s), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + wn(x) : e.removeAttribute("name");
  }
  function O2(e, t, n, a, u, s, m, x) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Hs(e);
        return;
      }
      n = n != null ? "" + wn(n) : "", t = t != null ? "" + wn(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = x ? e.checked : !!a, e.defaultChecked = !!a, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Hs(e);
  }
  function Ys(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function wl(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < n.length; u++)
        t["$" + n[u]] = !0;
      for (n = 0; n < e.length; n++)
        u = t.hasOwnProperty("$" + e[n].value), e[n].selected !== u && (e[n].selected = u), u && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + wn(n), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === n) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function j2(e, t, n) {
    if (t != null && (t = "" + wn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + wn(n) : "";
  }
  function L2(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (we(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = wn(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Hs(e);
  }
  function zl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var cm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function D2(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cm.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function N2(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ye = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && n[u] !== a && (D2(e, u, a), Ye = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && D2(e, s, t[s]);
  }
  function qs(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var fm = /* @__PURE__ */ new Map([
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
  ]), dm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Gu(e) {
    return dm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ha() {
  }
  var Vs = null;
  function Gs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Al = null, El = null;
  function k2(e) {
    var t = Sl(e);
    if (t && (e = t.stateNode)) {
      var n = e[cn] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Qs(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + qn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var u = a[cn] || null;
                if (!u) throw Error(r(90));
                Qs(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && M2(a);
          }
          break e;
        case "textarea":
          j2(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && wl(e, !!n.multiple, t, !1);
      }
    }
  }
  var Ks = !1;
  function F2(e, t, n) {
    if (Ks) return e(t, n);
    Ks = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ks = !1, (Al !== null || El !== null) && (G0(), Al && (t = Al, e = El, El = Al = null, k2(t), e)))
        for (t = 0; t < e.length; t++) k2(e[t]);
    }
  }
  function Ar(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[cn] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        r(231, t, typeof n)
      );
    return n;
  }
  var La = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Xs = !1;
  if (La)
    try {
      var Er = {};
      Object.defineProperty(Er, "passive", {
        get: function() {
          Xs = !0;
        }
      }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
    } catch {
      Xs = !1;
    }
  var Pa = null, Zs = null, Ku = null;
  function U2() {
    if (Ku) return Ku;
    var e, t = Zs, n = t.length, a, u = "value" in Pa ? Pa.value : Pa.textContent, s = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var m = n - e;
    for (a = 1; a <= m && t[n - a] === u[s - a]; a++) ;
    return Ku = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Xu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Zu() {
    return !0;
  }
  function H2() {
    return !1;
  }
  function rn(e) {
    function t(n, a, u, s, m) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(s) : s[x]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Zu : H2, this.isPropagationStopped = H2, this;
    }
    return U(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Zu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Zu);
      },
      persist: function() {
      },
      isPersistent: Zu
    }), t;
  }
  var ei = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ju = rn(ei), Br = U({}, ei, { view: 0, detail: 0 }), mm = rn(Br), Js, Is, Rr, Iu = U({}, Br, {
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
    getModifierState: $s,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Rr && (Rr && e.type === "mousemove" ? (Js = e.screenX - Rr.screenX, Is = e.screenY - Rr.screenY) : Is = Js = 0, Rr = e), Js);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Is;
    }
  }), Q2 = rn(Iu), hm = U({}, Iu, { dataTransfer: 0 }), pm = rn(hm), gm = U({}, Br, { relatedTarget: 0 }), Ws = rn(gm), ym = U({}, ei, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), vm = rn(ym), _m = U({}, ei, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), xm = rn(_m), bm = U({}, ei, { data: 0 }), Y2 = rn(bm), Sm = {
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
  }, Cm = {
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
  }, Tm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function wm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Tm[e]) ? !!t[e] : !1;
  }
  function $s() {
    return wm;
  }
  var zm = U({}, Br, {
    key: function(e) {
      if (e.key) {
        var t = Sm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Xu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Cm[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: $s,
    charCode: function(e) {
      return e.type === "keypress" ? Xu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Xu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Am = rn(zm), Em = U({}, Iu, {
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
  }), q2 = rn(Em), Bm = U({}, ei, { submitter: 0 }), Rm = rn(Bm), Mm = U({}, Br, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $s
  }), Om = rn(Mm), jm = U({}, ei, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Lm = rn(jm), Dm = U({}, Iu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Nm = rn(Dm), km = U({}, ei, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Fm = rn(km), Um = [9, 13, 27, 32], Ps = La && "CompositionEvent" in window, Mr = null;
  La && "documentMode" in document && (Mr = document.documentMode);
  var Hm = La && "TextEvent" in window && !Mr, V2 = La && (!Ps || Mr && 8 < Mr && 11 >= Mr), G2 = " ", K2 = !1;
  function X2(e, t) {
    switch (e) {
      case "keyup":
        return Um.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Z2(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Bl = !1;
  function Qm(e, t) {
    switch (e) {
      case "compositionend":
        return Z2(t);
      case "keypress":
        return t.which !== 32 ? null : (K2 = !0, G2);
      case "textInput":
        return e = t.data, e === G2 && K2 ? null : e;
      default:
        return null;
    }
  }
  function Ym(e, t) {
    if (Bl)
      return e === "compositionend" || !Ps && X2(e, t) ? (e = U2(), Ku = Zs = Pa = null, Bl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return V2 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var qm = {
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
  function J2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!qm[e.type] : t === "textarea";
  }
  function I2(e, t, n, a) {
    Al ? El ? El.push(a) : El = [a] : Al = a, t = W0(t, "onChange"), 0 < t.length && (n = new Ju(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Or = null, jr = null;
  function Vm(e) {
    F3(e, 0);
  }
  function Wu(e) {
    var t = zr(e);
    if (M2(t)) return e;
  }
  function W2(e, t) {
    if (e === "change") return t;
  }
  var $2 = !1;
  if (La) {
    var eo;
    if (La) {
      var to = "oninput" in document;
      if (!to) {
        var P2 = document.createElement("div");
        P2.setAttribute("oninput", "return;"), to = typeof P2.oninput == "function";
      }
      eo = to;
    } else eo = !1;
    $2 = eo && (!document.documentMode || 9 < document.documentMode);
  }
  function ef() {
    Or && (Or.detachEvent("onpropertychange", tf), jr = Or = null);
  }
  function tf(e) {
    if (e.propertyName === "value" && Wu(jr)) {
      var t = [];
      I2(
        t,
        jr,
        e,
        Gs(e)
      ), F2(Vm, t);
    }
  }
  function Gm(e, t, n) {
    e === "focusin" ? (ef(), Or = t, jr = n, Or.attachEvent("onpropertychange", tf)) : e === "focusout" && ef();
  }
  function Km(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Wu(jr);
  }
  function Xm(e, t) {
    if (e === "click") return Wu(t);
  }
  function Zm(e, t) {
    if (e === "input" || e === "change")
      return Wu(t);
  }
  function Jm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zn = typeof Object.is == "function" ? Object.is : Jm;
  function Lr(e, t) {
    if (zn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!fa.call(t, u) || !zn(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function no(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function nf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function af(e, t) {
    var n = nf(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = nf(n);
    }
  }
  function lf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function rf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = no(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = no(e.document);
    }
    return t;
  }
  function ao(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Im = La && "documentMode" in document && 11 >= document.documentMode, Rl = null, io = null, Dr = null, lo = !1;
  function uf(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    lo || Rl == null || Rl !== no(a) || (a = Rl, "selectionStart" in a && ao(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Dr && Lr(Dr, a) || (Dr = a, a = W0(io, "onSelect"), 0 < a.length && (t = new Ju(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Rl)));
  }
  function Fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ml = {
    animationend: Fi("Animation", "AnimationEnd"),
    animationiteration: Fi("Animation", "AnimationIteration"),
    animationstart: Fi("Animation", "AnimationStart"),
    transitionrun: Fi("Transition", "TransitionRun"),
    transitionstart: Fi("Transition", "TransitionStart"),
    transitioncancel: Fi("Transition", "TransitionCancel"),
    transitionend: Fi("Transition", "TransitionEnd")
  }, ro = {}, sf = {};
  La && (sf = document.createElement("div").style, "AnimationEvent" in window || (delete Ml.animationend.animation, delete Ml.animationiteration.animation, delete Ml.animationstart.animation), "TransitionEvent" in window || delete Ml.transitionend.transition);
  function Ui(e) {
    if (ro[e]) return ro[e];
    if (!Ml[e]) return e;
    var t = Ml[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in sf)
        return ro[e] = t[n];
    return e;
  }
  var of = Ui("animationend"), cf = Ui("animationiteration"), ff = Ui("animationstart"), Wm = Ui("transitionrun"), $m = Ui("transitionstart"), Pm = Ui("transitioncancel"), df = Ui("transitionend"), mf = /* @__PURE__ */ new Map(), uo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  uo.push("scrollEnd");
  function ia(e, t) {
    mf.set(e, t), ki(t, [e]);
  }
  var eh = 0;
  function Da(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = sa.identifierPrefix;
    var n = eh++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function hf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Wl;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = e[n[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function Na(e, t) {
    return e = hf(e), t = hf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var $u = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Vn = [], Ol = 0, so = 0;
  function Pu() {
    for (var e = Ol, t = so = Ol = 0; t < e; ) {
      var n = Vn[t];
      Vn[t++] = null;
      var a = Vn[t];
      Vn[t++] = null;
      var u = Vn[t];
      Vn[t++] = null;
      var s = Vn[t];
      if (Vn[t++] = null, a !== null && u !== null) {
        var m = a.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), a.pending = u;
      }
      s !== 0 && pf(n, u, s);
    }
  }
  function e0(e, t, n, a) {
    Vn[Ol++] = e, Vn[Ol++] = t, Vn[Ol++] = n, Vn[Ol++] = a, so |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function oo(e, t, n, a) {
    return e0(e, t, n, a), t0(e);
  }
  function Hi(e, t) {
    return e0(e, null, null, t), t0(e);
  }
  function pf(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, s = e.return; s !== null; )
      s.childLanes |= n, a = s.alternate, a !== null && (a.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (u = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, u && t !== null && (u = 31 - Qt(n), e = s.hiddenUpdates, a = e[u], a === null ? e[u] = [t] : a.push(t), t.lane = n | 536870912), s) : null;
  }
  function t0(e) {
    if (50 < au)
      throw au = 0, V0 = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var jl = {};
  function th(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function fn(e, t, n, a) {
    return new th(e, t, n, a);
  }
  function co(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ka(e, t) {
    var n = e.alternate;
    return n === null ? (n = fn(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function gf(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function n0(e, t, n, a, u, s) {
    var m = 0;
    if (a = e, typeof a == "function") co(a) && (m = 1);
    else if (typeof a == "string")
      m = B8(
        e,
        n,
        Ve.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case rt:
          return e = fn(31, n, t, u), e.elementType = rt, e.lanes = s, e;
        case le:
          return Qi(n.children, u, s, t);
        case fe:
          m = 8, u |= 24;
          break;
        case pe:
          return e = fn(12, n, t, u | 2), e.elementType = pe, e.lanes = s, e;
        case I:
          return e = fn(13, n, t, u), e.elementType = I, e.lanes = s, e;
        case $:
          return e = fn(19, n, t, u), e.elementType = $, e.lanes = s, e;
        case mt:
        case w:
          return e = u | 32, e = fn(30, n, t, e), e.elementType = w, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case oe:
                m = 10;
                break e;
              case ie:
                m = 9;
                break e;
              case K:
                m = 11;
                break e;
              case re:
                m = 14;
                break e;
              case Ce:
                m = 16, a = null;
                break e;
            }
          m = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = fn(m, n, t, u), t.elementType = e, t.type = a, t.lanes = s, t;
  }
  function Qi(e, t, n, a) {
    return e = fn(7, e, a, t), e.lanes = n, e;
  }
  function fo(e, t, n) {
    return e = fn(6, e, null, t), e.lanes = n, e;
  }
  function yf(e) {
    var t = fn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function mo(e, t, n) {
    return t = fn(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var vf = /* @__PURE__ */ new WeakMap();
  function Gn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = vf.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: an(t)
      }, vf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: an(t)
    };
  }
  var Ll = [], Dl = 0, a0 = null, Nr = 0, Kn = [], Xn = 0, ti = null, pa = 1, ga = "";
  function Fa(e, t) {
    Ll[Dl++] = Nr, Ll[Dl++] = a0, a0 = e, Nr = t;
  }
  function _f(e, t, n) {
    Kn[Xn++] = pa, Kn[Xn++] = ga, Kn[Xn++] = ti, ti = e;
    var a = pa;
    e = ga;
    var u = 32 - Qt(a) - 1;
    a &= ~(1 << u), n += 1;
    var s = 32 - Qt(t) + u;
    if (30 < s) {
      var m = u - u % 5;
      s = (a & (1 << m) - 1).toString(32), a >>= m, u -= m, pa = 1 << 32 - Qt(t) + u | n << u | a, ga = s + e;
    } else
      pa = 1 << s | n << u | a, ga = e;
  }
  function i0(e) {
    e.return !== null && (Fa(e, 1), _f(e, 1, 0));
  }
  function ho(e) {
    for (; e === a0; )
      a0 = Ll[--Dl], Ll[Dl] = null, Nr = Ll[--Dl], Ll[Dl] = null;
    for (; e === ti; )
      ti = Kn[--Xn], Kn[Xn] = null, ga = Kn[--Xn], Kn[Xn] = null, pa = Kn[--Xn], Kn[Xn] = null;
  }
  function xf(e, t) {
    Kn[Xn++] = pa, Kn[Xn++] = ga, Kn[Xn++] = ti, pa = t.id, ga = t.overflow, ti = e;
  }
  var Dt = null, it = null, Re = !1, ni = null, Zn = !1, po = Error(r(519));
  function ai(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw kr(Gn(t, e)), po;
  }
  function bf(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[Yt] = e, t[cn] = a, n) {
      case "dialog":
        Oe("cancel", t), Oe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Oe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < lu.length; n++)
          Oe(lu[n], t);
        break;
      case "source":
        Oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Oe("error", t), Oe("load", t);
        break;
      case "details":
        Oe("toggle", t);
        break;
      case "input":
        Oe("invalid", t), O2(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Oe("invalid", t);
        break;
      case "textarea":
        Oe("invalid", t), L2(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Y3(t.textContent, n) ? (a.popover != null && (Oe("beforetoggle", t), Oe("toggle", t)), a.onScroll != null && Oe("scroll", t), a.onScrollEnd != null && Oe("scrollend", t), a.onClick != null && (t.onclick = ha), t = !0) : t = !1, t || ai(e, !0);
  }
  function l0(e) {
    for (Dt = e.return; Dt; )
      switch (Dt.tag) {
        case 5:
        case 31:
        case 13:
          Zn = !1;
          return;
        case 27:
        case 3:
          Zn = !0;
          return;
        default:
          Dt = Dt.return;
      }
  }
  function Nl(e) {
    if (e !== Dt) return !1;
    if (!Re) return l0(e), Re = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Gc(e.type, e.memoizedProps)), n = !n), n && it && ai(e), l0(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      it = ud(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      it = ud(e);
    } else
      t === 27 ? (t = it, _i(e.type) ? (e = e1, e1 = null, it = e) : it = t) : it = Dt ? In(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Yi() {
    it = Dt = null, Re = !1;
  }
  function go() {
    var e = ni;
    return e !== null && (hn === null ? hn = e : hn.push.apply(
      hn,
      e
    ), ni = null), e;
  }
  function kr(e) {
    ni === null ? ni = [e] : ni.push(e);
  }
  var yo = ut(null), qi = null, Ua = null;
  function ii(e, t, n) {
    Le(yo, t._currentValue), t._currentValue = n;
  }
  function Ha(e) {
    e._currentValue = yo.current, je(yo);
  }
  function r0(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function vo(e, t, n, a) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var m = u.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var x = s;
          s = u;
          for (var C = 0; C < t.length; C++)
            if (x.context === t[C]) {
              s.lanes |= n, x = s.alternate, x !== null && (x.lanes |= n), r0(
                s.return,
                n,
                e
              ), a || (m = null);
              break e;
            }
          s = x.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(r(341));
        m.lanes |= n, s = m.alternate, s !== null && (s.lanes |= n), r0(m, n, e), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), r0(
          u.return,
          n,
          e
        ), m = u.child, m = m !== null ? m.sibling : null) : m = u.child;
      if (m !== null) m.return = u;
      else
        for (m = u; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (u = m.sibling, u !== null) {
            u.return = m.return, m = u;
            break;
          }
          m = m.return;
        }
      u = m;
    }
  }
  function Vi(e, t, n, a) {
    e = null;
    for (var u = t, s = !1; u !== null; ) {
      if (!s) {
        if ((u.flags & 524288) !== 0) s = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(r(387));
        if (m = m.memoizedProps, m !== null) {
          var x = u.type;
          zn(u.pendingProps.value, m.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (u === Ut.current) {
        if (m = u.alternate, m === null) throw Error(r(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(ur) : e = [ur]);
      }
      u = u.return;
    }
    return e !== null && vo(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function u0(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!zn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Gi(e) {
    qi = e, Ua = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function qt(e) {
    return Sf(qi, e);
  }
  function s0(e, t) {
    return qi === null && Gi(e), Sf(e, t);
  }
  function Sf(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Ua === null) {
      if (e === null) throw Error(r(308));
      Ua = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Ua = Ua.next = t;
    return n;
  }
  var nh = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, ah = c.unstable_scheduleCallback, ih = c.unstable_NormalPriority, wt = {
    $$typeof: oe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _o() {
    return {
      controller: new nh(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Fr(e) {
    e.refCount--, e.refCount === 0 && ah(ih, function() {
      e.controller.abort();
    });
  }
  function Cf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Ur = null;
  function lh(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Hr = null, xo = 0, Ki = 0, kl = null;
  function rh(e, t) {
    if (Hr === null) {
      var n = Hr = [];
      xo = 0, Ki = Nc(), kl = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return xo++, t.then(Tf, Tf), t;
  }
  function Tf() {
    if (--xo === 0 && (Ur = null, Hr !== null)) {
      kl !== null && (kl.status = "fulfilled");
      var e = Hr;
      Hr = null, Ki = 0, kl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function uh(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < n.length; u++) (0, n[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var wf = te.S;
  te.S = function(e, t) {
    if (y3 = ne(), typeof t == "object" && t !== null && typeof t.then == "function" && rh(e, t), Ur !== null)
      for (var n = tr; n !== null; )
        Cf(n, Ur), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = tr; a !== null; )
        Cf(a, n), a = a.next;
      if (Ki !== 0) {
        a = Ur, a === null && (a = Ur = []);
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    wf !== null && wf(e, t);
  };
  var Xi = ut(null);
  function bo() {
    var e = Xi.current;
    return e !== null ? e : tt.pooledCache;
  }
  function o0(e, t) {
    t === null ? Le(Xi, Xi.current) : Le(Xi, t.pool);
  }
  function zf() {
    var e = bo();
    return e === null ? null : { parent: wt._currentValue, pool: e };
  }
  var Fl = Error(r(460)), So = Error(r(474)), c0 = Error(r(542)), f0 = { then: function() {
  } };
  function Af(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ef(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ha, ha), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Rf(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(ha, ha);
        else {
          if (e = tt, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Rf(e), e;
        }
        throw Ji = t, Fl;
    }
  }
  function Zi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ji = n, Fl) : n;
    }
  }
  var Ji = null;
  function Bf() {
    if (Ji === null) throw Error(r(459));
    var e = Ji;
    return Ji = null, e;
  }
  function Rf(e) {
    if (e === Fl || e === c0)
      throw Error(r(483));
  }
  var Ul = null, Qr = 0;
  function d0(e) {
    var t = Qr;
    return Qr += 1, Ul === null && (Ul = []), Ef(Ul, e, t);
  }
  function li(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function m0(e, t) {
    throw t.$$typeof === H ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Mf(e) {
    function t(R, E) {
      if (e) {
        var j = R.deletions;
        j === null ? (R.deletions = [E], R.flags |= 16) : j.push(E);
      }
    }
    function n(R, E) {
      if (!e) return null;
      for (; E !== null; )
        t(R, E), E = E.sibling;
      return null;
    }
    function a(R) {
      for (var E = /* @__PURE__ */ new Map(); R !== null; )
        R.key === null ? E.set(R.index, R) : E.set(R.key, R), R = R.sibling;
      return E;
    }
    function u(R, E) {
      return R = ka(R, E), R.index = 0, R.sibling = null, R;
    }
    function s(R, E, j) {
      return R.index = j, e ? (j = R.alternate, j !== null ? (j = j.index, j < E ? (R.flags |= 2, E) : j) : (R.flags |= 134217730, E)) : (R.flags |= 1048576, E);
    }
    function m(R) {
      return e && R.alternate === null && (R.flags |= 134217730), R;
    }
    function x(R, E, j, Y) {
      return E === null || E.tag !== 6 ? (E = fo(j, R.mode, Y), E.return = R, E) : (E = u(E, j), E.return = R, E);
    }
    function C(R, E, j, Y) {
      var ae = j.type;
      return ae === le ? (R = N(
        R,
        E,
        j.props.children,
        Y,
        j.key
      ), li(R, j), R) : E !== null && (E.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === Ce && Zi(ae) === E.type) ? (E = u(E, j.props), li(E, j), E.return = R, E) : (E = n0(
        j.type,
        j.key,
        j.props,
        null,
        R.mode,
        Y
      ), li(E, j), E.return = R, E);
    }
    function M(R, E, j, Y) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== j.containerInfo || E.stateNode.implementation !== j.implementation ? (E = mo(j, R.mode, Y), E.return = R, E) : (E = u(E, j.children || []), E.return = R, E);
    }
    function N(R, E, j, Y, ae) {
      return E === null || E.tag !== 7 ? (E = Qi(
        j,
        R.mode,
        Y,
        ae
      ), E.return = R, E) : (E = u(E, j), E.return = R, E);
    }
    function q(R, E, j) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = fo(
          "" + E,
          R.mode,
          j
        ), E.return = R, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case V:
            return j = n0(
              E.type,
              E.key,
              E.props,
              null,
              R.mode,
              j
            ), li(j, E), j.return = R, j;
          case W:
            return E = mo(
              E,
              R.mode,
              j
            ), E.return = R, E;
          case Ce:
            return E = Zi(E), q(R, E, j);
        }
        if (we(E) || ce(E))
          return E = Qi(
            E,
            R.mode,
            j,
            null
          ), E.return = R, E;
        if (typeof E.then == "function")
          return q(R, d0(E), j);
        if (E.$$typeof === oe)
          return q(
            R,
            s0(R, E),
            j
          );
        m0(R, E);
      }
      return null;
    }
    function B(R, E, j, Y) {
      var ae = E !== null ? E.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return ae !== null ? null : x(R, E, "" + j, Y);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case V:
            return j.key === ae ? C(R, E, j, Y) : null;
          case W:
            return j.key === ae ? M(R, E, j, Y) : null;
          case Ce:
            return j = Zi(j), B(R, E, j, Y);
        }
        if (we(j) || ce(j))
          return ae !== null ? null : N(R, E, j, Y, null);
        if (typeof j.then == "function")
          return B(
            R,
            E,
            d0(j),
            Y
          );
        if (j.$$typeof === oe)
          return B(
            R,
            E,
            s0(R, j),
            Y
          );
        m0(R, j);
      }
      return null;
    }
    function L(R, E, j, Y, ae) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return R = R.get(j) || null, x(E, R, "" + Y, ae);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case V:
            return R = R.get(
              Y.key === null ? j : Y.key
            ) || null, C(E, R, Y, ae);
          case W:
            return R = R.get(
              Y.key === null ? j : Y.key
            ) || null, M(E, R, Y, ae);
          case Ce:
            return Y = Zi(Y), L(
              R,
              E,
              j,
              Y,
              ae
            );
        }
        if (we(Y) || ce(Y))
          return R = R.get(j) || null, N(E, R, Y, ae, null);
        if (typeof Y.then == "function")
          return L(
            R,
            E,
            j,
            d0(Y),
            ae
          );
        if (Y.$$typeof === oe)
          return L(
            R,
            E,
            j,
            s0(E, Y),
            ae
          );
        m0(E, Y);
      }
      return null;
    }
    function P(R, E, j, Y) {
      for (var ae = null, ke = null, ge = E, xe = E = 0, Et = null; ge !== null && xe < j.length; xe++) {
        ge.index > xe ? (Et = ge, ge = null) : Et = ge.sibling;
        var He = B(
          R,
          ge,
          j[xe],
          Y
        );
        if (He === null) {
          ge === null && (ge = Et);
          break;
        }
        e && ge && He.alternate === null && t(R, ge), E = s(He, E, xe), ke === null ? ae = He : ke.sibling = He, ke = He, ge = Et;
      }
      if (xe === j.length)
        return n(R, ge), Re && Fa(R, xe), ae;
      if (ge === null) {
        for (; xe < j.length; xe++)
          ge = q(R, j[xe], Y), ge !== null && (E = s(
            ge,
            E,
            xe
          ), ke === null ? ae = ge : ke.sibling = ge, ke = ge);
        return Re && Fa(R, xe), ae;
      }
      for (ge = a(ge); xe < j.length; xe++)
        Et = L(
          ge,
          R,
          xe,
          j[xe],
          Y
        ), Et !== null && (e && (He = Et.alternate, He !== null && ge.delete(He.key === null ? xe : He.key)), E = s(
          Et,
          E,
          xe
        ), ke === null ? ae = Et : ke.sibling = Et, ke = Et);
      return e && ge.forEach(function(Ti) {
        return t(R, Ti);
      }), Re && Fa(R, xe), ae;
    }
    function se(R, E, j, Y) {
      if (j == null) throw Error(r(151));
      for (var ae = null, ke = null, ge = E, xe = E = 0, Et = null, He = j.next(); ge !== null && !He.done; xe++, He = j.next()) {
        ge.index > xe ? (Et = ge, ge = null) : Et = ge.sibling;
        var Ti = B(R, ge, He.value, Y);
        if (Ti === null) {
          ge === null && (ge = Et);
          break;
        }
        e && ge && Ti.alternate === null && t(R, ge), E = s(Ti, E, xe), ke === null ? ae = Ti : ke.sibling = Ti, ke = Ti, ge = Et;
      }
      if (He.done)
        return n(R, ge), Re && Fa(R, xe), ae;
      if (ge === null) {
        for (; !He.done; xe++, He = j.next())
          He = q(R, He.value, Y), He !== null && (E = s(He, E, xe), ke === null ? ae = He : ke.sibling = He, ke = He);
        return Re && Fa(R, xe), ae;
      }
      for (ge = a(ge); !He.done; xe++, He = j.next())
        He = L(ge, R, xe, He.value, Y), He !== null && (e && (Et = He.alternate, Et !== null && ge.delete(
          Et.key === null ? xe : Et.key
        )), E = s(He, E, xe), ke === null ? ae = He : ke.sibling = He, ke = He);
      return e && ge.forEach(function(Q8) {
        return t(R, Q8);
      }), Re && Fa(R, xe), ae;
    }
    function Ee(R, E, j, Y) {
      if (typeof j == "object" && j !== null && j.type === le && j.key === null && j.props.ref === void 0 && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case V:
            e: {
              for (var ae = j.key; E !== null; ) {
                if (E.key === ae) {
                  if (ae = j.type, ae === le) {
                    if (E.tag === 7) {
                      n(
                        R,
                        E.sibling
                      ), Y = u(
                        E,
                        j.props.children
                      ), li(Y, j), Y.return = R, R = Y;
                      break e;
                    }
                  } else if (E.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === Ce && Zi(ae) === E.type) {
                    n(
                      R,
                      E.sibling
                    ), Y = u(E, j.props), li(Y, j), Y.return = R, R = Y;
                    break e;
                  }
                  n(R, E);
                  break;
                } else t(R, E);
                E = E.sibling;
              }
              j.type === le ? (Y = Qi(
                j.props.children,
                R.mode,
                Y,
                j.key
              ), li(Y, j), Y.return = R, R = Y) : (Y = n0(
                j.type,
                j.key,
                j.props,
                null,
                R.mode,
                Y
              ), li(Y, j), Y.return = R, R = Y);
            }
            return m(R);
          case W:
            e: {
              for (ae = j.key; E !== null; ) {
                if (E.key === ae)
                  if (E.tag === 4 && E.stateNode.containerInfo === j.containerInfo && E.stateNode.implementation === j.implementation) {
                    n(
                      R,
                      E.sibling
                    ), Y = u(E, j.children || []), Y.return = R, R = Y;
                    break e;
                  } else {
                    n(R, E);
                    break;
                  }
                else t(R, E);
                E = E.sibling;
              }
              Y = mo(j, R.mode, Y), Y.return = R, R = Y;
            }
            return m(R);
          case Ce:
            return j = Zi(j), Ee(
              R,
              E,
              j,
              Y
            );
        }
        if (we(j))
          return P(
            R,
            E,
            j,
            Y
          );
        if (ce(j)) {
          if (ae = ce(j), typeof ae != "function") throw Error(r(150));
          return j = ae.call(j), se(
            R,
            E,
            j,
            Y
          );
        }
        if (typeof j.then == "function")
          return Ee(
            R,
            E,
            d0(j),
            Y
          );
        if (j.$$typeof === oe)
          return Ee(
            R,
            E,
            s0(R, j),
            Y
          );
        m0(R, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, E !== null && E.tag === 6 ? (n(R, E.sibling), Y = u(E, j), Y.return = R, R = Y) : (n(R, E), Y = fo(j, R.mode, Y), Y.return = R, R = Y), m(R)) : n(R, E);
    }
    return function(R, E, j, Y) {
      try {
        Qr = 0;
        var ae = Ee(
          R,
          E,
          j,
          Y
        );
        return Ul = null, ae;
      } catch (ge) {
        if (ge === Fl || ge === c0) throw ge;
        var ke = fn(29, ge, null, R.mode);
        return ke.lanes = Y, ke.return = R, ke;
      } finally {
      }
    };
  }
  var Ii = Mf(!0), Of = Mf(!1), ri = !1;
  function Co(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function To(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ui(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function si(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (qe & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = t0(e), pf(e, null, n), t;
    }
    return e0(e, a, t, n), t0(e);
  }
  function Yr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, v2(e, n);
    }
  }
  function wo(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? u = s = m : s = s.next = m, n = n.next;
        } while (n !== null);
        s === null ? u = s = t : s = s.next = t;
      } else u = s = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var zo = !1;
  function qr() {
    if (zo) {
      var e = kl;
      if (e !== null) throw e;
    }
  }
  function Vr(e, t, n, a) {
    zo = !1;
    var u = e.updateQueue;
    ri = !1;
    var s = u.firstBaseUpdate, m = u.lastBaseUpdate, x = u.shared.pending;
    if (x !== null) {
      u.shared.pending = null;
      var C = x, M = C.next;
      C.next = null, m === null ? s = M : m.next = M, m = C;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, x = N.lastBaseUpdate, x !== m && (x === null ? N.firstBaseUpdate = M : x.next = M, N.lastBaseUpdate = C));
    }
    if (s !== null) {
      var q = u.baseState;
      m = 0, N = M = C = null, x = s;
      do {
        var B = x.lane & -536870913, L = B !== x.lane;
        if (L ? (Ne & B) === B : (a & B) === B) {
          B !== 0 && B === Ki && (zo = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var P = e, se = x;
            B = t;
            var Ee = n;
            switch (se.tag) {
              case 1:
                if (P = se.payload, typeof P == "function") {
                  q = P.call(Ee, q, B);
                  break e;
                }
                q = P;
                break e;
              case 3:
                P.flags = P.flags & -65537 | 128;
              case 0:
                if (P = se.payload, B = typeof P == "function" ? P.call(Ee, q, B) : P, B == null) break e;
                q = U({}, q, B);
                break e;
              case 2:
                ri = !0;
            }
          }
          B = x.callback, B !== null && (e.flags |= 64, L && (e.flags |= 8192), L = u.callbacks, L === null ? u.callbacks = [B] : L.push(B));
        } else
          L = {
            lane: B,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, N === null ? (M = N = L, C = q) : N = N.next = L, m |= B;
        if (x = x.next, x === null) {
          if (x = u.shared.pending, x === null)
            break;
          L = x, x = L.next, L.next = null, u.lastBaseUpdate = L, u.shared.pending = null;
        }
      } while (!0);
      N === null && (C = q), u.baseState = C, u.firstBaseUpdate = M, u.lastBaseUpdate = N, s === null && (u.shared.lanes = 0), pi |= m, e.lanes = m, e.memoizedState = q;
    }
  }
  function jf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Lf(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        jf(n[e], t);
  }
  var oi = ut(null), h0 = ut(0);
  function Df(e, t) {
    e = Ga, Le(h0, e), Le(oi, t), Ga = e | t.baseLanes;
  }
  function Ao() {
    Le(h0, Ga), Le(oi, oi.current);
  }
  function Eo() {
    Ga = h0.current, je(oi), je(h0);
  }
  var Vt = ut(null), Pt = null;
  function ci(e) {
    var t = e.alternate;
    Le(Gt, Gt.current & 1), Le(Vt, e), Pt === null && (t === null || oi.current !== null || t.memoizedState !== null) && (Pt = e);
  }
  function Bo(e) {
    Le(Gt, Gt.current), Le(Vt, e), Pt === null && (Pt = e);
  }
  function Nf(e) {
    e.tag === 22 ? (Le(Gt, Gt.current), Le(Vt, e), Pt === null && (Pt = e)) : fi();
  }
  function fi() {
    Le(Gt, Gt.current), Le(Vt, Vt.current);
  }
  function An(e) {
    je(Vt), Pt === e && (Pt = null), je(Gt);
  }
  var Gt = ut(0);
  function Gr(e, t) {
    Le(Vt, Vt.current), Le(Gt, t);
  }
  function Ro(e) {
    je(Gt), je(Vt), Pt === e && (Pt = null);
  }
  function p0(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || $c(n) || Pc(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Qa = 0, Ae = null, We = null, zt = null, g0 = !1, Hl = !1, Wi = !1, y0 = 0, Kr = 0, Ql = null, sh = 0;
  function vt() {
    throw Error(r(321));
  }
  function Mo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!zn(e[n], t[n])) return !1;
    return !0;
  }
  function Oo(e, t, n, a, u, s) {
    return Qa = s, Ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, te.H = e === null || e.memoizedState === null ? _4 : x4, Wi = !1, s = n(a, u), Wi = !1, Hl && (s = Ff(
      t,
      n,
      a,
      u
    )), kf(e), s;
  }
  function kf(e) {
    te.H = T0;
    var t = We !== null && We.next !== null;
    if (Qa = 0, zt = We = Ae = null, g0 = !1, Kr = 0, Ql = null, t) throw Error(r(300));
    e === null || At || (e = e.dependencies, e !== null && u0(e) && (At = !0));
  }
  function Ff(e, t, n, a) {
    Ae = e;
    var u = 0;
    do {
      if (Hl && (Ql = null), Kr = 0, Hl = !1, 25 <= u) throw Error(r(301));
      if (u += 1, zt = We = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      te.H = gh, s = t(n, a);
    } while (Hl);
    return s;
  }
  function oh() {
    var e = te.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Xr(t) : t, e = e.useState()[0], (We !== null ? We.memoizedState : null) !== e && (Ae.flags |= 1024), t;
  }
  function jo() {
    var e = y0 !== 0;
    return y0 = 0, e;
  }
  function Lo(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Do(e) {
    if (g0) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      g0 = !1;
    }
    Qa = 0, zt = We = Ae = null, Hl = !1, Kr = y0 = 0, Ql = null;
  }
  function un() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return zt === null ? Ae.memoizedState = zt = e : zt = zt.next = e, zt;
  }
  function St() {
    if (We === null) {
      var e = Ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = We.next;
    var t = zt === null ? Ae.memoizedState : zt.next;
    if (t !== null)
      zt = t, We = e;
    else {
      if (e === null)
        throw Ae.alternate === null ? Error(r(467)) : Error(r(310));
      We = e, e = {
        memoizedState: We.memoizedState,
        baseState: We.baseState,
        baseQueue: We.baseQueue,
        queue: We.queue,
        next: null
      }, zt === null ? Ae.memoizedState = zt = e : zt = zt.next = e;
    }
    return zt;
  }
  function v0() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xr(e) {
    var t = Kr;
    return Kr += 1, Ql === null && (Ql = []), e = Ef(Ql, e, t), t = Ae, (zt === null ? t.memoizedState : zt.next) === null && (t = t.alternate, te.H = t === null || t.memoizedState === null ? _4 : x4), e;
  }
  function _0(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Xr(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === oe) return qt(e);
    }
    throw Error(r(438, String(e)));
  }
  function No(e) {
    var t = null, n = Ae.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = Ae.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = v0(), Ae.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Rt;
    return t.index++, n;
  }
  function Ya(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function x0(e) {
    var t = St();
    return ko(t, We, e);
  }
  function ko(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var u = e.baseQueue, s = a.pending;
    if (s !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = s.next, s.next = m;
      }
      t.baseQueue = u = s, a.pending = null;
    }
    if (s = e.baseState, u === null) e.memoizedState = s;
    else {
      t = u.next;
      var x = m = null, C = null, M = t, N = !1;
      do {
        var q = M.lane & -536870913;
        if (q !== M.lane ? (Ne & q) === q : (Qa & q) === q) {
          var B = M.revertLane;
          if (B === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), q === Ki && (N = !0);
          else if ((Qa & B) === B) {
            M = M.next, B === Ki && (N = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, C === null ? (x = C = q, m = s) : C = C.next = q, Ae.lanes |= B, pi |= B;
          q = M.action, Wi && n(s, q), s = M.hasEagerState ? M.eagerState : n(s, q);
        } else
          B = {
            lane: q,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, C === null ? (x = C = B, m = s) : C = C.next = B, Ae.lanes |= q, pi |= q;
        M = M.next;
      } while (M !== null && M !== t);
      if (C === null ? m = s : C.next = x, !zn(s, e.memoizedState) && (At = !0, N && (n = kl, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = m, e.baseQueue = C, a.lastRenderedState = s;
    }
    return u === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Fo(e) {
    var t = St(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, s = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var m = u = u.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== u);
      zn(s, t.memoizedState) || (At = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, a];
  }
  function Uf(e, t, n) {
    var a = Ae, u = St(), s = Re;
    if (s) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var m = !zn(
      (We || u).memoizedState,
      n
    );
    if (m && (u.memoizedState = n, At = !0), u = u.queue, Qo(Yf.bind(null, a, u, e), [
      e
    ]), e = u.getSnapshot !== t || m || zt !== null && (zt.memoizedState.tag & 1) !== 0, Yl(
      e ? 9 : 8,
      { destroy: void 0 },
      Qf.bind(null, a, u, n, t),
      null
    ), e) {
      if (a.flags |= 2048, tt === null) throw Error(r(349));
      s || (Qa & 127) !== 0 || Hf(a, t, n);
    }
    return n;
  }
  function Hf(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ae.updateQueue, t === null ? (t = v0(), Ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Qf(e, t, n, a) {
    t.value = n, t.getSnapshot = a, qf(t) && Vf(e);
  }
  function Yf(e, t, n) {
    return n(function() {
      qf(t) && Vf(e);
    });
  }
  function qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zn(e, n);
    } catch {
      return !0;
    }
  }
  function Vf(e) {
    var t = Hi(e, 2);
    t !== null && pn(t, e, 2);
  }
  function Uo(e) {
    var t = un();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Wi) {
        Tn(!0);
        try {
          n();
        } finally {
          Tn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ya,
      lastRenderedState: e
    }, t;
  }
  function Gf(e, t, n, a) {
    return e.baseState = n, ko(
      e,
      We,
      typeof a == "function" ? a : Ya
    );
  }
  function ch(e, t, n, a, u) {
    if (C0(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          s.listeners.push(m);
        }
      };
      te.T !== null ? n(!0) : s.isTransition = !1, a(s), n = t.pending, n === null ? (s.next = t.pending = s, Kf(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function Kf(e, t) {
    var n = t.action, a = t.payload, u = e.state;
    if (t.isTransition) {
      var s = te.T, m = {};
      m.types = s !== null ? s.types : null, te.T = m;
      try {
        var x = n(u, a), C = te.S;
        C !== null && C(m, x), Xf(e, t, x);
      } catch (M) {
        Ho(e, t, M);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), te.T = s;
      }
    } else
      try {
        s = n(u, a), Xf(e, t, s);
      } catch (M) {
        Ho(e, t, M);
      }
  }
  function Xf(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Zf(e, t, a);
      },
      function(a) {
        return Ho(e, t, a);
      }
    ) : Zf(e, t, n);
  }
  function Zf(e, t, n) {
    t.status = "fulfilled", t.value = n, Jf(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Kf(e, n)));
  }
  function Ho(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Jf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Jf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function If(e, t) {
    return t;
  }
  function Wf(e, t) {
    if (Re) {
      var n = tt.formState;
      if (n !== null) {
        e: {
          var a = Ae;
          if (Re) {
            if (it) {
              t: {
                for (var u = it, s = Zn; u.nodeType !== 8; ) {
                  if (!s) {
                    u = null;
                    break t;
                  }
                  if (u = In(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                s = u.data, u = s === "F!" || s === "F" ? u : null;
              }
              if (u) {
                it = In(
                  u.nextSibling
                ), a = u.data === "F!";
                break e;
              }
            }
            ai(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = un(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: If,
      lastRenderedState: t
    }, n.queue = a, n = g4.bind(
      null,
      Ae,
      a
    ), a.dispatch = n, a = Uo(!1), s = Ko.bind(
      null,
      Ae,
      !1,
      a.queue
    ), a = un(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = u, n = ch.bind(
      null,
      Ae,
      u,
      s,
      n
    ), u.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function $f(e) {
    var t = St();
    return Pf(t, We, e);
  }
  function Pf(e, t, n) {
    if (t = ko(
      e,
      t,
      If
    )[0], e = x0(Ya)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Xr(t);
      } catch (m) {
        throw m === Fl ? c0 : m;
      }
    else a = t;
    t = St();
    var u = t.queue, s = u.dispatch;
    return n !== t.memoizedState && (Ae.flags |= 2048, Yl(
      9,
      { destroy: void 0 },
      fh.bind(null, u, n),
      null
    )), [a, s, e];
  }
  function fh(e, t) {
    e.action = t;
  }
  function e4(e) {
    var t = St(), n = We;
    if (n !== null)
      return Pf(t, n, e);
    St(), t = t.memoizedState, n = St();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Yl(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = Ae.updateQueue, t === null && (t = v0(), Ae.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function t4() {
    return St().memoizedState;
  }
  function b0(e, t, n, a) {
    var u = un();
    Ae.flags |= e, u.memoizedState = Yl(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function S0(e, t, n, a) {
    var u = St();
    a = a === void 0 ? null : a;
    var s = u.memoizedState.inst;
    We !== null && a !== null && Mo(a, We.memoizedState.deps) ? u.memoizedState = Yl(t, s, n, a) : (Ae.flags |= e, u.memoizedState = Yl(
      1 | t,
      s,
      n,
      a
    ));
  }
  function n4(e, t) {
    b0(8390656, 8, e, t);
  }
  function Qo(e, t) {
    S0(2048, 8, e, t);
  }
  function dh(e) {
    Ae.flags |= 4;
    var t = Ae.updateQueue;
    if (t === null)
      t = v0(), Ae.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function a4(e) {
    var t = St().memoizedState;
    return dh({ ref: t, nextImpl: e }), function() {
      if ((qe & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function i4(e, t) {
    return S0(4, 2, e, t);
  }
  function l4(e, t) {
    return S0(4, 4, e, t);
  }
  function r4(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function u4(e, t, n) {
    n = n != null ? n.concat([e]) : null, S0(4, 4, r4.bind(null, t, e), n);
  }
  function Yo() {
  }
  function s4(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Mo(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function o4(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Mo(t, a[1]))
      return a[0];
    if (a = e(), Wi) {
      Tn(!0);
      try {
        e();
      } finally {
        Tn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function qo(e, t, n) {
    return n === void 0 || (Qa & 1073741824) !== 0 && (Ne & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = _3(), Ae.lanes |= e, pi |= e, n);
  }
  function c4(e, t, n, a) {
    return zn(n, t) ? n : oi.current !== null ? (e = qo(e, n, a), zn(e, t) || (At = !0), e) : (Qa & 106) === 0 || (Qa & 1073741824) !== 0 && (Ne & 261930) === 0 ? (At = !0, e.memoizedState = n) : (e = _3(), Ae.lanes |= e, pi |= e, t);
  }
  function f4(e, t, n, a, u) {
    var s = he.p;
    he.p = s !== 0 && 8 > s ? s : 8;
    var m = te.T, x = {};
    x.types = m !== null ? m.types : null, te.T = x, Ko(e, !1, t, n);
    try {
      var C = u(), M = te.S;
      if (M !== null && M(x, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var N = uh(
          C,
          a
        );
        Zr(
          e,
          t,
          N,
          Mn(e)
        );
      } else
        Zr(
          e,
          t,
          a,
          Mn(e)
        );
    } catch (q) {
      Zr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Mn()
      );
    } finally {
      he.p = s, m !== null && x.types !== null && (m.types = x.types), te.T = m;
    }
  }
  function mh() {
  }
  function Vo(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var u = d4(e).queue;
    f4(
      e,
      u,
      t,
      Je,
      n === null ? mh : function() {
        return m4(e), n(a);
      }
    );
  }
  function d4(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Je,
      baseState: Je,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ya,
        lastRenderedState: Je
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ya,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function m4(e) {
    var t = d4(e);
    t.next === null && (t = e.alternate.memoizedState), Zr(
      e,
      t.next.queue,
      {},
      Mn()
    );
  }
  function Go() {
    return qt(ur);
  }
  function h4() {
    return St().memoizedState;
  }
  function p4() {
    return St().memoizedState;
  }
  function hh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Mn();
          e = ui(n);
          var a = si(t, e, n);
          a !== null && (pn(a, t, n), Yr(a, t, n)), t = { cache: _o() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ph(e, t, n) {
    var a = Mn();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, C0(e) ? y4(t, n) : (n = oo(e, t, n, a), n !== null && (pn(n, e, a), v4(n, t, a)));
  }
  function g4(e, t, n) {
    var a = Mn();
    Zr(e, t, n, a);
  }
  function Zr(e, t, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (C0(e)) y4(t, u);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, x = s(m, n);
          if (u.hasEagerState = !0, u.eagerState = x, zn(x, m))
            return e0(e, t, u, 0), tt === null && Pu(), !1;
        } catch {
        } finally {
        }
      if (n = oo(e, t, u, a), n !== null)
        return pn(n, e, a), v4(n, t, a), !0;
    }
    return !1;
  }
  function Ko(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Nc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, C0(e)) {
      if (t) throw Error(r(479));
    } else
      t = oo(
        e,
        n,
        a,
        2
      ), t !== null && pn(t, e, 2);
  }
  function C0(e) {
    var t = e.alternate;
    return e === Ae || t !== null && t === Ae;
  }
  function y4(e, t) {
    Hl = g0 = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function v4(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, v2(e, n);
    }
  }
  var T0 = {
    readContext: qt,
    use: _0,
    useCallback: vt,
    useContext: vt,
    useEffect: vt,
    useImperativeHandle: vt,
    useLayoutEffect: vt,
    useInsertionEffect: vt,
    useMemo: vt,
    useReducer: vt,
    useRef: vt,
    useState: vt,
    useDebugValue: vt,
    useDeferredValue: vt,
    useTransition: vt,
    useSyncExternalStore: vt,
    useId: vt,
    useHostTransitionStatus: vt,
    useFormState: vt,
    useActionState: vt,
    useOptimistic: vt,
    useMemoCache: vt,
    useCacheRefresh: vt,
    useEffectEvent: vt
  }, _4 = {
    readContext: qt,
    use: _0,
    useCallback: function(e, t) {
      return un().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: qt,
    useEffect: n4,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, b0(
        4194308,
        4,
        r4.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return b0(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      b0(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = un();
      t = t === void 0 ? null : t;
      var a = e();
      if (Wi) {
        Tn(!0);
        try {
          e();
        } finally {
          Tn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = un();
      if (n !== void 0) {
        var u = n(t);
        if (Wi) {
          Tn(!0);
          try {
            n(t);
          } finally {
            Tn(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, a.queue = e, e = e.dispatch = ph.bind(
        null,
        Ae,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = un();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Uo(e);
      var t = e.queue, n = g4.bind(null, Ae, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = un();
      return qo(n, e, t);
    },
    useTransition: function() {
      var e = Uo(!1);
      return e = f4.bind(
        null,
        Ae,
        e.queue,
        !0,
        !1
      ), un().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = Ae, u = un();
      if (Re) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), tt === null)
          throw Error(r(349));
        (Ne & 127) !== 0 || Hf(a, t, n);
      }
      u.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return u.queue = s, n4(Yf.bind(null, a, s, e), [
        e
      ]), a.flags |= 2048, Yl(
        9,
        { destroy: void 0 },
        Qf.bind(
          null,
          a,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = un(), t = tt.identifierPrefix;
      if (Re) {
        var n = ga, a = pa;
        n = (a & ~(1 << 32 - Qt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = y0++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = sh++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Go,
    useFormState: Wf,
    useActionState: Wf,
    useOptimistic: function(e) {
      var t = un();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Ko.bind(
        null,
        Ae,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: No,
    useCacheRefresh: function() {
      return un().memoizedState = hh.bind(
        null,
        Ae
      );
    },
    useEffectEvent: function(e) {
      var t = un(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((qe & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, x4 = {
    readContext: qt,
    use: _0,
    useCallback: s4,
    useContext: qt,
    useEffect: Qo,
    useImperativeHandle: u4,
    useInsertionEffect: i4,
    useLayoutEffect: l4,
    useMemo: o4,
    useReducer: x0,
    useRef: t4,
    useState: function() {
      return x0(Ya);
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = St();
      return c4(
        n,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = x0(Ya)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : Xr(e),
        t
      ];
    },
    useSyncExternalStore: Uf,
    useId: h4,
    useHostTransitionStatus: Go,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e, t) {
      var n = St();
      return Gf(n, We, e, t);
    },
    useMemoCache: No,
    useCacheRefresh: p4,
    useEffectEvent: a4
  }, gh = {
    readContext: qt,
    use: _0,
    useCallback: s4,
    useContext: qt,
    useEffect: Qo,
    useImperativeHandle: u4,
    useInsertionEffect: i4,
    useLayoutEffect: l4,
    useMemo: o4,
    useReducer: Fo,
    useRef: t4,
    useState: function() {
      return Fo(Ya);
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = St();
      return We === null ? qo(n, e, t) : c4(
        n,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Fo(Ya)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : Xr(e),
        t
      ];
    },
    useSyncExternalStore: Uf,
    useId: h4,
    useHostTransitionStatus: Go,
    useFormState: e4,
    useActionState: e4,
    useOptimistic: function(e, t) {
      var n = St();
      return We !== null ? Gf(n, We, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: No,
    useCacheRefresh: p4,
    useEffectEvent: a4
  };
  function Xo(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : U({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Zo = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mn(), u = ui(a);
      u.payload = t, n != null && (u.callback = n), t = si(e, u, a), t !== null && (pn(t, e, a), Yr(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mn(), u = ui(a);
      u.tag = 1, u.payload = t, n != null && (u.callback = n), t = si(e, u, a), t !== null && (pn(t, e, a), Yr(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Mn(), a = ui(n);
      a.tag = 2, t != null && (a.callback = t), t = si(e, a, n), t !== null && (pn(t, e, n), Yr(t, e, n));
    }
  };
  function b4(e, t, n, a, u, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, s, m) : t.prototype && t.prototype.isPureReactComponent ? !Lr(n, a) || !Lr(u, s) : !0;
  }
  function S4(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Zo.enqueueReplaceState(t, t.state, null);
  }
  function $i(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = U({}, n));
      for (var u in e)
        n[u] === void 0 && (n[u] = e[u]);
    }
    return n;
  }
  function C4(e) {
    $u(e);
  }
  function T4(e) {
    console.error(e);
  }
  function w4(e) {
    $u(e);
  }
  function w0(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function z4(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Jo(e, t, n) {
    return n = ui(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      w0(e, t);
    }, n;
  }
  function A4(e) {
    return e = ui(e), e.tag = 3, e;
  }
  function E4(e, t, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = a.value;
      e.payload = function() {
        return u(s);
      }, e.callback = function() {
        z4(t, n, a);
      };
    }
    var m = n.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      z4(t, n, a), typeof u != "function" && (gi === null ? gi = /* @__PURE__ */ new Set([this]) : gi.add(this));
      var x = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function yh(e, t, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Vi(
        t,
        n,
        u,
        !0
      ), n = Vt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Pt === null ? K0() : n.alternate === null && _t === 0 && (_t = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === f0 ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), jc(e, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === f0 ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), jc(e, a, u)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return jc(e, a, u), K0(), !1;
    }
    if (Re)
      return t = Vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== po && (e = Error(r(422), { cause: a }), kr(Gn(e, n)))) : (a !== po && (t = Error(r(423), {
        cause: a
      }), kr(
        Gn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, a = Gn(a, n), u = Jo(
        e.stateNode,
        a,
        u
      ), wo(e, u), _t !== 4 && (_t = 2)), !1;
    var s = Error(r(520), { cause: a });
    if (s = Gn(s, n), nu === null ? nu = [s] : nu.push(s), _t !== 4 && (_t = 2), t === null) return !0;
    a = Gn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = u & -u, n.lanes |= e, e = Jo(n.stateNode, a, e), wo(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (gi === null || !gi.has(s))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = A4(u), E4(
              u,
              e,
              n,
              a
            ), wo(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Io = Error(r(461)), At = !1;
  function Ot(e, t, n, a) {
    t.child = e === null ? Of(t, null, n, a) : Ii(
      t,
      e.child,
      n,
      a
    );
  }
  function B4(e, t, n, a, u) {
    n = n.render;
    var s = t.ref;
    if ("ref" in a) {
      var m = {};
      for (var x in a)
        x !== "ref" && (m[x] = a[x]);
    } else m = a;
    return Gi(t), a = Oo(
      e,
      t,
      n,
      m,
      s,
      u
    ), x = jo(), e !== null && !At ? (Lo(e, t, u), qa(e, t, u)) : (Re && x && i0(t), t.flags |= 1, Ot(e, t, a, u), t.child);
  }
  function R4(e, t, n, a, u) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !co(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, M4(
        e,
        t,
        s,
        a,
        u
      )) : (e = n0(
        n.type,
        null,
        a,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !ic(e, u)) {
      var m = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Lr, n(m, a) && e.ref === t.ref)
        return qa(e, t, u);
    }
    return t.flags |= 1, e = ka(s, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function M4(e, t, n, a, u) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Lr(s, a) && e.ref === t.ref)
        if (At = !1, t.pendingProps = a = s, ic(e, u))
          (e.flags & 131072) !== 0 && (At = !0);
        else
          return t.lanes = e.lanes, qa(e, t, u);
    }
    return Wo(
      e,
      t,
      n,
      a,
      u
    );
  }
  function O4(e, t, n, a) {
    var u = a.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~s;
        } else a = 0, t.child = null;
        return j4(
          e,
          t,
          s,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && o0(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Df(t, s) : Ao(), Nf(t);
      else
        return a = t.lanes = 536870912, j4(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          a
        );
    } else
      s !== null ? (o0(t, s.cachePool), Df(t, s), fi(), t.memoizedState = null) : (e !== null && o0(t, null), Ao(), fi());
    return Ot(e, t, u, n), t.child;
  }
  function Jr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function j4(e, t, n, a, u) {
    var s = bo();
    return s = s === null ? null : { parent: wt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && o0(t, null), Ao(), Nf(t), e !== null && Vi(e, t, a, !0), t.childLanes = u, null;
  }
  function z0(e, t) {
    return t = A0(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function L4(e, t, n) {
    return Ii(t, e.child, null, n), e = z0(t, t.pendingProps), e.flags |= 2, An(t), t.memoizedState = null, e;
  }
  function vh(e, t, n) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (a.mode === "hidden")
          return e = z0(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Jr(null, e);
        if (Bo(t), (e = it) ? (e = rd(
          e,
          Zn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ti !== null ? { id: pa, overflow: ga } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = yf(e), n.return = t, t.child = n, Dt = t, it = null)) : e = null, e === null) throw ai(t);
        return t.lanes = 536870912, null;
      }
      return z0(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Bo(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = L4(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (At || Vi(e, t, n, !1), u = (n & e.childLanes) !== 0, At || u) {
        if (oi.current === null) {
          if (a = tt, a !== null && (m = _2(a, n), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Hi(e, m), pn(a, e, m), Io;
          K0();
        }
        t = L4(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, it = In(m.nextSibling), Dt = t, Re = !0, ni = null, Zn = !1, e !== null && xf(t, e), t = z0(t, a), t.flags |= 134221824;
      return t;
    }
    return e = ka(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ql(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Wo(e, t, n, a, u) {
    return Gi(t), n = Oo(
      e,
      t,
      n,
      a,
      void 0,
      u
    ), a = jo(), e !== null && !At ? (Lo(e, t, u), qa(e, t, u)) : (Re && a && i0(t), t.flags |= 1, Ot(e, t, n, u), t.child);
  }
  function D4(e, t, n, a, u, s) {
    return Gi(t), t.updateQueue = null, n = Ff(
      t,
      a,
      n,
      u
    ), kf(e), a = jo(), e !== null && !At ? (Lo(e, t, s), qa(e, t, s)) : (Re && a && i0(t), t.flags |= 1, Ot(e, t, n, s), t.child);
  }
  function N4(e, t, n, a, u) {
    if (Gi(t), t.stateNode === null) {
      var s = jl, m = n.contextType;
      typeof m == "object" && m !== null && (s = qt(m)), s = new n(a, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = Zo, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = a, s.state = t.memoizedState, s.refs = {}, Co(t), m = n.contextType, s.context = typeof m == "object" && m !== null ? qt(m) : jl, s.state = t.memoizedState, m = n.getDerivedStateFromProps, typeof m == "function" && (Xo(
        t,
        n,
        m,
        a
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && Zo.enqueueReplaceState(s, s.state, null), Vr(t, a, s, u), qr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      s = t.stateNode;
      var x = t.memoizedProps, C = $i(n, x);
      s.props = C;
      var M = s.context, N = n.contextType;
      m = jl, typeof N == "object" && N !== null && (m = qt(N));
      var q = n.getDerivedStateFromProps;
      N = typeof q == "function" || typeof s.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, N || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (x || M !== m) && S4(
        t,
        s,
        a,
        m
      ), ri = !1;
      var B = t.memoizedState;
      s.state = B, Vr(t, a, s, u), qr(), M = t.memoizedState, x || B !== M || ri ? (typeof q == "function" && (Xo(
        t,
        n,
        q,
        a
      ), M = t.memoizedState), (C = ri || b4(
        t,
        n,
        C,
        a,
        B,
        M,
        m
      )) ? (N || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = M), s.props = a, s.state = M, s.context = m, a = C) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      s = t.stateNode, To(e, t), m = t.memoizedProps, N = $i(n, m), s.props = N, q = t.pendingProps, B = s.context, M = n.contextType, C = jl, typeof M == "object" && M !== null && (C = qt(M)), x = n.getDerivedStateFromProps, (M = typeof x == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== q || B !== C) && S4(
        t,
        s,
        a,
        C
      ), ri = !1, B = t.memoizedState, s.state = B, Vr(t, a, s, u), qr();
      var L = t.memoizedState;
      m !== q || B !== L || ri || e !== null && e.dependencies !== null && u0(e.dependencies) ? (typeof x == "function" && (Xo(
        t,
        n,
        x,
        a
      ), L = t.memoizedState), (N = ri || b4(
        t,
        n,
        N,
        a,
        B,
        L,
        C
      ) || e !== null && e.dependencies !== null && u0(e.dependencies)) ? (M || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, L, C), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        L,
        C
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = L), s.props = a, s.state = L, s.context = C, a = N) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return s = a, ql(e, t), a = (t.flags & 128) !== 0, s || a ? (s = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && a ? (t.child = Ii(
      t,
      e.child,
      null,
      u
    ), t.child = Ii(
      t,
      null,
      n,
      u
    )) : Ot(e, t, n, u), t.memoizedState = s.state, e = t.child) : e = qa(
      e,
      t,
      u
    ), e;
  }
  function k4(e, t, n, a) {
    return Yi(), t.flags |= 256, Ot(e, t, n, a), t.child;
  }
  var $o = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Po(e) {
    return { baseLanes: e, cachePool: zf() };
  }
  function ec(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Rn), e;
  }
  function F4(e, t, n) {
    var a = t.pendingProps, u = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (Gt.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (u ? ci(t) : fi(), (e = it) ? (e = rd(
          e,
          Zn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ti !== null ? { id: pa, overflow: ga } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = yf(e), n.return = t, t.child = n, Dt = t, it = null)) : e = null, e === null) throw ai(t);
        return Pc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = a.children, a = a.fallback, u ? (fi(), u = t.mode, s = A0(
        { mode: "hidden", children: s },
        u
      ), a = Qi(
        a,
        u,
        n,
        null
      ), s.return = t, a.return = t, s.sibling = a, t.child = s, a = t.child, a.memoizedState = Po(n), a.childLanes = ec(
        e,
        m,
        n
      ), t.memoizedState = $o, Jr(null, a)) : (ci(t), tc(t, s));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var C = x.dehydrated;
      if (C !== null)
        return _h(
          e,
          t,
          s,
          m,
          a,
          C,
          x,
          n
        );
    }
    return u ? (fi(), u = a.fallback, s = t.mode, x = e.child, C = x.sibling, a = ka(x, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = x.subtreeFlags & 1206910976, C !== null ? u = ka(C, u) : (u = Qi(
      u,
      s,
      n,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Jr(null, a), a = t.child, u = e.child.memoizedState, u === null ? u = Po(n) : (s = u.cachePool, s !== null ? (x = wt._currentValue, s = s.parent !== x ? { parent: x, pool: x } : s) : s = zf(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: s
    }), a.memoizedState = u, a.childLanes = ec(
      e,
      m,
      n
    ), t.memoizedState = $o, Jr(e.child, a)) : (ci(t), n = e.child, e = n.sibling, n = ka(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function tc(e, t) {
    return t = A0(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function A0(e, t) {
    return e = fn(22, e, null, t), e.lanes = 0, e;
  }
  function E0(e, t, n) {
    return Ii(t, e.child, null, n), e = tc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function _h(e, t, n, a, u, s, m, x) {
    if (n)
      return t.flags & 256 ? (ci(t), t.flags &= -257, E0(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (fi(), t.child = e.child, t.flags |= 128, null) : (fi(), s = u.fallback, m = t.mode, u = A0(
        { mode: "visible", children: u.children },
        m
      ), s = Qi(
        s,
        m,
        x,
        null
      ), s.flags |= 2, u.return = t, s.return = t, u.sibling = s, t.child = u, Ii(t, e.child, null, x), u = t.child, u.memoizedState = Po(x), u.childLanes = ec(
        e,
        a,
        x
      ), t.memoizedState = $o, Jr(null, u));
    if (ci(t), Pc(s)) {
      if (a = s.nextSibling && s.nextSibling.dataset, a) var C = a.dgst;
      return a = C, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, kr({ value: u, source: null, stack: null })), E0(
        e,
        t,
        x
      );
    }
    if (At || Vi(e, t, x, !1), a = (x & e.childLanes) !== 0, At || a) {
      if (oi.current !== null)
        return E0(
          e,
          t,
          x
        );
      if (a = tt, a !== null && (u = _2(
        a,
        x
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Hi(e, u), pn(a, e, u), Io;
      return $c(s) || K0(), E0(
        e,
        t,
        x
      );
    }
    return $c(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, it = In(s.nextSibling), Dt = t, Re = !0, ni = null, Zn = !1, e !== null && xf(t, e), t = tc(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function U4(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), r0(e.return, t, n);
  }
  function H4(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && p0(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function B0(e, t, n, a, u, s) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: s
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = a, m.tail = n, m.tailMode = u, m.treeForkCount = s);
  }
  function nc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function ac(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, s = a.tail;
    a = a.children;
    var m = Gt.current;
    if (t.flags & 128)
      return Gr(t, m), null;
    var x = (m & 2) !== 0;
    if (x ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Gr(t, m), u === "backwards" && e !== null ? (nc(e), Ot(e, t, a, n), nc(e)) : Ot(e, t, a, n), a = Re ? Nr : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && U4(e, n, t);
        else if (e.tag === 19)
          U4(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        n = H4(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null, nc(t)), B0(
          t,
          !0,
          u,
          null,
          s,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && p0(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = n, n = u, u = e;
        }
        B0(
          t,
          !0,
          n,
          null,
          s,
          a
        );
        break;
      case "together":
        B0(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = H4(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), B0(
          t,
          !1,
          u,
          n,
          s,
          a
        );
    }
    return t.child;
  }
  function Q4(e, t, n) {
    var a = t.pendingProps;
    return ii(t, t.type, a.value), Ot(e, t, a.children, n), t.child;
  }
  function qa(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), pi |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Vi(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = ka(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = ka(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function ic(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && u0(e)));
  }
  function xh(e, t, n) {
    switch (t.tag) {
      case 3:
        $t(t, t.stateNode.containerInfo), ii(t, wt, e.memoizedState.cache), Yi();
        break;
      case 27:
      case 5:
        Yn(t);
        break;
      case 4:
        $t(t, t.stateNode.containerInfo);
        break;
      case 10:
        ii(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Bo(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ci(t), t.flags |= 128, null;
          a = Vi(
            e,
            t,
            n,
            !1
          );
          var u = t.child.childLanes;
          return a || (n & u) !== 0 ? F4(e, t, n) : (ci(t), e = qa(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        ci(t);
        break;
      case 19:
        if (t.flags & 128)
          return ac(
            e,
            t,
            n
          );
        if (u = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Vi(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), u) {
          if (a)
            return ac(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Gr(t, Gt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, O4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ii(t, wt, e.memoizedState.cache);
    }
    return qa(e, t, n);
  }
  function Y4(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        At = !0;
      else {
        if (!ic(e, n) && (t.flags & 128) === 0)
          return At = !1, xh(
            e,
            t,
            n
          );
        At = (e.flags & 131072) !== 0;
      }
    else
      At = !1, Re && (t.flags & 1048576) !== 0 && _f(t, Nr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Zi(t.elementType), t.type = e, typeof e == "function")
            co(e) ? (a = $i(e, a), t.tag = 1, t = N4(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = Wo(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === K) {
                t.tag = 11, t = B4(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === re) {
                t.tag = 14, t = R4(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === oe) {
                t.tag = 10, t.type = e, t = Q4(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Se(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Wo(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, u = $i(
          a,
          t.pendingProps
        ), N4(
          e,
          t,
          a,
          u,
          n
        );
      case 3:
        e: {
          if ($t(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          u = s.element, To(e, t), Vr(t, a, null, n);
          var m = t.memoizedState;
          if (a = m.cache, ii(t, wt, a), a !== s.cache && vo(
            t,
            [wt],
            n,
            !0
          ), qr(), a = m.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = k4(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== u) {
              u = Gn(
                Error(r(424)),
                t
              ), kr(u), t = k4(
                e,
                t,
                a,
                n
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (it = In(e.firstChild), Dt = t, Re = !0, ni = null, Zn = !0, n = Of(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Yi(), a === u) {
              t = qa(
                e,
                t,
                n
              );
              break e;
            }
            Ot(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ql(e, t), e === null ? (n = md(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Re || (t.stateNode = K3(
          t.type,
          t.pendingProps,
          st.current,
          t
        )) : t.memoizedState = md(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Yn(t), e === null && Re && (a = t.stateNode = od(
          t.type,
          t.pendingProps,
          st.current
        ), Dt = t, Zn = !0, u = it, _i(t.type) ? (e1 = u, it = In(a.firstChild)) : it = u), Ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), ql(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((u = a = it) && (a = h8(
          a,
          t.type,
          t.pendingProps,
          Zn
        ), a !== null ? (t.stateNode = a, Dt = t, it = In(a.firstChild), Zn = !1, u = !0) : u = !1), u || ai(t)), Yn(t), u = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, a = s.children, Gc(u, s) ? a = null : m !== null && Gc(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = Oo(
          e,
          t,
          oh,
          null,
          null,
          n
        ), ur._currentValue = u), ql(e, t), Ot(e, t, a, n), t.child;
      case 6:
        return e === null && Re && ((e = n = it) && (n = p8(
          n,
          t.pendingProps,
          Zn
        ), n !== null ? (t.stateNode = n, Dt = t, it = null, e = !0) : e = !1), e || ai(t)), null;
      case 13:
        return F4(e, t, n);
      case 4:
        return $t(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ii(
          t,
          null,
          a,
          n
        ) : Ot(e, t, a, n), t.child;
      case 11:
        return B4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, ql(e, t), Ot(e, t, a, n), t.child;
      case 8:
        return Ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Q4(e, t, n);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, Gi(t), u = qt(u), a = a(u), t.flags |= 1, Ot(e, t, a, n), t.child;
      case 14:
        return R4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return M4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return ac(e, t, n);
      case 31:
        return vh(e, t, n);
      case 22:
        return O4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Gi(t), a = qt(wt), e === null ? (u = bo(), u === null && (u = tt, s = _o(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= n), u = s), t.memoizedState = { parent: a, cache: u }, Co(t), ii(t, wt, u)) : ((e.lanes & n) !== 0 && (To(e, t), Vr(t, null, null, n), qr()), u = e.memoizedState, s = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), ii(t, wt, a)) : (a = s.cache, ii(t, wt, a), a !== u.cache && vo(
          t,
          [wt],
          n,
          !0
        ))), Ot(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Re && i0(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : ql(e, t), Ot(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Va(e) {
    e.flags |= 4;
  }
  function lc(e, t, n, a, u) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? yd(t, a) : yd(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (C3()) e.flags |= 8192;
        else
          throw Ji = f0, So;
    } else e.flags &= -16777217;
  }
  function q4(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !vd(t))
      if (C3()) e.flags |= 8192;
      else
        throw Ji = f0, So;
  }
  function R0(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? g2() : 536870912, e.lanes |= t, Zl |= t);
  }
  function Ir(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function lt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function bh(e, t, n) {
    var a = t.pendingProps;
    switch (ho(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return lt(t), null;
      case 1:
        return lt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ha(wt), Ht(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Nl(t) ? Va(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, go())), lt(t), null;
      case 26:
        var u = t.type, s = t.memoizedState;
        return e === null ? (Va(t), s !== null ? (lt(t), q4(t, s)) : (lt(t), lc(
          t,
          u,
          null,
          a,
          n
        ))) : s ? s !== e.memoizedState ? (Va(t), lt(t), q4(t, s)) : (lt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Va(t), lt(t), lc(
          t,
          u,
          e,
          a,
          n
        )), null;
      case 27:
        if (na(t), n = st.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Va(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ve.current, Nl(t) ? bf(t) : (e = od(u, a, n), t.stateNode = e, Va(t));
        }
        return lt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (na(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Va(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Ve.current, Nl(t))
            bf(t);
          else {
            var m = uu(
              st.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? m.createElement("select", {
                      is: a.is
                    }) : m.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? m.createElement(u, { is: a.is }) : m.createElement(u);
                }
            }
            s[Yt] = t, s[cn] = a;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = s;
            e: switch (Xt(s, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Va(t);
          }
        }
        return lt(t), t.subtreeFlags &= -33554433, lc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Va(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = st.current, Nl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, u = Dt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            e[Yt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Y3(e.nodeValue, n)), e || ai(t, !0);
          } else
            e = uu(e).createTextNode(
              a
            ), e[Yt] = t, t.stateNode = e;
        }
        return lt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Nl(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[Yt] = t;
            } else
              Yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), e = !1;
          } else
            n = go(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (An(t), t) : (An(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return lt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Nl(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Yt] = t;
            } else
              Yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), u = !1;
          } else
            u = go(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (An(t), t) : (An(t), null);
        }
        return An(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== u && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), R0(t, t.updateQueue), lt(t), null);
      case 4:
        return Ht(), e === null && Hc(t.stateNode.containerInfo), t.flags |= 67108864, lt(t), null;
      case 10:
        return Ha(t.type), lt(t), null;
      case 19:
        if (Ro(t), a = t.memoizedState, a === null) return lt(t), null;
        if (u = (t.flags & 128) !== 0, s = a.rendering, s === null)
          if (u) Ir(a, !1);
          else {
            if (_t !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = p0(e), s !== null) {
                  for (t.flags |= 128, Ir(a, !1), e = s.updateQueue, t.updateQueue = e, R0(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    gf(n, e), n = n.sibling;
                  return Gr(
                    t,
                    Gt.current & 1 | 2
                  ), Re && Fa(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && ne() > Y0 && (t.flags |= 128, u = !0, Ir(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = p0(s), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, R0(t, e), Ir(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !s.alternate && !Re)
                return lt(t), null;
            } else
              2 * ne() - a.renderingStartTime > Y0 && n !== 536870912 && (t.flags |= 128, u = !0, Ir(a, !1), t.lanes = 4194304);
          a.isBackwards ? (s.sibling = t.child, t.child = s) : (e = a.last, e !== null ? e.sibling = s : t.child = s, a.last = s);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = ne(), e.sibling = null, s = Gt.current, s = u ? s & 1 | 2 : s & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || Re ? Gr(t, s) : (n = s, Le(Vt, t), Le(Gt, n), Pt === null && (Pt = t)), Re && Fa(t, a.treeForkCount), e;
        }
        return lt(t), null;
      case 22:
      case 23:
        return An(t), Eo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (lt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : lt(t), n = t.updateQueue, n !== null && R0(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && je(Xi), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ha(wt), lt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, lt(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Sh(e, t) {
    switch (ho(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ha(wt), Ht(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return na(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (An(t), t.alternate === null)
            throw Error(r(340));
          Yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (An(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ro(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ht(), null;
      case 10:
        return Ha(t.type), null;
      case 22:
      case 23:
        return An(t), Eo(), e !== null && je(Xi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ha(wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function V4(e, t) {
    switch (ho(t), t.tag) {
      case 3:
        Ha(wt), Ht();
        break;
      case 26:
      case 27:
      case 5:
        na(t);
        break;
      case 4:
        Ht();
        break;
      case 31:
        t.memoizedState !== null && An(t);
        break;
      case 13:
        An(t);
        break;
      case 19:
        Ro(t);
        break;
      case 10:
        Ha(t.type);
        break;
      case 22:
      case 23:
        An(t), Eo(), e !== null && je(Xi);
        break;
      case 24:
        Ha(wt);
    }
  }
  function Wr(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var s = n.create, m = n.inst;
            a = s(), m.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (x) {
      Xe(t, t.return, x);
    }
  }
  function di(e, t, n) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var m = a.inst, x = m.destroy;
            if (x !== void 0) {
              m.destroy = void 0, u = t;
              var C = n, M = x;
              try {
                M();
              } catch (N) {
                Xe(
                  u,
                  C,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (N) {
      Xe(t, t.return, N);
    }
  }
  function G4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Lf(t, n);
      } catch (a) {
        Xe(e, e.return, a);
      }
    }
  }
  function K4(e, t, n) {
    n.props = $i(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Xe(e, t, a);
    }
  }
  function ya(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, s = Da(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = P3(s)), a = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new On(e);
              v(
                e.child,
                !1,
                d8,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (x) {
      Xe(e, t, x);
    }
  }
  function Kt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Xe(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          Xe(e, t, u);
        }
      else n.current = null;
  }
  function M0(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        ld(
          e.stateNode,
          t[n]
        );
  }
  function X4(e) {
    for (var t = e.return; t !== null && (uc(t) && ld(e.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function $r(e) {
    for (var t = e.return; t !== null && (uc(t) && m8(e.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function rc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function uc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function sc(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (u) {
      Xe(e, e.return, u);
    }
  }
  function oc(e, t, n) {
    try {
      var a = e.stateNode;
      Zh(a, e.type, n, t), a[cn] = t;
    } catch (u) {
      Xe(e, e.return, u);
    }
  }
  function Z4(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && _i(e.type) || e.tag === 4;
  }
  function cc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Z4(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && _i(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function fc(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(u), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ha)), M0(e, a), Ye = !0;
    else if (u !== 4 && (u === 27 && (M0(e, a), a = null, _i(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (fc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        fc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function O0(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? n.insertBefore(u, t) : n.appendChild(u), M0(e, a), Ye = !0;
    else if (u !== 4 && (u === 27 && (M0(e, a), a = null, _i(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (O0(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        O0(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function J4(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Xt(t, a, n), t[Yt] = e, t[cn] = n;
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  var j0 = !1, En = null;
  function I4(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (j0 = !0);
  }
  var va = null;
  function W4() {
    var e = va;
    return va = null, e;
  }
  var dn = 0;
  function Vl(e, t, n, a, u) {
    return dn = 0, $4(
      e.child,
      t,
      n,
      a,
      u
    );
  }
  function $4(e, t, n, a, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (a !== null) {
          var x = Zc(m);
          a.push(x), x.view && (s = !0);
        } else
          s || Zc(m).view && (s = !0);
        j0 = !0, W3(
          m,
          dn === 0 ? t : t + "_" + dn,
          n
        ), dn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || $4(
        e.child,
        t,
        n,
        a,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function _a(e, t) {
    for (; e !== null; )
      e.tag === 5 ? $3(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || _a(
        e.child,
        t
      )), e = e.sibling;
  }
  function L0(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (L0(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = Na(t.default, t.share), t !== "none" && (Vl(
            e,
            n,
            t,
            null,
            !1
          ) || _a(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function dc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, u = Da(a, n), s = Na(
        a.default,
        n.paired ? a.share : a.enter
      );
      s !== "none" ? Vl(e, u, s, null, !1) ? (L0(e), n.paired || t || $l(e, a.onEnter)) : _a(e.child, !1) : L0(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        dc(e, t), e = e.sibling;
    else L0(e);
  }
  function mc(e) {
    if (En !== null && En.size !== 0) {
      var t = En;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var s = Na(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Vl(
                    e,
                    a,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, u.paired = s, s.paired = u, $l(e, n.onShare)) : _a(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            mc(e);
          }
          e = e.sibling;
        }
    }
  }
  function hc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Da(t, e.stateNode), a = En !== null ? En.get(n) : void 0, u = Na(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Vl(e, n, u, null, !1) ? a !== void 0 ? (u = e.stateNode, a.paired = u, u.paired = a, En.delete(n), $l(e, t.onShare)) : $l(e, t.onExit) : _a(e.child, !1)), En !== null && mc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        hc(e), e = e.sibling;
    else
      En !== null && mc(e);
  }
  function P4(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Da(t, e.stateNode);
        t = Na(t.default, t.update), e.flags &= -5, t !== "none" && Vl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && P4(e);
      e = e.sibling;
    }
  }
  function pc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, _a(e.child, !1));
          }
          pc(e);
        }
        e = e.sibling;
      }
  }
  function D0(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, _a(e.child, !1), pc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        D0(e), e = e.sibling;
    else pc(e);
  }
  function e3(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? _a(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && e3(e), e = e.sibling;
  }
  function gc(e, t, n, a, u, s, m) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var C = t.stateNode;
        if (s !== null && dn < s.length) {
          var M = s[dn], N = Zc(C);
          (M.view || N.view) && (x = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (N.clip) q = !0;
            else {
              q = M.rect;
              var B = N.rect;
              q = q.y !== B.y || q.x !== B.x || q.height !== B.height || q.width !== B.width;
            }
          q && (e.flags |= 4), N.abs ? N = !M.abs : (M = M.rect, N = N.rect, N = M.height !== N.height || M.width !== N.width), N && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && W3(
          C,
          dn === 0 ? n : n + "_" + dn,
          u
        ), x && (e.flags & 4) !== 0 || (va === null && (va = []), va.push(
          C,
          dn === 0 ? a : a + "_" + dn,
          t.memoizedProps
        )), dn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : gc(
        e,
        t.child,
        n,
        a,
        u,
        s,
        m
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function t3(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, u = Da(n, a), s = Na(n.default, n.update), m;
        m = e.memoizedState, e.memoizedState = null, a = e;
        var x = e.child;
        dn = 0, u = gc(
          a,
          x,
          u,
          u,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && u && $l(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && t3(e);
      e = e.sibling;
    }
  }
  var Nt = !1, Ge = !1, xa = !1, yc = !1, n3 = typeof WeakSet == "function" ? WeakSet : Set, kt = null, ba = !1, Pr = !1, N0 = !1, vc = !1;
  function Ch(e, t, n) {
    if (e = e.containerInfo, qc = sr, e = rf(e), ao(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var s = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, m.nodeType;
            } catch {
              a = null;
              break e;
            }
            var x = 0, C = -1, M = -1, N = 0, q = 0, B = e, L = null;
            t: for (; ; ) {
              for (var P; B !== a || s !== 0 && B.nodeType !== 3 || (C = x + s), B !== m || u !== 0 && B.nodeType !== 3 || (M = x + u), B.nodeType === 3 && (x += B.nodeValue.length), (P = B.firstChild) !== null; )
                L = B, B = P;
              for (; ; ) {
                if (B === e) break t;
                if (L === a && ++N === s && (C = x), L === m && ++q === u && (M = x), (P = B.nextSibling) !== null) break;
                B = L, L = B.parentNode;
              }
              B = P;
            }
            a = C === -1 || M === -1 ? null : { start: C, end: M };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Vc = { focusedElem: e, selectionRange: a }, sr = !1, n = (n & 335544064) === n, kt = t, t = n ? 9270 : 1024; kt !== null; ) {
      if (e = kt, n && (a = e.deletions, a !== null))
        for (s = 0; s < a.length; s++)
          n && hc(a[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && I4(e), k0(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && hc(a), k0(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && I4(e), k0(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, kt = a) : (n && P4(e), k0(n));
      }
    }
    En = null;
  }
  function k0(e) {
    for (; kt !== null; ) {
      var t = kt, n = e, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            n = void 0, u = a.memoizedProps, a = a.memoizedState;
            var s = t.stateNode;
            try {
              var m = $i(
                t.type,
                u
              );
              n = s.getSnapshotBeforeUpdate(
                m,
                a
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (x) {
              Xe(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              Wc(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Wc(a);
                  break;
                default:
                  a.textContent = "";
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
          n && a !== null && (n = Da(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = Na(u.default, u.update), u !== "none" && Vl(
            a,
            n,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, kt = a;
        break;
      }
      kt = t.return;
    }
  }
  function a3(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Sa(e, n), a & 4 && Wr(5, n);
        break;
      case 1:
        if (Sa(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Xe(n, n.return, m);
            }
          else {
            var u = $i(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Xe(
                n,
                n.return,
                m
              );
            }
          }
        a & 64 && G4(n), a & 512 && ya(n, n.return);
        break;
      case 3:
        if (Sa(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Lf(e, t);
          } catch (m) {
            Xe(n, n.return, m);
          }
        }
        break;
      case 27:
        t === null && a & 4 && J4(n);
      case 26:
      case 5:
        Sa(e, n), t === null && a & 4 && sc(n), a & 512 && ya(n, n.return);
        break;
      case 12:
        Sa(e, n);
        break;
      case 31:
        Sa(e, n), a & 4 && u3(e, n);
        break;
      case 13:
        Sa(e, n), a & 4 && s3(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Dh.bind(
          null,
          n
        ), g8(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Nt, !a) {
          var s = t !== null && t.memoizedState !== null || Ge;
          t = Nt, u = Ge, Nt = a, (Ge = s) && !u ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), ua(
            e,
            n,
            a
          )) : Sa(e, n), Nt = t, Ge = u;
        }
        break;
      case 30:
        Sa(e, n), a & 512 && ya(n, n.return);
        break;
      case 7:
        a & 512 && ya(n, n.return);
      default:
        Sa(e, n);
    }
  }
  function _c(e, t) {
    for (e = e.child; e !== null; )
      i3(e, t), e = e.sibling;
  }
  function i3(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = e.stateNode, s = e.memoizedProps.style, m = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (C) {
          Xe(e, e.return, C);
        }
        xc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ye = !0;
        } catch (C) {
          Xe(e, e.return, C);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? I3(x, !0) : I3(e.stateNode, !1);
        } catch (C) {
          Xe(e, e.return, C);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && _c(e, t);
        break;
      default:
        _c(e, t);
    }
  }
  function xc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              i3(n, a);
              break e;
            case 22:
              n.memoizedState === null && xc(n, a);
              break e;
            default:
              xc(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function l3(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, l3(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Yu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ct = null, mn = !1;
  function la(e, t, n) {
    for (n = n.child; n !== null; )
      r3(e, t, n), n = n.sibling;
  }
  function r3(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function")
      try {
        jt.onCommitFiberUnmount(da, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ge || Kt(n, t), la(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ge && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ge || Kt(n, t), $r(n);
        var a = ct, u = mn;
        _i(n.type) && (ct = n.stateNode, mn = !1), la(
          e,
          t,
          n
        ), cd(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), ct = a, mn = u;
        break;
      case 5:
        Ge || Kt(n, t), $r(n);
      case 6:
        if (n.tag === 6 && $r(n), a = ct, u = mn, ct = null, la(
          e,
          t,
          n
        ), ct = a, mn = u, ct !== null)
          if (mn)
            try {
              (ct.nodeType === 9 ? ct.body : ct.nodeName === "HTML" ? ct.ownerDocument.body : ct).removeChild(n.stateNode), Ye = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
          else
            try {
              ct.removeChild(n.stateNode), Ye = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        ct !== null && (mn ? (e = ct, J3(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), or(e)) : J3(ct, n.stateNode));
        break;
      case 4:
        a = ct, u = mn, ct = n.stateNode.containerInfo, mn = !0, la(
          e,
          t,
          n
        ), ct = a, mn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        di(2, n, t), Ge || di(4, n, t), la(
          e,
          t,
          n
        );
        break;
      case 1:
        Ge || (Kt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && K4(
          n,
          t,
          a
        )), la(
          e,
          t,
          n
        );
        break;
      case 21:
        la(
          e,
          t,
          n
        );
        break;
      case 22:
        Ge = (a = Ge) || n.memoizedState !== null, la(
          e,
          t,
          n
        ), Ge = a;
        break;
      case 30:
        Kt(n, t), la(
          e,
          t,
          n
        );
        break;
      case 7:
        Ge || Kt(n, t), la(
          e,
          t,
          n
        );
        break;
      default:
        la(
          e,
          t,
          n
        );
    }
  }
  function u3(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        or(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function s3(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        or(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function Th(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new n3()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new n3()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function F0(e, t) {
    var n = Th(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = Nh.bind(null, e, a);
        a.then(u, u);
      }
    });
  }
  function sn(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var s = a[u], m = e, x = t, C = x;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (_i(C.type)) {
                ct = C.stateNode, mn = !1;
                break e;
              }
              break;
            case 5:
              ct = C.stateNode, mn = !1;
              break e;
            case 3:
            case 4:
              ct = C.stateNode.containerInfo, mn = !0;
              break e;
          }
          C = C.return;
        }
        if (ct === null) throw Error(r(160));
        r3(m, x, s), ct = null, mn = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        o3(t, e, n), t = t.sibling;
  }
  var ra = null;
  function o3(e, t, n) {
    var a = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var s = 0; s < a.length; s++) {
            var m = a[s];
            m.ref.impl = m.nextImpl;
          }
        sn(t, e, n), on(e), u & 4 && (di(3, e, e.return), Wr(3, e), di(5, e, e.return));
        break;
      case 1:
        sn(t, e, n), on(e), u & 512 && (Ge || a === null || Kt(a, a.return)), u & 64 && Nt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (s = ra, sn(t, e, n), on(e), u & 512 && (Ge || a === null || Kt(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Nt)
                  e.stateNode = K3(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, u = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[wr] || a[Yt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Xt(a, t, n), a[Yt] = e, Lt(a), t = a;
                        break e;
                      case "link":
                        if (s = gd(
                          "link",
                          "href",
                          u
                        ).get(t + (n.href || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Xt(a, t, n), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (s = gd(
                          "meta",
                          "content",
                          u
                        ).get(t + (n.content || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Xt(a, t, n), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[Yt] = e, Lt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Nt || i1(s, e.type, e.stateNode);
            else
              e.stateNode = pd(
                s,
                n,
                e.memoizedProps
              );
          else
            u !== n ? (u === null ? (t = a.stateNode, t === null || Ge || t.parentNode.removeChild(t)) : u.count--, n === null ? Nt || i1(s, e.type, e.stateNode) : pd(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && oc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        sn(t, e, n), on(e), u & 512 && (Ge || a === null || Kt(a, a.return)), a !== null && u & 4 && oc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (s = xa, xa = !1, sn(t, e, n), xa = s, on(e), u & 512 && (Ge || a === null || Kt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            zl(t, ""), Ye = !0;
          } catch (N) {
            Xe(e, e.return, N);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, oc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (yc = !0);
        break;
      case 6:
        if (sn(t, e, n), on(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ye = !0;
          } catch (N) {
            Xe(e, e.return, N);
          }
        }
        break;
      case 3:
        if (Ye = !1, P0 = null, s = ra, ra = su(t.containerInfo), sn(t, e, n), ra = s, on(e), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            or(t.containerInfo);
          } catch (N) {
            Xe(e, e.return, N);
          }
        yc && (yc = !1, c3(e)), Ye = !1;
        break;
      case 4:
        u = xa, xa = Nt, a = B2(), s = ra, ra = su(
          e.stateNode.containerInfo
        ), sn(t, e, n), on(e), ra = s, Ye && Pr && (N0 = !0), Ye = a, xa = u;
        break;
      case 12:
        sn(t, e, n), on(e);
        break;
      case 31:
        sn(t, e, n), on(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, F0(e, t)));
        break;
      case 13:
        sn(t, e, n), on(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Q0 = ne()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, F0(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = a !== null && a.memoizedState !== null;
        var x = Nt, C = Ge, M = xa;
        Nt = x || s, xa = M || s, Ge = C || m, sn(t, e, n), Ge = C, xa = M, Nt = x, on(e), u & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || a === null || m || Nt || Ge || (t = m || Ge, n = Nt, a = Ge, Nt = s || Nt, Ge = t, mi(e, 2), Nt = n, Ge = a), !s && xa || _c(e, s)), u & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, F0(e, n))));
        break;
      case 19:
        sn(t, e, n), on(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, F0(e, t)));
        break;
      case 30:
        u & 512 && (Ge || a === null || Kt(a, a.return)), u = B2(), s = Pr, m = (n & 335544064) === n, x = e.memoizedProps, Pr = m && Na(
          x.default,
          x.update
        ) !== "none", sn(t, e, n), on(e), m && a !== null && Ye && (e.flags |= 4), Pr = s, Ye = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Ge || a === null || Kt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        sn(t, e, n), on(e);
    }
  }
  function on(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Z4(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = e.return; u !== null; ) {
          if (uc(u)) {
            var s = u.stateNode;
            a === null ? a = [s] : a.push(s);
          }
          if (rc(u)) break;
          u = u.return;
        }
        var m = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, C = cc(e);
            O0(
              e,
              C,
              x,
              m
            );
            break;
          case 5:
            var M = n.stateNode;
            n.flags & 32 && (zl(M, ""), n.flags &= -33);
            var N = cc(e);
            O0(
              e,
              N,
              M,
              m
            );
            break;
          case 3:
          case 4:
            var q = n.stateNode.containerInfo, B = cc(e);
            fc(
              e,
              B,
              q,
              m
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (L) {
        Xe(e, e.return, L);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function c3(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        c3(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, sr = !0, t.reset(), sr = !1), e = e.sibling;
      }
  }
  function Gl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        f3(t, e), t = t.sibling;
    else t3(t);
  }
  function f3(e, t) {
    var n = e.alternate;
    if (n === null) dc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (vc = ba = !1, W4(), Gl(t, e), !ba && !N0) {
            if (e = va, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var u = e[a + 1];
                $3(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), vc = !0;
          }
          va = null;
          break;
        case 5:
          Gl(t, e);
          break;
        case 4:
          a = ba, ba = !1, Gl(t, e), ba && (N0 = !0), ba = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? dc(e, !1) : Gl(t, e));
          break;
        case 30:
          a = ba, u = W4(), ba = !1, Gl(t, e), ba && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = Da(s, m), m = Da(n.memoizedProps, m);
          var x = Na(s.default, s.update);
          x === "none" ? t = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, dn = 0, t = gc(
            e,
            n,
            t,
            m,
            x,
            s,
            !0
          ), dn !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? ($l(
            e,
            e.memoizedProps.onUpdate
          ), va = u) : u !== null && (u.push.apply(u, va), va = u), ba = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Gl(t, e);
      }
  }
  function Sa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        a3(e, t.alternate, t), t = t.sibling;
  }
  function mi(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          di(4, n, n.return), mi(
            n,
            a
          );
          break;
        case 1:
          Kt(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && K4(
            n,
            n.return,
            u
          ), mi(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && cd(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Kt(n, n.return), n.tag !== 5 && n.tag !== 27 || $r(n), mi(
            n,
            a
          );
          break;
        case 6:
          $r(n);
          break;
        case 26:
          Kt(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || Ge || u.parentNode.removeChild(u), mi(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && mi(
            n,
            a
          );
          break;
        case 30:
          Kt(n, n.return), mi(
            n,
            a
          );
          break;
        case 7:
          Kt(n, n.return);
        default:
          mi(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ua(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = e, s = t, m = s.flags, x = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          ua(
            u,
            s,
            n
          ), Wr(4, s);
          break;
        case 1:
          if (ua(
            u,
            s,
            n
          ), a = s, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (N) {
              Xe(a, a.return, N);
            }
          if (a = s, u = a.updateQueue, u !== null) {
            var C = a.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  jf(M[u], C);
            } catch (N) {
              Xe(a, a.return, N);
            }
          }
          x && m & 64 && G4(s), ya(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && J4(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || X4(s), ua(
            u,
            s,
            n
          ), x && a === null && m & 4 && sc(s), ya(s, s.return);
          break;
        case 6:
          X4(s);
          break;
        case 26:
          C = s.stateNode, s.memoizedState !== null || C === null || Nt || i1(
            su(C.ownerDocument),
            s.type,
            C
          ), ua(
            u,
            s,
            n
          ), x && a === null && m & 4 && sc(s), ya(s, s.return);
          break;
        case 12:
          ua(
            u,
            s,
            n
          );
          break;
        case 31:
          ua(
            u,
            s,
            n
          ), x && m & 4 && u3(u, s);
          break;
        case 13:
          ua(
            u,
            s,
            n
          ), x && m & 4 && s3(u, s);
          break;
        case 22:
          s.memoizedState === null && ua(
            u,
            s,
            n
          ), ya(s, s.return);
          break;
        case 30:
          ua(
            u,
            s,
            n
          ), ya(s, s.return);
          break;
        case 7:
          ya(s, s.return);
        default:
          ua(
            u,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function bc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Fr(n));
  }
  function Sc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Fr(e));
  }
  function Jn(e, t, n, a) {
    var u = (n & 335544064) === n;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        d3(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else u && e3(t);
  }
  function d3(e, t, n, a) {
    var u = (n & 335544064) === n;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && D0(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Jn(
          e,
          t,
          n,
          a
        ), s & 2048 && Wr(9, t);
        break;
      case 1:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Jn(
          e,
          t,
          n,
          a
        ), u && vc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Fr(s)));
        break;
      case 12:
        if (s & 2048) {
          Jn(
            e,
            t,
            n,
            a
          ), s = t.stateNode;
          try {
            var m = t.memoizedProps, x = m.id, C = m.onPostCommit;
            typeof C == "function" && C(
              x,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Xe(t, t.return, M);
          }
        } else
          Jn(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, x = t.alternate, t.memoizedState !== null ? (u && x !== null && x.memoizedState === null && D0(x), m._visibility & 2 ? Jn(
          e,
          t,
          n,
          a
        ) : eu(
          e,
          t
        )) : (u && x !== null && x.memoizedState !== null && D0(t), m._visibility & 2 ? Jn(
          e,
          t,
          n,
          a
        ) : (m._visibility |= 2, Kl(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && bc(x, t);
        break;
      case 24:
        Jn(
          e,
          t,
          n,
          a
        ), s & 2048 && Sc(t.alternate, t);
        break;
      case 30:
        u && (s = t.alternate, s !== null && (_a(s.child, !0), _a(t.child, !0))), Jn(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Jn(
          e,
          t,
          n,
          a
        );
    }
  }
  function Kl(e, t, n, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, m = t, x = n, C = a, M = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Kl(
            s,
            m,
            x,
            C,
            u
          ), Wr(8, m);
          break;
        case 23:
          break;
        case 22:
          var N = m.stateNode;
          m.memoizedState !== null ? N._visibility & 2 ? Kl(
            s,
            m,
            x,
            C,
            u
          ) : eu(
            s,
            m
          ) : (N._visibility |= 2, Kl(
            s,
            m,
            x,
            C,
            u
          )), u && M & 2048 && bc(
            m.alternate,
            m
          );
          break;
        case 24:
          Kl(
            s,
            m,
            x,
            C,
            u
          ), u && M & 2048 && Sc(m.alternate, m);
          break;
        default:
          Kl(
            s,
            m,
            x,
            C,
            u
          );
      }
      t = t.sibling;
    }
  }
  function eu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            eu(n, a), u & 2048 && bc(
              a.alternate,
              a
            );
            break;
          case 24:
            eu(n, a), u & 2048 && Sc(a.alternate, a);
            break;
          default:
            eu(n, a);
        }
        t = t.sibling;
      }
  }
  var Pi = 8192;
  function el(e, t, n) {
    if (e.subtreeFlags & Pi)
      for (e = e.child; e !== null; )
        m3(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function m3(e, t, n) {
    switch (e.tag) {
      case 26:
        el(
          e,
          t,
          n
        ), e.flags & Pi && (e.memoizedState !== null ? R8(
          n,
          ra,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && xd(n, e)));
        break;
      case 5:
        el(
          e,
          t,
          n
        ), e.flags & Pi && (e = e.stateNode, (t & 335544128) === t && xd(n, e));
        break;
      case 3:
      case 4:
        var a = ra;
        ra = su(e.stateNode.containerInfo), el(
          e,
          t,
          n
        ), ra = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Pi, Pi = 16777216, el(
          e,
          t,
          n
        ), Pi = a) : el(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Pi) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var u = e.stateNode;
          u.paired = null, En === null && (En = /* @__PURE__ */ new Map()), En.set(a, u);
        }
        el(
          e,
          t,
          n
        );
        break;
      default:
        el(
          e,
          t,
          n
        );
    }
  }
  function h3(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function tu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          kt = a, g3(
            a,
            e
          );
        }
      h3(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        p3(e), e = e.sibling;
  }
  function p3(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        tu(e), e.flags & 2048 && di(9, e, e.return);
        break;
      case 3:
        tu(e);
        break;
      case 12:
        tu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, U0(e)) : tu(e);
        break;
      default:
        tu(e);
    }
  }
  function U0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          kt = a, g3(
            a,
            e
          );
        }
      h3(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          di(8, t, t.return), U0(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, U0(t));
          break;
        default:
          U0(t);
      }
      e = e.sibling;
    }
  }
  function g3(e, t) {
    for (; kt !== null; ) {
      var n = kt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          di(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Fr(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, kt = a;
      else
        e: for (n = e; kt !== null; ) {
          a = kt;
          var u = a.sibling, s = a.return;
          if (l3(a), a === n) {
            kt = null;
            break e;
          }
          if (u !== null) {
            u.return = s, kt = u;
            break e;
          }
          kt = s;
        }
    }
  }
  var wh = {
    getCacheForType: function(e) {
      var t = qt(wt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return qt(wt).controller.signal;
    }
  }, zh = typeof WeakMap == "function" ? WeakMap : Map, qe = 0, tt = null, Me = null, Ne = 0, Ke = 0, Bn = null, hi = !1, Xl = !1, Cc = !1, Ga = 0, _t = 0, pi = 0, tl = 0, H0 = 0, Rn = 0, Zl = 0, nu = null, hn = null, Tc = !1, Q0 = 0, y3 = 0, Y0 = 1 / 0, q0 = null, gi = null, ht = 0, sa = null, nl = null, Ca = 0, wc = 0, zc = null, v3 = null, Jl = null, Il = null, Wl = null, au = 0, V0 = null;
  function Mn() {
    return (qe & 2) !== 0 && Ne !== 0 ? Ne & -Ne : te.T !== null ? Nc() : x2();
  }
  function _3() {
    if (Rn === 0)
      if ((Ne & 536870912) === 0 || Re) {
        var e = $a;
        $a <<= 1, ($a & 3932160) === 0 && ($a = 262144), Rn = e;
      } else Rn = 536870912;
    return e = Vt.current, e !== null && (e.flags |= 32), Rn;
  }
  function $l(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = P3(
        Da(e.memoizedProps, n)
      )), Il === null && (Il = []), Il.push(t.bind(null, a));
    }
  }
  function pn(e, t, n) {
    (e === tt && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (Pl(e, 0), yi(
      e,
      Ne,
      Rn,
      !1
    )), Tr(e, n), ((qe & 2) === 0 || e !== tt) && (e === tt && ((qe & 2) === 0 && (tl |= n), _t === 4 && yi(
      e,
      Ne,
      Rn,
      !1
    )), Ta(e));
  }
  function x3(e, t, n) {
    if ((qe & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Cr(e, t), u = a ? Bh(e, t) : Ec(e, t, !0), s = a;
    do {
      if (u === 0) {
        Xl && !a && yi(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Ah(n)) {
          u = Ec(e, t, !1), s = !1;
          continue;
        }
        if (u === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var x = e;
              u = nu;
              var C = x.current.memoizedState.isDehydrated;
              if (C && (Pl(x, m).flags |= 256), m = Ec(
                x,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Cc && !C) {
                  x.errorRecoveryDisabledLanes |= s, tl |= s, u = 4;
                  break e;
                }
                s = hn, hn = u, s !== null && (hn === null ? hn = s : hn.push.apply(
                  hn,
                  s
                ));
              }
              u = m;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pl(e, 0), yi(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, s = u, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              yi(
                a,
                t,
                Rn,
                !hi
              );
              break e;
            case 2:
              hn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Q0 + 300 - ne(), 10 < u)) {
            if (yi(
              a,
              t,
              Rn,
              !hi
            ), Di(a, 0, !0) !== 0) break e;
            Ca = t, a.timeoutHandle = Xc(
              b3.bind(
                null,
                a,
                n,
                hn,
                q0,
                Tc,
                t,
                Rn,
                tl,
                Zl,
                hi,
                s,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          b3(
            a,
            n,
            hn,
            q0,
            Tc,
            t,
            Rn,
            tl,
            Zl,
            hi,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ta(e);
  }
  function b3(e, t, n, a, u, s, m, x, C, M, N, q, B, L) {
    e.timeoutHandle = -1;
    var P = t.subtreeFlags, se = (s & 335544064) === s;
    if (q = null, (se || P & 8192 || (P & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ha
    }, En = null, m3(
      t,
      s,
      q
    ), se && (P = q, se = e.containerInfo, se = (se.nodeType === 9 ? se : se.ownerDocument).__reactViewTransition, se != null && (P.count++, P.waitingForViewTransition = !0, P = fu.bind(P), se.finished.then(P, P))), P = (s & 62914560) === s ? Q0 - ne() : (s & 4194048) === s ? y3 - ne() : 0, P = M8(
      q,
      P
    ), P !== null)) {
      Ca = s, e.cancelPendingCommit = P(
        B3.bind(
          null,
          e,
          t,
          s,
          n,
          a,
          u,
          m,
          x,
          C,
          M,
          N,
          q,
          null,
          B,
          L
        )
      ), yi(e, s, m, !M);
      return;
    }
    B3(
      e,
      t,
      s,
      n,
      a,
      u,
      m,
      x,
      C,
      M,
      N,
      q
    );
  }
  function Ah(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], s = u.getSnapshot;
          u = u.value;
          try {
            if (!zn(s(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function yi(e, t, n, a) {
    t = p2(e, t), t &= ~H0, t &= ~tl, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var s = 31 - Qt(u), m = 1 << s;
      a[s] = -1, u &= ~m;
    }
    n !== 0 && y2(e, n, t);
  }
  function G0() {
    return (qe & 6) === 0 ? (iu(0), !1) : !0;
  }
  function Ac() {
    if (Me !== null) {
      if (Ke === 0)
        var e = Me.return;
      else
        e = Me, Ua = qi = null, Do(e), Ul = null, Qr = 0, e = Me;
      for (; e !== null; )
        V4(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function Pl(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Wh(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ca = 0, Ac(), tt = e, Me = n = ka(e.current, null), Ne = t, Ke = 0, Bn = null, hi = !1, Xl = Cr(e, t), Cc = !1, Zl = Rn = H0 = tl = pi = _t = 0, hn = nu = null, Tc = !1, Ga = p2(e, t), Pu(), n;
  }
  function S3(e, t) {
    Ae = null, te.H = T0, t === Fl || t === c0 ? (t = Bf(), Ke = 3) : t === So ? (t = Bf(), Ke = 4) : Ke = t === Io ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Bn = t, Me === null && (_t = 1, w0(
      e,
      Gn(t, e.current)
    ));
  }
  function C3() {
    var e = Vt.current;
    return e === null ? !0 : (Ne & 4194048) === Ne ? Pt === null : (Ne & 62914560) === Ne || (Ne & 536870912) !== 0 ? e === Pt : !1;
  }
  function T3() {
    var e = te.H;
    return te.H = T0, e === null ? T0 : e;
  }
  function w3() {
    var e = te.A;
    return te.A = wh, e;
  }
  function K0() {
    _t = 4, hi || (Ne & 4194048) !== Ne && Vt.current !== null || (Xl = !0), (pi & 134217727) === 0 && (tl & 134217727) === 0 || tt === null || yi(
      tt,
      Ne,
      Rn,
      !1
    );
  }
  function Ec(e, t, n) {
    var a = qe;
    qe |= 2;
    var u = T3(), s = w3();
    (tt !== e || Ne !== t) && (q0 = null, Pl(e, t)), t = !1;
    var m = _t;
    e: do
      try {
        if (Ke !== 0 && Me !== null) {
          var x = Me, C = Bn;
          switch (Ke) {
            case 8:
              Ac(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Vt.current === null && (t = !0);
              var M = Ke;
              if (Ke = 0, Bn = null, er(e, x, C, M), n && Xl) {
                m = 0;
                break e;
              }
              break;
            default:
              M = Ke, Ke = 0, Bn = null, er(e, x, C, M);
          }
        }
        Eh(), m = _t;
        break;
      } catch (N) {
        S3(e, N);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Ua = qi = null, qe = a, te.H = u, te.A = s, Me === null && (tt = null, Ne = 0, Pu()), m;
  }
  function Eh() {
    for (; Me !== null; ) z3(Me);
  }
  function Bh(e, t) {
    var n = qe;
    qe |= 2;
    var a = T3(), u = w3();
    tt !== e || Ne !== t ? (q0 = null, Y0 = ne() + 500, Pl(e, t)) : Xl = Cr(
      e,
      t
    );
    e: do
      try {
        if (Ke !== 0 && Me !== null) {
          t = Me;
          var s = Bn;
          t: switch (Ke) {
            case 1:
              Ke = 0, Bn = null, er(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Af(s)) {
                Ke = 0, Bn = null, A3(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || tt !== e || (Ke = 7), Ta(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              Af(s) ? (Ke = 0, Bn = null, A3(t)) : (Ke = 0, Bn = null, er(e, t, s, 7));
              break;
            case 5:
              var m = null;
              switch (Me.tag) {
                case 26:
                  m = Me.memoizedState;
                case 5:
                case 27:
                  var x = Me;
                  if (m ? vd(m) : x.stateNode.complete) {
                    Ke = 0, Bn = null;
                    var C = x.sibling;
                    if (C !== null) Me = C;
                    else {
                      var M = x.return;
                      M !== null ? (Me = M, X0(M)) : Me = null;
                    }
                    break t;
                  }
              }
              Ke = 0, Bn = null, er(e, t, s, 5);
              break;
            case 6:
              Ke = 0, Bn = null, er(e, t, s, 6);
              break;
            case 8:
              Ac(), _t = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Rh();
        break;
      } catch (N) {
        S3(e, N);
      }
    while (!0);
    return Ua = qi = null, te.H = a, te.A = u, qe = n, Me !== null ? 0 : (tt = null, Ne = 0, Pu(), _t);
  }
  function Rh() {
    for (; Me !== null && !ve(); )
      z3(Me);
  }
  function z3(e) {
    var t = Y4(e.alternate, e, Ga);
    e.memoizedProps = e.pendingProps, t === null ? X0(e) : Me = t;
  }
  function A3(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = D4(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ne
        );
        break;
      case 11:
        t = D4(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ne
        );
        break;
      case 5:
        Do(t);
        var a = t;
        a === Dt && (Re ? (l0(a), a.tag === 5 && a.stateNode != null && (it = a.stateNode)) : (l0(a), Re = !0));
      default:
        V4(n, t), t = Me = gf(t, Ga), t = Y4(n, t, Ga);
    }
    e.memoizedProps = e.pendingProps, t === null ? X0(e) : Me = t;
  }
  function er(e, t, n, a) {
    Ua = qi = null, Do(t), Ul = null, Qr = 0;
    var u = t.return;
    try {
      if (yh(
        e,
        u,
        t,
        n,
        Ne
      )) {
        _t = 1, w0(
          e,
          Gn(n, e.current)
        ), Me = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw Me = u, s;
      _t = 1, w0(
        e,
        Gn(n, e.current)
      ), Me = null;
      return;
    }
    t.flags & 32768 ? (Re || a === 1 ? e = !0 : Xl || (Ne & 536870912) !== 0 ? e = !1 : (hi = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), E3(t, e)) : X0(t);
  }
  function X0(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        E3(
          t,
          hi
        );
        return;
      }
      e = t.return;
      var n = bh(
        t.alternate,
        t,
        Ga
      );
      if (n !== null) {
        Me = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    _t === 0 && (_t = 5);
  }
  function E3(e, t) {
    do {
      var n = Sh(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Me = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Me = e;
        return;
      }
      Me = e = n;
    } while (e !== null);
    _t = 6, Me = null;
  }
  function B3(e, t, n, a, u, s, m, x, C, M, N, q) {
    e.cancelPendingCommit = null;
    do
      Z0();
    while (ht !== 0);
    if ((qe & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === tt && (Me = tt = null, Ne = 0), nl = t, sa = e, Ca = n, zc = u, v3 = a, Mh(
        e,
        t,
        n,
        m,
        x,
        C,
        q
      );
    }
  }
  function Mh(e, t, n, a, u, s, m) {
    var x = t.lanes | t.childLanes;
    if (wc = x, x |= so, am(
      e,
      n,
      x,
      a,
      u,
      s
    ), Il = null, (n & 335544064) === n ? (Wl = lh(e), a = 10262) : (Wl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, kh(_e, function() {
      return Oc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), j0 = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = te.T, te.T = null, u = he.p, he.p = 2, s = qe, qe |= 4;
      try {
        Ch(e, t, n);
      } finally {
        qe = s, he.p = u, te.T = a;
      }
    }
    ht = 1, j0 ? Jl = a8(
      m,
      e.containerInfo,
      Wl,
      Bc,
      Rc,
      jh,
      Mc,
      Oc,
      Oh
    ) : (Bc(), Rc(), Mc());
  }
  function Oh(e) {
    if (ht !== 0) {
      var t = sa.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function jh() {
    ht === 3 && (ht = 0, f3(nl, sa), ht = 4);
  }
  function Bc() {
    if (ht === 1) {
      ht = 0;
      var e = sa, t = nl, n = Ca, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = te.T, te.T = null;
        var u = he.p;
        he.p = 2;
        var s = qe;
        qe |= 4;
        try {
          Pr = N0 = !1, o3(t, e, n), n = Vc;
          var m = rf(e.containerInfo), x = n.focusedElem, C = n.selectionRange;
          if (m !== x && x && x.ownerDocument && lf(
            x.ownerDocument.documentElement,
            x
          )) {
            if (C !== null && ao(x)) {
              var M = C.start, N = C.end;
              if (N === void 0 && (N = M), "selectionStart" in x)
                x.selectionStart = M, x.selectionEnd = Math.min(
                  N,
                  x.value.length
                );
              else {
                var q = x.ownerDocument || document, B = q && q.defaultView || window;
                if (B.getSelection) {
                  var L = B.getSelection(), P = x.textContent.length, se = Math.min(C.start, P), Ee = C.end === void 0 ? se : Math.min(C.end, P);
                  !L.extend && se > Ee && (m = Ee, Ee = se, se = m);
                  var R = af(
                    x,
                    se
                  ), E = af(
                    x,
                    Ee
                  );
                  if (R && E && (L.rangeCount !== 1 || L.anchorNode !== R.node || L.anchorOffset !== R.offset || L.focusNode !== E.node || L.focusOffset !== E.offset)) {
                    var j = q.createRange();
                    j.setStart(R.node, R.offset), L.removeAllRanges(), se > Ee ? (L.addRange(j), L.extend(E.node, E.offset)) : (j.setEnd(E.node, E.offset), L.addRange(j));
                  }
                }
              }
            }
            for (q = [], L = x; L = L.parentNode; )
              L.nodeType === 1 && q.push({
                element: L,
                left: L.scrollLeft,
                top: L.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < q.length; x++) {
              var Y = q[x];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          sr = !!qc, Vc = qc = null;
        } finally {
          qe = s, he.p = u, te.T = a;
        }
      }
      e.current = t, ht = 2;
    }
  }
  function Rc() {
    if (ht === 2) {
      ht = 0;
      var e = sa, t = nl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = te.T, te.T = null;
        var a = he.p;
        he.p = 2;
        var u = qe;
        qe |= 4;
        try {
          a3(e, t.alternate, t);
        } finally {
          qe = u, he.p = a, te.T = n;
        }
      }
      ht = 3;
    }
  }
  function Mc() {
    if (ht === 4 || ht === 3) {
      ht = 0;
      var e = Jl;
      Jl = null, me();
      var t = sa, n = nl, a = Ca, u = v3, s = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? ht = 5 : (ht = 0, nl = sa = null, R3(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (gi = null), Us(a), n = n.stateNode, jt && typeof jt.onCommitFiberRoot == "function")
        try {
          jt.onCommitFiberRoot(
            da,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = te.T, s = he.p, he.p = 2, te.T = null;
        try {
          for (var m = t.onRecoverableError, x = 0; x < u.length; x++) {
            var C = u[x];
            m(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          te.T = n, he.p = s;
        }
      }
      if (u = Il, m = Wl, Wl = null, u !== null && (Il = null, m === null && (m = []), e !== null))
        for (C = 0; C < u.length; C++)
          n = (0, u[C])(
            m
          ), n !== void 0 && e.finished.finally(n);
      (Ca & 3) !== 0 && Z0(), Ta(t), s = t.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? t === V0 ? au++ : (au = 0, V0 = t) : (au = 0, V0 = null), iu(0);
    }
  }
  function R3(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Fr(t)));
  }
  function Z0() {
    return Jl !== null && (Jl.skipTransition(), Jl = null), Bc(), Rc(), Mc(), Oc();
  }
  function Oc() {
    if (ht !== 5) return !1;
    var e = sa, t = wc;
    wc = 0;
    var n = Us(Ca), a = te.T, u = he.p;
    try {
      he.p = 32 > n ? 32 : n, te.T = null, n = zc, zc = null;
      var s = sa, m = Ca;
      if (ht = 0, nl = sa = null, Ca = 0, (qe & 6) !== 0) throw Error(r(331));
      var x = qe;
      if (qe |= 4, p3(s.current), d3(
        s,
        s.current,
        m,
        n
      ), qe = x, iu(0, !1), jt && typeof jt.onPostCommitFiberRoot == "function")
        try {
          jt.onPostCommitFiberRoot(da, s);
        } catch {
        }
      return !0;
    } finally {
      he.p = u, te.T = a, R3(e, t);
    }
  }
  function M3(e, t, n) {
    t = Gn(n, t), t = Jo(e.stateNode, t, 2), e = si(e, t, 2), e !== null && (Tr(e, 2), Ta(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      M3(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          M3(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (gi === null || !gi.has(a))) {
            e = Gn(n, e), n = A4(2), a = si(t, n, 2), a !== null && (E4(
              n,
              a,
              t,
              e
            ), Tr(a, 2), Ta(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function jc(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new zh();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (Cc = !0, u.add(n), e = Lh.bind(null, e, t, n), t.then(e, e));
  }
  function Lh(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, tt === e && (Ne & n) === n && ((_t === 4 || _t === 3 && (Ne & 62914560) === Ne && 300 > ne() - Q0) && (qe & 2) === 0 ? Pl(e, 0) : H0 |= n, Zl === Ne && (Zl = 0)), Ta(e);
  }
  function O3(e, t) {
    t === 0 && (t = g2()), e = Hi(e, t), e !== null && (Tr(e, t), Ta(e));
  }
  function Dh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), O3(e, n);
  }
  function Nh(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), O3(e, n);
  }
  function kh(e, t) {
    return Ma(e, t);
  }
  var tr = null, nr = null, Lc = !1, J0 = !1, Dc = !1, vi = 0;
  function Ta(e) {
    e !== nr && e.next === null && (nr === null ? tr = nr = e : nr = nr.next = e), J0 = !0, Lc || (Lc = !0, Uh());
  }
  function iu(e, t) {
    if (!Dc && J0) {
      Dc = !0;
      do
        for (var n = !1, a = tr; a !== null; ) {
          if (e !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var m = a.suspendedLanes, x = a.pingedLanes;
              s = (1 << 31 - Qt(42 | e) + 1) - 1, s &= u & ~(m & ~x), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, N3(a, s));
          } else
            s = Ne, s = Di(
              a,
              a === tt ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || Cr(a, s) || (n = !0, N3(a, s));
          a = a.next;
        }
      while (n);
      Dc = !1;
    }
  }
  function Fh() {
    j3();
  }
  function j3() {
    J0 = Lc = !1;
    var e = 0;
    vi !== 0 && Ih() && (e = vi);
    for (var t = ne(), n = null, a = tr; a !== null; ) {
      var u = a.next, s = L3(a, t);
      s === 0 ? (a.next = null, n === null ? tr = u : n.next = u, u === null && (nr = n)) : (n = a, (e !== 0 || (s & 3) !== 0) && (J0 = !0)), a = u;
    }
    ht !== 0 && ht !== 5 || iu(e), vi !== 0 && (vi = 0);
  }
  function L3(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - Qt(s), x = 1 << m, C = u[m];
      C === -1 ? ((x & n) === 0 || (x & a) !== 0) && (u[m] = nm(x, t)) : C <= t && (e.expiredLanes |= x), s &= ~x;
    }
    if (t = tt, n = Ne, n = Di(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Cn(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Cr(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && Cn(a), Us(n)) {
        case 2:
        case 8:
          n = ee;
          break;
        case 32:
          n = _e;
          break;
        case 268435456:
          n = De;
          break;
        default:
          n = _e;
      }
      return a = D3.bind(null, e), n = Ma(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && Cn(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function D3(e, t) {
    if (ht !== 0 && ht !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Z0() && e.callbackNode !== n)
      return null;
    var a = Ne;
    return a = Di(
      e,
      e === tt ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (x3(e, a, t), L3(e, ne()), e.callbackNode != null && e.callbackNode === n ? D3.bind(null, e) : null);
  }
  function N3(e, t) {
    if (Z0()) return null;
    x3(e, t, !0);
  }
  function Uh() {
    $h(function() {
      (qe & 6) !== 0 ? Ma(
        J,
        Fh
      ) : j3();
    });
  }
  function Nc() {
    if (vi === 0) {
      var e = Ki;
      e === 0 && (e = xl, xl <<= 1, (xl & 261888) === 0 && (xl = 256)), vi = e;
    }
    return vi;
  }
  function k3(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Gu(e);
  }
  function Hh(e, t, n, a, u) {
    if (t === "submit" && n && n.stateNode === u) {
      var s = k3(
        (u[cn] || null).action
      ), m = a.submitter;
      m && (t = (t = m[cn] || null) ? k3(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var x = new Ju(
        "action",
        "action",
        null,
        a,
        u
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (vi !== 0) {
                  var C = new FormData(u, m);
                  Vo(
                    n,
                    {
                      pending: !0,
                      data: C,
                      method: u.method,
                      action: s
                    },
                    null,
                    C
                  );
                }
              } else
                typeof s == "function" && (x.preventDefault(), C = new FormData(u, m), Vo(
                  n,
                  {
                    pending: !0,
                    data: C,
                    method: u.method,
                    action: s
                  },
                  s,
                  C
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var kc = 0; kc < uo.length; kc++) {
    var Fc = uo[kc], Qh = Fc.toLowerCase(), Yh = Fc[0].toUpperCase() + Fc.slice(1);
    ia(
      Qh,
      "on" + Yh
    );
  }
  ia(of, "onAnimationEnd"), ia(cf, "onAnimationIteration"), ia(ff, "onAnimationStart"), ia("dblclick", "onDoubleClick"), ia("focusin", "onFocus"), ia("focusout", "onBlur"), ia(Wm, "onTransitionRun"), ia($m, "onTransitionStart"), ia(Pm, "onTransitionCancel"), ia(df, "onTransitionEnd"), Tl("onMouseEnter", ["mouseout", "mouseover"]), Tl("onMouseLeave", ["mouseout", "mouseover"]), Tl("onPointerEnter", ["pointerout", "pointerover"]), Tl("onPointerLeave", ["pointerout", "pointerover"]), ki(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ki(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ki("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ki(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ki(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ki(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var lu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), qh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lu)
  );
  function F3(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var m = a.length - 1; 0 <= m; m--) {
            var x = a[m], C = x.instance, M = x.currentTarget;
            if (x = x.listener, C !== s && u.isPropagationStopped())
              break e;
            s = x, u.currentTarget = M;
            try {
              s(u);
            } catch (N) {
              $u(N);
            }
            u.currentTarget = null, s = C;
          }
        else
          for (m = 0; m < a.length; m++) {
            if (x = a[m], C = x.instance, M = x.currentTarget, x = x.listener, C !== s && u.isPropagationStopped())
              break e;
            s = x, u.currentTarget = M;
            try {
              s(u);
            } catch (N) {
              $u(N);
            }
            u.currentTarget = null, s = C;
          }
      }
    }
  }
  function Oe(e, t) {
    var n = t[S2];
    n === void 0 && (n = t[S2] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (U3(t, e, 2, !1), n.add(a));
  }
  function Uc(e, t, n) {
    var a = 0;
    t && (a |= 4), U3(
      n,
      e,
      a,
      t
    );
  }
  var I0 = "_reactListening" + Math.random().toString(36).slice(2);
  function Hc(e) {
    if (!e[I0]) {
      e[I0] = !0, w2.forEach(function(n) {
        n !== "selectionchange" && (qh.has(n) || Uc(n, !1, e), Uc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[I0] || (t[I0] = !0, Uc("selectionchange", !1, t));
    }
  }
  function U3(e, t, n, a) {
    switch (Ed(t)) {
      case 2:
        var u = D8;
        break;
      case 8:
        u = N8;
        break;
      default:
        u = r1;
    }
    n = u.bind(
      null,
      t,
      n,
      e
    ), u = void 0, !Xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, n, !0) : u !== void 0 ? e.addEventListener(t, n, {
      passive: u
    }) : e.addEventListener(t, n, !1);
  }
  function Qc(e, t, n, a, u) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var m = a.tag;
        if (m === 3 || m === 4) {
          var x = a.stateNode.containerInfo;
          if (x === u) break;
          if (m === 4)
            for (m = a.return; m !== null; ) {
              var C = m.tag;
              if ((C === 3 || C === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; x !== null; ) {
            if (m = Ni(x), m === null) return;
            if (C = m.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              a = s = m;
              continue e;
            }
            x = x.parentNode;
          }
        }
        a = a.return;
      }
    F2(function() {
      var M = s, N = Gs(n), q = [];
      e: {
        var B = mf.get(e);
        if (B !== void 0) {
          var L = Ju, P = e;
          switch (e) {
            case "keypress":
              if (Xu(n) === 0) break e;
            case "keydown":
            case "keyup":
              L = Am;
              break;
            case "focusin":
              P = "focus", L = Ws;
              break;
            case "focusout":
              P = "blur", L = Ws;
              break;
            case "beforeblur":
            case "afterblur":
              L = Ws;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              L = Q2;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = pm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = Om;
              break;
            case of:
            case cf:
            case ff:
              L = vm;
              break;
            case df:
              L = Lm;
              break;
            case "scroll":
            case "scrollend":
              L = mm;
              break;
            case "wheel":
              L = Nm;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = xm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = q2;
              break;
            case "submit":
              L = Rm;
              break;
            case "toggle":
            case "beforetoggle":
              L = Fm;
          }
          var se = (t & 4) !== 0, Ee = !se && (e === "scroll" || e === "scrollend"), R = se ? B !== null ? B + "Capture" : null : B;
          se = [];
          for (var E = M, j; E !== null; ) {
            var Y = E;
            if (j = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || j === null || R === null || (Y = Ar(E, R), Y != null && se.push(
              ru(E, Y, j)
            )), Ee) break;
            E = E.return;
          }
          0 < se.length && (B = new L(
            B,
            P,
            null,
            n,
            N
          ), q.push({ event: B, listeners: se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", L && n !== Vs && (P = n.relatedTarget || n.fromElement) && (Ni(P) || P[bl]))
            break e;
          (B || L) && (P = N.window === N ? N : (L = N.ownerDocument) ? L.defaultView || L.parentWindow : window, B ? (L = n.relatedTarget || n.toElement, B = M, L = L ? Ni(L) : null, L !== null && (Ee = f(L), se = L.tag, L !== Ee || se !== 5 && se !== 27 && se !== 6) && (L = null)) : (B = null, L = M), B !== L && (se = Q2, Y = "onMouseLeave", R = "onMouseEnter", E = "mouse", (e === "pointerout" || e === "pointerover") && (se = q2, Y = "onPointerLeave", R = "onPointerEnter", E = "pointer"), Ee = B == null ? P : zr(B), j = L == null ? P : zr(L), P = new se(
            Y,
            E + "leave",
            B,
            n,
            N
          ), P.target = Ee, P.relatedTarget = j, Y = null, Ni(N) === M && (se = new se(
            R,
            E + "enter",
            L,
            n,
            N
          ), se.target = j, se.relatedTarget = Ee, Y = se), Ee = Y, se = B && L ? Z(
            B,
            L,
            Vh
          ) : null, B !== null && H3(
            q,
            P,
            B,
            se,
            !1
          ), L !== null && Ee !== null && H3(
            q,
            Ee,
            L,
            se,
            !0
          )));
        }
        e: {
          if (B = M ? zr(M) : window, L = B.nodeName && B.nodeName.toLowerCase(), L === "select" || L === "input" && B.type === "file")
            var ae = W2;
          else if (J2(B))
            if ($2)
              ae = Zm;
            else {
              ae = Km;
              var ke = Gm;
            }
          else
            L = B.nodeName, !L || L.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? M && qs(M.elementType) && (ae = W2) : ae = Xm;
          if (ae && (ae = ae(e, M))) {
            I2(
              q,
              ae,
              n,
              N
            );
            break e;
          }
          ke && ke(e, B, M);
        }
        switch (ke = M ? zr(M) : window, e) {
          case "focusin":
            (J2(ke) || ke.contentEditable === "true") && (Rl = ke, io = M, Dr = null);
            break;
          case "focusout":
            Dr = io = Rl = null;
            break;
          case "mousedown":
            lo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lo = !1, uf(q, n, N);
            break;
          case "selectionchange":
            if (Im) break;
          case "keydown":
          case "keyup":
            uf(q, n, N);
        }
        var ge;
        if (Ps)
          e: {
            switch (e) {
              case "compositionstart":
                var xe = "onCompositionStart";
                break e;
              case "compositionend":
                xe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                xe = "onCompositionUpdate";
                break e;
            }
            xe = void 0;
          }
        else
          Bl ? X2(e, n) && (xe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (xe = "onCompositionStart");
        xe && (V2 && n.locale !== "ko" && (Bl || xe !== "onCompositionStart" ? xe === "onCompositionEnd" && Bl && (ge = U2()) : (Pa = N, Zs = "value" in Pa ? Pa.value : Pa.textContent, Bl = !0)), ke = W0(M, xe), 0 < ke.length && (xe = new Y2(
          xe,
          e,
          null,
          n,
          N
        ), q.push({ event: xe, listeners: ke }), ge ? xe.data = ge : (ge = Z2(n), ge !== null && (xe.data = ge)))), (ge = Hm ? Qm(e, n) : Ym(e, n)) && (xe = W0(M, "onBeforeInput"), 0 < xe.length && (ke = new Y2(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          N
        ), q.push({
          event: ke,
          listeners: xe
        }), ke.data = ge)), Hh(
          q,
          e,
          M,
          n,
          N
        );
      }
      F3(q, t);
    });
  }
  function ru(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function W0(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = Ar(e, n), u != null && a.unshift(
        ru(e, u, s)
      ), u = Ar(e, t), u != null && a.push(
        ru(e, u, s)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Vh(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function H3(e, t, n, a, u) {
    for (var s = t._reactName, m = []; n !== null && n !== a; ) {
      var x = n, C = x.alternate, M = x.stateNode;
      if (x = x.tag, C !== null && C === a) break;
      x !== 5 && x !== 26 && x !== 27 || M === null || (C = M, u ? (M = Ar(n, s), M != null && m.unshift(
        ru(n, M, C)
      )) : u || (M = Ar(n, s), M != null && m.push(
        ru(n, M, C)
      ))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Gh = /\r\n?/g, Kh = /\u0000|\uFFFD/g;
  function Q3(e) {
    return (typeof e == "string" ? e : "" + e).replace(Gh, `
`).replace(Kh, "");
  }
  function Y3(e, t) {
    return t = Q3(t), Q3(e) === t;
  }
  function Ze(e, t, n, a, u, s) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || zl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && zl(e, "" + a);
        else return;
        break;
      case "className":
        Vu(e, "class", a);
        break;
      case "tabIndex":
        Vu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Vu(e, n, a);
        break;
      case "style":
        N2(e, a, s);
        return;
      case "data":
        if (t !== "object") {
          Vu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Gu(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", u.name, u, null), Ze(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ze(e, t, "encType", u.encType, u, null), Ze(e, t, "method", u.method, u, null), Ze(e, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Gu(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = ha);
        return;
      case "onScroll":
        a != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Oe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Gu(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        Oe("beforetoggle", e), Oe("toggle", e), qu(e, "popover", a);
        break;
      case "xlinkActuate":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ja(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ja(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        qu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = fm.get(n) || n, qu(e, n, a);
        else return;
    }
    Ye = !0;
  }
  function Yc(e, t, n, a, u, s) {
    switch (n) {
      case "style":
        N2(e, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") zl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          zl(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Oe("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = ha);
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
        if (!z2.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), s = n.slice(2, u ? n.length - 7 : void 0), t = e[cn] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(s, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, a, u);
              break e;
            }
            Ye = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : qu(e, n, a);
          }
        return;
    }
    Ye = !0;
  }
  function Xt(e, t, n) {
    switch (t) {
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
        Oe("error", e), Oe("load", e);
        var a = !1, u = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var m = n[s];
            if (m != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Ze(e, t, s, m, n, null);
              }
          }
        u && Ze(e, t, "srcSet", n.srcSet, n, null), a && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        Oe("invalid", e);
        var x = s = m = u = null, C = null, M = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var N = n[a];
            if (N != null)
              switch (a) {
                case "name":
                  u = N;
                  break;
                case "type":
                  m = N;
                  break;
                case "checked":
                  C = N;
                  break;
                case "defaultChecked":
                  M = N;
                  break;
                case "value":
                  s = N;
                  break;
                case "defaultValue":
                  x = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ze(e, t, a, N, n, null);
              }
          }
        O2(
          e,
          s,
          x,
          C,
          M,
          m,
          u,
          !1
        );
        return;
      case "select":
        Oe("invalid", e), a = m = s = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (x = n[u], x != null))
            switch (u) {
              case "value":
                s = x;
                break;
              case "defaultValue":
                m = x;
                break;
              case "multiple":
                a = x;
              default:
                Ze(e, t, u, x, n, null);
            }
        t = s, n = m, e.multiple = !!a, t != null ? wl(e, !!a, t, !1) : n != null && wl(e, !!a, n, !0);
        return;
      case "textarea":
        Oe("invalid", e), s = u = a = null;
        for (m in n)
          if (n.hasOwnProperty(m) && (x = n[m], x != null))
            switch (m) {
              case "value":
                a = x;
                break;
              case "defaultValue":
                u = x;
                break;
              case "children":
                s = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(r(91));
                break;
              default:
                Ze(e, t, m, x, n, null);
            }
        L2(e, a, u, s);
        return;
      case "option":
        for (C in n)
          if (n.hasOwnProperty(C) && (a = n[C], a != null))
            switch (C) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ze(e, t, C, a, n, null);
            }
        return;
      case "dialog":
        Oe("beforetoggle", e), Oe("toggle", e), Oe("cancel", e), Oe("close", e);
        break;
      case "iframe":
      case "object":
        Oe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < lu.length; a++)
          Oe(lu[a], e);
        break;
      case "image":
        Oe("error", e), Oe("load", e);
        break;
      case "details":
        Oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Oe("error", e), Oe("load", e);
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
        for (M in n)
          if (n.hasOwnProperty(M) && (a = n[M], a != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ze(e, t, M, a, n, null);
            }
        return;
      default:
        if (qs(t)) {
          for (N in n)
            n.hasOwnProperty(N) && (a = n[N], a !== void 0 && Yc(
              e,
              t,
              N,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (x in n)
      n.hasOwnProperty(x) && (a = n[x], a != null && Ze(e, t, x, a, n, null));
  }
  var Xh = {};
  function Zh(e, t, n, a) {
    switch (t) {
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
        var u = null, s = null, m = null, x = null, C = null, M = null, N = null;
        for (L in n) {
          var q = n[L];
          if (n.hasOwnProperty(L) && q != null)
            switch (L) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = q;
              default:
                a.hasOwnProperty(L) || Ze(e, t, L, null, a, q);
            }
        }
        for (var B in a) {
          var L = a[B];
          if (q = n[B], a.hasOwnProperty(B) && (L != null || q != null))
            switch (B) {
              case "type":
                L !== q && (Ye = !0), s = L;
                break;
              case "name":
                L !== q && (Ye = !0), u = L;
                break;
              case "checked":
                L !== q && (Ye = !0), M = L;
                break;
              case "defaultChecked":
                L !== q && (Ye = !0), N = L;
                break;
              case "value":
                L !== q && (Ye = !0), m = L;
                break;
              case "defaultValue":
                L !== q && (Ye = !0), x = L;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                L !== q && Ze(
                  e,
                  t,
                  B,
                  L,
                  a,
                  q
                );
            }
        }
        Qs(
          e,
          m,
          x,
          C,
          M,
          N,
          s,
          u
        );
        return;
      case "select":
        L = m = x = B = null;
        for (s in n)
          if (C = n[s], n.hasOwnProperty(s) && C != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                L = C;
              default:
                a.hasOwnProperty(s) || Ze(
                  e,
                  t,
                  s,
                  null,
                  a,
                  C
                );
            }
        for (u in a)
          if (s = a[u], C = n[u], a.hasOwnProperty(u) && (s != null || C != null))
            switch (u) {
              case "value":
                s !== C && (Ye = !0), B = s;
                break;
              case "defaultValue":
                s !== C && (Ye = !0), x = s;
                break;
              case "multiple":
                s !== C && (Ye = !0), m = s;
              default:
                s !== C && Ze(
                  e,
                  t,
                  u,
                  s,
                  a,
                  C
                );
            }
        t = x, n = m, a = L, B != null ? wl(e, !!n, B, !1) : !!a != !!n && (t != null ? wl(e, !!n, t, !0) : wl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        L = B = null;
        for (x in n)
          if (u = n[x], n.hasOwnProperty(x) && u != null && !a.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, x, null, a, u);
            }
        for (m in a)
          if (u = a[m], s = n[m], a.hasOwnProperty(m) && (u != null || s != null))
            switch (m) {
              case "value":
                u !== s && (Ye = !0), B = u;
                break;
              case "defaultValue":
                u !== s && (Ye = !0), L = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== s && Ze(e, t, m, u, a, s);
            }
        j2(e, B, L);
        return;
      case "option":
        for (var P in n)
          if (B = n[P], n.hasOwnProperty(P) && B != null && !a.hasOwnProperty(P))
            switch (P) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  P,
                  null,
                  a,
                  B
                );
            }
        for (C in a)
          if (B = a[C], L = n[C], a.hasOwnProperty(C) && B !== L && (B != null || L != null))
            switch (C) {
              case "selected":
                B !== L && (Ye = !0), e.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  C,
                  B,
                  a,
                  L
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
        for (var se in n)
          B = n[se], n.hasOwnProperty(se) && B != null && !a.hasOwnProperty(se) && Ze(e, t, se, null, a, B);
        for (M in a)
          if (B = a[M], L = n[M], a.hasOwnProperty(M) && B !== L && (B != null || L != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(r(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  M,
                  B,
                  a,
                  L
                );
            }
        return;
      default:
        if (qs(t)) {
          for (var Ee in n)
            B = n[Ee], n.hasOwnProperty(Ee) && B !== void 0 && !a.hasOwnProperty(Ee) && Yc(
              e,
              t,
              Ee,
              void 0,
              a,
              B
            );
          for (N in a)
            B = a[N], L = n[N], !a.hasOwnProperty(N) || B === L || B === void 0 && L === void 0 || Yc(
              e,
              t,
              N,
              B,
              a,
              L
            );
          return;
        }
    }
    for (var R in n)
      B = n[R], n.hasOwnProperty(R) && B != null && !a.hasOwnProperty(R) && Ze(e, t, R, null, a, B);
    for (q in a)
      B = a[q], L = n[q], !a.hasOwnProperty(q) || B === L || B == null && L == null || Ze(e, t, q, B, a, L);
  }
  function q3(e) {
    switch (e) {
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
  function Jh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], s = u.transferSize, m = u.initiatorType, x = u.duration;
        if (s && x && q3(m)) {
          for (m = 0, x = u.responseEnd, a += 1; a < n.length; a++) {
            var C = n[a], M = C.startTime;
            if (M > x) break;
            var N = C.transferSize, q = C.initiatorType;
            N && q3(q) && (C = C.responseEnd, m += N * (C < x ? 1 : (x - M) / (C - M)));
          }
          if (--a, t += 8 * (s + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var qc = null, Vc = null;
  function uu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function V3(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function G3(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function K3(e, t, n, a) {
    return n = uu(
      n
    ).createElement(e), n[Yt] = a, n[cn] = t, Xt(n, e, t), Lt(n), n;
  }
  function Gc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Kc = null;
  function Ih() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Kc ? !1 : (Kc = e, !0) : (Kc = null, !1);
  }
  var Xc = typeof setTimeout == "function" ? setTimeout : void 0, Wh = typeof clearTimeout == "function" ? clearTimeout : void 0, X3 = typeof Promise == "function" ? Promise : void 0, Z3 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Xc, $h = typeof queueMicrotask == "function" ? queueMicrotask : typeof X3 < "u" ? function(e) {
    return X3.resolve(null).then(e).catch(Ph);
  } : Xc;
  function Ph(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function _i(e) {
    return e === "head";
  }
  function J3(e, t) {
    var n = t, a = 0;
    do {
      var u = n.nextSibling;
      if (e.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(u), or(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          t1(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, t1(n);
          for (var s = n.firstChild; s; ) {
            var m = s.nextSibling, x = s.nodeName;
            s[wr] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = m;
          }
        } else
          n === "body" && t1(e.ownerDocument.body);
      n = u;
    } while (n);
    or(t);
  }
  function I3(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function W3(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var s = t[u];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function $3(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function e8(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Zc(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return e8(t, n, e);
  }
  function t8(e) {
    return e.documentElement.clientHeight;
  }
  function n8(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function a8(e, t, n, a, u, s, m, x, C) {
    var M = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var N = M.startViewTransition({
        update: function() {
          var B = M.defaultView, L = B.navigation && B.navigation.transition, P = M.fonts.status;
          a();
          var se = [];
          if (P === "loaded" && (t8(M), M.fonts.status === "loading" && se.push(M.fonts.ready)), P = se.length, e !== null)
            for (var Ee = e.suspenseyImages, R = 0, E = 0; E < Ee.length; E++) {
              var j = Ee[E];
              if (!j.complete) {
                var Y = j.getBoundingClientRect();
                if (0 < Y.bottom && 0 < Y.right && Y.top < B.innerHeight && Y.left < B.innerWidth) {
                  if (R += _d(j), R > es) {
                    se.length = P;
                    break;
                  }
                  j = new Promise(
                    n8.bind(j)
                  ), se.push(j);
                }
              }
            }
          if (0 < se.length)
            return B = Promise.race([
              Promise.all(se),
              new Promise(function(ae) {
                return setTimeout(ae, 500);
              })
            ]).then(u, u), (L ? Promise.allSettled([L.finished, B]) : B).then(s, s);
          if (u(), L)
            return L.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      M.__reactViewTransition = N;
      var q = [];
      return N.ready.then(
        function() {
          for (var B = M.documentElement.getAnimations({
            subtree: !0
          }), L = 0; L < B.length; L++) {
            var P = B[L], se = P.effect, Ee = se.pseudoElement;
            if (Ee != null && Ee.startsWith("::view-transition")) {
              q.push(P), P = se.getKeyframes();
              for (var R = Ee = void 0, E = !0, j = 0; j < P.length; j++) {
                var Y = P[j], ae = Y.width;
                if (Ee === void 0) Ee = ae;
                else if (Ee !== ae) {
                  E = !1;
                  break;
                }
                if (ae = Y.height, R === void 0) R = ae;
                else if (R !== ae) {
                  E = !1;
                  break;
                }
                delete Y.width, delete Y.height, Y.transform === "none" && delete Y.transform;
              }
              E && Ee !== void 0 && R !== void 0 && (se.setKeyframes(P), E = getComputedStyle(
                se.target,
                se.pseudoElement
              ), E.width !== Ee || E.height !== R) && (E = P[0], E.width = Ee, E.height = R, E = P[P.length - 1], E.width = Ee, E.height = R, se.setKeyframes(P));
            }
          }
          m();
        },
        function(B) {
          M.__reactViewTransition === N && (M.__reactViewTransition = null);
          try {
            if (typeof B == "object" && B !== null)
              switch (B.name) {
                case "InvalidStateError":
                  (B.message === "View transition was skipped because document visibility state is hidden." || B.message === "Skipping view transition because document visibility state has become hidden." || B.message === "Skipping view transition because viewport size changed." || B.message === "Transition was aborted because of invalid state") && (B = null);
              }
            B !== null && C(B);
          } finally {
            a(), u(), m();
          }
        }
      ), N.finished.finally(function() {
        for (var B = 0; B < q.length; B++)
          q[B].cancel();
        M.__reactViewTransition === N && (M.__reactViewTransition = null), x();
      }), N;
    } catch {
      return a(), u(), m(), null;
    }
  }
  function al(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  al.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : U({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, al.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], u = 0; u < n.length; u++) {
      var s = n[u].effect;
      s !== null && s.target === e && s.pseudoElement === t && a.push(n[u]);
    }
    return a;
  }, al.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function P3(e) {
    return {
      name: e,
      group: new al("group", e),
      imagePair: new al("image-pair", e),
      old: new al("old", e),
      new: new al("new", e)
    };
  }
  function On(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  On.prototype.addEventListener = function(e, t, n) {
    var a = null, u = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (td(s, e, t, n) === -1) {
        var m = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(C) {
          m.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, C) : t.handleEvent(C);
        }), a !== null && (u = m.removeEventListener.bind(
          m,
          e,
          t,
          n
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = ar(n), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          i8,
          e,
          x,
          a
        );
      }
      this._eventListeners = s;
    }
  };
  function i8(e, t, n, a) {
    return A(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  On.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = td(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var u = a[t];
      n = u.attachedListener;
      var s = u.cleanup;
      u = ar(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        l8,
        e,
        n,
        u
      ), a.splice(t, 1), s !== null && s();
    }
  };
  function l8(e, t, n, a) {
    return A(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function ar(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ed(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function td(e, t, n, a) {
    if (e.length === 0) return -1;
    a = ed(a);
    for (var u = 0; u < e.length; u++) {
      var s = e[u];
      if (s.type === t && s.listener === n && ed(s.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  On.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = A(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          a.addEventListener(
            s.type,
            s.attachedListener,
            ar(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (u = 0; u < n.length; u++)
          s = n[u], a.removeEventListener(
            s.type,
            s.attachedListener,
            ar(s.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, On.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      nd,
      e,
      void 0,
      void 0
    );
  };
  function nd(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), y8(e, t));
  }
  On.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      Jc,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !nd(t[n], e); n--) ;
  };
  function Jc(e, t) {
    return t.push(e), !1;
  }
  On.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = A(e), e = uu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      r8,
      e,
      void 0,
      void 0
    ));
  };
  function r8(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  On.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      u8,
      e,
      void 0,
      void 0
    );
  };
  function u8(e, t) {
    return e.tag === 6 || (e = A(e), t.observe(e)), !1;
  }
  On.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        s8,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < oa.length; n++) {
        var a = oa[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : oa[t++] = a;
      }
      oa.length = t;
    }
  };
  function s8(e, t) {
    return e.tag === 6 || (e = A(e), t.unobserve(e)), !1;
  }
  var oa = [], Ic = !1;
  function o8(e, t, n) {
    oa.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Ic || (Ic = !0, v8(function() {
      Ic = !1;
      var a = oa;
      oa = [];
      for (var u = 0; u < a.length; u++) {
        var s = a[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  On.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      c8,
      e,
      void 0,
      void 0
    ), e;
  };
  function c8(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = A(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  On.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : A(t).getRootNode(e);
  }, On.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      Jc,
      n,
      void 0,
      void 0
    );
    var a = A(t);
    if (n.length === 0) {
      if (n = a, T(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var u = a = n.compareDocumentPosition(e);
      return n === e ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = z(t)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = A(n).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = A(n[0]), u = A(n[n.length - 1]);
    var s = T(this._fragmentFiber) ? t.parentElement : a;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), x = u.compareDocumentPosition(e), C = m & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = a && s && m & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || s && u === e || C || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !s && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || f8(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function f8(e, t, n, a, u) {
    var s = Ni(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              n = !0;
              break e;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = u.ownerDocument, u === s || u === s.documentElement || u === s.body;
      e: {
        for (s = t, t = b(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === n) && (t = Z(
      n,
      s,
      Q
    ), t === null ? t = !1 : (v(
      t,
      !0,
      D,
      s,
      n
    ), s = k, k = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === a) && (t = Z(
      a,
      s,
      Q
    ), t === null ? t = !1 : (v(
      t,
      !0,
      G,
      s,
      a
    ), s = k, F = k = null, t = s !== null)), t) : !1;
  }
  function ad(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  On.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      Jc,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = z(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || b(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = A(a), ad(e, n);
        return;
      }
      if (a = A(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = A(u), ad(u, n)) : A(u).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function d8(e, t) {
    return e = A(e), id(e, t), !1;
  }
  function id(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function ld(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.addEventListener(
          u.type,
          u.attachedListener,
          ar(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      for (var m = 0, x = 0; x < oa.length; x++) {
        var C = oa[x];
        (C.fragmentInstance !== t || C.observer !== s || C.instance !== e) && (oa[m++] = C);
      }
      oa.length = m, s.observe(e);
    }), id(e, t));
  }
  function m8(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          ar(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? o8(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Wc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Wc(n), Yu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function h8(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var u = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[wr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = In(e.nextSibling), e === null) break;
    }
    return null;
  }
  function p8(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = In(e.nextSibling), e === null)) return null;
    return e;
  }
  function rd(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = In(e.nextSibling), e === null)) return null;
    return e;
  }
  function $c(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Pc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function g8(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function In(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var e1 = null;
  function ud(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return In(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function sd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function y8(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function v8(e) {
    Z3(function() {
      Z3(function(t) {
        return e(t);
      });
    });
  }
  function od(e, t, n) {
    switch (t = uu(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function cd(e, t, n) {
    for (var a in n) {
      var u = n[a];
      n.hasOwnProperty(a) && u != null && Ze(e, t, a, null, Xh, u);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ha && (e.onclick = null), Yu(e);
  }
  function t1(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Yu(e);
  }
  var Wn = /* @__PURE__ */ new Map(), fd = /* @__PURE__ */ new Set();
  function su(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ka = he.d;
  he.d = {
    f: _8,
    r: x8,
    D: b8,
    C: S8,
    L: C8,
    m: T8,
    X: z8,
    S: w8,
    M: A8
  };
  function _8() {
    var e = Ka.f(), t = G0();
    return e || t;
  }
  function x8(e) {
    var t = Sl(e);
    t !== null && t.tag === 5 && t.type === "form" ? m4(t) : Ka.r(e);
  }
  var ir = typeof document > "u" ? null : document;
  function dd(e, t, n) {
    var a = ir;
    if (a && typeof t == "string" && t) {
      var u = qn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), fd.has(u) || (fd.add(u), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Xt(t, "link", e), Lt(t), a.head.appendChild(t)));
    }
  }
  function b8(e) {
    Ka.D(e), dd("dns-prefetch", e, null);
  }
  function S8(e, t) {
    Ka.C(e, t), dd("preconnect", e, t);
  }
  function C8(e, t, n) {
    Ka.L(e, t, n);
    var a = ir;
    if (a && e && t) {
      var u = 'link[rel="preload"][as="' + qn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + qn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + qn(
        n.imageSizes
      ) + '"]')) : u += '[href="' + qn(e) + '"]';
      var s = u;
      switch (t) {
        case "style":
          s = lr(e);
          break;
        case "script":
          s = rr(e);
      }
      if (!(Wn.has(s) || (e = U(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Wn.set(s, e), a.querySelector(u) !== null || t === "style" && a.querySelector(ou(s)) || t === "script" && a.querySelector(cu(s))))) {
        var m = a.createElement("link");
        Xt(m, "link", e), t === "style" && (m[Qu] = !0, m.onload = m.onerror = function() {
          T2(m);
        }), Lt(m), a.head.appendChild(m);
      }
    }
  }
  function T8(e, t) {
    Ka.m(e, t);
    var n = ir;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + qn(a) + '"][href="' + qn(e) + '"]', s = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = rr(e);
      }
      if (!Wn.has(s) && (e = U({ rel: "modulepreload", href: e }, t), Wn.set(s, e), n.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(cu(s)))
              return;
        }
        a = n.createElement("link"), Xt(a, "link", e), Lt(a), n.head.appendChild(a);
      }
    }
  }
  function w8(e, t, n) {
    Ka.S(e, t, n);
    var a = ir;
    if (a && e) {
      var u = Cl(a).hoistableStyles, s = lr(e);
      t = t || "default";
      var m = u.get(s);
      if (!m) {
        var x = { loading: 0, preload: null };
        if (m = a.querySelector(
          ou(s)
        ))
          x.loading = 5;
        else {
          e = U(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Wn.get(s)) && n1(e, n);
          var C = m = a.createElement("link");
          Lt(C), Xt(C, "link", e), C._p = new Promise(function(M, N) {
            C.onload = M, C.onerror = N;
          }), C.addEventListener("load", function() {
            x.loading |= 1;
          }), C.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, $0(m, t, a);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: x
        }, u.set(s, m);
      }
    }
  }
  function z8(e, t) {
    Ka.X(e, t);
    var n = ir;
    if (n && e) {
      var a = Cl(n).hoistableScripts, u = rr(e), s = a.get(u);
      s || (s = n.querySelector(cu(u)), s || (e = U({ src: e, async: !0 }, t), (t = Wn.get(u)) && a1(e, t), s = n.createElement("script"), Lt(s), Xt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function A8(e, t) {
    Ka.M(e, t);
    var n = ir;
    if (n && e) {
      var a = Cl(n).hoistableScripts, u = rr(e), s = a.get(u);
      s || (s = n.querySelector(cu(u)), s || (e = U({ src: e, async: !0, type: "module" }, t), (t = Wn.get(u)) && a1(e, t), s = n.createElement("script"), Lt(s), Xt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function md(e, t, n, a) {
    var u = (u = st.current) ? su(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = lr(n.href), t = Cl(
          u
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = lr(n.href);
          var s = Cl(
            u
          ).hoistableStyles, m = s.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, m), (s = u.querySelector(
            ou(e)
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = Wn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Wn.set(e, s)), E8(
            u,
            e,
            s,
            m.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return m;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = rr(n), t = Cl(
          u
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function lr(e) {
    return 'href="' + qn(e) + '"';
  }
  function ou(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function hd(e) {
    return U({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function E8(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Qu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Qu] = !0, t.onload = t.onerror = T2.bind(null, t), Xt(t, "link", n), Lt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function rr(e) {
    return '[src="' + qn(e) + '"]';
  }
  function cu(e) {
    return "script[async]" + e;
  }
  function pd(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + qn(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Lt(a), a;
          var u = U({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Lt(a), Xt(a, "style", u), $0(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          u = lr(n.href);
          var s = e.querySelector(
            ou(u)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, Lt(s), s;
          a = hd(n), (u = Wn.get(u)) && n1(a, u), s = (e.ownerDocument || e).createElement("link"), Lt(s);
          var m = s;
          return m._p = new Promise(function(x, C) {
            m.onload = x, m.onerror = C;
          }), Xt(s, "link", a), t.state.loading |= 4, $0(s, n.precedence, e), t.instance = s;
        case "script":
          return s = rr(n.src), (u = e.querySelector(
            cu(s)
          )) ? (t.instance = u, Lt(u), u) : (a = n, (u = Wn.get(s)) && (a = U({}, n), a1(a, u)), e = e.ownerDocument || e, u = e.createElement("script"), Lt(u), Xt(u, "link", a), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, $0(a, n.precedence, e));
    return t.instance;
  }
  function $0(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, s = u, m = 0; m < a.length; m++) {
      var x = a[m];
      if (x.dataset.precedence === t) s = x;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function n1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function a1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var P0 = null;
  function gd(e, t, n) {
    if (P0 === null) {
      var a = /* @__PURE__ */ new Map(), u = P0 = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = P0, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), u = 0; u < n.length; u++) {
      var s = n[u];
      if (!(s[wr] || s[Yt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(t) || "";
        m = e + m;
        var x = a.get(m);
        x ? x.push(s) : a.set(m, [s]);
      }
    }
    return a;
  }
  function i1(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function B8(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function yd(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function vd(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function _d(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function xd(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += _d(t), e.suspenseyImages.push(t)), e = O8.bind(e), t.decode().then(e, e));
  }
  function R8(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = lr(a.href), s = t.querySelector(
          ou(u)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = fu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, Lt(s);
          return;
        }
        s = t.ownerDocument || t, a = hd(a), (u = Wn.get(u)) && n1(a, u), s = s.createElement("link"), Lt(s);
        var m = s;
        m._p = new Promise(function(x, C) {
          m.onload = x, m.onerror = C;
        }), Xt(s, "link", a), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = fu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var es = 0;
  function M8(e, t) {
    return e.stylesheets && e.count === 0 && ns(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && ns(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && es === 0 && (es = 62500 * Jh());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ns(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > es ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function bd(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ns(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function fu() {
    this.count--, bd(this);
  }
  function O8() {
    this.imgCount--, bd(this);
  }
  var ts = null;
  function ns(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ts = /* @__PURE__ */ new Map(), t.forEach(j8, e), ts = null, fu.call(e));
  }
  function j8(e, t) {
    if (!(t.state.loading & 4)) {
      var n = ts.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), ts.set(e, n);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var m = u[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (n.set(m.dataset.precedence, m), a = m);
        }
        a && n.set(null, a);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), s = n.get(m) || a, s === a && n.set(null, u), n.set(m, u), this.count++, a = fu.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), s ? s.parentNode.insertBefore(u, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ur = {
    $$typeof: oe,
    Provider: null,
    Consumer: null,
    _currentValue: Je,
    _currentValue2: Je,
    _threadCount: 0
  };
  function L8(e, t, n, a, u, s, m, x, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ks(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ks(0), this.hiddenUpdates = ks(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sd(e, t, n, a, u, s, m, x, C, M, N, q) {
    return e = new L8(
      e,
      t,
      n,
      m,
      C,
      M,
      N,
      q,
      x
    ), t = 1, s === !0 && (t |= 24), s = fn(3, null, null, t), e.current = s, s.stateNode = e, t = _o(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Co(s), e;
  }
  function Cd(e) {
    return e ? (e = jl, e) : jl;
  }
  function Td(e, t, n, a, u, s) {
    u = Cd(u), a.context === null ? a.context = u : a.pendingContext = u, a = ui(t), a.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (a.callback = s), n = si(e, a, t), n !== null && (pn(n, e, t), Yr(n, e, t));
  }
  function wd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function l1(e, t) {
    wd(e, t), (e = e.alternate) && wd(e, t);
  }
  function zd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Hi(e, 67108864);
      t !== null && pn(t, e, 67108864), l1(e, 67108864);
    }
  }
  function Ad(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mn();
      t = Fs(t);
      var n = Hi(e, t);
      n !== null && pn(n, e, t), l1(e, t);
    }
  }
  var sr = !0;
  function D8(e, t, n, a) {
    var u = te.T;
    te.T = null;
    var s = he.p;
    try {
      he.p = 2, r1(e, t, n, a);
    } finally {
      he.p = s, te.T = u;
    }
  }
  function N8(e, t, n, a) {
    var u = te.T;
    te.T = null;
    var s = he.p;
    try {
      he.p = 8, r1(e, t, n, a);
    } finally {
      he.p = s, te.T = u;
    }
  }
  function r1(e, t, n, a) {
    if (sr) {
      var u = u1(a);
      if (u === null)
        Qc(
          e,
          t,
          a,
          as,
          n
        ), Bd(e, a);
      else if (F8(
        u,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Bd(e, a), t & 4 && -1 < k8.indexOf(e)) {
        for (; u !== null; ) {
          var s = Sl(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = ma(s.pendingLanes);
                  if (m !== 0) {
                    var x = s;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; m; ) {
                      var C = 1 << 31 - Qt(m);
                      x.entanglements[1] |= C, m &= ~C;
                    }
                    Ta(s), (qe & 6) === 0 && (Y0 = ne() + 500, iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = Hi(s, 2), x !== null && pn(x, s, 2), G0(), l1(s, 2);
            }
          if (s = u1(a), s === null && Qc(
            e,
            t,
            a,
            as,
            n
          ), s === u) break;
          u = s;
        }
        u !== null && a.stopPropagation();
      } else
        Qc(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function u1(e) {
    return e = Gs(e), s1(e);
  }
  var as = null;
  function s1(e) {
    if (as = null, e = Ni(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return as = e, null;
  }
  function Ed(e) {
    switch (e) {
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
        switch (Qe()) {
          case J:
            return 2;
          case ee:
            return 8;
          case _e:
          case Te:
            return 32;
          case De:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var o1 = !1, xi = null, bi = null, Si = null, du = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Map(), Ci = [], k8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Bd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        xi = null;
        break;
      case "dragenter":
      case "dragleave":
        bi = null;
        break;
      case "mouseover":
      case "mouseout":
        Si = null;
        break;
      case "pointerover":
      case "pointerout":
        du.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mu.delete(t.pointerId);
    }
  }
  function hu(e, t, n, a, u, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [u]
    }, t !== null && (t = Sl(t), t !== null && zd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function F8(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return xi = hu(
          xi,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return bi = hu(
          bi,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return Si = hu(
          Si,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var s = u.pointerId;
        return du.set(
          s,
          hu(
            du.get(s) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return s = u.pointerId, mu.set(
          s,
          hu(
            mu.get(s) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Rd(e) {
    var t = Ni(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, b2(e.priority, function() {
              Ad(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, b2(e.priority, function() {
              Ad(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function is(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = u1(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Vs = a, n.target.dispatchEvent(a), Vs = null;
      } else
        return t = Sl(n), t !== null && zd(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Md(e, t, n) {
    is(e) && n.delete(t);
  }
  function U8() {
    o1 = !1, xi !== null && is(xi) && (xi = null), bi !== null && is(bi) && (bi = null), Si !== null && is(Si) && (Si = null), du.forEach(Md), mu.forEach(Md);
  }
  function ls(e, t) {
    e.blockedOn === t && (e.blockedOn = null, o1 || (o1 = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      U8
    )));
  }
  var rs = null;
  function Od(e) {
    rs !== e && (rs = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        rs === e && (rs = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], u = e[t + 2];
          if (typeof a != "function") {
            if (s1(a || n) === null)
              continue;
            break;
          }
          var s = Sl(n);
          s !== null && (e.splice(t, 3), t -= 3, Vo(
            s,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function or(e) {
    function t(C) {
      return ls(C, e);
    }
    xi !== null && ls(xi, e), bi !== null && ls(bi, e), Si !== null && ls(Si, e), du.forEach(t), mu.forEach(t);
    for (var n = 0; n < Ci.length; n++) {
      var a = Ci[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ci.length && (n = Ci[0], n.blockedOn === null); )
      Rd(n), n.blockedOn === null && Ci.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], s = n[a + 1], m = u[cn] || null;
        if (typeof s == "function")
          m || Od(n);
        else if (m) {
          var x = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, m = s[cn] || null)
              x = m.formAction;
            else if (s1(u) !== null) continue;
          } else x = m.action;
          typeof x == "function" ? n[a + 1] = x : (n.splice(a, 3), a -= 3), Od(n);
        }
      }
  }
  function jd() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return u = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function c1(e) {
    this._internalRoot = e;
  }
  us.prototype.render = c1.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Mn();
    Td(n, a, e, t, null, null);
  }, us.prototype.unmount = c1.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Td(e.current, 2, null, e, null, null), G0(), t[bl] = null;
    }
  };
  function us(e) {
    this._internalRoot = e;
  }
  us.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = x2();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ci.length && t !== 0 && t < Ci[n].priority; n++) ;
      Ci.splice(n, 0, e), n === 0 && Rd(e);
    }
  };
  var Ld = i.version;
  if (Ld !== "19.3.1")
    throw Error(
      r(
        527,
        Ld,
        "19.3.1"
      )
    );
  he.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? p(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var H8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: te,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ss = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ss.isDisabled && ss.supportsFiber)
      try {
        da = ss.inject(
          H8
        ), jt = ss;
      } catch {
      }
  }
  return pu.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", u = C4, s = T4, m = w4;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Sd(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      u,
      s,
      m,
      jd
    ), e[bl] = t.current, Hc(e), new c1(t);
  }, pu.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, u = "", s = C4, m = T4, x = w4, C = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (m = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (C = n.formState)), t = Sd(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      u,
      C,
      s,
      m,
      x,
      jd
    ), t.context = Cd(null), n = t.current, a = Mn(), a = Fs(a), u = ui(a), u.callback = null, si(n, u, a), n = a, t.current.lanes = n, Tr(t, n), Ta(t), e[bl] = t.current, Hc(e), new us(t);
  }, pu.version = "19.3.1", pu;
}
var Yd;
function I8() {
  if (Yd) return d1.exports;
  Yd = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), d1.exports = J8(), d1.exports;
}
var W8 = I8(), g1 = { exports: {} }, gu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qd;
function $8() {
  if (qd) return gu;
  qd = 1;
  var c = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function l(r, o, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), o.key !== void 0 && (d = "" + o.key), "key" in o) {
      f = {};
      for (var h in o)
        h !== "key" && (f[h] = o[h]);
    } else f = o;
    return o = f.ref, {
      $$typeof: c,
      type: r,
      key: d,
      ref: o !== void 0 ? o : null,
      props: f
    };
  }
  return gu.Fragment = i, gu.jsx = l, gu.jsxs = l, gu;
}
var Vd;
function P8() {
  return Vd || (Vd = 1, g1.exports = $8()), g1.exports;
}
var _ = P8();
function Za(c) {
  if (c === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return c;
}
function B5(c, i) {
  c.prototype = Object.create(i.prototype), c.prototype.constructor = c, c.__proto__ = i;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Un = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Mu = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, I1, It, ft, ea = 1e8, $e = 1 / ea, j1 = Math.PI * 2, e9 = j1 / 4, t9 = 0, R5 = Math.sqrt, n9 = Math.cos, a9 = Math.sin, Ft = function(i) {
  return typeof i == "string";
}, xt = function(i) {
  return typeof i == "function";
}, Ia = function(i) {
  return typeof i == "number";
}, W1 = function(i) {
  return typeof i > "u";
}, Ea = function(i) {
  return typeof i == "object";
}, yn = function(i) {
  return i !== !1;
}, $1 = function() {
  return typeof window < "u";
}, os = function(i) {
  return xt(i) || Ft(i);
}, M5 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, tn = Array.isArray, i9 = /random\([^)]+\)/g, l9 = /,\s*/g, Gd = /(?:-?\.?\d|\.)+/gi, O5 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, dr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, y1 = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, j5 = /[+-]=-?[.\d]+/, r9 = /[^,'"\[\]\s]+/gi, u9 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, gt, wa, L1, P1, Hn = {}, vs = {}, L5, D5 = function(i) {
  return (vs = yr(i, Hn)) && bn;
}, e2 = function(i, l) {
  return console.warn("Invalid property", i, "set to", l, "Missing plugin? gsap.registerPlugin()");
}, Ou = function(i, l) {
  return !l && console.warn(i);
}, N5 = function(i, l) {
  return i && (Hn[i] = l) && vs && (vs[i] = l) || Hn;
}, ju = function() {
  return 0;
}, s9 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, ps = {
  suppressEvents: !0,
  kill: !1
}, o9 = {
  suppressEvents: !0
}, t2 = {}, Ei = [], D1 = {}, k5, Ln = {}, v1 = {}, Kd = 30, gs = [], n2 = "", a2 = function(i) {
  var l = i[0], r, o;
  if (Ea(l) || xt(l) || (i = [i]), !(r = (l._gsap || {}).harness)) {
    for (o = gs.length; o-- && !gs[o].targetTest(l); )
      ;
    r = gs[o];
  }
  for (o = i.length; o--; )
    i[o] && (i[o]._gsap || (i[o]._gsap = new l6(i[o], r))) || i.splice(o, 1);
  return i;
}, dl = function(i) {
  return i._gsap || a2(ta(i))[0]._gsap;
}, F5 = function(i, l, r) {
  return (r = i[l]) && xt(r) ? i[l]() : W1(r) && i.getAttribute && i.getAttribute(l) || r;
}, vn = function(i, l) {
  return (i = i.split(",")).forEach(l) || i;
}, Tt = function(i) {
  return Math.round(i * 1e5) / 1e5 || 0;
}, pt = function(i) {
  return Math.round(i * 1e7) / 1e7 || 0;
}, hr = function(i, l) {
  var r = l.charAt(0), o = parseFloat(l.substr(2));
  return i = parseFloat(i), r === "+" ? i + o : r === "-" ? i - o : r === "*" ? i * o : i / o;
}, c9 = function(i, l) {
  for (var r = l.length, o = 0; i.indexOf(l[o]) < 0 && ++o < r; )
    ;
  return o < r;
}, _s = function() {
  var i = Ei.length, l = Ei.slice(0), r, o;
  for (D1 = {}, Ei.length = 0, r = 0; r < i; r++)
    o = l[r], o && o._lazy && (o.render(o._lazy[0], o._lazy[1], !0)._lazy = 0);
}, i2 = function(i) {
  return !!(i._initted || i._startAt || i.add);
}, U5 = function(i, l, r, o) {
  Ei.length && !It && _s(), i.render(l, r, !!(It && l < 0 && i2(i))), Ei.length && !It && _s();
}, H5 = function(i) {
  var l = parseFloat(i);
  return (l || l === 0) && (i + "").match(r9).length < 2 ? l : Ft(i) ? i.trim() : i;
}, Q5 = function(i) {
  return i;
}, Qn = function(i, l) {
  for (var r in l)
    r in i || (i[r] = l[r]);
  return i;
}, f9 = function(i) {
  return function(l, r) {
    for (var o in r)
      o in l || o === "duration" && i || o === "ease" || (l[o] = r[o]);
  };
}, yr = function(i, l) {
  for (var r in l)
    i[r] = l[r];
  return i;
}, Xd = function c(i, l) {
  for (var r in l)
    r !== "__proto__" && r !== "constructor" && r !== "prototype" && (i[r] = Ea(l[r]) ? c(i[r] || (i[r] = {}), l[r]) : l[r]);
  return i;
}, xs = function(i, l) {
  var r = {}, o;
  for (o in i)
    o in l || (r[o] = i[o]);
  return r;
}, zu = function(i) {
  var l = i.parent || gt, r = i.keyframes ? f9(tn(i.keyframes)) : Qn;
  if (yn(i.inherit))
    for (; l; )
      r(i, l.vars.defaults), l = l.parent || l._dp;
  return i;
}, d9 = function(i, l) {
  for (var r = i.length, o = r === l.length; o && r-- && i[r] === l[r]; )
    ;
  return r < 0;
}, Y5 = function(i, l, r, o, f) {
  var d = i[o], h;
  if (f)
    for (h = l[f]; d && d[f] > h; )
      d = d._prev;
  return d ? (l._next = d._next, d._next = l) : (l._next = i[r], i[r] = l), l._next ? l._next._prev = l : i[o] = l, l._prev = d, l.parent = l._dp = i, l;
}, Ms = function(i, l, r, o) {
  r === void 0 && (r = "_first"), o === void 0 && (o = "_last");
  var f = l._prev, d = l._next;
  f ? f._next = d : i[r] === l && (i[r] = d), d ? d._prev = f : i[o] === l && (i[o] = f), l._next = l._prev = l.parent = null;
}, Ri = function(i, l) {
  i.parent && (!l || i.parent.autoRemoveChildren) && i.parent.remove && i.parent.remove(i), i._act = 0;
}, ml = function(i, l) {
  if (i && (!l || l._end > i._dur || l._start < 0))
    for (var r = i; r; )
      r._dirty = 1, r = r.parent;
  return i;
}, m9 = function(i) {
  for (var l = i.parent; l && l.parent; )
    l._dirty = 1, l.totalDuration(), l = l.parent;
  return i;
}, N1 = function(i, l, r, o) {
  return i._startAt && (It ? i._startAt.revert(ps) : i.vars.immediateRender && !i.vars.autoRevert || i._startAt.render(l, !0, o));
}, h9 = function c(i) {
  return !i || i._ts && c(i.parent);
}, Zd = function(i) {
  return i._repeat ? vr(i._tTime, i = i.duration() + i._rDelay) * i : 0;
}, vr = function(i, l) {
  var r = Math.floor(i = pt(i / l));
  return i && r === i ? r - 1 : r;
}, bs = function(i, l) {
  return (i - l._start) * l._ts + (l._ts >= 0 ? 0 : l._dirty ? l.totalDuration() : l._tDur);
}, Os = function(i) {
  return i._end = pt(i._start + (i._tDur / Math.abs(i._ts || i._rts || $e) || 0));
}, js = function(i, l) {
  var r = i._dp;
  return r && r.smoothChildTiming && i._ts && (i._start = pt(r._time - (i._ts > 0 ? l / i._ts : ((i._dirty ? i.totalDuration() : i._tDur) - l) / -i._ts)), Os(i), r._dirty || ml(r, i)), i;
}, q5 = function(i, l) {
  var r;
  if ((l._time || !l._dur && l._initted || l._start < i._time && (l._dur || !l.add)) && (r = bs(i.rawTime(), l), (!l._dur || Hu(0, l.totalDuration(), r) - l._tTime > $e) && l.render(r, !0)), ml(i, l)._dp && i._initted && i._time >= i._dur && i._ts) {
    if (i._dur < i.duration())
      for (r = i; r._dp; )
        r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
    i._zTime = -$e;
  }
}, za = function(i, l, r, o) {
  return l.parent && Ri(l), l._start = pt((Ia(r) ? r : !r && Ss(l) && (!i._last || i._last._start >= i._time) ? i._last ? i._last._start : i._time : r || i !== gt ? Pn(i, r, l) : i._time) + l._delay), l._end = pt(l._start + (l.totalDuration() / Math.abs(l.timeScale()) || 0)), Y5(i, l, "_first", "_last", i._sort ? "_start" : 0), Ss(l) || (i._recent = l), o || q5(i, l), i._ts < 0 && js(i, i._tTime), i;
}, V5 = function(i, l) {
  return (Hn.ScrollTrigger || e2("scrollTrigger", l)) && Hn.ScrollTrigger.create(l, i);
}, G5 = function(i, l, r, o, f) {
  if (r2(i, l, f), !i._initted)
    return 1;
  if (!r && i._pt && !It && (i._dur && i.vars.lazy !== !1 || !i._dur && i.vars.lazy) && k5 !== Dn.frame)
    return Ei.push(i), i._lazy = [f, o], 1;
}, p9 = function c(i) {
  var l = i.parent;
  return l && l._ts && l._initted && !l._lock && (l.rawTime() < 0 || c(l));
}, Ss = function(i) {
  var l = i.data;
  return l === "isFromStart" || l === "isStart";
}, g9 = function(i, l, r, o) {
  var f = i.ratio, d = l < 0 || !l && (!i._start && p9(i) && !(!i._initted && Ss(i)) || (i._ts < 0 || i._dp._ts < 0) && !Ss(i)) ? 0 : 1, h = i._rDelay, g = 0, y, p, v;
  if (h && i._repeat && (g = Hu(0, i._tDur, l), p = vr(g, h), i._yoyo && p & 1 && (d = 1 - d), p !== vr(i._tTime, h) && (f = 1 - d, i.vars.repeatRefresh && i._initted && i.invalidate())), d !== f || It || o || i._zTime === $e || !l && i._zTime) {
    if (!i._initted && G5(i, l, o, r, g))
      return;
    for (v = i._zTime, i._zTime = l || (r ? $e : 0), r || (r = l && !v), i.ratio = d, i._from && (d = 1 - d), i._time = 0, i._tTime = g, y = i._pt; y; )
      y.r(d, y.d), y = y._next;
    l < 0 && N1(i, l, r, !0), i._onUpdate && !r && kn(i, "onUpdate"), g && i._repeat && !r && i.parent && kn(i, "onRepeat"), (l >= i._tDur || l < 0) && i.ratio === d && (d && Ri(i, 1), !r && !It && (kn(i, d ? "onComplete" : "onReverseComplete", !0), i._prom && i._prom()));
  } else i._zTime || (i._zTime = l);
}, y9 = function(i, l, r) {
  var o;
  if (r > l)
    for (o = i._first; o && o._start <= r; ) {
      if (o.data === "isPause" && o._start > l)
        return o;
      o = o._next;
    }
  else
    for (o = i._last; o && o._start >= r; ) {
      if (o.data === "isPause" && o._start < l)
        return o;
      o = o._prev;
    }
}, _r = function(i, l, r, o) {
  var f = i._repeat, d = pt(l) || 0, h = i._tTime / i._tDur;
  return h && !o && (i._time *= d / i._dur), i._dur = d, i._tDur = f ? f < 0 ? 1e10 : pt(d * (f + 1) + i._rDelay * f) : d, h > 0 && !o && js(i, i._tTime = i._tDur * h), i.parent && Os(i), r || ml(i.parent, i), i;
}, Jd = function(i) {
  return i instanceof gn ? ml(i) : _r(i, i._dur);
}, v9 = {
  _start: 0,
  endTime: ju,
  totalDuration: ju
}, Pn = function c(i, l, r) {
  var o = i.labels, f = i._recent || v9, d = i.duration() >= ea ? f.endTime(!1) : i._dur, h, g, y;
  return Ft(l) && (isNaN(l) || l in o) ? (g = l.charAt(0), y = l.substr(-1) === "%", h = l.indexOf("="), g === "<" || g === ">" ? (h >= 0 && (l = l.replace(/=/, "")), (g === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(l.substr(1)) || 0) * (y ? (h < 0 ? f : r).totalDuration() / 100 : 1)) : h < 0 ? (l in o || (o[l] = d), o[l]) : (g = parseFloat(l.charAt(h - 1) + l.substr(h + 1)), y && r && (g = g / 100 * (tn(r) ? r[0] : r).totalDuration()), h > 1 ? c(i, l.substr(0, h - 1), r) + g : d + g)) : l == null ? d : +l;
}, Au = function(i, l, r) {
  var o = Ia(l[1]), f = (o ? 2 : 1) + (i < 2 ? 0 : 1), d = l[f], h, g;
  if (o && (d.duration = l[1]), d.parent = r, i) {
    for (h = d, g = r; g && !("immediateRender" in h); )
      h = g.vars.defaults || {}, g = yn(g.vars.inherit) && g.parent;
    d.immediateRender = yn(h.immediateRender), i < 2 ? d.runBackwards = 1 : d.startAt = l[f - 1];
  }
  return new Bt(l[0], d, l[f + 1]);
}, ji = function(i, l) {
  return i || i === 0 ? l(i) : l;
}, Hu = function(i, l, r) {
  return r < i ? i : r > l ? l : r;
}, en = function(i, l) {
  return !Ft(i) || !(l = u9.exec(i)) ? "" : l[1];
}, _9 = function(i, l, r) {
  return ji(r, function(o) {
    return Hu(i, l, o);
  });
}, k1 = [].slice, K5 = function(i, l) {
  return i && Ea(i) && "length" in i && (!l && !i.length || i.length - 1 in i && Ea(i[0])) && !i.nodeType && i !== wa;
}, x9 = function(i, l, r) {
  return r === void 0 && (r = []), i.forEach(function(o) {
    var f;
    return Ft(o) && !l || K5(o, 1) ? (f = r).push.apply(f, ta(o)) : r.push(o);
  }) || r;
}, ta = function(i, l, r) {
  return ft && !l && ft.selector ? ft.selector(i) : Ft(i) && !r && (L1 || !xr()) ? k1.call((l || P1).querySelectorAll(i), 0) : tn(i) ? x9(i, r) : K5(i) ? k1.call(i, 0) : i ? [i] : [];
}, F1 = function(i) {
  return i = ta(i)[0] || Ou("Invalid scope") || {}, function(l) {
    var r = i.current || i.nativeElement || i;
    return ta(l, r.querySelectorAll ? r : r === i ? Ou("Invalid scope") || P1.createElement("div") : i);
  };
}, X5 = function(i) {
  return i.sort(function() {
    return 0.5 - Math.random();
  });
}, Z5 = function(i) {
  if (xt(i))
    return i;
  var l = Ea(i) ? i : {
    each: i
  }, r = hl(l.ease), o = l.from || 0, f = parseFloat(l.base) || 0, d = {}, h = o > 0 && o < 1, g = isNaN(o) || h, y = l.axis, p = o, v = o;
  return Ft(o) ? p = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[o] || 0 : !h && g && (p = o[0], v = o[1]), function(b, T, z) {
    var S = (z || l).length, A = d[S], k, F, D, G, Q, Z, U, H, V;
    if (!A) {
      if (V = l.grid === "auto" ? 0 : (l.grid || [1, ea])[1], !V) {
        for (U = -ea; U < (U = z[V++].getBoundingClientRect().left) && V < S; )
          ;
        V < S && V--;
      }
      for (A = d[S] = [], k = g ? Math.min(V, S) * p - 0.5 : o % V, F = V === ea ? 0 : g ? S * v / V - 0.5 : o / V | 0, U = 0, H = ea, Z = 0; Z < S; Z++)
        D = Z % V - k, G = F - (Z / V | 0), A[Z] = Q = y ? Math.abs(y === "y" ? G : D) : R5(D * D + G * G), Q > U && (U = Q), Q < H && (H = Q);
      o === "random" && X5(A), A.max = U - H, A.min = H, A.v = S = (parseFloat(l.amount) || parseFloat(l.each) * (V > S ? S - 1 : y ? y === "y" ? S / V : V : Math.max(V, S / V)) || 0) * (o === "edges" ? -1 : 1), A.b = S < 0 ? f - S : f, A.u = en(l.amount || l.each) || 0, r = r && S < 0 ? j9(r) : r;
    }
    return S = (A[b] - A.min) / A.max || 0, pt(A.b + (r ? r(S) : S) * A.v) + A.u;
  };
}, U1 = function(i) {
  var l = Math.pow(10, ((i + "").split(".")[1] || "").length);
  return function(r) {
    var o = pt(Math.round(parseFloat(r) / i) * i * l);
    return (o - o % 1) / l + (Ia(r) ? 0 : en(r));
  };
}, J5 = function(i, l) {
  var r = tn(i), o, f;
  return !r && Ea(i) && (o = r = i.radius || ea, i.values ? (i = ta(i.values), (f = !Ia(i[0])) && (o *= o)) : i = U1(i.increment)), ji(l, r ? xt(i) ? function(d) {
    return f = i(d), Math.abs(f - d) <= o ? f : d;
  } : function(d) {
    for (var h = parseFloat(f ? d.x : d), g = parseFloat(f ? d.y : 0), y = ea, p = 0, v = i.length, b, T; v--; )
      f ? (b = i[v].x - h, T = i[v].y - g, b = b * b + T * T) : b = Math.abs(i[v] - h), b < y && (y = b, p = v);
    return p = !o || y <= o ? i[p] : d, f || p === d || Ia(d) ? p : p + en(d);
  } : U1(i));
}, I5 = function(i, l, r, o) {
  return ji(tn(i) ? !l : r === !0 ? !!(r = 0) : !o, function() {
    return tn(i) ? i[~~(Math.random() * i.length)] : (r = r || 1e-5) && (o = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((i - r / 2 + Math.random() * (l - i + r * 0.99)) / r) * r * o) / o;
  });
}, b9 = function() {
  for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
    l[r] = arguments[r];
  return function(o) {
    return l.reduce(function(f, d) {
      return d(f);
    }, o);
  };
}, S9 = function(i, l) {
  return function(r) {
    return i(parseFloat(r)) + (l || en(r));
  };
}, C9 = function(i, l, r) {
  return $5(i, l, 0, 1, r);
}, W5 = function(i, l, r) {
  return ji(r, function(o) {
    return i[~~l(o)];
  });
}, T9 = function c(i, l, r) {
  var o = l - i;
  return tn(i) ? W5(i, c(0, i.length), l) : ji(r, function(f) {
    return (o + (f - i) % o) % o + i;
  });
}, w9 = function c(i, l, r) {
  var o = l - i, f = o * 2;
  return tn(i) ? W5(i, c(0, i.length - 1), l) : ji(r, function(d) {
    return d = (f + (d - i) % f) % f || 0, i + (d > o ? f - d : d);
  });
}, Lu = function(i) {
  return i.replace(i9, function(l) {
    var r = l.indexOf("[") + 1, o = l.substring(r || 7, r ? l.indexOf("]") : l.length - 1).split(l9);
    return I5(r ? o : +o[0], r ? 0 : +o[1], +o[2] || 1e-5);
  });
}, $5 = function(i, l, r, o, f) {
  var d = l - i, h = o - r;
  return ji(f, function(g) {
    return r + ((g - i) / d * h || 0);
  });
}, z9 = function c(i, l, r, o) {
  var f = isNaN(i + l) ? 0 : function(T) {
    return (1 - T) * i + T * l;
  };
  if (!f) {
    var d = Ft(i), h = {}, g, y, p, v, b;
    if (r === !0 && (o = 1) && (r = null), d)
      i = {
        p: i
      }, l = {
        p: l
      };
    else if (tn(i) && !tn(l)) {
      for (p = [], v = i.length, b = v - 2, y = 1; y < v; y++)
        p.push(c(i[y - 1], i[y]));
      v--, f = function(z) {
        z *= v;
        var S = Math.min(b, ~~z);
        return p[S](z - S);
      }, r = l;
    } else o || (i = yr(tn(i) ? [] : {}, i));
    if (!p) {
      for (g in l)
        l2.call(h, i, g, "get", l[g]);
      f = function(z) {
        return o2(z, h) || (d ? i.p : i);
      };
    }
  }
  return ji(r, f);
}, Id = function(i, l, r) {
  var o = i.labels, f = ea, d, h, g;
  for (d in o)
    h = o[d] - l, h < 0 == !!r && h && f > (h = Math.abs(h)) && (g = d, f = h);
  return g;
}, kn = function(i, l, r) {
  var o = i.vars, f = o[l], d = ft, h = i._ctx, g, y, p;
  if (f)
    return g = o[l + "Params"], y = o.callbackScope || i, r && Ei.length && _s(), h && (ft = h), p = g ? f.apply(y, g) : f.call(y), ft = d, p;
}, bu = function(i) {
  return Ri(i), i.scrollTrigger && i.scrollTrigger.kill(!!It), i.progress() < 1 && kn(i, "onInterrupt"), i;
}, mr, P5 = [], e6 = function(i) {
  if (i)
    if (i = !i.name && i.default || i, $1() || i.headless) {
      var l = i.name, r = xt(i), o = l && !r && i.init ? function() {
        this._props = [];
      } : i, f = {
        init: ju,
        render: o2,
        add: l2,
        kill: q9,
        modifier: Y9,
        rawVars: 0
      }, d = {
        targetTest: 0,
        get: 0,
        getSetter: s2,
        aliases: {},
        register: 0
      };
      if (xr(), i !== o) {
        if (Ln[l])
          return;
        Qn(o, Qn(xs(i, f), d)), yr(o.prototype, yr(f, xs(i, d))), Ln[o.prop = l] = o, i.targetTest && (gs.push(o), t2[l] = 1), l = (l === "css" ? "CSS" : l.charAt(0).toUpperCase() + l.substr(1)) + "Plugin";
      }
      N5(l, o), i.register && i.register(bn, o, _n);
    } else
      P5.push(i);
}, nt = 255, Su = {
  aqua: [0, nt, nt],
  lime: [0, nt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, nt],
  navy: [0, 0, 128],
  white: [nt, nt, nt],
  olive: [128, 128, 0],
  yellow: [nt, nt, 0],
  orange: [nt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [nt, 0, 0],
  pink: [nt, 192, 203],
  cyan: [0, nt, nt],
  transparent: [nt, nt, nt, 0]
}, _1 = function(i, l, r) {
  return i += i < 0 ? 1 : i > 1 ? -1 : 0, (i * 6 < 1 ? l + (r - l) * i * 6 : i < 0.5 ? r : i * 3 < 2 ? l + (r - l) * (2 / 3 - i) * 6 : l) * nt + 0.5 | 0;
}, t6 = function(i, l, r) {
  var o = i ? Ia(i) ? [i >> 16, i >> 8 & nt, i & nt] : 0 : Su.black, f, d, h, g, y, p, v, b, T, z;
  if (!o) {
    if (i.substr(-1) === "," && (i = i.substr(0, i.length - 1)), Su[i])
      o = Su[i];
    else if (i.charAt(0) === "#") {
      if (i.length < 6 && (f = i.charAt(1), d = i.charAt(2), h = i.charAt(3), i = "#" + f + f + d + d + h + h + (i.length === 5 ? i.charAt(4) + i.charAt(4) : "")), i.length === 9)
        return o = parseInt(i.substr(1, 6), 16), [o >> 16, o >> 8 & nt, o & nt, parseInt(i.substr(7), 16) / 255];
      i = parseInt(i.substr(1), 16), o = [i >> 16, i >> 8 & nt, i & nt];
    } else if (i.substr(0, 3) === "hsl") {
      if (o = z = i.match(Gd), !l)
        g = +o[0] % 360 / 360, y = +o[1] / 100, p = +o[2] / 100, d = p <= 0.5 ? p * (y + 1) : p + y - p * y, f = p * 2 - d, o.length > 3 && (o[3] *= 1), o[0] = _1(g + 1 / 3, f, d), o[1] = _1(g, f, d), o[2] = _1(g - 1 / 3, f, d);
      else if (~i.indexOf("="))
        return o = i.match(O5), r && o.length < 4 && (o[3] = 1), o;
    } else
      o = i.match(Gd) || Su.transparent;
    o = o.map(Number);
  }
  return l && !z && (f = o[0] / nt, d = o[1] / nt, h = o[2] / nt, v = Math.max(f, d, h), b = Math.min(f, d, h), p = (v + b) / 2, v === b ? g = y = 0 : (T = v - b, y = p > 0.5 ? T / (2 - v - b) : T / (v + b), g = v === f ? (d - h) / T + (d < h ? 6 : 0) : v === d ? (h - f) / T + 2 : (f - d) / T + 4, g *= 60), o[0] = ~~(g + 0.5), o[1] = ~~(y * 100 + 0.5), o[2] = ~~(p * 100 + 0.5)), r && o.length < 4 && (o[3] = 1), o;
}, n6 = function(i) {
  var l = [], r = [], o = -1;
  return i.split(Bi).forEach(function(f) {
    var d = f.match(dr) || [];
    l.push.apply(l, d), r.push(o += d.length + 1);
  }), l.c = r, l;
}, Wd = function(i, l, r) {
  var o = "", f = (i + o).match(Bi), d = l ? "hsla(" : "rgba(", h = 0, g, y, p, v;
  if (!f)
    return i;
  if (f = f.map(function(b) {
    return (b = t6(b, l, 1)) && d + (l ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), r && (p = n6(i), g = r.c, g.join(o) !== p.c.join(o)))
    for (y = i.replace(Bi, "1").split(dr), v = y.length - 1; h < v; h++)
      o += y[h] + (~g.indexOf(h) ? f.shift() || d + "0,0,0,0)" : (p.length ? p : f.length ? f : r).shift());
  if (!y)
    for (y = i.split(Bi), v = y.length - 1; h < v; h++)
      o += y[h] + f[h];
  return o + y[v];
}, Bi = (function() {
  var c = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", i;
  for (i in Su)
    c += "|" + i + "\\b";
  return new RegExp(c + ")", "gi");
})(), A9 = /hsl[a]?\(/, a6 = function(i) {
  var l = i.join(" "), r;
  if (Bi.lastIndex = 0, Bi.test(l))
    return r = A9.test(l), i[1] = Wd(i[1], r), i[0] = Wd(i[0], r, n6(i[1])), !0;
}, Du, Dn = (function() {
  var c = Date.now, i = 500, l = 33, r = c(), o = r, f = 1e3 / 240, d = f, h = [], g, y, p, v, b, T, z = function S(A) {
    var k = c() - o, F = A === !0, D, G, Q, Z;
    if ((k > i || k < 0) && (r += k - l), o += k, Q = o - r, D = Q - d, (D > 0 || F) && (Z = ++v.frame, b = Q - v.time * 1e3, v.time = Q = Q / 1e3, d += D + (D >= f ? 0 : f - D), G = 1), F || (g = y(S)), G)
      for (T = 0; T < h.length; T++)
        h[T](Q, b, Z, A);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      z(!0);
    },
    deltaRatio: function(A) {
      return b / (1e3 / (A || 60));
    },
    wake: function() {
      L5 && (!L1 && $1() && (wa = L1 = window, P1 = wa.document || {}, Hn.gsap = bn, (wa.gsapVersions || (wa.gsapVersions = [])).push(bn.version), D5(vs || wa.GreenSockGlobals || !wa.gsap && wa || {}), P5.forEach(e6)), p = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && v.sleep(), y = p || function(A) {
        return setTimeout(A, d - v.time * 1e3 + 1 | 0);
      }, Du = 1, z(2));
    },
    sleep: function() {
      (p ? cancelAnimationFrame : clearTimeout)(g), Du = 0, y = ju;
    },
    lagSmoothing: function(A, k) {
      i = A || 1 / 0, l = Math.min(k || 33, i);
    },
    fps: function(A) {
      f = 1e3 / (A || 240), d = v.time * 1e3 + f;
    },
    add: function(A, k, F) {
      var D = k ? function(G, Q, Z, U) {
        A(G, Q, Z, U), v.remove(D);
      } : A;
      return v.remove(A), h[F ? "unshift" : "push"](D), xr(), D;
    },
    remove: function(A, k) {
      ~(k = h.indexOf(A)) && h.splice(k, 1) && T >= k && T--;
    },
    _listeners: h
  }, v;
})(), xr = function() {
  return !Du && Dn.wake();
}, Ue = {}, E9 = /^[\d.\-M][\d.\-,\s]/, B9 = /["']/g, R9 = function(i) {
  for (var l = {}, r = i.substr(1, i.length - 3).split(":"), o = r[0], f = 1, d = r.length, h, g, y; f < d; f++)
    g = r[f], h = f !== d - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, h), l[o] = isNaN(y) ? y.replace(B9, "").trim() : +y, o = g.substr(h + 1).trim();
  return l;
}, M9 = function(i) {
  var l = i.indexOf("(") + 1, r = i.indexOf(")"), o = i.indexOf("(", l);
  return i.substring(l, ~o && o < r ? i.indexOf(")", r + 1) : r);
}, O9 = function(i) {
  var l = (i + "").split("("), r = Ue[l[0]];
  return r && l.length > 1 && r.config ? r.config.apply(null, ~i.indexOf("{") ? [R9(l[1])] : M9(i).split(",").map(H5)) : Ue._CE && E9.test(i) ? Ue._CE("", i) : r;
}, j9 = function(i) {
  return function(l) {
    return 1 - i(1 - l);
  };
}, hl = function(i, l) {
  return i && (xt(i) ? i : Ue[i] || O9(i)) || l;
}, gl = function(i, l, r, o) {
  r === void 0 && (r = function(g) {
    return 1 - l(1 - g);
  }), o === void 0 && (o = function(g) {
    return g < 0.5 ? l(g * 2) / 2 : 1 - l((1 - g) * 2) / 2;
  });
  var f = {
    easeIn: l,
    easeOut: r,
    easeInOut: o
  }, d;
  return vn(i, function(h) {
    Ue[h] = Hn[h] = f, Ue[d = h.toLowerCase()] = r;
    for (var g in f)
      Ue[d + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = Ue[h + "." + g] = f[g];
  }), f;
}, i6 = function(i) {
  return function(l) {
    return l < 0.5 ? (1 - i(1 - l * 2)) / 2 : 0.5 + i((l - 0.5) * 2) / 2;
  };
}, x1 = function c(i, l, r) {
  var o = l >= 1 ? l : 1, f = (r || (i ? 0.3 : 0.45)) / (l < 1 ? l : 1), d = f / j1 * (Math.asin(1 / o) || 0), h = function(p) {
    return p === 1 ? 1 : o * Math.pow(2, -10 * p) * a9((p - d) * f) + 1;
  }, g = i === "out" ? h : i === "in" ? function(y) {
    return 1 - h(1 - y);
  } : i6(h);
  return f = j1 / f, g.config = function(y, p) {
    return c(i, y, p);
  }, g;
}, b1 = function c(i, l) {
  l === void 0 && (l = 1.70158);
  var r = function(d) {
    return d ? --d * d * ((l + 1) * d + l) + 1 : 0;
  }, o = i === "out" ? r : i === "in" ? function(f) {
    return 1 - r(1 - f);
  } : i6(r);
  return o.config = function(f) {
    return c(i, f);
  }, o;
};
vn("Linear,Quad,Cubic,Quart,Quint,Strong", function(c, i) {
  var l = i < 5 ? i + 1 : i;
  gl(c + ",Power" + (l - 1), i ? function(r) {
    return Math.pow(r, l);
  } : function(r) {
    return r;
  }, function(r) {
    return 1 - Math.pow(1 - r, l);
  }, function(r) {
    return r < 0.5 ? Math.pow(r * 2, l) / 2 : 1 - Math.pow((1 - r) * 2, l) / 2;
  });
});
Ue.Linear.easeNone = Ue.none = Ue.Linear.easeIn;
gl("Elastic", x1("in"), x1("out"), x1());
(function(c, i) {
  var l = 1 / i, r = 2 * l, o = 2.5 * l, f = function(h) {
    return h < l ? c * h * h : h < r ? c * Math.pow(h - 1.5 / i, 2) + 0.75 : h < o ? c * (h -= 2.25 / i) * h + 0.9375 : c * Math.pow(h - 2.625 / i, 2) + 0.984375;
  };
  gl("Bounce", function(d) {
    return 1 - f(1 - d);
  }, f);
})(7.5625, 2.75);
gl("Expo", function(c) {
  return Math.pow(2, 10 * (c - 1)) * c + c * c * c * c * c * c * (1 - c);
});
gl("Circ", function(c) {
  return -(R5(1 - c * c) - 1);
});
gl("Sine", function(c) {
  return c === 1 ? 1 : -n9(c * e9) + 1;
});
gl("Back", b1("in"), b1("out"), b1());
Ue.SteppedEase = Ue.steps = Hn.SteppedEase = {
  config: function(i, l) {
    i === void 0 && (i = 1);
    var r = 1 / i, o = i + (l ? 0 : 1), f = l ? 1 : 0, d = 1 - $e;
    return function(h) {
      return ((o * Hu(0, d, h) | 0) + f) * r;
    };
  }
};
Mu.ease = Ue["quad.out"];
vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(c) {
  return n2 += c + "," + c + "Params,";
});
var l6 = function(i, l) {
  this.id = t9++, i._gsap = this, this.target = i, this.harness = l, this.get = l ? l.get : F5, this.set = l ? l.getSetter : s2;
}, Nu = /* @__PURE__ */ (function() {
  function c(l) {
    this.vars = l, this._delay = +l.delay || 0, (this._repeat = l.repeat === 1 / 0 ? -2 : l.repeat || 0) && (this._rDelay = l.repeatDelay || 0, this._yoyo = !!l.yoyo || !!l.yoyoEase), this._ts = 1, _r(this, +l.duration, 1, 1), this.data = l.data, ft && (this._ctx = ft, ft.data.push(this)), Du || Dn.wake();
  }
  var i = c.prototype;
  return i.delay = function(r) {
    return r || r === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this._delay;
  }, i.duration = function(r) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur;
  }, i.totalDuration = function(r) {
    return arguments.length ? (this._dirty = 0, _r(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, i.totalTime = function(r, o) {
    if (xr(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for (js(this, r), !f._dp || f.parent || q5(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && za(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== r || !this._dur && !o || this._initted && Math.abs(this._zTime) === $e || !this._initted && this._dur && r || !r && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = r), U5(this, r, o)), this;
  }, i.time = function(r, o) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + Zd(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), o) : this._time;
  }, i.totalProgress = function(r, o) {
    return arguments.length ? this.totalTime(this.totalDuration() * r, o) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, i.progress = function(r, o) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + Zd(this), o) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, i.iteration = function(r, o) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (r - 1) * f, o) : this._repeat ? vr(this._tTime, f) + 1 : 1;
  }, i.timeScale = function(r, o) {
    if (!arguments.length)
      return this._rts === -$e ? 0 : this._rts;
    if (this._rts === r)
      return this;
    var f = this.parent && this._ts ? bs(this.parent._time, this) : this._tTime, d = this._rts < 0;
    this._rts = +r || 0, this._ts = this._ps || r === -$e ? 0 : this._rts;
    var h = this.totalDuration();
    return (d !== this._rts < 0 || f > 0 && f < h) && this.totalTime(Hu(-Math.abs(this._delay), h, f), o !== !1), Os(this), m9(this);
  }, i.paused = function(r) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== r)
      if (this._ps = r, r)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        xr(), this._ts = this._rts;
        var o = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== $e, d;
        if (f)
          for (this._tTime -= $e, d = this._first; d; ) {
            if (!d._dur && d._zTime < 0 && d._ts && d._start <= o + $e) {
              f = !1;
              break;
            }
            d = d._next;
          }
        this.totalTime(o, f);
      }
    return this;
  }, i.startTime = function(r) {
    if (arguments.length) {
      this._start = pt(r);
      var o = this.parent || this._dp;
      return o && (o._sort || !this.parent) && za(o, this, this._start - this._delay), this;
    }
    return this._start;
  }, i.endTime = function(r) {
    return this._start + (yn(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, i.rawTime = function(r) {
    var o = this.parent || this._dp;
    return o ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? bs(o.rawTime(r), this) : this._tTime : this._tTime;
  }, i.revert = function(r) {
    r === void 0 && (r = o9);
    var o = It;
    return It = r, i2(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-0.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !1 && this.kill(), It = o, this;
  }, i.globalTime = function(r) {
    for (var o = this, f = arguments.length ? r : o.rawTime(); o; )
      f = o._start + f / (Math.abs(o._ts) || 1), o = o._dp;
    return !this.parent && this._sat ? this._sat.globalTime(r) : f;
  }, i.repeat = function(r) {
    return arguments.length ? (this._repeat = r === 1 / 0 ? -2 : r, Jd(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, i.repeatDelay = function(r) {
    if (arguments.length) {
      var o = this._time;
      return this._rDelay = r, Jd(this), o ? this.time(o) : this;
    }
    return this._rDelay;
  }, i.yoyo = function(r) {
    return arguments.length ? (this._yoyo = r, this) : this._yoyo;
  }, i.seek = function(r, o) {
    return this.totalTime(Pn(this, r), yn(o));
  }, i.restart = function(r, o) {
    return this.play().totalTime(r ? -this._delay : 0, yn(o)), this._dur || (this._zTime = -$e), this;
  }, i.play = function(r, o) {
    return r != null && this.seek(r, o), this.reversed(!1).paused(!1);
  }, i.reverse = function(r, o) {
    return r != null && this.seek(r || this.totalDuration(), o), this.reversed(!0).paused(!1);
  }, i.pause = function(r, o) {
    return r != null && this.seek(r, o), this.paused(!0);
  }, i.resume = function() {
    return this.paused(!1);
  }, i.reversed = function(r) {
    return arguments.length ? (!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -$e : 0)), this) : this._rts < 0;
  }, i.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -$e, this;
  }, i.isActive = function() {
    var r = this.parent || this._dp, o = this._start, f;
    return !!(!r || this._ts && this._initted && r.isActive() && (f = r.rawTime(!0)) >= o && f < this.endTime(!0) - $e);
  }, i.eventCallback = function(r, o, f) {
    var d = this.vars;
    return arguments.length > 1 ? (o ? (d[r] = o, f && (d[r + "Params"] = f), r === "onUpdate" && (this._onUpdate = o)) : delete d[r], this) : d[r];
  }, i.then = function(r) {
    var o = this, f = o._prom;
    return new Promise(function(d) {
      var h = xt(r) ? r : Q5, g = function() {
        var p = o.then;
        o.then = null, f && f(), xt(h) && (h = h(o)) && (h.then || h === o) && (o.then = p), d(h), o.then = p;
      };
      o._initted && o.totalProgress() === 1 && o._ts >= 0 || !o._tTime && o._ts < 0 ? g() : o._prom = g;
    });
  }, i.kill = function() {
    bu(this);
  }, c;
})();
Qn(Nu.prototype, {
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
  _zTime: -$e,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var gn = /* @__PURE__ */ (function(c) {
  B5(i, c);
  function i(r, o) {
    var f;
    return r === void 0 && (r = {}), f = c.call(this, r) || this, f.labels = {}, f.smoothChildTiming = !!r.smoothChildTiming, f.autoRemoveChildren = !!r.autoRemoveChildren, f._sort = yn(r.sortChildren), gt && za(r.parent || gt, Za(f), o), r.reversed && f.reverse(), r.paused && f.paused(!0), r.scrollTrigger && V5(Za(f), r.scrollTrigger), f;
  }
  var l = i.prototype;
  return l.to = function(o, f, d) {
    return Au(0, arguments, this), this;
  }, l.from = function(o, f, d) {
    return Au(1, arguments, this), this;
  }, l.fromTo = function(o, f, d, h) {
    return Au(2, arguments, this), this;
  }, l.set = function(o, f, d) {
    return f.duration = 0, f.parent = this, zu(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new Bt(o, f, Pn(this, d), 1), this;
  }, l.call = function(o, f, d) {
    return za(this, Bt.delayedCall(0, o, f), d);
  }, l.staggerTo = function(o, f, d, h, g, y, p) {
    return d.duration = f, d.stagger = d.stagger || h, d.onComplete = y, d.onCompleteParams = p, d.parent = this, new Bt(o, d, Pn(this, g)), this;
  }, l.staggerFrom = function(o, f, d, h, g, y, p) {
    return d.runBackwards = 1, zu(d).immediateRender = yn(d.immediateRender), this.staggerTo(o, f, d, h, g, y, p);
  }, l.staggerFromTo = function(o, f, d, h, g, y, p, v) {
    return h.startAt = d, zu(h).immediateRender = yn(h.immediateRender), this.staggerTo(o, f, h, g, y, p, v);
  }, l.render = function(o, f, d) {
    var h = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, p = o <= 0 ? 0 : pt(o), v = this._zTime < 0 != o < 0 && (this._initted || !y), b, T, z, S, A, k, F, D, G, Q, Z, U;
    if (this !== gt && p > g && o >= 0 && (p = g), p !== this._tTime || d || v) {
      if (h !== this._time && y && (p += this._time - h, o += this._time - h), b = p, G = this._start, D = this._ts, k = !D, v && (y || (h = this._zTime), (o || !f) && (this._zTime = o)), this._repeat) {
        if (Z = this._yoyo, A = y + this._rDelay, this._repeat < -1 && o < 0)
          return this.totalTime(A * 100 + o, f, d);
        if (b = pt(p % A), p === g ? (S = this._repeat, b = y) : (Q = pt(p / A), S = ~~Q, S && S === Q && (b = y, S--), b > y && (b = y)), Q = vr(this._tTime, A), !h && this._tTime && Q !== S && this._tTime - Q * A - this._dur <= 0 && (Q = S), Z && S & 1 && (b = y - b, U = 1), S !== Q && !this._lock) {
          var H = Z && Q & 1, V = H === (Z && S & 1);
          if (S < Q && (H = !H), h = H ? 0 : p % y ? y : p, this._lock = 1, this.render(h || (U ? 0 : pt(S * A)), f, !y)._lock = 0, this._tTime = p, !f && this.parent && kn(this, "onRepeat"), this.vars.repeatRefresh && !U && (this.invalidate()._lock = 1, Q = S), h && h !== this._time || k !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, V && (this._lock = 2, h = H ? y : -1e-4, this.render(h, !0), this.vars.repeatRefresh && !U && this.invalidate()), this._lock = 0, !this._ts && !k)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (F = y9(this, pt(h), pt(b)), F && (p -= b - (b = F._start))), this._tTime = p, this._time = b, this._act = !!D, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = o, h = 0), !h && p && y && !f && !Q && (kn(this, "onStart"), this._tTime !== p))
        return this;
      if (b >= h && o >= 0)
        for (T = this._first; T; ) {
          if (z = T._next, (T._act || b >= T._start) && T._ts && F !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (b - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (b - T._start) * T._ts, f, d), b !== this._time || !this._ts && !k) {
              F = 0, z && (p += this._zTime = -$e);
              break;
            }
          }
          T = z;
        }
      else {
        T = this._last;
        for (var W = o < 0 ? o : b; T; ) {
          if (z = T._prev, (T._act || W <= T._end) && T._ts && F !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (W - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (W - T._start) * T._ts, f, d || It && i2(T)), b !== this._time || !this._ts && !k) {
              F = 0, z && (p += this._zTime = W ? -$e : $e);
              break;
            }
          }
          T = z;
        }
      }
      if (F && !f && (this.pause(), F.render(b >= h ? 0 : -$e)._zTime = b >= h ? 1 : -1, this._ts))
        return this._start = G, Os(this), this.render(o, f, d);
      this._onUpdate && !f && kn(this, "onUpdate", !0), (p === g && this._tTime >= this.totalDuration() || !p && h) && (G === this._start || Math.abs(D) !== Math.abs(this._ts)) && (this._lock || ((o || !y) && (p === g && this._ts > 0 || !p && this._ts < 0) && Ri(this, 1), !f && !(o < 0 && !h) && (p || h || !g) && (kn(this, p === g && o >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, l.add = function(o, f) {
    var d = this;
    if (Ia(f) || (f = Pn(this, f, o)), !(o instanceof Nu)) {
      if (tn(o))
        return o.forEach(function(h) {
          return d.add(h, f);
        }), this;
      if (Ft(o))
        return this.addLabel(o, f);
      if (xt(o))
        o = Bt.delayedCall(0, o);
      else
        return this;
    }
    return this !== o ? za(this, o, f) : this;
  }, l.getChildren = function(o, f, d, h) {
    o === void 0 && (o = !0), f === void 0 && (f = !0), d === void 0 && (d = !0), h === void 0 && (h = -ea);
    for (var g = [], y = this._first; y; )
      y._start >= h && (y instanceof Bt ? f && g.push(y) : (d && g.push(y), o && g.push.apply(g, y.getChildren(!0, f, d)))), y = y._next;
    return g;
  }, l.getById = function(o) {
    for (var f = this.getChildren(1, 1, 1), d = f.length; d--; )
      if (f[d].vars.id === o)
        return f[d];
  }, l.remove = function(o) {
    return Ft(o) ? this.removeLabel(o) : xt(o) ? this.killTweensOf(o) : (o.parent === this && Ms(this, o), o === this._recent && (this._recent = this._last), ml(this));
  }, l.totalTime = function(o, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = pt(Dn.time - (this._ts > 0 ? o / this._ts : (this.totalDuration() - o) / -this._ts))), c.prototype.totalTime.call(this, o, f), this._forcing = 0, this) : this._tTime;
  }, l.addLabel = function(o, f) {
    return this.labels[o] = Pn(this, f), this;
  }, l.removeLabel = function(o) {
    return delete this.labels[o], this;
  }, l.addPause = function(o, f, d) {
    var h = Bt.delayedCall(0, f || ju, d);
    return h.data = "isPause", this._hasPause = 1, za(this, h, Pn(this, o));
  }, l.removePause = function(o) {
    var f = this._first;
    for (o = Pn(this, o); f; )
      f._start === o && f.data === "isPause" && Ri(f), f = f._next;
  }, l.killTweensOf = function(o, f, d) {
    for (var h = this.getTweensOf(o, d), g = h.length; g--; )
      wi !== h[g] && h[g].kill(o, f);
    return this;
  }, l.getTweensOf = function(o, f) {
    for (var d = [], h = ta(o), g = this._first, y = Ia(f), p; g; )
      g instanceof Bt ? c9(g._targets, h) && (y ? (!wi || g._initted && g._ts) && g.globalTime(0) <= f && g.globalTime(g.totalDuration()) > f : !f || g.isActive()) && d.push(g) : (p = g.getTweensOf(h, f)).length && d.push.apply(d, p), g = g._next;
    return d;
  }, l.tweenTo = function(o, f) {
    f = f || {};
    var d = this, h = Pn(d, o), g = f, y = g.startAt, p = g.onStart, v = g.onStartParams, b = g.immediateRender, T, z = Bt.to(d, Qn({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: h,
      overwrite: "auto",
      duration: f.duration || Math.abs((h - (y && "time" in y ? y.time : d._time)) / d.timeScale()) || $e,
      onStart: function() {
        if (d.pause(), !T) {
          var A = f.duration || Math.abs((h - (y && "time" in y ? y.time : d._time)) / d.timeScale());
          z._dur !== A && _r(z, A, 0, 1).render(z._time, !0, !0), T = 1;
        }
        p && p.apply(z, v || []);
      }
    }, f));
    return b ? z.render(0) : z;
  }, l.tweenFromTo = function(o, f, d) {
    return this.tweenTo(f, Qn({
      startAt: {
        time: Pn(this, o)
      }
    }, d));
  }, l.recent = function() {
    return this._recent;
  }, l.nextLabel = function(o) {
    return o === void 0 && (o = this._time), Id(this, Pn(this, o));
  }, l.previousLabel = function(o) {
    return o === void 0 && (o = this._time), Id(this, Pn(this, o), 1);
  }, l.currentLabel = function(o) {
    return arguments.length ? this.seek(o, !0) : this.previousLabel(this._time + $e);
  }, l.shiftChildren = function(o, f, d) {
    d === void 0 && (d = 0);
    var h = this._first, g = this.labels, y;
    for (o = pt(o); h; )
      h._start >= d && (h._start += o, h._end += o), h = h._next;
    if (f)
      for (y in g)
        g[y] >= d && (g[y] += o);
    return ml(this);
  }, l.invalidate = function(o) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(o), f = f._next;
    return c.prototype.invalidate.call(this, o);
  }, l.clear = function(o) {
    o === void 0 && (o = !0);
    for (var f = this._first, d; f; )
      d = f._next, this.remove(f), f = d;
    return this._dp && (this._time = this._tTime = this._pTime = 0), o && (this.labels = {}), ml(this);
  }, l.totalDuration = function(o) {
    var f = 0, d = this, h = d._last, g = ea, y, p, v;
    if (arguments.length)
      return d.timeScale((d._repeat < 0 ? d.duration() : d.totalDuration()) / (d.reversed() ? -o : o));
    if (d._dirty) {
      for (v = d.parent; h; )
        y = h._prev, h._dirty && h.totalDuration(), p = h._start, p > g && d._sort && h._ts && !d._lock ? (d._lock = 1, za(d, h, p - h._delay, 1)._lock = 0) : g = p, p < 0 && h._ts && (f -= p, (!v && !d._dp || v && v.smoothChildTiming) && (d._start += pt(p / d._ts), d._time -= p, d._tTime -= p), d.shiftChildren(-p, !1, -1 / 0), g = 0), h._end > f && h._ts && (f = h._end), h = y;
      _r(d, d === gt && d._time > f ? d._time : f, 1, 1), d._dirty = 0;
    }
    return d._tDur;
  }, i.updateRoot = function(o) {
    if (gt._ts && (U5(gt, bs(o, gt)), k5 = Dn.frame), Dn.frame >= Kd) {
      Kd += Un.autoSleep || 120;
      var f = gt._first;
      if ((!f || !f._ts) && Un.autoSleep && Dn._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || Dn.sleep();
      }
    }
  }, i;
})(Nu);
Qn(gn.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var L9 = function(i, l, r, o, f, d, h) {
  var g = new _n(this._pt, i, l, 0, 1, c6, null, f), y = 0, p = 0, v, b, T, z, S, A, k, F;
  for (g.b = r, g.e = o, r += "", o += "", (k = ~o.indexOf("random(")) && (o = Lu(o)), d && (F = [r, o], d(F, i, l), r = F[0], o = F[1]), b = r.match(y1) || []; v = y1.exec(o); )
    z = v[0], S = o.substring(y, v.index), T ? T = (T + 1) % 5 : S.substr(-5) === "rgba(" && (T = 1), z !== b[p++] && (A = parseFloat(b[p - 1]) || 0, g._pt = {
      _next: g._pt,
      p: S || p === 1 ? S : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: A,
      c: z.charAt(1) === "=" ? hr(A, z) - A : parseFloat(z) - A,
      m: T && T < 4 ? Math.round : 0
    }, y = y1.lastIndex);
  return g.c = y < o.length ? o.substring(y, o.length) : "", g.fp = h, (j5.test(o) || k) && (g.e = 0), this._pt = g, g;
}, l2 = function(i, l, r, o, f, d, h, g, y, p) {
  xt(o) && (o = o(f || 0, i, d));
  var v = i[l], b = r !== "get" ? r : xt(v) ? y ? i[l.indexOf("set") || !xt(i["get" + l.substr(3)]) ? l : "get" + l.substr(3)](y) : i[l]() : v, T = xt(v) ? y ? U9 : s6 : u2, z;
  if (Ft(o) && (~o.indexOf("random(") && (o = Lu(o)), o.charAt(1) === "=" && (z = hr(b, o) + (en(b) || 0), (z || z === 0) && (o = z))), !p || b !== o || H1)
    return !isNaN(b * o) && o !== "" ? (z = new _n(this._pt, i, l, +b || 0, o - (b || 0), typeof v == "boolean" ? Q9 : o6, 0, T), y && (z.fp = y), h && z.modifier(h, this, i), this._pt = z) : (!v && !(l in i) && e2(l, o), L9.call(this, i, l, b, o, T, g || Un.stringFilter, y));
}, D9 = function(i, l, r, o, f) {
  if (xt(i) && (i = Eu(i, f, l, r, o)), !Ea(i) || i.style && i.nodeType || tn(i) || M5(i))
    return Ft(i) ? Eu(i, f, l, r, o) : i;
  var d = {}, h;
  for (h in i)
    d[h] = Eu(i[h], f, l, r, o);
  return d;
}, r6 = function(i, l, r, o, f, d) {
  var h, g, y, p;
  if (Ln[i] && (h = new Ln[i]()).init(f, h.rawVars ? l[i] : D9(l[i], o, f, d, r), r, o, d) !== !1 && (r._pt = g = new _n(r._pt, f, i, 0, 1, h.render, h, 0, h.priority), r !== mr))
    for (y = r._ptLookup[r._targets.indexOf(f)], p = h._props.length; p--; )
      y[h._props[p]] = g;
  return h;
}, wi, H1, r2 = function c(i, l, r) {
  var o = i.vars, f = o.ease, d = o.startAt, h = o.immediateRender, g = o.lazy, y = o.onUpdate, p = o.runBackwards, v = o.yoyoEase, b = o.keyframes, T = o.autoRevert, z = i._dur, S = i._startAt, A = i._targets, k = i.parent, F = k && k.data === "nested" ? k.vars.targets : A, D = i._overwrite === "auto" && !I1, G = i.timeline, Q = o.easeReverse || v, Z, U, H, V, W, le, fe, pe, ie, oe, K, I, $;
  if (G && (!b || !f) && (f = "none"), i._ease = hl(f, Mu.ease), i._rEase = Q && (hl(Q) || i._ease), i._from = !G && !!o.runBackwards, i._from && (i.ratio = 1), !G || b && !o.stagger) {
    if (pe = A[0] ? dl(A[0]).harness : 0, I = pe && o[pe.prop], Z = xs(o, t2), S && (S._zTime < 0 && S.progress(1), l < 0 && p && h && !T ? S.render(-1, !0) : S.revert(p && z ? ps : s9), S._lazy = 0), d) {
      if (Ri(i._startAt = Bt.set(A, Qn({
        data: "isStart",
        overwrite: !1,
        parent: k,
        immediateRender: !0,
        lazy: !S && yn(g),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return kn(i, "onUpdate");
        },
        stagger: 0
      }, d))), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (It || !h && !T) && i._startAt.revert(ps), h && z && l <= 0 && r <= 0) {
        l && (i._zTime = l);
        return;
      }
    } else if (p && z && !S) {
      if (l && (h = !1), H = Qn({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: h && !S && yn(g),
        immediateRender: h,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: k
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, Z), I && (H[pe.prop] = I), Ri(i._startAt = Bt.set(A, H)), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (It ? i._startAt.revert(ps) : i._startAt.render(-1, !0)), i._zTime = l, !h)
        c(i._startAt, $e, $e);
      else if (!l)
        return;
    }
    for (i._pt = i._ptCache = 0, g = z && yn(g) || g && !z, U = 0; U < A.length; U++) {
      if (W = A[U], fe = W._gsap || a2(A)[U]._gsap, i._ptLookup[U] = oe = {}, D1[fe.id] && Ei.length && _s(), K = F === A ? U : F.indexOf(W), pe && (ie = new pe()).init(W, I || Z, i, K, F) !== !1 && (i._pt = V = new _n(i._pt, W, ie.name, 0, 1, ie.render, ie, 0, ie.priority), ie._props.forEach(function(re) {
        oe[re] = V;
      }), ie.priority && (le = 1)), !pe || I)
        for (H in Z)
          Ln[H] && (ie = r6(H, Z, i, K, W, F)) ? ie.priority && (le = 1) : oe[H] = V = l2.call(i, W, H, "get", Z[H], K, F, 0, o.stringFilter);
      i._op && i._op[U] && i.kill(W, i._op[U]), D && i._pt && (wi = i, gt.killTweensOf(W, oe, i.globalTime(l)), $ = !i.parent, wi = 0), i._pt && g && (D1[fe.id] = 1);
    }
    le && f6(i), i._onInit && i._onInit(i);
  }
  i._onUpdate = y, i._initted = (!i._op || i._pt) && !$, b && l <= 0 && G.render(ea, !0, !0);
}, N9 = function(i, l, r, o, f, d, h, g) {
  var y = (i._pt && i._ptCache || (i._ptCache = {}))[l], p, v, b, T;
  if (!y)
    for (y = i._ptCache[l] = [], b = i._ptLookup, T = i._targets.length; T--; ) {
      if (p = b[T][l], p && p.d && p.d._pt)
        for (p = p.d._pt; p && p.p !== l && p.fp !== l; )
          p = p._next;
      if (!p)
        return H1 = 1, i.vars[l] = "+=0", r2(i, h), H1 = 0, g ? Ou(l + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(p);
    }
  for (T = y.length; T--; )
    v = y[T], p = v._pt || v, p.s = (o || o === 0) && !f ? o : p.s + (o || 0) + d * p.c, p.c = r - p.s, v.e && (v.e = Tt(r) + en(v.e)), v.b && (v.b = p.s + en(v.b));
}, k9 = function(i, l) {
  var r = i[0] ? dl(i[0]).harness : 0, o = r && r.aliases, f, d, h, g;
  if (!o)
    return l;
  f = yr({}, l);
  for (d in o)
    if (d in f)
      for (g = o[d].split(","), h = g.length; h--; )
        f[g[h]] = f[d];
  return f;
}, F9 = function(i, l, r, o) {
  var f = l.ease || o || "power1.inOut", d, h;
  if (tn(l))
    h = r[i] || (r[i] = []), l.forEach(function(g, y) {
      return h.push({
        t: y / (l.length - 1) * 100,
        v: g,
        e: f
      });
    });
  else
    for (d in l)
      h = r[d] || (r[d] = []), d === "ease" || h.push({
        t: parseFloat(i),
        v: l[d],
        e: f
      });
}, Eu = function(i, l, r, o, f) {
  return xt(i) ? i.call(l, r, o, f) : Ft(i) && ~i.indexOf("random(") ? Lu(i) : i;
}, Cs = n2 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", u6 = {};
vn(Cs + ",id,stagger,delay,duration,paused,scrollTrigger", function(c) {
  return u6[c] = 1;
});
Cs = Cs.split(",");
var Bt = /* @__PURE__ */ (function(c) {
  B5(i, c);
  function i(r, o, f, d) {
    var h;
    typeof o == "number" && (f.duration = o, o = f, f = null), h = c.call(this, d ? o : zu(o)) || this;
    var g = h.vars, y = g.duration, p = g.delay, v = g.immediateRender, b = g.stagger, T = g.overwrite, z = g.keyframes, S = g.defaults, A = g.scrollTrigger, k = o.parent || gt, F = (tn(r) || M5(r) ? Ia(r[0]) : "length" in o) ? [r] : ta(r), D, G, Q, Z, U, H, V, W;
    if (h._targets = F.length ? a2(F) : Ou("GSAP target " + r + " not found. https://gsap.com", !Un.nullTargetWarn) || [], h._ptLookup = [], h._overwrite = T, z || b || os(y) || os(p)) {
      o = h.vars;
      var le = o.easeReverse || o.yoyoEase;
      if (D = h.timeline = new gn({
        data: "nested",
        defaults: S || {},
        targets: k && k.data === "nested" ? k.vars.targets : F
      }), D.kill(), D.parent = D._dp = Za(h), D._start = 0, b || os(y) || os(p)) {
        if (Z = F.length, V = b && Z5(b), Ea(b))
          for (U in b)
            ~Cs.indexOf(U) && (W || (W = {}), W[U] = b[U]);
        for (G = 0; G < Z; G++)
          Q = xs(o, u6), Q.stagger = 0, le && (Q.easeReverse = le), W && yr(Q, W), H = F[G], Q.duration = +Eu(y, Za(h), G, H, F), Q.delay = (+Eu(p, Za(h), G, H, F) || 0) - h._delay, !b && Z === 1 && Q.delay && (h._delay = p = Q.delay, h._start += p, Q.delay = 0), D.to(H, Q, V ? V(G, H, F) : 0), D._ease = Ue.none;
        D.duration() ? y = p = 0 : h.timeline = 0;
      } else if (z) {
        zu(Qn(D.vars.defaults, {
          ease: "none"
        })), D._ease = hl(z.ease || o.ease || "none");
        var fe = 0, pe, ie, oe;
        if (tn(z))
          z.forEach(function(K) {
            return D.to(F, K, ">");
          }), D.duration();
        else {
          Q = {};
          for (U in z)
            U === "ease" || U === "easeEach" || F9(U, z[U], Q, z.easeEach);
          for (U in Q)
            for (pe = Q[U].sort(function(K, I) {
              return K.t - I.t;
            }), fe = 0, G = 0; G < pe.length; G++)
              ie = pe[G], oe = {
                ease: ie.e,
                duration: (ie.t - (G ? pe[G - 1].t : 0)) / 100 * y
              }, oe[U] = ie.v, D.to(F, oe, fe), fe += oe.duration;
          D.duration() < y && D.to({}, {
            duration: y - D.duration()
          });
        }
      }
      y || h.duration(y = D.duration());
    } else
      h.timeline = 0;
    return T === !0 && !I1 && (wi = Za(h), gt.killTweensOf(F), wi = 0), za(k, Za(h), f), o.reversed && h.reverse(), o.paused && h.paused(!0), (v || !y && !z && h._start === pt(k._time) && yn(v) && h9(Za(h)) && k.data !== "nested") && (h._tTime = -$e, h.render(Math.max(0, -p) || 0)), A && V5(Za(h), A), h;
  }
  var l = i.prototype;
  return l.render = function(o, f, d) {
    var h = this._time, g = this._tDur, y = this._dur, p = o < 0, v = o > g - $e && !p ? g : o < $e ? 0 : o, b, T, z, S, A, k, F, D;
    if (!y)
      g9(this, o, f, d);
    else if (v !== this._tTime || !o || d || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== p || this._lazy) {
      if (b = v, D = this.timeline, this._repeat) {
        if (S = y + this._rDelay, this._repeat < -1 && p)
          return this.totalTime(S * 100 + o, f, d);
        if (b = pt(v % S), v === g ? (z = this._repeat, b = y) : (A = pt(v / S), z = ~~A, z && z === A ? (b = y, z--) : b > y && (b = y)), k = this._yoyo && z & 1, k && (b = y - b), A = vr(this._tTime, S), b === h && !d && this._initted && z === A)
          return this._tTime = v, this;
        z !== A && this.vars.repeatRefresh && !k && !this._lock && b !== S && this._initted && (this._lock = d = 1, this.render(pt(S * z), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (G5(this, p ? o : b, d, f, v))
          return this._tTime = 0, this;
        if (h !== this._time && !(d && this.vars.repeatRefresh && z !== A))
          return this;
        if (y !== this._dur)
          return this.render(o, f, d);
      }
      if (this._rEase) {
        var G = b < h;
        if (G !== this._inv) {
          var Q = G ? h : y - h;
          this._inv = G, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = h, this._invRecip = Q ? (G ? -1 : 1) / Q : 0, this._invScale = G ? -this.ratio : 1 - this.ratio, this._invEase = G ? this._rEase : this._ease;
        }
        this.ratio = F = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = F = this._ease(b / y);
      if (this._from && (this.ratio = F = 1 - F), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !h && v && !f && !A && (kn(this, "onStart"), this._tTime !== v))
        return this;
      for (T = this._pt; T; )
        T.r(F, T.d), T = T._next;
      D && D.render(o < 0 ? o : D._dur * D._ease(b / this._dur), f, d) || this._startAt && (this._zTime = o), this._onUpdate && !f && (p && N1(this, o, f, d), kn(this, "onUpdate")), this._repeat && z !== A && this.vars.onRepeat && !f && this.parent && kn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (p && !this._onUpdate && N1(this, o, !0, !0), (o || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Ri(this, 1), !f && !(p && !h) && (v || h || k) && (kn(this, v === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, l.targets = function() {
    return this._targets;
  }, l.invalidate = function(o) {
    return (!o || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(o), c.prototype.invalidate.call(this, o);
  }, l.resetTo = function(o, f, d, h, g) {
    Du || Dn.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), p;
    return this._initted || r2(this, y), p = this._ease(y / this._dur), N9(this, o, f, d, h, p, y, g) ? this.resetTo(o, f, d, h, 1) : (js(this, 0), this.parent || Y5(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, l.kill = function(o, f) {
    if (f === void 0 && (f = "all"), !o && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? bu(this) : this.scrollTrigger && this.scrollTrigger.kill(!!It), this;
    if (this.timeline) {
      var d = this.timeline.totalDuration();
      return this.timeline.killTweensOf(o, f, wi && wi.vars.overwrite !== !0)._first || bu(this), this.parent && d !== this.timeline.totalDuration() && _r(this, this._dur * this.timeline._tDur / d, 0, 1), this;
    }
    var h = this._targets, g = o ? ta(o) : h, y = this._ptLookup, p = this._pt, v, b, T, z, S, A, k;
    if ((!f || f === "all") && d9(h, g))
      return f === "all" && (this._pt = 0), bu(this);
    for (v = this._op = this._op || [], f !== "all" && (Ft(f) && (S = {}, vn(f, function(F) {
      return S[F] = 1;
    }), f = S), f = k9(h, f)), k = h.length; k--; )
      if (~g.indexOf(h[k])) {
        b = y[k], f === "all" ? (v[k] = f, z = b, T = {}) : (T = v[k] = v[k] || {}, z = f);
        for (S in z)
          A = b && b[S], A && ((!("kill" in A.d) || A.d.kill(S) === !0) && Ms(this, A, "_pt"), delete b[S]), T !== "all" && (T[S] = 1);
      }
    return this._initted && !this._pt && p && bu(this), this;
  }, i.to = function(o, f) {
    return new i(o, f, arguments[2]);
  }, i.from = function(o, f) {
    return Au(1, arguments);
  }, i.delayedCall = function(o, f, d, h) {
    return new i(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: o,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: d,
      onReverseCompleteParams: d,
      callbackScope: h
    });
  }, i.fromTo = function(o, f, d) {
    return Au(2, arguments);
  }, i.set = function(o, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new i(o, f);
  }, i.killTweensOf = function(o, f, d) {
    return gt.killTweensOf(o, f, d);
  }, i;
})(Nu);
Qn(Bt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
vn("staggerTo,staggerFrom,staggerFromTo", function(c) {
  Bt[c] = function() {
    var i = new gn(), l = k1.call(arguments, 0);
    return l.splice(c === "staggerFromTo" ? 5 : 4, 0, 0), i[c].apply(i, l);
  };
});
var u2 = function(i, l, r) {
  return i[l] = r;
}, s6 = function(i, l, r) {
  return i[l](r);
}, U9 = function(i, l, r, o) {
  return i[l](o.fp, r);
}, H9 = function(i, l, r) {
  return i.setAttribute(l, r);
}, s2 = function(i, l) {
  return xt(i[l]) ? s6 : W1(i[l]) && i.setAttribute ? H9 : u2;
}, o6 = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e6) / 1e6, l);
}, Q9 = function(i, l) {
  return l.set(l.t, l.p, !!(l.s + l.c * i), l);
}, c6 = function(i, l) {
  var r = l._pt, o = "";
  if (!i && l.b)
    o = l.b;
  else if (i === 1 && l.e)
    o = l.e;
  else {
    for (; r; )
      o = r.p + (r.m ? r.m(r.s + r.c * i) : Math.round((r.s + r.c * i) * 1e4) / 1e4) + o, r = r._next;
    o += l.c;
  }
  l.set(l.t, l.p, o, l);
}, o2 = function(i, l) {
  for (var r = l._pt; r; )
    r.r(i, r.d), r = r._next;
}, Y9 = function(i, l, r, o) {
  for (var f = this._pt, d; f; )
    d = f._next, f.p === o && f.modifier(i, l, r), f = d;
}, q9 = function(i) {
  for (var l = this._pt, r, o; l; )
    o = l._next, l.p === i && !l.op || l.op === i ? Ms(this, l, "_pt") : l.dep || (r = 1), l = o;
  return !r;
}, V9 = function(i, l, r, o) {
  o.mSet(i, l, o.m.call(o.tween, r, o.mt), o);
}, f6 = function(i) {
  for (var l = i._pt, r, o, f, d; l; ) {
    for (r = l._next, o = f; o && o.pr > l.pr; )
      o = o._next;
    (l._prev = o ? o._prev : d) ? l._prev._next = l : f = l, (l._next = o) ? o._prev = l : d = l, l = r;
  }
  i._pt = f;
}, _n = /* @__PURE__ */ (function() {
  function c(l, r, o, f, d, h, g, y, p) {
    this.t = r, this.s = f, this.c = d, this.p = o, this.r = h || o6, this.d = g || this, this.set = y || u2, this.pr = p || 0, this._next = l, l && (l._prev = this);
  }
  var i = c.prototype;
  return i.modifier = function(r, o, f) {
    this.mSet = this.mSet || this.set, this.set = V9, this.m = r, this.mt = f, this.tween = o;
  }, c;
})();
vn(n2 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(c) {
  return t2[c] = 1;
});
Hn.TweenMax = Hn.TweenLite = Bt;
Hn.TimelineLite = Hn.TimelineMax = gn;
gt = new gn({
  sortChildren: !1,
  defaults: Mu,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Un.stringFilter = a6;
var pl = [], ys = {}, G9 = [], $d = 0, K9 = 0, S1 = function(i) {
  return (ys[i] || G9).map(function(l) {
    return l();
  });
}, ku = function() {
  var i = Date.now(), l = [];
  i - $d > 2 && (S1("matchMediaInit"), pl.forEach(function(r) {
    var o = r.queries, f = r.conditions, d, h, g, y;
    for (h in o)
      d = wa.matchMedia(o[h]).matches, d && (g = 1), d !== f[h] && (f[h] = d, y = 1);
    y && (r.revert(), g && l.push(r));
  }), S1("matchMediaRevert"), l.forEach(function(r) {
    return r.onMatch(r, function(o) {
      return r.add(null, o);
    });
  }), $d = i, S1("matchMedia"));
}, d6 = /* @__PURE__ */ (function() {
  function c(l, r) {
    this.selector = r && F1(r), this.data = [], this._r = [], this.isReverted = !1, this.id = K9++, l && this.add(l);
  }
  var i = c.prototype;
  return i.add = function(r, o, f) {
    xt(r) && (f = o, o = r, r = xt);
    var d = this, h = function() {
      var y = ft, p = d.selector, v;
      return y && y !== d && y.data.push(d), f && (d.selector = F1(f)), ft = d, v = o.apply(d, arguments), xt(v) && d._r.push(v), ft = y, d.selector = p, d.isReverted = !1, v;
    };
    return d.last = h, r === xt ? h(d, function(g) {
      return d.add(null, g);
    }) : r ? d[r] = h : h;
  }, i.ignore = function(r) {
    var o = ft;
    ft = null, r(this), ft = o;
  }, i.getTweens = function() {
    var r = [];
    return this.data.forEach(function(o) {
      return o instanceof c ? r.push.apply(r, o.getTweens()) : o instanceof Bt && !(o.parent && o.parent.data === "nested") && r.push(o);
    }), r;
  }, i.clear = function() {
    this._r.length = this.data.length = 0;
  }, i.kill = function(r, o) {
    var f = this;
    if (r ? (function() {
      for (var h = f.getTweens(), g = f.data.length, y; g--; )
        y = f.data[g], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(p) {
          return h.splice(h.indexOf(p), 1);
        }));
      for (h.map(function(p) {
        return {
          g: p._dur || p._delay || p._sat && !p._sat.vars.immediateRender ? p.globalTime(0) : -1 / 0,
          t: p
        };
      }).sort(function(p, v) {
        return v.g - p.g || -1 / 0;
      }).forEach(function(p) {
        return p.t.revert(r);
      }), g = f.data.length; g--; )
        y = f.data[g], y instanceof gn ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof Bt) && y.revert && y.revert(r);
      f._r.forEach(function(p) {
        return p(r, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(h) {
      return h.kill && h.kill();
    }), this.clear(), o) {
      for (var d = pl.length; d--; )
        pl[d].id === this.id && pl.splice(d, 1);
      this._mqs && this._mqs.forEach(function(h) {
        return h.removeListener ? h.removeListener(ku) : h.removeEventListener("change", ku);
      }), this._mqs = null;
    }
  }, i.revert = function(r) {
    this.kill(r || {});
  }, c;
})(), X9 = /* @__PURE__ */ (function() {
  function c(l) {
    this.contexts = [], this.scope = l, ft && ft.data.push(this);
  }
  var i = c.prototype;
  return i.add = function(r, o, f) {
    Ea(r) || (r = {
      matches: r
    });
    var d = new d6(0, f || this.scope), h = d.conditions = {}, g, y, p;
    ft && !d.selector && (d.selector = ft.selector), this.contexts.push(d), o = d.add("onMatch", o), d.queries = r;
    for (y in r)
      y === "all" ? p = 1 : (g = wa.matchMedia(r[y]), g && (pl.indexOf(d) < 0 && pl.push(d), (h[y] = g.matches) && (p = 1), g.addListener ? g.addListener(ku) : g.addEventListener("change", ku), (d._mqs || (d._mqs = [])).push(g)));
    return p && o(d, function(v) {
      return d.add(null, v);
    }), this;
  }, i.revert = function(r) {
    this.kill(r || {});
  }, i.kill = function(r) {
    this.contexts.forEach(function(o) {
      return o.kill(r, !0);
    });
  }, c;
})(), Ts = {
  registerPlugin: function() {
    for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
      l[r] = arguments[r];
    l.forEach(function(o) {
      return e6(o);
    });
  },
  timeline: function(i) {
    return new gn(i);
  },
  getTweensOf: function(i, l) {
    return gt.getTweensOf(i, l);
  },
  getProperty: function(i, l, r, o) {
    Ft(i) && (i = ta(i)[0]);
    var f = dl(i || {}).get, d = r ? Q5 : H5;
    return r === "native" && (r = ""), i && (l ? d((Ln[l] && Ln[l].get || f)(i, l, r, o)) : function(h, g, y) {
      return d((Ln[h] && Ln[h].get || f)(i, h, g, y));
    });
  },
  quickSetter: function(i, l, r) {
    if (i = ta(i), i.length > 1) {
      var o = i.map(function(p) {
        return bn.quickSetter(p, l, r);
      }), f = o.length;
      return function(p) {
        for (var v = f; v--; )
          o[v](p);
      };
    }
    i = i[0] || {};
    var d = Ln[l], h = dl(i), g = h.harness && (h.harness.aliases || {})[l] || l, y = d ? function(p) {
      var v = new d();
      mr._pt = 0, v.init(i, r ? p + r : p, mr, 0, [i]), v.render(1, v), mr._pt && o2(1, mr);
    } : h.set(i, g);
    return d ? y : function(p) {
      return y(i, g, r ? p + r : p, h, 1);
    };
  },
  quickTo: function(i, l, r) {
    var o, f = bn.to(i, Qn((o = {}, o[l] = "+=0.1", o.paused = !0, o.stagger = 0, o), r || {})), d = function(g, y, p) {
      return f.resetTo(l, g, y, p);
    };
    return d.tween = f, d;
  },
  isTweening: function(i) {
    return gt.getTweensOf(i, !0).length > 0;
  },
  defaults: function(i) {
    return i && i.ease && (i.ease = hl(i.ease, Mu.ease)), Xd(Mu, i || {});
  },
  config: function(i) {
    return Xd(Un, i || {});
  },
  registerEffect: function(i) {
    var l = i.name, r = i.effect, o = i.plugins, f = i.defaults, d = i.extendTimeline;
    (o || "").split(",").forEach(function(h) {
      return h && !Ln[h] && !Hn[h] && Ou(l + " effect requires " + h + " plugin.");
    }), v1[l] = function(h, g, y) {
      return r(ta(h), Qn(g || {}, f), y);
    }, d && (gn.prototype[l] = function(h, g, y) {
      return this.add(v1[l](h, Ea(g) ? g : (y = g) && {}, this), y);
    });
  },
  registerEase: function(i, l) {
    Ue[i] = hl(l);
  },
  parseEase: function(i, l) {
    return arguments.length ? hl(i, l) : Ue;
  },
  getById: function(i) {
    return gt.getById(i);
  },
  exportRoot: function(i, l) {
    i === void 0 && (i = {});
    var r = new gn(i), o, f;
    for (r.smoothChildTiming = yn(i.smoothChildTiming), gt.remove(r), r._dp = 0, r._time = r._tTime = gt._time, o = gt._first; o; )
      f = o._next, (l || !(!o._dur && o instanceof Bt && o.vars.onComplete === o._targets[0])) && za(r, o, o._start - o._delay), o = f;
    return za(gt, r, 0), r;
  },
  context: function(i, l) {
    return i ? new d6(i, l) : ft;
  },
  matchMedia: function(i) {
    return new X9(i);
  },
  matchMediaRefresh: function() {
    return pl.forEach(function(i) {
      var l = i.conditions, r, o;
      for (o in l)
        l[o] && (l[o] = !1, r = 1);
      r && i.revert();
    }) || ku();
  },
  addEventListener: function(i, l) {
    var r = ys[i] || (ys[i] = []);
    ~r.indexOf(l) || r.push(l);
  },
  removeEventListener: function(i, l) {
    var r = ys[i], o = r && r.indexOf(l);
    o >= 0 && r.splice(o, 1);
  },
  utils: {
    wrap: T9,
    wrapYoyo: w9,
    distribute: Z5,
    random: I5,
    snap: J5,
    normalize: C9,
    getUnit: en,
    clamp: _9,
    splitColor: t6,
    toArray: ta,
    selector: F1,
    mapRange: $5,
    pipe: b9,
    unitize: S9,
    interpolate: z9,
    shuffle: X5
  },
  install: D5,
  effects: v1,
  ticker: Dn,
  updateRoot: gn.updateRoot,
  plugins: Ln,
  globalTimeline: gt,
  core: {
    PropTween: _n,
    globals: N5,
    Tween: Bt,
    Timeline: gn,
    Animation: Nu,
    getCache: dl,
    _removeLinkedListItem: Ms,
    reverting: function() {
      return It;
    },
    context: function(i) {
      return i && ft && (ft.data.push(i), i._ctx = ft), ft;
    },
    suppressOverwrites: function(i) {
      return I1 = i;
    }
  }
};
vn("to,from,fromTo,delayedCall,set,killTweensOf", function(c) {
  return Ts[c] = Bt[c];
});
Dn.add(gn.updateRoot);
mr = Ts.to({}, {
  duration: 0
});
var Z9 = function(i, l) {
  for (var r = i._pt; r && r.p !== l && r.op !== l && r.fp !== l; )
    r = r._next;
  return r;
}, J9 = function(i, l) {
  var r = i._targets, o, f, d;
  for (o in l)
    for (f = r.length; f--; )
      d = i._ptLookup[f][o], d && (d = d.d) && (d._pt && (d = Z9(d, o)), d && d.modifier && d.modifier(l[o], i, r[f], o));
}, C1 = function(i, l) {
  return {
    name: i,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(o, f, d) {
      d._onInit = function(h) {
        var g, y;
        if (Ft(f) && (g = {}, vn(f, function(p) {
          return g[p] = 1;
        }), f = g), l) {
          g = {};
          for (y in f)
            g[y] = l(f[y]);
          f = g;
        }
        J9(h, f);
      };
    }
  };
}, bn = Ts.registerPlugin({
  name: "attr",
  init: function(i, l, r, o, f) {
    var d, h, g;
    this.tween = r;
    for (d in l)
      g = i.getAttribute(d) || "", h = this.add(i, "setAttribute", (g || 0) + "", l[d], o, f, 0, 0, d), h.op = d, h.b = g, this._props.push(d);
  },
  render: function(i, l) {
    for (var r = l._pt; r; )
      It ? r.set(r.t, r.p, r.b, r) : r.r(i, r.d), r = r._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(i, l) {
    for (var r = l.length; r--; )
      this.add(i, r, i[r] || 0, l[r], 0, 0, 0, 0, 0, 1);
  }
}, C1("roundProps", U1), C1("modifiers"), C1("snap", J5)) || Ts;
Bt.version = gn.version = bn.version = "3.15.1";
L5 = 1;
$1() && xr();
Ue.Power0;
Ue.Power1;
Ue.Power2;
Ue.Power3;
Ue.Power4;
Ue.Linear;
Ue.Quad;
Ue.Cubic;
Ue.Quart;
Ue.Quint;
Ue.Strong;
Ue.Elastic;
Ue.Back;
Ue.SteppedEase;
Ue.Bounce;
Ue.Sine;
Ue.Expo;
Ue.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Pd, zi, pr, c2, cl, e5, f2, I9 = function() {
  return typeof window < "u";
}, Wa = {}, ol = 180 / Math.PI, gr = Math.PI / 180, cr = Math.atan2, t5 = 1e8, d2 = /([A-Z])/g, W9 = /(left|right|width|margin|padding|x)/i, $9 = /[\s,\(]\S/, Aa = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Q1 = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, P9 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, e7 = function(i, l) {
  return l.set(l.t, l.p, i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, t7 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, n7 = function(i, l) {
  var r = l.s + l.c * i;
  l.set(l.t, l.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + l.u, l);
}, m6 = function(i, l) {
  return l.set(l.t, l.p, i ? l.e : l.b, l);
}, h6 = function(i, l) {
  return l.set(l.t, l.p, i !== 1 ? l.b : l.e, l);
}, a7 = function(i, l, r) {
  return i.style[l] = r;
}, i7 = function(i, l, r) {
  return i.style.setProperty(l, r);
}, l7 = function(i, l, r) {
  return i._gsap[l] = r;
}, r7 = function(i, l, r) {
  return i._gsap.scaleX = i._gsap.scaleY = r;
}, u7 = function(i, l, r, o, f) {
  var d = i._gsap;
  d.scaleX = d.scaleY = r, d.renderTransform(f, d);
}, s7 = function(i, l, r, o, f) {
  var d = i._gsap;
  d[l] = r, d.renderTransform(f, d);
}, yt = "transform", xn = yt + "Origin", o7 = function c(i, l) {
  var r = this, o = this.target, f = o.style, d = o._gsap;
  if (i in Wa && f) {
    if (this.tfm = this.tfm || {}, i !== "transform")
      i = Aa[i] || i, ~i.indexOf(",") ? i.split(",").forEach(function(h) {
        return r.tfm[h] = Ja(o, h);
      }) : this.tfm[i] = d.x ? d[i] : Ja(o, i), i === xn && (this.tfm.zOrigin = d.zOrigin);
    else
      return Aa.transform.split(",").forEach(function(h) {
        return c.call(r, h, l);
      });
    if (this.props.indexOf(yt) >= 0)
      return;
    d.svg && (this.svgo = o.getAttribute("data-svg-origin"), this.props.push(xn, l, "")), i = yt;
  }
  (f || l) && this.props.push(i, l, f[i]);
}, p6 = function(i) {
  i.translate && (i.removeProperty("translate"), i.removeProperty("scale"), i.removeProperty("rotate"));
}, c7 = function() {
  var i = this.props, l = this.target, r = l.style, o = l._gsap, f, d;
  for (f = 0; f < i.length; f += 3)
    i[f + 1] ? i[f + 1] === 2 ? l[i[f]](i[f + 2]) : l[i[f]] = i[f + 2] : i[f + 2] ? r[i[f]] = i[f + 2] : r.removeProperty(i[f].substr(0, 2) === "--" ? i[f] : i[f].replace(d2, "-$1").toLowerCase());
  if (this.tfm) {
    for (d in this.tfm)
      o[d] = this.tfm[d];
    o.svg && (o.renderTransform(), l.setAttribute("data-svg-origin", this.svgo || "")), f = f2(), (!f || !f.isStart) && !r[yt] && (p6(r), o.zOrigin && r[xn] && (r[xn] += " " + o.zOrigin + "px", o.zOrigin = 0, o.renderTransform()), o.uncache = 1);
  }
}, g6 = function(i, l) {
  var r = {
    target: i,
    props: [],
    revert: c7,
    save: o7
  };
  return i._gsap || bn.core.getCache(i), l && i.style && i.nodeType && l.split(",").forEach(function(o) {
    return r.save(o);
  }), r;
}, y6, Y1 = function(i, l) {
  var r = zi.createElementNS ? zi.createElementNS((l || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), i) : zi.createElement(i);
  return r && r.style ? r : zi.createElement(i);
}, Fn = function c(i, l, r) {
  var o = getComputedStyle(i);
  return o[l] || o.getPropertyValue(l.replace(d2, "-$1").toLowerCase()) || o.getPropertyValue(l) || !r && c(i, br(l) || l, 1) || "";
}, n5 = "O,Moz,ms,Ms,Webkit".split(","), br = function(i, l, r) {
  var o = l || cl, f = o.style, d = 5;
  if (i in f && !r)
    return i;
  for (i = i.charAt(0).toUpperCase() + i.substr(1); d-- && !(n5[d] + i in f); )
    ;
  return d < 0 ? null : (d === 3 ? "ms" : d >= 0 ? n5[d] : "") + i;
}, q1 = function() {
  I9() && window.document && (Pd = window, zi = Pd.document, pr = zi.documentElement, cl = Y1("div") || {
    style: {}
  }, Y1("div"), yt = br(yt), xn = yt + "Origin", cl.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", y6 = !!br("perspective"), f2 = bn.core.reverting, c2 = 1);
}, a5 = function(i) {
  var l = i.ownerSVGElement, r = Y1("svg", l && l.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), o = i.cloneNode(!0), f;
  o.style.display = "block", r.appendChild(o), pr.appendChild(r);
  try {
    f = o.getBBox();
  } catch {
  }
  return r.removeChild(o), pr.removeChild(r), f;
}, i5 = function(i, l) {
  for (var r = l.length; r--; )
    if (i.hasAttribute(l[r]))
      return i.getAttribute(l[r]);
}, v6 = function(i) {
  var l, r;
  try {
    l = i.getBBox();
  } catch {
    l = a5(i), r = 1;
  }
  return l && (l.width || l.height) || r || (l = a5(i)), l && !l.width && !l.x && !l.y ? {
    x: +i5(i, ["x", "cx", "x1"]) || 0,
    y: +i5(i, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : l;
}, _6 = function(i) {
  return !!(i.getCTM && (!i.parentNode || i.ownerSVGElement) && v6(i));
}, Mi = function(i, l) {
  if (l) {
    var r = i.style, o;
    l in Wa && l !== xn && (l = yt), r.removeProperty ? (o = l.substr(0, 2), (o === "ms" || l.substr(0, 6) === "webkit") && (l = "-" + l), r.removeProperty(o === "--" ? l : l.replace(d2, "-$1").toLowerCase())) : r.removeAttribute(l);
  }
}, Ai = function(i, l, r, o, f, d) {
  var h = new _n(i._pt, l, r, 0, 1, d ? h6 : m6);
  return i._pt = h, h.b = o, h.e = f, i._props.push(r), h;
}, l5 = {
  deg: 1,
  rad: 1,
  turn: 1
}, f7 = {
  grid: 1,
  flex: 1
}, Oi = function c(i, l, r, o) {
  var f = parseFloat(r) || 0, d = (r + "").trim().substr((f + "").length) || "px", h = cl.style, g = W9.test(l), y = i.tagName.toLowerCase() === "svg", p = (y ? "client" : "offset") + (g ? "Width" : "Height"), v = 100, b = o === "px", T = o === "%", z, S, A, k;
  if (o === d || !f || l5[o] || l5[d])
    return f;
  if (d !== "px" && !b && (f = c(i, l, r, "px")), k = i.getCTM && _6(i), (T || d === "%") && (Wa[l] || ~l.indexOf("adius")))
    return z = k ? i.getBBox()[g ? "width" : "height"] : i[p], Tt(T ? f / z * v : f / 100 * z);
  if (h[g ? "width" : "height"] = v + (b ? d : o), S = o !== "rem" && ~l.indexOf("adius") || o === "em" && i.appendChild && !y ? i : i.parentNode, k && (S = (i.ownerSVGElement || {}).parentNode), (!S || S === zi || !S.appendChild) && (S = zi.body), A = S._gsap, A && T && A.width && g && A.time === Dn.time && !A.uncache)
    return Tt(f / A.width * v);
  if (T && (l === "height" || l === "width")) {
    var F = i.style[l];
    i.style[l] = v + o, z = i[p], F ? i.style[l] = F : Mi(i, l);
  } else
    (T || d === "%") && !f7[Fn(S, "display")] && (h.position = Fn(i, "position")), S === i && (h.position = "static"), S.appendChild(cl), z = cl[p], S.removeChild(cl), h.position = "absolute";
  return g && T && (A = dl(S), A.time = Dn.time, A.width = S[p]), Tt(b ? z * f / v : z && f ? v / z * f : 0);
}, Ja = function(i, l, r, o) {
  var f;
  return c2 || q1(), l in Aa && l !== "transform" && (l = Aa[l], ~l.indexOf(",") && (l = l.split(",")[0])), Wa[l] && l !== "transform" ? (f = Uu(i, o), f = l !== "transformOrigin" ? f[l] : f.svg ? f.origin : zs(Fn(i, xn)) + " " + f.zOrigin + "px") : (f = i.style[l], (!f || f === "auto" || o || ~(f + "").indexOf("calc(")) && (f = ws[l] && ws[l](i, l, r) || Fn(i, l) || F5(i, l) || (l === "opacity" ? 1 : 0))), r && !~(f + "").trim().indexOf(" ") ? Oi(i, l, f, r) + r : f;
}, d7 = function(i, l, r, o) {
  if (!r || r === "none") {
    var f = br(l, i, 1), d = f && Fn(i, f, 1);
    d && d !== r ? (l = f, r = d) : l === "borderColor" && (r = Fn(i, "borderTopColor"));
  }
  var h = new _n(this._pt, i.style, l, 0, 1, c6), g = 0, y = 0, p, v, b, T, z, S, A, k, F, D, G, Q;
  if (h.b = r, h.e = o, r += "", o += "", o.substring(0, 6) === "var(--" && (o = Fn(i, o.substring(4, o.indexOf(")")))), o === "auto" && (S = i.style[l], i.style[l] = o, o = Fn(i, l) || o, S ? i.style[l] = S : Mi(i, l)), p = [r, o], a6(p), r = p[0], o = p[1], b = r.match(dr) || [], Q = o.match(dr) || [], Q.length) {
    for (; v = dr.exec(o); )
      A = v[0], F = o.substring(g, v.index), z ? z = (z + 1) % 5 : (F.substr(-5) === "rgba(" || F.substr(-5) === "hsla(") && (z = 1), A !== (S = b[y++] || "") && (T = parseFloat(S) || 0, G = S.substr((T + "").length), A.charAt(1) === "=" && (A = hr(T, A) + G), k = parseFloat(A), D = A.substr((k + "").length), g = dr.lastIndex - D.length, D || (D = D || Un.units[l] || G, g === o.length && (o += D, h.e += D)), G !== D && (T = Oi(i, l, S, D) || 0), h._pt = {
        _next: h._pt,
        p: F || y === 1 ? F : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: T,
        c: k - T,
        m: z && z < 4 || l === "zIndex" ? Math.round : 0
      });
    h.c = g < o.length ? o.substring(g, o.length) : "";
  } else
    h.r = l === "display" && o === "none" ? h6 : m6;
  return j5.test(o) && (h.e = 0), this._pt = h, h;
}, r5 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, m7 = function(i) {
  var l = i.split(" "), r = l[0], o = l[1] || "50%";
  return (r === "top" || r === "bottom" || o === "left" || o === "right") && (i = r, r = o, o = i), l[0] = r5[r] || r, l[1] = r5[o] || o, l.join(" ");
}, h7 = function(i, l) {
  if (l.tween && l.tween._time === l.tween._dur) {
    var r = l.t, o = r.style, f = l.u, d = r._gsap, h, g, y;
    if (f === "all" || f === !0)
      o.cssText = "", g = 1;
    else
      for (f = f.split(","), y = f.length; --y > -1; )
        h = f[y], Wa[h] && (g = 1, h = h === "transformOrigin" ? xn : yt), Mi(r, h);
    g && (Mi(r, yt), d && (d.svg && r.removeAttribute("transform"), o.scale = o.rotate = o.translate = "none", Uu(r, 1), d.uncache = 1, p6(o)));
  }
}, ws = {
  clearProps: function(i, l, r, o, f) {
    if (f.data !== "isFromStart") {
      var d = i._pt = new _n(i._pt, l, r, 0, 0, h7);
      return d.u = o, d.pr = -10, d.tween = f, i._props.push(r), 1;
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
}, Fu = [1, 0, 0, 1, 0, 0], x6 = {}, b6 = function(i) {
  return i === "matrix(1, 0, 0, 1, 0, 0)" || i === "none" || !i;
}, u5 = function(i) {
  var l = Fn(i, yt);
  return b6(l) ? Fu : l.substr(7).match(O5).map(Tt);
}, m2 = function(i, l) {
  var r = i._gsap || dl(i), o = i.style, f = u5(i), d, h, g, y;
  return r.svg && i.getAttribute("transform") ? (g = i.transform.baseVal.consolidate().matrix, f = [g.a, g.b, g.c, g.d, g.e, g.f], f.join(",") === "1,0,0,1,0,0" ? Fu : f) : (f === Fu && !i.offsetParent && i !== pr && !r.svg && (g = o.display, o.display = "block", d = i.parentNode, (!d || !i.offsetParent && !i.getBoundingClientRect().width) && (y = 1, h = i.nextElementSibling, pr.appendChild(i)), f = u5(i), g ? o.display = g : Mi(i, "display"), y && (h ? d.insertBefore(i, h) : d ? d.appendChild(i) : pr.removeChild(i))), l && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, V1 = function(i, l, r, o, f, d) {
  var h = i._gsap, g = f || m2(i, !0), y = h.xOrigin || 0, p = h.yOrigin || 0, v = h.xOffset || 0, b = h.yOffset || 0, T = g[0], z = g[1], S = g[2], A = g[3], k = g[4], F = g[5], D = l.split(" "), G = parseFloat(D[0]) || 0, Q = parseFloat(D[1]) || 0, Z, U, H, V;
  r ? g !== Fu && (U = T * A - z * S) && (H = G * (A / U) + Q * (-S / U) + (S * F - A * k) / U, V = G * (-z / U) + Q * (T / U) - (T * F - z * k) / U, G = H, Q = V) : (Z = v6(i), G = Z.x + (~D[0].indexOf("%") ? G / 100 * Z.width : G), Q = Z.y + (~(D[1] || D[0]).indexOf("%") ? Q / 100 * Z.height : Q)), o || o !== !1 && h.smooth ? (k = G - y, F = Q - p, h.xOffset = v + (k * T + F * S) - k, h.yOffset = b + (k * z + F * A) - F) : h.xOffset = h.yOffset = 0, h.xOrigin = G, h.yOrigin = Q, h.smooth = !!o, h.origin = l, h.originIsAbsolute = !!r, i.style[xn] = "0px 0px", d && (Ai(d, h, "xOrigin", y, G), Ai(d, h, "yOrigin", p, Q), Ai(d, h, "xOffset", v, h.xOffset), Ai(d, h, "yOffset", b, h.yOffset)), i.setAttribute("data-svg-origin", G + " " + Q);
}, Uu = function(i, l) {
  var r = i._gsap || new l6(i);
  if ("x" in r && !l && !r.uncache)
    return r;
  var o = i.style, f = r.scaleX < 0, d = "px", h = "deg", g = getComputedStyle(i), y = Fn(i, xn) || "0", p, v, b, T, z, S, A, k, F, D, G, Q, Z, U, H, V, W, le, fe, pe, ie, oe, K, I, $, re, Ce, rt, mt, Rt, w, X;
  return p = v = b = S = A = k = F = D = G = 0, T = z = 1, r.svg = !!(i.getCTM && _6(i)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (o[yt] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[yt] !== "none" ? g[yt] : "")), o.scale = o.rotate = o.translate = "none"), U = m2(i, r.svg), r.svg && (r.uncache ? ($ = i.getBBox(), y = r.xOrigin - $.x + "px " + (r.yOrigin - $.y) + "px", I = "") : I = !l && i.getAttribute("data-svg-origin"), V1(i, I || y, !!I || r.originIsAbsolute, r.smooth !== !1, U)), Q = r.xOrigin || 0, Z = r.yOrigin || 0, U !== Fu && (le = U[0], fe = U[1], pe = U[2], ie = U[3], p = oe = U[4], v = K = U[5], U.length === 6 ? (T = Math.sqrt(le * le + fe * fe), z = Math.sqrt(ie * ie + pe * pe), S = le || fe ? cr(fe, le) * ol : 0, F = pe || ie ? cr(pe, ie) * ol + S : 0, F && (z *= Math.abs(Math.cos(F * gr))), r.svg && (p -= Q - (Q * le + Z * pe), v -= Z - (Q * fe + Z * ie))) : (X = U[6], Rt = U[7], Ce = U[8], rt = U[9], mt = U[10], w = U[11], p = U[12], v = U[13], b = U[14], H = cr(X, mt), A = H * ol, H && (V = Math.cos(-H), W = Math.sin(-H), I = oe * V + Ce * W, $ = K * V + rt * W, re = X * V + mt * W, Ce = oe * -W + Ce * V, rt = K * -W + rt * V, mt = X * -W + mt * V, w = Rt * -W + w * V, oe = I, K = $, X = re), H = cr(-pe, mt), k = H * ol, H && (V = Math.cos(-H), W = Math.sin(-H), I = le * V - Ce * W, $ = fe * V - rt * W, re = pe * V - mt * W, w = ie * W + w * V, le = I, fe = $, pe = re), H = cr(fe, le), S = H * ol, H && (V = Math.cos(H), W = Math.sin(H), I = le * V + fe * W, $ = oe * V + K * W, fe = fe * V - le * W, K = K * V - oe * W, le = I, oe = $), A && Math.abs(A) + Math.abs(S) > 359.9 && (A = S = 0, k = 180 - k), T = Tt(Math.sqrt(le * le + fe * fe + pe * pe)), z = Tt(Math.sqrt(K * K + X * X)), H = cr(oe, K), F = Math.abs(H) > 2e-4 ? H * ol : 0, G = w ? 1 / (w < 0 ? -w : w) : 0), r.svg && (I = i.getAttribute("transform"), r.forceCSS = i.setAttribute("transform", "") || !b6(Fn(i, yt)), I && i.setAttribute("transform", I))), Math.abs(F) > 90 && Math.abs(F) < 270 && (f ? (T *= -1, F += S <= 0 ? 180 : -180, S += S <= 0 ? 180 : -180) : (z *= -1, F += F <= 0 ? 180 : -180)), l = l || r.uncache, r.x = p - ((r.xPercent = p && (!l && r.xPercent || (Math.round(i.offsetWidth / 2) === Math.round(-p) ? -50 : 0))) ? i.offsetWidth * r.xPercent / 100 : 0) + d, r.y = v - ((r.yPercent = v && (!l && r.yPercent || (Math.round(i.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? i.offsetHeight * r.yPercent / 100 : 0) + d, r.z = b + d, r.scaleX = Tt(T), r.scaleY = Tt(z), r.rotation = Tt(S) + h, r.rotationX = Tt(A) + h, r.rotationY = Tt(k) + h, r.skewX = F + h, r.skewY = D + h, r.transformPerspective = G + d, (r.zOrigin = parseFloat(y.split(" ")[2]) || !l && r.zOrigin || 0) && (o[xn] = zs(y)), r.xOffset = r.yOffset = 0, r.force3D = Un.force3D, r.renderTransform = r.svg ? g7 : y6 ? S6 : p7, r.uncache = 0, r;
}, zs = function(i) {
  return (i = i.split(" "))[0] + " " + i[1];
}, T1 = function(i, l, r) {
  var o = en(l);
  return Tt(parseFloat(l) + parseFloat(Oi(i, "x", r + "px", o))) + o;
}, p7 = function(i, l) {
  l.z = "0px", l.rotationY = l.rotationX = "0deg", l.force3D = 0, S6(i, l);
}, il = "0deg", yu = "0px", ll = ") ", S6 = function(i, l) {
  var r = l || this, o = r.xPercent, f = r.yPercent, d = r.x, h = r.y, g = r.z, y = r.rotation, p = r.rotationY, v = r.rotationX, b = r.skewX, T = r.skewY, z = r.scaleX, S = r.scaleY, A = r.transformPerspective, k = r.force3D, F = r.target, D = r.zOrigin, G = "", Q = k === "auto" && i && i !== 1 || k === !0;
  if (D && (v !== il || p !== il)) {
    var Z = parseFloat(p) * gr, U = Math.sin(Z), H = Math.cos(Z), V;
    Z = parseFloat(v) * gr, V = Math.cos(Z), d = T1(F, d, U * V * -D), h = T1(F, h, -Math.sin(Z) * -D), g = T1(F, g, H * V * -D + D);
  }
  A !== yu && (G += "perspective(" + A + ll), (o || f) && (G += "translate(" + o + "%, " + f + "%) "), (Q || d !== yu || h !== yu || g !== yu) && (G += g !== yu || Q ? "translate3d(" + d + ", " + h + ", " + g + ") " : "translate(" + d + ", " + h + ll), y !== il && (G += "rotate(" + y + ll), p !== il && (G += "rotateY(" + p + ll), v !== il && (G += "rotateX(" + v + ll), (b !== il || T !== il) && (G += "skew(" + b + ", " + T + ll), (z !== 1 || S !== 1) && (G += "scale(" + z + ", " + S + ll), F.style[yt] = G || "translate(0, 0)";
}, g7 = function(i, l) {
  var r = l || this, o = r.xPercent, f = r.yPercent, d = r.x, h = r.y, g = r.rotation, y = r.skewX, p = r.skewY, v = r.scaleX, b = r.scaleY, T = r.target, z = r.xOrigin, S = r.yOrigin, A = r.xOffset, k = r.yOffset, F = r.forceCSS, D = parseFloat(d), G = parseFloat(h), Q, Z, U, H, V;
  g = parseFloat(g), y = parseFloat(y), p = parseFloat(p), p && (p = parseFloat(p), y += p, g += p), g || y ? (g *= gr, y *= gr, Q = Math.cos(g) * v, Z = Math.sin(g) * v, U = Math.sin(g - y) * -b, H = Math.cos(g - y) * b, y && (p *= gr, V = Math.tan(y - p), V = Math.sqrt(1 + V * V), U *= V, H *= V, p && (V = Math.tan(p), V = Math.sqrt(1 + V * V), Q *= V, Z *= V)), Q = Tt(Q), Z = Tt(Z), U = Tt(U), H = Tt(H)) : (Q = v, H = b, Z = U = 0), (D && !~(d + "").indexOf("px") || G && !~(h + "").indexOf("px")) && (D = Oi(T, "x", d, "px"), G = Oi(T, "y", h, "px")), (z || S || A || k) && (D = Tt(D + z - (z * Q + S * U) + A), G = Tt(G + S - (z * Z + S * H) + k)), (o || f) && (V = T.getBBox(), D = Tt(D + o / 100 * V.width), G = Tt(G + f / 100 * V.height)), V = "matrix(" + Q + "," + Z + "," + U + "," + H + "," + D + "," + G + ")", T.setAttribute("transform", V), F && (T.style[yt] = V);
}, y7 = function(i, l, r, o, f) {
  var d = 360, h = Ft(f), g = parseFloat(f) * (h && ~f.indexOf("rad") ? ol : 1), y = g - o, p = o + y + "deg", v, b;
  return h && (v = f.split("_")[1], v === "short" && (y %= d, y !== y % (d / 2) && (y += y < 0 ? d : -d)), v === "cw" && y < 0 ? y = (y + d * t5) % d - ~~(y / d) * d : v === "ccw" && y > 0 && (y = (y - d * t5) % d - ~~(y / d) * d)), i._pt = b = new _n(i._pt, l, r, o, y, P9), b.e = p, b.u = "deg", i._props.push(r), b;
}, s5 = function(i, l) {
  for (var r in l)
    i[r] = l[r];
  return i;
}, v7 = function(i, l, r) {
  var o = s5({}, r._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", d = r.style, h, g, y, p, v, b, T, z;
  o.svg ? (y = r.getAttribute("transform"), r.setAttribute("transform", ""), d[yt] = l, h = Uu(r, 1), Mi(r, yt), r.setAttribute("transform", y)) : (y = getComputedStyle(r)[yt], d[yt] = l, h = Uu(r, 1), d[yt] = y);
  for (g in Wa)
    y = o[g], p = h[g], y !== p && f.indexOf(g) < 0 && (T = en(y), z = en(p), v = T !== z ? Oi(r, g, y, z) : parseFloat(y), b = parseFloat(p), i._pt = new _n(i._pt, h, g, v, b - v, Q1), i._pt.u = z || 0, i._props.push(g));
  s5(h, o);
};
vn("padding,margin,Width,Radius", function(c, i) {
  var l = "Top", r = "Right", o = "Bottom", f = "Left", d = (i < 3 ? [l, r, o, f] : [l + f, l + r, o + r, o + f]).map(function(h) {
    return i < 2 ? c + h : "border" + h + c;
  });
  ws[i > 1 ? "border" + c : c] = function(h, g, y, p, v) {
    var b, T;
    if (arguments.length < 4)
      return b = d.map(function(z) {
        return Ja(h, z, y);
      }), T = b.join(" "), T.split(b[0]).length === 5 ? b[0] : T;
    b = (p + "").split(" "), T = {}, d.forEach(function(z, S) {
      return T[z] = b[S] = b[S] || b[(S - 1) / 2 | 0];
    }), h.init(g, T, v);
  };
});
var C6 = {
  name: "css",
  register: q1,
  targetTest: function(i) {
    return i.style && i.nodeType;
  },
  init: function(i, l, r, o, f) {
    var d = this._props, h = i.style, g = r.vars.startAt, y, p, v, b, T, z, S, A, k, F, D, G, Q, Z, U, H, V;
    c2 || q1(), this.styles = this.styles || g6(i), H = this.styles.props, this.tween = r;
    for (S in l)
      if (S !== "autoRound" && (p = l[S], !(Ln[S] && r6(S, l, r, o, i, f)))) {
        if (T = typeof p, z = ws[S], T === "function" && (p = p.call(r, o, i, f), T = typeof p), T === "string" && ~p.indexOf("random(") && (p = Lu(p)), z)
          z(this, i, S, p, r) && (U = 1);
        else if (S.substr(0, 2) === "--")
          y = (getComputedStyle(i).getPropertyValue(S) + "").trim(), p += "", Bi.lastIndex = 0, Bi.test(y) || (A = en(y), k = en(p), k ? A !== k && (y = Oi(i, S, y, k) + k) : A && (p += A)), this.add(h, "setProperty", y, p, o, f, 0, 0, S), d.push(S), H.push(S, 0, h[S]);
        else if (T !== "undefined") {
          if (g && S in g ? (y = typeof g[S] == "function" ? g[S].call(r, o, i, f) : g[S], Ft(y) && ~y.indexOf("random(") && (y = Lu(y)), en(y + "") || y === "auto" || (y += Un.units[S] || en(Ja(i, S)) || ""), (y + "").charAt(1) === "=" && (y = Ja(i, S))) : y = Ja(i, S), b = parseFloat(y), F = T === "string" && p.charAt(1) === "=" && p.substr(0, 2), F && (p = p.substr(2)), v = parseFloat(p), S in Aa && (S === "autoAlpha" && (b === 1 && Ja(i, "visibility") === "hidden" && v && (b = 0), H.push("visibility", 0, h.visibility), Ai(this, h, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), S !== "scale" && S !== "transform" && (S = Aa[S], ~S.indexOf(",") && (S = S.split(",")[0]))), D = S in Wa, D) {
            if (this.styles.save(S), V = p, T === "string" && p.substring(0, 6) === "var(--") {
              if (p = Fn(i, p.substring(4, p.indexOf(")"))), p.substring(0, 5) === "calc(") {
                var W = i.style.perspective;
                i.style.perspective = p, p = Fn(i, "perspective"), W ? i.style.perspective = W : Mi(i, "perspective");
              }
              v = parseFloat(p);
            }
            if (G || (Q = i._gsap, Q.renderTransform && !l.parseTransform || Uu(i, l.parseTransform), Z = l.smoothOrigin !== !1 && Q.smooth, G = this._pt = new _n(this._pt, h, yt, 0, 1, Q.renderTransform, Q, 0, -1), G.dep = 1), S === "scale")
              this._pt = new _n(this._pt, Q, "scaleY", Q.scaleY, (F ? hr(Q.scaleY, F + v) : v) - Q.scaleY || 0, Q1), this._pt.u = 0, d.push("scaleY", S), S += "X";
            else if (S === "transformOrigin") {
              H.push(xn, 0, h[xn]), p = m7(p), Q.svg ? V1(i, p, 0, Z, 0, this) : (k = parseFloat(p.split(" ")[2]) || 0, k !== Q.zOrigin && Ai(this, Q, "zOrigin", Q.zOrigin, k), Ai(this, h, S, zs(y), zs(p)));
              continue;
            } else if (S === "svgOrigin") {
              V1(i, p, 1, Z, 0, this);
              continue;
            } else if (S in x6) {
              y7(this, Q, S, b, F ? hr(b, F + p) : p);
              continue;
            } else if (S === "smoothOrigin") {
              Ai(this, Q, "smooth", Q.smooth, p);
              continue;
            } else if (S === "force3D") {
              Q[S] = p;
              continue;
            } else if (S === "transform") {
              v7(this, p, i);
              continue;
            }
          } else S in h || (S = br(S) || S);
          if (D || (v || v === 0) && (b || b === 0) && !$9.test(p) && S in h)
            A = (y + "").substr((b + "").length), v || (v = 0), k = en(p) || (S in Un.units ? Un.units[S] : A), A !== k && (b = Oi(i, S, y, k)), this._pt = new _n(this._pt, D ? Q : h, S, b, (F ? hr(b, F + v) : v) - b, !D && (k === "px" || S === "zIndex") && l.autoRound !== !1 ? n7 : Q1), this._pt.u = k || 0, D && V !== p ? (this._pt.b = y, this._pt.e = V, this._pt.r = t7) : A !== k && k !== "%" && (this._pt.b = y, this._pt.r = e7);
          else if (S in h)
            d7.call(this, i, S, y, F ? F + p : p);
          else if (S in i)
            this.add(i, S, y || i[S], F ? F + p : p, o, f);
          else if (S !== "parseTransform") {
            e2(S, p);
            continue;
          }
          D || (S in h ? H.push(S, 0, h[S]) : typeof i[S] == "function" ? H.push(S, 2, i[S]()) : H.push(S, 1, y || i[S])), d.push(S);
        }
      }
    U && f6(this);
  },
  render: function(i, l) {
    if (l.tween._time || !f2())
      for (var r = l._pt; r; )
        r.r(i, r.d), r = r._next;
    else
      l.styles.revert();
  },
  get: Ja,
  aliases: Aa,
  getSetter: function(i, l, r) {
    var o = Aa[l];
    return o && o.indexOf(",") < 0 && (l = o), l in Wa && l !== xn && (i._gsap.x || Ja(i, "x")) ? r && e5 === r ? l === "scale" ? r7 : l7 : (e5 = r || {}) && (l === "scale" ? u7 : s7) : i.style && !W1(i.style[l]) ? a7 : ~l.indexOf("-") ? i7 : s2(i, l);
  },
  core: {
    _removeProperty: Mi,
    _getMatrix: m2
  }
};
bn.utils.checkPrefix = br;
bn.core.getStyleSaver = g6;
(function(c, i, l, r) {
  var o = vn(c + "," + i + "," + l, function(f) {
    Wa[f] = 1;
  });
  vn(i, function(f) {
    Un.units[f] = "deg", x6[f] = 1;
  }), Aa[o[13]] = c + "," + i, vn(r, function(f) {
    var d = f.split(":");
    Aa[d[1]] = o[d[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(c) {
  Un.units[c] = "px";
});
bn.registerPlugin(C6);
var Fe = bn.registerPlugin(C6) || bn;
Fe.core.Tween;
const _7 = "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 L231.719826,93.0257201 Z M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 L232.110696,89 Z M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 L175.724742,132.41536 Z M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 L270,115 Z", o5 = _7, Be = {
  palette: {
    primary: "#3858E9",
    primaryHover: "#4f6cf0",
    primaryGlow: "rgba(56, 88, 233, 0.45)",
    secondary: "#FFFFFF",
    secondaryHover: "#f5f5f7",
    surfaceFrosted: "rgba(255, 255, 255, 0.08)",
    textPrimary: "#000000",
    border: "rgba(0, 0, 0, 0.16)",
    borderLight: "rgba(0, 0, 0, 0.12)",
    focusRing: "rgba(56, 88, 233, 0.55)"
  },
  spacing: {
    md: "16px"
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    monoFontFamily: 'SF Mono, Menlo, Monaco, Consolas, "Courier New", monospace',
    weights: {
      semibold: 600,
      bold: 700
    }
  },
  radii: {
    md: "12px",
    lg: "18px",
    pill: "9999px"
  },
  shadows: {
    subtle: "0 2px 8px rgba(0, 0, 0, 0.24)",
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    glow: "0 4px 20px rgba(255, 255, 255, 0.55)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, Ls = {
  hover: {
    squashDuration: 0.06,
    squashScaleX: 1.045,
    squashScaleY: 0.96,
    squashY: -1,
    reboundDuration: 0.42,
    targetScaleX: 1.025,
    targetScaleY: 1.025,
    targetY: -2,
    ease: "elastic.out(1.25, 0.42)"
  },
  press: {
    duration: 0.07,
    scaleX: 1.04,
    scaleY: 0.92,
    y: 1,
    ease: "power2.out"
  },
  activate: {
    squashDuration: 0.055,
    squashScaleX: 1.06,
    squashScaleY: 0.92,
    squashY: 1,
    reboundDuration: 0.48,
    ease: "elastic.out(1.4, 0.35)"
  },
  rest: {
    duration: 0.26,
    ease: "power3.out"
  }
};
function Ds() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function As(c) {
  if (!c) return null;
  if (Fe.killTweensOf(c), Ds())
    return Fe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: i } = Ls, l = Fe.timeline();
  return l.to(c, {
    scaleX: i.squashScaleX,
    scaleY: i.squashScaleY,
    y: i.squashY,
    duration: i.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: i.targetScaleX,
    scaleY: i.targetScaleY,
    y: i.targetY,
    duration: i.reboundDuration,
    ease: i.ease,
    transformOrigin: "center center"
  }), l;
}
function G1(c) {
  if (!c) return null;
  if (Fe.killTweensOf(c), Ds())
    return Fe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: i } = Ls;
  return Fe.to(c, {
    scaleX: i.scaleX,
    scaleY: i.scaleY,
    y: i.y,
    duration: i.duration,
    ease: i.ease,
    transformOrigin: "center center"
  });
}
function x7(c, i = !1) {
  if (!c) return null;
  if (Fe.killTweensOf(c), Ds())
    return Fe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: l, hover: r } = Ls, o = i ? r.targetScaleX : 1, f = i ? r.targetScaleY : 1, d = i ? r.targetY : 0, h = Fe.timeline();
  return h.to(c, {
    scaleX: l.squashScaleX,
    scaleY: l.squashScaleY,
    y: l.squashY,
    duration: l.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: o,
    scaleY: f,
    y: d,
    duration: l.reboundDuration,
    ease: l.ease,
    transformOrigin: "center center"
  }), h;
}
function Bu(c) {
  if (!c) return null;
  if (Fe.killTweensOf(c), Ds())
    return Fe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: i } = Ls;
  return Fe.to(c, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: i.duration,
    ease: i.ease,
    transformOrigin: "center center"
  });
}
const Nn = O.forwardRef(function({
  variant: i = "primary",
  size: l = "fat",
  label: r,
  children: o,
  onClick: f,
  className: d,
  style: h,
  disabled: g = !1,
  ariaLabel: y,
  leadingIcon: p,
  trailingIcon: v,
  selected: b = !1,
  onMouseEnter: T,
  onMouseLeave: z
}, S) {
  const [A, k] = O.useState(!1), [F, D] = O.useState(!1), [G, Q] = O.useState(!1), Z = O.useRef(null), U = O.useRef(b), H = O.useCallback(
    (re) => {
      Z.current = re, typeof S == "function" ? S(re) : S && (S.current = re);
    },
    [S]
  );
  O.useEffect(() => {
    const re = U.current;
    U.current = b, !(g || !Z.current) && (b && !re ? As(Z.current) : !b && re && !A && Bu(Z.current));
  }, [b, g, A]), O.useEffect(() => () => {
    Z.current && Fe.killTweensOf(Z.current);
  }, []);
  const V = {
    sm: {
      minHeight: "36px",
      padding: "8px 18px",
      fontSize: "14px",
      fontWeight: 600,
      letterSpacing: "-0.012em",
      gap: "6px"
    },
    md: {
      minHeight: "44px",
      padding: "10px 24px",
      fontSize: "16px",
      fontWeight: 600,
      letterSpacing: "-0.016em",
      gap: "8px"
    },
    lg: {
      minHeight: "52px",
      padding: "12px 28px",
      fontSize: "17px",
      fontWeight: 700,
      letterSpacing: "-0.020em",
      gap: "10px"
    },
    fat: {
      minHeight: "56px",
      padding: "14px 32px",
      fontSize: "18px",
      fontWeight: 700,
      letterSpacing: "-0.024em",
      gap: "12px"
    }
  }, W = V[l] ?? V.fat, { palette: le, shadows: fe } = Be, pe = b || A || F;
  let ie = le.primary, oe = le.secondary, K = "1px solid rgba(255, 255, 255, 0.16)", I = `0 3px 12px ${le.primaryGlow}, ${fe.insetBevel}`;
  i === "primary" ? g ? (ie = "rgba(56, 88, 233, 0.3)", oe = "rgba(255, 255, 255, 0.5)", K = "1px solid rgba(255, 255, 255, 0.08)", I = "none") : pe ? (ie = le.secondary, oe = le.textPrimary, I = `${fe.glow}, ${fe.insetBevel}`) : ie = `linear-gradient(180deg, ${le.primaryHover} 0%, ${le.primary} 100%)` : i === "secondary" ? (oe = le.textPrimary, ie = pe ? le.secondaryHover : le.secondary, K = `1px solid ${le.borderLight}`, I = pe ? fe.glow : fe.subtle) : i === "frosted" ? (ie = pe ? "rgba(255, 255, 255, 0.24)" : le.surfaceFrosted, K = `1px solid ${le.border}`, I = fe.elevated) : i === "outline" && (ie = pe ? le.secondary : "transparent", oe = pe ? le.textPrimary : le.secondary, K = `2px solid ${le.primary}`, I = "none"), G && !g && (I = `${I ? `${I}, ` : ""}0 0 0 4px ${Be.palette.focusRing}`);
  const $ = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: W.minHeight,
    padding: W.padding,
    borderRadius: Be.radii.pill,
    fontFamily: Be.typography.headlineFontFamily,
    fontSize: W.fontSize,
    fontWeight: W.fontWeight,
    letterSpacing: W.letterSpacing,
    lineHeight: 1.2,
    color: g && i !== "primary" ? "rgba(0, 0, 0, 0.35)" : oe,
    background: ie,
    border: K,
    boxShadow: I,
    transformOrigin: "center center",
    willChange: "transform",
    gap: W.gap,
    cursor: g ? "not-allowed" : "pointer",
    outline: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    WebkitTapHighlightColor: "transparent",
    transition: "background 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease",
    textDecoration: "none",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    boxSizing: "border-box",
    ...h
  };
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      ref: H,
      type: "button",
      className: `modern-flash-theme-apple-button ${d ?? ""}`.trim(),
      style: $,
      onClick: () => {
        g || (x7(Z.current, A || b), f == null || f());
      },
      onMouseEnter: (re) => {
        g || (k(!0), As(Z.current)), T == null || T(re);
      },
      onMouseLeave: (re) => {
        k(!1), D(!1), !g && !b && Bu(Z.current), z == null || z(re);
      },
      onMouseDown: () => {
        g || (D(!0), G1(Z.current));
      },
      onMouseUp: () => {
        g || D(!1);
      },
      onKeyDown: (re) => {
        !g && (re.key === "Enter" || re.key === " ") && (D(!0), G1(Z.current));
      },
      onKeyUp: (re) => {
        !g && (re.key === "Enter" || re.key === " ") && D(!1);
      },
      onFocus: (re) => Q(!0),
      onBlur: () => Q(!1),
      disabled: g,
      role: b !== void 0 ? "menuitem" : void 0,
      "aria-selected": b,
      "aria-label": y ?? (typeof r == "string" ? r : void 0),
      children: [
        p && /* @__PURE__ */ _.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: p }),
        /* @__PURE__ */ _.jsx(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: r ?? o
          }
        ),
        v && /* @__PURE__ */ _.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: v })
      ]
    }
  );
}), w1 = Math.PI / 180, T6 = [
  {
    id: "front",
    center: { x: 0, y: 0, z: -1 },
    normal: { x: 0, y: 0, z: -1 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "back",
    center: { x: 0, y: 0, z: 1 },
    normal: { x: 0, y: 0, z: 1 },
    u: { x: -1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "right",
    center: { x: 1, y: 0, z: 0 },
    normal: { x: 1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: 1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "left",
    center: { x: -1, y: 0, z: 0 },
    normal: { x: -1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: -1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "top",
    center: { x: 0, y: -1, z: 0 },
    normal: { x: 0, y: -1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: -1 }
  },
  {
    id: "bottom",
    center: { x: 0, y: 1, z: 0 },
    normal: { x: 0, y: 1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: 1 }
  }
], c5 = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, K1 = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, b7 = S7({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function rl(c, i) {
  return { x: c.x + i.x, y: c.y + i.y, z: c.z + i.z };
}
function vu(c, i) {
  return { x: c.x - i.x, y: c.y - i.y, z: c.z - i.z };
}
function z1(c, i) {
  return { x: c.x * i, y: c.y * i, z: c.z * i };
}
function f5(c, i) {
  return c.x * i.x + c.y * i.y + c.z * i.z;
}
function S7(c) {
  const i = Math.hypot(c.x, c.y, c.z);
  return i === 0 ? { x: 0, y: 0, z: -1 } : { x: c.x / i, y: c.y / i, z: c.z / i };
}
function Cu(c, i) {
  const l = i.rx * w1, r = i.ry * w1, o = i.rz * w1, f = Math.cos(l), d = Math.sin(l), h = Math.cos(r), g = Math.sin(r), y = Math.cos(o), p = Math.sin(o), v = c.y * f - c.z * d, b = c.y * d + c.z * f, T = c.x, z = T * h + b * g, S = -T * g + b * h, A = v, k = z * y - A * p, F = z * p + A * y;
  return { x: k, y: F, z: S };
}
function ul(c, i) {
  const l = Math.max(1, i.distance + c.z), r = i.focalLength / l;
  return {
    x: i.cx + c.x * r,
    y: i.cy + c.y * r
  };
}
function Es(c, i, l) {
  return {
    x: c.x + (i.x - c.x) * l,
    y: c.y + (i.y - c.y) * l
  };
}
function C7(c, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0) {
    const [f, d, h, g] = c;
    return `M${f.x.toFixed(2)},${f.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${h.x.toFixed(2)},${h.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} Z`;
  }
  const r = c.map((f, d) => {
    const h = c[(d + 3) % 4], g = c[(d + 1) % 4];
    return {
      curr: f,
      inPt: Es(f, h, l),
      outPt: Es(f, g, l)
    };
  }), o = [
    `M${r[0].outPt.x.toFixed(2)},${r[0].outPt.y.toFixed(2)}`
  ];
  for (let f = 1; f <= 4; f++) {
    const d = r[f % 4];
    o.push(`L${d.inPt.x.toFixed(2)},${d.inPt.y.toFixed(2)}`), o.push(
      `Q${d.curr.x.toFixed(2)},${d.curr.y.toFixed(2)} ${d.outPt.x.toFixed(2)},${d.outPt.y.toFixed(2)}`
    );
  }
  return o.push("Z"), o.join(" ");
}
function d5(c, i) {
  const l = c.x - i.x, r = c.y - i.y;
  return l * l + r * r;
}
function T7(c, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0 || c.length < 2)
    return [];
  const r = /* @__PURE__ */ new Map();
  for (const f of c)
    for (let d = 0; d < 4; d++) {
      const h = f.corners[d], g = f.corners[(d + 3) % 4], y = f.corners[(d + 1) % 4], p = `${Math.round(h.x * 10)},${Math.round(h.y * 10)}`, v = {
        face: f,
        curr: h,
        inPt: Es(h, g, l),
        outPt: Es(h, y, l)
      }, b = r.get(p);
      b ? b.push(v) : r.set(p, [v]);
    }
  const o = [];
  for (const [f, d] of r.entries())
    if (d.length === 2) {
      const [h, g] = d, y = [h.inPt, h.outPt], p = [g.inPt, g.outPt];
      let v = 0, b = 0, T = 1 / 0;
      for (let F = 0; F < 2; F++)
        for (let D = 0; D < 2; D++) {
          const G = d5(y[F], p[D]);
          G < T && (T = G, v = F, b = D);
        }
      const z = y[v], S = y[1 - v], A = p[1 - b], k = h.curr;
      o.push({
        key: `bevel-2-${f}`,
        path: `M${S.x.toFixed(2)},${S.y.toFixed(2)} Q${k.x.toFixed(2)},${k.y.toFixed(2)} ${A.x.toFixed(2)},${A.y.toFixed(2)} L${z.x.toFixed(2)},${z.y.toFixed(2)} Z`,
        lightIntensity: (h.face.lightIntensity + g.face.lightIntensity) / 2,
        primaryFaceId: g.face.id
      });
    } else if (d.length >= 3) {
      const h = [];
      for (const g of d)
        for (const y of [g.inPt, g.outPt])
          h.some((p) => d5(p, y) < 1) || h.push(y);
      if (h.length >= 3) {
        const [g, y, p] = h, v = d.reduce((b, T) => b + T.face.lightIntensity, 0) / d.length;
        o.push({
          key: `bevel-3-${f}`,
          path: `M${g.x.toFixed(2)},${g.y.toFixed(2)} L${y.x.toFixed(2)},${y.y.toFixed(2)} L${p.x.toFixed(2)},${p.y.toFixed(2)} Z`,
          lightIntensity: v,
          primaryFaceId: d[d.length - 1].face.id
        });
      }
    }
  return o;
}
function w7({
  halfSize: c,
  rotation: i,
  camera: l = K1,
  lightDir: r = b7,
  offset: o = { x: 0, y: 0, z: 0 },
  cornerRatio: f = 0.14
}) {
  const d = { x: 0, y: 0, z: -l.distance }, h = [];
  for (const g of T6) {
    const y = Cu(g.normal, i), p = Cu(g.u, i), v = Cu(g.v, i), b = rl(
      z1(Cu(g.center, i), c),
      o
    ), T = vu(d, b);
    if (!(f5(y, T) > 0))
      continue;
    const S = z1(p, c), A = z1(v, c), k = vu(vu(b, S), A), F = vu(rl(b, S), A), D = rl(rl(b, S), A), G = rl(vu(b, S), A), Q = ul(k, l), Z = ul(F, l), U = ul(D, l), H = ul(G, l), V = ul(b, l), W = ul(rl(b, S), l), le = ul(rl(b, A), l), fe = (W.x - V.x) / 50, pe = (W.y - V.y) / 50, ie = (le.x - V.x) / 50, oe = (le.y - V.y) / 50, K = V.x - 50 * fe - 50 * ie, I = V.y - 50 * pe - 50 * oe, $ = `matrix(${fe.toFixed(4)}, ${pe.toFixed(4)}, ${ie.toFixed(4)}, ${oe.toFixed(4)}, ${K.toFixed(2)}, ${I.toFixed(2)})`, re = `${Q.x.toFixed(2)},${Q.y.toFixed(2)} ${Z.x.toFixed(2)},${Z.y.toFixed(2)} ${U.x.toFixed(2)},${U.y.toFixed(2)} ${H.x.toFixed(2)},${H.y.toFixed(2)}`, Ce = [Q, Z, U, H], rt = C7(Ce, f), mt = f5(y, r), Rt = Math.max(0.84, Math.min(1, 0.9 + mt * 0.14));
    h.push({
      id: g.id,
      corners: Ce,
      pointsString: re,
      roundedPath: rt,
      center: V,
      depth: b.z,
      normal: y,
      lightIntensity: Rt,
      svgMatrix: $,
      visible: !0
    });
  }
  return h.sort((g, y) => y.depth - g.depth), h;
}
function A1(c) {
  let i = "front", l = 1 / 0;
  for (const r of T6) {
    const o = Cu(r.normal, c);
    o.z < l && (l = o.z, i = r.id);
  }
  return i;
}
function m5(c, i) {
  const l = c.replace("#", "").trim(), r = l.length === 3 ? l.split("").map((g) => g + g).join("") : l;
  if (!/^[0-9a-fA-F]{6}$/.test(r))
    return c;
  const o = (g) => Math.max(0, Math.min(255, Math.round(g))), f = o(parseInt(r.slice(0, 2), 16) * i), d = o(parseInt(r.slice(2, 4), 16) * i), h = o(parseInt(r.slice(4, 6), 16) * i);
  return `rgb(${f}, ${d}, ${h})`;
}
const jn = ({ card: c, ...i }, l) => /* @__PURE__ */ _.jsx("svg", { ...i, viewBox: "0 0 15 25", children: l });
function h5(c) {
  let i = "#000000", l = "A";
  const { card: r } = c;
  switch (r && (r.color && (i = r.color), r.rank && (l = r.rank)), l) {
    case "A":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return jn(
        c,
        /* @__PURE__ */ _.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ _.jsx("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ _.jsx("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return jn(
        c,
        /* @__PURE__ */ _.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ _.jsx("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ _.jsx("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ _.jsx("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const cs = ({ card: c, ...i }, l) => /* @__PURE__ */ _.jsx("svg", { ...i, viewBox: "0 0 512 512", children: l });
function z7(c) {
  let i = "#000000", l = "S";
  const { card: r } = c;
  switch (r && (r.color && (i = r.color), r.suit && (l = r.suit)), l) {
    case "S":
      return cs(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return cs(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return cs(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return cs(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const A7 = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72]
  ],
  3: [
    [26, 26],
    [50, 50],
    [74, 74]
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72]
  ],
  5: [
    [27, 27],
    [73, 27],
    [50, 50],
    [27, 73],
    [73, 73]
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76]
  ]
}, E7 = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, B7 = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, R7 = {
  9: [
    { x: 32, y: 17 },
    { x: 56, y: 17 },
    { x: 32, y: 34 },
    { x: 56, y: 34 },
    { x: 44, y: 44 },
    { x: 32, y: 54, invert: !0 },
    { x: 56, y: 54, invert: !0 },
    { x: 32, y: 71, invert: !0 },
    { x: 56, y: 71, invert: !0 }
  ],
  10: [
    { x: 31, y: 16 },
    { x: 57, y: 16 },
    { x: 44, y: 25 },
    { x: 31, y: 34 },
    { x: 57, y: 34 },
    { x: 31, y: 54, invert: !0 },
    { x: 57, y: 54, invert: !0 },
    { x: 44, y: 63, invert: !0 },
    { x: 31, y: 72, invert: !0 },
    { x: 57, y: 72, invert: !0 }
  ]
};
function fs({
  suit: c,
  color: i,
  x: l,
  y: r,
  size: o,
  invert: f = !1
}) {
  const d = c === "S" !== f, h = l + o / 2, g = r + o / 2;
  return /* @__PURE__ */ _.jsx("g", { transform: d ? `rotate(180 ${h} ${g})` : void 0, children: /* @__PURE__ */ _.jsx(
    z7,
    {
      card: { rank: "A", suit: c, color: i },
      x: l,
      y: r,
      width: o,
      height: o
    }
  ) });
}
function M7({
  faceId: c,
  value: i,
  lightIntensity: l,
  pipColor: r
}) {
  if (typeof i == "object" && i !== null) {
    if (i.render)
      return /* @__PURE__ */ _.jsx(_.Fragment, { children: i.render({ faceId: c, lightIntensity: l, pipColor: i.pipColor ?? r }) });
    const h = i.color ?? r ?? "#0F172A";
    return /* @__PURE__ */ _.jsxs("g", { children: [
      /* @__PURE__ */ _.jsx(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: h,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      i.label && /* @__PURE__ */ _.jsx(
        "text",
        {
          x: "50",
          y: i.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: h,
          fontSize: i.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: i.label
        }
      ),
      i.sublabel && /* @__PURE__ */ _.jsx(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: h,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: i.sublabel
        }
      )
    ] });
  }
  if (typeof i == "number") {
    const h = A7[i], g = i === 1, y = r ?? (g ? "#DC2626" : "#0F172A"), p = g ? 13.5 : 8.5;
    return /* @__PURE__ */ _.jsx("g", { children: h.map(([v, b], T) => /* @__PURE__ */ _.jsxs("g", { children: [
      /* @__PURE__ */ _.jsx("circle", { cx: v, cy: b, r: p, fill: y }),
      /* @__PURE__ */ _.jsx(
        "circle",
        {
          cx: v - p * 0.25,
          cy: b - p * 0.25,
          r: p * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, T)) });
  }
  const o = B7[i], f = r ?? o.accent, d = { rank: i, suit: o.suit, color: f };
  return /* @__PURE__ */ _.jsxs("g", { children: [
    /* @__PURE__ */ _.jsx(h5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ _.jsx(fs, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ _.jsxs("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ _.jsx(h5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ _.jsx(fs, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 })
    ] }),
    i === "A" && /* @__PURE__ */ _.jsx(fs, { suit: o.suit, color: f, x: 24, y: 24, size: 52 }),
    (i === "K" || i === "Q" || i === "J") && /* @__PURE__ */ _.jsx("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ _.jsx(
      "path",
      {
        d: E7[i],
        fill: f,
        fillRule: "nonzero"
      }
    ) }),
    (i === "9" || i === "10") && /* @__PURE__ */ _.jsx("g", { children: R7[i].map((h, g) => /* @__PURE__ */ _.jsx(
      fs,
      {
        suit: o.suit,
        color: f,
        x: h.x,
        y: h.y,
        size: 12,
        invert: h.invert
      },
      g
    )) })
  ] });
}
const p5 = "M122.59,25.00 L150.32,25.00 Q159.38,25.00 163.90,28.19 Q168.41,31.38 168.41,37.28 Q168.41,43.34 163.49,46.75 Q158.57,50.16 148.48,50.16 L139.35,50.16 L139.35,65.00 L122.59,65.00 L122.59,25.00 Z M139.35,42.05 L143.43,42.05 Q148.26,42.05 150.21,40.81 Q152.16,39.57 152.16,37.63 Q152.16,35.75 150.47,34.44 Q148.78,33.13 144.10,33.13 L139.35,33.13 L139.35,42.05 Z M183.14,45.03 Q183.14,35.23 190.51,29.77 Q197.88,24.32 211.03,24.32 Q224.51,24.32 231.80,29.68 Q239.09,35.04 239.09,44.70 Q239.09,51.71 235.91,56.20 Q232.72,60.69 226.70,63.19 Q220.68,65.68 211.69,65.68 Q202.55,65.68 196.57,63.53 Q190.58,61.37 186.86,56.71 Q183.14,52.04 183.14,45.03 Z M199.83,45.08 Q199.83,51.14 202.87,53.79 Q205.91,56.43 211.14,56.43 Q216.52,56.43 219.46,53.84 Q222.41,51.25 222.41,44.54 Q222.41,38.89 219.33,36.28 Q216.26,33.68 210.99,33.68 Q205.94,33.68 202.89,36.32 Q199.83,38.97 199.83,45.08 Z M256.26,25.00 L272.95,25.00 L272.95,40.12 L290.44,25.00 L312.62,25.00 L292.95,40.09 L313.50,65.00 L292.95,65.00 L281.57,48.55 L272.95,55.23 L272.95,65.00 L256.26,65.00 L256.26,25.00 Z M327.09,25.00 L371.81,25.00 L371.81,33.54 L343.82,33.54 L343.82,39.90 L369.79,39.90 L369.79,48.06 L343.82,48.06 L343.82,55.94 L372.62,55.94 L372.62,65.00 L327.09,65.00 L327.09,25.00 Z M389.93,65.00 L389.93,25.00 L417.74,25.00 Q425.48,25.00 429.57,25.98 Q433.66,26.96 436.16,29.62 Q438.67,32.29 438.67,36.11 Q438.67,39.43 436.75,41.85 Q434.84,44.26 431.48,45.76 Q429.35,46.72 425.63,47.35 Q428.61,48.08 429.97,48.82 Q430.89,49.31 432.64,50.92 Q434.39,52.53 434.98,53.40 L443.05,65.00 L424.19,65.00 L415.28,52.78 Q413.58,50.40 412.26,49.69 Q410.45,48.77 408.17,48.77 L406.69,48.77 L406.69,65.00 L389.93,65.00 Z M406.69,41.21 L413.73,41.21 Q414.87,41.21 418.15,40.66 Q419.81,40.42 420.86,39.41 Q421.91,38.40 421.91,37.09 Q421.91,35.15 420.25,34.11 Q418.59,33.08 414.02,33.08 L406.69,33.08 L406.69,41.21 Z", g5 = "M216.26,72.00 L230.03,72.00 Q234.10,72.00 236.61,72.88 Q239.11,73.77 240.75,75.42 Q242.39,77.08 243.12,79.27 Q243.86,81.46 243.86,83.92 Q243.86,87.77 242.77,89.89 Q241.67,92.01 239.73,93.44 Q237.78,94.87 235.55,95.35 Q232.50,96.00 230.03,96.00 L216.26,96.00 L216.26,72.00 Z M225.53,77.44 L225.53,90.55 L227.80,90.55 Q230.70,90.55 231.93,90.03 Q233.16,89.52 233.85,88.23 Q234.55,86.95 234.55,84.07 Q234.55,80.25 232.99,78.84 Q231.44,77.44 227.84,77.44 L225.53,77.44 Z M256.47,72.00 L265.76,72.00 L265.76,96.00 L256.47,96.00 L256.47,72.00 Z M299.75,86.19 L307.87,88.16 Q307.05,90.89 305.29,92.73 Q303.53,94.56 300.92,95.49 Q298.32,96.43 294.28,96.43 Q289.39,96.43 286.29,95.29 Q283.19,94.15 280.94,91.29 Q278.69,88.42 278.69,83.95 Q278.69,77.99 282.65,74.79 Q286.61,71.59 293.85,71.59 Q299.52,71.59 302.77,73.42 Q306.01,75.26 307.59,79.06 L299.40,80.51 Q298.97,79.42 298.50,78.91 Q297.72,78.06 296.60,77.60 Q295.47,77.14 294.08,77.14 Q290.93,77.14 289.25,79.17 Q287.98,80.68 287.98,83.90 Q287.98,87.90 289.50,89.38 Q291.01,90.86 293.75,90.86 Q296.41,90.86 297.77,89.66 Q299.13,88.47 299.75,86.19 Z M319.72,72.00 L344.56,72.00 L344.56,77.12 L329.01,77.12 L329.01,80.94 L343.44,80.94 L343.44,85.83 L329.01,85.83 L329.01,90.56 L345.01,90.56 L345.01,96.00 L319.72,96.00 L319.72,72.00 Z";
function w6({
  width: c = "100%",
  height: i = "auto",
  className: l,
  style: r,
  ariaLabel: o = "Poker Dice",
  decorative: f = !1,
  interactiveDice: d = !0
}) {
  const h = O.useId().replace(/:/g, ""), g = `${h}-gold`, y = `${h}-word-gold`, p = `${h}-crimson`, v = O.useRef(null), b = O.useRef(null), T = [
    {
      key: "left",
      ref: v,
      label: "Roll left Poker die",
      positionStyle: { left: "0%" },
      initialRotation: { rx: -22, ry: 38, rz: -14 },
      autoSpinSpeed: { rx: -30, ry: -46, rz: -18 }
    },
    {
      key: "right",
      ref: b,
      label: "Roll right Poker die",
      positionStyle: { right: "0%" },
      initialRotation: { rx: 22, ry: -38, rz: 14 },
      autoSpinSpeed: { rx: 32, ry: 48, rz: 18 }
    }
  ];
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: l,
      style: {
        position: "relative",
        display: "inline-block",
        width: c,
        height: i === "auto" ? void 0 : i,
        aspectRatio: "720 / 122",
        overflow: "visible",
        ...r
      },
      role: f ? void 0 : "img",
      "aria-label": f ? void 0 : o,
      "aria-hidden": f ? !0 : void 0,
      children: [
        /* @__PURE__ */ _.jsxs(
          "svg",
          {
            viewBox: "0 -10 720 122",
            width: "100%",
            height: "100%",
            style: { display: "block", overflow: "visible", pointerEvents: "none" },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ _.jsxs("defs", { children: [
                /* @__PURE__ */ _.jsxs("linearGradient", { id: g, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#FEF3C7" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "30%", stopColor: "#F59E0B" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "60%", stopColor: "#B45309" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#FDE68A" })
                ] }),
                /* @__PURE__ */ _.jsxs("linearGradient", { id: y, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#FFFFFF" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "48%", stopColor: "#FEF08A" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#F59E0B" })
                ] }),
                /* @__PURE__ */ _.jsxs("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#EF4444" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "55%", stopColor: "#DC2626" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#991B1B" })
                ] })
              ] }),
              /* @__PURE__ */ _.jsxs("g", { transform: "translate(360, -8) scale(1.18, 1.38) translate(-282.82, -18)", children: [
                /* @__PURE__ */ _.jsx("path", { d: p5, fill: "#000000", fillOpacity: "0.68", transform: "translate(0, 2.5)" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: p5,
                    fill: `url(#${y})`,
                    fillRule: "nonzero",
                    stroke: "#050811",
                    strokeWidth: "4.5",
                    strokeLinejoin: "round",
                    paintOrder: "stroke fill"
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsxs("g", { transform: "translate(0, 4)", children: [
                /* @__PURE__ */ _.jsx(
                  "rect",
                  {
                    x: "254",
                    y: "67",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: "#000000",
                    fillOpacity: "0.45",
                    transform: "translate(0, 2)"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "rect",
                  {
                    x: "254",
                    y: "66",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: `url(#${p})`,
                    stroke: `url(#${g})`,
                    strokeWidth: "1.8"
                  }
                ),
                /* @__PURE__ */ _.jsxs("g", { transform: "translate(360, 86) scale(1.24, 1.4) translate(-280.64, -84)", children: [
                  /* @__PURE__ */ _.jsx("path", { d: g5, fill: "#000000", fillOpacity: "0.45", transform: "translate(0, 1.4)" }),
                  /* @__PURE__ */ _.jsx("path", { d: g5, fill: "#FFFFFF", fillRule: "nonzero" })
                ] })
              ] })
            ]
          }
        ),
        T.map((z) => {
          const S = {
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            width: "21%",
            aspectRatio: "1 / 1",
            padding: 0,
            margin: 0,
            border: "none",
            background: "transparent",
            cursor: d ? "pointer" : "inherit",
            pointerEvents: d ? "auto" : "none",
            ...z.positionStyle
          }, A = /* @__PURE__ */ _.jsx("div", { style: { width: "100%", height: "100%", pointerEvents: "none" }, children: /* @__PURE__ */ _.jsx(
            Rs,
            {
              ref: z.ref,
              width: "100%",
              height: "100%",
              autoSpin: !0,
              autoSpinSpeed: z.autoSpinSpeed,
              interactive: !1,
              showControls: !1,
              initialRotation: z.initialRotation
            }
          ) });
          return d ? /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              "aria-label": z.label,
              onClick: () => {
                var k;
                return (k = z.ref.current) == null ? void 0 : k.roll();
              },
              style: S,
              children: A
            },
            z.key
          ) : /* @__PURE__ */ _.jsx("div", { style: S, "aria-hidden": "true", children: A }, z.key);
        })
      ]
    }
  );
}
const O7 = [
  { rank: "Five of a Kind", example: "A A A A A" },
  { rank: "Four of a Kind", example: "K K K K 9" },
  { rank: "Full House", example: "Q Q Q J J" },
  { rank: "Straight", example: "A K Q J 10" },
  { rank: "Three of a Kind", example: "J J J 10 9" },
  { rank: "Two Pair", example: "K K Q Q 10" },
  { rank: "One Pair", example: "A A K Q 9" },
  { rank: "High Card", example: "A K Q 10 9" }
];
function j7({
  onBack: c,
  onStart: i,
  onHomeFocusChange: l,
  onExit: r,
  isResume: o = !1
}) {
  const f = O.useRef(null), d = O.useRef(null), h = O.useRef(null), g = O.useRef(null), y = O.useRef(!1), [p, v] = O.useState("start");
  O.useEffect(() => {
    const z = f.current;
    if (!z)
      return;
    const S = Fe.timeline();
    return S.fromTo(
      z,
      {
        scale: 0.97,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity"
      }
    ), d.current && S.fromTo(
      d.current.children,
      { opacity: 0, y: 6 },
      {
        opacity: 1,
        y: 0,
        duration: 0.18,
        stagger: 0.025,
        ease: "power2.out",
        clearProps: "transform,opacity"
      },
      "-=0.12"
    ), () => {
      S.kill();
    };
  }, []), O.useEffect(() => {
    var z, S;
    l == null || l(!1), p === "exit" ? (z = g.current) == null || z.focus({ preventScroll: !0 }) : (S = h.current) == null || S.focus({ preventScroll: !0 });
  }, [p, l]);
  const b = (z, S = "back") => {
    if (y.current)
      return;
    y.current = !0;
    const A = f.current;
    if (!A) {
      z();
      return;
    }
    Fe.to(A, {
      opacity: 0,
      scale: 0.98,
      duration: 0.18,
      ease: "power2.out",
      onComplete: z
    });
  }, T = () => {
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.location.assign("/");
      return;
    }
    b(() => {
      window.location.assign("/");
    }, "back");
  };
  return O.useEffect(() => {
    const z = (S) => {
      switch (S.key) {
        case "ArrowLeft":
        case "ArrowUp":
        case "ArrowRight":
        case "ArrowDown": {
          S.preventDefault(), v((A) => A === "start" ? "exit" : "start");
          break;
        }
        case "Enter":
        case " ": {
          S.preventDefault(), p === "start" ? b(() => i == null ? void 0 : i(), "forward") : p === "exit" && T();
          break;
        }
        case "Escape":
        case "Backspace": {
          S.preventDefault(), c ? b(c, "back") : r && r();
          break;
        }
      }
    };
    return window.addEventListener("keydown", z), () => window.removeEventListener("keydown", z);
  }, [p, c, r, i]), /* @__PURE__ */ _.jsx(
    "div",
    {
      style: {
        flex: 1,
        width: "100%",
        minHeight: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        boxSizing: "border-box"
      },
      children: /* @__PURE__ */ _.jsx(
        "section",
        {
          ref: f,
          "aria-label": "Poker Dice Rules",
          style: {
            width: "min(600px, 100%)",
            maxHeight: "100%",
            overflowY: "auto",
            padding: "clamp(16px, 3vw, 28px)",
            borderRadius: Be.radii.lg,
            border: "1.5px solid rgba(255, 255, 255, 0.2)",
            background: "rgba(24, 24, 28, 0.88)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: Be.shadows.elevated,
            color: "#FFFFFF",
            fontFamily: Be.typography.fontFamily,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column"
          },
          children: /* @__PURE__ */ _.jsxs(
            "div",
            {
              ref: d,
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "14px"
              },
              children: [
                /* @__PURE__ */ _.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      marginTop: "12px",
                      marginBottom: "10px"
                    },
                    children: /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          width: "clamp(220px, 52vw, 310px)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ _.jsx(w6, { width: "100%", height: "auto" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                  /* @__PURE__ */ _.jsx(
                    "p",
                    {
                      style: {
                        margin: 0,
                        fontSize: "12px",
                        color: "rgba(255, 255, 255, 0.62)",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase"
                      },
                      children: "How to Play"
                    }
                  ),
                  /* @__PURE__ */ _.jsxs(
                    "ol",
                    {
                      style: {
                        margin: 0,
                        padding: "0 0 0 18px",
                        display: "block",
                        fontSize: "clamp(13px, 1.8vw, 14px)",
                        lineHeight: 1.45,
                        color: "rgba(255, 255, 255, 0.88)"
                      },
                      children: [
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Roll five dice:" }),
                          " Each die carries six poker ranks from Ace down to 9."
                        ] }),
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Hold and re-roll:" }),
                          " You get up to three rolls per round. Lock any dice you want to keep, then roll the rest."
                        ] }),
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: 0 }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Build the best hand:" }),
                          " Aim for the highest-ranking poker hand before your third roll ends."
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ _.jsxs(
                  "div",
                  {
                    style: {
                      padding: "10px 12px",
                      borderRadius: Be.radii.md,
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    },
                    children: [
                      /* @__PURE__ */ _.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "11px",
                            fontWeight: Be.typography.weights.bold,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: Be.palette.primary
                          },
                          children: "Hand Rankings (Highest to Lowest)"
                        }
                      ),
                      /* @__PURE__ */ _.jsx(
                        "div",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: "6px 12px"
                          },
                          children: O7.map(({ rank: z, example: S }, A) => /* @__PURE__ */ _.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "6px",
                                fontSize: "12px"
                              },
                              children: [
                                /* @__PURE__ */ _.jsxs("span", { style: { color: "rgba(255, 255, 255, 0.9)", whiteSpace: "nowrap" }, children: [
                                  A + 1,
                                  ". ",
                                  z
                                ] }),
                                /* @__PURE__ */ _.jsx(
                                  "span",
                                  {
                                    style: {
                                      fontFamily: Be.typography.monoFontFamily,
                                      fontSize: "11px",
                                      color: "rgba(255, 255, 255, 0.55)",
                                      whiteSpace: "nowrap"
                                    },
                                    children: S
                                  }
                                )
                              ]
                            },
                            z
                          ))
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ _.jsxs(
                  "div",
                  {
                    style: {
                      flexShrink: 0,
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "12px",
                      paddingTop: "6px"
                    },
                    children: [
                      /* @__PURE__ */ _.jsx(
                        "a",
                        {
                          ref: g,
                          href: "/",
                          target: "_self",
                          onClick: (z) => {
                            z.preventDefault(), T();
                          },
                          onMouseEnter: () => v("exit"),
                          onFocus: () => v("exit"),
                          style: {
                            flex: 1,
                            minWidth: 0,
                            maxWidth: "128px",
                            minHeight: "44px",
                            padding: "8px 20px",
                            borderRadius: "9999px",
                            border: "1.5px solid rgba(255, 255, 255, 0.22)",
                            backgroundColor: "#1E293B",
                            color: "#FFFFFF",
                            fontWeight: 800,
                            fontSize: "14px",
                            letterSpacing: "0.02em",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxSizing: "border-box",
                            cursor: "pointer",
                            outline: p === "exit" ? "2px solid #FFFFFF" : "none",
                            outlineOffset: "3px",
                            boxShadow: p === "exit" ? "0 0 0 3px rgba(255, 255, 255, 0.25), 0 4px 16px rgba(0, 0, 0, 0.45)" : "0 3px 12px rgba(0, 0, 0, 0.35)"
                          },
                          children: "Exit"
                        }
                      ),
                      /* @__PURE__ */ _.jsx(
                        Nn,
                        {
                          ref: h,
                          variant: "primary",
                          size: "md",
                          selected: p === "start",
                          label: o ? "Resume" : "Play",
                          onMouseEnter: () => v("start"),
                          onClick: () => b(() => i == null ? void 0 : i(), "forward"),
                          style: {
                            flex: 1,
                            minWidth: 0,
                            maxWidth: "128px",
                            minHeight: "44px",
                            padding: "8px 20px",
                            fontWeight: 800,
                            fontSize: "14px",
                            letterSpacing: "0.02em",
                            background: "linear-gradient(180deg, #fdfd5e 0%, #FCFF20 100%)",
                            color: "#000000",
                            outline: p === "start" ? "2px solid #FFFFFF" : "none",
                            outlineOffset: "3px",
                            boxShadow: p === "start" ? "0 0 0 3px rgba(255, 255, 255, 0.25), 0 4px 16px rgba(252, 255, 32, 0.45)" : "0 3px 12px rgba(252, 255, 32, 0.35)"
                          }
                        }
                      )
                    ]
                  }
                )
              ]
            }
          )
        }
      )
    }
  );
}
const z6 = {
  version: "1.0.0",
  description: "Modern Flash Curated Sound Effects Manifest",
  format: "m4a",
  codec: "AAC",
  totalSounds: 105,
  totalSizeBytes: 2108203,
  totalSizeFormatted: "2.01 MB",
  categories: [
    {
      id: "arcade",
      name: "Arcade",
      count: 14,
      sizeBytes: 478124,
      sizeFormatted: "466.9 KB"
    },
    {
      id: "combat",
      name: "Combat",
      count: 13,
      sizeBytes: 282608,
      sizeFormatted: "276.0 KB"
    },
    {
      id: "explosions",
      name: "Explosions",
      count: 9,
      sizeBytes: 250959,
      sizeFormatted: "245.1 KB"
    },
    {
      id: "impact",
      name: "Impact",
      count: 10,
      sizeBytes: 152079,
      sizeFormatted: "148.5 KB"
    },
    {
      id: "jingles",
      name: "Jingles",
      count: 4,
      sizeBytes: 86947,
      sizeFormatted: "84.9 KB"
    },
    {
      id: "movement",
      name: "Movement",
      count: 13,
      sizeBytes: 264765,
      sizeFormatted: "258.6 KB"
    },
    {
      id: "pickups",
      name: "Pickups",
      count: 14,
      sizeBytes: 146521,
      sizeFormatted: "143.1 KB"
    },
    {
      id: "speech",
      name: "Speech",
      count: 9,
      sizeBytes: 317184,
      sizeFormatted: "309.8 KB"
    },
    {
      id: "ui",
      name: "Ui",
      count: 19,
      sizeBytes: 129016,
      sizeFormatted: "126.0 KB"
    }
  ],
  sounds: [
    {
      id: "arcade/beep-01",
      name: "8-Bit Beep 01",
      category: "arcade",
      filename: "arcade_beep-01.m4a",
      path: "/sfx/arcade/arcade_beep-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33636,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.335,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "8bit",
        "retro"
      ]
    },
    {
      id: "arcade/beep-02",
      name: "8-Bit Beep 02",
      category: "arcade",
      filename: "arcade_beep-02.m4a",
      path: "/sfx/arcade/arcade_beep-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34188,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.568,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "tone"
      ]
    },
    {
      id: "arcade/beep-06",
      name: "8-Bit Dual Beep",
      category: "arcade",
      filename: "arcade_beep-06.m4a",
      path: "/sfx/arcade/arcade_beep-06.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33995,
      sizeFormatted: "33.2 KB",
      durationSeconds: 0.444,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "chirp"
      ]
    },
    {
      id: "arcade/beep-05",
      name: "8-Bit High Beep",
      category: "arcade",
      filename: "arcade_beep-05.m4a",
      path: "/sfx/arcade/arcade_beep-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33444,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.229,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "high"
      ]
    },
    {
      id: "arcade/kerching-01",
      name: "Cash Register 01",
      category: "arcade",
      filename: "arcade_kerching-01.m4a",
      path: "/sfx/arcade/arcade_kerching-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35649,
      sizeFormatted: "34.8 KB",
      durationSeconds: 1.253,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "money",
        "kerching",
        "bell"
      ]
    },
    {
      id: "arcade/kerching-02",
      name: "Cash Register 02",
      category: "arcade",
      filename: "arcade_kerching-02.m4a",
      path: "/sfx/arcade/arcade_kerching-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35410,
      sizeFormatted: "34.6 KB",
      durationSeconds: 1.149,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "coins"
      ]
    },
    {
      id: "arcade/kerching-03",
      name: "Cash Register 03",
      category: "arcade",
      filename: "arcade_kerching-03.m4a",
      path: "/sfx/arcade/arcade_kerching-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34930,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.965,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "chime"
      ]
    },
    {
      id: "arcade/oldschool-01",
      name: "Oldschool Chiptune 01",
      category: "arcade",
      filename: "arcade_oldschool-01.m4a",
      path: "/sfx/arcade/arcade_oldschool-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34164,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.459,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "chiptune",
        "synth"
      ]
    },
    {
      id: "arcade/oldschool-05",
      name: "Oldschool Chiptune 05",
      category: "arcade",
      filename: "arcade_oldschool-05.m4a",
      path: "/sfx/arcade/arcade_oldschool-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33520,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.252,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "arpeggio"
      ]
    },
    {
      id: "arcade/oldschool-20",
      name: "Oldschool Chiptune 20",
      category: "arcade",
      filename: "arcade_oldschool-20.m4a",
      path: "/sfx/arcade/arcade_oldschool-20.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34244,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.587,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "computer"
      ]
    },
    {
      id: "arcade/oldschool-30",
      name: "Oldschool Chiptune 30",
      category: "arcade",
      filename: "arcade_oldschool-30.m4a",
      path: "/sfx/arcade/arcade_oldschool-30.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33560,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.239,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "trill"
      ]
    },
    {
      id: "arcade/siren-loop",
      name: "Red Alert Siren",
      category: "arcade",
      filename: "arcade_siren-loop.m4a",
      path: "/sfx/arcade/arcade_siren-loop.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33748,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.391,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "siren",
        "alarm",
        "loop"
      ]
    },
    {
      id: "arcade/bell-01",
      name: "Service Bell 01",
      category: "arcade",
      filename: "arcade_bell-01.m4a",
      path: "/sfx/arcade/arcade_bell-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34187,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.597,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ring",
        "ding"
      ]
    },
    {
      id: "arcade/bell-02",
      name: "Service Bell 02",
      category: "arcade",
      filename: "arcade_bell-02.m4a",
      path: "/sfx/arcade/arcade_bell-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33449,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.213,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ding"
      ]
    },
    {
      id: "combat/gun-01",
      name: "Arcade Gun 01",
      category: "combat",
      filename: "combat_gun-01.m4a",
      path: "/sfx/combat/combat_gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33661,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.291,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "arcade",
        "shot"
      ]
    },
    {
      id: "combat/gun-02",
      name: "Arcade Gun 02",
      category: "combat",
      filename: "combat_gun-02.m4a",
      path: "/sfx/combat/combat_gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33716,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.364,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "fire"
      ]
    },
    {
      id: "combat/blaster-01",
      name: "Blaster Shot 01",
      category: "combat",
      filename: "combat_blaster-01.m4a",
      path: "/sfx/combat/combat_blaster-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7039,
      sizeFormatted: "6.9 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "plasma"
      ]
    },
    {
      id: "combat/blaster-02",
      name: "Blaster Shot 02",
      category: "combat",
      filename: "combat_blaster-02.m4a",
      path: "/sfx/combat/combat_blaster-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7405,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.211,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "rapid"
      ]
    },
    {
      id: "combat/laser-01",
      name: "Laser Blast 01",
      category: "combat",
      filename: "combat_laser-01.m4a",
      path: "/sfx/combat/combat_laser-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7640,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "scifi"
      ]
    },
    {
      id: "combat/laser-02",
      name: "Laser Blast 02",
      category: "combat",
      filename: "combat_laser-02.m4a",
      path: "/sfx/combat/combat_laser-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8235,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "retro"
      ]
    },
    {
      id: "combat/laser-03",
      name: "Laser Blast 03",
      category: "combat",
      filename: "combat_laser-03.m4a",
      path: "/sfx/combat/combat_laser-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7204,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.164,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "beam"
      ]
    },
    {
      id: "combat/laser-04",
      name: "Laser Blast 04",
      category: "combat",
      filename: "combat_laser-04.m4a",
      path: "/sfx/combat/combat_laser-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7646,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.204,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "heavy"
      ]
    },
    {
      id: "combat/scifi-gun-01",
      name: "Sci-Fi Gun 01",
      category: "combat",
      filename: "combat_scifi-gun-01.m4a",
      path: "/sfx/combat/combat_scifi-gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34899,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.951,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "plasma"
      ]
    },
    {
      id: "combat/scifi-gun-02",
      name: "Sci-Fi Gun 02",
      category: "combat",
      filename: "combat_scifi-gun-02.m4a",
      path: "/sfx/combat/combat_scifi-gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33775,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.372,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "pulse"
      ]
    },
    {
      id: "combat/scifi-gun-03",
      name: "Sci-Fi Gun 03",
      category: "combat",
      filename: "combat_scifi-gun-03.m4a",
      path: "/sfx/combat/combat_scifi-gun-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33780,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.338,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun"
      ]
    },
    {
      id: "combat/scifi-gun-04",
      name: "Sci-Fi Gun 04",
      category: "combat",
      filename: "combat_scifi-gun-04.m4a",
      path: "/sfx/combat/combat_scifi-gun-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33798,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.383,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "zap"
      ]
    },
    {
      id: "combat/reload-01",
      name: "Weapon Reload",
      category: "combat",
      filename: "combat_reload-01.m4a",
      path: "/sfx/combat/combat_reload-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33810,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.332,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "reload",
        "ammo",
        "mechanical"
      ]
    },
    {
      id: "explosions/arcade-01",
      name: "Arcade Explosion 01",
      category: "explosions",
      filename: "explosions_arcade-01.m4a",
      path: "/sfx/explosions/explosions_arcade-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.651,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "retro",
        "boom"
      ]
    },
    {
      id: "explosions/arcade-02",
      name: "Arcade Explosion 02",
      category: "explosions",
      filename: "explosions_arcade-02.m4a",
      path: "/sfx/explosions/explosions_arcade-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.689,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "blast"
      ]
    },
    {
      id: "explosions/arcade-03",
      name: "Arcade Explosion 03",
      category: "explosions",
      filename: "explosions_arcade-03.m4a",
      path: "/sfx/explosions/explosions_arcade-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35979,
      sizeFormatted: "35.1 KB",
      durationSeconds: 1.489,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "rumble"
      ]
    },
    {
      id: "explosions/arcade-04",
      name: "Arcade Explosion 04",
      category: "explosions",
      filename: "explosions_arcade-04.m4a",
      path: "/sfx/explosions/explosions_arcade-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36601,
      sizeFormatted: "35.7 KB",
      durationSeconds: 1.803,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "shatter"
      ]
    },
    {
      id: "explosions/bomb-01",
      name: "Bomb Detonation 01",
      category: "explosions",
      filename: "explosions_bomb-01.m4a",
      path: "/sfx/explosions/explosions_bomb-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36348,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.696,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "bomb",
        "shockwave"
      ]
    },
    {
      id: "explosions/large-01",
      name: "Large Explosion 01",
      category: "explosions",
      filename: "explosions_large-01.m4a",
      path: "/sfx/explosions/explosions_large-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 23975,
      sizeFormatted: "23.4 KB",
      durationSeconds: 1.657,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "boom",
        "detonation"
      ]
    },
    {
      id: "explosions/large-02",
      name: "Large Explosion 02",
      category: "explosions",
      filename: "explosions_large-02.m4a",
      path: "/sfx/explosions/explosions_large-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 24732,
      sizeFormatted: "24.2 KB",
      durationSeconds: 1.658,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "heavy"
      ]
    },
    {
      id: "explosions/small-01",
      name: "Small Explosion 01",
      category: "explosions",
      filename: "explosions_small-01.m4a",
      path: "/sfx/explosions/explosions_small-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10269,
      sizeFormatted: "10.0 KB",
      durationSeconds: 0.47,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "pop",
        "blast"
      ]
    },
    {
      id: "explosions/small-02",
      name: "Small Explosion 02",
      category: "explosions",
      filename: "explosions_small-02.m4a",
      path: "/sfx/explosions/explosions_small-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10409,
      sizeFormatted: "10.2 KB",
      durationSeconds: 0.476,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "burst"
      ]
    },
    {
      id: "impact/impact-01",
      name: "Arcade Impact 01",
      category: "impact",
      filename: "impact_impact-01.m4a",
      path: "/sfx/impact/impact_impact-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33564,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.281,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "crash",
        "collision"
      ]
    },
    {
      id: "impact/impact-02",
      name: "Arcade Impact 02",
      category: "impact",
      filename: "impact_impact-02.m4a",
      path: "/sfx/impact/impact_impact-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33386,
      sizeFormatted: "32.6 KB",
      durationSeconds: 0.18,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "heavy",
        "slam"
      ]
    },
    {
      id: "impact/impact-03",
      name: "Arcade Impact 03",
      category: "impact",
      filename: "impact_impact-03.m4a",
      path: "/sfx/impact/impact_impact-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33500,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.221,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "smack"
      ]
    },
    {
      id: "impact/enemy-01",
      name: "Enemy Hit 01",
      category: "impact",
      filename: "impact_enemy-01.m4a",
      path: "/sfx/impact/impact_enemy-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6158,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.098,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "enemy",
        "strike"
      ]
    },
    {
      id: "impact/hurt-01",
      name: "Hurt Damage 01",
      category: "impact",
      filename: "impact_hurt-01.m4a",
      path: "/sfx/impact/impact_hurt-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8893,
      sizeFormatted: "8.7 KB",
      durationSeconds: 0.263,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "damage"
      ]
    },
    {
      id: "impact/hurt-02",
      name: "Hurt Damage 02",
      category: "impact",
      filename: "impact_hurt-02.m4a",
      path: "/sfx/impact/impact_hurt-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8531,
      sizeFormatted: "8.3 KB",
      durationSeconds: 0.241,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "groan"
      ]
    },
    {
      id: "impact/swing-01",
      name: "Melee Swing 01",
      category: "impact",
      filename: "impact_swing-01.m4a",
      path: "/sfx/impact/impact_swing-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7436,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.174,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "swing",
        "whoosh",
        "melee"
      ]
    },
    {
      id: "impact/punch-01",
      name: "Punch Hit 01",
      category: "impact",
      filename: "impact_punch-01.m4a",
      path: "/sfx/impact/impact_punch-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6089,
      sizeFormatted: "5.9 KB",
      durationSeconds: 0.123,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "strike",
        "hit"
      ]
    },
    {
      id: "impact/punch-02",
      name: "Punch Hit 02",
      category: "impact",
      filename: "impact_punch-02.m4a",
      path: "/sfx/impact/impact_punch-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6198,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.124,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "thud"
      ]
    },
    {
      id: "impact/block-01",
      name: "Shield Block 01",
      category: "impact",
      filename: "impact_block-01.m4a",
      path: "/sfx/impact/impact_block-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8324,
      sizeFormatted: "8.1 KB",
      durationSeconds: 0.324,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "block",
        "shield",
        "parry"
      ]
    },
    {
      id: "jingles/gameover",
      name: "Game Over Lament",
      category: "jingles",
      filename: "jingles_gameover.m4a",
      path: "/sfx/jingles/jingles_gameover.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 26164,
      sizeFormatted: "25.6 KB",
      durationSeconds: 1.666,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "gameover",
        "loss",
        "defeat"
      ]
    },
    {
      id: "jingles/start",
      name: "Game Start Fanfare",
      category: "jingles",
      filename: "jingles_start.m4a",
      path: "/sfx/jingles/jingles_start.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 19129,
      sizeFormatted: "18.7 KB",
      durationSeconds: 1.429,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "start",
        "begin",
        "fanfare"
      ]
    },
    {
      id: "jingles/levelup",
      name: "Level Up Chime",
      category: "jingles",
      filename: "jingles_levelup.m4a",
      path: "/sfx/jingles/jingles_levelup.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 18997,
      sizeFormatted: "18.6 KB",
      durationSeconds: 1.189,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "levelup",
        "upgrade",
        "success"
      ]
    },
    {
      id: "jingles/win",
      name: "Victory Jingle",
      category: "jingles",
      filename: "jingles_win.m4a",
      path: "/sfx/jingles/jingles_win.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 22657,
      sizeFormatted: "22.1 KB",
      durationSeconds: 1.444,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "win",
        "victory",
        "triumph"
      ]
    },
    {
      id: "movement/double-jump-01",
      name: "Double Jump 01",
      category: "movement",
      filename: "movement_double-jump-01.m4a",
      path: "/sfx/movement/movement_double-jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7289,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "double"
      ]
    },
    {
      id: "movement/rev-01",
      name: "Engine Rev 01",
      category: "movement",
      filename: "movement_rev-01.m4a",
      path: "/sfx/movement/movement_rev-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34686,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.806,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "engine",
        "rev",
        "motor"
      ]
    },
    {
      id: "movement/land-01",
      name: "Feet Landing 01",
      category: "movement",
      filename: "movement_land-01.m4a",
      path: "/sfx/movement/movement_land-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5478,
      sizeFormatted: "5.3 KB",
      durationSeconds: 0.093,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "land",
        "feet",
        "ground"
      ]
    },
    {
      id: "movement/jump-01",
      name: "Jump 01",
      category: "movement",
      filename: "movement_jump-01.m4a",
      path: "/sfx/movement/movement_jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6787,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "hop"
      ]
    },
    {
      id: "movement/jump-02",
      name: "Jump 02",
      category: "movement",
      filename: "movement_jump-02.m4a",
      path: "/sfx/movement/movement_jump-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6991,
      sizeFormatted: "6.8 KB",
      durationSeconds: 0.162,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "leap"
      ]
    },
    {
      id: "movement/jump-03",
      name: "Jump 03",
      category: "movement",
      filename: "movement_jump-03.m4a",
      path: "/sfx/movement/movement_jump-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7644,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.215,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "air"
      ]
    },
    {
      id: "movement/slide-01",
      name: "Slide 01",
      category: "movement",
      filename: "movement_slide-01.m4a",
      path: "/sfx/movement/movement_slide-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 39766,
      sizeFormatted: "38.8 KB",
      durationSeconds: 3.396,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "slide",
        "glide"
      ]
    },
    {
      id: "movement/spring-01",
      name: "Spring Bounce 01",
      category: "movement",
      filename: "movement_spring-01.m4a",
      path: "/sfx/movement/movement_spring-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11052,
      sizeFormatted: "10.8 KB",
      durationSeconds: 0.434,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce",
        "boing"
      ]
    },
    {
      id: "movement/spring-02",
      name: "Spring Bounce 02",
      category: "movement",
      filename: "movement_spring-02.m4a",
      path: "/sfx/movement/movement_spring-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9062,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.355,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce"
      ]
    },
    {
      id: "movement/swipe-01",
      name: "Swipe Whoosh 01",
      category: "movement",
      filename: "movement_swipe-01.m4a",
      path: "/sfx/movement/movement_swipe-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33570,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.259,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "transition"
      ]
    },
    {
      id: "movement/swipe-02",
      name: "Swipe Whoosh 02",
      category: "movement",
      filename: "movement_swipe-02.m4a",
      path: "/sfx/movement/movement_swipe-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33746,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.327,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "fast"
      ]
    },
    {
      id: "movement/swipe-03",
      name: "Swipe Whoosh 03",
      category: "movement",
      filename: "movement_swipe-03.m4a",
      path: "/sfx/movement/movement_swipe-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33745,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.359,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "deep"
      ]
    },
    {
      id: "movement/skid-01",
      name: "Tire Skid 01",
      category: "movement",
      filename: "movement_skid-01.m4a",
      path: "/sfx/movement/movement_skid-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34949,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.916,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "skid",
        "screech",
        "friction"
      ]
    },
    {
      id: "pickups/coin-01",
      name: "Coin Pickup 01",
      category: "pickups",
      filename: "pickups_coin-01.m4a",
      path: "/sfx/pickups/pickups_coin-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7509,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.342,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-02",
      name: "Coin Pickup 02",
      category: "pickups",
      filename: "pickups_coin-02.m4a",
      path: "/sfx/pickups/pickups_coin-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7887,
      sizeFormatted: "7.7 KB",
      durationSeconds: 0.306,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-03",
      name: "Coin Pickup 03",
      category: "pickups",
      filename: "pickups_coin-03.m4a",
      path: "/sfx/pickups/pickups_coin-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10382,
      sizeFormatted: "10.1 KB",
      durationSeconds: 0.601,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-04",
      name: "Coin Pickup 04",
      category: "pickups",
      filename: "pickups_coin-04.m4a",
      path: "/sfx/pickups/pickups_coin-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7325,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.303,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/gem-01",
      name: "Gem Pickup 01",
      category: "pickups",
      filename: "pickups_gem-01.m4a",
      path: "/sfx/pickups/pickups_gem-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 12836,
      sizeFormatted: "12.5 KB",
      durationSeconds: 0.785,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "sparkle"
      ]
    },
    {
      id: "pickups/gem-02",
      name: "Gem Pickup 02",
      category: "pickups",
      filename: "pickups_gem-02.m4a",
      path: "/sfx/pickups/pickups_gem-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11670,
      sizeFormatted: "11.4 KB",
      durationSeconds: 0.681,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal"
      ]
    },
    {
      id: "pickups/gem-03",
      name: "Gem Pickup 03",
      category: "pickups",
      filename: "pickups_gem-03.m4a",
      path: "/sfx/pickups/pickups_gem-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11936,
      sizeFormatted: "11.7 KB",
      durationSeconds: 0.743,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "rare"
      ]
    },
    {
      id: "pickups/health-01",
      name: "Health Pickup 01",
      category: "pickups",
      filename: "pickups_health-01.m4a",
      path: "/sfx/pickups/pickups_health-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 13887,
      sizeFormatted: "13.6 KB",
      durationSeconds: 0.899,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal",
        "heart"
      ]
    },
    {
      id: "pickups/health-02",
      name: "Health Pickup 02",
      category: "pickups",
      filename: "pickups_health-02.m4a",
      path: "/sfx/pickups/pickups_health-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9757,
      sizeFormatted: "9.5 KB",
      durationSeconds: 0.552,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal"
      ]
    },
    {
      id: "pickups/key-01",
      name: "Key Pickup 01",
      category: "pickups",
      filename: "pickups_key-01.m4a",
      path: "/sfx/pickups/pickups_key-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11545,
      sizeFormatted: "11.3 KB",
      durationSeconds: 0.716,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "unlock"
      ]
    },
    {
      id: "pickups/key-02",
      name: "Key Pickup 02",
      category: "pickups",
      filename: "pickups_key-02.m4a",
      path: "/sfx/pickups/pickups_key-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8209,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.407,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "secret"
      ]
    },
    {
      id: "pickups/key-03",
      name: "Key Pickup 03",
      category: "pickups",
      filename: "pickups_key-03.m4a",
      path: "/sfx/pickups/pickups_key-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7278,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.234,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "dungeon"
      ]
    },
    {
      id: "pickups/powerup-01",
      name: "Powerup 01",
      category: "pickups",
      filename: "pickups_powerup-01.m4a",
      path: "/sfx/pickups/pickups_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11837,
      sizeFormatted: "11.6 KB",
      durationSeconds: 0.562,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "boost"
      ]
    },
    {
      id: "pickups/powerup-02",
      name: "Powerup 02",
      category: "pickups",
      filename: "pickups_powerup-02.m4a",
      path: "/sfx/pickups/pickups_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 14463,
      sizeFormatted: "14.1 KB",
      durationSeconds: 0.612,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "upgrade"
      ]
    },
    {
      id: "speech/bonus-01",
      name: 'Voice: "Bonus 01"',
      category: "speech",
      filename: "speech_bonus-01.m4a",
      path: "/sfx/speech/speech_bonus-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34607,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.718,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus",
        "reward"
      ]
    },
    {
      id: "speech/bonus-02",
      name: 'Voice: "Bonus 02"',
      category: "speech",
      filename: "speech_bonus-02.m4a",
      path: "/sfx/speech/speech_bonus-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35087,
      sizeFormatted: "34.3 KB",
      durationSeconds: 0.919,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus"
      ]
    },
    {
      id: "speech/game-over-01",
      name: 'Voice: "Game Over 01"',
      category: "speech",
      filename: "speech_game-over-01.m4a",
      path: "/sfx/speech/speech_game-over-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36112,
      sizeFormatted: "35.3 KB",
      durationSeconds: 1.503,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover",
        "end"
      ]
    },
    {
      id: "speech/game-over-02",
      name: 'Voice: "Game Over 02"',
      category: "speech",
      filename: "speech_game-over-02.m4a",
      path: "/sfx/speech/speech_game-over-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 37026,
      sizeFormatted: "36.2 KB",
      durationSeconds: 1.985,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover"
      ]
    },
    {
      id: "speech/get-ready-01",
      name: 'Voice: "Get Ready 01"',
      category: "speech",
      filename: "speech_get-ready-01.m4a",
      path: "/sfx/speech/speech_get-ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34734,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.831,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready",
        "start"
      ]
    },
    {
      id: "speech/get-ready-02",
      name: 'Voice: "Get Ready 02"',
      category: "speech",
      filename: "speech_get-ready-02.m4a",
      path: "/sfx/speech/speech_get-ready-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35369,
      sizeFormatted: "34.5 KB",
      durationSeconds: 1.047,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "speech/powerup-01",
      name: 'Voice: "Power Up 01"',
      category: "speech",
      filename: "speech_powerup-01.m4a",
      path: "/sfx/speech/speech_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34608,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.713,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/powerup-02",
      name: 'Voice: "Power Up 02"',
      category: "speech",
      filename: "speech_powerup-02.m4a",
      path: "/sfx/speech/speech_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35023,
      sizeFormatted: "34.2 KB",
      durationSeconds: 0.945,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/ready-01",
      name: 'Voice: "Ready 01"',
      category: "speech",
      filename: "speech_ready-01.m4a",
      path: "/sfx/speech/speech_ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34618,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.582,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "ui/cancel-01",
      name: "Cancel 01",
      category: "ui",
      filename: "ui_cancel-01.m4a",
      path: "/sfx/ui/ui_cancel-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6670,
      sizeFormatted: "6.5 KB",
      durationSeconds: 0.18,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "dismiss"
      ]
    },
    {
      id: "ui/cancel-02",
      name: "Cancel 02",
      category: "ui",
      filename: "ui_cancel-02.m4a",
      path: "/sfx/ui/ui_cancel-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7217,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.222,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "drop"
      ]
    },
    {
      id: "ui/cancel-03",
      name: "Cancel 03",
      category: "ui",
      filename: "ui_cancel-03.m4a",
      path: "/sfx/ui/ui_cancel-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6710,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back"
      ]
    },
    {
      id: "ui/click-01",
      name: "Click 01",
      category: "ui",
      filename: "ui_click-01.m4a",
      path: "/sfx/ui/ui_click-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5142,
      sizeFormatted: "5.0 KB",
      durationSeconds: 0.037,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tap"
      ]
    },
    {
      id: "ui/click-02",
      name: "Click 02",
      category: "ui",
      filename: "ui_click-02.m4a",
      path: "/sfx/ui/ui_click-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5274,
      sizeFormatted: "5.2 KB",
      durationSeconds: 0.055,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "soft"
      ]
    },
    {
      id: "ui/click-03",
      name: "Click 03",
      category: "ui",
      filename: "ui_click-03.m4a",
      path: "/sfx/ui/ui_click-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4831,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.031,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tick"
      ]
    },
    {
      id: "ui/confirm-01",
      name: "Confirm 01",
      category: "ui",
      filename: "ui_confirm-01.m4a",
      path: "/sfx/ui/ui_confirm-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9055,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.493,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "success"
      ]
    },
    {
      id: "ui/confirm-02",
      name: "Confirm 02",
      category: "ui",
      filename: "ui_confirm-02.m4a",
      path: "/sfx/ui/ui_confirm-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9584,
      sizeFormatted: "9.4 KB",
      durationSeconds: 0.435,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "bell"
      ]
    },
    {
      id: "ui/confirm-03",
      name: "Confirm 03",
      category: "ui",
      filename: "ui_confirm-03.m4a",
      path: "/sfx/ui/ui_confirm-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7180,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.279,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "chime"
      ]
    },
    {
      id: "ui/error-01",
      name: "Error 01",
      category: "ui",
      filename: "ui_error-01.m4a",
      path: "/sfx/ui/ui_error-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7287,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.245,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "alert",
        "deny"
      ]
    },
    {
      id: "ui/error-02",
      name: "Error 02",
      category: "ui",
      filename: "ui_error-02.m4a",
      path: "/sfx/ui/ui_error-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7375,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "warning",
        "buzz"
      ]
    },
    {
      id: "ui/hover-01",
      name: "Hover 01",
      category: "ui",
      filename: "ui_hover-01.m4a",
      path: "/sfx/ui/ui_hover-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4860,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.041,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus"
      ]
    },
    {
      id: "ui/hover-02",
      name: "Hover 02",
      category: "ui",
      filename: "ui_hover-02.m4a",
      path: "/sfx/ui/ui_hover-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4885,
      sizeFormatted: "4.8 KB",
      durationSeconds: 0.057,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus",
        "subtle"
      ]
    },
    {
      id: "ui/close-01",
      name: "Menu Close 01",
      category: "ui",
      filename: "ui_close-01.m4a",
      path: "/sfx/ui/ui_close-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6565,
      sizeFormatted: "6.4 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "modal",
        "dismiss"
      ]
    },
    {
      id: "ui/close-02",
      name: "Menu Close 02",
      category: "ui",
      filename: "ui_close-02.m4a",
      path: "/sfx/ui/ui_close-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8667,
      sizeFormatted: "8.5 KB",
      durationSeconds: 0.377,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "drawer"
      ]
    },
    {
      id: "ui/open-01",
      name: "Menu Open 01",
      category: "ui",
      filename: "ui_open-01.m4a",
      path: "/sfx/ui/ui_open-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6708,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "modal",
        "dialog"
      ]
    },
    {
      id: "ui/open-02",
      name: "Menu Open 02",
      category: "ui",
      filename: "ui_open-02.m4a",
      path: "/sfx/ui/ui_open-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8631,
      sizeFormatted: "8.4 KB",
      durationSeconds: 0.374,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "drawer",
        "pop"
      ]
    },
    {
      id: "ui/toggle-off",
      name: "Toggle Off",
      category: "ui",
      filename: "ui_toggle-off.m4a",
      path: "/sfx/ui/ui_toggle-off.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6216,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "off"
      ]
    },
    {
      id: "ui/toggle-on",
      name: "Toggle On",
      category: "ui",
      filename: "ui_toggle-on.m4a",
      path: "/sfx/ui/ui_toggle-on.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6159,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "on"
      ]
    }
  ]
}, _u = Object.fromEntries(
  z6.sounds.map((c) => [c.id, c])
);
let Jt = null, Ru = null, Tu = !0;
function L7() {
  if (typeof window > "u") return null;
  if (!Jt) {
    const c = window.AudioContext || window.webkitAudioContext;
    if (c) {
      Jt = new c();
      const i = Jt.createDynamicsCompressor();
      i.threshold.setValueAtTime(-10, Jt.currentTime), i.knee.setValueAtTime(8, Jt.currentTime), i.ratio.setValueAtTime(4, Jt.currentTime), i.attack.setValueAtTime(3e-3, Jt.currentTime), i.release.setValueAtTime(0.2, Jt.currentTime), i.connect(Jt.destination), Ru = Jt.createGain(), Ru.gain.setValueAtTime(Tu ? 0 : 0.8, Jt.currentTime), Ru.connect(i);
    }
  }
  return Jt && Jt.state === "suspended" && Jt.resume().catch(() => {
  }), Jt;
}
function y5(c) {
  return Tu = c, Ru && Jt && Ru.gain.setValueAtTime(Tu ? 0 : 0.8, Jt.currentTime), Tu || L7(), Tu;
}
const v5 = "modern_flash_sound_muted";
class D7 {
  constructor() {
    $n(this, "audioCtx", null);
    $n(this, "masterGain", null);
    $n(this, "compressor", null);
    $n(this, "bufferCache", /* @__PURE__ */ new Map());
    $n(this, "pendingFetches", /* @__PURE__ */ new Map());
    $n(this, "activeInstances", /* @__PURE__ */ new Set());
    $n(this, "categoryGains", /* @__PURE__ */ new Map());
    $n(this, "masterVolume", 0.8);
    $n(this, "basePath", "");
    $n(this, "muted", !1);
    $n(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(v5) === "true" && (this.muted = !0, y5(!0));
      } catch {
      }
      const i = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", i), window.removeEventListener("keydown", i);
      };
      window.addEventListener("pointerdown", i, { once: !0 }), window.addEventListener("keydown", i, { once: !0 }), window.addEventListener("modern-flash:mute-change", (l) => {
        const r = l.detail;
        typeof (r == null ? void 0 : r.muted) == "boolean" && r.muted !== this.muted && this.setMuted(r.muted);
      });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(i) {
    this.basePath = i.endsWith("/") ? i.slice(0, -1) : i;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const i = window.AudioContext || window.webkitAudioContext;
      if (i) {
        this.audioCtx = new i(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
        const l = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(l, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(i) {
    const l = this.getAudioContext();
    if (!l || !this.masterGain) return null;
    if (!this.categoryGains.has(i)) {
      const r = l.createGain();
      r.gain.setValueAtTime(1, l.currentTime), r.connect(this.masterGain), this.categoryGains.set(i, r);
    }
    return this.categoryGains.get(i) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(i) {
    const l = _u[i];
    if (!l)
      return console.warn(`[Modern Flash Sound] Sound id "${i}" not found in catalog.`), null;
    if (this.bufferCache.has(l.path))
      return this.bufferCache.get(l.path);
    if (this.pendingFetches.has(l.path))
      return this.pendingFetches.get(l.path);
    const r = (async () => {
      try {
        const o = this.getAudioContext();
        if (!o) return null;
        const f = this.basePath ? `${this.basePath}${l.path}` : l.path, d = await fetch(f);
        if (!d.ok)
          throw new Error(`HTTP ${d.status} loading ${f}`);
        const h = await d.arrayBuffer(), g = await o.decodeAudioData(h);
        return this.bufferCache.set(l.path, g), g;
      } catch (o) {
        return console.warn(`[Modern Flash Sound] Failed to load "${l.path}":`, o), null;
      } finally {
        this.pendingFetches.delete(l.path);
      }
    })();
    return this.pendingFetches.set(l.path, r), r;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(i) {
    const l = Object.keys(_u).filter(
      (r) => _u[r].category === i
    );
    await Promise.all(l.map((r) => this.loadSound(r)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(i, l = {}) {
    const r = this.getAudioContext();
    if (!r || this.isMuted()) return null;
    const o = await this.loadSound(i);
    if (!o) return null;
    const f = _u[i], d = this.getCategoryGain(f.category);
    if (!d) return null;
    const h = r.currentTime, g = r.createBufferSource();
    g.buffer = o, g.loop = l.loop ?? !1, l.playbackRate !== void 0 && g.playbackRate.setValueAtTime(l.playbackRate, h);
    const y = r.createGain(), p = Math.max(0, Math.min(1, l.volume ?? 1));
    y.gain.setValueAtTime(p, h);
    let v;
    l.pan !== void 0 && typeof r.createStereoPanner == "function" ? (v = r.createStereoPanner(), v.pan.setValueAtTime(Math.max(-1, Math.min(1, l.pan)), h), g.connect(y), y.connect(v), v.connect(d)) : (g.connect(y), y.connect(d));
    const b = {
      source: g,
      gainNode: y,
      pannerNode: v,
      stop: () => {
        try {
          g.stop(), g.disconnect();
        } catch {
        }
        this.activeInstances.delete(b);
      }
    };
    return g.onended = () => {
      var T;
      this.activeInstances.delete(b), (T = l.onEnded) == null || T.call(l);
    }, this.activeInstances.add(b), g.start(h, Math.max(0, l.offset ?? 0)), b;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const i of Array.from(this.activeInstances))
      i.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(i) {
    this.masterVolume = Math.max(0, Math.min(1, i)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(i) {
    if (this.muted = i, y5(i), typeof window < "u")
      try {
        window.localStorage.setItem(v5, String(i));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(i ? 0 : this.masterVolume, this.audioCtx.currentTime), i || this.getAudioContext(), this.muteListeners.forEach((l) => l(i)), i;
  }
  subscribeMuteChange(i) {
    return this.muteListeners.add(i), () => {
      this.muteListeners.delete(i);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const i = !this.isMuted();
    return this.setMuted(i);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(i, l) {
    const r = this.getCategoryGain(i);
    r && this.audioCtx && r.gain.setValueAtTime(Math.max(0, Math.min(1, l)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return z6;
  }
  getCatalog() {
    return _u;
  }
}
const N7 = new D7();
function Ct(c, i) {
  return N7.play(c, i);
}
const _5 = [
  "#FCFF20",
  // Flash Gold
  "#22C55E",
  // Emerald Victory
  "#38BDF8",
  // Sky Cyan
  "#EC4899",
  // Hot Pink
  "#F59E0B",
  // Amber Gold
  "#A855F7",
  // Royal Purple
  "#FFFFFF"
  // Crisp White
], k7 = ({
  active: c,
  count: i = 110,
  durationMs: l = 3600
}) => {
  const r = O.useRef(null), o = O.useRef(null);
  return O.useEffect(() => {
    if (!c) {
      o.current !== null && (cancelAnimationFrame(o.current), o.current = null);
      const z = r.current;
      if (z) {
        const S = z.getContext("2d");
        S && S.clearRect(0, 0, z.width, z.height);
      }
      return;
    }
    const f = r.current;
    if (!f) return;
    const d = f.getContext("2d");
    if (!d) return;
    const h = window.devicePixelRatio || 1, g = f.getBoundingClientRect(), y = g.width || window.innerWidth, p = g.height || window.innerHeight;
    f.width = y * h, f.height = p * h, d.scale(h, h);
    const v = performance.now(), b = Array.from({ length: i }, () => {
      const z = Math.PI * 0.15 + Math.random() * Math.PI * 0.7, S = 6 + Math.random() * 14, A = Math.random(), k = A < 0.6 ? "rect" : A < 0.85 ? "ribbon" : "circle";
      return {
        x: y * 0.5 + (Math.random() - 0.5) * (y * 0.4),
        y: p * 0.25 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 12 + Math.cos(z) * S * 0.4,
        vy: -Math.sin(z) * S,
        w: k === "ribbon" ? 6 + Math.random() * 6 : 8 + Math.random() * 6,
        h: k === "ribbon" ? 14 + Math.random() * 12 : 8 + Math.random() * 6,
        colour: _5[Math.floor(Math.random() * _5.length)],
        rotationX: Math.random() * Math.PI * 2,
        rotationY: Math.random() * Math.PI * 2,
        rotationZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 0.2,
        vRotY: (Math.random() - 0.5) * 0.2,
        vRotZ: (Math.random() - 0.5) * 0.1,
        opacity: 1,
        shape: k
      };
    }), T = (z) => {
      const S = z - v, A = Math.min(1, S / l);
      d.clearRect(0, 0, y, p);
      let k = 0;
      for (let F = 0; F < b.length; F += 1) {
        const D = b[F];
        if (D.x += D.vx, D.y += D.vy, D.vy += 0.32, D.vx *= 0.985, D.vy *= 0.99, D.rotationX += D.vRotX, D.rotationY += D.vRotY, D.rotationZ += D.vRotZ, A > 0.65 && (D.opacity = Math.max(0, 1 - (A - 0.65) / 0.35)), D.y < p + 40 && D.opacity > 0.01) {
          k += 1, d.save(), d.translate(D.x, D.y), d.rotate(D.rotationZ);
          const G = Math.cos(D.rotationY), Q = Math.cos(D.rotationX);
          d.scale(G, Q), d.globalAlpha = D.opacity, d.fillStyle = D.colour, D.shape === "circle" ? (d.beginPath(), d.arc(0, 0, D.w * 0.5, 0, Math.PI * 2), d.fill()) : d.fillRect(-D.w * 0.5, -D.h * 0.5, D.w, D.h), d.restore();
        }
      }
      k > 0 && A < 1 ? o.current = requestAnimationFrame(T) : (d.clearRect(0, 0, y, p), o.current = null);
    };
    return o.current = requestAnimationFrame(T), () => {
      o.current !== null && (cancelAnimationFrame(o.current), o.current = null);
    };
  }, [c, i, l]), /* @__PURE__ */ _.jsx(
    "canvas",
    {
      ref: r,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 60
      }
    }
  );
};
function F7({
  momentum: c,
  isKnockout: i,
  winner: l,
  p1Wins: r,
  p2Wins: o,
  roundNumber: f,
  onExit: d
}) {
  const h = O.useRef(null), g = Math.max(-2, Math.min(2, c)), y = Math.round((g + 2) / 4 * 100);
  return O.useEffect(() => {
    h.current && Fe.fromTo(
      h.current,
      { x: c > 0 ? 6 : c < 0 ? -6 : 0, scale: 1.02 },
      { x: 0, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.4)" }
    );
  }, [c, i]), /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: h,
      role: "meter",
      "aria-valuenow": g,
      "aria-valuemin": -2,
      "aria-valuemax": 2,
      "aria-label": "Knockout Tug of War Momentum",
      style: {
        width: "100%",
        maxWidth: "320px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ _.jsxs(
          "div",
          {
            style: {
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 4px",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif"
            },
            children: [
              /* @__PURE__ */ _.jsx(
                "span",
                {
                  style: {
                    color: "#FCFF20",
                    textShadow: g > 0 ? "0 0 10px rgba(252, 255, 32, 0.8)" : "none"
                  },
                  children: "You"
                }
              ),
              /* @__PURE__ */ _.jsx(
                "span",
                {
                  style: {
                    color: "#38BDF8",
                    textShadow: g < 0 ? "0 0 10px rgba(56, 189, 248, 0.8)" : "none"
                  },
                  children: "Computer"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "div",
          {
            style: {
              width: "100%",
              height: "16px",
              background: "#0F1117",
              border: "2px solid #27272A",
              borderRadius: "4px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.5)"
            },
            children: [
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    width: `${y}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #CA8A04 0%, #FCFF20 100%)",
                    boxShadow: g > 0 ? "0 0 12px rgba(252, 255, 32, 0.6)" : "none",
                    transition: "width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    height: "100%",
                    background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
                    boxShadow: g < 0 ? "0 0 12px rgba(56, 189, 248, 0.6)" : "none",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    pointerEvents: "none"
                  },
                  children: Array.from({ length: 3 }).map((p, v) => /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      style: {
                        borderRight: v === 1 ? "2px solid #FFFFFF" : "1px solid rgba(0, 0, 0, 0.5)",
                        height: "100%",
                        opacity: v === 1 ? 0.9 : 0.45
                      }
                    },
                    v
                  ))
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: `${y}%`,
                    width: "4px",
                    height: "100%",
                    background: "#FFFFFF",
                    boxShadow: "0 0 8px #FFFFFF",
                    transform: "translateX(-50%)",
                    transition: "left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    pointerEvents: "none"
                  }
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const E1 = {
  blueberry1: "#3858e9",
  deepBlueberry: "#213fd4",
  darkBlueberry: "#0828bb"
};
function A6() {
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        background: `radial-gradient(ellipse 95% 90% at 50% 50%, ${E1.blueberry1} 0%, ${E1.deepBlueberry} 48%, ${E1.darkBlueberry} 100%)`,
        boxShadow: "inset 0 0 120px rgba(8, 40, 187, 0.72), inset 0 0 40px rgba(8, 40, 187, 0.85), inset 0 0 0 4px rgba(8, 40, 187, 0.9), inset 0 0 0 6px rgba(199, 209, 255, 0.16)"
      },
      children: [
        /* @__PURE__ */ _.jsxs(
          "svg",
          {
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: 0.14,
              mixBlendMode: "overlay"
            },
            children: [
              /* @__PURE__ */ _.jsxs("filter", { id: "pokerBaizeNoise", children: [
                /* @__PURE__ */ _.jsx(
                  "feTurbulence",
                  {
                    type: "fractalNoise",
                    baseFrequency: "0.75",
                    numOctaves: "3",
                    stitchTiles: "stitch"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "feColorMatrix",
                  {
                    type: "matrix",
                    values: "0 0 0 0 0.22   0 0 0 0 0.35   0 0 0 0 0.91   0 0 0 0.6 0"
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsx("rect", { width: "100%", height: "100%", filter: "url(#pokerBaizeNoise)" })
            ]
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "25%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80%",
              height: "65%",
              background: "radial-gradient(ellipse at center, rgba(199, 209, 255, 0.22) 0%, rgba(56, 88, 233, 0.12) 55%, transparent 75%)",
              filter: "blur(32px)"
            }
          }
        )
      ]
    }
  );
}
function U7({
  outcome: c,
  isKnockout: i = !1,
  onNextRound: l,
  onExit: r
}) {
  const o = O.useRef(null), f = O.useRef(null);
  O.useEffect(() => {
    if (!o.current || !f.current) return;
    const v = Fe.context(() => {
      Fe.fromTo(
        o.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }
      ), c === "p1" ? Fe.fromTo(
        f.current,
        { scale: 0.2, rotation: -20 },
        { scale: 1, rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.45)" }
      ) : c === "p2" ? Fe.fromTo(
        f.current,
        { scale: 0.4, y: -24 },
        { scale: 1, y: 0, duration: 0.45, ease: "bounce.out" }
      ) : Fe.fromTo(
        f.current,
        { scale: 0.5, rotation: 15 },
        { scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" }
      );
    }, o);
    return () => v.revert();
  }, [c]);
  const d = c === "p1", h = c === "p2", g = d ? "#FCFF20" : h ? "#EF4444" : "#94A3B8", y = d ? "rgba(252, 255, 32, 0.14)" : h ? "rgba(239, 68, 68, 0.16)" : "rgba(148, 163, 184, 0.14)", p = d ? "rgba(252, 255, 32, 0.6)" : h ? "rgba(239, 68, 68, 0.6)" : "rgba(148, 163, 184, 0.4)";
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: o,
      role: "dialog",
      "aria-label": d ? "Victory" : h ? "Computer Wins" : "Draw",
      style: {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 28px",
        borderRadius: Be.radii.lg,
        background: "#213fd4",
        border: `2px solid ${p}`,
        boxShadow: `0 0 32px ${y}, 0 20px 40px rgba(0, 0, 0, 0.85)`,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        gap: "12px",
        minWidth: "220px"
      },
      children: [
        /* @__PURE__ */ _.jsx(
          "svg",
          {
            ref: f,
            viewBox: "0 0 120 120",
            width: "96",
            height: "96",
            style: { overflow: "visible", filter: `drop-shadow(0 0 14px ${g}88)` },
            children: d ? (
              /* Winner Graphic: Radiant Stars & Golden Trophy / Crown */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "48", fill: "none", stroke: "#FCFF20", strokeWidth: "1", strokeDasharray: "4 6", opacity: "0.4" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "38", fill: "rgba(252, 255, 32, 0.15)" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 24 30 L 26 34 L 30 36 L 26 38 L 24 42 L 22 38 L 18 36 L 22 34 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 96 26 L 98 30 L 102 32 L 98 34 L 96 38 L 94 34 L 90 32 L 94 30 Z", fill: "#22C55E" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 90 84 L 92 87 L 95 88 L 92 89 L 90 92 L 88 89 L 85 88 L 88 87 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 30 74 C 26 58 32 42 42 34 M 90 74 C 94 58 88 42 78 34",
                    fill: "none",
                    stroke: "#22C55E",
                    strokeWidth: "3.5",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 36 78 L 32 46 L 48 58 L 60 40 L 72 58 L 88 46 L 84 78 Z",
                    fill: "#FCFF20",
                    stroke: "#2A2A2A",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx("rect", { x: "36", y: "78", width: "48", height: "8", rx: "3", fill: "#EAB308", stroke: "#2A2A2A", strokeWidth: "2" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "82", r: "2.5", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "48", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "72", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "32", cy: "46", r: "3", fill: "#FFFFFF" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "40", r: "3.5", fill: "#FFFFFF" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "88", cy: "46", r: "3", fill: "#FFFFFF" })
              ] })
            ) : h ? (
              /* Loser Graphic: Shattered Skull / Broken Crown */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "44", fill: "rgba(239, 68, 68, 0.12)", stroke: "#EF4444", strokeWidth: "1.5", strokeDasharray: "3 3", opacity: "0.6" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 40 46 C 40 32 80 32 80 46 C 80 56 74 64 72 72 L 48 72 C 46 64 40 56 40 46 Z",
                    fill: "#1F2937",
                    stroke: "#EF4444",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 60 34 L 56 44 L 64 52 L 58 62",
                    fill: "none",
                    stroke: "#EF4444",
                    strokeWidth: "2",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx("ellipse", { cx: "50", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("ellipse", { cx: "70", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "52", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "58", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "64", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 32 84 L 88 84 M 36 80 L 40 88 M 84 80 L 80 88",
                    fill: "none",
                    stroke: "#6B7280",
                    strokeWidth: "2.5",
                    strokeLinecap: "round"
                  }
                )
              ] })
            ) : (
              /* Tie Graphic: Balanced Scales */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "42", fill: "rgba(148, 163, 184, 0.1)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("line", { x1: "60", y1: "30", x2: "60", y2: "84", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ _.jsx("line", { x1: "36", y1: "46", x2: "84", y2: "46", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ _.jsx("polygon", { points: "60,26 56,32 64,32", fill: "#94A3B8" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 36 46 L 28 66 L 44 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 84 46 L 76 66 L 92 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("rect", { x: "46", y: "84", width: "28", height: "6", rx: "2", fill: "#94A3B8" })
              ] })
            )
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              fontSize: i ? "26px" : "22px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: g,
              fontFamily: Be.typography.monoFontFamily,
              textShadow: `0 0 16px ${g}88`
            },
            children: i ? d ? "K.O. VICTORY" : "K.O. DEFEAT" : d ? "ROUND WON" : h ? "COMPUTER WINS" : "DRAW"
          }
        ),
        /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", gap: "8px", marginTop: "6px", alignItems: "center" }, children: [
          r && /* @__PURE__ */ _.jsx(
            Nn,
            {
              variant: "outline",
              size: "md",
              label: "Exit",
              onClick: r,
              style: {
                background: "transparent",
                border: "1.5px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                boxShadow: "none",
                minWidth: "90px",
                fontWeight: 700
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            Nn,
            {
              variant: "primary",
              size: "md",
              label: i ? "New Match" : "Next Round",
              onClick: l,
              style: {
                minWidth: "130px",
                fontWeight: 800
              }
            }
          )
        ] })
      ]
    }
  );
}
const fl = {
  A: 6,
  K: 5,
  Q: 4,
  J: 3,
  10: 2,
  9: 1,
  6: 6,
  5: 5,
  4: 4,
  3: 3,
  2: 2,
  1: 1
}, xu = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
};
function wu(c) {
  var f, d, h;
  const i = /* @__PURE__ */ new Map();
  c.forEach((g, y) => {
    const p = String(g), v = i.get(p);
    v ? v.push(y) : i.set(p, [y]);
  });
  const l = Array.from(i.entries()).sort((g, y) => y[1].length !== g[1].length ? y[1].length - g[1].length : (fl[y[0]] ?? 0) - (fl[g[0]] ?? 0)), r = l.map(([, g]) => g.length), o = fl[((f = l[0]) == null ? void 0 : f[0]) ?? "9"] ?? 1;
  if (r[0] === 5)
    return {
      rank: "five-of-a-kind",
      label: `Five of a Kind (${l[0][0]}s)`,
      tier: 8,
      points: 500 + o * 10,
      matchingIndices: l[0][1]
    };
  if (r[0] === 4)
    return {
      rank: "four-of-a-kind",
      label: `Four of a Kind (${l[0][0]}s)`,
      tier: 7,
      points: 400 + o * 10,
      matchingIndices: l[0][1]
    };
  if (r[0] === 3 && r[1] === 2)
    return {
      rank: "full-house",
      label: `Full House (${l[0][0]}s full of ${l[1][0]}s)`,
      tier: 6,
      points: 300 + o * 10,
      matchingIndices: [...l[0][1], ...l[1][1]]
    };
  if (l.length === 5) {
    const g = l.map(([v]) => fl[v] ?? 0).sort((v, b) => b - v), y = g[0] === 6 && g[1] === 5 && g[2] === 4 && g[3] === 3 && g[4] === 2, p = g[0] === 5 && g[1] === 4 && g[2] === 3 && g[3] === 2 && g[4] === 1;
    if (y || p)
      return {
        rank: "straight",
        label: y ? "Ace-High Straight" : "King-High Straight",
        tier: 5,
        points: y ? 275 : 250,
        matchingIndices: [0, 1, 2, 3, 4]
      };
  }
  return r[0] === 3 ? {
    rank: "three-of-a-kind",
    label: `Three of a Kind (${l[0][0]}s)`,
    tier: 4,
    points: 200 + o * 10,
    matchingIndices: l[0][1]
  } : r[0] === 2 && r[1] === 2 ? {
    rank: "two-pair",
    label: `Two Pair (${l[0][0]}s & ${l[1][0]}s)`,
    tier: 3,
    points: 150 + o * 5,
    matchingIndices: [...l[0][1], ...l[1][1]]
  } : r[0] === 2 ? {
    rank: "one-pair",
    label: `Pair of ${l[0][0]}s`,
    tier: 2,
    points: 100 + o * 5,
    matchingIndices: l[0][1]
  } : {
    rank: "high-card",
    label: `High Card (${((d = l[0]) == null ? void 0 : d[0]) ?? "9"})`,
    tier: 1,
    points: 50 + o * 5,
    matchingIndices: ((h = l[0]) == null ? void 0 : h[1]) ?? [0]
  };
}
function H7(c, i) {
  return c.tier !== i.tier ? c.tier > i.tier ? 1 : -1 : c.points !== i.points ? c.points > i.points ? 1 : -1 : 0;
}
function Q7(c) {
  const i = wu(c), l = [!1, !1, !1, !1, !1];
  if (i.tier >= 5)
    return [!0, !0, !0, !0, !0];
  if (i.tier === 4 || i.tier === 3)
    return i.matchingIndices.forEach((y) => {
      l[y] = !0;
    }), l;
  if (i.tier === 2)
    return i.matchingIndices.forEach((y) => {
      l[y] = !0;
    }), l;
  const r = c.map((y) => fl[String(y)] ?? 0), o = Array.from(new Set(r)).sort((y, p) => p - y), f = [6, 5, 4, 3].every((y) => o.includes(y)), d = [5, 4, 3, 2].every((y) => o.includes(y));
  if (f || d) {
    const y = f ? [6, 5, 4, 3] : [5, 4, 3, 2], p = /* @__PURE__ */ new Set();
    return c.forEach((v, b) => {
      const T = fl[String(v)] ?? 0;
      y.includes(T) && !p.has(T) && (l[b] = !0, p.add(T));
    }), l;
  }
  let h = 0, g = -1;
  return c.forEach((y, p) => {
    const v = fl[String(y)] ?? 0;
    v > h && (h = v, g = p);
  }), h >= 5 && g >= 0 && (l[g] = !0), l;
}
const sl = 5, Xa = 3, ds = 2, Y7 = ["front", "right", "top", "left", "bottom"], q7 = ["top", "left", "front", "bottom", "right"];
function V7({
  onShowRules: c,
  onExit: i,
  onExitToSplash: l,
  onHomeFocusChange: r
}) {
  const o = O.useRef(null), f = O.useRef([]), d = O.useRef([null, null, null, null, null]), h = O.useRef([null, null, null, null, null]), g = O.useRef([null, null, null, null, null]), y = O.useRef([null, null, null, null, null]), p = O.useRef(null), [v, b] = O.useState("p1-ready"), [T, z] = O.useState(1), [S, A] = O.useState(0), [k, F] = O.useState(0), [D, G] = O.useState(null), [Q, Z] = O.useState(0), [U, H] = O.useState(!1), [V, W] = O.useState(null), le = O.useRef(Q);
  le.current = Q;
  const [fe, pe] = O.useState(Y7), [ie, oe] = O.useState([!1, !1, !1, !1, !1]), [K, I] = O.useState(0), [$, re] = O.useState(!1), [Ce, rt] = O.useState(q7), [mt, Rt] = O.useState([!1, !1, !1, !1, !1]), [w, X] = O.useState(0), [de, ce] = O.useState(!1), [ue, Se] = O.useState("roll"), [we, te] = O.useState(null), he = O.useRef(null), Je = O.useRef(null), Mt = O.useRef(null), Wt = O.useRef(fe);
  Wt.current = fe;
  const ut = O.useRef(Ce);
  ut.current = Ce;
  const je = O.useRef(K);
  je.current = K;
  const Le = O.useRef(w);
  Le.current = w;
  const Ve = O.useRef($);
  Ve.current = $;
  const at = O.useRef(de);
  at.current = de;
  const st = O.useCallback(() => {
    f.current.forEach((ve) => window.clearTimeout(ve)), f.current = [];
  }, []);
  O.useEffect(() => (r == null || r(!1), () => {
    st();
  }), [st, r]), O.useEffect(() => {
    if (p.current && (v === "p1-ready" || v === "p1-decision")) {
      const ve = Fe.to(p.current, {
        scale: 1.08,
        duration: 0.65,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      });
      return () => {
        ve.kill(), p.current && Fe.set(p.current, { scale: 1 });
      };
    }
  }, [v]);
  const Ut = O.useMemo(() => K === 0 ? null : wu(fe.map((ve) => xu[ve])), [fe, K]), $t = O.useMemo(() => w === 0 ? null : wu(Ce.map((ve) => xu[ve])), [Ce, w]), Ht = O.useCallback(
    (ve, me, ne, Qe) => {
      st(), Ct("ui/hover-01", { volume: 0.28 });
      const J = ve === "p1" ? [...Wt.current] : [...ut.current], ee = ve === "p1" ? d.current : h.current, _e = [...J];
      let Te = 0, De = !1;
      for (let ln = 0; ln < sl; ln += 1) {
        if (me[ln])
          continue;
        De = !0;
        const da = ln * 40, jt = 0.72 + ln % 3 * 0.08, Tn = da + jt * 1e3;
        Tn > Te && (Te = Tn);
        const Qt = window.setTimeout(() => {
          const _l = ee[ln];
          if (_l) {
            const Sr = _l.roll({
              duration: jt,
              spins: 2,
              tilt: { rx: 0, ry: 0, rz: 0 }
            });
            _e[ln] = Sr;
          }
        }, da);
        f.current.push(Qt);
      }
      if (!De) {
        Qe(_e);
        return;
      }
      const Ie = window.setTimeout(() => {
        ve === "p1" ? (je.current = ne, pe([..._e]), I(ne)) : (Le.current = ne, rt([..._e]), X(ne)), Qe(_e);
      }, Te + 50);
      f.current.push(Ie);
    },
    [st]
  ), Yn = O.useCallback(
    (ve, me) => {
      const ne = wu(ve.map((Te) => xu[Te])), Qe = wu(me.map((Te) => xu[Te])), J = H7(ne, Qe);
      let ee;
      const _e = le.current;
      if (J > 0) {
        ee = "p1", A((De) => De + 1);
        const Te = Math.min(ds, _e + 1);
        Z(Te), oe((De) => {
          const Ie = [...De];
          return ne.matchingIndices.forEach((ln) => {
            Ie[ln] = !0;
          }), Ie;
        }), ne.matchingIndices.forEach((De) => {
          const Ie = g.current[De];
          Ie && Fe.fromTo(
            Ie,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), Te >= ds ? (H(!0), W("p1"), Ct("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          Ct("jingles/win", { volume: 0.5 }), Ct("arcade/kerching-01", { volume: 0.45 });
        }, 350)) : (Ct("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          Ct("pickups/coin-01", { volume: 0.4 });
        }, 200));
      } else if (J < 0) {
        ee = "p2", F((De) => De + 1);
        const Te = Math.max(-ds, _e - 1);
        Z(Te), Rt((De) => {
          const Ie = [...De];
          return Qe.matchingIndices.forEach((ln) => {
            Ie[ln] = !0;
          }), Ie;
        }), Qe.matchingIndices.forEach((De) => {
          const Ie = y.current[De];
          Ie && Fe.fromTo(
            Ie,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), Te <= -ds ? (H(!0), W("p2"), Ct("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          Ct("jingles/gameover", { volume: 0.5 }), Ct("impact/hurt-01", { volume: 0.4 });
        }, 350)) : (Ct("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          Ct("ui/hover-01", { volume: 0.3 });
        }, 200));
      } else
        ee = "tie", Ct("ui/confirm-01", { volume: 0.4 }), oe((Te) => {
          const De = [...Te];
          return ne.matchingIndices.forEach((Ie) => {
            De[Ie] = !0;
          }), De;
        }), Rt((Te) => {
          const De = [...Te];
          return Qe.matchingIndices.forEach((Ie) => {
            De[Ie] = !0;
          }), De;
        });
      G(ee), b("showdown");
    },
    []
  ), na = O.useCallback(() => {
    const ve = Le.current, me = Ve.current || je.current >= Xa;
    if (at.current || ve >= Xa) {
      me ? Yn(Wt.current, ut.current) : b("p1-decision");
      return;
    }
    b("p2-thinking"), Ct("arcade/beep-01", { volume: 0.2 });
    const Qe = window.setTimeout(() => {
      const J = ut.current.map((_e) => xu[_e]), ee = Q7(J);
      if (Rt(ee), ee.every(Boolean)) {
        ce(!0), at.current = !0, Ct("ui/confirm-01", { volume: 0.3 }), Ve.current || je.current >= Xa ? Yn(Wt.current, ut.current) : b("p1-decision");
        return;
      }
      b("p2-rolling"), Ht("p2", ee, ve + 1, (_e) => {
        const Te = ve + 1;
        Le.current = Te;
        const De = Ve.current || je.current >= Xa, Ie = at.current || Te >= Xa || ee.every(Boolean);
        De && Ie ? Yn(Wt.current, _e) : De ? na() : b("p1-decision");
      });
    }, 650);
    f.current.push(Qe);
  }, [Ht, Yn]), Sn = O.useCallback(() => {
    const ve = Ve.current || je.current >= Xa, me = at.current || Le.current >= Xa;
    if (ve && me) {
      Yn(Wt.current, ut.current);
      return;
    }
    na();
  }, [Yn, na]), aa = O.useCallback(() => {
    st(), G(null), oe([!1, !1, !1, !1, !1]), Rt([!1, !1, !1, !1, !1]), I(0), X(0), je.current = 0, Le.current = 0, re(!1), ce(!1), Ve.current = !1, at.current = !1, Ct("jingles/start", { volume: 0.45 });
    const ve = ["front", "back", "right", "left", "top", "bottom"], me = () => ve[Math.floor(Math.random() * ve.length)], ne = Array.from({ length: sl }, () => me()), Qe = Array.from({ length: sl }, () => me());
    pe(ne), rt(Qe), Wt.current = ne, ut.current = Qe, b("p1-ready");
  }, [st]), nn = O.useCallback(() => {
    v === "p1-ready" && (b("p1-rolling"), Ht("p1", [!1, !1, !1, !1, !1], 1, () => {
      b("p2-roll1");
      const ve = window.setTimeout(() => {
        Ht("p2", [!1, !1, !1, !1, !1], 1, () => {
          b("p1-decision");
        });
      }, 300);
      f.current.push(ve);
    }));
  }, [Ht, v]);
  O.useEffect(() => (aa(), o.current && Fe.fromTo(
    o.current,
    { opacity: 0 },
    { opacity: 1, duration: 0.22, ease: "power2.out", clearProps: "opacity" }
  ), () => {
    st();
  }), [st, aa]);
  const ca = O.useCallback(
    (ve) => {
      v === "p1-decision" && oe((me) => {
        const ne = [...me];
        ne[ve] = !ne[ve];
        const Qe = g.current[ve];
        return Qe && Fe.fromTo(
          Qe,
          { scale: ne[ve] ? 0.94 : 1.05 },
          { scale: 1, duration: 0.2, ease: "back.out(2)" }
        ), Ct(ne[ve] ? "ui/toggle-on" : "ui/toggle-off", { volume: 0.22 }), ne;
      });
    },
    [v]
  ), Ba = O.useCallback(() => {
    if (v !== "p1-decision") return;
    if (ie.every(Boolean)) {
      re(!0), Ve.current = !0, Ct("ui/confirm-01", { volume: 0.3 }), Sn();
      return;
    }
    const ve = je.current;
    if (ve >= Xa) {
      re(!0), Ve.current = !0, Sn();
      return;
    }
    b("p1-rolling"), Ht("p1", ie, ve + 1, () => {
      Sn();
    });
  }, [Ht, ie, Sn, v]), Ra = O.useCallback(() => {
    v === "p1-decision" && (re(!0), Ve.current = !0, Ct("ui/confirm-01", { volume: 0.35 }), Sn());
  }, [Sn, v]), an = O.useCallback(() => {
    st(), Ct("ui/confirm-01", { volume: 0.3 }), l ? l() : c ? c() : i && i();
  }, [st, i, l, c]);
  O.useEffect(() => {
    (v === "p1-ready" || v === "p1-decision") && (Se("roll"), te(null));
  }, [v]), O.useEffect(() => {
    var ve, me, ne, Qe;
    if (!(v !== "p1-ready" && v !== "p1-decision")) {
      if (v === "p1-decision" && we !== null) {
        (ve = g.current[we]) == null || ve.focus({ preventScroll: !0 });
        return;
      }
      ue === "exit" ? (me = he.current) == null || me.focus({ preventScroll: !0 }) : ue === "stand" && v === "p1-decision" ? (ne = Je.current) == null || ne.focus({ preventScroll: !0 }) : (Qe = Mt.current) == null || Qe.focus({ preventScroll: !0 });
    }
  }, [ue, we, v]), O.useEffect(() => {
    const ve = (me) => {
      if (me.key >= "1" && me.key <= "5") {
        me.preventDefault(), ca(Number(me.key) - 1);
        return;
      }
      switch (me.key) {
        case "ArrowUp":
          v === "p1-ready" ? (me.preventDefault(), Se((ne) => ne === "roll" ? "exit" : "roll")) : v === "p1-decision" && (me.preventDefault(), te((ne) => ne === null ? sl - 1 : ne > 0 ? ne - 1 : null));
          break;
        case "ArrowDown":
          v === "p1-ready" ? (me.preventDefault(), Se((ne) => ne === "exit" ? "roll" : "exit")) : v === "p1-decision" && (me.preventDefault(), te((ne) => ne === null ? 0 : ne < sl - 1 ? ne + 1 : null));
          break;
        case "ArrowLeft":
          v === "p1-ready" ? (me.preventDefault(), Se((ne) => ne === "roll" ? "exit" : "roll")) : v === "p1-decision" && (me.preventDefault(), te(null), Se(
            (ne) => ne === "roll" ? "stand" : ne === "stand" ? "exit" : "roll"
          ));
          break;
        case "ArrowRight":
          v === "p1-ready" ? (me.preventDefault(), Se((ne) => ne === "exit" ? "roll" : "exit")) : v === "p1-decision" && (me.preventDefault(), te(null), Se(
            (ne) => ne === "exit" ? "stand" : ne === "stand" ? "roll" : "exit"
          ));
          break;
        case " ":
        case "Enter":
          me.preventDefault(), v === "p1-ready" ? ue === "exit" ? an() : nn() : v === "p1-decision" ? we !== null ? ca(we) : ue === "exit" ? an() : ue === "stand" ? Ra() : Ba() : v === "showdown" && (U ? (Z(0), H(!1), W(null), z(1)) : z((ne) => ne + 1), aa());
          break;
        case "s":
        case "S":
          v === "p1-decision" && (me.preventDefault(), Ra());
          break;
        case "Escape":
          me.preventDefault(), an();
          break;
      }
    };
    return window.addEventListener("keydown", ve), () => window.removeEventListener("keydown", ve);
  }, [
    an,
    nn,
    Ba,
    Ra,
    ca,
    U,
    ue,
    we,
    v,
    aa
  ]);
  const fa = v === "p1-ready" || v === "p1-decision" || v === "p1-rolling", Ma = v === "p2-roll1" || v === "p2-thinking" || v === "p2-rolling", Cn = Math.max(0, Xa - K);
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: o,
      role: "region",
      "aria-label": "Poker Dice Head to Head Table",
      style: {
        flex: 1,
        width: "100%",
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
        userSelect: "none",
        fontFamily: Be.typography.fontFamily,
        color: "#FFFFFF",
        padding: "16px clamp(6px, 1.5vw, 16px)",
        gap: "8px",
        position: "relative"
      },
      children: [
        /* @__PURE__ */ _.jsx(A6, {}),
        v === "showdown" && D && /* @__PURE__ */ _.jsx(
          U7,
          {
            outcome: D,
            isKnockout: U,
            onExit: an,
            onNextRound: () => {
              U ? (Z(0), H(!1), W(null), z(1)) : z((ve) => ve + 1), aa();
            }
          }
        ),
        /* @__PURE__ */ _.jsx(k7, { active: v === "showdown" && (D === "p1" || V === "p1") }),
        /* @__PURE__ */ _.jsx(
          "header",
          {
            style: {
              flexShrink: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              padding: "2px 4px 10px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            },
            children: /* @__PURE__ */ _.jsx(
              "div",
              {
                style: {
                  width: "clamp(230px, 44vw, 320px)",
                  display: "flex",
                  justifyContent: "center"
                },
                children: /* @__PURE__ */ _.jsx(w6, { width: "100%", height: "auto" })
              }
            )
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "main",
          {
            style: {
              flex: 1,
              minHeight: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(8px, 1.8vw, 16px)",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
              zIndex: 2
            },
            children: [
              /* @__PURE__ */ _.jsxs(
                "section",
                {
                  "aria-label": "Player 1 Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: Be.radii.lg,
                    background: fa ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: fa ? `1.5px solid ${Be.palette.primary}` : D === "p1" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((ve) => /* @__PURE__ */ _.jsx(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: ve <= K ? Be.palette.primary : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: ve <= K ? "0 0 6px rgba(252, 255, 32, 0.5)" : "none"
                                  }
                                },
                                ve
                              ))
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: Ut ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: Ut ? Ut.label : "..."
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: sl }).map((ve, me) => {
                          const ne = ie[me], Qe = v === "showdown" && (D === "p1" || D === "tie") && ((Ut == null ? void 0 : Ut.matchingIndices.includes(me)) ?? !1), J = ne || Qe, ee = v === "p1-decision", _e = ee && we === me;
                          return /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              ref: (Te) => {
                                g.current[me] = Te;
                              },
                              type: "button",
                              disabled: !ee,
                              onClick: () => ca(me),
                              onFocus: () => {
                                ee && te(me);
                              },
                              "aria-pressed": J,
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: Qe ? "rgba(34, 197, 94, 0.28)" : J ? "rgba(252, 255, 32, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: Qe ? "2px solid #22C55E" : J ? `2px solid ${Be.palette.primary}` : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: Be.radii.md,
                                padding: "2px",
                                cursor: ee ? "pointer" : "default",
                                outline: _e ? "2px solid #FFFFFF" : "none",
                                outlineOffset: "2px",
                                boxShadow: Qe ? "0 0 22px rgba(34, 197, 94, 0.65), inset 0 0 10px rgba(34, 197, 94, 0.35)" : J ? "0 0 16px rgba(252, 255, 32, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ _.jsx(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ _.jsx(
                                    Rs,
                                    {
                                      ref: (Te) => {
                                        d.current[me] = Te;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - me * 5 % 10,
                                        ry: (me % 2 === 0 ? 1 : -1) * (24 + me * 7 % 12),
                                        rz: me * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            me
                          );
                        })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ _.jsxs(
                "section",
                {
                  "aria-label": "Computer Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: Be.radii.lg,
                    background: Ma ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: Ma ? "1.5px solid #38BDF8" : D === "p2" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: $t ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: $t ? $t.label : "..."
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                right: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((ve) => /* @__PURE__ */ _.jsx(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: ve <= w ? "#38BDF8" : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: ve <= w ? "0 0 6px rgba(56, 189, 248, 0.5)" : "none"
                                  }
                                },
                                ve
                              ))
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: sl }).map((ve, me) => {
                          const ne = mt[me], Qe = v === "showdown" && (D === "p2" || D === "tie") && (($t == null ? void 0 : $t.matchingIndices.includes(me)) ?? !1), J = ne || Qe;
                          return /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              ref: (ee) => {
                                y.current[me] = ee;
                              },
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: Qe ? "rgba(56, 189, 248, 0.28)" : J ? "rgba(56, 189, 248, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: Qe || J ? "2px solid #38BDF8" : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: Be.radii.md,
                                padding: "2px",
                                boxShadow: Qe ? "0 0 22px rgba(56, 189, 248, 0.65), inset 0 0 10px rgba(56, 189, 248, 0.35)" : J ? "0 0 16px rgba(56, 189, 248, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ _.jsx(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ _.jsx(
                                    Rs,
                                    {
                                      ref: (ee) => {
                                        h.current[me] = ee;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - (me + 2) * 5 % 10,
                                        ry: ((me + 1) % 2 === 0 ? 1 : -1) * (24 + (me + 3) * 7 % 12),
                                        rz: (me + 2) * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            me
                          );
                        })
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "footer",
          {
            style: {
              flexShrink: 0,
              height: "64px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              paddingTop: "6px",
              paddingBottom: "10px",
              position: "relative",
              zIndex: 2
            },
            children: [
              v === "p1-ready" && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(
                  Nn,
                  {
                    ref: he,
                    variant: "outline",
                    size: "md",
                    selected: ue === "exit",
                    label: "Exit",
                    onMouseEnter: () => Se("exit"),
                    onClick: an,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700,
                      outline: ue === "exit" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ),
                /* @__PURE__ */ _.jsx("div", { ref: p, style: { display: "inline-flex" }, children: /* @__PURE__ */ _.jsx(
                  Nn,
                  {
                    ref: Mt,
                    variant: "primary",
                    size: "md",
                    selected: ue === "roll",
                    label: "Roll",
                    onMouseEnter: () => Se("roll"),
                    onClick: nn,
                    style: {
                      minWidth: "130px",
                      fontWeight: 800,
                      outline: ue === "roll" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ) })
              ] }),
              v === "p1-decision" && Cn > 0 && !$ && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(
                  Nn,
                  {
                    ref: he,
                    variant: "outline",
                    size: "md",
                    selected: we === null && ue === "exit",
                    label: "Exit",
                    onMouseEnter: () => {
                      te(null), Se("exit");
                    },
                    onClick: an,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700,
                      outline: we === null && ue === "exit" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  Nn,
                  {
                    ref: Je,
                    variant: "outline",
                    size: "md",
                    selected: we === null && ue === "stand",
                    label: "Stand",
                    onMouseEnter: () => {
                      te(null), Se("stand");
                    },
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.3)",
                      color: "rgba(255, 255, 255, 0.85)",
                      boxShadow: "none",
                      minWidth: "90px",
                      outline: we === null && ue === "stand" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    },
                    onClick: Ra
                  }
                ),
                /* @__PURE__ */ _.jsx("div", { ref: p, style: { display: "inline-flex" }, children: /* @__PURE__ */ _.jsx(
                  Nn,
                  {
                    ref: Mt,
                    variant: "primary",
                    size: "md",
                    selected: we === null && ue === "roll",
                    label: `Roll (${Cn})`,
                    onMouseEnter: () => {
                      te(null), Se("roll");
                    },
                    onClick: Ba,
                    style: {
                      minWidth: "120px",
                      fontWeight: 800,
                      outline: we === null && ue === "roll" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ) })
              ] }),
              v === "p1-rolling" && /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: Be.radii.pill,
                    background: "rgba(255, 255, 255, 0.08)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(255, 255, 255, 0.75)"
                  },
                  children: "Rolling..."
                }
              ),
              (v === "p2-roll1" || v === "p2-rolling" || v === "p2-thinking") && /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: Be.radii.pill,
                    background: "rgba(56, 189, 248, 0.12)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#38BDF8",
                    letterSpacing: "0.04em"
                  },
                  children: "Computer Turn..."
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              flexShrink: 0,
              width: "calc(100% - clamp(152px, 16vw, 184px))",
              maxWidth: "320px",
              margin: "0 auto",
              padding: "0 4px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2
            },
            children: /* @__PURE__ */ _.jsx(
              F7,
              {
                momentum: Q,
                isKnockout: U,
                winner: V,
                p1Wins: S,
                p2Wins: k,
                roundNumber: T
              }
            )
          }
        )
      ]
    }
  );
}
var G7 = E5(), B1 = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var x5;
function K7() {
  return x5 || (x5 = 1, (function(c) {
    (function() {
      var i = {}.hasOwnProperty;
      function l() {
        for (var f = "", d = 0; d < arguments.length; d++) {
          var h = arguments[d];
          h && (f = o(f, r(h)));
        }
        return f;
      }
      function r(f) {
        if (typeof f == "string" || typeof f == "number")
          return f;
        if (typeof f != "object")
          return "";
        if (Array.isArray(f))
          return l.apply(null, f);
        if (f.toString !== Object.prototype.toString && !f.toString.toString().includes("[native code]"))
          return f.toString();
        var d = "";
        for (var h in f)
          i.call(f, h) && f[h] && (d = o(d, h));
        return d;
      }
      function o(f, d) {
        return d ? f ? f + " " + d : f + d : f;
      }
      c.exports ? (l.default = l, c.exports = l) : window.classNames = l;
    })();
  })(B1)), B1.exports;
}
var X7 = K7();
const E6 = /* @__PURE__ */ Z1(X7);
var ms = { exports: {} }, hs = { exports: {} }, R1, b5;
function Z7() {
  if (b5) return R1;
  b5 = 1;
  var c = 1e3, i = c * 60, l = i * 60, r = l * 24, o = r * 365.25;
  R1 = function(y, p) {
    p = p || {};
    var v = typeof y;
    if (v === "string" && y.length > 0)
      return f(y);
    if (v === "number" && isNaN(y) === !1)
      return p.long ? h(y) : d(y);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(y)
    );
  };
  function f(y) {
    if (y = String(y), !(y.length > 100)) {
      var p = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        y
      );
      if (p) {
        var v = parseFloat(p[1]), b = (p[2] || "ms").toLowerCase();
        switch (b) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return v * o;
          case "days":
          case "day":
          case "d":
            return v * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return v * l;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return v * i;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return v * c;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return v;
          default:
            return;
        }
      }
    }
  }
  function d(y) {
    return y >= r ? Math.round(y / r) + "d" : y >= l ? Math.round(y / l) + "h" : y >= i ? Math.round(y / i) + "m" : y >= c ? Math.round(y / c) + "s" : y + "ms";
  }
  function h(y) {
    return g(y, r, "day") || g(y, l, "hour") || g(y, i, "minute") || g(y, c, "second") || y + " ms";
  }
  function g(y, p, v) {
    if (!(y < p))
      return y < p * 1.5 ? Math.floor(y / p) + " " + v : Math.ceil(y / p) + " " + v + "s";
  }
  return R1;
}
var S5;
function J7() {
  return S5 || (S5 = 1, (function(c, i) {
    i = c.exports = o.debug = o.default = o, i.coerce = g, i.disable = d, i.enable = f, i.enabled = h, i.humanize = Z7(), i.names = [], i.skips = [], i.formatters = {};
    var l;
    function r(y) {
      var p = 0, v;
      for (v in y)
        p = (p << 5) - p + y.charCodeAt(v), p |= 0;
      return i.colors[Math.abs(p) % i.colors.length];
    }
    function o(y) {
      function p() {
        if (p.enabled) {
          var v = p, b = +/* @__PURE__ */ new Date(), T = b - (l || b);
          v.diff = T, v.prev = l, v.curr = b, l = b;
          for (var z = new Array(arguments.length), S = 0; S < z.length; S++)
            z[S] = arguments[S];
          z[0] = i.coerce(z[0]), typeof z[0] != "string" && z.unshift("%O");
          var A = 0;
          z[0] = z[0].replace(/%([a-zA-Z%])/g, function(F, D) {
            if (F === "%%") return F;
            A++;
            var G = i.formatters[D];
            if (typeof G == "function") {
              var Q = z[A];
              F = G.call(v, Q), z.splice(A, 1), A--;
            }
            return F;
          }), i.formatArgs.call(v, z);
          var k = p.log || i.log || console.log.bind(console);
          k.apply(v, z);
        }
      }
      return p.namespace = y, p.enabled = i.enabled(y), p.useColors = i.useColors(), p.color = r(y), typeof i.init == "function" && i.init(p), p;
    }
    function f(y) {
      i.save(y), i.names = [], i.skips = [];
      for (var p = (typeof y == "string" ? y : "").split(/[\s,]+/), v = p.length, b = 0; b < v; b++)
        p[b] && (y = p[b].replace(/\*/g, ".*?"), y[0] === "-" ? i.skips.push(new RegExp("^" + y.substr(1) + "$")) : i.names.push(new RegExp("^" + y + "$")));
    }
    function d() {
      i.enable("");
    }
    function h(y) {
      var p, v;
      for (p = 0, v = i.skips.length; p < v; p++)
        if (i.skips[p].test(y))
          return !1;
      for (p = 0, v = i.names.length; p < v; p++)
        if (i.names[p].test(y))
          return !0;
      return !1;
    }
    function g(y) {
      return y instanceof Error ? y.stack || y.message : y;
    }
  })(hs, hs.exports)), hs.exports;
}
var C5;
function I7() {
  return C5 || (C5 = 1, (function(c, i) {
    i = c.exports = J7(), i.log = o, i.formatArgs = r, i.save = f, i.load = d, i.useColors = l, i.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : h(), i.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function l() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    i.formatters.j = function(g) {
      try {
        return JSON.stringify(g);
      } catch (y) {
        return "[UnexpectedJSONParseError]: " + y.message;
      }
    };
    function r(g) {
      var y = this.useColors;
      if (g[0] = (y ? "%c" : "") + this.namespace + (y ? " %c" : " ") + g[0] + (y ? "%c " : " ") + "+" + i.humanize(this.diff), !!y) {
        var p = "color: " + this.color;
        g.splice(1, 0, p, "color: inherit");
        var v = 0, b = 0;
        g[0].replace(/%[a-zA-Z%]/g, function(T) {
          T !== "%%" && (v++, T === "%c" && (b = v));
        }), g.splice(b, 0, p);
      }
    }
    function o() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function f(g) {
      try {
        g == null ? i.storage.removeItem("debug") : i.storage.debug = g;
      } catch {
      }
    }
    function d() {
      var g;
      try {
        g = i.storage.debug;
      } catch {
      }
      return !g && typeof process < "u" && "env" in process && (g = process.env.DEBUG), g;
    }
    i.enable(d());
    function h() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(ms, ms.exports)), ms.exports;
}
var M1, T5;
function W7() {
  if (T5) return M1;
  T5 = 1;
  var c = I7()("jsonp");
  M1 = r;
  var i = 0;
  function l() {
  }
  function r(o, f, d) {
    typeof f == "function" && (d = f, f = {}), f || (f = {});
    var h = f.prefix || "__jp", g = f.name || h + i++, y = f.param || "callback", p = f.timeout != null ? f.timeout : 6e4, v = encodeURIComponent, b = document.getElementsByTagName("script")[0] || document.head, T, z;
    p && (z = setTimeout(function() {
      S(), d && d(new Error("Timeout"));
    }, p));
    function S() {
      T.parentNode && T.parentNode.removeChild(T), window[g] = l, z && clearTimeout(z);
    }
    function A() {
      window[g] && S();
    }
    return window[g] = function(k) {
      c("jsonp got", k), S(), d && d(null, k);
    }, o += (~o.indexOf("?") ? "&" : "?") + y + "=" + v(g), o = o.replace("?&", "?"), c('jsonp req "%s"', o), T = document.createElement("script"), T.src = o, b.parentNode.insertBefore(T, b), A;
  }
  return M1;
}
var $7 = W7();
const yl = /* @__PURE__ */ Z1($7);
var P7 = Object.defineProperty, ep = Object.defineProperties, tp = Object.getOwnPropertyDescriptors, Bs = Object.getOwnPropertySymbols, B6 = Object.prototype.hasOwnProperty, R6 = Object.prototype.propertyIsEnumerable, w5 = (c, i, l) => i in c ? P7(c, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : c[i] = l, ye = (c, i) => {
  for (var l in i || (i = {}))
    B6.call(i, l) && w5(c, l, i[l]);
  if (Bs)
    for (var l of Bs(i))
      R6.call(i, l) && w5(c, l, i[l]);
  return c;
}, be = (c, i) => ep(c, tp(i)), Pe = (c, i) => {
  var l = {};
  for (var r in c)
    B6.call(c, r) && i.indexOf(r) < 0 && (l[r] = c[r]);
  if (c != null && Bs)
    for (var r of Bs(c))
      i.indexOf(r) < 0 && R6.call(c, r) && (l[r] = c[r]);
  return l;
};
function np(c, i) {
  return O.Children.map(c, (l) => !O.isValidElement(l) || l.props.fill !== void 0 ? l : O.cloneElement(l, { fill: i }));
}
function bt(c) {
  var i = c, {
    bgStyle: l = {},
    borderRadius: r = 0,
    children: o,
    color: f,
    iconFillColor: d = "white",
    round: h = !1,
    size: g = 64
  } = i, y = Pe(i, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const p = np(o, d);
  return /* @__PURE__ */ _.jsxs("svg", be(ye({ viewBox: "0 0 64 64", width: g, height: g }, y), { children: [
    h ? /* @__PURE__ */ _.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: l }) : /* @__PURE__ */ _.jsx(
      "rect",
      {
        width: "64",
        height: "64",
        rx: r,
        ry: r,
        fill: f,
        style: l
      }
    ),
    p
  ] }));
}
function ap(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#1185FE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class ip extends Error {
  constructor(i) {
    super(i), this.name = "AssertionError";
  }
}
function ot(c, i) {
  if (!c)
    throw new ip(i);
}
function et(c) {
  const i = Object.entries(c).filter(([, l]) => l != null).map(([l, r]) => `${encodeURIComponent(l)}=${encodeURIComponent(String(r))}`);
  return i.length > 0 ? `?${i.join("&")}` : "";
}
const lp = {
  bluesky: "Share on Bluesky",
  email: "Share by email",
  facebook: "Share on Facebook",
  facebookmessenger: "Share in Messenger",
  gab: "Share on Gab",
  hatena: "Share on Hatena",
  instapaper: "Save to Instapaper",
  line: "Share on Line",
  linkedin: "Share on LinkedIn",
  livejournal: "Share on LiveJournal",
  mailru: "Share on Mail.ru",
  ok: "Share on OK",
  pinterest: "Pin on Pinterest",
  pocket: "Save to Pocket",
  reddit: "Share on Reddit",
  telegram: "Share on Telegram",
  threads: "Share on Threads",
  tumblr: "Share on Tumblr",
  twitter: "Share on X",
  viber: "Share on Viber",
  vk: "Share on VK",
  weibo: "Share on Weibo",
  whatsapp: "Share on WhatsApp",
  workplace: "Share on Workplace"
}, rp = (c) => !!c && (typeof c == "object" || typeof c == "function") && "then" in c && typeof c.then == "function", up = (c, i) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - c / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - i / 2
}), sp = (c, i) => ({
  top: (window.screen.height - i) / 2,
  left: (window.screen.width - c) / 2
});
function op(c) {
  var i;
  const l = O.Children.toArray(c);
  if (l.length !== 1)
    return;
  const [r] = l;
  if (O.isValidElement(r))
    return r.props.round ? "50%" : (i = r.props.borderRadius) != null ? i : 0;
}
function M6(c) {
  return O.Children.toArray(c).some((i) => typeof i == "string" ? i.trim().length > 0 : typeof i == "number" ? !0 : O.isValidElement(i) ? M6(i.props.children) : !1);
}
function cp(c, i, l) {
  var r = i, { height: o, width: f } = r, d = Pe(r, ["height", "width"]);
  const h = ye({
    height: o,
    width: f,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, d), g = window.open(
    c,
    "",
    Object.keys(h).map((y) => `${y}=${h[y]}`).join(", ")
  );
  if (l) {
    const y = window.setInterval(() => {
      try {
        (g === null || g.closed) && (window.clearInterval(y), l(g));
      } catch (p) {
        console.error(p);
      }
    }, 1e3);
  }
  return g;
}
function dt(c) {
  var i = c, {
    "aria-label": l,
    "aria-labelledby": r,
    beforeOnClick: o,
    children: f,
    className: d,
    disabled: h,
    disabledStyle: g = { opacity: 0.6 },
    forwardedRef: y,
    htmlTitle: p,
    networkLink: v,
    networkName: b,
    onClick: T,
    onShareWindowClose: z,
    openShareDialogOnClick: S = !0,
    opts: A,
    resetButtonStyle: k = !0,
    style: F,
    title: D,
    type: G = "button",
    url: Q,
    windowHeight: Z = 400,
    windowPosition: U = "windowCenter",
    windowWidth: H = 550
  } = i, V = Pe(i, [
    "aria-label",
    "aria-labelledby",
    "beforeOnClick",
    "children",
    "className",
    "disabled",
    "disabledStyle",
    "forwardedRef",
    "htmlTitle",
    "networkLink",
    "networkName",
    // deconstructed from ...rest to prevent passing it to the button element
    "onClick",
    "onShareWindowClose",
    "openShareDialogOnClick",
    "opts",
    "resetButtonStyle",
    "style",
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "title",
    // deconstructed from ...rest to prevent passing it to the button element
    "type",
    "url",
    "windowHeight",
    "windowPosition",
    "windowWidth"
  ]);
  const W = op(f), le = !l && !r && !M6(f) ? lp[b] : void 0, fe = async (oe) => {
    if (h)
      return;
    const K = v(Q, A);
    if (oe.preventDefault(), o) {
      const I = o();
      rp(I) && await I;
    }
    if (S) {
      const I = ye({
        height: Z,
        width: H
      }, U === "windowCenter" ? up(H, Z) : sp(H, Z));
      cp(K, I, z);
    }
    T && T(oe, K);
  }, pe = E6(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!h,
      disabled: !!h
    },
    d
  ), ie = ye(ye(k ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: W,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, F), h && g);
  return /* @__PURE__ */ _.jsx(
    "button",
    be(ye({}, V), {
      "aria-label": l || le,
      "aria-labelledby": r,
      className: pe,
      disabled: h,
      onClick: fe,
      ref: y,
      style: ie,
      title: p,
      type: G,
      children: f
    })
  );
}
function fp(c, { title: i, separator: l }) {
  return ot(c, "bluesky.url"), "https://bsky.app/intent/compose" + et({
    text: i ? i + l + c : c
  });
}
const O6 = O.forwardRef(
  (c, i) => {
    var l = c, { separator: r, title: o } = l, f = Pe(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "bluesky",
        networkLink: fp,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
O6.displayName = "BlueskyShareButton";
function dp(c, { subject: i, body: l, separator: r }) {
  return "mailto:" + et({ subject: i, body: l ? l + r + c : c });
}
const mp = O.forwardRef(
  (c, i) => {
    var l = c, { body: r, separator: o, subject: f } = l, d = Pe(l, ["body", "separator", "subject"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, d), {
        forwardedRef: i,
        networkName: "email",
        networkLink: dp,
        onClick: (h, g) => {
          window.location.href = g;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: f,
          body: r,
          separator: o || " "
        }
      })
    );
  }
);
mp.displayName = "EmailShareButton";
function hp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#0866FF" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function pp(c, { appId: i, redirectUri: l, to: r }) {
  return "https://www.facebook.com/dialog/send" + et({
    link: c,
    redirect_uri: l || c,
    app_id: i,
    to: r
  });
}
const gp = O.forwardRef((c, i) => {
  var l = c, { appId: r, redirectUri: o, to: f } = l, d = Pe(l, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ _.jsx(
    dt,
    be(ye({}, d), {
      forwardedRef: i,
      networkName: "facebookmessenger",
      networkLink: pp,
      opts: {
        appId: r,
        redirectUri: o,
        to: f
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
gp.displayName = "FacebookMessengerShareButton";
function yp(c, { hashtag: i }) {
  return ot(c, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + et({ u: c, hashtag: i });
}
const j6 = O.forwardRef(
  (c, i) => {
    var l = c, { hashtag: r } = l, o = Pe(l, ["hashtag"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "facebook",
        networkLink: yp,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
j6.displayName = "FacebookShareButton";
function vp() {
  const c = O.useRef(!1);
  return O.useEffect(() => (c.current = !0, () => {
    c.current = !1;
  }), []), O.useCallback(() => c.current, []);
}
function _p(c) {
  var i = c, {
    children: l = (b) => b,
    className: r,
    getCount: o,
    url: f
  } = i, d = Pe(i, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const h = vp(), [g, y] = O.useState(void 0), [p, v] = O.useState(!1);
  return O.useEffect(() => {
    v(!0), o(f, (b) => {
      h() && (y(b), v(!1));
    });
  }, [f]), /* @__PURE__ */ _.jsx("span", be(ye({ className: E6("react-share__ShareCount", r) }, d), { children: !p && g !== void 0 && l(g) }));
}
function vl(c) {
  const i = (l) => /* @__PURE__ */ _.jsx(_p, ye({ getCount: c }, l));
  return i.displayName = `ShareCount(${c.name})`, i;
}
function xp(c, i) {
  const l = `https://graph.facebook.com/?id=${c}&fields=og_object{engagement}`;
  yl(l, (r, o) => {
    i(
      !r && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
vl(xp);
function bp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#00A4DE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function Sp(c, { title: i }) {
  return ot(c, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${c}&title=${i}`;
}
const L6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "hatena",
        networkLink: Sp,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
L6.displayName = "HatenaShareButton";
function Cp(c, i) {
  yl(
    "https://bookmark.hatenaapis.com/count/entry" + et({
      url: c
    }),
    (r, o) => {
      i(o ?? void 0);
    }
  );
}
vl(Cp);
function Tp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#1F1F1F" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function wp(c, { title: i, description: l }) {
  return ot(c, "instapaper.url"), "http://www.instapaper.com/hello2" + et({
    url: c,
    title: i,
    description: l
  });
}
const D6 = O.forwardRef(
  (c, i) => {
    var l = c, { description: r, title: o } = l, f = Pe(l, ["description", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "instapaper",
        networkLink: wp,
        opts: {
          title: o,
          description: r
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
D6.displayName = "InstapaperShareButton";
function zp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#06C755" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function Ap(c, { title: i }) {
  return ot(c, "line.url"), "https://social-plugins.line.me/lineit/share" + et({
    url: c,
    text: i
  });
}
const N6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "line",
        networkLink: Ap,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
N6.displayName = "LineShareButton";
function Ep(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#0077B5" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function Bp(c, { title: i, summary: l, source: r }) {
  return ot(c, "linkedin.url"), "https://linkedin.com/shareArticle" + et({ url: c, mini: "true", title: i, summary: l, source: r });
}
const k6 = O.forwardRef(
  (c, i) => {
    var l = c, { source: r, summary: o, title: f } = l, d = Pe(l, ["source", "summary", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, d), {
        forwardedRef: i,
        networkName: "linkedin",
        networkLink: Bp,
        opts: { title: f, summary: o, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
k6.displayName = "LinkedinShareButton";
function Rp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#00B0EA" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function Mp(c, { title: i, description: l }) {
  return ot(c, "livejournal.url"), "https://www.livejournal.com/update.bml" + et({
    subject: i,
    event: l
  });
}
const F6 = O.forwardRef(
  (c, i) => {
    var l = c, { description: r, title: o } = l, f = Pe(l, ["description", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "livejournal",
        networkLink: Mp,
        opts: {
          title: o,
          description: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
F6.displayName = "LivejournalShareButton";
function Op(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#005FF9" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function jp(c, { title: i, description: l, imageUrl: r }) {
  return ot(c, "mailru.url"), "https://connect.mail.ru/share" + et({
    url: c,
    title: i,
    description: l,
    image_url: r
  });
}
const U6 = O.forwardRef(
  (c, i) => {
    var l = c, { description: r, imageUrl: o, title: f } = l, d = Pe(l, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, d), {
        forwardedRef: i,
        networkName: "mailru",
        networkLink: jp,
        opts: {
          title: f,
          description: r,
          imageUrl: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
U6.displayName = "MailruShareButton";
function Lp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#FF7700" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function Dp(c, { title: i, description: l, image: r }) {
  return ot(c, "ok.url"), "https://connect.ok.ru/offer" + et({
    url: c,
    title: i,
    description: l,
    imageUrl: r
  });
}
const H6 = O.forwardRef(
  (c, i) => {
    var l = c, { description: r, image: o, title: f } = l, d = Pe(l, ["description", "image", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, d), {
        forwardedRef: i,
        networkName: "ok",
        networkLink: Dp,
        opts: {
          title: f,
          description: r,
          image: o
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
H6.displayName = "OKShareButton";
function Np(c, i) {
  window.OK || (window.OK = {
    Share: {
      count: function(f, d) {
        var h, g;
        (g = (h = window.OK.callbacks)[f]) == null || g.call(h, d);
      }
    },
    callbacks: []
  });
  const l = "https://connect.ok.ru/dk", r = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(o, f) {
      var d, h;
      const g = o === "" ? 0 : parseInt(o.replace("react-share-", ""), 10);
      (h = (d = window.OK.callbacks)[g]) == null || h.call(d, f === "" ? void 0 : parseInt(f, 10));
    }
  }, window.OK.callbacks.push(i), yl(
    l + et({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: c
    })
  );
}
vl(Np);
function kp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#E60023" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function Fp(c, { media: i, description: l, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (ot(c, "pinterest.url"), ot(i, "pinterest.media"), "https://pinterest.com/pin/create/button/" + et({
    url: c,
    media: i,
    description: l
  }));
}
const Q6 = O.forwardRef(
  (c, i) => {
    var l = c, { description: r, media: o, pinId: f } = l, d = Pe(l, ["description", "media", "pinId"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, d), {
        forwardedRef: i,
        networkName: "pinterest",
        networkLink: Fp,
        opts: {
          media: o,
          description: r,
          pinId: f
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
Q6.displayName = "PinterestShareButton";
function Up(c, i) {
  yl(
    "https://api.pinterest.com/v1/urls/count.json" + et({
      url: c
    }),
    (r, o) => {
      i(o ? o.count : void 0);
    }
  );
}
vl(Up);
function Hp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#EF3F56" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Qp(c, { title: i }) {
  return ot(c, "pocket.url"), "https://getpocket.com/save" + et({
    url: c,
    title: i
  });
}
const Y6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "pocket",
        networkLink: Qp,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Y6.displayName = "PocketShareButton";
function Yp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#FF4500" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function qp(c, { title: i }) {
  return ot(c, "reddit.url"), "https://www.reddit.com/submit" + et({
    url: c,
    title: i
  });
}
const q6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "reddit",
        networkLink: qp,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
q6.displayName = "RedditShareButton";
function Vp(c, { title: i }) {
  return ot(c, "gab.url"), "https://gab.com/compose" + et({
    url: c,
    text: i
  });
}
const V6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "gab",
        networkLink: Vp,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
V6.displayName = "GabShareButton";
function Gp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#00d178" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Kp(c, i) {
  const l = `https://www.reddit.com/api/info.json?limit=1&url=${c}`;
  yl(l, { param: "jsonp" }, (r, o) => {
    i(
      !r && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
vl(Kp);
function Xp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#26A5E4" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function Zp(c, { title: i }) {
  return ot(c, "telegram.url"), "https://telegram.me/share/url" + et({
    url: c,
    text: i
  });
}
const G6 = O.forwardRef(
  (c, i) => {
    var l = c, { title: r } = l, o = Pe(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, o), {
        forwardedRef: i,
        networkName: "telegram",
        networkLink: Zp,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
G6.displayName = "TelegramShareButton";
function Jp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#000000" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function Ip(c, { title: i }) {
  return ot(c, "threads.url"), "https://threads.net/intent/post" + et({
    url: c,
    text: i
  });
}
const K6 = O.forwardRef(
  (c, i) => {
    var l = c, { hashtags: r, related: o, title: f, via: d } = l, h = Pe(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, h), {
        forwardedRef: i,
        networkName: "threads",
        networkLink: Ip,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
K6.displayName = "ThreadsShareButton";
function Wp(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#36465D" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function $p(c, {
  title: i,
  caption: l,
  tags: r,
  posttype: o
}) {
  return ot(c, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + et({
    canonicalUrl: c,
    title: i,
    caption: l,
    tags: r,
    posttype: o
  });
}
const X6 = O.forwardRef(
  (c, i) => {
    var l = c, { caption: r, posttype: o, tags: f, title: d } = l, h = Pe(l, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, h), {
        forwardedRef: i,
        networkName: "tumblr",
        networkLink: $p,
        opts: {
          title: d,
          tags: (f || []).join(","),
          caption: r,
          posttype: o || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
X6.displayName = "TumblrShareButton";
function Pp(c, i) {
  return yl(
    "https://api.tumblr.com/v2/share/stats" + et({
      url: c
    }),
    (r, o) => {
      i(!r && o && o.response ? o.response.note_count : void 0);
    }
  );
}
vl(Pp);
function eg(c, {
  title: i,
  via: l,
  hashtags: r = [],
  related: o = []
}) {
  return ot(c, "x.url"), ot(Array.isArray(r), "x.hashtags is not an array"), ot(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + et({
    url: c,
    text: i,
    via: l,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const Z6 = O.forwardRef(
  (c, i) => {
    var l = c, { hashtags: r, related: o, title: f, via: d } = l, h = Pe(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, h), {
        forwardedRef: i,
        networkName: "twitter",
        networkLink: eg,
        opts: {
          hashtags: r,
          title: f,
          via: d,
          related: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Z6.displayName = "XShareButton";
const J6 = O.forwardRef((c, i) => /* @__PURE__ */ _.jsx(Z6, be(ye({}, c), { ref: i })));
J6.displayName = "TwitterShareButton";
function tg(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#7360F2" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function ng(c, { title: i, separator: l }) {
  return ot(c, "viber.url"), "viber://forward" + et({
    text: i ? i + l + c : c
  });
}
const I6 = O.forwardRef(
  (c, i) => {
    var l = c, { separator: r, title: o } = l, f = Pe(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "viber",
        networkLink: ng,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
I6.displayName = "ViberShareButton";
function ag(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#0077FF" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function ig(c, { title: i, image: l, noParse: r, noVkLinks: o }) {
  return ot(c, "vk.url"), "https://vk.com/share.php" + et({
    url: c,
    title: i,
    image: l,
    noparse: r ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const W6 = O.forwardRef(
  (c, i) => {
    var l = c, { image: r, noParse: o, noVkLinks: f, title: d } = l, h = Pe(l, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, h), {
        forwardedRef: i,
        networkName: "vk",
        networkLink: ig,
        opts: {
          title: d,
          image: r,
          noParse: o,
          noVkLinks: f
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
W6.displayName = "VKShareButton";
function lg(c, i) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, f) => {
      var d, h;
      return (h = (d = window.VK.callbacks) == null ? void 0 : d[o]) == null ? void 0 : h.call(d, f);
    }
  }, window.VK.callbacks = [];
  const l = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(i), yl(
    l + et({
      act: "count",
      index: r,
      url: c
    })
  );
}
vl(lg);
function rg(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#E6162D" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function ug(c, { title: i, image: l }) {
  return ot(c, "weibo.url"), "http://service.weibo.com/share/share.php" + et({
    url: c,
    title: i,
    pic: l
  });
}
const $6 = O.forwardRef(
  (c, i) => {
    var l = c, { image: r, title: o } = l, f = Pe(l, ["image", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "weibo",
        networkLink: ug,
        opts: {
          title: o,
          image: r
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
$6.displayName = "WeiboShareButton";
function sg(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#25D366" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function og(c, { title: i, separator: l }) {
  return ot(c, "whatsapp.url"), "https://api.whatsapp.com/send" + et({
    text: i ? i + l + c : c
  });
}
const P6 = O.forwardRef(
  (c, i) => {
    var l = c, { separator: r, title: o } = l, f = Pe(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "whatsapp",
        networkLink: og,
        opts: {
          title: o,
          separator: r || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
P6.displayName = "WhatsappShareButton";
function cg(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#4526CE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function fg(c, { quote: i, hashtag: l }) {
  return ot(c, "workplace.url"), "https://work.facebook.com/sharer.php" + et({
    u: c,
    quote: i,
    hashtag: l
  });
}
const em = O.forwardRef(
  (c, i) => {
    var l = c, { hashtag: r, quote: o } = l, f = Pe(l, ["hashtag", "quote"]);
    return /* @__PURE__ */ _.jsx(
      dt,
      be(ye({}, f), {
        forwardedRef: i,
        networkName: "workplace",
        networkLink: fg,
        opts: {
          quote: o,
          hashtag: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
em.displayName = "WorkplaceShareButton";
function dg(c) {
  return /* @__PURE__ */ _.jsx(bt, be(ye({ color: "#000000" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const mg = "Modern Flash", hg = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", pg = "/modern-flash-og.png", h2 = "https://modern-flash.pro", gg = (c) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", c), () => window.removeEventListener("popstate", c)), yg = () => typeof window < "u" ? window.location.href : h2, vg = () => h2, tm = [
  {
    name: "WhatsApp",
    Button: P6,
    Icon: sg,
    getProps: (c, i) => ({ url: c, title: i, separator: " - " })
  },
  {
    name: "Facebook",
    Button: j6,
    Icon: hp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Twitter",
    Button: J6,
    Icon: dg,
    getProps: (c, i, l) => ({ url: c, title: `${i} - ${l}` })
  },
  {
    name: "LinkedIn",
    Button: k6,
    Icon: Ep,
    getProps: (c, i, l) => ({ url: c, title: i, summary: l })
  },
  {
    name: "Reddit",
    Button: q6,
    Icon: Yp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Telegram",
    Button: G6,
    Icon: Xp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Bluesky",
    Button: O6,
    Icon: ap,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Threads",
    Button: K6,
    Icon: Jp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Pinterest",
    Button: Q6,
    Icon: kp,
    getProps: (c, i, l, r) => ({ url: c, media: r, description: i })
  },
  {
    name: "Pocket",
    Button: Y6,
    Icon: Hp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Tumblr",
    Button: X6,
    Icon: Wp,
    getProps: (c, i, l) => ({ url: c, title: i, caption: l })
  },
  {
    name: "Line",
    Button: N6,
    Icon: zp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Viber",
    Button: I6,
    Icon: tg,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "VK",
    Button: W6,
    Icon: ag,
    getProps: (c, i, l, r) => ({ url: c, title: i, description: l, image: r })
  },
  {
    name: "Weibo",
    Button: $6,
    Icon: rg,
    getProps: (c, i, l, r) => ({ url: c, title: i, image: r })
  },
  {
    name: "Workplace",
    Button: em,
    Icon: cg,
    getProps: (c, i) => ({ url: c, quote: i })
  },
  {
    name: "Hatena",
    Button: L6,
    Icon: bp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Instapaper",
    Button: D6,
    Icon: Tp,
    getProps: (c, i, l) => ({ url: c, title: i, description: l })
  },
  {
    name: "LiveJournal",
    Button: F6,
    Icon: Rp,
    getProps: (c, i, l) => ({ url: c, title: i, description: l })
  },
  {
    name: "Mail.ru",
    Button: U6,
    Icon: Op,
    getProps: (c, i, l, r) => ({ url: c, title: i, description: l, imageUrl: r })
  },
  {
    name: "OK",
    Button: H6,
    Icon: Lp,
    getProps: (c, i, l, r) => ({ url: c, title: i, description: l, image: r })
  },
  {
    name: "Gab",
    Button: V6,
    Icon: Gp,
    getProps: (c, i) => ({ url: c, title: i })
  }
], _g = tm.slice(0, 4), xg = tm.slice(4);
function bg(c, i) {
  if (/^https?:\/\//i.test(c)) return c;
  try {
    const l = new URL(i);
    return new URL(c, l.origin).toString();
  } catch {
    return c;
  }
}
function Sg(c) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(c) : new Promise((i, l) => {
    try {
      const r = document.createElement("textarea");
      r.value = c, r.style.position = "fixed", r.style.opacity = "0", document.body.appendChild(r), r.select(), document.execCommand("copy"), document.body.removeChild(r), i();
    } catch (r) {
      l(r);
    }
  });
}
function Cg({
  isOpen: c,
  onClose: i,
  url: l,
  title: r = mg,
  description: o = hg,
  image: f,
  theme: d = "default"
}) {
  var H;
  const p = d === "budbuddies" ? {
    backdrop: "rgba(17, 6, 23, 0.82)",
    panelBg: "linear-gradient(160deg, #2D1538 0%, #1B0B24 100%)",
    panelBorder: "1px solid rgba(138, 106, 173, 0.35)",
    headerBg: "rgba(21, 9, 28, 0.92)",
    divider: "rgba(138, 106, 173, 0.24)",
    surfaceBg: "rgba(49, 24, 62, 0.78)",
    surfaceHoverBg: "rgba(68, 34, 86, 0.95)",
    surfaceBorder: "rgba(138, 106, 173, 0.28)",
    accent: "#FFCB07",
    accentBorder: "rgba(255, 203, 7, 0.55)",
    figureBg: "rgba(19, 8, 25, 0.72)",
    previewBg: "radial-gradient(ellipse at 50% 40%, #472154 0%, #24122D 62%, #130819 100%)",
    previewBadgeBg: "rgba(19, 8, 25, 0.84)",
    previewBadgeBorder: "rgba(255, 203, 7, 0.32)",
    previewBadgeText: "#F8ECC3",
    figcaptionBg: "rgba(21, 9, 28, 0.92)",
    headingText: "#F8ECC3",
    mutedText: "#C4B2D9",
    bodyText: "#E8DCF5",
    copyIconBg: "rgba(24, 10, 32, 0.9)",
    copiedIconBg: "#8A6AAD",
    copiedBadgeText: "#FFCB07",
    copiedBadgeBg: "rgba(255, 203, 7, 0.16)",
    copiedBadgeBorder: "rgba(255, 203, 7, 0.45)"
  } : d === "light" ? {
    backdrop: "rgba(15, 23, 42, 0.42)",
    panelBg: "linear-gradient(160deg, #FFFFFF 0%, #F4F6F9 100%)",
    panelBorder: "1px solid rgba(15, 23, 42, 0.12)",
    headerBg: "rgba(255, 255, 255, 0.94)",
    divider: "rgba(15, 23, 42, 0.08)",
    surfaceBg: "#FFFFFF",
    surfaceHoverBg: "#F1F5F9",
    surfaceBorder: "rgba(15, 23, 42, 0.1)",
    accent: "#0F172A",
    accentBorder: "rgba(15, 23, 42, 0.28)",
    figureBg: "#F8FAFC",
    previewBg: "radial-gradient(ellipse at 50% 40%, #FFFFFF 0%, #F4F6F9 65%, #E6ECF4 100%)",
    previewBadgeBg: "rgba(255, 255, 255, 0.92)",
    previewBadgeBorder: "rgba(15, 23, 42, 0.12)",
    previewBadgeText: "#0F172A",
    figcaptionBg: "#FFFFFF",
    headingText: "#0F172A",
    mutedText: "#64748B",
    bodyText: "#334155",
    copyIconBg: "#F1F5F9",
    copiedIconBg: "#0F172A",
    copiedBadgeText: "#065F46",
    copiedBadgeBg: "rgba(16, 185, 129, 0.12)",
    copiedBadgeBorder: "rgba(16, 185, 129, 0.35)"
  } : d === "solvx" ? {
    backdrop: "rgba(6, 10, 20, 0.84)",
    panelBg: "linear-gradient(160deg, #0F172A 0%, #060A14 100%)",
    panelBorder: "1px solid rgba(56, 189, 248, 0.28)",
    headerBg: "rgba(6, 10, 20, 0.92)",
    divider: "rgba(148, 163, 184, 0.16)",
    surfaceBg: "rgba(15, 23, 42, 0.85)",
    surfaceHoverBg: "rgba(30, 41, 59, 0.98)",
    surfaceBorder: "rgba(56, 189, 248, 0.2)",
    accent: "#38BDF8",
    accentBorder: "rgba(56, 189, 248, 0.55)",
    figureBg: "rgba(6, 10, 20, 0.72)",
    previewBg: "radial-gradient(ellipse at 30% 30%, rgba(56, 189, 248, 0.22) 0%, #0F172A 55%, #060A14 100%)",
    previewBadgeBg: "rgba(6, 10, 20, 0.86)",
    previewBadgeBorder: "rgba(56, 189, 248, 0.35)",
    previewBadgeText: "#E0F2FE",
    figcaptionBg: "rgba(15, 23, 42, 0.94)",
    headingText: "#F8FAFC",
    mutedText: "#94A3B8",
    bodyText: "#CBD5E1",
    copyIconBg: "rgba(15, 23, 42, 0.9)",
    copiedIconBg: "#0284C7",
    copiedBadgeText: "#38BDF8",
    copiedBadgeBg: "rgba(56, 189, 248, 0.16)",
    copiedBadgeBorder: "rgba(56, 189, 248, 0.45)"
  } : {
    backdrop: "rgba(2, 6, 23, 0.78)",
    panelBg: "#213fd4",
    panelBorder: "1px solid rgba(148, 163, 184, 0.25)",
    headerBg: "rgba(15, 23, 42, 0.95)",
    divider: "rgba(148, 163, 184, 0.2)",
    surfaceBg: "rgba(30, 41, 59, 0.72)",
    surfaceHoverBg: "rgba(51, 65, 85, 0.95)",
    surfaceBorder: "rgba(148, 163, 184, 0.2)",
    accent: "#17A1AC",
    accentBorder: "rgba(23, 161, 172, 0.55)",
    figureBg: "rgba(2, 6, 23, 0.65)",
    previewBg: "#064e3b",
    previewBadgeBg: "rgba(2, 6, 23, 0.78)",
    previewBadgeBorder: "rgba(255, 255, 255, 0.14)",
    previewBadgeText: "#ffffff",
    figcaptionBg: "rgba(15, 23, 42, 0.9)",
    headingText: "#ffffff",
    mutedText: "#94a3b8",
    bodyText: "#cbd5e1",
    copyIconBg: "rgba(15, 23, 42, 0.85)",
    copiedIconBg: "#15868F",
    copiedBadgeText: "#5eead4",
    copiedBadgeBg: "rgba(21, 134, 143, 0.25)",
    copiedBadgeBorder: "rgba(21, 134, 143, 0.45)"
  }, [v, b] = O.useState(!1), [T, z] = O.useState(!1), S = O.useRef(null), A = O.useSyncExternalStore(gg, yg, vg), k = l || A || h2, F = typeof document < "u" && ((H = document.querySelector('meta[property="og:image"]')) == null ? void 0 : H.getAttribute("content")) || void 0, D = f || F || pg, G = bg(D, k), Q = (() => {
    try {
      return new URL(k).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (O.useEffect(() => {
    if (!c) return;
    const V = (W) => {
      W.key === "Escape" && (W.stopPropagation(), i());
    };
    return window.addEventListener("keydown", V, !0), () => {
      window.removeEventListener("keydown", V, !0);
    };
  }, [c, i]), O.useEffect(() => () => {
    S.current !== null && window.clearTimeout(S.current);
  }, []), !c || typeof document > "u")
    return null;
  const Z = async () => {
    try {
      await Sg(k), b(!0), S.current !== null && window.clearTimeout(S.current), S.current = window.setTimeout(() => {
        b(!1);
      }, 2e3);
    } catch {
    }
  }, U = ({ name: V, Button: W, Icon: le, getProps: fe }) => {
    const pe = fe(k, r, o, G);
    return /* @__PURE__ */ _.jsx(
      W,
      {
        ...pe,
        className: "pd-share-network-btn",
        onClick: () => i(),
        children: /* @__PURE__ */ _.jsxs(
          "div",
          {
            title: `Share to ${V}`,
            "aria-label": `Share to ${V}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ _.jsx(le, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ _.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: V })
            ]
          }
        )
      },
      V
    );
  };
  return G7.createPortal(
    /* @__PURE__ */ _.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (V) => {
          V.target === V.currentTarget && i();
        },
        children: [
          /* @__PURE__ */ _.jsx("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${p.backdrop};
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .pd-share-panel {
          width: 100%;
          max-width: 720px;
          max-height: min(88dvh, 720px);
          background: ${p.panelBg};
          color: ${p.headingText};
          border: ${p.panelBorder};
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .pd-share-body {
          padding: 20px;
          overflow-y: auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 680px) {
          .pd-share-body {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: start;
          }
          .pd-share-col-right {
            padding-left: 20px;
            border-left: 1px solid ${p.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid ${p.surfaceBorder};
          background: ${p.surfaceBg};
          color: ${p.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${p.surfaceHoverBg};
          border-color: ${p.accentBorder};
          color: ${p.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${p.accent};
          outline-offset: 2px;
        }
        .pd-share-copy-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 10px;
          border-radius: 12px;
          border: 1px solid ${p.surfaceBorder};
          background: ${p.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${p.surfaceHoverBg};
          border-color: ${p.accentBorder};
        }
        .pd-share-network-btn {
          display: flex !important;
          width: 100% !important;
          padding: 0 !important;
          border: none !important;
          background: transparent !important;
          border-radius: 12px;
        }
        .pd-share-network-row {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 12px;
          background: ${p.surfaceBg};
          border: 1px solid ${p.surfaceBorder};
          color: ${p.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${p.surfaceHoverBg};
          border-color: ${p.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${p.surfaceBorder};
          background: ${p.surfaceBg};
          color: ${p.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${p.surfaceHoverBg};
          border-color: ${p.accentBorder};
          color: ${p.headingText};
        }
      ` }),
          /* @__PURE__ */ _.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ _.jsxs(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: `1px solid ${p.divider}`,
                  background: p.headerBg
                },
                children: [
                  /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          color: p.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ _.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ _.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ _.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ _.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ _.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: p.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: i,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ _.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ _.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ _.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ _.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ _.jsxs(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: `1px solid ${p.surfaceBorder}`,
                      background: p.figureBg,
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ _.jsxs(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: p.previewBg
                          },
                          children: [
                            /* @__PURE__ */ _.jsx(
                              "img",
                              {
                                src: D,
                                alt: r,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ _.jsxs(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  top: "8px",
                                  left: "8px",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  padding: "3px 8px",
                                  borderRadius: "999px",
                                  background: p.previewBadgeBg,
                                  color: p.previewBadgeText,
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: `1px solid ${p.previewBadgeBorder}`
                                },
                                children: [
                                  /* @__PURE__ */ _.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ _.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ _.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ _.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ _.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${p.divider}`,
                            background: p.figcaptionBg
                          },
                          children: [
                            /* @__PURE__ */ _.jsx(
                              "span",
                              {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.06em",
                                  color: p.mutedText,
                                  display: "block"
                                },
                                children: Q
                              }
                            ),
                            /* @__PURE__ */ _.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: p.headingText }, children: r }),
                            o && /* @__PURE__ */ _.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: p.bodyText, lineHeight: 1.4 }, children: o })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: Z,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ _.jsx(
                        "div",
                        {
                          style: {
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            background: v ? p.copiedIconBg : p.copyIconBg,
                            color: "#ffffff"
                          },
                          children: v ? /* @__PURE__ */ _.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ _.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ _.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ _.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ _.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ _.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ _.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: p.headingText }, children: v ? "Link Copied!" : "Copy Link" }),
                          v && /* @__PURE__ */ _.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: p.copiedBadgeText,
                                background: p.copiedBadgeBg,
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: `1px solid ${p.copiedBadgeBorder}`
                              },
                              children: "Copied"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ _.jsx(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              color: p.mutedText,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              marginTop: "2px"
                            },
                            children: k
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                _g.map(U),
                /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => z((V) => !V),
                    "aria-expanded": T,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ _.jsx("span", { children: T ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ _.jsx(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          style: {
                            transform: T ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ _.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                T && /* @__PURE__ */ _.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: xg.map(U) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Tg({ size: c = 20 }) {
  return /* @__PURE__ */ _.jsxs(
    "svg",
    {
      width: c,
      height: c,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ _.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ _.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ _.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const z5 = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, wg = O.forwardRef(function({
  size: i = "md",
  onClick: l,
  ariaLabel: r = "Share",
  disabled: o = !1,
  className: f,
  style: d,
  soundEnabled: h = !0,
  url: g,
  title: y,
  description: p,
  image: v,
  tone: b = "light",
  dialogTheme: T = "default"
}, z) {
  const [S, A] = O.useState(!1), [k, F] = O.useState(!1), [D, G] = O.useState(!1), [Q, Z] = O.useState(!1), U = z5[i] ?? z5.md, H = S || k, V = b === "dark" ? "#0F172A" : "#FFFFFF", W = b === "dark" ? "#0F172A" : "#FFFFFF", le = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: U.dimension,
    height: U.dimension,
    minWidth: U.dimension,
    minHeight: U.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: H ? b === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: H ? b === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: H ? b === "dark" ? "#0F172A" : "#FFFFFF" : V,
    boxShadow: H ? b === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: k ? "scale(0.97)" : H ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: o ? "not-allowed" : "pointer",
    opacity: o ? 0.4 : 1,
    outline: D ? `2px solid ${W}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, fe = () => {
    if (!o && (A(!0), h))
      try {
        Ct("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, pe = (ie) => {
    if (!o) {
      if (h)
        try {
          Ct("ui/click-01", { volume: 0.35 });
        } catch {
        }
      l ? l(ie) : Z(!0);
    }
  };
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "button",
      {
        ref: z,
        type: "button",
        "aria-label": r,
        title: r,
        disabled: o,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: le,
        onClick: o ? void 0 : pe,
        onMouseEnter: fe,
        onMouseLeave: () => {
          A(!1), F(!1);
        },
        onMouseDown: () => !o && F(!0),
        onMouseUp: () => !o && F(!1),
        onFocus: () => G(!0),
        onBlur: () => {
          G(!1), F(!1);
        },
        children: /* @__PURE__ */ _.jsx(Tg, { size: U.iconSize })
      }
    ),
    !l && /* @__PURE__ */ _.jsx(
      Cg,
      {
        isOpen: Q,
        onClose: () => Z(!1),
        url: g,
        title: y,
        description: p,
        image: v,
        theme: T
      }
    )
  ] });
}), zg = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
}, Ag = {
  front: 1,
  back: 6,
  right: 2,
  left: 5,
  top: 3,
  bottom: 4
}, O1 = [
  "front",
  "right",
  "top",
  "left",
  "bottom",
  "back"
], fr = 320, Eg = 58, Rs = O.forwardRef(
  function({
    size: i = 320,
    width: l = "100%",
    height: r = "100%",
    className: o,
    style: f,
    color: d = "#FFFFFF",
    pipColor: h,
    strokeColor: g,
    cornerRadius: y = 12,
    faces: p,
    initialRotation: v,
    rotation: b,
    focalLength: T = K1.focalLength,
    cameraDistance: z = K1.distance,
    autoSpin: S = !0,
    autoSpinSpeed: A,
    interactive: k = !0,
    showControls: F = !0,
    shareRightOffset: D,
    onRollComplete: G,
    onFaceChange: Q,
    onHomeFocusChange: Z,
    onPlay: U,
    onComplete: H
  }, V) {
    const [W, le] = O.useState("poker"), [fe, pe] = O.useState(S), [ie, oe] = O.useState(!1), [K, I] = O.useState(!1), [$, re] = O.useState("settings"), [Ce, rt] = O.useState(!1), [mt, Rt] = O.useState(0), [w, X] = O.useState(F ? "splash" : "showcase"), de = `pokerDiceFloorShadow-${O.useId().replace(/:/g, "")}`, ce = O.useRef(null), ue = O.useRef(null), Se = O.useRef(null), we = O.useRef(null), te = O.useRef(null), he = O.useMemo(() => ({ ...W === "poker" ? zg : Ag, ...p }), [W, p]), Je = O.useRef({
      rx: (v == null ? void 0 : v.rx) ?? -24,
      ry: (v == null ? void 0 : v.ry) ?? 34,
      rz: (v == null ? void 0 : v.rz) ?? 0,
      liftY: 0,
      scale: 1
    }), [Mt, Wt] = O.useState(() => ({
      ...Je.current
    })), ut = O.useRef(null), je = O.useRef({
      active: !1,
      pointerId: -1,
      lastX: 0,
      lastY: 0
    }), Le = O.useRef(
      A1(Je.current)
    ), Ve = O.useCallback(() => {
      const J = { ...Je.current };
      Wt(J);
      const ee = A1(J);
      ee !== Le.current && (Le.current = ee, Q == null || Q(ee));
    }, [Q]), at = O.useCallback(() => {
      ut.current && (ut.current.kill(), ut.current = null);
    }, []), st = O.useCallback(
      (J, ee = 0.75) => {
        at(), pe(!1);
        const _e = Je.current;
        ut.current = Fe.to(_e, {
          rx: J.rx ?? _e.rx,
          ry: J.ry ?? _e.ry,
          rz: J.rz ?? _e.rz,
          liftY: 0,
          scale: 1,
          duration: ee,
          ease: "power3.out",
          onUpdate: Ve
        });
      },
      [at, Ve]
    ), Ut = O.useCallback(
      (J, ee = 90, _e = 0.55) => {
        at(), pe(!1);
        const Te = Je.current, De = J === "x" ? "rx" : J === "y" ? "ry" : "rz";
        ut.current = Fe.to(Te, {
          [De]: Te[De] + ee,
          duration: _e,
          ease: "power2.inOut",
          onUpdate: Ve
        });
      },
      [at, Ve]
    ), $t = O.useCallback(
      (J, ee) => {
        var Li, ma, Di;
        at(), pe(!1);
        const _e = (ee == null ? void 0 : ee.duration) ?? 1.15, Te = (ee == null ? void 0 : ee.spins) ?? 2, De = c5[J], Ie = Je.current, ln = Math.round(Ie.rx / 360), da = Math.round(Ie.ry / 360), jt = Math.round(Ie.rz / 360), Tn = ((Li = ee == null ? void 0 : ee.tilt) == null ? void 0 : Li.rx) ?? 0, Qt = ((ma = ee == null ? void 0 : ee.tilt) == null ? void 0 : ma.ry) ?? 0, _l = ((Di = ee == null ? void 0 : ee.tilt) == null ? void 0 : Di.rz) ?? 0, Sr = (ln + Te) * 360 + De.rx + Tn, Ns = (da + Te) * 360 + De.ry + Qt, xl = (jt + (Te > 0 ? 1 : 0)) * 360 + De.rz + _l, $a = Fe.timeline({
          onUpdate: Ve,
          onComplete: () => {
            G == null || G(J, he[J]);
          }
        });
        $a.to(
          Ie,
          {
            rx: Sr,
            ry: Ns,
            rz: xl,
            duration: _e,
            ease: "power3.out"
          },
          0
        ), $a.to(
          Ie,
          {
            liftY: -36,
            scale: 1.08,
            duration: _e * 0.42,
            ease: "power2.out"
          },
          0
        ).to(
          Ie,
          {
            liftY: 0,
            scale: 1,
            duration: _e * 0.58,
            ease: "bounce.out"
          },
          _e * 0.42
        ), ut.current = $a;
      },
      [he, G, at, Ve]
    ), Ht = O.useCallback(
      (J) => {
        const ee = O1[Math.floor(Math.random() * O1.length)];
        return $t(ee, J), ee;
      },
      [$t]
    ), Yn = O.useCallback(() => {
      Ce ? X("playing") : H == null || H();
    }, [Ce, H]), na = O.useCallback(() => {
      rt(!1), X("splash");
    }, []);
    O.useImperativeHandle(
      V,
      () => ({
        spinTo: st,
        spinAxis: Ut,
        roll: Ht,
        rollToFace: $t,
        getRotation: () => ({
          rx: Je.current.rx,
          ry: Je.current.ry,
          rz: Je.current.rz
        }),
        stop: at
      }),
      [Ht, $t, Ut, st, at]
    ), O.useEffect(() => {
      b && st(b, 0.4);
    }, [b == null ? void 0 : b.rx, b == null ? void 0 : b.ry, b == null ? void 0 : b.rz, st]);
    const Sn = (A == null ? void 0 : A.rx) ?? 32, aa = (A == null ? void 0 : A.ry) ?? 48, nn = (A == null ? void 0 : A.rz) ?? 18;
    O.useEffect(() => {
      if (!fe)
        return;
      at();
      const J = (ee, _e) => {
        const Te = Math.min(_e, 50) / 1e3;
        Je.current.rx += Sn * Te, Je.current.ry += aa * Te, Je.current.rz += nn * Te, Ve();
      };
      return Fe.ticker.add(J), () => {
        Fe.ticker.remove(J);
      };
    }, [fe, Sn, aa, nn, at, Ve]), O.useEffect(() => () => {
      at();
    }, [at]), O.useEffect(() => {
      Se.current && Fe.to(Se.current, {
        rotation: ie ? 45 : 0,
        scale: ie ? 1.08 : 1,
        duration: 0.28,
        ease: "back.out(1.7)"
      }), ie && ce.current && Fe.fromTo(
        ce.current,
        { xPercent: -50, opacity: 0, y: 12, scale: 0.94 },
        { xPercent: -50, opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power3.out" }
      );
    }, [ie]), O.useEffect(() => {
      w === "showcase" && (Z == null || Z($ === "home"), ue.current && ($ === "settings" ? As(ue.current) : K || Bu(ue.current)));
    }, [$, Z, w, K]), O.useEffect(() => () => {
      Z == null || Z(!1);
    }, [Z]), O.useEffect(() => {
      if (!F || w !== "showcase")
        return;
      const J = (ee) => {
        switch (ee.key) {
          case "ArrowLeft":
          case "ArrowUp":
          case "Backspace": {
            if (ee.preventDefault(), ie) {
              oe(!1), re("settings");
              return;
            }
            if (ee.key === "Backspace" && $ === "home") {
              H == null || H();
              return;
            }
            re((_e) => _e === "settings" ? "home" : "settings");
            break;
          }
          case "ArrowRight":
          case "ArrowDown": {
            ee.preventDefault(), ie && oe(!1), re((_e) => _e === "home" ? "settings" : "home");
            break;
          }
          case "Enter":
          case " ": {
            ee.preventDefault(), $ === "settings" ? oe((_e) => !_e) : $ === "home" && (oe(!1), H == null || H());
            break;
          }
          case "Escape": {
            ee.preventDefault(), ie ? oe(!1) : H == null || H();
            break;
          }
        }
      };
      return window.addEventListener("keydown", J), () => window.removeEventListener("keydown", J);
    }, [ie, $, H, F, w]), O.useEffect(() => {
      if (!ie)
        return;
      const J = (ee) => {
        var Te, De;
        const _e = ee.target;
        _e && !((Te = ce.current) != null && Te.contains(_e)) && !((De = ue.current) != null && De.contains(_e)) && oe(!1);
      };
      return window.addEventListener("pointerdown", J), () => {
        window.removeEventListener("pointerdown", J);
      };
    }, [ie]);
    const ca = (J) => {
      k && (at(), pe(!1), J.currentTarget.setPointerCapture(J.pointerId), je.current = {
        active: !0,
        pointerId: J.pointerId,
        lastX: J.clientX,
        lastY: J.clientY
      });
    }, Ba = (J) => {
      if (!je.current.active)
        return;
      const ee = J.clientX - je.current.lastX, _e = J.clientY - je.current.lastY;
      je.current.lastX = J.clientX, je.current.lastY = J.clientY, J.shiftKey ? Je.current.rz += ee * 0.7 : (Je.current.ry -= ee * 0.65, Je.current.rx += _e * 0.65), Ve();
    }, Ra = (J) => {
      je.current.active && je.current.pointerId === J.pointerId && (je.current.active = !1, J.currentTarget.hasPointerCapture(J.pointerId) && J.currentTarget.releasePointerCapture(J.pointerId));
    }, an = Math.max(0, Math.min(0.28, y / 12 * 0.14)), fa = O.useMemo(
      () => w7({
        halfSize: Eg * Mt.scale,
        rotation: Mt,
        camera: {
          focalLength: T,
          distance: z,
          cx: fr / 2,
          cy: fr / 2 - 12
        },
        offset: { x: 0, y: Mt.liftY, z: 0 },
        cornerRatio: an
      }),
      [z, an, T, Mt]
    ), Ma = O.useMemo(
      () => T7(fa, an),
      [fa, an]
    ), Cn = O.useMemo(
      () => A1(Mt),
      [Mt]
    ), ve = Math.max(0.65, 1 + Mt.liftY / 110), me = Math.max(0.18, 0.36 + Mt.liftY / 160), ne = (J) => `${(Math.round(J) % 360 + 360) % 360}°`, Qe = (J) => ({
      minHeight: "36px",
      padding: "6px 8px",
      borderRadius: Be.radii.pill,
      border: J ? `1px solid ${Be.palette.primary}` : "1px solid rgba(255, 255, 255, 0.16)",
      background: J ? Be.palette.primary : Be.palette.surfaceFrosted,
      color: J ? Be.palette.textPrimary : "#FFFFFF",
      fontSize: "13px",
      fontWeight: Be.typography.weights.bold,
      fontFamily: Be.typography.fontFamily,
      letterSpacing: "-0.01em",
      cursor: "pointer",
      boxShadow: J ? Be.shadows.insetBevel : "none"
    });
    return /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `flash-poker-dice ${o ?? ""}`.trim(),
        role: "region",
        "aria-label": "3D Poker Dice Engine",
        style: {
          width: l,
          height: r,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          boxSizing: "border-box",
          userSelect: "none",
          overflow: "hidden",
          ...f
        },
        children: [
          w !== "showcase" && /* @__PURE__ */ _.jsx(A6, {}),
          w !== "showcase" && /* @__PURE__ */ _.jsx(
            "div",
            {
              style: {
                position: "absolute",
                bottom: "clamp(12px, 2vh, 20px)",
                right: D ?? "clamp(12px, 2vw, 24px)",
                zIndex: 36,
                display: "flex",
                justifyContent: "flex-end"
              },
              children: /* @__PURE__ */ _.jsx(
                wg,
                {
                  size: "fat",
                  title: "Poker Dice",
                  description: "Interactive five-die poker dice stage with vector graphics, physics, and retro audio.",
                  image: "/poker-dice-og.png"
                }
              )
            }
          ),
          w === "splash" ? /* @__PURE__ */ _.jsx(
            j7,
            {
              isResume: Ce,
              onBack: Yn,
              onStart: () => {
                rt(!0), Rt((J) => J + 1), X("playing"), U == null || U();
              },
              onHomeFocusChange: Z,
              onExit: H
            }
          ) : w === "playing" ? /* @__PURE__ */ _.jsx(
            V7,
            {
              onExitToSplash: na,
              onShowRules: na,
              onHomeFocusChange: Z,
              onExit: H
            },
            `poker-dice-game-${mt}`
          ) : /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsx(
              "div",
              {
                ref: we,
                style: {
                  flex: 1,
                  minHeight: 0,
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1
                },
                children: /* @__PURE__ */ _.jsxs(
                  "svg",
                  {
                    width: i,
                    height: i,
                    viewBox: `0 0 ${fr} ${fr}`,
                    role: "img",
                    "aria-label": `3D die showing ${String(
                      typeof he[Cn] == "object" ? he[Cn].label ?? Cn : he[Cn]
                    )}`,
                    onPointerDown: ca,
                    onPointerMove: Ba,
                    onPointerUp: Ra,
                    onPointerCancel: Ra,
                    style: {
                      maxWidth: "100%",
                      maxHeight: "100%",
                      touchAction: "none",
                      cursor: k ? "grab" : "default",
                      overflow: "visible",
                      position: "relative",
                      zIndex: 1
                    },
                    children: [
                      /* @__PURE__ */ _.jsx("defs", { children: /* @__PURE__ */ _.jsxs("radialGradient", { id: de, cx: "50%", cy: "50%", r: "50%", children: [
                        /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#0F172A", stopOpacity: me }),
                        /* @__PURE__ */ _.jsx("stop", { offset: "65%", stopColor: "#0F172A", stopOpacity: me * 0.4 }),
                        /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#0F172A", stopOpacity: "0" })
                      ] }) }),
                      /* @__PURE__ */ _.jsx(
                        "ellipse",
                        {
                          cx: fr / 2,
                          cy: fr - 40,
                          rx: 86 * ve,
                          ry: 20 * ve,
                          fill: `url(#${de})`
                        }
                      ),
                      Ma.length > 0 && /* @__PURE__ */ _.jsx("g", { children: Ma.map((J) => {
                        const ee = he[J.primaryFaceId], _e = typeof ee == "object" && ee.background ? ee.background : d, Te = m5(
                          _e,
                          Math.max(0.38, J.lightIntensity * 0.92)
                        );
                        return /* @__PURE__ */ _.jsx(
                          "path",
                          {
                            d: J.path,
                            fill: Te,
                            stroke: Te,
                            strokeWidth: 0.75,
                            strokeLinejoin: "round"
                          },
                          J.key
                        );
                      }) }),
                      /* @__PURE__ */ _.jsx("g", { children: fa.map((J) => {
                        const ee = he[J.id], _e = typeof ee == "object" && ee.background ? ee.background : d, Te = m5(_e, J.lightIntensity);
                        return /* @__PURE__ */ _.jsxs("g", { children: [
                          /* @__PURE__ */ _.jsx(
                            "path",
                            {
                              d: J.roundedPath,
                              fill: Te,
                              stroke: g ?? Te,
                              strokeWidth: g ? 2.5 : 0.75,
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ _.jsx("g", { transform: J.svgMatrix, children: /* @__PURE__ */ _.jsx(
                            M7,
                            {
                              faceId: J.id,
                              value: ee,
                              lightIntensity: J.lightIntensity,
                              pipColor: h
                            }
                          ) })
                        ] }, J.id);
                      }) })
                    ]
                  }
                )
              }
            ),
            F && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
              ie && /* @__PURE__ */ _.jsxs(
                "div",
                {
                  ref: ce,
                  role: "dialog",
                  "aria-label": "3D Poker Dice Controls",
                  style: {
                    position: "absolute",
                    left: "50%",
                    bottom: "108px",
                    zIndex: 25,
                    width: "min(360px, calc(100vw - 32px))",
                    padding: Be.spacing.md,
                    borderRadius: Be.radii.lg,
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    background: "#213fd4",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    boxShadow: Be.shadows.elevated,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    color: "#FFFFFF",
                    fontFamily: Be.typography.fontFamily
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                          paddingBottom: "10px",
                          borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: /* @__PURE__ */ _.jsx(
                            "svg",
                            {
                              width: "20",
                              height: "20",
                              viewBox: "160 32 192 164",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ _.jsx(
                                "path",
                                {
                                  d: o5,
                                  fill: Be.palette.primary,
                                  fillRule: "nonzero"
                                }
                              )
                            }
                          ) }),
                          /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => oe(!1),
                              "aria-label": "Close 3D Dice Controls",
                              style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: Be.radii.pill,
                                border: "1px solid rgba(255, 255, 255, 0.18)",
                                background: Be.palette.surfaceFrosted,
                                color: "#FFFFFF",
                                fontSize: "16px",
                                fontWeight: Be.typography.weights.semibold,
                                lineHeight: 1,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              },
                              children: "×"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            Nn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin X",
                              onClick: () => Ut("x", 90)
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            Nn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Y",
                              onClick: () => Ut("y", 90)
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            Nn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Z",
                              onClick: () => Ut("z", 90)
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: p ? "1fr" : "repeat(2, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            Nn,
                            {
                              variant: fe ? "primary" : "secondary",
                              size: "sm",
                              label: fe ? "Stop Spin" : "Auto Spin",
                              onClick: () => pe((J) => !J)
                            }
                          ),
                          !p && /* @__PURE__ */ _.jsx(
                            Nn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: W === "poker" ? "Pips (1-6)" : "Poker (A-9)",
                              onClick: () => le((J) => J === "poker" ? "pips" : "poker")
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(6, 1fr)",
                          gap: "6px"
                        },
                        children: O1.map((J) => {
                          const ee = he[J], _e = typeof ee == "object" ? ee.label ?? J : String(ee), Te = J === Cn;
                          return /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => st(c5[J], 0.65),
                              "aria-label": `Show ${J} face (${_e})`,
                              style: Qe(Te),
                              children: _e
                            },
                            J
                          );
                        })
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          fontSize: "11px",
                          fontFamily: Be.typography.monoFontFamily,
                          color: "rgba(255, 255, 255, 0.65)",
                          letterSpacing: "0.02em",
                          textAlign: "center"
                        },
                        children: [
                          "X: ",
                          ne(Mt.rx),
                          " | Y: ",
                          ne(Mt.ry),
                          " | Z:",
                          " ",
                          ne(Mt.rz),
                          " | Face: ",
                          Cn.toUpperCase()
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  ref: te,
                  style: {
                    flexShrink: 0,
                    zIndex: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    paddingBottom: "40px"
                  },
                  children: /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      ref: ue,
                      type: "button",
                      onClick: () => {
                        re("settings"), oe((J) => !J);
                      },
                      onMouseEnter: () => {
                        I(!0), re("settings"), ue.current && As(ue.current);
                      },
                      onMouseLeave: () => {
                        I(!1), ue.current && $ !== "settings" && Bu(ue.current);
                      },
                      onPointerDown: () => {
                        ue.current && G1(ue.current);
                      },
                      onPointerUp: () => {
                        ue.current && Bu(ue.current);
                      },
                      "aria-label": ie ? "Hide 3D Dice Controls" : "Show 3D Dice Controls",
                      "aria-expanded": ie,
                      "aria-haspopup": "dialog",
                      style: {
                        width: "48px",
                        height: "48px",
                        padding: "9px",
                        borderRadius: Be.radii.pill,
                        border: ie || K || $ === "settings" ? "1.5px solid rgba(255, 255, 255, 0.7)" : "1.5px solid rgba(255, 255, 255, 0.28)",
                        background: ie || K || $ === "settings" ? "rgba(255, 255, 255, 0.08)" : "transparent",
                        boxShadow: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        flexShrink: 0,
                        transition: "background 0.16s ease, border-color 0.16s ease"
                      },
                      children: /* @__PURE__ */ _.jsx(
                        "svg",
                        {
                          ref: Se,
                          width: "26",
                          height: "26",
                          viewBox: "160 32 192 164",
                          "aria-hidden": "true",
                          style: { overflow: "visible" },
                          children: /* @__PURE__ */ _.jsx(
                            "path",
                            {
                              d: o5,
                              fill: ie || K || $ === "settings" ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.65)",
                              fillRule: "nonzero"
                            }
                          )
                        }
                      )
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    );
  }
), X1 = {
  id: "poker-dice",
  name: "Poker Dice Flash Movie",
  version: "1.0.0",
  description: "Interactive 3D SVG Poker Dice MovieClip and two-player showdown game with GSAP physics and balanced dual-die logo.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    showControls: !0,
    autoSpin: !0,
    interactive: !0
  }
};
function Bg(c) {
  const i = c.container, l = W8.createRoot(i);
  let r = {
    ...X1.defaultProps,
    ...c.props,
    onComplete: () => {
      var f;
      (f = c.onComplete) == null || f.call(c), c.dispatchEvent("flash:complete", { id: X1.id });
    }
  };
  const o = (f) => {
    l.render(G8.createElement(Rs, f));
  };
  return o(r), {
    play() {
      r = { ...r, autoSpin: !0 }, o(r);
    },
    pause() {
      r = { ...r, autoSpin: !1 }, o(r);
    },
    stop() {
      r = { ...r, autoSpin: !1 }, o(r);
    },
    destroy() {
      try {
        l.unmount();
      } catch (f) {
        console.warn("[PokerDiceMovie] Error during root unmount:", f);
      }
    },
    setProps(f) {
      r = {
        ...r,
        ...f
      }, o(r);
    }
  };
}
const Rg = {
  manifest: X1,
  mount: Bg
};
var A5;
typeof window < "u" && ((A5 = window.FlashPlayer) == null || A5.registerMovie(Rg));
export {
  Rg as default,
  Rg as definition,
  X1 as manifest,
  Bg as mount
};
