var R8 = Object.defineProperty;
var M8 = (s, i, l) => i in s ? R8(s, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : s[i] = l;
var Ta = (s, i, l) => M8(s, typeof i != "symbol" ? i + "" : i, l);
function Cs(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var F1 = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hd;
function D8() {
  if (hd) return ve;
  hd = 1;
  var s = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), T = Symbol.iterator;
  function O(z) {
    return z === null || typeof z != "object" ? null : (z = T && z[T] || z["@@iterator"], typeof z == "function" ? z : null);
  }
  var x = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, w = Object.assign, k = {};
  function j(z, K, ie) {
    this.props = z, this.context = K, this.refs = k, this.updater = ie || x;
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(z, K) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, K, "setState");
  }, j.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = j.prototype;
  function Q(z, K, ie) {
    this.props = z, this.context = K, this.refs = k, this.updater = ie || x;
  }
  var H = Q.prototype = new Y();
  H.constructor = Q, w(H, j.prototype), H.isPureReactComponent = !0;
  var Z = Array.isArray;
  function U() {
  }
  var G = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function P(z, K, ie) {
    var ue = ie.ref;
    return {
      $$typeof: s,
      type: z,
      key: K,
      ref: ue !== void 0 ? ue : null,
      props: ie
    };
  }
  function ye(z, K) {
    return P(z.type, K, z.props);
  }
  function fe(z) {
    return typeof z == "object" && z !== null && z.$$typeof === s;
  }
  function $(z) {
    var K = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(ie) {
      return K[ie];
    });
  }
  var _e = /\/+/g;
  function ge(z, K) {
    return typeof z == "object" && z !== null && z.key != null ? $("" + z.key) : K.toString(36);
  }
  function N(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(U, U) : (z.status = "pending", z.then(
          function(K) {
            z.status === "pending" && (z.status = "fulfilled", z.value = K);
          },
          function(K) {
            z.status === "pending" && (z.status = "rejected", z.reason = K);
          }
        )), z.status) {
          case "fulfilled":
            return z.value;
          case "rejected":
            throw z.reason;
        }
    }
    throw z;
  }
  function F(z, K, ie, ue, ee) {
    var ae = typeof z;
    (ae === "undefined" || ae === "boolean") && (z = null);
    var de = !1;
    if (z === null) de = !0;
    else
      switch (ae) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case s:
            case i:
              de = !0;
              break;
            case p:
              return de = z._init, F(
                de(z._payload),
                K,
                ie,
                ue,
                ee
              );
          }
      }
    if (de)
      return ee = ee(z), de = ue === "" ? "." + ge(z, 0) : ue, Z(ee) ? (ie = "", de != null && (ie = de.replace(_e, "$&/") + "/"), F(ee, K, ie, "", function(da) {
        return da;
      })) : ee != null && (fe(ee) && (ee = ye(
        ee,
        ie + (ee.key == null || z && z.key === ee.key ? "" : ("" + ee.key).replace(
          _e,
          "$&/"
        ) + "/") + de
      )), K.push(ee)), 1;
    de = 0;
    var te = ue === "" ? "." : ue + ":";
    if (Z(z))
      for (var me = 0; me < z.length; me++)
        ue = z[me], ae = te + ge(ue, me), de += F(
          ue,
          K,
          ie,
          ae,
          ee
        );
    else if (me = O(z), typeof me == "function")
      for (z = me.call(z), me = 0; !(ue = z.next()).done; )
        ue = ue.value, ae = te + ge(ue, me++), de += F(
          ue,
          K,
          ie,
          ae,
          ee
        );
    else if (ae === "object") {
      if (typeof z.then == "function")
        return F(
          N(z),
          K,
          ie,
          ue,
          ee
        );
      throw K = String(z), Error(
        "Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function J(z, K, ie) {
    if (z == null) return z;
    var ue = [], ee = 0;
    return F(z, ue, "", "", function(ae) {
      return K.call(ie, ae, ee++);
    }), ue;
  }
  function se(z) {
    if (z._status === -1) {
      var K = z._result, ie = K();
      ie.then(
        function(ue) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = ue, ie.status === void 0 && (ie.status = "fulfilled", ie.value = ue));
        },
        function(ue) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = ue, ie.status === void 0 && (ie.status = "rejected", ie.reason = ue));
        }
      ), z._status === -1 && (z._status = 0, z._result = ie);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var le = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var K = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(K)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function Ve(z) {
    var K = G.T, ie = {};
    ie.types = K !== null ? K.types : null, G.T = ie;
    try {
      var ue = z(), ee = G.S;
      ee !== null && ee(ie, ue), typeof ue == "object" && ue !== null && typeof ue.then == "function" && ue.then(U, le);
    } catch (ae) {
      le(ae);
    } finally {
      K !== null && ie.types !== null && (K.types = ie.types), G.T = K;
    }
  }
  function Ee(z) {
    var K = G.T;
    if (K !== null) {
      var ie = K.types;
      ie === null ? K.types = [z] : ie.indexOf(z) === -1 && ie.push(z);
    } else Ve(Ee.bind(null, z));
  }
  var ft = {
    map: J,
    forEach: function(z, K, ie) {
      J(
        z,
        function() {
          K.apply(this, arguments);
        },
        ie
      );
    },
    count: function(z) {
      var K = 0;
      return J(z, function() {
        K++;
      }), K;
    },
    toArray: function(z) {
      return J(z, function(K) {
        return K;
      }) || [];
    },
    only: function(z) {
      if (!fe(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  };
  return ve.Activity = v, ve.Children = ft, ve.Component = j, ve.Fragment = l, ve.Profiler = o, ve.PureComponent = Q, ve.StrictMode = r, ve.Suspense = g, ve.ViewTransition = b, ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, ve.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return G.H.useMemoCache(z);
    }
  }, ve.addTransitionType = Ee, ve.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, ve.cacheSignal = function() {
    return null;
  }, ve.cloneElement = function(z, K, ie) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var ue = w({}, z.props), ee = z.key;
    if (K != null)
      for (ae in K.key !== void 0 && (ee = "" + K.key), K)
        !X.call(K, ae) || ae === "key" || ae === "__self" || ae === "__source" || ae === "ref" && K.ref === void 0 || (ue[ae] = K[ae]);
    var ae = arguments.length - 2;
    if (ae === 1) ue.children = ie;
    else if (1 < ae) {
      for (var de = Array(ae), te = 0; te < ae; te++)
        de[te] = arguments[te + 2];
      ue.children = de;
    }
    return P(z.type, ee, ue);
  }, ve.createContext = function(z) {
    return z = {
      $$typeof: d,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: f,
      _context: z
    }, z;
  }, ve.createElement = function(z, K, ie) {
    var ue, ee = {}, ae = null;
    if (K != null)
      for (ue in K.key !== void 0 && (ae = "" + K.key), K)
        X.call(K, ue) && ue !== "key" && ue !== "__self" && ue !== "__source" && (ee[ue] = K[ue]);
    var de = arguments.length - 2;
    if (de === 1) ee.children = ie;
    else if (1 < de) {
      for (var te = Array(de), me = 0; me < de; me++)
        te[me] = arguments[me + 2];
      ee.children = te;
    }
    if (z && z.defaultProps)
      for (ue in de = z.defaultProps, de)
        ee[ue] === void 0 && (ee[ue] = de[ue]);
    return P(z, ae, ee);
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(z) {
    return { $$typeof: h, render: z };
  }, ve.isValidElement = fe, ve.lazy = function(z) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: z },
      _init: se
    };
  }, ve.memo = function(z, K) {
    return {
      $$typeof: y,
      type: z,
      compare: K === void 0 ? null : K
    };
  }, ve.startTransition = Ve, ve.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, ve.use = function(z) {
    return G.H.use(z);
  }, ve.useActionState = function(z, K, ie) {
    return G.H.useActionState(z, K, ie);
  }, ve.useCallback = function(z, K) {
    return G.H.useCallback(z, K);
  }, ve.useContext = function(z) {
    return G.H.useContext(z);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(z, K) {
    return G.H.useDeferredValue(z, K);
  }, ve.useEffect = function(z, K) {
    return G.H.useEffect(z, K);
  }, ve.useEffectEvent = function(z) {
    return G.H.useEffectEvent(z);
  }, ve.useId = function() {
    return G.H.useId();
  }, ve.useImperativeHandle = function(z, K, ie) {
    return G.H.useImperativeHandle(z, K, ie);
  }, ve.useInsertionEffect = function(z, K) {
    return G.H.useInsertionEffect(z, K);
  }, ve.useLayoutEffect = function(z, K) {
    return G.H.useLayoutEffect(z, K);
  }, ve.useMemo = function(z, K) {
    return G.H.useMemo(z, K);
  }, ve.useOptimistic = function(z, K) {
    return G.H.useOptimistic(z, K);
  }, ve.useReducer = function(z, K, ie) {
    return G.H.useReducer(z, K, ie);
  }, ve.useRef = function(z) {
    return G.H.useRef(z);
  }, ve.useState = function(z) {
    return G.H.useState(z);
  }, ve.useSyncExternalStore = function(z, K, ie) {
    return G.H.useSyncExternalStore(
      z,
      K,
      ie
    );
  }, ve.useTransition = function() {
    return G.H.useTransition();
  }, ve.version = "19.3.1", ve;
}
var pd;
function Ss() {
  return pd || (pd = 1, F1.exports = D8()), F1.exports;
}
var I = Ss();
const N8 = /* @__PURE__ */ Cs(I);
var Y1 = { exports: {} }, Du = {}, Q1 = { exports: {} }, V1 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gd;
function L8() {
  return gd || (gd = 1, (function(s) {
    function i(N, F) {
      var J = N.length;
      N.push(F);
      e: for (; 0 < J; ) {
        var se = J - 1 >>> 1, le = N[se];
        if (0 < o(le, F))
          N[se] = F, N[J] = le, J = se;
        else break e;
      }
    }
    function l(N) {
      return N.length === 0 ? null : N[0];
    }
    function r(N) {
      if (N.length === 0) return null;
      var F = N[0], J = N.pop();
      if (J !== F) {
        N[0] = J;
        e: for (var se = 0, le = N.length, Ve = le >>> 1; se < Ve; ) {
          var Ee = 2 * (se + 1) - 1, ft = N[Ee], z = Ee + 1, K = N[z];
          if (0 > o(ft, J))
            z < le && 0 > o(K, ft) ? (N[se] = K, N[z] = J, se = z) : (N[se] = ft, N[Ee] = J, se = Ee);
          else if (z < le && 0 > o(K, J))
            N[se] = K, N[z] = J, se = z;
          else break e;
        }
      }
      return F;
    }
    function o(N, F) {
      var J = N.sortIndex - F.sortIndex;
      return J !== 0 ? J : N.id - F.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      s.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      s.unstable_now = function() {
        return d.now() - h;
      };
    }
    var g = [], y = [], p = 1, v = null, b = 3, T = !1, O = !1, x = !1, w = !1, k = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function Q(N) {
      for (var F = l(y); F !== null; ) {
        if (F.callback === null) r(y);
        else if (F.startTime <= N)
          r(y), F.sortIndex = F.expirationTime, i(g, F);
        else break;
        F = l(y);
      }
    }
    function H(N) {
      if (x = !1, Q(N), !O)
        if (l(g) !== null)
          O = !0, Z || (Z = !0, fe());
        else {
          var F = l(y);
          F !== null && ge(H, F.startTime - N);
        }
    }
    var Z = !1, U = -1, G = 5, X = -1;
    function P() {
      return w ? !0 : !(s.unstable_now() - X < G);
    }
    function ye() {
      if (w = !1, Z) {
        var N = s.unstable_now();
        X = N;
        var F = !0;
        try {
          e: {
            O = !1, x && (x = !1, j(U), U = -1), T = !0;
            var J = b;
            try {
              t: {
                for (Q(N), v = l(g); v !== null && !(v.expirationTime > N && P()); ) {
                  var se = v.callback;
                  if (typeof se == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var le = se(
                      v.expirationTime <= N
                    );
                    if (N = s.unstable_now(), typeof le == "function") {
                      v.callback = le, Q(N), F = !0;
                      break t;
                    }
                    v === l(g) && r(g), Q(N);
                  } else r(g);
                  v = l(g);
                }
                if (v !== null) F = !0;
                else {
                  var Ve = l(y);
                  Ve !== null && ge(
                    H,
                    Ve.startTime - N
                  ), F = !1;
                }
              }
              break e;
            } finally {
              v = null, b = J, T = !1;
            }
            F = void 0;
          }
        } finally {
          F ? fe() : Z = !1;
        }
      }
    }
    var fe;
    if (typeof Y == "function")
      fe = function() {
        Y(ye);
      };
    else if (typeof MessageChannel < "u") {
      var $ = new MessageChannel(), _e = $.port2;
      $.port1.onmessage = ye, fe = function() {
        _e.postMessage(null);
      };
    } else
      fe = function() {
        k(ye, 0);
      };
    function ge(N, F) {
      U = k(function() {
        N(s.unstable_now());
      }, F);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, s.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < N ? Math.floor(1e3 / N) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, s.unstable_next = function(N) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = b;
      }
      var J = b;
      b = F;
      try {
        return N();
      } finally {
        b = J;
      }
    }, s.unstable_requestPaint = function() {
      w = !0;
    }, s.unstable_runWithPriority = function(N, F) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var J = b;
      b = N;
      try {
        return F();
      } finally {
        b = J;
      }
    }, s.unstable_scheduleCallback = function(N, F, J) {
      var se = s.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? se + J : se) : J = se, N) {
        case 1:
          var le = -1;
          break;
        case 2:
          le = 250;
          break;
        case 5:
          le = 1073741823;
          break;
        case 4:
          le = 1e4;
          break;
        default:
          le = 5e3;
      }
      return le = J + le, N = {
        id: p++,
        callback: F,
        priorityLevel: N,
        startTime: J,
        expirationTime: le,
        sortIndex: -1
      }, J > se ? (N.sortIndex = J, i(y, N), l(g) === null && N === l(y) && (x ? (j(U), U = -1) : x = !0, ge(H, J - se))) : (N.sortIndex = le, i(g, N), O || T || (O = !0, Z || (Z = !0, fe()))), N;
    }, s.unstable_shouldYield = P, s.unstable_wrapCallback = function(N) {
      var F = b;
      return function() {
        var J = b;
        b = F;
        try {
          return N.apply(this, arguments);
        } finally {
          b = J;
        }
      };
    };
  })(V1)), V1;
}
var yd;
function j8() {
  return yd || (yd = 1, Q1.exports = L8()), Q1.exports;
}
var q1 = { exports: {} }, zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vd;
function U8() {
  if (vd) return zt;
  vd = 1;
  var s = Ss();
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
  var g = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, v) {
    if (p === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, zt.browser = function(p) {
    return { $$typeof: f, _reason: p };
  }, zt.createPortal = function(p, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return h(p, v, null, b);
  }, zt.flushSync = function(p) {
    var v = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, p) return p();
    } finally {
      g.T = v, r.p = b, r.d.f();
    }
  }, zt.preconnect = function(p, v) {
    typeof p == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(p, v));
  }, zt.prefetchDNS = function(p) {
    typeof p == "string" && r.d.D(p);
  }, zt.preinit = function(p, v) {
    if (typeof p == "string" && v && typeof v.as == "string") {
      var b = v.as, T = y(b, v.crossOrigin), O = typeof v.integrity == "string" ? v.integrity : void 0, x = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? r.d.S(
        p,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: T,
          integrity: O,
          fetchPriority: x
        }
      ) : b === "script" && r.d.X(p, {
        crossOrigin: T,
        integrity: O,
        fetchPriority: x,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, zt.preinitModule = function(p, v) {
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
  }, zt.preload = function(p, v) {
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
  }, zt.preloadModule = function(p, v) {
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
  }, zt.requestFormReset = function(p) {
    r.d.r(p);
  }, zt.unstable_batchedUpdates = function(p, v) {
    return p(v);
  }, zt.useFormState = function(p, v, b) {
    return g.H.useFormState(p, v, b);
  }, zt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, zt.version = "19.3.1", zt;
}
var _d;
function r5() {
  if (_d) return q1.exports;
  _d = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), q1.exports = U8(), q1.exports;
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
var bd;
function k8() {
  if (bd) return Du;
  bd = 1;
  var s = j8(), i = Ss(), l = r5();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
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
    for (var a = e, n = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (n = u.return, n !== null) {
          a = n;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === a) return g(u), e;
          if (c === n) return g(u), t;
          c = c.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== n.return) a = u, n = c;
      else {
        for (var m = !1, _ = u.child; _; ) {
          if (_ === a) {
            m = !0, a = u, n = c;
            break;
          }
          if (_ === n) {
            m = !0, n = u, a = c;
            break;
          }
          _ = _.sibling;
        }
        if (!m) {
          for (_ = c.child; _; ) {
            if (_ === a) {
              m = !0, a = c, n = u;
              break;
            }
            if (_ === n) {
              m = !0, n = c, a = u;
              break;
            }
            _ = _.sibling;
          }
          if (!m) throw Error(r(189));
        }
      }
      if (a.alternate !== n) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? e : t;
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
  function v(e, t, a, n, u, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, n, u, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        a,
        n,
        u,
        c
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
  function O(e) {
    var t = [null, null], a = b(e);
    return a === null || x(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function x(e, t, a, n) {
    for (; a !== null; ) {
      if (a === t) n.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (n.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && x(
        e,
        t,
        a.child,
        n
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function w(e) {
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
  var k = null, j = null;
  function Y(e, t, a) {
    return e === a ? !0 : e === t ? (k = e, !0) : !1;
  }
  function Q(e, t, a) {
    return e === a ? (j = e, !1) : e === t ? (j !== null && (k = e), !0) : !1;
  }
  function H(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, a) {
    for (var n = 0, u = e; u; u = a(u)) n++;
    u = 0;
    for (var c = t; c; c = a(c)) u++;
    for (; 0 < n - u; ) e = a(e), n--;
    for (; 0 < u - n; ) t = a(t), u--;
    for (; n--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var U = Object.assign, G = Symbol.for("react.element"), X = Symbol.for("react.transitional.element"), P = Symbol.for("react.portal"), ye = Symbol.for("react.fragment"), fe = Symbol.for("react.strict_mode"), $ = Symbol.for("react.profiler"), _e = Symbol.for("react.consumer"), ge = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), Ve = Symbol.for("react.activity"), Ee = Symbol.for("react.legacy_hidden"), ft = Symbol.for("react.memo_cache_sentinel"), z = Symbol.for("react.view_transition"), K = Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = Symbol.for("react.client.reference");
  function ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ye:
        return "Fragment";
      case $:
        return "Profiler";
      case fe:
        return "StrictMode";
      case F:
        return "Suspense";
      case J:
        return "SuspenseList";
      case Ve:
        return "Activity";
      case z:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case P:
          return "Portal";
        case ge:
          return e.displayName || "Context";
        case _e:
          return (e._context.displayName || "Context") + ".Consumer";
        case N:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case se:
          return t = e.displayName || null, t !== null ? t : ae(e.type) || "Memo";
        case le:
          t = e._payload, e = e._init;
          try {
            return ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var de = Array.isArray, te = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, da = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ji = [], Ia = -1;
  function ma(e) {
    return { current: e };
  }
  function dt(e) {
    0 > Ia || (e.current = ji[Ia], ji[Ia] = null, Ia--);
  }
  function je(e, t) {
    Ia++, ji[Ia] = e.current, e.current = t;
  }
  var ha = ma(null), Ui = ma(null), Na = ma(null), nr = ma(null);
  function ir(e, t) {
    switch (je(Na, t), je(Ui, e), je(ha, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? S3(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = S3(t), e = T3(t, e);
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
    dt(ha), je(ha, e);
  }
  function ki() {
    dt(ha), dt(Ui), dt(Na);
  }
  function lc(e) {
    var t = e.memoizedState;
    t !== null && (zl._currentValue = t.memoizedState, je(nr, e)), t = ha.current;
    var a = T3(t, e.type);
    t !== a && (je(Ui, e), je(ha, a));
  }
  function lr(e) {
    Ui.current === e && (dt(ha), dt(Ui)), nr.current === e && (dt(nr), zl._currentValue = da);
  }
  var uc, Vs;
  function yn(e) {
    if (uc === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        uc = t && t[1] || "", Vs = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + uc + e + Vs;
  }
  var rc = !1;
  function cc(e, t) {
    if (!e || rc) return "";
    rc = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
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
                } catch (W) {
                  var E = W;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (W) {
                  E = W;
                }
                q = !1;
                try {
                  var D = Object.getOwnPropertyDescriptor(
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
                  q && (D !== void 0 ? Object.defineProperty(e.prototype, "props", D) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                E = W;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (W) {
            if (W && E && typeof W.stack == "string")
              return [W.stack, E.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = n.DetermineComponentFrameRoot(), m = c[0], _ = c[1];
      if (m && _) {
        var S = m.split(`
`), R = _.split(`
`);
        for (u = n = 0; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; u < R.length && !R[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (n === S.length || u === R.length)
          for (n = S.length - 1, u = R.length - 1; 1 <= n && 0 <= u && S[n] !== R[u]; )
            u--;
        for (; 1 <= n && 0 <= u; n--, u--)
          if (S[n] !== R[u]) {
            if (n !== 1 || u !== 1)
              do
                if (n--, u--, 0 > u || S[n] !== R[u]) {
                  var L = `
` + S[n].replace(" at new ", " at ");
                  return e.displayName && L.includes("<anonymous>") && (L = L.replace("<anonymous>", e.displayName)), L;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      rc = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? yn(a) : "";
  }
  function Lm(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return yn(e.type);
      case 16:
        return yn("Lazy");
      case 13:
        return e.child !== t && t !== null ? yn("Suspense Fallback") : yn("Suspense");
      case 19:
        return yn("SuspenseList");
      case 0:
      case 15:
        return cc(e.type, !1);
      case 11:
        return cc(e.type.render, !1);
      case 1:
        return cc(e.type, !0);
      case 31:
        return yn("Activity");
      case 30:
        return yn("ViewTransition");
      default:
        return "";
    }
  }
  function qs(e) {
    try {
      var t = "", a = null;
      do
        t += Lm(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var oc = Object.prototype.hasOwnProperty, sc = s.unstable_scheduleCallback, fc = s.unstable_cancelCallback, jm = s.unstable_shouldYield, Um = s.unstable_requestPaint, Kt = s.unstable_now, km = s.unstable_getCurrentPriorityLevel, Gs = s.unstable_ImmediatePriority, Xs = s.unstable_UserBlockingPriority, ur = s.unstable_NormalPriority, Hm = s.unstable_LowPriority, Ks = s.unstable_IdlePriority, Fm = s.log, Ym = s.unstable_setDisableYieldValue, Fl = null, Zt = null;
  function vn(e) {
    if (typeof Fm == "function" && Ym(e), Zt && typeof Zt.setStrictMode == "function")
      try {
        Zt.setStrictMode(Fl, e);
      } catch {
      }
  }
  var Jt = Math.clz32 ? Math.clz32 : qm, Qm = Math.log, Vm = Math.LN2;
  function qm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Qm(e) / Vm | 0) | 0;
  }
  var rr = 256, cr = 262144, or = 4194304;
  function ei(e) {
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
  function sr(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var u = 0, c = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var _ = n & 134217727;
    return _ !== 0 ? (n = _ & ~c, n !== 0 ? u = ei(n) : (m &= _, m !== 0 ? u = ei(m) : a || (a = _ & ~e, a !== 0 && (u = ei(a))))) : (_ = n & ~c, _ !== 0 ? u = ei(_) : m !== 0 ? u = ei(m) : a || (a = n & ~e, a !== 0 && (u = ei(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function Yl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Zs(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - Jt(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return t;
  }
  function Gm(e, t) {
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
  function Js() {
    var e = or;
    return or <<= 1, (or & 62914560) === 0 && (or = 4194304), e;
  }
  function dc(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ql(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Xm(e, t, a, n, u, c) {
    var m = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var _ = e.entanglements, S = e.expirationTimes, R = e.hiddenUpdates;
    for (a = m & ~a; 0 < a; ) {
      var L = 31 - Jt(a), q = 1 << L;
      _[L] = 0, S[L] = -1;
      var E = R[L];
      if (E !== null)
        for (R[L] = null, L = 0; L < E.length; L++) {
          var D = E[L];
          D !== null && (D.lane &= -536870913);
        }
      a &= ~q;
    }
    n !== 0 && Is(e, n, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(m & ~t));
  }
  function Is(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var n = 31 - Jt(t);
    e.entangledLanes |= t, e.entanglements[n] = e.entanglements[n] | 1073741824 | a & 261930;
  }
  function $s(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var n = 31 - Jt(a), u = 1 << n;
      u & t | e[n] & t && (e[n] |= t), a &= ~u;
    }
  }
  function Ws(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : mc(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function mc(e) {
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
  function hc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ps() {
    var e = me.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : rd(e.type));
  }
  function ef(e, t) {
    var a = me.p;
    try {
      return me.p = e, t();
    } finally {
      me.p = a;
    }
  }
  var $a = Math.random().toString(36).slice(2), _t = "__reactFiber$" + $a, Lt = "__reactProps$" + $a, Hi = "__reactContainer$" + $a, tf = "__reactEvents$" + $a, Km = "__reactListeners$" + $a, Zm = "__reactHandles$" + $a, af = "__reactResources$" + $a, Vl = "__reactMarker$" + $a, fr = "__reactLoad$" + $a;
  function dr(e) {
    delete e[_t], delete e[Lt], delete e[Km], delete e[Zm];
  }
  function ti(e) {
    var t;
    if (t = e[_t]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Hi] || a[_t]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Y3(e); e !== null; ) {
            if (a = e[_t]) return a;
            e = Y3(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Fi(e) {
    if (e = e[_t] || e[Hi]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ql(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Yi(e) {
    var t = e[af];
    return t || (t = e[af] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Vl] = !0;
  }
  function nf(e) {
    e[fr] = void 0;
  }
  var lf = /* @__PURE__ */ new Set(), uf = {};
  function ai(e, t) {
    Qi(e, t), Qi(e + "Capture", t);
  }
  function Qi(e, t) {
    for (uf[e] = t, e = 0; e < t.length; e++)
      lf.add(t[e]);
  }
  var Jm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), rf = {}, cf = {};
  function Im(e) {
    return oc.call(cf, e) ? !0 : oc.call(rf, e) ? !1 : Jm.test(e) ? cf[e] = !0 : (rf[e] = !0, !1);
  }
  var Oe = !1;
  function of() {
    var e = Oe;
    return Oe = !1, e;
  }
  function mr(e, t, a) {
    if (Im(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function hr(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function Wa(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, n);
    }
  }
  function It(e) {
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
  function sf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function $m(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, c = n.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          a = "" + m, c.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(m) {
          a = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function pc(e) {
    if (!e._valueTracker) {
      var t = sf(e) ? "checked" : "value";
      e._valueTracker = $m(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function ff(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), n = "";
    return e && (n = sf(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== a ? (t.setValue(e), !0) : !1;
  }
  var Wm = /[\n"\\]/g;
  function pa(e) {
    return e.replace(
      Wm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function gc(e, t, a, n, u, c, m, _) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + It(t)) : e.value !== "" + It(t) && (e.value = "" + It(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? yc(e, It(e.value)) : yc(e, It(t)) : a != null ? yc(e, It(a)) : n != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? e.name = "" + It(_) : e.removeAttribute("name");
  }
  function df(e, t, a, n, u, c, m, _) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        pc(e);
        return;
      }
      a = a != null ? "" + It(a) : "", t = t != null ? "" + It(t) : a, _ || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, e.checked = _ ? e.checked : !!n, e.defaultChecked = !!n, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), pc(e);
  }
  function yc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Vi(e, t, a, n) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        u = t.hasOwnProperty("$" + e[a].value), e[a].selected !== u && (e[a].selected = u), u && n && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + It(a), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          e[u].selected = !0, n && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function mf(e, t, a) {
    if (t != null && (t = "" + It(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + It(a) : "";
  }
  function hf(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(r(92));
        if (de(n)) {
          if (1 < n.length) throw Error(r(93));
          n = n[0];
        }
        a = n;
      }
      a == null && (a = ""), t = a;
    }
    a = It(t), e.defaultValue = a, n = e.textContent, n === a && n !== "" && n !== null && (e.value = n), pc(e);
  }
  function qi(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Pm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function pf(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Pm.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function gf(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var n in a)
        !a.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "", Oe = !0);
      for (var u in t)
        n = t[u], t.hasOwnProperty(u) && a[u] !== n && (pf(e, u, n), Oe = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && pf(e, c, t[c]);
  }
  function vc(e) {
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
  var e6 = /* @__PURE__ */ new Map([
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
  ]), t6 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pr(e) {
    return t6.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function La() {
  }
  var _c = null;
  function bc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Gi = null, Xi = null;
  function yf(e) {
    var t = Fi(e);
    if (t && (e = t.stateNode)) {
      var a = e[Lt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (gc(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + pa(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var u = n[Lt] || null;
                if (!u) throw Error(r(90));
                gc(
                  n,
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
            for (t = 0; t < a.length; t++)
              n = a[t], n.form === e.form && ff(n);
          }
          break e;
        case "textarea":
          mf(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Vi(e, !!a.multiple, t, !1);
      }
    }
  }
  var xc = !1;
  function vf(e, t, a) {
    if (xc) return e(t, a);
    xc = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (xc = !1, (Gi !== null || Xi !== null) && (p0(), Gi && (t = Gi, e = Xi, Xi = Gi = null, yf(t), e)))
        for (t = 0; t < e.length; t++) yf(e[t]);
    }
  }
  function Gl(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[Lt] || null;
    if (n === null) return null;
    a = n[t];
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
        (n = !n.disabled) || (e = e.type, n = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !n;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        r(231, t, typeof a)
      );
    return a;
  }
  var Pa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Cc = !1;
  if (Pa)
    try {
      var Xl = {};
      Object.defineProperty(Xl, "passive", {
        get: function() {
          Cc = !0;
        }
      }), window.addEventListener("test", Xl, Xl), window.removeEventListener("test", Xl, Xl);
    } catch {
      Cc = !1;
    }
  var _n = null, Sc = null, gr = null;
  function _f() {
    if (gr) return gr;
    var e, t = Sc, a = t.length, n, u = "value" in _n ? _n.value : _n.textContent, c = u.length;
    for (e = 0; e < a && t[e] === u[e]; e++) ;
    var m = a - e;
    for (n = 1; n <= m && t[a - n] === u[c - n]; n++) ;
    return gr = u.slice(e, 1 < n ? 1 - n : void 0);
  }
  function yr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function vr() {
    return !0;
  }
  function bf() {
    return !1;
  }
  function Rt(e) {
    function t(a, n, u, c, m) {
      this._reactName = a, this._targetInst = u, this.type = n, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var _ in e)
        e.hasOwnProperty(_) && (a = e[_], this[_] = a ? a(c) : c[_]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? vr : bf, this.isPropagationStopped = bf, this;
    }
    return U(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = vr);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = vr);
      },
      persist: function() {
      },
      isPersistent: vr
    }), t;
  }
  var bn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _r = Rt(bn), Kl = U({}, bn, { view: 0, detail: 0 }), a6 = Rt(Kl), Tc, zc, Zl, br = U({}, Kl, {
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
    getModifierState: wc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Zl && (Zl && e.type === "mousemove" ? (Tc = e.screenX - Zl.screenX, zc = e.screenY - Zl.screenY) : zc = Tc = 0, Zl = e), Tc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : zc;
    }
  }), xf = Rt(br), n6 = U({}, br, { dataTransfer: 0 }), i6 = Rt(n6), l6 = U({}, Kl, { relatedTarget: 0 }), Ac = Rt(l6), u6 = U({}, bn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), r6 = Rt(u6), c6 = U({}, bn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), o6 = Rt(c6), s6 = U({}, bn, { data: 0 }), Cf = Rt(s6), f6 = {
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
  }, d6 = {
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
  }, m6 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function h6(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = m6[e]) ? !!t[e] : !1;
  }
  function wc() {
    return h6;
  }
  var p6 = U({}, Kl, {
    key: function(e) {
      if (e.key) {
        var t = f6[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = yr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? d6[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wc,
    charCode: function(e) {
      return e.type === "keypress" ? yr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? yr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), g6 = Rt(p6), y6 = U({}, br, {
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
  }), Sf = Rt(y6), v6 = U({}, bn, { submitter: 0 }), _6 = Rt(v6), b6 = U({}, Kl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), x6 = Rt(b6), C6 = U({}, bn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), S6 = Rt(C6), T6 = U({}, br, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), z6 = Rt(T6), A6 = U({}, bn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), w6 = Rt(A6), E6 = [9, 13, 27, 32], Ec = Pa && "CompositionEvent" in window, Jl = null;
  Pa && "documentMode" in document && (Jl = document.documentMode);
  var B6 = Pa && "TextEvent" in window && !Jl, Tf = Pa && (!Ec || Jl && 8 < Jl && 11 >= Jl), zf = " ", Af = !1;
  function wf(e, t) {
    switch (e) {
      case "keyup":
        return E6.indexOf(t.keyCode) !== -1;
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
  function Ef(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ki = !1;
  function O6(e, t) {
    switch (e) {
      case "compositionend":
        return Ef(t);
      case "keypress":
        return t.which !== 32 ? null : (Af = !0, zf);
      case "textInput":
        return e = t.data, e === zf && Af ? null : e;
      default:
        return null;
    }
  }
  function R6(e, t) {
    if (Ki)
      return e === "compositionend" || !Ec && wf(e, t) ? (e = _f(), gr = Sc = _n = null, Ki = !1, e) : null;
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
        return Tf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var M6 = {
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
  function Bf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!M6[e.type] : t === "textarea";
  }
  function Of(e, t, a, n) {
    Gi ? Xi ? Xi.push(n) : Xi = [n] : Gi = n, t = x0(t, "onChange"), 0 < t.length && (a = new _r(
      "onChange",
      "change",
      null,
      a,
      n
    ), e.push({ event: a, listeners: t }));
  }
  var Il = null, $l = null;
  function D6(e) {
    y3(e, 0);
  }
  function xr(e) {
    var t = ql(e);
    if (ff(t)) return e;
  }
  function Rf(e, t) {
    if (e === "change") return t;
  }
  var Mf = !1;
  if (Pa) {
    var Bc;
    if (Pa) {
      var Oc = "oninput" in document;
      if (!Oc) {
        var Df = document.createElement("div");
        Df.setAttribute("oninput", "return;"), Oc = typeof Df.oninput == "function";
      }
      Bc = Oc;
    } else Bc = !1;
    Mf = Bc && (!document.documentMode || 9 < document.documentMode);
  }
  function Nf() {
    Il && (Il.detachEvent("onpropertychange", Lf), $l = Il = null);
  }
  function Lf(e) {
    if (e.propertyName === "value" && xr($l)) {
      var t = [];
      Of(
        t,
        $l,
        e,
        bc(e)
      ), vf(D6, t);
    }
  }
  function N6(e, t, a) {
    e === "focusin" ? (Nf(), Il = t, $l = a, Il.attachEvent("onpropertychange", Lf)) : e === "focusout" && Nf();
  }
  function L6(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return xr($l);
  }
  function j6(e, t) {
    if (e === "click") return xr(t);
  }
  function U6(e, t) {
    if (e === "input" || e === "change")
      return xr(t);
  }
  function k6(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var $t = typeof Object.is == "function" ? Object.is : k6;
  function Wl(e, t) {
    if ($t(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var u = a[n];
      if (!oc.call(t, u) || !$t(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Rc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function jf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Uf(e, t) {
    var a = jf(e);
    e = 0;
    for (var n; a; ) {
      if (a.nodeType === 3) {
        if (n = e + a.textContent.length, e <= t && n >= t)
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = jf(a);
    }
  }
  function kf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? kf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Hf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Rc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Rc(e.document);
    }
    return t;
  }
  function Mc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var H6 = Pa && "documentMode" in document && 11 >= document.documentMode, Zi = null, Dc = null, Pl = null, Nc = !1;
  function Ff(e, t, a) {
    var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Nc || Zi == null || Zi !== Rc(n) || (n = Zi, "selectionStart" in n && Mc(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Pl && Wl(Pl, n) || (Pl = n, n = x0(Dc, "onSelect"), 0 < n.length && (t = new _r(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: n }), t.target = Zi)));
  }
  function ni(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Ji = {
    animationend: ni("Animation", "AnimationEnd"),
    animationiteration: ni("Animation", "AnimationIteration"),
    animationstart: ni("Animation", "AnimationStart"),
    transitionrun: ni("Transition", "TransitionRun"),
    transitionstart: ni("Transition", "TransitionStart"),
    transitioncancel: ni("Transition", "TransitionCancel"),
    transitionend: ni("Transition", "TransitionEnd")
  }, Lc = {}, Yf = {};
  Pa && (Yf = document.createElement("div").style, "AnimationEvent" in window || (delete Ji.animationend.animation, delete Ji.animationiteration.animation, delete Ji.animationstart.animation), "TransitionEvent" in window || delete Ji.transitionend.transition);
  function ii(e) {
    if (Lc[e]) return Lc[e];
    if (!Ji[e]) return e;
    var t = Ji[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Yf)
        return Lc[e] = t[a];
    return e;
  }
  var Qf = ii("animationend"), Vf = ii("animationiteration"), qf = ii("animationstart"), F6 = ii("transitionrun"), Y6 = ii("transitionstart"), Q6 = ii("transitioncancel"), Gf = ii("transitionend"), Xf = /* @__PURE__ */ new Map(), jc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  jc.push("scrollEnd");
  function Ea(e, t) {
    Xf.set(e, t), ai(t, [e]);
  }
  var V6 = 0;
  function en(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Ma.identifierPrefix;
    var a = V6++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Kf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = pl;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = e[a[n]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function tn(e, t) {
    return e = Kf(e), t = Kf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Cr = typeof reportError == "function" ? reportError : function(e) {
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
  }, ga = [], Ii = 0, Uc = 0;
  function Sr() {
    for (var e = Ii, t = Uc = Ii = 0; t < e; ) {
      var a = ga[t];
      ga[t++] = null;
      var n = ga[t];
      ga[t++] = null;
      var u = ga[t];
      ga[t++] = null;
      var c = ga[t];
      if (ga[t++] = null, n !== null && u !== null) {
        var m = n.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), n.pending = u;
      }
      c !== 0 && Zf(a, u, c);
    }
  }
  function Tr(e, t, a, n) {
    ga[Ii++] = e, ga[Ii++] = t, ga[Ii++] = a, ga[Ii++] = n, Uc |= n, e.lanes |= n, e = e.alternate, e !== null && (e.lanes |= n);
  }
  function kc(e, t, a, n) {
    return Tr(e, t, a, n), zr(e);
  }
  function li(e, t) {
    return Tr(e, null, null, t), zr(e);
  }
  function Zf(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= a, n = c.alternate, n !== null && (n.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Jt(a), e = c.hiddenUpdates, n = e[u], n === null ? e[u] = [t] : n.push(t), t.lane = a | 536870912), c) : null;
  }
  function zr(e) {
    if (50 < xu)
      throw xu = 0, h0 = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var $i = {};
  function q6(e, t, a, n) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, a, n) {
    return new q6(e, t, a, n);
  }
  function Hc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function an(e, t) {
    var a = e.alternate;
    return a === null ? (a = jt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Jf(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ar(e, t, a, n, u, c) {
    var m = 0;
    if (n = e, typeof n == "function") Hc(n) && (m = 1);
    else if (typeof n == "string")
      m = v8(
        e,
        a,
        ha.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (n) {
        case Ve:
          return e = jt(31, a, t, u), e.elementType = Ve, e.lanes = c, e;
        case ye:
          return ui(a.children, u, c, t);
        case fe:
          m = 8, u |= 24;
          break;
        case $:
          return e = jt(12, a, t, u | 2), e.elementType = $, e.lanes = c, e;
        case F:
          return e = jt(13, a, t, u), e.elementType = F, e.lanes = c, e;
        case J:
          return e = jt(19, a, t, u), e.elementType = J, e.lanes = c, e;
        case Ee:
        case z:
          return e = u | 32, e = jt(30, a, t, e), e.elementType = z, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case ge:
                m = 10;
                break e;
              case _e:
                m = 9;
                break e;
              case N:
                m = 11;
                break e;
              case se:
                m = 14;
                break e;
              case le:
                m = 16, n = null;
                break e;
            }
          m = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), n = null;
      }
    return t = jt(m, a, t, u), t.elementType = e, t.type = n, t.lanes = c, t;
  }
  function ui(e, t, a, n) {
    return e = jt(7, e, n, t), e.lanes = a, e;
  }
  function Fc(e, t, a) {
    return e = jt(6, e, null, t), e.lanes = a, e;
  }
  function If(e) {
    var t = jt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Yc(e, t, a) {
    return t = jt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var $f = /* @__PURE__ */ new WeakMap();
  function ya(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = $f.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: qs(t)
      }, $f.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: qs(t)
    };
  }
  var Wi = [], Pi = 0, wr = null, eu = 0, va = [], _a = 0, xn = null, ja = 1, Ua = "";
  function nn(e, t) {
    Wi[Pi++] = eu, Wi[Pi++] = wr, wr = e, eu = t;
  }
  function Wf(e, t, a) {
    va[_a++] = ja, va[_a++] = Ua, va[_a++] = xn, xn = e;
    var n = ja;
    e = Ua;
    var u = 32 - Jt(n) - 1;
    n &= ~(1 << u), a += 1;
    var c = 32 - Jt(t) + u;
    if (30 < c) {
      var m = u - u % 5;
      c = (n & (1 << m) - 1).toString(32), n >>= m, u -= m, ja = 1 << 32 - Jt(t) + u | a << u | n, Ua = c + e;
    } else
      ja = 1 << c | a << u | n, Ua = e;
  }
  function Er(e) {
    e.return !== null && (nn(e, 1), Wf(e, 1, 0));
  }
  function Qc(e) {
    for (; e === wr; )
      wr = Wi[--Pi], Wi[Pi] = null, eu = Wi[--Pi], Wi[Pi] = null;
    for (; e === xn; )
      xn = va[--_a], va[_a] = null, Ua = va[--_a], va[_a] = null, ja = va[--_a], va[_a] = null;
  }
  function Pf(e, t) {
    va[_a++] = ja, va[_a++] = Ua, va[_a++] = xn, ja = t.id, Ua = t.overflow, xn = e;
  }
  var pt = null, qe = null, Ce = !1, Cn = null, ba = !1, Vc = Error(r(519));
  function Sn(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw tu(ya(t, e)), Vc;
  }
  function e2(e) {
    var t = e.stateNode, a = e.type, n = e.memoizedProps;
    switch (t[_t] = e, t[Lt] = n, a) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Su.length; a++)
          Te(Su[a], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), df(
          t,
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
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), hf(t, n.value, n.defaultValue, n.children);
    }
    a = n.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || n.suppressHydrationWarning === !0 || x3(t.textContent, a) ? (n.popover != null && (Te("beforetoggle", t), Te("toggle", t)), n.onScroll != null && Te("scroll", t), n.onScrollEnd != null && Te("scrollend", t), n.onClick != null && (t.onclick = La), t = !0) : t = !1, t || Sn(e, !0);
  }
  function Br(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          ba = !1;
          return;
        case 27:
        case 3:
          ba = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function el(e) {
    if (e !== pt) return !1;
    if (!Ce) return Br(e), Ce = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || b1(e.type, e.memoizedProps)), a = !a), a && qe && Sn(e), Br(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      qe = F3(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      qe = F3(e);
    } else
      t === 27 ? (t = qe, Hn(e.type) ? (e = B1, B1 = null, qe = e) : qe = t) : qe = pt ? Ca(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ri() {
    qe = pt = null, Ce = !1;
  }
  function qc() {
    var e = Cn;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), Cn = null), e;
  }
  function tu(e) {
    Cn === null ? Cn = [e] : Cn.push(e);
  }
  var Gc = ma(null), ci = null, ln = null;
  function Tn(e, t, a) {
    je(Gc, t._currentValue), t._currentValue = a;
  }
  function un(e) {
    e._currentValue = Gc.current, dt(Gc);
  }
  function Or(e, t, a) {
    for (; e !== null; ) {
      var n = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Xc(e, t, a, n) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var m = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var _ = c;
          c = u;
          for (var S = 0; S < t.length; S++)
            if (_.context === t[S]) {
              c.lanes |= a, _ = c.alternate, _ !== null && (_.lanes |= a), Or(
                c.return,
                a,
                e
              ), n || (m = null);
              break e;
            }
          c = _.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(r(341));
        m.lanes |= a, c = m.alternate, c !== null && (c.lanes |= a), Or(m, a, e), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= a, m = u.alternate, m !== null && (m.lanes |= a), Or(
          u.return,
          a,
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
  function oi(e, t, a, n) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(r(387));
        if (m = m.memoizedProps, m !== null) {
          var _ = u.type;
          $t(u.pendingProps.value, m.value) || (e !== null ? e.push(_) : e = [_]);
        }
      } else if (u === nr.current) {
        if (m = u.alternate, m === null) throw Error(r(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(zl) : e = [zl]);
      }
      u = u.return;
    }
    return e !== null && Xc(
      t,
      e,
      a,
      n
    ), t.flags |= 262144, e !== null;
  }
  function Rr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!$t(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function si(e) {
    ci = e, ln = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function bt(e) {
    return t2(ci, e);
  }
  function Mr(e, t) {
    return ci === null && si(e), t2(e, t);
  }
  function t2(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ln === null) {
      if (e === null) throw Error(r(308));
      ln = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ln = ln.next = t;
    return a;
  }
  var G6 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, n) {
        e.push(n);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, X6 = s.unstable_scheduleCallback, K6 = s.unstable_NormalPriority, ut = {
    $$typeof: ge,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Kc() {
    return {
      controller: new G6(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function au(e) {
    e.refCount--, e.refCount === 0 && X6(K6, function() {
      e.controller.abort();
    });
  }
  function a2(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var n = t[e];
        a.indexOf(n) === -1 && a.push(n);
      }
    }
  }
  var nu = null;
  function Z6(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var iu = null, Zc = 0, fi = 0, tl = null;
  function J6(e, t) {
    if (iu === null) {
      var a = iu = [];
      Zc = 0, fi = f1(), tl = {
        status: "pending",
        value: void 0,
        then: function(n) {
          a.push(n);
        }
      };
    }
    return Zc++, t.then(n2, n2), t;
  }
  function n2() {
    if (--Zc === 0 && (nu = null, iu !== null)) {
      tl !== null && (tl.status = "fulfilled");
      var e = iu;
      iu = null, fi = 0, tl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function I6(e, t) {
    var a = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return e.then(
      function() {
        n.status = "fulfilled", n.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (n.status = "rejected", n.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), n;
  }
  var i2 = te.S;
  te.S = function(e, t) {
    if (I4 = Kt(), typeof t == "object" && t !== null && typeof t.then == "function" && J6(e, t), nu !== null)
      for (var a = _l; a !== null; )
        a2(a, nu), a = a.next;
    if (a = e.types, a !== null) {
      for (var n = _l; n !== null; )
        a2(n, a), n = n.next;
      if (fi !== 0) {
        n = nu, n === null && (n = nu = []);
        for (var u = 0; u < a.length; u++) {
          var c = a[u];
          n.indexOf(c) === -1 && n.push(c);
        }
      }
    }
    i2 !== null && i2(e, t);
  };
  var di = ma(null);
  function Jc() {
    var e = di.current;
    return e !== null ? e : Ye.pooledCache;
  }
  function Dr(e, t) {
    t === null ? je(di, di.current) : je(di, t.pool);
  }
  function l2() {
    var e = Jc();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var al = Error(r(460)), Ic = Error(r(474)), Nr = Error(r(542)), Lr = { then: function() {
  } };
  function u2(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function r2(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(La, La), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, o2(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(La, La);
        else {
          if (e = Ye, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(n) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = n;
              }
            },
            function(n) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = n;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, o2(e), e;
        }
        throw hi = t, al;
    }
  }
  function mi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (hi = a, al) : a;
    }
  }
  var hi = null;
  function c2() {
    if (hi === null) throw Error(r(459));
    var e = hi;
    return hi = null, e;
  }
  function o2(e) {
    if (e === al || e === Nr)
      throw Error(r(483));
  }
  var nl = null, lu = 0;
  function jr(e) {
    var t = lu;
    return lu += 1, nl === null && (nl = []), r2(nl, e, t);
  }
  function zn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ur(e, t) {
    throw t.$$typeof === G ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function s2(e) {
    function t(B, A) {
      if (e) {
        var M = B.deletions;
        M === null ? (B.deletions = [A], B.flags |= 16) : M.push(A);
      }
    }
    function a(B, A) {
      if (!e) return null;
      for (; A !== null; )
        t(B, A), A = A.sibling;
      return null;
    }
    function n(B) {
      for (var A = /* @__PURE__ */ new Map(); B !== null; )
        B.key === null ? A.set(B.index, B) : A.set(B.key, B), B = B.sibling;
      return A;
    }
    function u(B, A) {
      return B = an(B, A), B.index = 0, B.sibling = null, B;
    }
    function c(B, A, M) {
      return B.index = M, e ? (M = B.alternate, M !== null ? (M = M.index, M < A ? (B.flags |= 2, A) : M) : (B.flags |= 134217730, A)) : (B.flags |= 1048576, A);
    }
    function m(B) {
      return e && B.alternate === null && (B.flags |= 134217730), B;
    }
    function _(B, A, M, V) {
      return A === null || A.tag !== 6 ? (A = Fc(M, B.mode, V), A.return = B, A) : (A = u(A, M), A.return = B, A);
    }
    function S(B, A, M, V) {
      var ne = M.type;
      return ne === ye ? (B = L(
        B,
        A,
        M.props.children,
        V,
        M.key
      ), zn(B, M), B) : A !== null && (A.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === le && mi(ne) === A.type) ? (A = u(A, M.props), zn(A, M), A.return = B, A) : (A = Ar(
        M.type,
        M.key,
        M.props,
        null,
        B.mode,
        V
      ), zn(A, M), A.return = B, A);
    }
    function R(B, A, M, V) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== M.containerInfo || A.stateNode.implementation !== M.implementation ? (A = Yc(M, B.mode, V), A.return = B, A) : (A = u(A, M.children || []), A.return = B, A);
    }
    function L(B, A, M, V, ne) {
      return A === null || A.tag !== 7 ? (A = ui(
        M,
        B.mode,
        V,
        ne
      ), A.return = B, A) : (A = u(A, M), A.return = B, A);
    }
    function q(B, A, M) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Fc(
          "" + A,
          B.mode,
          M
        ), A.return = B, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case X:
            return M = Ar(
              A.type,
              A.key,
              A.props,
              null,
              B.mode,
              M
            ), zn(M, A), M.return = B, M;
          case P:
            return A = Yc(
              A,
              B.mode,
              M
            ), A.return = B, A;
          case le:
            return A = mi(A), q(B, A, M);
        }
        if (de(A) || ue(A))
          return A = ui(
            A,
            B.mode,
            M,
            null
          ), A.return = B, A;
        if (typeof A.then == "function")
          return q(B, jr(A), M);
        if (A.$$typeof === ge)
          return q(
            B,
            Mr(B, A),
            M
          );
        Ur(B, A);
      }
      return null;
    }
    function E(B, A, M, V) {
      var ne = A !== null ? A.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return ne !== null ? null : _(B, A, "" + M, V);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case X:
            return M.key === ne ? S(B, A, M, V) : null;
          case P:
            return M.key === ne ? R(B, A, M, V) : null;
          case le:
            return M = mi(M), E(B, A, M, V);
        }
        if (de(M) || ue(M))
          return ne !== null ? null : L(B, A, M, V, null);
        if (typeof M.then == "function")
          return E(
            B,
            A,
            jr(M),
            V
          );
        if (M.$$typeof === ge)
          return E(
            B,
            A,
            Mr(B, M),
            V
          );
        Ur(B, M);
      }
      return null;
    }
    function D(B, A, M, V, ne) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return B = B.get(M) || null, _(A, B, "" + V, ne);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case X:
            return B = B.get(
              V.key === null ? M : V.key
            ) || null, S(A, B, V, ne);
          case P:
            return B = B.get(
              V.key === null ? M : V.key
            ) || null, R(A, B, V, ne);
          case le:
            return V = mi(V), D(
              B,
              A,
              M,
              V,
              ne
            );
        }
        if (de(V) || ue(V))
          return B = B.get(M) || null, L(A, B, V, ne, null);
        if (typeof V.then == "function")
          return D(
            B,
            A,
            M,
            jr(V),
            ne
          );
        if (V.$$typeof === ge)
          return D(
            B,
            A,
            M,
            Mr(A, V),
            ne
          );
        Ur(A, V);
      }
      return null;
    }
    function W(B, A, M, V) {
      for (var ne = null, Ae = null, ce = A, he = A = 0, ot = null; ce !== null && he < M.length; he++) {
        ce.index > he ? (ot = ce, ce = null) : ot = ce.sibling;
        var Be = E(
          B,
          ce,
          M[he],
          V
        );
        if (Be === null) {
          ce === null && (ce = ot);
          break;
        }
        e && ce && Be.alternate === null && t(B, ce), A = c(Be, A, he), Ae === null ? ne = Be : Ae.sibling = Be, Ae = Be, ce = ot;
      }
      if (he === M.length)
        return a(B, ce), Ce && nn(B, he), ne;
      if (ce === null) {
        for (; he < M.length; he++)
          ce = q(B, M[he], V), ce !== null && (A = c(
            ce,
            A,
            he
          ), Ae === null ? ne = ce : Ae.sibling = ce, Ae = ce);
        return Ce && nn(B, he), ne;
      }
      for (ce = n(ce); he < M.length; he++)
        ot = D(
          ce,
          B,
          he,
          M[he],
          V
        ), ot !== null && (e && (Be = ot.alternate, Be !== null && ce.delete(Be.key === null ? he : Be.key)), A = c(
          ot,
          A,
          he
        ), Ae === null ? ne = ot : Ae.sibling = ot, Ae = ot);
      return e && ce.forEach(function(qn) {
        return t(B, qn);
      }), Ce && nn(B, he), ne;
    }
    function re(B, A, M, V) {
      if (M == null) throw Error(r(151));
      for (var ne = null, Ae = null, ce = A, he = A = 0, ot = null, Be = M.next(); ce !== null && !Be.done; he++, Be = M.next()) {
        ce.index > he ? (ot = ce, ce = null) : ot = ce.sibling;
        var qn = E(B, ce, Be.value, V);
        if (qn === null) {
          ce === null && (ce = ot);
          break;
        }
        e && ce && qn.alternate === null && t(B, ce), A = c(qn, A, he), Ae === null ? ne = qn : Ae.sibling = qn, Ae = qn, ce = ot;
      }
      if (Be.done)
        return a(B, ce), Ce && nn(B, he), ne;
      if (ce === null) {
        for (; !Be.done; he++, Be = M.next())
          Be = q(B, Be.value, V), Be !== null && (A = c(Be, A, he), Ae === null ? ne = Be : Ae.sibling = Be, Ae = Be);
        return Ce && nn(B, he), ne;
      }
      for (ce = n(ce); !Be.done; he++, Be = M.next())
        Be = D(ce, B, he, Be.value, V), Be !== null && (e && (ot = Be.alternate, ot !== null && ce.delete(
          ot.key === null ? he : ot.key
        )), A = c(Be, A, he), Ae === null ? ne = Be : Ae.sibling = Be, Ae = Be);
      return e && ce.forEach(function(O8) {
        return t(B, O8);
      }), Ce && nn(B, he), ne;
    }
    function xe(B, A, M, V) {
      if (typeof M == "object" && M !== null && M.type === ye && M.key === null && M.props.ref === void 0 && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case X:
            e: {
              for (var ne = M.key; A !== null; ) {
                if (A.key === ne) {
                  if (ne = M.type, ne === ye) {
                    if (A.tag === 7) {
                      a(
                        B,
                        A.sibling
                      ), V = u(
                        A,
                        M.props.children
                      ), zn(V, M), V.return = B, B = V;
                      break e;
                    }
                  } else if (A.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === le && mi(ne) === A.type) {
                    a(
                      B,
                      A.sibling
                    ), V = u(A, M.props), zn(V, M), V.return = B, B = V;
                    break e;
                  }
                  a(B, A);
                  break;
                } else t(B, A);
                A = A.sibling;
              }
              M.type === ye ? (V = ui(
                M.props.children,
                B.mode,
                V,
                M.key
              ), zn(V, M), V.return = B, B = V) : (V = Ar(
                M.type,
                M.key,
                M.props,
                null,
                B.mode,
                V
              ), zn(V, M), V.return = B, B = V);
            }
            return m(B);
          case P:
            e: {
              for (ne = M.key; A !== null; ) {
                if (A.key === ne)
                  if (A.tag === 4 && A.stateNode.containerInfo === M.containerInfo && A.stateNode.implementation === M.implementation) {
                    a(
                      B,
                      A.sibling
                    ), V = u(A, M.children || []), V.return = B, B = V;
                    break e;
                  } else {
                    a(B, A);
                    break;
                  }
                else t(B, A);
                A = A.sibling;
              }
              V = Yc(M, B.mode, V), V.return = B, B = V;
            }
            return m(B);
          case le:
            return M = mi(M), xe(
              B,
              A,
              M,
              V
            );
        }
        if (de(M))
          return W(
            B,
            A,
            M,
            V
          );
        if (ue(M)) {
          if (ne = ue(M), typeof ne != "function") throw Error(r(150));
          return M = ne.call(M), re(
            B,
            A,
            M,
            V
          );
        }
        if (typeof M.then == "function")
          return xe(
            B,
            A,
            jr(M),
            V
          );
        if (M.$$typeof === ge)
          return xe(
            B,
            A,
            Mr(B, M),
            V
          );
        Ur(B, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, A !== null && A.tag === 6 ? (a(B, A.sibling), V = u(A, M), V.return = B, B = V) : (a(B, A), V = Fc(M, B.mode, V), V.return = B, B = V), m(B)) : a(B, A);
    }
    return function(B, A, M, V) {
      try {
        lu = 0;
        var ne = xe(
          B,
          A,
          M,
          V
        );
        return nl = null, ne;
      } catch (ce) {
        if (ce === al || ce === Nr) throw ce;
        var Ae = jt(29, ce, null, B.mode);
        return Ae.lanes = V, Ae.return = B, Ae;
      } finally {
      }
    };
  }
  var pi = s2(!0), f2 = s2(!1), An = !1;
  function $c(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function wn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function En(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Re & 2) !== 0) {
      var u = n.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), n.pending = t, t = zr(e), Zf(e, null, a), t;
    }
    return Tr(e, n, t, a), zr(e);
  }
  function uu(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, $s(e, a);
    }
  }
  function Pc(e, t) {
    var a = e.updateQueue, n = e.alternate;
    if (n !== null && (n = n.updateQueue, a === n)) {
      var u = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var m = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = m : c = c.next = m, a = a.next;
        } while (a !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      a = {
        baseState: n.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: n.shared,
        callbacks: n.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var eo = !1;
  function ru() {
    if (eo) {
      var e = tl;
      if (e !== null) throw e;
    }
  }
  function cu(e, t, a, n) {
    eo = !1;
    var u = e.updateQueue;
    An = !1;
    var c = u.firstBaseUpdate, m = u.lastBaseUpdate, _ = u.shared.pending;
    if (_ !== null) {
      u.shared.pending = null;
      var S = _, R = S.next;
      S.next = null, m === null ? c = R : m.next = R, m = S;
      var L = e.alternate;
      L !== null && (L = L.updateQueue, _ = L.lastBaseUpdate, _ !== m && (_ === null ? L.firstBaseUpdate = R : _.next = R, L.lastBaseUpdate = S));
    }
    if (c !== null) {
      var q = u.baseState;
      m = 0, L = R = S = null, _ = c;
      do {
        var E = _.lane & -536870913, D = E !== _.lane;
        if (D ? (ze & E) === E : (n & E) === E) {
          E !== 0 && E === fi && (eo = !0), L !== null && (L = L.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, re = _;
            E = t;
            var xe = a;
            switch (re.tag) {
              case 1:
                if (W = re.payload, typeof W == "function") {
                  q = W.call(xe, q, E);
                  break e;
                }
                q = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = re.payload, E = typeof W == "function" ? W.call(xe, q, E) : W, E == null) break e;
                q = U({}, q, E);
                break e;
              case 2:
                An = !0;
            }
          }
          E = _.callback, E !== null && (e.flags |= 64, D && (e.flags |= 8192), D = u.callbacks, D === null ? u.callbacks = [E] : D.push(E));
        } else
          D = {
            lane: E,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, L === null ? (R = L = D, S = q) : L = L.next = D, m |= E;
        if (_ = _.next, _ === null) {
          if (_ = u.shared.pending, _ === null)
            break;
          D = _, _ = D.next, D.next = null, u.lastBaseUpdate = D, u.shared.pending = null;
        }
      } while (!0);
      L === null && (S = q), u.baseState = S, u.firstBaseUpdate = R, u.lastBaseUpdate = L, c === null && (u.shared.lanes = 0), Ln |= m, e.lanes = m, e.memoizedState = q;
    }
  }
  function d2(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function m2(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        d2(a[e], t);
  }
  var Bn = ma(null), kr = ma(0);
  function h2(e, t) {
    e = fn, je(kr, e), je(Bn, t), fn = e | t.baseLanes;
  }
  function to() {
    je(kr, fn), je(Bn, Bn.current);
  }
  function ao() {
    fn = kr.current, dt(Bn), dt(kr);
  }
  var xt = ma(null), Et = null;
  function On(e) {
    var t = e.alternate;
    je(Ct, Ct.current & 1), je(xt, e), Et === null && (t === null || Bn.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function no(e) {
    je(Ct, Ct.current), je(xt, e), Et === null && (Et = e);
  }
  function p2(e) {
    e.tag === 22 ? (je(Ct, Ct.current), je(xt, e), Et === null && (Et = e)) : Rn();
  }
  function Rn() {
    je(Ct, Ct.current), je(xt, xt.current);
  }
  function Wt(e) {
    dt(xt), Et === e && (Et = null), dt(Ct);
  }
  var Ct = ma(0);
  function ou(e, t) {
    je(xt, xt.current), je(Ct, t);
  }
  function io(e) {
    dt(Ct), dt(xt), Et === e && (Et = null);
  }
  function Hr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || w1(a) || E1(a)))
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
  var rn = 0, be = null, Ue = null, rt = null, Fr = !1, il = !1, gi = !1, Yr = 0, su = 0, ll = null, $6 = 0;
  function et() {
    throw Error(r(321));
  }
  function lo(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!$t(e[a], t[a])) return !1;
    return !0;
  }
  function uo(e, t, a, n, u, c) {
    return rn = c, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, te.H = e === null || e.memoizedState === null ? W2 : P2, gi = !1, c = a(n, u), gi = !1, il && (c = y2(
      t,
      a,
      n,
      u
    )), g2(e), c;
  }
  function g2(e) {
    te.H = Zr;
    var t = Ue !== null && Ue.next !== null;
    if (rn = 0, rt = Ue = be = null, Fr = !1, su = 0, ll = null, t) throw Error(r(300));
    e === null || ct || (e = e.dependencies, e !== null && Rr(e) && (ct = !0));
  }
  function y2(e, t, a, n) {
    be = e;
    var u = 0;
    do {
      if (il && (ll = null), su = 0, il = !1, 25 <= u) throw Error(r(301));
      if (u += 1, rt = Ue = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      te.H = lh, c = t(a, n);
    } while (il);
    return c;
  }
  function W6() {
    var e = te.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? fu(t) : t, e = e.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function ro() {
    var e = Yr !== 0;
    return Yr = 0, e;
  }
  function co(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function oo(e) {
    if (Fr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Fr = !1;
    }
    rn = 0, rt = Ue = be = null, il = !1, su = Yr = 0, ll = null;
  }
  function Mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? be.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function it() {
    if (Ue === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = rt === null ? be.memoizedState : rt.next;
    if (t !== null)
      rt = t, Ue = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(r(467)) : Error(r(310));
      Ue = e, e = {
        memoizedState: Ue.memoizedState,
        baseState: Ue.baseState,
        baseQueue: Ue.baseQueue,
        queue: Ue.queue,
        next: null
      }, rt === null ? be.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function Qr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function fu(e) {
    var t = su;
    return su += 1, ll === null && (ll = []), e = r2(ll, e, t), t = be, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, te.H = t === null || t.memoizedState === null ? W2 : P2), e;
  }
  function Vr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return fu(e);
      if (e.$$typeof === K) return;
      if (e.$$typeof === ge) return bt(e);
    }
    throw Error(r(438, String(e)));
  }
  function so(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var n = be.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (t = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Qr(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++)
        a[n] = ft;
    return t.index++, a;
  }
  function cn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function qr(e) {
    var t = it();
    return fo(t, Ue, e);
  }
  function fo(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = a;
    var u = e.baseQueue, c = n.pending;
    if (c !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = c.next, c.next = m;
      }
      t.baseQueue = u = c, n.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var _ = m = null, S = null, R = t, L = !1;
      do {
        var q = R.lane & -536870913;
        if (q !== R.lane ? (ze & q) === q : (rn & q) === q) {
          var E = R.revertLane;
          if (E === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }), q === fi && (L = !0);
          else if ((rn & E) === E) {
            R = R.next, E === fi && (L = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: R.revertLane,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }, S === null ? (_ = S = q, m = c) : S = S.next = q, be.lanes |= E, Ln |= E;
          q = R.action, gi && a(c, q), c = R.hasEagerState ? R.eagerState : a(c, q);
        } else
          E = {
            lane: q,
            revertLane: R.revertLane,
            gesture: R.gesture,
            action: R.action,
            hasEagerState: R.hasEagerState,
            eagerState: R.eagerState,
            next: null
          }, S === null ? (_ = S = E, m = c) : S = S.next = E, be.lanes |= q, Ln |= q;
        R = R.next;
      } while (R !== null && R !== t);
      if (S === null ? m = c : S.next = _, !$t(c, e.memoizedState) && (ct = !0, L && (a = tl, a !== null)))
        throw a;
      e.memoizedState = c, e.baseState = m, e.baseQueue = S, n.lastRenderedState = c;
    }
    return u === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function mo(e) {
    var t = it(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch, u = a.pending, c = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var m = u = u.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== u);
      $t(c, t.memoizedState) || (ct = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, n];
  }
  function v2(e, t, a) {
    var n = be, u = it(), c = Ce;
    if (c) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var m = !$t(
      (Ue || u).memoizedState,
      a
    );
    if (m && (u.memoizedState = a, ct = !0), u = u.queue, go(x2.bind(null, n, u, e), [
      e
    ]), e = u.getSnapshot !== t || m || rt !== null && (rt.memoizedState.tag & 1) !== 0, ul(
      e ? 9 : 8,
      { destroy: void 0 },
      b2.bind(null, n, u, a, t),
      null
    ), e) {
      if (n.flags |= 2048, Ye === null) throw Error(r(349));
      c || (rn & 127) !== 0 || _2(n, t, a);
    }
    return a;
  }
  function _2(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = Qr(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function b2(e, t, a, n) {
    t.value = a, t.getSnapshot = n, C2(t) && S2(e);
  }
  function x2(e, t, a) {
    return a(function() {
      C2(t) && S2(e);
    });
  }
  function C2(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !$t(e, a);
    } catch {
      return !0;
    }
  }
  function S2(e) {
    var t = li(e, 2);
    t !== null && Ft(t, e, 2);
  }
  function ho(e) {
    var t = Mt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), gi) {
        vn(!0);
        try {
          a();
        } finally {
          vn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cn,
      lastRenderedState: e
    }, t;
  }
  function T2(e, t, a, n) {
    return e.baseState = a, fo(
      e,
      Ue,
      typeof n == "function" ? n : cn
    );
  }
  function P6(e, t, a, n, u) {
    if (Kr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          c.listeners.push(m);
        }
      };
      te.T !== null ? a(!0) : c.isTransition = !1, n(c), a = t.pending, a === null ? (c.next = t.pending = c, z2(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function z2(e, t) {
    var a = t.action, n = t.payload, u = e.state;
    if (t.isTransition) {
      var c = te.T, m = {};
      m.types = c !== null ? c.types : null, te.T = m;
      try {
        var _ = a(u, n), S = te.S;
        S !== null && S(m, _), A2(e, t, _);
      } catch (R) {
        po(e, t, R);
      } finally {
        c !== null && m.types !== null && (c.types = m.types), te.T = c;
      }
    } else
      try {
        c = a(u, n), A2(e, t, c);
      } catch (R) {
        po(e, t, R);
      }
  }
  function A2(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(n) {
        w2(e, t, n);
      },
      function(n) {
        return po(e, t, n);
      }
    ) : w2(e, t, a);
  }
  function w2(e, t, a) {
    t.status = "fulfilled", t.value = a, E2(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, z2(e, a)));
  }
  function po(e, t, a) {
    var n = e.pending;
    if (e.pending = null, n !== null) {
      n = n.next;
      do
        t.status = "rejected", t.reason = a, E2(t), t = t.next;
      while (t !== n);
    }
    e.action = null;
  }
  function E2(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function B2(e, t) {
    return t;
  }
  function O2(e, t) {
    if (Ce) {
      var a = Ye.formState;
      if (a !== null) {
        e: {
          var n = be;
          if (Ce) {
            if (qe) {
              t: {
                for (var u = qe, c = ba; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = Ca(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                qe = Ca(
                  u.nextSibling
                ), n = u.data === "F!";
                break e;
              }
            }
            Sn(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return a = Mt(), a.memoizedState = a.baseState = t, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: B2,
      lastRenderedState: t
    }, a.queue = n, a = J2.bind(
      null,
      be,
      n
    ), n.dispatch = a, n = ho(!1), c = xo.bind(
      null,
      be,
      !1,
      n.queue
    ), n = Mt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, n.queue = u, a = P6.bind(
      null,
      be,
      u,
      c,
      a
    ), u.dispatch = a, n.memoizedState = e, [t, a, !1];
  }
  function R2(e) {
    var t = it();
    return M2(t, Ue, e);
  }
  function M2(e, t, a) {
    if (t = fo(
      e,
      t,
      B2
    )[0], e = qr(cn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var n = fu(t);
      } catch (m) {
        throw m === al ? Nr : m;
      }
    else n = t;
    t = it();
    var u = t.queue, c = u.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, ul(
      9,
      { destroy: void 0 },
      eh.bind(null, u, a),
      null
    )), [n, c, e];
  }
  function eh(e, t) {
    e.action = t;
  }
  function D2(e) {
    var t = it(), a = Ue;
    if (a !== null)
      return M2(t, a, e);
    it(), t = t.memoizedState, a = it();
    var n = a.queue.dispatch;
    return a.memoizedState = e, [t, n, !1];
  }
  function ul(e, t, a, n) {
    return e = { tag: e, create: a, deps: n, inst: t, next: null }, t = be.updateQueue, t === null && (t = Qr(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (n = a.next, a.next = e, e.next = n, t.lastEffect = e), e;
  }
  function N2() {
    return it().memoizedState;
  }
  function Gr(e, t, a, n) {
    var u = Mt();
    be.flags |= e, u.memoizedState = ul(
      1 | t,
      { destroy: void 0 },
      a,
      n === void 0 ? null : n
    );
  }
  function Xr(e, t, a, n) {
    var u = it();
    n = n === void 0 ? null : n;
    var c = u.memoizedState.inst;
    Ue !== null && n !== null && lo(n, Ue.memoizedState.deps) ? u.memoizedState = ul(t, c, a, n) : (be.flags |= e, u.memoizedState = ul(
      1 | t,
      c,
      a,
      n
    ));
  }
  function L2(e, t) {
    Gr(8390656, 8, e, t);
  }
  function go(e, t) {
    Xr(2048, 8, e, t);
  }
  function th(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = Qr(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function j2(e) {
    var t = it().memoizedState;
    return th({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function U2(e, t) {
    return Xr(4, 2, e, t);
  }
  function k2(e, t) {
    return Xr(4, 4, e, t);
  }
  function H2(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function F2(e, t, a) {
    a = a != null ? a.concat([e]) : null, Xr(4, 4, H2.bind(null, t, e), a);
  }
  function yo() {
  }
  function Y2(e, t) {
    var a = it();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && lo(t, n[1]) ? n[0] : (a.memoizedState = [e, t], e);
  }
  function Q2(e, t) {
    var a = it();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && lo(t, n[1]))
      return n[0];
    if (n = e(), gi) {
      vn(!0);
      try {
        e();
      } finally {
        vn(!1);
      }
    }
    return a.memoizedState = [n, t], n;
  }
  function vo(e, t, a) {
    return a === void 0 || (rn & 1073741824) !== 0 && (ze & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = W4(), be.lanes |= e, Ln |= e, a);
  }
  function V2(e, t, a, n) {
    return $t(a, t) ? a : Bn.current !== null ? (e = vo(e, a, n), $t(e, t) || (ct = !0), e) : (rn & 106) === 0 || (rn & 1073741824) !== 0 && (ze & 261930) === 0 ? (ct = !0, e.memoizedState = a) : (e = W4(), be.lanes |= e, Ln |= e, t);
  }
  function q2(e, t, a, n, u) {
    var c = me.p;
    me.p = c !== 0 && 8 > c ? c : 8;
    var m = te.T, _ = {};
    _.types = m !== null ? m.types : null, te.T = _, xo(e, !1, t, a);
    try {
      var S = u(), R = te.S;
      if (R !== null && R(_, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var L = I6(
          S,
          n
        );
        du(
          e,
          t,
          L,
          aa(e)
        );
      } else
        du(
          e,
          t,
          n,
          aa(e)
        );
    } catch (q) {
      du(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        aa()
      );
    } finally {
      me.p = c, m !== null && _.types !== null && (m.types = _.types), te.T = m;
    }
  }
  function ah() {
  }
  function _o(e, t, a, n) {
    if (e.tag !== 5) throw Error(r(476));
    var u = G2(e).queue;
    q2(
      e,
      u,
      t,
      da,
      a === null ? ah : function() {
        return X2(e), a(n);
      }
    );
  }
  function G2(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: da,
      baseState: da,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cn,
        lastRenderedState: da
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cn,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function X2(e) {
    var t = G2(e);
    t.next === null && (t = e.alternate.memoizedState), du(
      e,
      t.next.queue,
      {},
      aa()
    );
  }
  function bo() {
    return bt(zl);
  }
  function K2() {
    return it().memoizedState;
  }
  function Z2() {
    return it().memoizedState;
  }
  function nh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = aa();
          e = wn(a);
          var n = En(t, e, a);
          n !== null && (Ft(n, t, a), uu(n, t, a)), t = { cache: Kc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ih(e, t, a) {
    var n = aa();
    a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Kr(e) ? I2(t, a) : (a = kc(e, t, a, n), a !== null && (Ft(a, e, n), $2(a, t, n)));
  }
  function J2(e, t, a) {
    var n = aa();
    du(e, t, a, n);
  }
  function du(e, t, a, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Kr(e)) I2(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var m = t.lastRenderedState, _ = c(m, a);
          if (u.hasEagerState = !0, u.eagerState = _, $t(_, m))
            return Tr(e, t, u, 0), Ye === null && Sr(), !1;
        } catch {
        } finally {
        }
      if (a = kc(e, t, u, n), a !== null)
        return Ft(a, e, n), $2(a, t, n), !0;
    }
    return !1;
  }
  function xo(e, t, a, n) {
    if (n = {
      lane: 2,
      revertLane: f1(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Kr(e)) {
      if (t) throw Error(r(479));
    } else
      t = kc(
        e,
        a,
        n,
        2
      ), t !== null && Ft(t, e, 2);
  }
  function Kr(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function I2(e, t) {
    il = Fr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function $2(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, $s(e, a);
    }
  }
  var Zr = {
    readContext: bt,
    use: Vr,
    useCallback: et,
    useContext: et,
    useEffect: et,
    useImperativeHandle: et,
    useLayoutEffect: et,
    useInsertionEffect: et,
    useMemo: et,
    useReducer: et,
    useRef: et,
    useState: et,
    useDebugValue: et,
    useDeferredValue: et,
    useTransition: et,
    useSyncExternalStore: et,
    useId: et,
    useHostTransitionStatus: et,
    useFormState: et,
    useActionState: et,
    useOptimistic: et,
    useMemoCache: et,
    useCacheRefresh: et,
    useEffectEvent: et
  }, W2 = {
    readContext: bt,
    use: Vr,
    useCallback: function(e, t) {
      return Mt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: bt,
    useEffect: L2,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Gr(
        4194308,
        4,
        H2.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Gr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Gr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Mt();
      t = t === void 0 ? null : t;
      var n = e();
      if (gi) {
        vn(!0);
        try {
          e();
        } finally {
          vn(!1);
        }
      }
      return a.memoizedState = [n, t], n;
    },
    useReducer: function(e, t, a) {
      var n = Mt();
      if (a !== void 0) {
        var u = a(t);
        if (gi) {
          vn(!0);
          try {
            a(t);
          } finally {
            vn(!1);
          }
        }
      } else u = t;
      return n.memoizedState = n.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, n.queue = e, e = e.dispatch = ih.bind(
        null,
        be,
        e
      ), [n.memoizedState, e];
    },
    useRef: function(e) {
      var t = Mt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ho(e);
      var t = e.queue, a = J2.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: yo,
    useDeferredValue: function(e, t) {
      var a = Mt();
      return vo(a, e, t);
    },
    useTransition: function() {
      var e = ho(!1);
      return e = q2.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), Mt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var n = be, u = Mt();
      if (Ce) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Ye === null)
          throw Error(r(349));
        (ze & 127) !== 0 || _2(n, t, a);
      }
      u.memoizedState = a;
      var c = { value: a, getSnapshot: t };
      return u.queue = c, L2(x2.bind(null, n, c, e), [
        e
      ]), n.flags |= 2048, ul(
        9,
        { destroy: void 0 },
        b2.bind(
          null,
          n,
          c,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Mt(), t = Ye.identifierPrefix;
      if (Ce) {
        var a = Ua, n = ja;
        a = (n & ~(1 << 32 - Jt(n) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Yr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = $6++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: bo,
    useFormState: O2,
    useActionState: O2,
    useOptimistic: function(e) {
      var t = Mt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = xo.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: so,
    useCacheRefresh: function() {
      return Mt().memoizedState = nh.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = Mt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Re & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, P2 = {
    readContext: bt,
    use: Vr,
    useCallback: Y2,
    useContext: bt,
    useEffect: go,
    useImperativeHandle: F2,
    useInsertionEffect: U2,
    useLayoutEffect: k2,
    useMemo: Q2,
    useReducer: qr,
    useRef: N2,
    useState: function() {
      return qr(cn);
    },
    useDebugValue: yo,
    useDeferredValue: function(e, t) {
      var a = it();
      return V2(
        a,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = qr(cn)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : fu(e),
        t
      ];
    },
    useSyncExternalStore: v2,
    useId: K2,
    useHostTransitionStatus: bo,
    useFormState: R2,
    useActionState: R2,
    useOptimistic: function(e, t) {
      var a = it();
      return T2(a, Ue, e, t);
    },
    useMemoCache: so,
    useCacheRefresh: Z2,
    useEffectEvent: j2
  }, lh = {
    readContext: bt,
    use: Vr,
    useCallback: Y2,
    useContext: bt,
    useEffect: go,
    useImperativeHandle: F2,
    useInsertionEffect: U2,
    useLayoutEffect: k2,
    useMemo: Q2,
    useReducer: mo,
    useRef: N2,
    useState: function() {
      return mo(cn);
    },
    useDebugValue: yo,
    useDeferredValue: function(e, t) {
      var a = it();
      return Ue === null ? vo(a, e, t) : V2(
        a,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mo(cn)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : fu(e),
        t
      ];
    },
    useSyncExternalStore: v2,
    useId: K2,
    useHostTransitionStatus: bo,
    useFormState: D2,
    useActionState: D2,
    useOptimistic: function(e, t) {
      var a = it();
      return Ue !== null ? T2(a, Ue, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: so,
    useCacheRefresh: Z2,
    useEffectEvent: j2
  };
  function Co(e, t, a, n) {
    t = e.memoizedState, a = a(n, t), a = a == null ? t : U({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var So = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var n = aa(), u = wn(n);
      u.payload = t, a != null && (u.callback = a), t = En(e, u, n), t !== null && (Ft(t, e, n), uu(t, e, n));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var n = aa(), u = wn(n);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = En(e, u, n), t !== null && (Ft(t, e, n), uu(t, e, n));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = aa(), n = wn(a);
      n.tag = 2, t != null && (n.callback = t), t = En(e, n, a), t !== null && (Ft(t, e, a), uu(t, e, a));
    }
  };
  function e4(e, t, a, n, u, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, c, m) : t.prototype && t.prototype.isPureReactComponent ? !Wl(a, n) || !Wl(u, c) : !0;
  }
  function t4(e, t, a, n) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, n), t.state !== e && So.enqueueReplaceState(t, t.state, null);
  }
  function yi(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t)
        n !== "ref" && (a[n] = t[n]);
    }
    if (e = e.defaultProps) {
      a === t && (a = U({}, a));
      for (var u in e)
        a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  function a4(e) {
    Cr(e);
  }
  function n4(e) {
    console.error(e);
  }
  function i4(e) {
    Cr(e);
  }
  function Jr(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function l4(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function To(e, t, a) {
    return a = wn(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Jr(e, t);
    }, a;
  }
  function u4(e) {
    return e = wn(e), e.tag = 3, e;
  }
  function r4(e, t, a, n) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = n.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        l4(t, a, n);
      };
    }
    var m = a.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      l4(t, a, n), typeof u != "function" && (jn === null ? jn = /* @__PURE__ */ new Set([this]) : jn.add(this));
      var _ = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function uh(e, t, a, n, u) {
    if (a.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (t = a.alternate, t !== null && oi(
        t,
        a,
        u,
        !0
      ), a = xt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? g0() : a.alternate === null && tt === 0 && (tt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, n === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([n]) : t.add(n), c1(e, n, u)), !1;
          case 22:
            return a.flags |= 65536, n === Lr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([n]) : a.add(n)), c1(e, n, u)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return c1(e, n, u), g0(), !1;
    }
    if (Ce)
      return t = xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, n !== Vc && (e = Error(r(422), { cause: n }), tu(ya(e, a)))) : (n !== Vc && (t = Error(r(423), {
        cause: n
      }), tu(
        ya(t, a)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, n = ya(n, a), u = To(
        e.stateNode,
        n,
        u
      ), Pc(e, u), tt !== 4 && (tt = 2)), !1;
    var c = Error(r(520), { cause: n });
    if (c = ya(c, a), bu === null ? bu = [c] : bu.push(c), tt !== 4 && (tt = 2), t === null) return !0;
    n = ya(n, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = u & -u, a.lanes |= e, e = To(a.stateNode, n, e), Pc(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (jn === null || !jn.has(c))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = u4(u), r4(
              u,
              e,
              a,
              n
            ), Pc(a, u), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var zo = Error(r(461)), ct = !1;
  function mt(e, t, a, n) {
    t.child = e === null ? f2(t, null, a, n) : pi(
      t,
      e.child,
      a,
      n
    );
  }
  function c4(e, t, a, n, u) {
    a = a.render;
    var c = t.ref;
    if ("ref" in n) {
      var m = {};
      for (var _ in n)
        _ !== "ref" && (m[_] = n[_]);
    } else m = n;
    return si(t), n = uo(
      e,
      t,
      a,
      m,
      c,
      u
    ), _ = ro(), e !== null && !ct ? (co(e, t, u), on(e, t, u)) : (Ce && _ && Er(t), t.flags |= 1, mt(e, t, n, u), t.child);
  }
  function o4(e, t, a, n, u) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !Hc(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, s4(
        e,
        t,
        c,
        n,
        u
      )) : (e = Ar(
        a.type,
        null,
        n,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Do(e, u)) {
      var m = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Wl, a(m, n) && e.ref === t.ref)
        return on(e, t, u);
    }
    return t.flags |= 1, e = an(c, n), e.ref = t.ref, e.return = t, t.child = e;
  }
  function s4(e, t, a, n, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Wl(c, n) && e.ref === t.ref)
        if (ct = !1, t.pendingProps = n = c, Do(e, u))
          (e.flags & 131072) !== 0 && (ct = !0);
        else
          return t.lanes = e.lanes, on(e, t, u);
    }
    return Ao(
      e,
      t,
      a,
      n,
      u
    );
  }
  function f4(e, t, a, n) {
    var u = n.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (n = t.child = e.child, u = 0; n !== null; )
            u = u | n.lanes | n.childLanes, n = n.sibling;
          n = u & ~c;
        } else n = 0, t.child = null;
        return d4(
          e,
          t,
          c,
          a,
          n
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Dr(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? h2(t, c) : to(), p2(t);
      else
        return n = t.lanes = 536870912, d4(
          e,
          t,
          c !== null ? c.baseLanes | a : a,
          a,
          n
        );
    } else
      c !== null ? (Dr(t, c.cachePool), h2(t, c), Rn(), t.memoizedState = null) : (e !== null && Dr(t, null), to(), Rn());
    return mt(e, t, u, a), t.child;
  }
  function mu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function d4(e, t, a, n, u) {
    var c = Jc();
    return c = c === null ? null : { parent: ut._currentValue, pool: c }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && Dr(t, null), to(), p2(t), e !== null && oi(e, t, n, !0), t.childLanes = u, null;
  }
  function Ir(e, t) {
    return t = $r(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function m4(e, t, a) {
    return pi(t, e.child, null, a), e = Ir(t, t.pendingProps), e.flags |= 2, Wt(t), t.memoizedState = null, e;
  }
  function rh(e, t, a) {
    var n = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ce) {
        if (n.mode === "hidden")
          return e = Ir(t, n), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, mu(null, e);
        if (no(t), (e = qe) ? (e = H3(
          e,
          ba
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xn !== null ? { id: ja, overflow: Ua } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = If(e), a.return = t, t.child = a, pt = t, qe = null)) : e = null, e === null) throw Sn(t);
        return t.lanes = 536870912, null;
      }
      return Ir(t, n);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (no(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = m4(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ct || oi(e, t, a, !1), u = (a & e.childLanes) !== 0, ct || u) {
        if (Bn.current === null) {
          if (n = Ye, n !== null && (m = Ws(n, a), m !== 0 && m !== c.retryLane))
            throw c.retryLane = m, li(e, m), Ft(n, e, m), zo;
          g0();
        }
        t = m4(
          e,
          t,
          a
        );
      } else
        e = c.treeContext, qe = Ca(m.nextSibling), pt = t, Ce = !0, Cn = null, ba = !1, e !== null && Pf(t, e), t = Ir(t, n), t.flags |= 134221824;
      return t;
    }
    return e = an(e.child, {
      mode: n.mode,
      children: n.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function rl(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Ao(e, t, a, n, u) {
    return si(t), a = uo(
      e,
      t,
      a,
      n,
      void 0,
      u
    ), n = ro(), e !== null && !ct ? (co(e, t, u), on(e, t, u)) : (Ce && n && Er(t), t.flags |= 1, mt(e, t, a, u), t.child);
  }
  function h4(e, t, a, n, u, c) {
    return si(t), t.updateQueue = null, a = y2(
      t,
      n,
      a,
      u
    ), g2(e), n = ro(), e !== null && !ct ? (co(e, t, c), on(e, t, c)) : (Ce && n && Er(t), t.flags |= 1, mt(e, t, a, c), t.child);
  }
  function p4(e, t, a, n, u) {
    if (si(t), t.stateNode === null) {
      var c = $i, m = a.contextType;
      typeof m == "object" && m !== null && (c = bt(m)), c = new a(n, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = So, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = n, c.state = t.memoizedState, c.refs = {}, $c(t), m = a.contextType, c.context = typeof m == "object" && m !== null ? bt(m) : $i, c.state = t.memoizedState, m = a.getDerivedStateFromProps, typeof m == "function" && (Co(
        t,
        a,
        m,
        n
      ), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && So.enqueueReplaceState(c, c.state, null), cu(t, n, c, u), ru(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), n = !0;
    } else if (e === null) {
      c = t.stateNode;
      var _ = t.memoizedProps, S = yi(a, _);
      c.props = S;
      var R = c.context, L = a.contextType;
      m = $i, typeof L == "object" && L !== null && (m = bt(L));
      var q = a.getDerivedStateFromProps;
      L = typeof q == "function" || typeof c.getSnapshotBeforeUpdate == "function", _ = t.pendingProps !== _, L || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (_ || R !== m) && t4(
        t,
        c,
        n,
        m
      ), An = !1;
      var E = t.memoizedState;
      c.state = E, cu(t, n, c, u), ru(), R = t.memoizedState, _ || E !== R || An ? (typeof q == "function" && (Co(
        t,
        a,
        q,
        n
      ), R = t.memoizedState), (S = An || e4(
        t,
        a,
        S,
        n,
        E,
        R,
        m
      )) ? (L || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = R), c.props = n, c.state = R, c.context = m, n = S) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
    } else {
      c = t.stateNode, Wc(e, t), m = t.memoizedProps, L = yi(a, m), c.props = L, q = t.pendingProps, E = c.context, R = a.contextType, S = $i, typeof R == "object" && R !== null && (S = bt(R)), _ = a.getDerivedStateFromProps, (R = typeof _ == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== q || E !== S) && t4(
        t,
        c,
        n,
        S
      ), An = !1, E = t.memoizedState, c.state = E, cu(t, n, c, u), ru();
      var D = t.memoizedState;
      m !== q || E !== D || An || e !== null && e.dependencies !== null && Rr(e.dependencies) ? (typeof _ == "function" && (Co(
        t,
        a,
        _,
        n
      ), D = t.memoizedState), (L = An || e4(
        t,
        a,
        L,
        n,
        E,
        D,
        S
      ) || e !== null && e.dependencies !== null && Rr(e.dependencies)) ? (R || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(n, D, S), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        n,
        D,
        S
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = D), c.props = n, c.state = D, c.context = S, n = L) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), n = !1);
    }
    return c = n, rl(e, t), n = (t.flags & 128) !== 0, c || n ? (c = t.stateNode, a = n && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && n ? (t.child = pi(
      t,
      e.child,
      null,
      u
    ), t.child = pi(
      t,
      null,
      a,
      u
    )) : mt(e, t, a, u), t.memoizedState = c.state, e = t.child) : e = on(
      e,
      t,
      u
    ), e;
  }
  function g4(e, t, a, n) {
    return ri(), t.flags |= 256, mt(e, t, a, n), t.child;
  }
  var wo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Eo(e) {
    return { baseLanes: e, cachePool: l2() };
  }
  function Bo(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= ta), e;
  }
  function y4(e, t, a) {
    var n = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, m;
    if ((m = c) || (m = e !== null && e.memoizedState === null ? !1 : (Ct.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ce) {
        if (u ? On(t) : Rn(), (e = qe) ? (e = H3(
          e,
          ba
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: xn !== null ? { id: ja, overflow: Ua } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = If(e), a.return = t, t.child = a, pt = t, qe = null)) : e = null, e === null) throw Sn(t);
        return E1(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = n.children, n = n.fallback, u ? (Rn(), u = t.mode, c = $r(
        { mode: "hidden", children: c },
        u
      ), n = ui(
        n,
        u,
        a,
        null
      ), c.return = t, n.return = t, c.sibling = n, t.child = c, n = t.child, n.memoizedState = Eo(a), n.childLanes = Bo(
        e,
        m,
        a
      ), t.memoizedState = wo, mu(null, n)) : (On(t), Oo(t, c));
    }
    var _ = e.memoizedState;
    if (_ !== null) {
      var S = _.dehydrated;
      if (S !== null)
        return ch(
          e,
          t,
          c,
          m,
          n,
          S,
          _,
          a
        );
    }
    return u ? (Rn(), u = n.fallback, c = t.mode, _ = e.child, S = _.sibling, n = an(_, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = _.subtreeFlags & 1206910976, S !== null ? u = an(S, u) : (u = ui(
      u,
      c,
      a,
      null
    ), u.flags |= 2), u.return = t, n.return = t, n.sibling = u, t.child = n, mu(null, n), n = t.child, u = e.child.memoizedState, u === null ? u = Eo(a) : (c = u.cachePool, c !== null ? (_ = ut._currentValue, c = c.parent !== _ ? { parent: _, pool: _ } : c) : c = l2(), u = {
      baseLanes: u.baseLanes | a,
      cachePool: c
    }), n.memoizedState = u, n.childLanes = Bo(
      e,
      m,
      a
    ), t.memoizedState = wo, mu(e.child, n)) : (On(t), a = e.child, e = a.sibling, a = an(a, {
      mode: "visible",
      children: n.children
    }), a.return = t, a.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Oo(e, t) {
    return t = $r(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function $r(e, t) {
    return e = jt(22, e, null, t), e.lanes = 0, e;
  }
  function Wr(e, t, a) {
    return pi(t, e.child, null, a), e = Oo(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ch(e, t, a, n, u, c, m, _) {
    if (a)
      return t.flags & 256 ? (On(t), t.flags &= -257, Wr(
        e,
        t,
        _
      )) : t.memoizedState !== null ? (Rn(), t.child = e.child, t.flags |= 128, null) : (Rn(), c = u.fallback, m = t.mode, u = $r(
        { mode: "visible", children: u.children },
        m
      ), c = ui(
        c,
        m,
        _,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, pi(t, e.child, null, _), u = t.child, u.memoizedState = Eo(_), u.childLanes = Bo(
        e,
        n,
        _
      ), t.memoizedState = wo, mu(null, u));
    if (On(t), E1(c)) {
      if (n = c.nextSibling && c.nextSibling.dataset, n) var S = n.dgst;
      return n = S, n !== "" && (u = Error(r(419)), u.stack = "", u.digest = n, tu({ value: u, source: null, stack: null })), Wr(
        e,
        t,
        _
      );
    }
    if (ct || oi(e, t, _, !1), n = (_ & e.childLanes) !== 0, ct || n) {
      if (Bn.current !== null)
        return Wr(
          e,
          t,
          _
        );
      if (n = Ye, n !== null && (u = Ws(
        n,
        _
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, li(e, u), Ft(n, e, u), zo;
      return w1(c) || g0(), Wr(
        e,
        t,
        _
      );
    }
    return w1(c) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, qe = Ca(c.nextSibling), pt = t, Ce = !0, Cn = null, ba = !1, e !== null && Pf(t, e), t = Oo(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function v4(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), Or(e.return, t, a);
  }
  function _4(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Hr(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Pr(e, t, a, n, u, c) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: a,
      tailMode: u,
      treeForkCount: c
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = n, m.tail = a, m.tailMode = u, m.treeForkCount = c);
  }
  function Ro(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function Mo(e, t, a) {
    var n = t.pendingProps, u = n.revealOrder, c = n.tail;
    n = n.children;
    var m = Ct.current;
    if (t.flags & 128)
      return ou(t, m), null;
    var _ = (m & 2) !== 0;
    if (_ ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, ou(t, m), u === "backwards" && e !== null ? (Ro(e), mt(e, t, n, a), Ro(e)) : mt(e, t, n, a), n = Ce ? eu : 0, !_ && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && v4(e, a, t);
        else if (e.tag === 19)
          v4(e, a, t);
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
        a = _4(t.child), a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null, Ro(t)), Pr(
          t,
          !0,
          u,
          null,
          c,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Hr(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = a, a = u, u = e;
        }
        Pr(
          t,
          !0,
          a,
          null,
          c,
          n
        );
        break;
      case "together":
        Pr(
          t,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = _4(t.child), a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), Pr(
          t,
          !1,
          u,
          a,
          c,
          n
        );
    }
    return t.child;
  }
  function b4(e, t, a) {
    var n = t.pendingProps;
    return Tn(t, t.type, n.value), mt(e, t, n.children, a), t.child;
  }
  function on(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Ln |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (oi(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, a = an(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = an(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Do(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Rr(e)));
  }
  function oh(e, t, a) {
    switch (t.tag) {
      case 3:
        ir(t, t.stateNode.containerInfo), Tn(t, ut, e.memoizedState.cache), ri();
        break;
      case 27:
      case 5:
        lc(t);
        break;
      case 4:
        ir(t, t.stateNode.containerInfo);
        break;
      case 10:
        Tn(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, no(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return On(t), t.flags |= 128, null;
          n = oi(
            e,
            t,
            a,
            !1
          );
          var u = t.child.childLanes;
          return n || (a & u) !== 0 ? y4(e, t, a) : (On(t), e = on(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        On(t);
        break;
      case 19:
        if (t.flags & 128)
          return Mo(
            e,
            t,
            a
          );
        if (u = (e.flags & 128) !== 0, n = (a & t.childLanes) !== 0, n || (oi(
          e,
          t,
          a,
          !1
        ), n = (a & t.childLanes) !== 0), u) {
          if (n)
            return Mo(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ou(t, Ct.current), n) break;
        return null;
      case 22:
        return t.lanes = 0, f4(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Tn(t, ut, e.memoizedState.cache);
    }
    return on(e, t, a);
  }
  function x4(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ct = !0;
      else {
        if (!Do(e, a) && (t.flags & 128) === 0)
          return ct = !1, oh(
            e,
            t,
            a
          );
        ct = (e.flags & 131072) !== 0;
      }
    else
      ct = !1, Ce && (t.flags & 1048576) !== 0 && Wf(t, eu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (e = mi(t.elementType), t.type = e, typeof e == "function")
            Hc(e) ? (n = yi(e, n), t.tag = 1, t = p4(
              null,
              t,
              e,
              n,
              a
            )) : (t.tag = 0, t = Ao(
              null,
              t,
              e,
              n,
              a
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === N) {
                t.tag = 11, t = c4(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              } else if (u === se) {
                t.tag = 14, t = o4(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              } else if (u === ge) {
                t.tag = 10, t.type = e, t = b4(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = ae(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ao(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return n = t.type, u = yi(
          n,
          t.pendingProps
        ), p4(
          e,
          t,
          n,
          u,
          a
        );
      case 3:
        e: {
          if (ir(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          n = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Wc(e, t), cu(t, n, null, a);
          var m = t.memoizedState;
          if (n = m.cache, Tn(t, ut, n), n !== c.cache && Xc(
            t,
            [ut],
            a,
            !0
          ), ru(), n = m.element, c.isDehydrated)
            if (c = {
              element: n,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = g4(
                e,
                t,
                n,
                a
              );
              break e;
            } else if (n !== u) {
              u = ya(
                Error(r(424)),
                t
              ), tu(u), t = g4(
                e,
                t,
                n,
                a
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
              for (qe = Ca(e.firstChild), pt = t, Ce = !0, Cn = null, ba = !0, a = f2(
                t,
                null,
                n,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (ri(), n === u) {
              t = on(
                e,
                t,
                a
              );
              break e;
            }
            mt(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return rl(e, t), e === null ? (a = X3(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Ce || (t.stateNode = z3(
          t.type,
          t.pendingProps,
          Na.current,
          t
        )) : t.memoizedState = X3(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return lc(t), e === null && Ce && (n = t.stateNode = Q3(
          t.type,
          t.pendingProps,
          Na.current
        ), pt = t, ba = !0, u = qe, Hn(t.type) ? (B1 = u, qe = Ca(n.firstChild)) : qe = u), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), rl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ce && ((u = n = qe) && (n = n8(
          n,
          t.type,
          t.pendingProps,
          ba
        ), n !== null ? (t.stateNode = n, pt = t, qe = Ca(n.firstChild), ba = !1, u = !0) : u = !1), u || Sn(t)), lc(t), u = t.type, c = t.pendingProps, m = e !== null ? e.memoizedProps : null, n = c.children, b1(u, c) ? n = null : m !== null && b1(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = uo(
          e,
          t,
          W6,
          null,
          null,
          a
        ), zl._currentValue = u), rl(e, t), mt(e, t, n, a), t.child;
      case 6:
        return e === null && Ce && ((e = a = qe) && (a = i8(
          a,
          t.pendingProps,
          ba
        ), a !== null ? (t.stateNode = a, pt = t, qe = null, e = !0) : e = !1), e || Sn(t)), null;
      case 13:
        return y4(e, t, a);
      case 4:
        return ir(
          t,
          t.stateNode.containerInfo
        ), n = t.pendingProps, e === null ? t.child = pi(
          t,
          null,
          n,
          a
        ) : mt(e, t, n, a), t.child;
      case 11:
        return c4(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return n = t.pendingProps, rl(e, t), mt(e, t, n, a), t.child;
      case 8:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return b4(e, t, a);
      case 9:
        return u = t.type._context, n = t.pendingProps.children, si(t), u = bt(u), n = n(u), t.flags |= 1, mt(e, t, n, a), t.child;
      case 14:
        return o4(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return s4(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Mo(e, t, a);
      case 31:
        return rh(e, t, a);
      case 22:
        return f4(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return si(t), n = bt(ut), e === null ? (u = Jc(), u === null && (u = Ye, c = Kc(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= a), u = c), t.memoizedState = { parent: n, cache: u }, $c(t), Tn(t, ut, u)) : ((e.lanes & a) !== 0 && (Wc(e, t), cu(t, null, null, a), ru()), u = e.memoizedState, c = t.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Tn(t, ut, n)) : (n = c.cache, Tn(t, ut, n), n !== u.cache && Xc(
          t,
          [ut],
          a,
          !0
        ))), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = t.pendingProps, n.name != null && n.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ce && Er(t), e !== null && e.memoizedProps.name !== n.name ? t.flags |= 4194816 : rl(e, t), mt(e, t, n.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function sn(e) {
    e.flags |= 4;
  }
  function No(e, t, a, n, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = a === null ? I3(t, n) : I3(t, n) && (n.src !== a.src || n.srcSet !== a.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (a3()) e.flags |= 8192;
        else
          throw hi = Lr, Ic;
    } else e.flags &= -16777217;
  }
  function C4(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !$3(t))
      if (a3()) e.flags |= 8192;
      else
        throw hi = Lr, Ic;
  }
  function e0(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Js() : 536870912, e.lanes |= t, dl |= t);
  }
  function hu(e, t) {
    if (!Ce)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, n = null; a !== null; )
            a.alternate !== null && (n = a), a = a.sibling;
          n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, n = 0;
    if (t)
      for (var u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, n |= u.subtreeFlags & 1206910976, n |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, n |= u.subtreeFlags, n |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= n, e.childLanes = a, t;
  }
  function sh(e, t, a) {
    var n = t.pendingProps;
    switch (Qc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return Ge(t), null;
      case 3:
        return a = t.stateNode, n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), un(ut), ki(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (el(t) ? sn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, qc())), Ge(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (sn(t), c !== null ? (Ge(t), C4(t, c)) : (Ge(t), No(
          t,
          u,
          null,
          n,
          a
        ))) : c ? c !== e.memoizedState ? (sn(t), Ge(t), C4(t, c)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== n && sn(t), Ge(t), No(
          t,
          u,
          e,
          n,
          a
        )), null;
      case 27:
        if (lr(t), a = Na.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && sn(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          e = ha.current, el(t) ? e2(t) : (e = Q3(u, n, a), t.stateNode = e, sn(t));
        }
        return Ge(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (lr(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && sn(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = ha.current, el(t))
            e2(t);
          else {
            var m = zu(
              Na.current
            );
            switch (c) {
              case 1:
                c = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof n.is == "string" ? m.createElement("select", {
                      is: n.is
                    }) : m.createElement("select"), n.multiple ? c.multiple = !0 : n.size && (c.size = n.size);
                    break;
                  default:
                    c = typeof n.is == "string" ? m.createElement(u, { is: n.is }) : m.createElement(u);
                }
            }
            c[_t] = t, c[Lt] = n;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                c.appendChild(m.stateNode);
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
            t.stateNode = c;
            e: switch (Tt(c, u, n), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && sn(t);
          }
        }
        return Ge(t), t.subtreeFlags &= -33554433, No(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== n && sn(t);
        else {
          if (typeof n != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Na.current, el(t)) {
            if (e = t.stateNode, a = t.memoizedProps, n = null, u = pt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            e[_t] = t, e = !!(e.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || x3(e.nodeValue, a)), e || Sn(t, !0);
          } else
            e = zu(e).createTextNode(
              n
            ), e[_t] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (n = el(t), a !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[_t] = t;
            } else
              ri(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            a = qc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Wt(t), t) : (Wt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ge(t), null;
      case 13:
        if (n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = el(t), n !== null && n.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[_t] = t;
            } else
              ri(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), u = !1;
          } else
            u = qc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Wt(t), t) : (Wt(t), null);
        }
        return Wt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = n !== null, e = e !== null && e.memoizedState !== null, a && (n = t.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), c = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (c = n.memoizedState.cachePool.pool), c !== u && (n.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), e0(t, t.updateQueue), Ge(t), null);
      case 4:
        return ki(), e === null && p1(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return un(t.type), Ge(t), null;
      case 19:
        if (io(t), n = t.memoizedState, n === null) return Ge(t), null;
        if (u = (t.flags & 128) !== 0, c = n.rendering, c === null)
          if (u) hu(n, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Hr(e), c !== null) {
                  for (t.flags |= 128, hu(n, !1), e = c.updateQueue, t.updateQueue = e, e0(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Jf(a, e), a = a.sibling;
                  return ou(
                    t,
                    Ct.current & 1 | 2
                  ), Ce && nn(t, n.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            n.tail !== null && Kt() > d0 && (t.flags |= 128, u = !0, hu(n, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Hr(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, e0(t, e), hu(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !c.alternate && !Ce)
                return Ge(t), null;
            } else
              2 * Kt() - n.renderingStartTime > d0 && a !== 536870912 && (t.flags |= 128, u = !0, hu(n, !1), t.lanes = 4194304);
          n.isBackwards ? (c.sibling = t.child, t.child = c) : (e = n.last, e !== null ? e.sibling = c : t.child = c, n.last = c);
        }
        if (n.tail !== null) {
          e = n.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return n.rendering = e, n.tail = e.sibling, n.renderingStartTime = Kt(), e.sibling = null, c = Ct.current, c = u ? c & 1 | 2 : c & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !a || Ce ? ou(t, c) : (a = c, je(xt, t), je(Ct, a), Et === null && (Et = t)), Ce && nn(t, n.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return Wt(t), ao(), n = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192), n ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), a = t.updateQueue, a !== null && e0(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== a && (t.flags |= 2048), e !== null && dt(di), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), un(ut), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function fh(e, t) {
    switch (Qc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return un(ut), ki(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return lr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Wt(t), t.alternate === null)
            throw Error(r(340));
          ri();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Wt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ri();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return io(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ki(), null;
      case 10:
        return un(t.type), null;
      case 22:
      case 23:
        return Wt(t), ao(), e !== null && dt(di), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return un(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function S4(e, t) {
    switch (Qc(t), t.tag) {
      case 3:
        un(ut), ki();
        break;
      case 26:
      case 27:
      case 5:
        lr(t);
        break;
      case 4:
        ki();
        break;
      case 31:
        t.memoizedState !== null && Wt(t);
        break;
      case 13:
        Wt(t);
        break;
      case 19:
        io(t);
        break;
      case 10:
        un(t.type);
        break;
      case 22:
      case 23:
        Wt(t), ao(), e !== null && dt(di);
        break;
      case 24:
        un(ut);
    }
  }
  function pu(e, t) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var c = a.create, m = a.inst;
            n = c(), m.destroy = n;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      Ne(t, t.return, _);
    }
  }
  function Mn(e, t, a) {
    try {
      var n = t.updateQueue, u = n !== null ? n.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        n = c;
        do {
          if ((n.tag & e) === e) {
            var m = n.inst, _ = m.destroy;
            if (_ !== void 0) {
              m.destroy = void 0, u = t;
              var S = a, R = _;
              try {
                R();
              } catch (L) {
                Ne(
                  u,
                  S,
                  L
                );
              }
            }
          }
          n = n.next;
        } while (n !== c);
      }
    } catch (L) {
      Ne(t, t.return, L);
    }
  }
  function T4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        m2(t, a);
      } catch (n) {
        Ne(e, e.return, n);
      }
    }
  }
  function z4(e, t, a) {
    a.props = yi(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (n) {
      Ne(e, t, n);
    }
  }
  function ka(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, c = en(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = M3(c)), n = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new na(e);
              v(
                e.child,
                !1,
                t8,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(n) : a.current = n;
      }
    } catch (_) {
      Ne(e, t, _);
    }
  }
  function St(e, t) {
    var a = e.ref, n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          Ne(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          Ne(e, t, u);
        }
      else a.current = null;
  }
  function t0(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        k3(
          e.stateNode,
          t[a]
        );
  }
  function A4(e) {
    for (var t = e.return; t !== null && (jo(t) && k3(e.stateNode, t.stateNode), !Lo(t)); )
      t = t.return;
  }
  function gu(e) {
    for (var t = e.return; t !== null && (jo(t) && a8(e.stateNode, t.stateNode), !Lo(t)); )
      t = t.return;
  }
  function Lo(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function jo(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Uo(e) {
    var t = e.type, a = e.memoizedProps, n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? n.src = a.src : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (u) {
      Ne(e, e.return, u);
    }
  }
  function ko(e, t, a) {
    try {
      var n = e.stateNode;
      Uh(n, e.type, a, t), n[Lt] = t;
    } catch (u) {
      Ne(e, e.return, u);
    }
  }
  function w4(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Hn(e.type) || e.tag === 4;
  }
  function Ho(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || w4(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Hn(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Fo(e, t, a, n) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(u, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(u), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = La)), t0(e, n), Oe = !0;
    else if (u !== 4 && (u === 27 && (t0(e, n), n = null, Hn(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Fo(
        e,
        t,
        a,
        n
      ), e = e.sibling; e !== null; )
        Fo(
          e,
          t,
          a,
          n
        ), e = e.sibling;
  }
  function a0(e, t, a, n) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? a.insertBefore(u, t) : a.appendChild(u), t0(e, n), Oe = !0;
    else if (u !== 4 && (u === 27 && (t0(e, n), n = null, Hn(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (a0(
        e,
        t,
        a,
        n
      ), e = e.sibling; e !== null; )
        a0(
          e,
          t,
          a,
          n
        ), e = e.sibling;
  }
  function E4(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var n = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Tt(t, n, a), t[_t] = e, t[Lt] = a;
    } catch (c) {
      Ne(e, e.return, c);
    }
  }
  var n0 = !1, Pt = null;
  function B4(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (n0 = !0);
  }
  var Ha = null;
  function O4() {
    var e = Ha;
    return Ha = null, e;
  }
  var Ut = 0;
  function cl(e, t, a, n, u) {
    return Ut = 0, R4(
      e.child,
      t,
      a,
      n,
      u
    );
  }
  function R4(e, t, a, n, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (n !== null) {
          var _ = S1(m);
          n.push(_), _.view && (c = !0);
        } else
          c || S1(m).view && (c = !0);
        n0 = !0, O3(
          m,
          Ut === 0 ? t : t + "_" + Ut,
          a
        ), Ut++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || R4(
        e.child,
        t,
        a,
        n,
        u
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Fa(e, t) {
    for (; e !== null; )
      e.tag === 5 ? R3(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Fa(
        e.child,
        t
      )), e = e.sibling;
  }
  function i0(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (i0(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var a = t.name;
          t = tn(t.default, t.share), t !== "none" && (cl(
            e,
            a,
            t,
            null,
            !1
          ) || Fa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Yo(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, n = e.memoizedProps, u = en(n, a), c = tn(
        n.default,
        a.paired ? n.share : n.enter
      );
      c !== "none" ? cl(e, u, c, null, !1) ? (i0(e), a.paired || t || gl(e, n.onEnter)) : Fa(e.child, !1) : i0(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Yo(e, t), e = e.sibling;
    else i0(e);
  }
  function Qo(e) {
    if (Pt !== null && Pt.size !== 0) {
      var t = Pt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, n = a.name;
              if (n != null && n !== "auto") {
                var u = t.get(n);
                if (u !== void 0) {
                  var c = tn(
                    a.default,
                    a.share
                  );
                  if (c !== "none" && (cl(
                    e,
                    n,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, gl(e, a.onShare)) : Fa(e.child, !1)), t.delete(n), t.size === 0) break;
                }
              }
            }
            Qo(e);
          }
          e = e.sibling;
        }
    }
  }
  function Vo(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = en(t, e.stateNode), n = Pt !== null ? Pt.get(a) : void 0, u = tn(
        t.default,
        n !== void 0 ? t.share : t.exit
      );
      u !== "none" && (cl(e, a, u, null, !1) ? n !== void 0 ? (u = e.stateNode, n.paired = u, u.paired = n, Pt.delete(a), gl(e, t.onShare)) : gl(e, t.onExit) : Fa(e.child, !1)), Pt !== null && Qo(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Vo(e), e = e.sibling;
    else
      Pt !== null && Qo(e);
  }
  function M4(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = en(t, e.stateNode);
        t = tn(t.default, t.update), e.flags &= -5, t !== "none" && cl(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && M4(e);
      e = e.sibling;
    }
  }
  function qo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Fa(e.child, !1));
          }
          qo(e);
        }
        e = e.sibling;
      }
  }
  function l0(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Fa(e.child, !1), qo(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        l0(e), e = e.sibling;
    else qo(e);
  }
  function D4(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Fa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && D4(e), e = e.sibling;
  }
  function Go(e, t, a, n, u, c, m) {
    for (var _ = !1; t !== null; ) {
      if (t.tag === 5) {
        var S = t.stateNode;
        if (c !== null && Ut < c.length) {
          var R = c[Ut], L = S1(S);
          (R.view || L.view) && (_ = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (L.clip) q = !0;
            else {
              q = R.rect;
              var E = L.rect;
              q = q.y !== E.y || q.x !== E.x || q.height !== E.height || q.width !== E.width;
            }
          q && (e.flags |= 4), L.abs ? L = !R.abs : (R = R.rect, L = L.rect, L = R.height !== L.height || R.width !== L.width), L && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && O3(
          S,
          Ut === 0 ? a : a + "_" + Ut,
          u
        ), _ && (e.flags & 4) !== 0 || (Ha === null && (Ha = []), Ha.push(
          S,
          Ut === 0 ? n : n + "_" + Ut,
          t.memoizedProps
        )), Ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : Go(
        e,
        t.child,
        a,
        n,
        u,
        c,
        m
      ) && (_ = !0));
      t = t.sibling;
    }
    return _;
  }
  function N4(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, n = e.stateNode, u = en(a, n), c = tn(a.default, a.update), m;
        m = e.memoizedState, e.memoizedState = null, n = e;
        var _ = e.child;
        Ut = 0, u = Go(
          n,
          _,
          u,
          u,
          c,
          m,
          !1
        ), (e.flags & 4) !== 0 && u && gl(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && N4(e);
      e = e.sibling;
    }
  }
  var gt = !1, Me = !1, Ya = !1, Xo = !1, L4 = typeof WeakSet == "function" ? WeakSet : Set, yt = null, Qa = !1, yu = !1, u0 = !1, Ko = !1;
  function dh(e, t, a) {
    if (e = e.containerInfo, v1 = Al, e = Hf(e), Mc(e)) {
      if ("selectionStart" in e)
        var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var u = n.getSelection && n.getSelection();
          if (u && u.rangeCount !== 0) {
            n = u.anchorNode;
            var c = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              n.nodeType, m.nodeType;
            } catch {
              n = null;
              break e;
            }
            var _ = 0, S = -1, R = -1, L = 0, q = 0, E = e, D = null;
            t: for (; ; ) {
              for (var W; E !== n || c !== 0 && E.nodeType !== 3 || (S = _ + c), E !== m || u !== 0 && E.nodeType !== 3 || (R = _ + u), E.nodeType === 3 && (_ += E.nodeValue.length), (W = E.firstChild) !== null; )
                D = E, E = W;
              for (; ; ) {
                if (E === e) break t;
                if (D === n && ++L === c && (S = _), D === m && ++q === u && (R = _), (W = E.nextSibling) !== null) break;
                E = D, D = E.parentNode;
              }
              E = W;
            }
            n = S === -1 || R === -1 ? null : { start: S, end: R };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (_1 = { focusedElem: e, selectionRange: n }, Al = !1, a = (a & 335544064) === a, yt = t, t = a ? 9270 : 1024; yt !== null; ) {
      if (e = yt, a && (n = e.deletions, n !== null))
        for (c = 0; c < n.length; c++)
          a && Vo(n[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && B4(e), r0(a);
      else {
        if (e.tag === 22) {
          if (n = e.alternate, e.memoizedState !== null) {
            n !== null && n.memoizedState === null && a && Vo(n), r0(a);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            a && B4(e), r0(a);
            continue;
          }
        }
        n = e.child, (e.subtreeFlags & t) !== 0 && n !== null ? (n.return = e, yt = n) : (a && M4(e), r0(a));
      }
    }
    Pt = null;
  }
  function r0(e) {
    for (; yt !== null; ) {
      var t = yt, a = e, n = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && n !== null) {
            a = void 0, u = n.memoizedProps, n = n.memoizedState;
            var c = t.stateNode;
            try {
              var m = yi(
                t.type,
                u
              );
              a = c.getSnapshotBeforeUpdate(
                m,
                n
              ), c.__reactInternalSnapshotBeforeUpdate = a;
            } catch (_) {
              Ne(t, t.return, _);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (n = t.stateNode.containerInfo, a = n.nodeType, a === 9)
              A1(n);
            else if (a === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  A1(n);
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
          a && n !== null && (a = en(
            n.memoizedProps,
            n.stateNode
          ), u = t.memoizedProps, u = tn(u.default, u.update), u !== "none" && cl(
            n,
            a,
            u,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, yt = n;
        break;
      }
      yt = t.return;
    }
  }
  function j4(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Va(e, a), n & 4 && pu(5, a);
        break;
      case 1:
        if (Va(e, a), n & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Ne(a, a.return, m);
            }
          else {
            var u = yi(
              a.type,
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
              Ne(
                a,
                a.return,
                m
              );
            }
          }
        n & 64 && T4(a), n & 512 && ka(a, a.return);
        break;
      case 3:
        if (Va(e, a), n & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            m2(e, t);
          } catch (m) {
            Ne(a, a.return, m);
          }
        }
        break;
      case 27:
        t === null && n & 4 && E4(a);
      case 26:
      case 5:
        Va(e, a), t === null && n & 4 && Uo(a), n & 512 && ka(a, a.return);
        break;
      case 12:
        Va(e, a);
        break;
      case 31:
        Va(e, a), n & 4 && F4(e, a);
        break;
      case 13:
        Va(e, a), n & 4 && Y4(e, a), n & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Th.bind(
          null,
          a
        ), l8(e, a))));
        break;
      case 22:
        if (n = a.memoizedState !== null || gt, !n) {
          var c = t !== null && t.memoizedState !== null || Me;
          t = gt, u = Me, gt = n, (Me = c) && !u ? (n = 2, (a.subtreeFlags & 8772) !== 0 && (n |= 1), Ra(
            e,
            a,
            n
          )) : Va(e, a), gt = t, Me = u;
        }
        break;
      case 30:
        Va(e, a), n & 512 && ka(a, a.return);
        break;
      case 7:
        n & 512 && ka(a, a.return);
      default:
        Va(e, a);
    }
  }
  function Zo(e, t) {
    for (e = e.child; e !== null; )
      U4(e, t), e = e.sibling;
  }
  function U4(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var n = a.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, m = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (S) {
          Ne(e, e.return, S);
        }
        Jo(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Oe = !0;
        } catch (S) {
          Ne(e, e.return, S);
        }
        break;
      case 18:
        try {
          var _ = e.stateNode;
          t ? B3(_, !0) : B3(e.stateNode, !1);
        } catch (S) {
          Ne(e, e.return, S);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Zo(e, t);
        break;
      default:
        Zo(e, t);
    }
  }
  function Jo(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, n = t;
          switch (a.tag) {
            case 4:
              U4(a, n);
              break e;
            case 22:
              a.memoizedState === null && Jo(a, n);
              break e;
            default:
              Jo(a, n);
          }
        }
        e = e.sibling;
      }
  }
  function k4(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, k4(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && dr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, kt = !1;
  function Ba(e, t, a) {
    for (a = a.child; a !== null; )
      H4(e, t, a), a = a.sibling;
  }
  function H4(e, t, a) {
    if (Zt && typeof Zt.onCommitFiberUnmount == "function")
      try {
        Zt.onCommitFiberUnmount(Fl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Me || St(a, t), Ba(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Me && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Me || St(a, t), gu(a);
        var n = Ke, u = kt;
        Hn(a.type) && (Ke = a.stateNode, kt = !1), Ba(
          e,
          t,
          a
        ), V3(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Ke = n, kt = u;
        break;
      case 5:
        Me || St(a, t), gu(a);
      case 6:
        if (a.tag === 6 && gu(a), n = Ke, u = kt, Ke = null, Ba(
          e,
          t,
          a
        ), Ke = n, kt = u, Ke !== null)
          if (kt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(a.stateNode), Oe = !0;
            } catch (c) {
              Ne(
                a,
                t,
                c
              );
            }
          else
            try {
              Ke.removeChild(a.stateNode), Oe = !0;
            } catch (c) {
              Ne(
                a,
                t,
                c
              );
            }
        break;
      case 18:
        Ke !== null && (kt ? (e = Ke, E3(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), wl(e)) : E3(Ke, a.stateNode));
        break;
      case 4:
        n = Ke, u = kt, Ke = a.stateNode.containerInfo, kt = !0, Ba(
          e,
          t,
          a
        ), Ke = n, kt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Mn(2, a, t), Me || Mn(4, a, t), Ba(
          e,
          t,
          a
        );
        break;
      case 1:
        Me || (St(a, t), n = a.stateNode, typeof n.componentWillUnmount == "function" && z4(
          a,
          t,
          n
        )), Ba(
          e,
          t,
          a
        );
        break;
      case 21:
        Ba(
          e,
          t,
          a
        );
        break;
      case 22:
        Me = (n = Me) || a.memoizedState !== null, Ba(
          e,
          t,
          a
        ), Me = n;
        break;
      case 30:
        St(a, t), Ba(
          e,
          t,
          a
        );
        break;
      case 7:
        Me || St(a, t), Ba(
          e,
          t,
          a
        );
        break;
      default:
        Ba(
          e,
          t,
          a
        );
    }
  }
  function F4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        wl(e);
      } catch (a) {
        Ne(t, t.return, a);
      }
    }
  }
  function Y4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        wl(e);
      } catch (a) {
        Ne(t, t.return, a);
      }
  }
  function mh(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new L4()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new L4()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function c0(e, t) {
    var a = mh(e);
    t.forEach(function(n) {
      if (!a.has(n)) {
        a.add(n);
        var u = zh.bind(null, e, n);
        n.then(u, u);
      }
    });
  }
  function Dt(e, t, a) {
    var n = t.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var c = n[u], m = e, _ = t, S = _;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Hn(S.type)) {
                Ke = S.stateNode, kt = !1;
                break e;
              }
              break;
            case 5:
              Ke = S.stateNode, kt = !1;
              break e;
            case 3:
            case 4:
              Ke = S.stateNode.containerInfo, kt = !0;
              break e;
          }
          S = S.return;
        }
        if (Ke === null) throw Error(r(160));
        H4(m, _, c), Ke = null, kt = !1, m = c.alternate, m !== null && (m.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Q4(t, e, a), t = t.sibling;
  }
  var Oa = null;
  function Q4(e, t, a) {
    var n = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (n = e.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var c = 0; c < n.length; c++) {
            var m = n[c];
            m.ref.impl = m.nextImpl;
          }
        Dt(t, e, a), Nt(e), u & 4 && (Mn(3, e, e.return), pu(3, e), Mn(5, e, e.return));
        break;
      case 1:
        Dt(t, e, a), Nt(e), u & 512 && (Me || n === null || St(n, n.return)), u & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (c = Oa, Dt(t, e, a), Nt(e), u & 512 && (Me || n === null || St(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, a = e.memoizedState, n === null)
            if (a === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = z3(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, u = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        n = u.getElementsByTagName("title")[0], (!n || n[Vl] || n[_t] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(t), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), Tt(n, t, a), n[_t] = e, ht(n), t = n;
                        break e;
                      case "link":
                        if (c = J3(
                          "link",
                          "href",
                          u
                        ).get(t + (a.href || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              c.splice(m, 1);
                              break t;
                            }
                        }
                        n = u.createElement(t), Tt(n, t, a), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (c = J3(
                          "meta",
                          "content",
                          u
                        ).get(t + (a.content || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              c.splice(m, 1);
                              break t;
                            }
                        }
                        n = u.createElement(t), Tt(n, t, a), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    n[_t] = e, ht(n), t = n;
                  }
                  e.stateNode = t;
                }
              else
                gt || D1(c, e.type, e.stateNode);
            else
              e.stateNode = Z3(
                c,
                a,
                e.memoizedProps
              );
          else
            u !== a ? (u === null ? (t = n.stateNode, t === null || Me || t.parentNode.removeChild(t)) : u.count--, a === null ? gt || D1(c, e.type, e.stateNode) : Z3(c, a, e.memoizedProps)) : a === null && e.stateNode !== null && ko(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Dt(t, e, a), Nt(e), u & 512 && (Me || n === null || St(n, n.return)), n !== null && u & 4 && ko(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (c = Ya, Ya = !1, Dt(t, e, a), Ya = c, Nt(e), u & 512 && (Me || n === null || St(n, n.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            qi(t, ""), Oe = !0;
          } catch (L) {
            Ne(e, e.return, L);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, ko(
          e,
          t,
          n !== null ? n.memoizedProps : t
        )), u & 1024 && (Xo = !0);
        break;
      case 6:
        if (Dt(t, e, a), Nt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, Oe = !0;
          } catch (L) {
            Ne(e, e.return, L);
          }
        }
        break;
      case 3:
        if (Oe = !1, S0 = null, c = Oa, Oa = Au(t.containerInfo), Dt(t, e, a), Oa = c, Nt(e), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            wl(t.containerInfo);
          } catch (L) {
            Ne(e, e.return, L);
          }
        Xo && (Xo = !1, V4(e)), Oe = !1;
        break;
      case 4:
        u = Ya, Ya = gt, n = of(), c = Oa, Oa = Au(
          e.stateNode.containerInfo
        ), Dt(t, e, a), Nt(e), Oa = c, Oe && yu && (u0 = !0), Oe = n, Ya = u;
        break;
      case 12:
        Dt(t, e, a), Nt(e);
        break;
      case 31:
        Dt(t, e, a), Nt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, c0(e, t)));
        break;
      case 13:
        Dt(t, e, a), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (f0 = Kt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, c0(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, m = n !== null && n.memoizedState !== null;
        var _ = gt, S = Me, R = Ya;
        gt = _ || c, Ya = R || c, Me = S || m, Dt(t, e, a), Me = S, Ya = R, gt = _, Nt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || n === null || m || gt || Me || (t = m || Me, a = gt, n = Me, gt = c || gt, Me = t, Dn(e, 2), gt = a, Me = n), !c && Ya || Zo(e, c)), u & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, c0(e, a))));
        break;
      case 19:
        Dt(t, e, a), Nt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, c0(e, t)));
        break;
      case 30:
        u & 512 && (Me || n === null || St(n, n.return)), u = of(), c = yu, m = (a & 335544064) === a, _ = e.memoizedProps, yu = m && tn(
          _.default,
          _.update
        ) !== "none", Dt(t, e, a), Nt(e), m && n !== null && Oe && (e.flags |= 4), yu = c, Oe = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Me || n === null || St(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = e);
      default:
        Dt(t, e, a), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null; ) {
          if (w4(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var u = e.return; u !== null; ) {
          if (jo(u)) {
            var c = u.stateNode;
            n === null ? n = [c] : n.push(c);
          }
          if (Lo(u)) break;
          u = u.return;
        }
        var m = n;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var _ = a.stateNode, S = Ho(e);
            a0(
              e,
              S,
              _,
              m
            );
            break;
          case 5:
            var R = a.stateNode;
            a.flags & 32 && (qi(R, ""), a.flags &= -33);
            var L = Ho(e);
            a0(
              e,
              L,
              R,
              m
            );
            break;
          case 3:
          case 4:
            var q = a.stateNode.containerInfo, E = Ho(e);
            Fo(
              e,
              E,
              q,
              m
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (D) {
        Ne(e, e.return, D);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function V4(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        V4(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Al = !0, t.reset(), Al = !1), e = e.sibling;
      }
  }
  function ol(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        q4(t, e), t = t.sibling;
    else N4(t);
  }
  function q4(e, t) {
    var a = e.alternate;
    if (a === null) Yo(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ko = Qa = !1, O4(), ol(t, e), !Qa && !u0) {
            if (e = Ha, e !== null)
              for (var n = 0; n < e.length; n += 3) {
                a = e[n];
                var u = e[n + 1];
                R3(a, e[n + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Ko = !0;
          }
          Ha = null;
          break;
        case 5:
          ol(t, e);
          break;
        case 4:
          n = Qa, Qa = !1, ol(t, e), Qa && (u0 = !0), Qa = n;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? Yo(e, !1) : ol(t, e));
          break;
        case 30:
          n = Qa, u = O4(), Qa = !1, ol(t, e), Qa && (e.flags |= 4);
          var c = e.memoizedProps, m = e.stateNode;
          t = en(c, m), m = en(a.memoizedProps, m);
          var _ = tn(c.default, c.update);
          _ === "none" ? t = !1 : (c = a.memoizedState, a.memoizedState = null, a = e.child, Ut = 0, t = Go(
            e,
            a,
            t,
            m,
            _,
            c,
            !0
          ), Ut !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (gl(
            e,
            e.memoizedProps.onUpdate
          ), Ha = u) : u !== null && (u.push.apply(u, Ha), Ha = u), Qa = (e.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          ol(t, e);
      }
  }
  function Va(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        j4(e, t.alternate, t), t = t.sibling;
  }
  function Dn(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, n = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Mn(4, a, a.return), Dn(
            a,
            n
          );
          break;
        case 1:
          St(a, a.return);
          var u = a.stateNode;
          typeof u.componentWillUnmount == "function" && z4(
            a,
            a.return,
            u
          ), Dn(
            a,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && V3(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          St(a, a.return), a.tag !== 5 && a.tag !== 27 || gu(a), Dn(
            a,
            n
          );
          break;
        case 6:
          gu(a);
          break;
        case 26:
          St(a, a.return), u = a.stateNode, a.memoizedState !== null || u === null || Me || u.parentNode.removeChild(u), Dn(
            a,
            n
          );
          break;
        case 22:
          a.memoizedState === null && Dn(
            a,
            n
          );
          break;
        case 30:
          St(a, a.return), Dn(
            a,
            n
          );
          break;
        case 7:
          St(a, a.return);
        default:
          Dn(
            a,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Ra(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var n = t.alternate, u = e, c = t, m = c.flags, _ = (a & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Ra(
            u,
            c,
            a
          ), pu(4, c);
          break;
        case 1:
          if (Ra(
            u,
            c,
            a
          ), n = c, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (L) {
              Ne(n, n.return, L);
            }
          if (n = c, u = n.updateQueue, u !== null) {
            var S = n.stateNode;
            try {
              var R = u.shared.hiddenCallbacks;
              if (R !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < R.length; u++)
                  d2(R[u], S);
            } catch (L) {
              Ne(n, n.return, L);
            }
          }
          _ && m & 64 && T4(c), ka(c, c.return);
          break;
        case 27:
          (a & 2) !== 0 && E4(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || A4(c), Ra(
            u,
            c,
            a
          ), _ && n === null && m & 4 && Uo(c), ka(c, c.return);
          break;
        case 6:
          A4(c);
          break;
        case 26:
          S = c.stateNode, c.memoizedState !== null || S === null || gt || D1(
            Au(S.ownerDocument),
            c.type,
            S
          ), Ra(
            u,
            c,
            a
          ), _ && n === null && m & 4 && Uo(c), ka(c, c.return);
          break;
        case 12:
          Ra(
            u,
            c,
            a
          );
          break;
        case 31:
          Ra(
            u,
            c,
            a
          ), _ && m & 4 && F4(u, c);
          break;
        case 13:
          Ra(
            u,
            c,
            a
          ), _ && m & 4 && Y4(u, c);
          break;
        case 22:
          c.memoizedState === null && Ra(
            u,
            c,
            a
          ), ka(c, c.return);
          break;
        case 30:
          Ra(
            u,
            c,
            a
          ), ka(c, c.return);
          break;
        case 7:
          ka(c, c.return);
        default:
          Ra(
            u,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Io(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && au(a));
  }
  function $o(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && au(e));
  }
  function xa(e, t, a, n) {
    var u = (a & 335544064) === a;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        G4(
          e,
          t,
          a,
          n
        ), t = t.sibling;
    else u && D4(t);
  }
  function G4(e, t, a, n) {
    var u = (a & 335544064) === a;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && l0(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xa(
          e,
          t,
          a,
          n
        ), c & 2048 && pu(9, t);
        break;
      case 1:
        xa(
          e,
          t,
          a,
          n
        );
        break;
      case 3:
        xa(
          e,
          t,
          a,
          n
        ), u && Ko && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && au(c)));
        break;
      case 12:
        if (c & 2048) {
          xa(
            e,
            t,
            a,
            n
          ), c = t.stateNode;
          try {
            var m = t.memoizedProps, _ = m.id, S = m.onPostCommit;
            typeof S == "function" && S(
              _,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (R) {
            Ne(t, t.return, R);
          }
        } else
          xa(
            e,
            t,
            a,
            n
          );
        break;
      case 31:
        xa(
          e,
          t,
          a,
          n
        );
        break;
      case 13:
        xa(
          e,
          t,
          a,
          n
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, _ = t.alternate, t.memoizedState !== null ? (u && _ !== null && _.memoizedState === null && l0(_), m._visibility & 2 ? xa(
          e,
          t,
          a,
          n
        ) : vu(
          e,
          t
        )) : (u && _ !== null && _.memoizedState !== null && l0(t), m._visibility & 2 ? xa(
          e,
          t,
          a,
          n
        ) : (m._visibility |= 2, sl(
          e,
          t,
          a,
          n,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Io(_, t);
        break;
      case 24:
        xa(
          e,
          t,
          a,
          n
        ), c & 2048 && $o(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (Fa(c.child, !0), Fa(t.child, !0))), xa(
          e,
          t,
          a,
          n
        );
        break;
      default:
        xa(
          e,
          t,
          a,
          n
        );
    }
  }
  function sl(e, t, a, n, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, m = t, _ = a, S = n, R = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            c,
            m,
            _,
            S,
            u
          ), pu(8, m);
          break;
        case 23:
          break;
        case 22:
          var L = m.stateNode;
          m.memoizedState !== null ? L._visibility & 2 ? sl(
            c,
            m,
            _,
            S,
            u
          ) : vu(
            c,
            m
          ) : (L._visibility |= 2, sl(
            c,
            m,
            _,
            S,
            u
          )), u && R & 2048 && Io(
            m.alternate,
            m
          );
          break;
        case 24:
          sl(
            c,
            m,
            _,
            S,
            u
          ), u && R & 2048 && $o(m.alternate, m);
          break;
        default:
          sl(
            c,
            m,
            _,
            S,
            u
          );
      }
      t = t.sibling;
    }
  }
  function vu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, n = t, u = n.flags;
        switch (n.tag) {
          case 22:
            vu(a, n), u & 2048 && Io(
              n.alternate,
              n
            );
            break;
          case 24:
            vu(a, n), u & 2048 && $o(n.alternate, n);
            break;
          default:
            vu(a, n);
        }
        t = t.sibling;
      }
  }
  var vi = 8192;
  function _i(e, t, a) {
    if (e.subtreeFlags & vi)
      for (e = e.child; e !== null; )
        X4(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function X4(e, t, a) {
    switch (e.tag) {
      case 26:
        _i(
          e,
          t,
          a
        ), e.flags & vi && (e.memoizedState !== null ? _8(
          a,
          Oa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && P3(a, e)));
        break;
      case 5:
        _i(
          e,
          t,
          a
        ), e.flags & vi && (e = e.stateNode, (t & 335544128) === t && P3(a, e));
        break;
      case 3:
      case 4:
        var n = Oa;
        Oa = Au(e.stateNode.containerInfo), _i(
          e,
          t,
          a
        ), Oa = n;
        break;
      case 22:
        e.memoizedState === null && (n = e.alternate, n !== null && n.memoizedState !== null ? (n = vi, vi = 16777216, _i(
          e,
          t,
          a
        ), vi = n) : _i(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & vi) !== 0 && (n = e.memoizedProps.name, n != null && n !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Pt === null && (Pt = /* @__PURE__ */ new Map()), Pt.set(n, u);
        }
        _i(
          e,
          t,
          a
        );
        break;
      default:
        _i(
          e,
          t,
          a
        );
    }
  }
  function K4(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function _u(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          yt = n, J4(
            n,
            e
          );
        }
      K4(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Z4(e), e = e.sibling;
  }
  function Z4(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        _u(e), e.flags & 2048 && Mn(9, e, e.return);
        break;
      case 3:
        _u(e);
        break;
      case 12:
        _u(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, o0(e)) : _u(e);
        break;
      default:
        _u(e);
    }
  }
  function o0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          yt = n, J4(
            n,
            e
          );
        }
      K4(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Mn(8, t, t.return), o0(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, o0(t));
          break;
        default:
          o0(t);
      }
      e = e.sibling;
    }
  }
  function J4(e, t) {
    for (; yt !== null; ) {
      var a = yt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Mn(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          au(a.memoizedState.cache);
      }
      if (n = a.child, n !== null) n.return = a, yt = n;
      else
        e: for (a = e; yt !== null; ) {
          n = yt;
          var u = n.sibling, c = n.return;
          if (k4(n), n === a) {
            yt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, yt = u;
            break e;
          }
          yt = c;
        }
    }
  }
  var hh = {
    getCacheForType: function(e) {
      var t = bt(ut), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return bt(ut).controller.signal;
    }
  }, ph = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, Ye = null, Se = null, ze = 0, De = 0, ea = null, Nn = !1, fl = !1, Wo = !1, fn = 0, tt = 0, Ln = 0, bi = 0, s0 = 0, ta = 0, dl = 0, bu = null, Ht = null, Po = !1, f0 = 0, I4 = 0, d0 = 1 / 0, m0 = null, jn = null, Ie = 0, Ma = null, xi = null, qa = 0, e1 = 0, t1 = null, $4 = null, ml = null, hl = null, pl = null, xu = 0, h0 = null;
  function aa() {
    return (Re & 2) !== 0 && ze !== 0 ? ze & -ze : te.T !== null ? f1() : Ps();
  }
  function W4() {
    if (ta === 0)
      if ((ze & 536870912) === 0 || Ce) {
        var e = cr;
        cr <<= 1, (cr & 3932160) === 0 && (cr = 262144), ta = e;
      } else ta = 536870912;
    return e = xt.current, e !== null && (e.flags |= 32), ta;
  }
  function gl(e, t) {
    if (t != null) {
      var a = e.stateNode, n = a.ref;
      n === null && (n = a.ref = M3(
        en(e.memoizedProps, a)
      )), hl === null && (hl = []), hl.push(t.bind(null, n));
    }
  }
  function Ft(e, t, a) {
    (e === Ye && (De === 2 || De === 9) || e.cancelPendingCommit !== null) && (yl(e, 0), Un(
      e,
      ze,
      ta,
      !1
    )), Ql(e, a), ((Re & 2) === 0 || e !== Ye) && (e === Ye && ((Re & 2) === 0 && (bi |= a), tt === 4 && Un(
      e,
      ze,
      ta,
      !1
    )), Ga(e));
  }
  function P4(e, t, a) {
    if ((Re & 6) !== 0) throw Error(r(327));
    var n = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Yl(e, t), u = n ? vh(e, t) : n1(e, t, !0), c = n;
    do {
      if (u === 0) {
        fl && !n && Un(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !gh(a)) {
          u = n1(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var _ = e;
              u = bu;
              var S = _.current.memoizedState.isDehydrated;
              if (S && (yl(_, m).flags |= 256), m = n1(
                _,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Wo && !S) {
                  _.errorRecoveryDisabledLanes |= c, bi |= c, u = 4;
                  break e;
                }
                c = Ht, Ht = u, c !== null && (Ht === null ? Ht = c : Ht.push.apply(
                  Ht,
                  c
                ));
              }
              u = m;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          yl(e, 0), Un(e, t, 0, !0);
          break;
        }
        e: {
          switch (n = e, c = u, c) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Un(
                n,
                t,
                ta,
                !Nn
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = f0 + 300 - Kt(), 10 < u)) {
            if (Un(
              n,
              t,
              ta,
              !Nn
            ), sr(n, 0, !0) !== 0) break e;
            qa = t, n.timeoutHandle = C1(
              e3.bind(
                null,
                n,
                a,
                Ht,
                m0,
                Po,
                t,
                ta,
                bi,
                dl,
                Nn,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          e3(
            n,
            a,
            Ht,
            m0,
            Po,
            t,
            ta,
            bi,
            dl,
            Nn,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ga(e);
  }
  function e3(e, t, a, n, u, c, m, _, S, R, L, q, E, D) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, re = (c & 335544064) === c;
    if (q = null, (re || W & 8192 || (W & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: La
    }, Pt = null, X4(
      t,
      c,
      q
    ), re && (W = q, re = e.containerInfo, re = (re.nodeType === 9 ? re : re.ownerDocument).__reactViewTransition, re != null && (W.count++, W.waitingForViewTransition = !0, W = Bu.bind(W), re.finished.then(W, W))), W = (c & 62914560) === c ? f0 - Kt() : (c & 4194048) === c ? I4 - Kt() : 0, W = b8(
      q,
      W
    ), W !== null)) {
      qa = c, e.cancelPendingCommit = W(
        c3.bind(
          null,
          e,
          t,
          c,
          a,
          n,
          u,
          m,
          _,
          S,
          R,
          L,
          q,
          null,
          E,
          D
        )
      ), Un(e, c, m, !R);
      return;
    }
    c3(
      e,
      t,
      c,
      a,
      n,
      u,
      m,
      _,
      S,
      R,
      L,
      q
    );
  }
  function gh(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var n = 0; n < a.length; n++) {
          var u = a[n], c = u.getSnapshot;
          u = u.value;
          try {
            if (!$t(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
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
  function Un(e, t, a, n) {
    t = Zs(e, t), t &= ~s0, t &= ~bi, e.suspendedLanes |= t, e.pingedLanes &= ~t, n && (e.warmLanes |= t), n = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Jt(u), m = 1 << c;
      n[c] = -1, u &= ~m;
    }
    a !== 0 && Is(e, a, t);
  }
  function p0() {
    return (Re & 6) === 0 ? (Cu(0), !1) : !0;
  }
  function a1() {
    if (Se !== null) {
      if (De === 0)
        var e = Se.return;
      else
        e = Se, ln = ci = null, oo(e), nl = null, lu = 0, e = Se;
      for (; e !== null; )
        S4(e.alternate, e), e = e.return;
      Se = null;
    }
  }
  function yl(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Fh(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), qa = 0, a1(), Ye = e, Se = a = an(e.current, null), ze = t, De = 0, ea = null, Nn = !1, fl = Yl(e, t), Wo = !1, dl = ta = s0 = bi = Ln = tt = 0, Ht = bu = null, Po = !1, fn = Zs(e, t), Sr(), a;
  }
  function t3(e, t) {
    be = null, te.H = Zr, t === al || t === Nr ? (t = c2(), De = 3) : t === Ic ? (t = c2(), De = 4) : De = t === zo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ea = t, Se === null && (tt = 1, Jr(
      e,
      ya(t, e.current)
    ));
  }
  function a3() {
    var e = xt.current;
    return e === null ? !0 : (ze & 4194048) === ze ? Et === null : (ze & 62914560) === ze || (ze & 536870912) !== 0 ? e === Et : !1;
  }
  function n3() {
    var e = te.H;
    return te.H = Zr, e === null ? Zr : e;
  }
  function i3() {
    var e = te.A;
    return te.A = hh, e;
  }
  function g0() {
    tt = 4, Nn || (ze & 4194048) !== ze && xt.current !== null || (fl = !0), (Ln & 134217727) === 0 && (bi & 134217727) === 0 || Ye === null || Un(
      Ye,
      ze,
      ta,
      !1
    );
  }
  function n1(e, t, a) {
    var n = Re;
    Re |= 2;
    var u = n3(), c = i3();
    (Ye !== e || ze !== t) && (m0 = null, yl(e, t)), t = !1;
    var m = tt;
    e: do
      try {
        if (De !== 0 && Se !== null) {
          var _ = Se, S = ea;
          switch (De) {
            case 8:
              a1(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              xt.current === null && (t = !0);
              var R = De;
              if (De = 0, ea = null, vl(e, _, S, R), a && fl) {
                m = 0;
                break e;
              }
              break;
            default:
              R = De, De = 0, ea = null, vl(e, _, S, R);
          }
        }
        yh(), m = tt;
        break;
      } catch (L) {
        t3(e, L);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ln = ci = null, Re = n, te.H = u, te.A = c, Se === null && (Ye = null, ze = 0, Sr()), m;
  }
  function yh() {
    for (; Se !== null; ) l3(Se);
  }
  function vh(e, t) {
    var a = Re;
    Re |= 2;
    var n = n3(), u = i3();
    Ye !== e || ze !== t ? (m0 = null, d0 = Kt() + 500, yl(e, t)) : fl = Yl(
      e,
      t
    );
    e: do
      try {
        if (De !== 0 && Se !== null) {
          t = Se;
          var c = ea;
          t: switch (De) {
            case 1:
              De = 0, ea = null, vl(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (u2(c)) {
                De = 0, ea = null, u3(t);
                break;
              }
              t = function() {
                De !== 2 && De !== 9 || Ye !== e || (De = 7), Ga(e);
              }, c.then(t, t);
              break e;
            case 3:
              De = 7;
              break e;
            case 4:
              De = 5;
              break e;
            case 7:
              u2(c) ? (De = 0, ea = null, u3(t)) : (De = 0, ea = null, vl(e, t, c, 7));
              break;
            case 5:
              var m = null;
              switch (Se.tag) {
                case 26:
                  m = Se.memoizedState;
                case 5:
                case 27:
                  var _ = Se;
                  if (m ? $3(m) : _.stateNode.complete) {
                    De = 0, ea = null;
                    var S = _.sibling;
                    if (S !== null) Se = S;
                    else {
                      var R = _.return;
                      R !== null ? (Se = R, y0(R)) : Se = null;
                    }
                    break t;
                  }
              }
              De = 0, ea = null, vl(e, t, c, 5);
              break;
            case 6:
              De = 0, ea = null, vl(e, t, c, 6);
              break;
            case 8:
              a1(), tt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        _h();
        break;
      } catch (L) {
        t3(e, L);
      }
    while (!0);
    return ln = ci = null, te.H = n, te.A = u, Re = a, Se !== null ? 0 : (Ye = null, ze = 0, Sr(), tt);
  }
  function _h() {
    for (; Se !== null && !jm(); )
      l3(Se);
  }
  function l3(e) {
    var t = x4(e.alternate, e, fn);
    e.memoizedProps = e.pendingProps, t === null ? y0(e) : Se = t;
  }
  function u3(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = h4(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ze
        );
        break;
      case 11:
        t = h4(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ze
        );
        break;
      case 5:
        oo(t);
        var n = t;
        n === pt && (Ce ? (Br(n), n.tag === 5 && n.stateNode != null && (qe = n.stateNode)) : (Br(n), Ce = !0));
      default:
        S4(a, t), t = Se = Jf(t, fn), t = x4(a, t, fn);
    }
    e.memoizedProps = e.pendingProps, t === null ? y0(e) : Se = t;
  }
  function vl(e, t, a, n) {
    ln = ci = null, oo(t), nl = null, lu = 0;
    var u = t.return;
    try {
      if (uh(
        e,
        u,
        t,
        a,
        ze
      )) {
        tt = 1, Jr(
          e,
          ya(a, e.current)
        ), Se = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Se = u, c;
      tt = 1, Jr(
        e,
        ya(a, e.current)
      ), Se = null;
      return;
    }
    t.flags & 32768 ? (Ce || n === 1 ? e = !0 : fl || (ze & 536870912) !== 0 ? e = !1 : (Nn = e = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = xt.current, n !== null && n.tag === 13 && (n.flags |= 16384))), r3(t, e)) : y0(t);
  }
  function y0(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        r3(
          t,
          Nn
        );
        return;
      }
      e = t.return;
      var a = sh(
        t.alternate,
        t,
        fn
      );
      if (a !== null) {
        Se = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Se = t;
        return;
      }
      Se = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function r3(e, t) {
    do {
      var a = fh(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Se = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Se = e;
        return;
      }
      Se = e = a;
    } while (e !== null);
    tt = 6, Se = null;
  }
  function c3(e, t, a, n, u, c, m, _, S, R, L, q) {
    e.cancelPendingCommit = null;
    do
      v0();
    while (Ie !== 0);
    if ((Re & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ye && (Se = Ye = null, ze = 0), xi = t, Ma = e, qa = a, t1 = u, $4 = n, bh(
        e,
        t,
        a,
        m,
        _,
        S,
        q
      );
    }
  }
  function bh(e, t, a, n, u, c, m) {
    var _ = t.lanes | t.childLanes;
    if (e1 = _, _ |= Uc, Xm(
      e,
      a,
      _,
      n,
      u,
      c
    ), hl = null, (a & 335544064) === a ? (pl = Z6(e), n = 10262) : (pl = null, n = 10256), (t.subtreeFlags & n) !== 0 || (t.flags & n) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ah(ur, function() {
      return r1(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), n0 = !1, n = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || n) {
      n = te.T, te.T = null, u = me.p, me.p = 2, c = Re, Re |= 4;
      try {
        dh(e, t, a);
      } finally {
        Re = c, me.p = u, te.T = n;
      }
    }
    Ie = 1, n0 ? ml = Xh(
      m,
      e.containerInfo,
      pl,
      i1,
      l1,
      Ch,
      u1,
      r1,
      xh
    ) : (i1(), l1(), u1());
  }
  function xh(e) {
    if (Ie !== 0) {
      var t = Ma.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Ch() {
    Ie === 3 && (Ie = 0, q4(xi, Ma), Ie = 4);
  }
  function i1() {
    if (Ie === 1) {
      Ie = 0;
      var e = Ma, t = xi, a = qa, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = te.T, te.T = null;
        var u = me.p;
        me.p = 2;
        var c = Re;
        Re |= 4;
        try {
          yu = u0 = !1, Q4(t, e, a), a = _1;
          var m = Hf(e.containerInfo), _ = a.focusedElem, S = a.selectionRange;
          if (m !== _ && _ && _.ownerDocument && kf(
            _.ownerDocument.documentElement,
            _
          )) {
            if (S !== null && Mc(_)) {
              var R = S.start, L = S.end;
              if (L === void 0 && (L = R), "selectionStart" in _)
                _.selectionStart = R, _.selectionEnd = Math.min(
                  L,
                  _.value.length
                );
              else {
                var q = _.ownerDocument || document, E = q && q.defaultView || window;
                if (E.getSelection) {
                  var D = E.getSelection(), W = _.textContent.length, re = Math.min(S.start, W), xe = S.end === void 0 ? re : Math.min(S.end, W);
                  !D.extend && re > xe && (m = xe, xe = re, re = m);
                  var B = Uf(
                    _,
                    re
                  ), A = Uf(
                    _,
                    xe
                  );
                  if (B && A && (D.rangeCount !== 1 || D.anchorNode !== B.node || D.anchorOffset !== B.offset || D.focusNode !== A.node || D.focusOffset !== A.offset)) {
                    var M = q.createRange();
                    M.setStart(B.node, B.offset), D.removeAllRanges(), re > xe ? (D.addRange(M), D.extend(A.node, A.offset)) : (M.setEnd(A.node, A.offset), D.addRange(M));
                  }
                }
              }
            }
            for (q = [], D = _; D = D.parentNode; )
              D.nodeType === 1 && q.push({
                element: D,
                left: D.scrollLeft,
                top: D.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < q.length; _++) {
              var V = q[_];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          Al = !!v1, _1 = v1 = null;
        } finally {
          Re = c, me.p = u, te.T = n;
        }
      }
      e.current = t, Ie = 2;
    }
  }
  function l1() {
    if (Ie === 2) {
      Ie = 0;
      var e = Ma, t = xi, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = te.T, te.T = null;
        var n = me.p;
        me.p = 2;
        var u = Re;
        Re |= 4;
        try {
          j4(e, t.alternate, t);
        } finally {
          Re = u, me.p = n, te.T = a;
        }
      }
      Ie = 3;
    }
  }
  function u1() {
    if (Ie === 4 || Ie === 3) {
      Ie = 0;
      var e = ml;
      ml = null, Um();
      var t = Ma, a = xi, n = qa, u = $4, c = (n & 335544064) === n ? 10262 : 10256;
      if ((a.subtreeFlags & c) !== 0 || (a.flags & c) !== 0 ? Ie = 5 : (Ie = 0, xi = Ma = null, o3(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (jn = null), hc(n), a = a.stateNode, Zt && typeof Zt.onCommitFiberRoot == "function")
        try {
          Zt.onCommitFiberRoot(
            Fl,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        a = te.T, c = me.p, me.p = 2, te.T = null;
        try {
          for (var m = t.onRecoverableError, _ = 0; _ < u.length; _++) {
            var S = u[_];
            m(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          te.T = a, me.p = c;
        }
      }
      if (u = hl, m = pl, pl = null, u !== null && (hl = null, m === null && (m = []), e !== null))
        for (S = 0; S < u.length; S++)
          a = (0, u[S])(
            m
          ), a !== void 0 && e.finished.finally(a);
      (qa & 3) !== 0 && v0(), Ga(t), c = t.pendingLanes, (n & 261930) !== 0 && (c & 42) !== 0 ? t === h0 ? xu++ : (xu = 0, h0 = t) : (xu = 0, h0 = null), Cu(0);
    }
  }
  function o3(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, au(t)));
  }
  function v0() {
    return ml !== null && (ml.skipTransition(), ml = null), i1(), l1(), u1(), r1();
  }
  function r1() {
    if (Ie !== 5) return !1;
    var e = Ma, t = e1;
    e1 = 0;
    var a = hc(qa), n = te.T, u = me.p;
    try {
      me.p = 32 > a ? 32 : a, te.T = null, a = t1, t1 = null;
      var c = Ma, m = qa;
      if (Ie = 0, xi = Ma = null, qa = 0, (Re & 6) !== 0) throw Error(r(331));
      var _ = Re;
      if (Re |= 4, Z4(c.current), G4(
        c,
        c.current,
        m,
        a
      ), Re = _, Cu(0, !1), Zt && typeof Zt.onPostCommitFiberRoot == "function")
        try {
          Zt.onPostCommitFiberRoot(Fl, c);
        } catch {
        }
      return !0;
    } finally {
      me.p = u, te.T = n, o3(e, t);
    }
  }
  function s3(e, t, a) {
    t = ya(a, t), t = To(e.stateNode, t, 2), e = En(e, t, 2), e !== null && (Ql(e, 2), Ga(e));
  }
  function Ne(e, t, a) {
    if (e.tag === 3)
      s3(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          s3(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (jn === null || !jn.has(n))) {
            e = ya(a, e), a = u4(2), n = En(t, a, 2), n !== null && (r4(
              a,
              n,
              t,
              e
            ), Ql(n, 2), Ga(n));
            break;
          }
        }
        t = t.return;
      }
  }
  function c1(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new ph();
      var u = /* @__PURE__ */ new Set();
      n.set(t, u);
    } else
      u = n.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(t, u));
    u.has(a) || (Wo = !0, u.add(a), e = Sh.bind(null, e, t, a), t.then(e, e));
  }
  function Sh(e, t, a) {
    var n = e.pingCache;
    n !== null && n.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ye === e && (ze & a) === a && ((tt === 4 || tt === 3 && (ze & 62914560) === ze && 300 > Kt() - f0) && (Re & 2) === 0 ? yl(e, 0) : s0 |= a, dl === ze && (dl = 0)), Ga(e);
  }
  function f3(e, t) {
    t === 0 && (t = Js()), e = li(e, t), e !== null && (Ql(e, t), Ga(e));
  }
  function Th(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), f3(e, a);
  }
  function zh(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode, u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    n !== null && n.delete(t), f3(e, a);
  }
  function Ah(e, t) {
    return sc(e, t);
  }
  var _l = null, bl = null, o1 = !1, _0 = !1, s1 = !1, kn = 0;
  function Ga(e) {
    e !== bl && e.next === null && (bl === null ? _l = bl = e : bl = bl.next = e), _0 = !0, o1 || (o1 = !0, Eh());
  }
  function Cu(e, t) {
    if (!s1 && _0) {
      s1 = !0;
      do
        for (var a = !1, n = _l; n !== null; ) {
          if (e !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var m = n.suspendedLanes, _ = n.pingedLanes;
              c = (1 << 31 - Jt(42 | e) + 1) - 1, c &= u & ~(m & ~_), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, p3(n, c));
          } else
            c = ze, c = sr(
              n,
              n === Ye ? c : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (c & 3) === 0 || Yl(n, c) || (a = !0, p3(n, c));
          n = n.next;
        }
      while (a);
      s1 = !1;
    }
  }
  function wh() {
    d3();
  }
  function d3() {
    _0 = o1 = !1;
    var e = 0;
    kn !== 0 && Hh() && (e = kn);
    for (var t = Kt(), a = null, n = _l; n !== null; ) {
      var u = n.next, c = m3(n, t);
      c === 0 ? (n.next = null, a === null ? _l = u : a.next = u, u === null && (bl = a)) : (a = n, (e !== 0 || (c & 3) !== 0) && (_0 = !0)), n = u;
    }
    Ie !== 0 && Ie !== 5 || Cu(e), kn !== 0 && (kn = 0);
  }
  function m3(e, t) {
    for (var a = e.suspendedLanes, n = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var m = 31 - Jt(c), _ = 1 << m, S = u[m];
      S === -1 ? ((_ & a) === 0 || (_ & n) !== 0) && (u[m] = Gm(_, t)) : S <= t && (e.expiredLanes |= _), c &= ~_;
    }
    if (t = Ye, a = ze, a = sr(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n = e.callbackNode, a === 0 || e === t && (De === 2 || De === 9) || e.cancelPendingCommit !== null)
      return n !== null && n !== null && fc(n), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Yl(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (n !== null && fc(n), hc(a)) {
        case 2:
        case 8:
          a = Xs;
          break;
        case 32:
          a = ur;
          break;
        case 268435456:
          a = Ks;
          break;
        default:
          a = ur;
      }
      return n = h3.bind(null, e), a = sc(a, n), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return n !== null && n !== null && fc(n), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function h3(e, t) {
    if (Ie !== 0 && Ie !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (v0() && e.callbackNode !== a)
      return null;
    var n = ze;
    return n = sr(
      e,
      e === Ye ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n === 0 ? null : (P4(e, n, t), m3(e, Kt()), e.callbackNode != null && e.callbackNode === a ? h3.bind(null, e) : null);
  }
  function p3(e, t) {
    if (v0()) return null;
    P4(e, t, !0);
  }
  function Eh() {
    Yh(function() {
      (Re & 6) !== 0 ? sc(
        Gs,
        wh
      ) : d3();
    });
  }
  function f1() {
    if (kn === 0) {
      var e = fi;
      e === 0 && (e = rr, rr <<= 1, (rr & 261888) === 0 && (rr = 256)), kn = e;
    }
    return kn;
  }
  function g3(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : pr(e);
  }
  function Bh(e, t, a, n, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var c = g3(
        (u[Lt] || null).action
      ), m = n.submitter;
      m && (t = (t = m[Lt] || null) ? g3(t.formAction) : m.getAttribute("formAction"), t !== null && (c = t, m = null));
      var _ = new _r(
        "action",
        "action",
        null,
        n,
        u
      );
      e.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (kn !== 0) {
                  var S = new FormData(u, m);
                  _o(
                    a,
                    {
                      pending: !0,
                      data: S,
                      method: u.method,
                      action: c
                    },
                    null,
                    S
                  );
                }
              } else
                typeof c == "function" && (_.preventDefault(), S = new FormData(u, m), _o(
                  a,
                  {
                    pending: !0,
                    data: S,
                    method: u.method,
                    action: c
                  },
                  c,
                  S
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var d1 = 0; d1 < jc.length; d1++) {
    var m1 = jc[d1], Oh = m1.toLowerCase(), Rh = m1[0].toUpperCase() + m1.slice(1);
    Ea(
      Oh,
      "on" + Rh
    );
  }
  Ea(Qf, "onAnimationEnd"), Ea(Vf, "onAnimationIteration"), Ea(qf, "onAnimationStart"), Ea("dblclick", "onDoubleClick"), Ea("focusin", "onFocus"), Ea("focusout", "onBlur"), Ea(F6, "onTransitionRun"), Ea(Y6, "onTransitionStart"), Ea(Q6, "onTransitionCancel"), Ea(Gf, "onTransitionEnd"), Qi("onMouseEnter", ["mouseout", "mouseover"]), Qi("onMouseLeave", ["mouseout", "mouseover"]), Qi("onPointerEnter", ["pointerout", "pointerover"]), Qi("onPointerLeave", ["pointerout", "pointerover"]), ai(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ai(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ai("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ai(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ai(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ai(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Su = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Mh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Su)
  );
  function y3(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a], u = n.event;
      n = n.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var m = n.length - 1; 0 <= m; m--) {
            var _ = n[m], S = _.instance, R = _.currentTarget;
            if (_ = _.listener, S !== c && u.isPropagationStopped())
              break e;
            c = _, u.currentTarget = R;
            try {
              c(u);
            } catch (L) {
              Cr(L);
            }
            u.currentTarget = null, c = S;
          }
        else
          for (m = 0; m < n.length; m++) {
            if (_ = n[m], S = _.instance, R = _.currentTarget, _ = _.listener, S !== c && u.isPropagationStopped())
              break e;
            c = _, u.currentTarget = R;
            try {
              c(u);
            } catch (L) {
              Cr(L);
            }
            u.currentTarget = null, c = S;
          }
      }
    }
  }
  function Te(e, t) {
    var a = t[tf];
    a === void 0 && (a = t[tf] = /* @__PURE__ */ new Set());
    var n = e + "__bubble";
    a.has(n) || (v3(t, e, 2, !1), a.add(n));
  }
  function h1(e, t, a) {
    var n = 0;
    t && (n |= 4), v3(
      a,
      e,
      n,
      t
    );
  }
  var b0 = "_reactListening" + Math.random().toString(36).slice(2);
  function p1(e) {
    if (!e[b0]) {
      e[b0] = !0, lf.forEach(function(a) {
        a !== "selectionchange" && (Mh.has(a) || h1(a, !1, e), h1(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[b0] || (t[b0] = !0, h1("selectionchange", !1, t));
    }
  }
  function v3(e, t, a, n) {
    switch (rd(t)) {
      case 2:
        var u = T8;
        break;
      case 8:
        u = z8;
        break;
      default:
        u = L1;
    }
    a = u.bind(
      null,
      t,
      a,
      e
    ), u = void 0, !Cc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), n ? u !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, a, !0) : u !== void 0 ? e.addEventListener(t, a, {
      passive: u
    }) : e.addEventListener(t, a, !1);
  }
  function g1(e, t, a, n, u) {
    var c = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (; ; ) {
        if (n === null) return;
        var m = n.tag;
        if (m === 3 || m === 4) {
          var _ = n.stateNode.containerInfo;
          if (_ === u) break;
          if (m === 4)
            for (m = n.return; m !== null; ) {
              var S = m.tag;
              if ((S === 3 || S === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; _ !== null; ) {
            if (m = ti(_), m === null) return;
            if (S = m.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              n = c = m;
              continue e;
            }
            _ = _.parentNode;
          }
        }
        n = n.return;
      }
    vf(function() {
      var R = c, L = bc(a), q = [];
      e: {
        var E = Xf.get(e);
        if (E !== void 0) {
          var D = _r, W = e;
          switch (e) {
            case "keypress":
              if (yr(a) === 0) break e;
            case "keydown":
            case "keyup":
              D = g6;
              break;
            case "focusin":
              W = "focus", D = Ac;
              break;
            case "focusout":
              W = "blur", D = Ac;
              break;
            case "beforeblur":
            case "afterblur":
              D = Ac;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              D = xf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              D = i6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              D = x6;
              break;
            case Qf:
            case Vf:
            case qf:
              D = r6;
              break;
            case Gf:
              D = S6;
              break;
            case "scroll":
            case "scrollend":
              D = a6;
              break;
            case "wheel":
              D = z6;
              break;
            case "copy":
            case "cut":
            case "paste":
              D = o6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              D = Sf;
              break;
            case "submit":
              D = _6;
              break;
            case "toggle":
            case "beforetoggle":
              D = w6;
          }
          var re = (t & 4) !== 0, xe = !re && (e === "scroll" || e === "scrollend"), B = re ? E !== null ? E + "Capture" : null : E;
          re = [];
          for (var A = R, M; A !== null; ) {
            var V = A;
            if (M = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || M === null || B === null || (V = Gl(A, B), V != null && re.push(
              Tu(A, V, M)
            )), xe) break;
            A = A.return;
          }
          0 < re.length && (E = new D(
            E,
            W,
            null,
            a,
            L
          ), q.push({ event: E, listeners: re }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", E = e === "mouseout" || e === "pointerout", D && a !== _c && (W = a.relatedTarget || a.fromElement) && (ti(W) || W[Hi]))
            break e;
          (E || D) && (W = L.window === L ? L : (D = L.ownerDocument) ? D.defaultView || D.parentWindow : window, E ? (D = a.relatedTarget || a.toElement, E = R, D = D ? ti(D) : null, D !== null && (xe = f(D), re = D.tag, D !== xe || re !== 5 && re !== 27 && re !== 6) && (D = null)) : (E = null, D = R), E !== D && (re = xf, V = "onMouseLeave", B = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (re = Sf, V = "onPointerLeave", B = "onPointerEnter", A = "pointer"), xe = E == null ? W : ql(E), M = D == null ? W : ql(D), W = new re(
            V,
            A + "leave",
            E,
            a,
            L
          ), W.target = xe, W.relatedTarget = M, V = null, ti(L) === R && (re = new re(
            B,
            A + "enter",
            D,
            a,
            L
          ), re.target = M, re.relatedTarget = xe, V = re), xe = V, re = E && D ? Z(
            E,
            D,
            Dh
          ) : null, E !== null && _3(
            q,
            W,
            E,
            re,
            !1
          ), D !== null && xe !== null && _3(
            q,
            xe,
            D,
            re,
            !0
          )));
        }
        e: {
          if (E = R ? ql(R) : window, D = E.nodeName && E.nodeName.toLowerCase(), D === "select" || D === "input" && E.type === "file")
            var ne = Rf;
          else if (Bf(E))
            if (Mf)
              ne = U6;
            else {
              ne = L6;
              var Ae = N6;
            }
          else
            D = E.nodeName, !D || D.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? R && vc(R.elementType) && (ne = Rf) : ne = j6;
          if (ne && (ne = ne(e, R))) {
            Of(
              q,
              ne,
              a,
              L
            );
            break e;
          }
          Ae && Ae(e, E, R);
        }
        switch (Ae = R ? ql(R) : window, e) {
          case "focusin":
            (Bf(Ae) || Ae.contentEditable === "true") && (Zi = Ae, Dc = R, Pl = null);
            break;
          case "focusout":
            Pl = Dc = Zi = null;
            break;
          case "mousedown":
            Nc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Nc = !1, Ff(q, a, L);
            break;
          case "selectionchange":
            if (H6) break;
          case "keydown":
          case "keyup":
            Ff(q, a, L);
        }
        var ce;
        if (Ec)
          e: {
            switch (e) {
              case "compositionstart":
                var he = "onCompositionStart";
                break e;
              case "compositionend":
                he = "onCompositionEnd";
                break e;
              case "compositionupdate":
                he = "onCompositionUpdate";
                break e;
            }
            he = void 0;
          }
        else
          Ki ? wf(e, a) && (he = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (he = "onCompositionStart");
        he && (Tf && a.locale !== "ko" && (Ki || he !== "onCompositionStart" ? he === "onCompositionEnd" && Ki && (ce = _f()) : (_n = L, Sc = "value" in _n ? _n.value : _n.textContent, Ki = !0)), Ae = x0(R, he), 0 < Ae.length && (he = new Cf(
          he,
          e,
          null,
          a,
          L
        ), q.push({ event: he, listeners: Ae }), ce ? he.data = ce : (ce = Ef(a), ce !== null && (he.data = ce)))), (ce = B6 ? O6(e, a) : R6(e, a)) && (he = x0(R, "onBeforeInput"), 0 < he.length && (Ae = new Cf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          L
        ), q.push({
          event: Ae,
          listeners: he
        }), Ae.data = ce)), Bh(
          q,
          e,
          R,
          a,
          L
        );
      }
      y3(q, t);
    });
  }
  function Tu(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function x0(e, t) {
    for (var a = t + "Capture", n = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Gl(e, a), u != null && n.unshift(
        Tu(e, u, c)
      ), u = Gl(e, t), u != null && n.push(
        Tu(e, u, c)
      )), e.tag === 3) return n;
      e = e.return;
    }
    return [];
  }
  function Dh(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _3(e, t, a, n, u) {
    for (var c = t._reactName, m = []; a !== null && a !== n; ) {
      var _ = a, S = _.alternate, R = _.stateNode;
      if (_ = _.tag, S !== null && S === n) break;
      _ !== 5 && _ !== 26 && _ !== 27 || R === null || (S = R, u ? (R = Gl(a, c), R != null && m.unshift(
        Tu(a, R, S)
      )) : u || (R = Gl(a, c), R != null && m.push(
        Tu(a, R, S)
      ))), a = a.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Nh = /\r\n?/g, Lh = /\u0000|\uFFFD/g;
  function b3(e) {
    return (typeof e == "string" ? e : "" + e).replace(Nh, `
`).replace(Lh, "");
  }
  function x3(e, t) {
    return t = b3(t), b3(e) === t;
  }
  function Le(e, t, a, n, u, c) {
    switch (a) {
      case "children":
        if (typeof n == "string")
          t === "body" || t === "textarea" && n === "" || qi(e, n);
        else if (typeof n == "number" || typeof n == "bigint")
          t !== "body" && qi(e, "" + n);
        else return;
        break;
      case "className":
        hr(e, "class", n);
        break;
      case "tabIndex":
        hr(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        hr(e, a, n);
        break;
      case "style":
        gf(e, n, c);
        return;
      case "data":
        if (t !== "object") {
          hr(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = pr(n), e.setAttribute(a, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (a === "formAction" ? (t !== "input" && Le(e, t, "name", u.name, u, null), Le(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Le(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Le(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Le(e, t, "encType", u.encType, u, null), Le(e, t, "method", u.method, u, null), Le(e, t, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = pr(n), e.setAttribute(a, n);
        break;
      case "onClick":
        n != null && (e.onclick = La);
        return;
      case "onScroll":
        n != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        n != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (a = n.__html, a != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        a = pr(n), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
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
        n && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0 ? e.setAttribute(a, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? e.removeAttribute(a) : e.setAttribute(a, n);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), mr(e, "popover", n);
        break;
      case "xlinkActuate":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Wa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Wa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Wa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Wa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        mr(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = e6.get(a) || a, mr(e, a, n);
        else return;
    }
    Oe = !0;
  }
  function y1(e, t, a, n, u, c) {
    switch (a) {
      case "style":
        gf(e, n, c);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (a = n.__html, a != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof n == "string") qi(e, n);
        else if (typeof n == "number" || typeof n == "bigint")
          qi(e, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        n != null && Te("scrollend", e);
        return;
      case "onClick":
        n != null && (e.onclick = La);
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
        if (!uf.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), c = a.slice(2, u ? a.length - 7 : void 0), t = e[Lt] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof n == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(c, n, u);
              break e;
            }
            Oe = !0, a in e ? e[a] = n : n === !0 ? e.setAttribute(a, "") : mr(e, a, n);
          }
        return;
    }
    Oe = !0;
  }
  function Tt(e, t, a) {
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
        Te("error", e), Te("load", e);
        var n = !1, u = !1, c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var m = a[c];
            if (m != null)
              switch (c) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Le(e, t, c, m, a, null);
              }
          }
        u && Le(e, t, "srcSet", a.srcSet, a, null), n && Le(e, t, "src", a.src, a, null);
        return;
      case "input":
        Te("invalid", e);
        var _ = c = m = u = null, S = null, R = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var L = a[n];
            if (L != null)
              switch (n) {
                case "name":
                  u = L;
                  break;
                case "type":
                  m = L;
                  break;
                case "checked":
                  S = L;
                  break;
                case "defaultChecked":
                  R = L;
                  break;
                case "value":
                  c = L;
                  break;
                case "defaultValue":
                  _ = L;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (L != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Le(e, t, n, L, a, null);
              }
          }
        df(
          e,
          c,
          _,
          S,
          R,
          m,
          u,
          !1
        );
        return;
      case "select":
        Te("invalid", e), n = m = c = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (_ = a[u], _ != null))
            switch (u) {
              case "value":
                c = _;
                break;
              case "defaultValue":
                m = _;
                break;
              case "multiple":
                n = _;
              default:
                Le(e, t, u, _, a, null);
            }
        t = c, a = m, e.multiple = !!n, t != null ? Vi(e, !!n, t, !1) : a != null && Vi(e, !!n, a, !0);
        return;
      case "textarea":
        Te("invalid", e), c = u = n = null;
        for (m in a)
          if (a.hasOwnProperty(m) && (_ = a[m], _ != null))
            switch (m) {
              case "value":
                n = _;
                break;
              case "defaultValue":
                u = _;
                break;
              case "children":
                c = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(r(91));
                break;
              default:
                Le(e, t, m, _, a, null);
            }
        hf(e, n, u, c);
        return;
      case "option":
        for (S in a)
          if (a.hasOwnProperty(S) && (n = a[S], n != null))
            switch (S) {
              case "selected":
                e.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Le(e, t, S, n, a, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Su.length; n++)
          Te(Su[n], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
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
        for (R in a)
          if (a.hasOwnProperty(R) && (n = a[R], n != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Le(e, t, R, n, a, null);
            }
        return;
      default:
        if (vc(t)) {
          for (L in a)
            a.hasOwnProperty(L) && (n = a[L], n !== void 0 && y1(
              e,
              t,
              L,
              n,
              a,
              void 0
            ));
          return;
        }
    }
    for (_ in a)
      a.hasOwnProperty(_) && (n = a[_], n != null && Le(e, t, _, n, a, null));
  }
  var jh = {};
  function Uh(e, t, a, n) {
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
        var u = null, c = null, m = null, _ = null, S = null, R = null, L = null;
        for (D in a) {
          var q = a[D];
          if (a.hasOwnProperty(D) && q != null)
            switch (D) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = q;
              default:
                n.hasOwnProperty(D) || Le(e, t, D, null, n, q);
            }
        }
        for (var E in n) {
          var D = n[E];
          if (q = a[E], n.hasOwnProperty(E) && (D != null || q != null))
            switch (E) {
              case "type":
                D !== q && (Oe = !0), c = D;
                break;
              case "name":
                D !== q && (Oe = !0), u = D;
                break;
              case "checked":
                D !== q && (Oe = !0), R = D;
                break;
              case "defaultChecked":
                D !== q && (Oe = !0), L = D;
                break;
              case "value":
                D !== q && (Oe = !0), m = D;
                break;
              case "defaultValue":
                D !== q && (Oe = !0), _ = D;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(r(137, t));
                break;
              default:
                D !== q && Le(
                  e,
                  t,
                  E,
                  D,
                  n,
                  q
                );
            }
        }
        gc(
          e,
          m,
          _,
          S,
          R,
          L,
          c,
          u
        );
        return;
      case "select":
        D = m = _ = E = null;
        for (c in a)
          if (S = a[c], a.hasOwnProperty(c) && S != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                D = S;
              default:
                n.hasOwnProperty(c) || Le(
                  e,
                  t,
                  c,
                  null,
                  n,
                  S
                );
            }
        for (u in n)
          if (c = n[u], S = a[u], n.hasOwnProperty(u) && (c != null || S != null))
            switch (u) {
              case "value":
                c !== S && (Oe = !0), E = c;
                break;
              case "defaultValue":
                c !== S && (Oe = !0), _ = c;
                break;
              case "multiple":
                c !== S && (Oe = !0), m = c;
              default:
                c !== S && Le(
                  e,
                  t,
                  u,
                  c,
                  n,
                  S
                );
            }
        t = _, a = m, n = D, E != null ? Vi(e, !!a, E, !1) : !!n != !!a && (t != null ? Vi(e, !!a, t, !0) : Vi(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        D = E = null;
        for (_ in a)
          if (u = a[_], a.hasOwnProperty(_) && u != null && !n.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Le(e, t, _, null, n, u);
            }
        for (m in n)
          if (u = n[m], c = a[m], n.hasOwnProperty(m) && (u != null || c != null))
            switch (m) {
              case "value":
                u !== c && (Oe = !0), E = u;
                break;
              case "defaultValue":
                u !== c && (Oe = !0), D = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== c && Le(e, t, m, u, n, c);
            }
        mf(e, E, D);
        return;
      case "option":
        for (var W in a)
          if (E = a[W], a.hasOwnProperty(W) && E != null && !n.hasOwnProperty(W))
            switch (W) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Le(
                  e,
                  t,
                  W,
                  null,
                  n,
                  E
                );
            }
        for (S in n)
          if (E = n[S], D = a[S], n.hasOwnProperty(S) && E !== D && (E != null || D != null))
            switch (S) {
              case "selected":
                E !== D && (Oe = !0), e.selected = E && typeof E != "function" && typeof E != "symbol";
                break;
              default:
                Le(
                  e,
                  t,
                  S,
                  E,
                  n,
                  D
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
        for (var re in a)
          E = a[re], a.hasOwnProperty(re) && E != null && !n.hasOwnProperty(re) && Le(e, t, re, null, n, E);
        for (R in n)
          if (E = n[R], D = a[R], n.hasOwnProperty(R) && E !== D && (E != null || D != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(r(137, t));
                break;
              default:
                Le(
                  e,
                  t,
                  R,
                  E,
                  n,
                  D
                );
            }
        return;
      default:
        if (vc(t)) {
          for (var xe in a)
            E = a[xe], a.hasOwnProperty(xe) && E !== void 0 && !n.hasOwnProperty(xe) && y1(
              e,
              t,
              xe,
              void 0,
              n,
              E
            );
          for (L in n)
            E = n[L], D = a[L], !n.hasOwnProperty(L) || E === D || E === void 0 && D === void 0 || y1(
              e,
              t,
              L,
              E,
              n,
              D
            );
          return;
        }
    }
    for (var B in a)
      E = a[B], a.hasOwnProperty(B) && E != null && !n.hasOwnProperty(B) && Le(e, t, B, null, n, E);
    for (q in n)
      E = n[q], D = a[q], !n.hasOwnProperty(q) || E === D || E == null && D == null || Le(e, t, q, E, n, D);
  }
  function C3(e) {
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
  function kh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
        var u = a[n], c = u.transferSize, m = u.initiatorType, _ = u.duration;
        if (c && _ && C3(m)) {
          for (m = 0, _ = u.responseEnd, n += 1; n < a.length; n++) {
            var S = a[n], R = S.startTime;
            if (R > _) break;
            var L = S.transferSize, q = S.initiatorType;
            L && C3(q) && (S = S.responseEnd, m += L * (S < _ ? 1 : (_ - R) / (S - R)));
          }
          if (--n, t += 8 * (c + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var v1 = null, _1 = null;
  function zu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function S3(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function T3(e, t) {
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
  function z3(e, t, a, n) {
    return a = zu(
      a
    ).createElement(e), a[_t] = n, a[Lt] = t, Tt(a, e, t), ht(a), a;
  }
  function b1(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var x1 = null;
  function Hh() {
    var e = window.event;
    return e && e.type === "popstate" ? e === x1 ? !1 : (x1 = e, !0) : (x1 = null, !1);
  }
  var C1 = typeof setTimeout == "function" ? setTimeout : void 0, Fh = typeof clearTimeout == "function" ? clearTimeout : void 0, A3 = typeof Promise == "function" ? Promise : void 0, w3 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : C1, Yh = typeof queueMicrotask == "function" ? queueMicrotask : typeof A3 < "u" ? function(e) {
    return A3.resolve(null).then(e).catch(Qh);
  } : C1;
  function Qh(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Hn(e) {
    return e === "head";
  }
  function E3(e, t) {
    var a = t, n = 0;
    do {
      var u = a.nextSibling;
      if (e.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (n === 0) {
            e.removeChild(u), wl(t);
            return;
          }
          n--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          n++;
        else if (a === "html")
          O1(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, O1(a);
          for (var c = a.firstChild; c; ) {
            var m = c.nextSibling, _ = c.nodeName;
            c[Vl] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = m;
          }
        } else
          a === "body" && O1(e.ownerDocument.body);
      a = u;
    } while (a);
    wl(t);
  }
  function B3(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), n && n.nodeType === 8)
        if (a = n.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = n;
    } while (a);
  }
  function O3(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var n = 1;
      else
        for (var u = n = 0; u < t.length; u++) {
          var c = t[u];
          0 < c.width && 0 < c.height && n++;
        }
      n === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function R3(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Vh(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function S1(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Vh(t, a, e);
  }
  function qh(e) {
    return e.documentElement.clientHeight;
  }
  function Gh(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Xh(e, t, a, n, u, c, m, _, S) {
    var R = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var L = R.startViewTransition({
        update: function() {
          var E = R.defaultView, D = E.navigation && E.navigation.transition, W = R.fonts.status;
          n();
          var re = [];
          if (W === "loaded" && (qh(R), R.fonts.status === "loading" && re.push(R.fonts.ready)), W = re.length, e !== null)
            for (var xe = e.suspenseyImages, B = 0, A = 0; A < xe.length; A++) {
              var M = xe[A];
              if (!M.complete) {
                var V = M.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < E.innerHeight && V.left < E.innerWidth) {
                  if (B += W3(M), B > T0) {
                    re.length = W;
                    break;
                  }
                  M = new Promise(
                    Gh.bind(M)
                  ), re.push(M);
                }
              }
            }
          if (0 < re.length)
            return E = Promise.race([
              Promise.all(re),
              new Promise(function(ne) {
                return setTimeout(ne, 500);
              })
            ]).then(u, u), (D ? Promise.allSettled([D.finished, E]) : E).then(c, c);
          if (u(), D)
            return D.finished.then(
              c,
              c
            );
          c();
        },
        types: a
      });
      R.__reactViewTransition = L;
      var q = [];
      return L.ready.then(
        function() {
          for (var E = R.documentElement.getAnimations({
            subtree: !0
          }), D = 0; D < E.length; D++) {
            var W = E[D], re = W.effect, xe = re.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              q.push(W), W = re.getKeyframes();
              for (var B = xe = void 0, A = !0, M = 0; M < W.length; M++) {
                var V = W[M], ne = V.width;
                if (xe === void 0) xe = ne;
                else if (xe !== ne) {
                  A = !1;
                  break;
                }
                if (ne = V.height, B === void 0) B = ne;
                else if (B !== ne) {
                  A = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              A && xe !== void 0 && B !== void 0 && (re.setKeyframes(W), A = getComputedStyle(
                re.target,
                re.pseudoElement
              ), A.width !== xe || A.height !== B) && (A = W[0], A.width = xe, A.height = B, A = W[W.length - 1], A.width = xe, A.height = B, re.setKeyframes(W));
            }
          }
          m();
        },
        function(E) {
          R.__reactViewTransition === L && (R.__reactViewTransition = null);
          try {
            if (typeof E == "object" && E !== null)
              switch (E.name) {
                case "InvalidStateError":
                  (E.message === "View transition was skipped because document visibility state is hidden." || E.message === "Skipping view transition because document visibility state has become hidden." || E.message === "Skipping view transition because viewport size changed." || E.message === "Transition was aborted because of invalid state") && (E = null);
              }
            E !== null && S(E);
          } finally {
            n(), u(), m();
          }
        }
      ), L.finished.finally(function() {
        for (var E = 0; E < q.length; E++)
          q[E].cancel();
        R.__reactViewTransition === L && (R.__reactViewTransition = null), _();
      }), L;
    } catch {
      return n(), u(), m(), null;
    }
  }
  function Ci(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ci.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : U({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ci.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), n = [], u = 0; u < a.length; u++) {
      var c = a[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && n.push(a[u]);
    }
    return n;
  }, Ci.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function M3(e) {
    return {
      name: e,
      group: new Ci("group", e),
      imagePair: new Ci("image-pair", e),
      old: new Ci("old", e),
      new: new Ci("new", e)
    };
  }
  function na(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  na.prototype.addEventListener = function(e, t, a) {
    var n = null, u = null;
    if (!(a != null && typeof a != "boolean" && (n = a.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (N3(c, e, t, a) === -1) {
        var m = this, _ = t;
        a != null && typeof a != "boolean" && a.once === !0 && (_ = function(S) {
          m.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, S) : t.handleEvent(S);
        }), n !== null && (u = m.removeEventListener.bind(
          m,
          e,
          t,
          a
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = xl(a), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: _,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          Kh,
          e,
          _,
          n
        );
      }
      this._eventListeners = c;
    }
  };
  function Kh(e, t, a, n) {
    return w(e).addEventListener(
      t,
      a,
      n
    ), !1;
  }
  na.prototype.removeEventListener = function(e, t, a) {
    var n = this._eventListeners;
    if (n !== null && (t = N3(
      n,
      e,
      t,
      a
    ), t !== -1)) {
      var u = n[t];
      a = u.attachedListener;
      var c = u.cleanup;
      u = xl(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Zh,
        e,
        a,
        u
      ), n.splice(t, 1), c !== null && c();
    }
  };
  function Zh(e, t, a, n) {
    return w(e).removeEventListener(
      t,
      a,
      n
    ), !1;
  }
  function xl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function D3(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function N3(e, t, a, n) {
    if (e.length === 0) return -1;
    n = D3(n);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === t && c.listener === a && D3(c.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  na.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = w(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var n = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var u = 0; u < a.length; u++) {
          var c = a[u];
          n.addEventListener(
            c.type,
            c.attachedListener,
            xl(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(n), e = n.dispatchEvent(e), a)
        for (u = 0; u < a.length; u++)
          c = a[u], n.removeEventListener(
            c.type,
            c.attachedListener,
            xl(c.optionsOrUseCapture)
          );
      return t.removeChild(n), e;
    }
    return t.dispatchEvent(e);
  }, na.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      L3,
      e,
      void 0,
      void 0
    );
  };
  function L3(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), u8(e, t));
  }
  na.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      T1,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !L3(t[a], e); a--) ;
  };
  function T1(e, t) {
    return t.push(e), !1;
  }
  na.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = zu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      Jh,
      e,
      void 0,
      void 0
    ));
  };
  function Jh(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  na.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      Ih,
      e,
      void 0,
      void 0
    );
  };
  function Ih(e, t) {
    return e.tag === 6 || (e = w(e), t.observe(e)), !1;
  }
  na.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        $h,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Da.length; a++) {
        var n = Da[a];
        n.fragmentInstance === this && n.observer === e ? e.unobserve(n.instance) : Da[t++] = n;
      }
      Da.length = t;
    }
  };
  function $h(e, t) {
    return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
  }
  var Da = [], z1 = !1;
  function Wh(e, t, a) {
    Da.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), z1 || (z1 = !0, r8(function() {
      z1 = !1;
      var n = Da;
      Da = [];
      for (var u = 0; u < n.length; u++) {
        var c = n[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  na.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      Ph,
      e,
      void 0,
      void 0
    ), e;
  };
  function Ph(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = w(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  na.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : w(t).getRootNode(e);
  }, na.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    v(
      this._fragmentFiber.child,
      !1,
      T1,
      a,
      void 0,
      void 0
    );
    var n = w(t);
    if (a.length === 0) {
      if (a = n, T(this._fragmentFiber)) {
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
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var u = n = a.compareDocumentPosition(e);
      return a === e ? u = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = O(t)[1], a === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = w(a).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = w(a[0]), u = w(a[a.length - 1]);
    var c = T(this._fragmentFiber) ? t.parentElement : n;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), _ = u.compareDocumentPosition(e), S = m & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = n && c && m & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, t = n && t === e || c && u === e || S || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || e8(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function e8(e, t, a, n, u) {
    var c = ti(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              a = !0;
              break e;
            }
            c = c.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      e: {
        for (c = t, t = b(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === a) && (t = Z(
      a,
      c,
      H
    ), t === null ? t = !1 : (v(
      t,
      !0,
      Y,
      c,
      a
    ), c = k, k = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === n) && (t = Z(
      n,
      c,
      H
    ), t === null ? t = !1 : (v(
      t,
      !0,
      Q,
      c,
      n
    ), c = k, j = k = null, t = c !== null)), t) : !1;
  }
  function j3(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  na.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      T1,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var n = O(
        this._fragmentFiber
      );
      if (n = a ? n[1] || n[0] || b(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        e = w(n), j3(e, a);
        return;
      }
      if (n = w(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          a = "host" in n ? n.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        n.scrollIntoView(e);
      }
    }
    for (n = a ? t.length - 1 : 0; n !== (a ? -1 : t.length); ) {
      var u = t[n];
      u.tag === 6 ? (u = w(u), j3(u, a)) : w(u).scrollIntoView(e), n += a ? -1 : 1;
    }
  };
  function t8(e, t) {
    return e = w(e), U3(e, t), !1;
  }
  function U3(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function k3(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        e.addEventListener(
          u.type,
          u.attachedListener,
          xl(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      for (var m = 0, _ = 0; _ < Da.length; _++) {
        var S = Da[_];
        (S.fragmentInstance !== t || S.observer !== c || S.instance !== e) && (Da[m++] = S);
      }
      Da.length = m, c.observe(e);
    }), U3(e, t));
  }
  function a8(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          xl(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      typeof c.rootMargin == "string" ? Wh(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function A1(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          A1(a), dr(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function n8(e, t, a, n) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (n) {
        if (!e[Vl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = Ca(e.nextSibling), e === null) break;
    }
    return null;
  }
  function i8(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Ca(e.nextSibling), e === null)) return null;
    return e;
  }
  function H3(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ca(e.nextSibling), e === null)) return null;
    return e;
  }
  function w1(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function E1(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function l8(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var n = function() {
        t(), a.removeEventListener("DOMContentLoaded", n);
      };
      a.addEventListener("DOMContentLoaded", n), e._reactRetry = n;
    }
  }
  function Ca(e) {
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
  var B1 = null;
  function F3(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return Ca(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Y3(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function u8(e, t) {
    function a() {
      n = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var n = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return n;
  }
  function r8(e) {
    w3(function() {
      w3(function(t) {
        return e(t);
      });
    });
  }
  function Q3(e, t, a) {
    switch (t = zu(a), e) {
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
  function V3(e, t, a) {
    for (var n in a) {
      var u = a[n];
      a.hasOwnProperty(n) && u != null && Le(e, t, n, null, jh, u);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === La && (e.onclick = null), dr(e);
  }
  function O1(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    dr(e);
  }
  var Sa = /* @__PURE__ */ new Map(), q3 = /* @__PURE__ */ new Set();
  function Au(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var dn = me.d;
  me.d = {
    f: c8,
    r: o8,
    D: s8,
    C: f8,
    L: d8,
    m: m8,
    X: p8,
    S: h8,
    M: g8
  };
  function c8() {
    var e = dn.f(), t = p0();
    return e || t;
  }
  function o8(e) {
    var t = Fi(e);
    t !== null && t.tag === 5 && t.type === "form" ? X2(t) : dn.r(e);
  }
  var Cl = typeof document > "u" ? null : document;
  function G3(e, t, a) {
    var n = Cl;
    if (n && typeof t == "string" && t) {
      var u = pa(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), q3.has(u) || (q3.add(u), e = { rel: e, crossOrigin: a, href: t }, n.querySelector(u) === null && (t = n.createElement("link"), Tt(t, "link", e), ht(t), n.head.appendChild(t)));
    }
  }
  function s8(e) {
    dn.D(e), G3("dns-prefetch", e, null);
  }
  function f8(e, t) {
    dn.C(e, t), G3("preconnect", e, t);
  }
  function d8(e, t, a) {
    dn.L(e, t, a);
    var n = Cl;
    if (n && e && t) {
      var u = 'link[rel="preload"][as="' + pa(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + pa(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + pa(
        a.imageSizes
      ) + '"]')) : u += '[href="' + pa(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Sl(e);
          break;
        case "script":
          c = Tl(e);
      }
      if (!(Sa.has(c) || (e = U(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), Sa.set(c, e), n.querySelector(u) !== null || t === "style" && n.querySelector(wu(c)) || t === "script" && n.querySelector(Eu(c))))) {
        var m = n.createElement("link");
        Tt(m, "link", e), t === "style" && (m[fr] = !0, m.onload = m.onerror = function() {
          nf(m);
        }), ht(m), n.head.appendChild(m);
      }
    }
  }
  function m8(e, t) {
    dn.m(e, t);
    var a = Cl;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + pa(n) + '"][href="' + pa(e) + '"]', c = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Tl(e);
      }
      if (!Sa.has(c) && (e = U({ rel: "modulepreload", href: e }, t), Sa.set(c, e), a.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Eu(c)))
              return;
        }
        n = a.createElement("link"), Tt(n, "link", e), ht(n), a.head.appendChild(n);
      }
    }
  }
  function h8(e, t, a) {
    dn.S(e, t, a);
    var n = Cl;
    if (n && e) {
      var u = Yi(n).hoistableStyles, c = Sl(e);
      t = t || "default";
      var m = u.get(c);
      if (!m) {
        var _ = { loading: 0, preload: null };
        if (m = n.querySelector(
          wu(c)
        ))
          _.loading = 5;
        else {
          e = U(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = Sa.get(c)) && R1(e, a);
          var S = m = n.createElement("link");
          ht(S), Tt(S, "link", e), S._p = new Promise(function(R, L) {
            S.onload = R, S.onerror = L;
          }), S.addEventListener("load", function() {
            _.loading |= 1;
          }), S.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, C0(m, t, n);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: _
        }, u.set(c, m);
      }
    }
  }
  function p8(e, t) {
    dn.X(e, t);
    var a = Cl;
    if (a && e) {
      var n = Yi(a).hoistableScripts, u = Tl(e), c = n.get(u);
      c || (c = a.querySelector(Eu(u)), c || (e = U({ src: e, async: !0 }, t), (t = Sa.get(u)) && M1(e, t), c = a.createElement("script"), ht(c), Tt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(u, c));
    }
  }
  function g8(e, t) {
    dn.M(e, t);
    var a = Cl;
    if (a && e) {
      var n = Yi(a).hoistableScripts, u = Tl(e), c = n.get(u);
      c || (c = a.querySelector(Eu(u)), c || (e = U({ src: e, async: !0, type: "module" }, t), (t = Sa.get(u)) && M1(e, t), c = a.createElement("script"), ht(c), Tt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(u, c));
    }
  }
  function X3(e, t, a, n) {
    var u = (u = Na.current) ? Au(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Sl(a.href), t = Yi(
          u
        ).hoistableStyles, n = t.get(a), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Sl(a.href);
          var c = Yi(
            u
          ).hoistableStyles, m = c.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, m), (c = u.querySelector(
            wu(e)
          )) ? c._p || (m.instance = c, m.state.loading = 5) : (c = Sa.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Sa.set(e, c)), y8(
            u,
            e,
            c,
            m.state
          ))), t && n === null)
            throw Error(r(528, ""));
          return m;
        }
        if (t && n !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Tl(a), t = Yi(
          u
        ).hoistableScripts, n = t.get(a), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function Sl(e) {
    return 'href="' + pa(e) + '"';
  }
  function wu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function K3(e) {
    return U({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function y8(e, t, a, n) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[fr] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[fr] = !0, t.onload = t.onerror = nf.bind(null, t), Tt(t, "link", a), ht(t), e.head.appendChild(t);
    n.preload = t, t.addEventListener("load", function() {
      return n.loading |= 1;
    }), t.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function Tl(e) {
    return '[src="' + pa(e) + '"]';
  }
  function Eu(e) {
    return "script[async]" + e;
  }
  function Z3(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var n = e.querySelector(
            'style[data-href~="' + pa(a.href) + '"]'
          );
          if (n)
            return t.instance = n, ht(n), n;
          var u = U({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return n = (e.ownerDocument || e).createElement(
            "style"
          ), ht(n), Tt(n, "style", u), C0(n, a.precedence, e), t.instance = n;
        case "stylesheet":
          u = Sl(a.href);
          var c = e.querySelector(
            wu(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, ht(c), c;
          n = K3(a), (u = Sa.get(u)) && R1(n, u), c = (e.ownerDocument || e).createElement("link"), ht(c);
          var m = c;
          return m._p = new Promise(function(_, S) {
            m.onload = _, m.onerror = S;
          }), Tt(c, "link", n), t.state.loading |= 4, C0(c, a.precedence, e), t.instance = c;
        case "script":
          return c = Tl(a.src), (u = e.querySelector(
            Eu(c)
          )) ? (t.instance = u, ht(u), u) : (n = a, (u = Sa.get(c)) && (n = U({}, a), M1(n, u)), e = e.ownerDocument || e, u = e.createElement("script"), ht(u), Tt(u, "link", n), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance, t.state.loading |= 4, C0(n, a.precedence, e));
    return t.instance;
  }
  function C0(e, t, a) {
    for (var n = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = n.length ? n[n.length - 1] : null, c = u, m = 0; m < n.length; m++) {
      var _ = n[m];
      if (_.dataset.precedence === t) c = _;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function R1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function M1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var S0 = null;
  function J3(e, t, a) {
    if (S0 === null) {
      var n = /* @__PURE__ */ new Map(), u = S0 = /* @__PURE__ */ new Map();
      u.set(a, n);
    } else
      u = S0, n = u.get(a), n || (n = /* @__PURE__ */ new Map(), u.set(a, n));
    if (n.has(e)) return n;
    for (n.set(e, null), a = a.getElementsByTagName(e), u = 0; u < a.length; u++) {
      var c = a[u];
      if (!(c[Vl] || c[_t] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(t) || "";
        m = e + m;
        var _ = n.get(m);
        _ ? _.push(c) : n.set(m, [c]);
      }
    }
    return n;
  }
  function D1(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function v8(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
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
  function I3(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function $3(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function W3(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function P3(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += W3(t), e.suspenseyImages.push(t)), e = x8.bind(e), t.decode().then(e, e));
  }
  function _8(e, t, a, n) {
    if (a.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = Sl(n.href), c = t.querySelector(
          wu(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Bu.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, ht(c);
          return;
        }
        c = t.ownerDocument || t, n = K3(n), (u = Sa.get(u)) && R1(n, u), c = c.createElement("link"), ht(c);
        var m = c;
        m._p = new Promise(function(_, S) {
          m.onload = _, m.onerror = S;
        }), Tt(c, "link", n), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Bu.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var T0 = 0;
  function b8(e, t) {
    return e.stylesheets && e.count === 0 && A0(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var n = setTimeout(function() {
        if (e.stylesheets && A0(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && T0 === 0 && (T0 = 62500 * kh());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && A0(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > T0 ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(n), clearTimeout(u);
      };
    } : null;
  }
  function ed(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) A0(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Bu() {
    this.count--, ed(this);
  }
  function x8() {
    this.imgCount--, ed(this);
  }
  var z0 = null;
  function A0(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, z0 = /* @__PURE__ */ new Map(), t.forEach(C8, e), z0 = null, Bu.call(e));
  }
  function C8(e, t) {
    if (!(t.state.loading & 4)) {
      var a = z0.get(e);
      if (a) var n = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), z0.set(e, a);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var m = u[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (a.set(m.dataset.precedence, m), n = m);
        }
        n && a.set(null, n);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), c = a.get(m) || n, c === n && a.set(null, u), a.set(m, u), this.count++, n = Bu.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var zl = {
    $$typeof: ge,
    Provider: null,
    Consumer: null,
    _currentValue: da,
    _currentValue2: da,
    _threadCount: 0
  };
  function S8(e, t, a, n, u, c, m, _, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = dc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = dc(0), this.hiddenUpdates = dc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function td(e, t, a, n, u, c, m, _, S, R, L, q) {
    return e = new S8(
      e,
      t,
      a,
      m,
      S,
      R,
      L,
      q,
      _
    ), t = 1, c === !0 && (t |= 24), c = jt(3, null, null, t), e.current = c, c.stateNode = e, t = Kc(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: n,
      isDehydrated: a,
      cache: t
    }, $c(c), e;
  }
  function ad(e) {
    return e ? (e = $i, e) : $i;
  }
  function nd(e, t, a, n, u, c) {
    u = ad(u), n.context === null ? n.context = u : n.pendingContext = u, n = wn(t), n.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (n.callback = c), a = En(e, n, t), a !== null && (Ft(a, e, t), uu(a, e, t));
  }
  function id(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function N1(e, t) {
    id(e, t), (e = e.alternate) && id(e, t);
  }
  function ld(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = li(e, 67108864);
      t !== null && Ft(t, e, 67108864), N1(e, 67108864);
    }
  }
  function ud(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = aa();
      t = mc(t);
      var a = li(e, t);
      a !== null && Ft(a, e, t), N1(e, t);
    }
  }
  var Al = !0;
  function T8(e, t, a, n) {
    var u = te.T;
    te.T = null;
    var c = me.p;
    try {
      me.p = 2, L1(e, t, a, n);
    } finally {
      me.p = c, te.T = u;
    }
  }
  function z8(e, t, a, n) {
    var u = te.T;
    te.T = null;
    var c = me.p;
    try {
      me.p = 8, L1(e, t, a, n);
    } finally {
      me.p = c, te.T = u;
    }
  }
  function L1(e, t, a, n) {
    if (Al) {
      var u = j1(n);
      if (u === null)
        g1(
          e,
          t,
          n,
          w0,
          a
        ), cd(e, n);
      else if (w8(
        u,
        e,
        t,
        a,
        n
      ))
        n.stopPropagation();
      else if (cd(e, n), t & 4 && -1 < A8.indexOf(e)) {
        for (; u !== null; ) {
          var c = Fi(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var m = ei(c.pendingLanes);
                  if (m !== 0) {
                    var _ = c;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; m; ) {
                      var S = 1 << 31 - Jt(m);
                      _.entanglements[1] |= S, m &= ~S;
                    }
                    Ga(c), (Re & 6) === 0 && (d0 = Kt() + 500, Cu(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = li(c, 2), _ !== null && Ft(_, c, 2), p0(), N1(c, 2);
            }
          if (c = j1(n), c === null && g1(
            e,
            t,
            n,
            w0,
            a
          ), c === u) break;
          u = c;
        }
        u !== null && n.stopPropagation();
      } else
        g1(
          e,
          t,
          n,
          null,
          a
        );
    }
  }
  function j1(e) {
    return e = bc(e), U1(e);
  }
  var w0 = null;
  function U1(e) {
    if (w0 = null, e = ti(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return w0 = e, null;
  }
  function rd(e) {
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
        switch (km()) {
          case Gs:
            return 2;
          case Xs:
            return 8;
          case ur:
          case Hm:
            return 32;
          case Ks:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var k1 = !1, Fn = null, Yn = null, Qn = null, Ou = /* @__PURE__ */ new Map(), Ru = /* @__PURE__ */ new Map(), Vn = [], A8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function cd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fn = null;
        break;
      case "dragenter":
      case "dragleave":
        Yn = null;
        break;
      case "mouseover":
      case "mouseout":
        Qn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ou.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ru.delete(t.pointerId);
    }
  }
  function Mu(e, t, a, n, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: n,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Fi(t), t !== null && ld(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function w8(e, t, a, n, u) {
    switch (t) {
      case "focusin":
        return Fn = Mu(
          Fn,
          e,
          t,
          a,
          n,
          u
        ), !0;
      case "dragenter":
        return Yn = Mu(
          Yn,
          e,
          t,
          a,
          n,
          u
        ), !0;
      case "mouseover":
        return Qn = Mu(
          Qn,
          e,
          t,
          a,
          n,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Ou.set(
          c,
          Mu(
            Ou.get(c) || null,
            e,
            t,
            a,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Ru.set(
          c,
          Mu(
            Ru.get(c) || null,
            e,
            t,
            a,
            n,
            u
          )
        ), !0;
    }
    return !1;
  }
  function od(e) {
    var t = ti(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, ef(e.priority, function() {
              ud(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(a), t !== null) {
            e.blockedOn = t, ef(e.priority, function() {
              ud(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function E0(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = j1(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(
          a.type,
          a
        );
        _c = n, a.target.dispatchEvent(n), _c = null;
      } else
        return t = Fi(a), t !== null && ld(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function sd(e, t, a) {
    E0(e) && a.delete(t);
  }
  function E8() {
    k1 = !1, Fn !== null && E0(Fn) && (Fn = null), Yn !== null && E0(Yn) && (Yn = null), Qn !== null && E0(Qn) && (Qn = null), Ou.forEach(sd), Ru.forEach(sd);
  }
  function B0(e, t) {
    e.blockedOn === t && (e.blockedOn = null, k1 || (k1 = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      E8
    )));
  }
  var O0 = null;
  function fd(e) {
    O0 !== e && (O0 = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        O0 === e && (O0 = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], n = e[t + 1], u = e[t + 2];
          if (typeof n != "function") {
            if (U1(n || a) === null)
              continue;
            break;
          }
          var c = Fi(a);
          c !== null && (e.splice(t, 3), t -= 3, _o(
            c,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: n
            },
            n,
            u
          ));
        }
      }
    ));
  }
  function wl(e) {
    function t(S) {
      return B0(S, e);
    }
    Fn !== null && B0(Fn, e), Yn !== null && B0(Yn, e), Qn !== null && B0(Qn, e), Ou.forEach(t), Ru.forEach(t);
    for (var a = 0; a < Vn.length; a++) {
      var n = Vn[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Vn.length && (a = Vn[0], a.blockedOn === null); )
      od(a), a.blockedOn === null && Vn.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (n = 0; n < a.length; n += 3) {
        var u = a[n], c = a[n + 1], m = u[Lt] || null;
        if (typeof c == "function")
          m || fd(a);
        else if (m) {
          var _ = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, m = c[Lt] || null)
              _ = m.formAction;
            else if (U1(u) !== null) continue;
          } else _ = m.action;
          typeof _ == "function" ? a[n + 1] = _ : (a.splice(n, 3), n -= 3), fd(a);
        }
      }
  }
  function dd() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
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
      u !== null && (u(), u = null), n || setTimeout(a, 20);
    }
    function a() {
      if (!n && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        n = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function H1(e) {
    this._internalRoot = e;
  }
  R0.prototype.render = H1.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, n = aa();
    nd(a, n, e, t, null, null);
  }, R0.prototype.unmount = H1.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      nd(e.current, 2, null, e, null, null), p0(), t[Hi] = null;
    }
  };
  function R0(e) {
    this._internalRoot = e;
  }
  R0.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ps();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Vn.length && t !== 0 && t < Vn[a].priority; a++) ;
      Vn.splice(a, 0, e), a === 0 && od(e);
    }
  };
  var md = i.version;
  if (md !== "19.3.1")
    throw Error(
      r(
        527,
        md,
        "19.3.1"
      )
    );
  me.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? p(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var B8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: te,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var M0 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!M0.isDisabled && M0.supportsFiber)
      try {
        Fl = M0.inject(
          B8
        ), Zt = M0;
      } catch {
      }
  }
  return Du.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var a = !1, n = "", u = a4, c = n4, m = i4;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = td(
      e,
      1,
      !1,
      null,
      null,
      a,
      n,
      null,
      u,
      c,
      m,
      dd
    ), e[Hi] = t.current, p1(e), new H1(t);
  }, Du.hydrateRoot = function(e, t, a) {
    if (!o(e)) throw Error(r(299));
    var n = !1, u = "", c = a4, m = n4, _ = i4, S = null;
    return a != null && (a.unstable_strictMode === !0 && (n = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (m = a.onCaughtError), a.onRecoverableError !== void 0 && (_ = a.onRecoverableError), a.formState !== void 0 && (S = a.formState)), t = td(
      e,
      1,
      !0,
      t,
      a ?? null,
      n,
      u,
      S,
      c,
      m,
      _,
      dd
    ), t.context = ad(null), a = t.current, n = aa(), n = mc(n), u = wn(n), u.callback = null, En(a, u, n), a = n, t.current.lanes = a, Ql(t, a), Ga(t), e[Hi] = t.current, p1(e), new R0(t);
  }, Du.version = "19.3.1", Du;
}
var xd;
function H8() {
  if (xd) return Y1.exports;
  xd = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Y1.exports = k8(), Y1.exports;
}
var F8 = H8(), G1 = { exports: {} }, Nu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cd;
function Y8() {
  if (Cd) return Nu;
  Cd = 1;
  var s = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function l(r, o, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), o.key !== void 0 && (d = "" + o.key), "key" in o) {
      f = {};
      for (var h in o)
        h !== "key" && (f[h] = o[h]);
    } else f = o;
    return o = f.ref, {
      $$typeof: s,
      type: r,
      key: d,
      ref: o !== void 0 ? o : null,
      props: f
    };
  }
  return Nu.Fragment = i, Nu.jsx = l, Nu.jsxs = l, Nu;
}
var Sd;
function Q8() {
  return Sd || (Sd = 1, G1.exports = Y8()), G1.exports;
}
var C = Q8();
function mn(s) {
  if (s === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return s;
}
function c5(s, i) {
  s.prototype = Object.create(i.prototype), s.prototype.constructor = s, s.__proto__ = i;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var oa = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ku = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Ts, wt, Ze, Aa = 1e8, ke = 1 / Aa, rs = Math.PI * 2, V8 = rs / 4, q8 = 0, o5 = Math.sqrt, G8 = Math.cos, X8 = Math.sin, vt = function(i) {
  return typeof i == "string";
}, at = function(i) {
  return typeof i == "function";
}, pn = function(i) {
  return typeof i == "number";
}, zs = function(i) {
  return typeof i > "u";
}, Ja = function(i) {
  return typeof i == "object";
}, Qt = function(i) {
  return i !== !1;
}, As = function() {
  return typeof window < "u";
}, D0 = function(i) {
  return at(i) || vt(i);
}, s5 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ot = Array.isArray, K8 = /random\([^)]+\)/g, Z8 = /,\s*/g, Td = /(?:-?\.?\d|\.)+/gi, f5 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, Ol = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, X1 = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, d5 = /[+-]=-?[.\d]+/, J8 = /[^,'"\[\]\s]+/gi, I8 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, We, Xa, cs, ws, sa = {}, V0 = {}, m5, h5 = function(i) {
  return (V0 = Ll(i, sa)) && Xt;
}, Es = function(i, l) {
  return console.warn("Invalid property", i, "set to", l, "Missing plugin? gsap.registerPlugin()");
}, Zu = function(i, l) {
  return !l && console.warn(i);
}, p5 = function(i, l) {
  return i && (sa[i] = l) && V0 && (V0[i] = l) || sa;
}, Ju = function() {
  return 0;
}, $8 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, H0 = {
  suppressEvents: !0,
  kill: !1
}, W8 = {
  suppressEvents: !0
}, Bs = {}, Zn = [], os = {}, g5, la = {}, K1 = {}, zd = 30, F0 = [], Os = "", Rs = function(i) {
  var l = i[0], r, o;
  if (Ja(l) || at(l) || (i = [i]), !(r = (l._gsap || {}).harness)) {
    for (o = F0.length; o-- && !F0[o].targetTest(l); )
      ;
    r = F0[o];
  }
  for (o = i.length; o--; )
    i[o] && (i[o]._gsap || (i[o]._gsap = new k5(i[o], r))) || i.splice(o, 1);
  return i;
}, Bi = function(i) {
  return i._gsap || Rs(wa(i))[0]._gsap;
}, y5 = function(i, l, r) {
  return (r = i[l]) && at(r) ? i[l]() : zs(r) && i.getAttribute && i.getAttribute(l) || r;
}, Vt = function(i, l) {
  return (i = i.split(",")).forEach(l) || i;
}, lt = function(i) {
  return Math.round(i * 1e5) / 1e5 || 0;
}, $e = function(i) {
  return Math.round(i * 1e7) / 1e7 || 0;
}, Ml = function(i, l) {
  var r = l.charAt(0), o = parseFloat(l.substr(2));
  return i = parseFloat(i), r === "+" ? i + o : r === "-" ? i - o : r === "*" ? i * o : i / o;
}, P8 = function(i, l) {
  for (var r = l.length, o = 0; i.indexOf(l[o]) < 0 && ++o < r; )
    ;
  return o < r;
}, q0 = function() {
  var i = Zn.length, l = Zn.slice(0), r, o;
  for (os = {}, Zn.length = 0, r = 0; r < i; r++)
    o = l[r], o && o._lazy && (o.render(o._lazy[0], o._lazy[1], !0)._lazy = 0);
}, Ms = function(i) {
  return !!(i._initted || i._startAt || i.add);
}, v5 = function(i, l, r, o) {
  Zn.length && !wt && q0(), i.render(l, r, !!(wt && l < 0 && Ms(i))), Zn.length && !wt && q0();
}, _5 = function(i) {
  var l = parseFloat(i);
  return (l || l === 0) && (i + "").match(J8).length < 2 ? l : vt(i) ? i.trim() : i;
}, b5 = function(i) {
  return i;
}, fa = function(i, l) {
  for (var r in l)
    r in i || (i[r] = l[r]);
  return i;
}, e7 = function(i) {
  return function(l, r) {
    for (var o in r)
      o in l || o === "duration" && i || o === "ease" || (l[o] = r[o]);
  };
}, Ll = function(i, l) {
  for (var r in l)
    i[r] = l[r];
  return i;
}, Ad = function s(i, l) {
  for (var r in l)
    r !== "__proto__" && r !== "constructor" && r !== "prototype" && (i[r] = Ja(l[r]) ? s(i[r] || (i[r] = {}), l[r]) : l[r]);
  return i;
}, G0 = function(i, l) {
  var r = {}, o;
  for (o in i)
    o in l || (r[o] = i[o]);
  return r;
}, Vu = function(i) {
  var l = i.parent || We, r = i.keyframes ? e7(Ot(i.keyframes)) : fa;
  if (Qt(i.inherit))
    for (; l; )
      r(i, l.vars.defaults), l = l.parent || l._dp;
  return i;
}, t7 = function(i, l) {
  for (var r = i.length, o = r === l.length; o && r-- && i[r] === l[r]; )
    ;
  return r < 0;
}, x5 = function(i, l, r, o, f) {
  var d = i[o], h;
  if (f)
    for (h = l[f]; d && d[f] > h; )
      d = d._prev;
  return d ? (l._next = d._next, d._next = l) : (l._next = i[r], i[r] = l), l._next ? l._next._prev = l : i[o] = l, l._prev = d, l.parent = l._dp = i, l;
}, tc = function(i, l, r, o) {
  r === void 0 && (r = "_first"), o === void 0 && (o = "_last");
  var f = l._prev, d = l._next;
  f ? f._next = d : i[r] === l && (i[r] = d), d ? d._prev = f : i[o] === l && (i[o] = f), l._next = l._prev = l.parent = null;
}, In = function(i, l) {
  i.parent && (!l || i.parent.autoRemoveChildren) && i.parent.remove && i.parent.remove(i), i._act = 0;
}, Oi = function(i, l) {
  if (i && (!l || l._end > i._dur || l._start < 0))
    for (var r = i; r; )
      r._dirty = 1, r = r.parent;
  return i;
}, a7 = function(i) {
  for (var l = i.parent; l && l.parent; )
    l._dirty = 1, l.totalDuration(), l = l.parent;
  return i;
}, ss = function(i, l, r, o) {
  return i._startAt && (wt ? i._startAt.revert(H0) : i.vars.immediateRender && !i.vars.autoRevert || i._startAt.render(l, !0, o));
}, n7 = function s(i) {
  return !i || i._ts && s(i.parent);
}, wd = function(i) {
  return i._repeat ? jl(i._tTime, i = i.duration() + i._rDelay) * i : 0;
}, jl = function(i, l) {
  var r = Math.floor(i = $e(i / l));
  return i && r === i ? r - 1 : r;
}, X0 = function(i, l) {
  return (i - l._start) * l._ts + (l._ts >= 0 ? 0 : l._dirty ? l.totalDuration() : l._tDur);
}, ac = function(i) {
  return i._end = $e(i._start + (i._tDur / Math.abs(i._ts || i._rts || ke) || 0));
}, nc = function(i, l) {
  var r = i._dp;
  return r && r.smoothChildTiming && i._ts && (i._start = $e(r._time - (i._ts > 0 ? l / i._ts : ((i._dirty ? i.totalDuration() : i._tDur) - l) / -i._ts)), ac(i), r._dirty || Oi(r, i)), i;
}, C5 = function(i, l) {
  var r;
  if ((l._time || !l._dur && l._initted || l._start < i._time && (l._dur || !l.add)) && (r = X0(i.rawTime(), l), (!l._dur || ar(0, l.totalDuration(), r) - l._tTime > ke) && l.render(r, !0)), Oi(i, l)._dp && i._initted && i._time >= i._dur && i._ts) {
    if (i._dur < i.duration())
      for (r = i; r._dp; )
        r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
    i._zTime = -ke;
  }
}, Ka = function(i, l, r, o) {
  return l.parent && In(l), l._start = $e((pn(r) ? r : !r && K0(l) && (!i._last || i._last._start >= i._time) ? i._last ? i._last._start : i._time : r || i !== We ? za(i, r, l) : i._time) + l._delay), l._end = $e(l._start + (l.totalDuration() / Math.abs(l.timeScale()) || 0)), x5(i, l, "_first", "_last", i._sort ? "_start" : 0), K0(l) || (i._recent = l), o || C5(i, l), i._ts < 0 && nc(i, i._tTime), i;
}, S5 = function(i, l) {
  return (sa.ScrollTrigger || Es("scrollTrigger", l)) && sa.ScrollTrigger.create(l, i);
}, T5 = function(i, l, r, o, f) {
  if (Ns(i, l, f), !i._initted)
    return 1;
  if (!r && i._pt && !wt && (i._dur && i.vars.lazy !== !1 || !i._dur && i.vars.lazy) && g5 !== ua.frame)
    return Zn.push(i), i._lazy = [f, o], 1;
}, i7 = function s(i) {
  var l = i.parent;
  return l && l._ts && l._initted && !l._lock && (l.rawTime() < 0 || s(l));
}, K0 = function(i) {
  var l = i.data;
  return l === "isFromStart" || l === "isStart";
}, l7 = function(i, l, r, o) {
  var f = i.ratio, d = l < 0 || !l && (!i._start && i7(i) && !(!i._initted && K0(i)) || (i._ts < 0 || i._dp._ts < 0) && !K0(i)) ? 0 : 1, h = i._rDelay, g = 0, y, p, v;
  if (h && i._repeat && (g = ar(0, i._tDur, l), p = jl(g, h), i._yoyo && p & 1 && (d = 1 - d), p !== jl(i._tTime, h) && (f = 1 - d, i.vars.repeatRefresh && i._initted && i.invalidate())), d !== f || wt || o || i._zTime === ke || !l && i._zTime) {
    if (!i._initted && T5(i, l, o, r, g))
      return;
    for (v = i._zTime, i._zTime = l || (r ? ke : 0), r || (r = l && !v), i.ratio = d, i._from && (d = 1 - d), i._time = 0, i._tTime = g, y = i._pt; y; )
      y.r(d, y.d), y = y._next;
    l < 0 && ss(i, l, r, !0), i._onUpdate && !r && ra(i, "onUpdate"), g && i._repeat && !r && i.parent && ra(i, "onRepeat"), (l >= i._tDur || l < 0) && i.ratio === d && (d && In(i, 1), !r && !wt && (ra(i, d ? "onComplete" : "onReverseComplete", !0), i._prom && i._prom()));
  } else i._zTime || (i._zTime = l);
}, u7 = function(i, l, r) {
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
}, Ul = function(i, l, r, o) {
  var f = i._repeat, d = $e(l) || 0, h = i._tTime / i._tDur;
  return h && !o && (i._time *= d / i._dur), i._dur = d, i._tDur = f ? f < 0 ? 1e10 : $e(d * (f + 1) + i._rDelay * f) : d, h > 0 && !o && nc(i, i._tTime = i._tDur * h), i.parent && ac(i), r || Oi(i.parent, i), i;
}, Ed = function(i) {
  return i instanceof Yt ? Oi(i) : Ul(i, i._dur);
}, r7 = {
  _start: 0,
  endTime: Ju,
  totalDuration: Ju
}, za = function s(i, l, r) {
  var o = i.labels, f = i._recent || r7, d = i.duration() >= Aa ? f.endTime(!1) : i._dur, h, g, y;
  return vt(l) && (isNaN(l) || l in o) ? (g = l.charAt(0), y = l.substr(-1) === "%", h = l.indexOf("="), g === "<" || g === ">" ? (h >= 0 && (l = l.replace(/=/, "")), (g === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(l.substr(1)) || 0) * (y ? (h < 0 ? f : r).totalDuration() / 100 : 1)) : h < 0 ? (l in o || (o[l] = d), o[l]) : (g = parseFloat(l.charAt(h - 1) + l.substr(h + 1)), y && r && (g = g / 100 * (Ot(r) ? r[0] : r).totalDuration()), h > 1 ? s(i, l.substr(0, h - 1), r) + g : d + g)) : l == null ? d : +l;
}, qu = function(i, l, r) {
  var o = pn(l[1]), f = (o ? 2 : 1) + (i < 2 ? 0 : 1), d = l[f], h, g;
  if (o && (d.duration = l[1]), d.parent = r, i) {
    for (h = d, g = r; g && !("immediateRender" in h); )
      h = g.vars.defaults || {}, g = Qt(g.vars.inherit) && g.parent;
    d.immediateRender = Qt(h.immediateRender), i < 2 ? d.runBackwards = 1 : d.startAt = l[f - 1];
  }
  return new st(l[0], d, l[f + 1]);
}, Pn = function(i, l) {
  return i || i === 0 ? l(i) : l;
}, ar = function(i, l, r) {
  return r < i ? i : r > l ? l : r;
}, Bt = function(i, l) {
  return !vt(i) || !(l = I8.exec(i)) ? "" : l[1];
}, c7 = function(i, l, r) {
  return Pn(r, function(o) {
    return ar(i, l, o);
  });
}, fs = [].slice, z5 = function(i, l) {
  return i && Ja(i) && "length" in i && (!l && !i.length || i.length - 1 in i && Ja(i[0])) && !i.nodeType && i !== Xa;
}, o7 = function(i, l, r) {
  return r === void 0 && (r = []), i.forEach(function(o) {
    var f;
    return vt(o) && !l || z5(o, 1) ? (f = r).push.apply(f, wa(o)) : r.push(o);
  }) || r;
}, wa = function(i, l, r) {
  return Ze && !l && Ze.selector ? Ze.selector(i) : vt(i) && !r && (cs || !kl()) ? fs.call((l || ws).querySelectorAll(i), 0) : Ot(i) ? o7(i, r) : z5(i) ? fs.call(i, 0) : i ? [i] : [];
}, ds = function(i) {
  return i = wa(i)[0] || Zu("Invalid scope") || {}, function(l) {
    var r = i.current || i.nativeElement || i;
    return wa(l, r.querySelectorAll ? r : r === i ? Zu("Invalid scope") || ws.createElement("div") : i);
  };
}, A5 = function(i) {
  return i.sort(function() {
    return 0.5 - Math.random();
  });
}, w5 = function(i) {
  if (at(i))
    return i;
  var l = Ja(i) ? i : {
    each: i
  }, r = Ri(l.ease), o = l.from || 0, f = parseFloat(l.base) || 0, d = {}, h = o > 0 && o < 1, g = isNaN(o) || h, y = l.axis, p = o, v = o;
  return vt(o) ? p = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[o] || 0 : !h && g && (p = o[0], v = o[1]), function(b, T, O) {
    var x = (O || l).length, w = d[x], k, j, Y, Q, H, Z, U, G, X;
    if (!w) {
      if (X = l.grid === "auto" ? 0 : (l.grid || [1, Aa])[1], !X) {
        for (U = -Aa; U < (U = O[X++].getBoundingClientRect().left) && X < x; )
          ;
        X < x && X--;
      }
      for (w = d[x] = [], k = g ? Math.min(X, x) * p - 0.5 : o % X, j = X === Aa ? 0 : g ? x * v / X - 0.5 : o / X | 0, U = 0, G = Aa, Z = 0; Z < x; Z++)
        Y = Z % X - k, Q = j - (Z / X | 0), w[Z] = H = y ? Math.abs(y === "y" ? Q : Y) : o5(Y * Y + Q * Q), H > U && (U = H), H < G && (G = H);
      o === "random" && A5(w), w.max = U - G, w.min = G, w.v = x = (parseFloat(l.amount) || parseFloat(l.each) * (X > x ? x - 1 : y ? y === "y" ? x / X : X : Math.max(X, x / X)) || 0) * (o === "edges" ? -1 : 1), w.b = x < 0 ? f - x : f, w.u = Bt(l.amount || l.each) || 0, r = r && x < 0 ? C7(r) : r;
    }
    return x = (w[b] - w.min) / w.max || 0, $e(w.b + (r ? r(x) : x) * w.v) + w.u;
  };
}, ms = function(i) {
  var l = Math.pow(10, ((i + "").split(".")[1] || "").length);
  return function(r) {
    var o = $e(Math.round(parseFloat(r) / i) * i * l);
    return (o - o % 1) / l + (pn(r) ? 0 : Bt(r));
  };
}, E5 = function(i, l) {
  var r = Ot(i), o, f;
  return !r && Ja(i) && (o = r = i.radius || Aa, i.values ? (i = wa(i.values), (f = !pn(i[0])) && (o *= o)) : i = ms(i.increment)), Pn(l, r ? at(i) ? function(d) {
    return f = i(d), Math.abs(f - d) <= o ? f : d;
  } : function(d) {
    for (var h = parseFloat(f ? d.x : d), g = parseFloat(f ? d.y : 0), y = Aa, p = 0, v = i.length, b, T; v--; )
      f ? (b = i[v].x - h, T = i[v].y - g, b = b * b + T * T) : b = Math.abs(i[v] - h), b < y && (y = b, p = v);
    return p = !o || y <= o ? i[p] : d, f || p === d || pn(d) ? p : p + Bt(d);
  } : ms(i));
}, B5 = function(i, l, r, o) {
  return Pn(Ot(i) ? !l : r === !0 ? !!(r = 0) : !o, function() {
    return Ot(i) ? i[~~(Math.random() * i.length)] : (r = r || 1e-5) && (o = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((i - r / 2 + Math.random() * (l - i + r * 0.99)) / r) * r * o) / o;
  });
}, s7 = function() {
  for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
    l[r] = arguments[r];
  return function(o) {
    return l.reduce(function(f, d) {
      return d(f);
    }, o);
  };
}, f7 = function(i, l) {
  return function(r) {
    return i(parseFloat(r)) + (l || Bt(r));
  };
}, d7 = function(i, l, r) {
  return R5(i, l, 0, 1, r);
}, O5 = function(i, l, r) {
  return Pn(r, function(o) {
    return i[~~l(o)];
  });
}, m7 = function s(i, l, r) {
  var o = l - i;
  return Ot(i) ? O5(i, s(0, i.length), l) : Pn(r, function(f) {
    return (o + (f - i) % o) % o + i;
  });
}, h7 = function s(i, l, r) {
  var o = l - i, f = o * 2;
  return Ot(i) ? O5(i, s(0, i.length - 1), l) : Pn(r, function(d) {
    return d = (f + (d - i) % f) % f || 0, i + (d > o ? f - d : d);
  });
}, Iu = function(i) {
  return i.replace(K8, function(l) {
    var r = l.indexOf("[") + 1, o = l.substring(r || 7, r ? l.indexOf("]") : l.length - 1).split(Z8);
    return B5(r ? o : +o[0], r ? 0 : +o[1], +o[2] || 1e-5);
  });
}, R5 = function(i, l, r, o, f) {
  var d = l - i, h = o - r;
  return Pn(f, function(g) {
    return r + ((g - i) / d * h || 0);
  });
}, p7 = function s(i, l, r, o) {
  var f = isNaN(i + l) ? 0 : function(T) {
    return (1 - T) * i + T * l;
  };
  if (!f) {
    var d = vt(i), h = {}, g, y, p, v, b;
    if (r === !0 && (o = 1) && (r = null), d)
      i = {
        p: i
      }, l = {
        p: l
      };
    else if (Ot(i) && !Ot(l)) {
      for (p = [], v = i.length, b = v - 2, y = 1; y < v; y++)
        p.push(s(i[y - 1], i[y]));
      v--, f = function(O) {
        O *= v;
        var x = Math.min(b, ~~O);
        return p[x](O - x);
      }, r = l;
    } else o || (i = Ll(Ot(i) ? [] : {}, i));
    if (!p) {
      for (g in l)
        Ds.call(h, i, g, "get", l[g]);
      f = function(O) {
        return Us(O, h) || (d ? i.p : i);
      };
    }
  }
  return Pn(r, f);
}, Bd = function(i, l, r) {
  var o = i.labels, f = Aa, d, h, g;
  for (d in o)
    h = o[d] - l, h < 0 == !!r && h && f > (h = Math.abs(h)) && (g = d, f = h);
  return g;
}, ra = function(i, l, r) {
  var o = i.vars, f = o[l], d = Ze, h = i._ctx, g, y, p;
  if (f)
    return g = o[l + "Params"], y = o.callbackScope || i, r && Zn.length && q0(), h && (Ze = h), p = g ? f.apply(y, g) : f.call(y), Ze = d, p;
}, ku = function(i) {
  return In(i), i.scrollTrigger && i.scrollTrigger.kill(!!wt), i.progress() < 1 && ra(i, "onInterrupt"), i;
}, Rl, M5 = [], D5 = function(i) {
  if (i)
    if (i = !i.name && i.default || i, As() || i.headless) {
      var l = i.name, r = at(i), o = l && !r && i.init ? function() {
        this._props = [];
      } : i, f = {
        init: Ju,
        render: Us,
        add: Ds,
        kill: M7,
        modifier: R7,
        rawVars: 0
      }, d = {
        targetTest: 0,
        get: 0,
        getSetter: js,
        aliases: {},
        register: 0
      };
      if (kl(), i !== o) {
        if (la[l])
          return;
        fa(o, fa(G0(i, f), d)), Ll(o.prototype, Ll(f, G0(i, d))), la[o.prop = l] = o, i.targetTest && (F0.push(o), Bs[l] = 1), l = (l === "css" ? "CSS" : l.charAt(0).toUpperCase() + l.substr(1)) + "Plugin";
      }
      p5(l, o), i.register && i.register(Xt, o, qt);
    } else
      M5.push(i);
}, Qe = 255, Hu = {
  aqua: [0, Qe, Qe],
  lime: [0, Qe, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Qe],
  navy: [0, 0, 128],
  white: [Qe, Qe, Qe],
  olive: [128, 128, 0],
  yellow: [Qe, Qe, 0],
  orange: [Qe, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Qe, 0, 0],
  pink: [Qe, 192, 203],
  cyan: [0, Qe, Qe],
  transparent: [Qe, Qe, Qe, 0]
}, Z1 = function(i, l, r) {
  return i += i < 0 ? 1 : i > 1 ? -1 : 0, (i * 6 < 1 ? l + (r - l) * i * 6 : i < 0.5 ? r : i * 3 < 2 ? l + (r - l) * (2 / 3 - i) * 6 : l) * Qe + 0.5 | 0;
}, N5 = function(i, l, r) {
  var o = i ? pn(i) ? [i >> 16, i >> 8 & Qe, i & Qe] : 0 : Hu.black, f, d, h, g, y, p, v, b, T, O;
  if (!o) {
    if (i.substr(-1) === "," && (i = i.substr(0, i.length - 1)), Hu[i])
      o = Hu[i];
    else if (i.charAt(0) === "#") {
      if (i.length < 6 && (f = i.charAt(1), d = i.charAt(2), h = i.charAt(3), i = "#" + f + f + d + d + h + h + (i.length === 5 ? i.charAt(4) + i.charAt(4) : "")), i.length === 9)
        return o = parseInt(i.substr(1, 6), 16), [o >> 16, o >> 8 & Qe, o & Qe, parseInt(i.substr(7), 16) / 255];
      i = parseInt(i.substr(1), 16), o = [i >> 16, i >> 8 & Qe, i & Qe];
    } else if (i.substr(0, 3) === "hsl") {
      if (o = O = i.match(Td), !l)
        g = +o[0] % 360 / 360, y = +o[1] / 100, p = +o[2] / 100, d = p <= 0.5 ? p * (y + 1) : p + y - p * y, f = p * 2 - d, o.length > 3 && (o[3] *= 1), o[0] = Z1(g + 1 / 3, f, d), o[1] = Z1(g, f, d), o[2] = Z1(g - 1 / 3, f, d);
      else if (~i.indexOf("="))
        return o = i.match(f5), r && o.length < 4 && (o[3] = 1), o;
    } else
      o = i.match(Td) || Hu.transparent;
    o = o.map(Number);
  }
  return l && !O && (f = o[0] / Qe, d = o[1] / Qe, h = o[2] / Qe, v = Math.max(f, d, h), b = Math.min(f, d, h), p = (v + b) / 2, v === b ? g = y = 0 : (T = v - b, y = p > 0.5 ? T / (2 - v - b) : T / (v + b), g = v === f ? (d - h) / T + (d < h ? 6 : 0) : v === d ? (h - f) / T + 2 : (f - d) / T + 4, g *= 60), o[0] = ~~(g + 0.5), o[1] = ~~(y * 100 + 0.5), o[2] = ~~(p * 100 + 0.5)), r && o.length < 4 && (o[3] = 1), o;
}, L5 = function(i) {
  var l = [], r = [], o = -1;
  return i.split(Jn).forEach(function(f) {
    var d = f.match(Ol) || [];
    l.push.apply(l, d), r.push(o += d.length + 1);
  }), l.c = r, l;
}, Od = function(i, l, r) {
  var o = "", f = (i + o).match(Jn), d = l ? "hsla(" : "rgba(", h = 0, g, y, p, v;
  if (!f)
    return i;
  if (f = f.map(function(b) {
    return (b = N5(b, l, 1)) && d + (l ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), r && (p = L5(i), g = r.c, g.join(o) !== p.c.join(o)))
    for (y = i.replace(Jn, "1").split(Ol), v = y.length - 1; h < v; h++)
      o += y[h] + (~g.indexOf(h) ? f.shift() || d + "0,0,0,0)" : (p.length ? p : f.length ? f : r).shift());
  if (!y)
    for (y = i.split(Jn), v = y.length - 1; h < v; h++)
      o += y[h] + f[h];
  return o + y[v];
}, Jn = (function() {
  var s = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", i;
  for (i in Hu)
    s += "|" + i + "\\b";
  return new RegExp(s + ")", "gi");
})(), g7 = /hsl[a]?\(/, j5 = function(i) {
  var l = i.join(" "), r;
  if (Jn.lastIndex = 0, Jn.test(l))
    return r = g7.test(l), i[1] = Od(i[1], r), i[0] = Od(i[0], r, L5(i[1])), !0;
}, $u, ua = (function() {
  var s = Date.now, i = 500, l = 33, r = s(), o = r, f = 1e3 / 240, d = f, h = [], g, y, p, v, b, T, O = function x(w) {
    var k = s() - o, j = w === !0, Y, Q, H, Z;
    if ((k > i || k < 0) && (r += k - l), o += k, H = o - r, Y = H - d, (Y > 0 || j) && (Z = ++v.frame, b = H - v.time * 1e3, v.time = H = H / 1e3, d += Y + (Y >= f ? 0 : f - Y), Q = 1), j || (g = y(x)), Q)
      for (T = 0; T < h.length; T++)
        h[T](H, b, Z, w);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      O(!0);
    },
    deltaRatio: function(w) {
      return b / (1e3 / (w || 60));
    },
    wake: function() {
      m5 && (!cs && As() && (Xa = cs = window, ws = Xa.document || {}, sa.gsap = Xt, (Xa.gsapVersions || (Xa.gsapVersions = [])).push(Xt.version), h5(V0 || Xa.GreenSockGlobals || !Xa.gsap && Xa || {}), M5.forEach(D5)), p = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && v.sleep(), y = p || function(w) {
        return setTimeout(w, d - v.time * 1e3 + 1 | 0);
      }, $u = 1, O(2));
    },
    sleep: function() {
      (p ? cancelAnimationFrame : clearTimeout)(g), $u = 0, y = Ju;
    },
    lagSmoothing: function(w, k) {
      i = w || 1 / 0, l = Math.min(k || 33, i);
    },
    fps: function(w) {
      f = 1e3 / (w || 240), d = v.time * 1e3 + f;
    },
    add: function(w, k, j) {
      var Y = k ? function(Q, H, Z, U) {
        w(Q, H, Z, U), v.remove(Y);
      } : w;
      return v.remove(w), h[j ? "unshift" : "push"](Y), kl(), Y;
    },
    remove: function(w, k) {
      ~(k = h.indexOf(w)) && h.splice(k, 1) && T >= k && T--;
    },
    _listeners: h
  }, v;
})(), kl = function() {
  return !$u && ua.wake();
}, we = {}, y7 = /^[\d.\-M][\d.\-,\s]/, v7 = /["']/g, _7 = function(i) {
  for (var l = {}, r = i.substr(1, i.length - 3).split(":"), o = r[0], f = 1, d = r.length, h, g, y; f < d; f++)
    g = r[f], h = f !== d - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, h), l[o] = isNaN(y) ? y.replace(v7, "").trim() : +y, o = g.substr(h + 1).trim();
  return l;
}, b7 = function(i) {
  var l = i.indexOf("(") + 1, r = i.indexOf(")"), o = i.indexOf("(", l);
  return i.substring(l, ~o && o < r ? i.indexOf(")", r + 1) : r);
}, x7 = function(i) {
  var l = (i + "").split("("), r = we[l[0]];
  return r && l.length > 1 && r.config ? r.config.apply(null, ~i.indexOf("{") ? [_7(l[1])] : b7(i).split(",").map(_5)) : we._CE && y7.test(i) ? we._CE("", i) : r;
}, C7 = function(i) {
  return function(l) {
    return 1 - i(1 - l);
  };
}, Ri = function(i, l) {
  return i && (at(i) ? i : we[i] || x7(i)) || l;
}, Di = function(i, l, r, o) {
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
  return Vt(i, function(h) {
    we[h] = sa[h] = f, we[d = h.toLowerCase()] = r;
    for (var g in f)
      we[d + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = we[h + "." + g] = f[g];
  }), f;
}, U5 = function(i) {
  return function(l) {
    return l < 0.5 ? (1 - i(1 - l * 2)) / 2 : 0.5 + i((l - 0.5) * 2) / 2;
  };
}, J1 = function s(i, l, r) {
  var o = l >= 1 ? l : 1, f = (r || (i ? 0.3 : 0.45)) / (l < 1 ? l : 1), d = f / rs * (Math.asin(1 / o) || 0), h = function(p) {
    return p === 1 ? 1 : o * Math.pow(2, -10 * p) * X8((p - d) * f) + 1;
  }, g = i === "out" ? h : i === "in" ? function(y) {
    return 1 - h(1 - y);
  } : U5(h);
  return f = rs / f, g.config = function(y, p) {
    return s(i, y, p);
  }, g;
}, I1 = function s(i, l) {
  l === void 0 && (l = 1.70158);
  var r = function(d) {
    return d ? --d * d * ((l + 1) * d + l) + 1 : 0;
  }, o = i === "out" ? r : i === "in" ? function(f) {
    return 1 - r(1 - f);
  } : U5(r);
  return o.config = function(f) {
    return s(i, f);
  }, o;
};
Vt("Linear,Quad,Cubic,Quart,Quint,Strong", function(s, i) {
  var l = i < 5 ? i + 1 : i;
  Di(s + ",Power" + (l - 1), i ? function(r) {
    return Math.pow(r, l);
  } : function(r) {
    return r;
  }, function(r) {
    return 1 - Math.pow(1 - r, l);
  }, function(r) {
    return r < 0.5 ? Math.pow(r * 2, l) / 2 : 1 - Math.pow((1 - r) * 2, l) / 2;
  });
});
we.Linear.easeNone = we.none = we.Linear.easeIn;
Di("Elastic", J1("in"), J1("out"), J1());
(function(s, i) {
  var l = 1 / i, r = 2 * l, o = 2.5 * l, f = function(h) {
    return h < l ? s * h * h : h < r ? s * Math.pow(h - 1.5 / i, 2) + 0.75 : h < o ? s * (h -= 2.25 / i) * h + 0.9375 : s * Math.pow(h - 2.625 / i, 2) + 0.984375;
  };
  Di("Bounce", function(d) {
    return 1 - f(1 - d);
  }, f);
})(7.5625, 2.75);
Di("Expo", function(s) {
  return Math.pow(2, 10 * (s - 1)) * s + s * s * s * s * s * s * (1 - s);
});
Di("Circ", function(s) {
  return -(o5(1 - s * s) - 1);
});
Di("Sine", function(s) {
  return s === 1 ? 1 : -G8(s * V8) + 1;
});
Di("Back", I1("in"), I1("out"), I1());
we.SteppedEase = we.steps = sa.SteppedEase = {
  config: function(i, l) {
    i === void 0 && (i = 1);
    var r = 1 / i, o = i + (l ? 0 : 1), f = l ? 1 : 0, d = 1 - ke;
    return function(h) {
      return ((o * ar(0, d, h) | 0) + f) * r;
    };
  }
};
Ku.ease = we["quad.out"];
Vt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(s) {
  return Os += s + "," + s + "Params,";
});
var k5 = function(i, l) {
  this.id = q8++, i._gsap = this, this.target = i, this.harness = l, this.get = l ? l.get : y5, this.set = l ? l.getSetter : js;
}, Wu = /* @__PURE__ */ (function() {
  function s(l) {
    this.vars = l, this._delay = +l.delay || 0, (this._repeat = l.repeat === 1 / 0 ? -2 : l.repeat || 0) && (this._rDelay = l.repeatDelay || 0, this._yoyo = !!l.yoyo || !!l.yoyoEase), this._ts = 1, Ul(this, +l.duration, 1, 1), this.data = l.data, Ze && (this._ctx = Ze, Ze.data.push(this)), $u || ua.wake();
  }
  var i = s.prototype;
  return i.delay = function(r) {
    return r || r === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this._delay;
  }, i.duration = function(r) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur;
  }, i.totalDuration = function(r) {
    return arguments.length ? (this._dirty = 0, Ul(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, i.totalTime = function(r, o) {
    if (kl(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for (nc(this, r), !f._dp || f.parent || C5(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && Ka(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== r || !this._dur && !o || this._initted && Math.abs(this._zTime) === ke || !this._initted && this._dur && r || !r && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = r), v5(this, r, o)), this;
  }, i.time = function(r, o) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + wd(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), o) : this._time;
  }, i.totalProgress = function(r, o) {
    return arguments.length ? this.totalTime(this.totalDuration() * r, o) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, i.progress = function(r, o) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + wd(this), o) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, i.iteration = function(r, o) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (r - 1) * f, o) : this._repeat ? jl(this._tTime, f) + 1 : 1;
  }, i.timeScale = function(r, o) {
    if (!arguments.length)
      return this._rts === -ke ? 0 : this._rts;
    if (this._rts === r)
      return this;
    var f = this.parent && this._ts ? X0(this.parent._time, this) : this._tTime, d = this._rts < 0;
    this._rts = +r || 0, this._ts = this._ps || r === -ke ? 0 : this._rts;
    var h = this.totalDuration();
    return (d !== this._rts < 0 || f > 0 && f < h) && this.totalTime(ar(-Math.abs(this._delay), h, f), o !== !1), ac(this), a7(this);
  }, i.paused = function(r) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== r)
      if (this._ps = r, r)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        kl(), this._ts = this._rts;
        var o = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== ke, d;
        if (f)
          for (this._tTime -= ke, d = this._first; d; ) {
            if (!d._dur && d._zTime < 0 && d._ts && d._start <= o + ke) {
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
      this._start = $e(r);
      var o = this.parent || this._dp;
      return o && (o._sort || !this.parent) && Ka(o, this, this._start - this._delay), this;
    }
    return this._start;
  }, i.endTime = function(r) {
    return this._start + (Qt(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, i.rawTime = function(r) {
    var o = this.parent || this._dp;
    return o ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? X0(o.rawTime(r), this) : this._tTime : this._tTime;
  }, i.revert = function(r) {
    r === void 0 && (r = W8);
    var o = wt;
    return wt = r, Ms(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-0.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !1 && this.kill(), wt = o, this;
  }, i.globalTime = function(r) {
    for (var o = this, f = arguments.length ? r : o.rawTime(); o; )
      f = o._start + f / (Math.abs(o._ts) || 1), o = o._dp;
    return !this.parent && this._sat ? this._sat.globalTime(r) : f;
  }, i.repeat = function(r) {
    return arguments.length ? (this._repeat = r === 1 / 0 ? -2 : r, Ed(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, i.repeatDelay = function(r) {
    if (arguments.length) {
      var o = this._time;
      return this._rDelay = r, Ed(this), o ? this.time(o) : this;
    }
    return this._rDelay;
  }, i.yoyo = function(r) {
    return arguments.length ? (this._yoyo = r, this) : this._yoyo;
  }, i.seek = function(r, o) {
    return this.totalTime(za(this, r), Qt(o));
  }, i.restart = function(r, o) {
    return this.play().totalTime(r ? -this._delay : 0, Qt(o)), this._dur || (this._zTime = -ke), this;
  }, i.play = function(r, o) {
    return r != null && this.seek(r, o), this.reversed(!1).paused(!1);
  }, i.reverse = function(r, o) {
    return r != null && this.seek(r || this.totalDuration(), o), this.reversed(!0).paused(!1);
  }, i.pause = function(r, o) {
    return r != null && this.seek(r, o), this.paused(!0);
  }, i.resume = function() {
    return this.paused(!1);
  }, i.reversed = function(r) {
    return arguments.length ? (!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -ke : 0)), this) : this._rts < 0;
  }, i.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -ke, this;
  }, i.isActive = function() {
    var r = this.parent || this._dp, o = this._start, f;
    return !!(!r || this._ts && this._initted && r.isActive() && (f = r.rawTime(!0)) >= o && f < this.endTime(!0) - ke);
  }, i.eventCallback = function(r, o, f) {
    var d = this.vars;
    return arguments.length > 1 ? (o ? (d[r] = o, f && (d[r + "Params"] = f), r === "onUpdate" && (this._onUpdate = o)) : delete d[r], this) : d[r];
  }, i.then = function(r) {
    var o = this, f = o._prom;
    return new Promise(function(d) {
      var h = at(r) ? r : b5, g = function() {
        var p = o.then;
        o.then = null, f && f(), at(h) && (h = h(o)) && (h.then || h === o) && (o.then = p), d(h), o.then = p;
      };
      o._initted && o.totalProgress() === 1 && o._ts >= 0 || !o._tTime && o._ts < 0 ? g() : o._prom = g;
    });
  }, i.kill = function() {
    ku(this);
  }, s;
})();
fa(Wu.prototype, {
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
  _zTime: -ke,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Yt = /* @__PURE__ */ (function(s) {
  c5(i, s);
  function i(r, o) {
    var f;
    return r === void 0 && (r = {}), f = s.call(this, r) || this, f.labels = {}, f.smoothChildTiming = !!r.smoothChildTiming, f.autoRemoveChildren = !!r.autoRemoveChildren, f._sort = Qt(r.sortChildren), We && Ka(r.parent || We, mn(f), o), r.reversed && f.reverse(), r.paused && f.paused(!0), r.scrollTrigger && S5(mn(f), r.scrollTrigger), f;
  }
  var l = i.prototype;
  return l.to = function(o, f, d) {
    return qu(0, arguments, this), this;
  }, l.from = function(o, f, d) {
    return qu(1, arguments, this), this;
  }, l.fromTo = function(o, f, d, h) {
    return qu(2, arguments, this), this;
  }, l.set = function(o, f, d) {
    return f.duration = 0, f.parent = this, Vu(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new st(o, f, za(this, d), 1), this;
  }, l.call = function(o, f, d) {
    return Ka(this, st.delayedCall(0, o, f), d);
  }, l.staggerTo = function(o, f, d, h, g, y, p) {
    return d.duration = f, d.stagger = d.stagger || h, d.onComplete = y, d.onCompleteParams = p, d.parent = this, new st(o, d, za(this, g)), this;
  }, l.staggerFrom = function(o, f, d, h, g, y, p) {
    return d.runBackwards = 1, Vu(d).immediateRender = Qt(d.immediateRender), this.staggerTo(o, f, d, h, g, y, p);
  }, l.staggerFromTo = function(o, f, d, h, g, y, p, v) {
    return h.startAt = d, Vu(h).immediateRender = Qt(h.immediateRender), this.staggerTo(o, f, h, g, y, p, v);
  }, l.render = function(o, f, d) {
    var h = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, p = o <= 0 ? 0 : $e(o), v = this._zTime < 0 != o < 0 && (this._initted || !y), b, T, O, x, w, k, j, Y, Q, H, Z, U;
    if (this !== We && p > g && o >= 0 && (p = g), p !== this._tTime || d || v) {
      if (h !== this._time && y && (p += this._time - h, o += this._time - h), b = p, Q = this._start, Y = this._ts, k = !Y, v && (y || (h = this._zTime), (o || !f) && (this._zTime = o)), this._repeat) {
        if (Z = this._yoyo, w = y + this._rDelay, this._repeat < -1 && o < 0)
          return this.totalTime(w * 100 + o, f, d);
        if (b = $e(p % w), p === g ? (x = this._repeat, b = y) : (H = $e(p / w), x = ~~H, x && x === H && (b = y, x--), b > y && (b = y)), H = jl(this._tTime, w), !h && this._tTime && H !== x && this._tTime - H * w - this._dur <= 0 && (H = x), Z && x & 1 && (b = y - b, U = 1), x !== H && !this._lock) {
          var G = Z && H & 1, X = G === (Z && x & 1);
          if (x < H && (G = !G), h = G ? 0 : p % y ? y : p, this._lock = 1, this.render(h || (U ? 0 : $e(x * w)), f, !y)._lock = 0, this._tTime = p, !f && this.parent && ra(this, "onRepeat"), this.vars.repeatRefresh && !U && (this.invalidate()._lock = 1, H = x), h && h !== this._time || k !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, X && (this._lock = 2, h = G ? y : -1e-4, this.render(h, !0), this.vars.repeatRefresh && !U && this.invalidate()), this._lock = 0, !this._ts && !k)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (j = u7(this, $e(h), $e(b)), j && (p -= b - (b = j._start))), this._tTime = p, this._time = b, this._act = !!Y, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = o, h = 0), !h && p && y && !f && !H && (ra(this, "onStart"), this._tTime !== p))
        return this;
      if (b >= h && o >= 0)
        for (T = this._first; T; ) {
          if (O = T._next, (T._act || b >= T._start) && T._ts && j !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (b - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (b - T._start) * T._ts, f, d), b !== this._time || !this._ts && !k) {
              j = 0, O && (p += this._zTime = -ke);
              break;
            }
          }
          T = O;
        }
      else {
        T = this._last;
        for (var P = o < 0 ? o : b; T; ) {
          if (O = T._prev, (T._act || P <= T._end) && T._ts && j !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (P - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (P - T._start) * T._ts, f, d || wt && Ms(T)), b !== this._time || !this._ts && !k) {
              j = 0, O && (p += this._zTime = P ? -ke : ke);
              break;
            }
          }
          T = O;
        }
      }
      if (j && !f && (this.pause(), j.render(b >= h ? 0 : -ke)._zTime = b >= h ? 1 : -1, this._ts))
        return this._start = Q, ac(this), this.render(o, f, d);
      this._onUpdate && !f && ra(this, "onUpdate", !0), (p === g && this._tTime >= this.totalDuration() || !p && h) && (Q === this._start || Math.abs(Y) !== Math.abs(this._ts)) && (this._lock || ((o || !y) && (p === g && this._ts > 0 || !p && this._ts < 0) && In(this, 1), !f && !(o < 0 && !h) && (p || h || !g) && (ra(this, p === g && o >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, l.add = function(o, f) {
    var d = this;
    if (pn(f) || (f = za(this, f, o)), !(o instanceof Wu)) {
      if (Ot(o))
        return o.forEach(function(h) {
          return d.add(h, f);
        }), this;
      if (vt(o))
        return this.addLabel(o, f);
      if (at(o))
        o = st.delayedCall(0, o);
      else
        return this;
    }
    return this !== o ? Ka(this, o, f) : this;
  }, l.getChildren = function(o, f, d, h) {
    o === void 0 && (o = !0), f === void 0 && (f = !0), d === void 0 && (d = !0), h === void 0 && (h = -Aa);
    for (var g = [], y = this._first; y; )
      y._start >= h && (y instanceof st ? f && g.push(y) : (d && g.push(y), o && g.push.apply(g, y.getChildren(!0, f, d)))), y = y._next;
    return g;
  }, l.getById = function(o) {
    for (var f = this.getChildren(1, 1, 1), d = f.length; d--; )
      if (f[d].vars.id === o)
        return f[d];
  }, l.remove = function(o) {
    return vt(o) ? this.removeLabel(o) : at(o) ? this.killTweensOf(o) : (o.parent === this && tc(this, o), o === this._recent && (this._recent = this._last), Oi(this));
  }, l.totalTime = function(o, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = $e(ua.time - (this._ts > 0 ? o / this._ts : (this.totalDuration() - o) / -this._ts))), s.prototype.totalTime.call(this, o, f), this._forcing = 0, this) : this._tTime;
  }, l.addLabel = function(o, f) {
    return this.labels[o] = za(this, f), this;
  }, l.removeLabel = function(o) {
    return delete this.labels[o], this;
  }, l.addPause = function(o, f, d) {
    var h = st.delayedCall(0, f || Ju, d);
    return h.data = "isPause", this._hasPause = 1, Ka(this, h, za(this, o));
  }, l.removePause = function(o) {
    var f = this._first;
    for (o = za(this, o); f; )
      f._start === o && f.data === "isPause" && In(f), f = f._next;
  }, l.killTweensOf = function(o, f, d) {
    for (var h = this.getTweensOf(o, d), g = h.length; g--; )
      Gn !== h[g] && h[g].kill(o, f);
    return this;
  }, l.getTweensOf = function(o, f) {
    for (var d = [], h = wa(o), g = this._first, y = pn(f), p; g; )
      g instanceof st ? P8(g._targets, h) && (y ? (!Gn || g._initted && g._ts) && g.globalTime(0) <= f && g.globalTime(g.totalDuration()) > f : !f || g.isActive()) && d.push(g) : (p = g.getTweensOf(h, f)).length && d.push.apply(d, p), g = g._next;
    return d;
  }, l.tweenTo = function(o, f) {
    f = f || {};
    var d = this, h = za(d, o), g = f, y = g.startAt, p = g.onStart, v = g.onStartParams, b = g.immediateRender, T, O = st.to(d, fa({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: h,
      overwrite: "auto",
      duration: f.duration || Math.abs((h - (y && "time" in y ? y.time : d._time)) / d.timeScale()) || ke,
      onStart: function() {
        if (d.pause(), !T) {
          var w = f.duration || Math.abs((h - (y && "time" in y ? y.time : d._time)) / d.timeScale());
          O._dur !== w && Ul(O, w, 0, 1).render(O._time, !0, !0), T = 1;
        }
        p && p.apply(O, v || []);
      }
    }, f));
    return b ? O.render(0) : O;
  }, l.tweenFromTo = function(o, f, d) {
    return this.tweenTo(f, fa({
      startAt: {
        time: za(this, o)
      }
    }, d));
  }, l.recent = function() {
    return this._recent;
  }, l.nextLabel = function(o) {
    return o === void 0 && (o = this._time), Bd(this, za(this, o));
  }, l.previousLabel = function(o) {
    return o === void 0 && (o = this._time), Bd(this, za(this, o), 1);
  }, l.currentLabel = function(o) {
    return arguments.length ? this.seek(o, !0) : this.previousLabel(this._time + ke);
  }, l.shiftChildren = function(o, f, d) {
    d === void 0 && (d = 0);
    var h = this._first, g = this.labels, y;
    for (o = $e(o); h; )
      h._start >= d && (h._start += o, h._end += o), h = h._next;
    if (f)
      for (y in g)
        g[y] >= d && (g[y] += o);
    return Oi(this);
  }, l.invalidate = function(o) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(o), f = f._next;
    return s.prototype.invalidate.call(this, o);
  }, l.clear = function(o) {
    o === void 0 && (o = !0);
    for (var f = this._first, d; f; )
      d = f._next, this.remove(f), f = d;
    return this._dp && (this._time = this._tTime = this._pTime = 0), o && (this.labels = {}), Oi(this);
  }, l.totalDuration = function(o) {
    var f = 0, d = this, h = d._last, g = Aa, y, p, v;
    if (arguments.length)
      return d.timeScale((d._repeat < 0 ? d.duration() : d.totalDuration()) / (d.reversed() ? -o : o));
    if (d._dirty) {
      for (v = d.parent; h; )
        y = h._prev, h._dirty && h.totalDuration(), p = h._start, p > g && d._sort && h._ts && !d._lock ? (d._lock = 1, Ka(d, h, p - h._delay, 1)._lock = 0) : g = p, p < 0 && h._ts && (f -= p, (!v && !d._dp || v && v.smoothChildTiming) && (d._start += $e(p / d._ts), d._time -= p, d._tTime -= p), d.shiftChildren(-p, !1, -1 / 0), g = 0), h._end > f && h._ts && (f = h._end), h = y;
      Ul(d, d === We && d._time > f ? d._time : f, 1, 1), d._dirty = 0;
    }
    return d._tDur;
  }, i.updateRoot = function(o) {
    if (We._ts && (v5(We, X0(o, We)), g5 = ua.frame), ua.frame >= zd) {
      zd += oa.autoSleep || 120;
      var f = We._first;
      if ((!f || !f._ts) && oa.autoSleep && ua._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || ua.sleep();
      }
    }
  }, i;
})(Wu);
fa(Yt.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var S7 = function(i, l, r, o, f, d, h) {
  var g = new qt(this._pt, i, l, 0, 1, V5, null, f), y = 0, p = 0, v, b, T, O, x, w, k, j;
  for (g.b = r, g.e = o, r += "", o += "", (k = ~o.indexOf("random(")) && (o = Iu(o)), d && (j = [r, o], d(j, i, l), r = j[0], o = j[1]), b = r.match(X1) || []; v = X1.exec(o); )
    O = v[0], x = o.substring(y, v.index), T ? T = (T + 1) % 5 : x.substr(-5) === "rgba(" && (T = 1), O !== b[p++] && (w = parseFloat(b[p - 1]) || 0, g._pt = {
      _next: g._pt,
      p: x || p === 1 ? x : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: w,
      c: O.charAt(1) === "=" ? Ml(w, O) - w : parseFloat(O) - w,
      m: T && T < 4 ? Math.round : 0
    }, y = X1.lastIndex);
  return g.c = y < o.length ? o.substring(y, o.length) : "", g.fp = h, (d5.test(o) || k) && (g.e = 0), this._pt = g, g;
}, Ds = function(i, l, r, o, f, d, h, g, y, p) {
  at(o) && (o = o(f || 0, i, d));
  var v = i[l], b = r !== "get" ? r : at(v) ? y ? i[l.indexOf("set") || !at(i["get" + l.substr(3)]) ? l : "get" + l.substr(3)](y) : i[l]() : v, T = at(v) ? y ? E7 : Y5 : Ls, O;
  if (vt(o) && (~o.indexOf("random(") && (o = Iu(o)), o.charAt(1) === "=" && (O = Ml(b, o) + (Bt(b) || 0), (O || O === 0) && (o = O))), !p || b !== o || hs)
    return !isNaN(b * o) && o !== "" ? (O = new qt(this._pt, i, l, +b || 0, o - (b || 0), typeof v == "boolean" ? O7 : Q5, 0, T), y && (O.fp = y), h && O.modifier(h, this, i), this._pt = O) : (!v && !(l in i) && Es(l, o), S7.call(this, i, l, b, o, T, g || oa.stringFilter, y));
}, T7 = function(i, l, r, o, f) {
  if (at(i) && (i = Gu(i, f, l, r, o)), !Ja(i) || i.style && i.nodeType || Ot(i) || s5(i))
    return vt(i) ? Gu(i, f, l, r, o) : i;
  var d = {}, h;
  for (h in i)
    d[h] = Gu(i[h], f, l, r, o);
  return d;
}, H5 = function(i, l, r, o, f, d) {
  var h, g, y, p;
  if (la[i] && (h = new la[i]()).init(f, h.rawVars ? l[i] : T7(l[i], o, f, d, r), r, o, d) !== !1 && (r._pt = g = new qt(r._pt, f, i, 0, 1, h.render, h, 0, h.priority), r !== Rl))
    for (y = r._ptLookup[r._targets.indexOf(f)], p = h._props.length; p--; )
      y[h._props[p]] = g;
  return h;
}, Gn, hs, Ns = function s(i, l, r) {
  var o = i.vars, f = o.ease, d = o.startAt, h = o.immediateRender, g = o.lazy, y = o.onUpdate, p = o.runBackwards, v = o.yoyoEase, b = o.keyframes, T = o.autoRevert, O = i._dur, x = i._startAt, w = i._targets, k = i.parent, j = k && k.data === "nested" ? k.vars.targets : w, Y = i._overwrite === "auto" && !Ts, Q = i.timeline, H = o.easeReverse || v, Z, U, G, X, P, ye, fe, $, _e, ge, N, F, J;
  if (Q && (!b || !f) && (f = "none"), i._ease = Ri(f, Ku.ease), i._rEase = H && (Ri(H) || i._ease), i._from = !Q && !!o.runBackwards, i._from && (i.ratio = 1), !Q || b && !o.stagger) {
    if ($ = w[0] ? Bi(w[0]).harness : 0, F = $ && o[$.prop], Z = G0(o, Bs), x && (x._zTime < 0 && x.progress(1), l < 0 && p && h && !T ? x.render(-1, !0) : x.revert(p && O ? H0 : $8), x._lazy = 0), d) {
      if (In(i._startAt = st.set(w, fa({
        data: "isStart",
        overwrite: !1,
        parent: k,
        immediateRender: !0,
        lazy: !x && Qt(g),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return ra(i, "onUpdate");
        },
        stagger: 0
      }, d))), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (wt || !h && !T) && i._startAt.revert(H0), h && O && l <= 0 && r <= 0) {
        l && (i._zTime = l);
        return;
      }
    } else if (p && O && !x) {
      if (l && (h = !1), G = fa({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: h && !x && Qt(g),
        immediateRender: h,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: k
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, Z), F && (G[$.prop] = F), In(i._startAt = st.set(w, G)), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (wt ? i._startAt.revert(H0) : i._startAt.render(-1, !0)), i._zTime = l, !h)
        s(i._startAt, ke, ke);
      else if (!l)
        return;
    }
    for (i._pt = i._ptCache = 0, g = O && Qt(g) || g && !O, U = 0; U < w.length; U++) {
      if (P = w[U], fe = P._gsap || Rs(w)[U]._gsap, i._ptLookup[U] = ge = {}, os[fe.id] && Zn.length && q0(), N = j === w ? U : j.indexOf(P), $ && (_e = new $()).init(P, F || Z, i, N, j) !== !1 && (i._pt = X = new qt(i._pt, P, _e.name, 0, 1, _e.render, _e, 0, _e.priority), _e._props.forEach(function(se) {
        ge[se] = X;
      }), _e.priority && (ye = 1)), !$ || F)
        for (G in Z)
          la[G] && (_e = H5(G, Z, i, N, P, j)) ? _e.priority && (ye = 1) : ge[G] = X = Ds.call(i, P, G, "get", Z[G], N, j, 0, o.stringFilter);
      i._op && i._op[U] && i.kill(P, i._op[U]), Y && i._pt && (Gn = i, We.killTweensOf(P, ge, i.globalTime(l)), J = !i.parent, Gn = 0), i._pt && g && (os[fe.id] = 1);
    }
    ye && q5(i), i._onInit && i._onInit(i);
  }
  i._onUpdate = y, i._initted = (!i._op || i._pt) && !J, b && l <= 0 && Q.render(Aa, !0, !0);
}, z7 = function(i, l, r, o, f, d, h, g) {
  var y = (i._pt && i._ptCache || (i._ptCache = {}))[l], p, v, b, T;
  if (!y)
    for (y = i._ptCache[l] = [], b = i._ptLookup, T = i._targets.length; T--; ) {
      if (p = b[T][l], p && p.d && p.d._pt)
        for (p = p.d._pt; p && p.p !== l && p.fp !== l; )
          p = p._next;
      if (!p)
        return hs = 1, i.vars[l] = "+=0", Ns(i, h), hs = 0, g ? Zu(l + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(p);
    }
  for (T = y.length; T--; )
    v = y[T], p = v._pt || v, p.s = (o || o === 0) && !f ? o : p.s + (o || 0) + d * p.c, p.c = r - p.s, v.e && (v.e = lt(r) + Bt(v.e)), v.b && (v.b = p.s + Bt(v.b));
}, A7 = function(i, l) {
  var r = i[0] ? Bi(i[0]).harness : 0, o = r && r.aliases, f, d, h, g;
  if (!o)
    return l;
  f = Ll({}, l);
  for (d in o)
    if (d in f)
      for (g = o[d].split(","), h = g.length; h--; )
        f[g[h]] = f[d];
  return f;
}, w7 = function(i, l, r, o) {
  var f = l.ease || o || "power1.inOut", d, h;
  if (Ot(l))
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
}, Gu = function(i, l, r, o, f) {
  return at(i) ? i.call(l, r, o, f) : vt(i) && ~i.indexOf("random(") ? Iu(i) : i;
}, Z0 = Os + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", F5 = {};
Vt(Z0 + ",id,stagger,delay,duration,paused,scrollTrigger", function(s) {
  return F5[s] = 1;
});
Z0 = Z0.split(",");
var st = /* @__PURE__ */ (function(s) {
  c5(i, s);
  function i(r, o, f, d) {
    var h;
    typeof o == "number" && (f.duration = o, o = f, f = null), h = s.call(this, d ? o : Vu(o)) || this;
    var g = h.vars, y = g.duration, p = g.delay, v = g.immediateRender, b = g.stagger, T = g.overwrite, O = g.keyframes, x = g.defaults, w = g.scrollTrigger, k = o.parent || We, j = (Ot(r) || s5(r) ? pn(r[0]) : "length" in o) ? [r] : wa(r), Y, Q, H, Z, U, G, X, P;
    if (h._targets = j.length ? Rs(j) : Zu("GSAP target " + r + " not found. https://gsap.com", !oa.nullTargetWarn) || [], h._ptLookup = [], h._overwrite = T, O || b || D0(y) || D0(p)) {
      o = h.vars;
      var ye = o.easeReverse || o.yoyoEase;
      if (Y = h.timeline = new Yt({
        data: "nested",
        defaults: x || {},
        targets: k && k.data === "nested" ? k.vars.targets : j
      }), Y.kill(), Y.parent = Y._dp = mn(h), Y._start = 0, b || D0(y) || D0(p)) {
        if (Z = j.length, X = b && w5(b), Ja(b))
          for (U in b)
            ~Z0.indexOf(U) && (P || (P = {}), P[U] = b[U]);
        for (Q = 0; Q < Z; Q++)
          H = G0(o, F5), H.stagger = 0, ye && (H.easeReverse = ye), P && Ll(H, P), G = j[Q], H.duration = +Gu(y, mn(h), Q, G, j), H.delay = (+Gu(p, mn(h), Q, G, j) || 0) - h._delay, !b && Z === 1 && H.delay && (h._delay = p = H.delay, h._start += p, H.delay = 0), Y.to(G, H, X ? X(Q, G, j) : 0), Y._ease = we.none;
        Y.duration() ? y = p = 0 : h.timeline = 0;
      } else if (O) {
        Vu(fa(Y.vars.defaults, {
          ease: "none"
        })), Y._ease = Ri(O.ease || o.ease || "none");
        var fe = 0, $, _e, ge;
        if (Ot(O))
          O.forEach(function(N) {
            return Y.to(j, N, ">");
          }), Y.duration();
        else {
          H = {};
          for (U in O)
            U === "ease" || U === "easeEach" || w7(U, O[U], H, O.easeEach);
          for (U in H)
            for ($ = H[U].sort(function(N, F) {
              return N.t - F.t;
            }), fe = 0, Q = 0; Q < $.length; Q++)
              _e = $[Q], ge = {
                ease: _e.e,
                duration: (_e.t - (Q ? $[Q - 1].t : 0)) / 100 * y
              }, ge[U] = _e.v, Y.to(j, ge, fe), fe += ge.duration;
          Y.duration() < y && Y.to({}, {
            duration: y - Y.duration()
          });
        }
      }
      y || h.duration(y = Y.duration());
    } else
      h.timeline = 0;
    return T === !0 && !Ts && (Gn = mn(h), We.killTweensOf(j), Gn = 0), Ka(k, mn(h), f), o.reversed && h.reverse(), o.paused && h.paused(!0), (v || !y && !O && h._start === $e(k._time) && Qt(v) && n7(mn(h)) && k.data !== "nested") && (h._tTime = -ke, h.render(Math.max(0, -p) || 0)), w && S5(mn(h), w), h;
  }
  var l = i.prototype;
  return l.render = function(o, f, d) {
    var h = this._time, g = this._tDur, y = this._dur, p = o < 0, v = o > g - ke && !p ? g : o < ke ? 0 : o, b, T, O, x, w, k, j, Y;
    if (!y)
      l7(this, o, f, d);
    else if (v !== this._tTime || !o || d || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== p || this._lazy) {
      if (b = v, Y = this.timeline, this._repeat) {
        if (x = y + this._rDelay, this._repeat < -1 && p)
          return this.totalTime(x * 100 + o, f, d);
        if (b = $e(v % x), v === g ? (O = this._repeat, b = y) : (w = $e(v / x), O = ~~w, O && O === w ? (b = y, O--) : b > y && (b = y)), k = this._yoyo && O & 1, k && (b = y - b), w = jl(this._tTime, x), b === h && !d && this._initted && O === w)
          return this._tTime = v, this;
        O !== w && this.vars.repeatRefresh && !k && !this._lock && b !== x && this._initted && (this._lock = d = 1, this.render($e(x * O), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (T5(this, p ? o : b, d, f, v))
          return this._tTime = 0, this;
        if (h !== this._time && !(d && this.vars.repeatRefresh && O !== w))
          return this;
        if (y !== this._dur)
          return this.render(o, f, d);
      }
      if (this._rEase) {
        var Q = b < h;
        if (Q !== this._inv) {
          var H = Q ? h : y - h;
          this._inv = Q, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = h, this._invRecip = H ? (Q ? -1 : 1) / H : 0, this._invScale = Q ? -this.ratio : 1 - this.ratio, this._invEase = Q ? this._rEase : this._ease;
        }
        this.ratio = j = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = j = this._ease(b / y);
      if (this._from && (this.ratio = j = 1 - j), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !h && v && !f && !w && (ra(this, "onStart"), this._tTime !== v))
        return this;
      for (T = this._pt; T; )
        T.r(j, T.d), T = T._next;
      Y && Y.render(o < 0 ? o : Y._dur * Y._ease(b / this._dur), f, d) || this._startAt && (this._zTime = o), this._onUpdate && !f && (p && ss(this, o, f, d), ra(this, "onUpdate")), this._repeat && O !== w && this.vars.onRepeat && !f && this.parent && ra(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (p && !this._onUpdate && ss(this, o, !0, !0), (o || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && In(this, 1), !f && !(p && !h) && (v || h || k) && (ra(this, v === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, l.targets = function() {
    return this._targets;
  }, l.invalidate = function(o) {
    return (!o || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(o), s.prototype.invalidate.call(this, o);
  }, l.resetTo = function(o, f, d, h, g) {
    $u || ua.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), p;
    return this._initted || Ns(this, y), p = this._ease(y / this._dur), z7(this, o, f, d, h, p, y, g) ? this.resetTo(o, f, d, h, 1) : (nc(this, 0), this.parent || x5(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, l.kill = function(o, f) {
    if (f === void 0 && (f = "all"), !o && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? ku(this) : this.scrollTrigger && this.scrollTrigger.kill(!!wt), this;
    if (this.timeline) {
      var d = this.timeline.totalDuration();
      return this.timeline.killTweensOf(o, f, Gn && Gn.vars.overwrite !== !0)._first || ku(this), this.parent && d !== this.timeline.totalDuration() && Ul(this, this._dur * this.timeline._tDur / d, 0, 1), this;
    }
    var h = this._targets, g = o ? wa(o) : h, y = this._ptLookup, p = this._pt, v, b, T, O, x, w, k;
    if ((!f || f === "all") && t7(h, g))
      return f === "all" && (this._pt = 0), ku(this);
    for (v = this._op = this._op || [], f !== "all" && (vt(f) && (x = {}, Vt(f, function(j) {
      return x[j] = 1;
    }), f = x), f = A7(h, f)), k = h.length; k--; )
      if (~g.indexOf(h[k])) {
        b = y[k], f === "all" ? (v[k] = f, O = b, T = {}) : (T = v[k] = v[k] || {}, O = f);
        for (x in O)
          w = b && b[x], w && ((!("kill" in w.d) || w.d.kill(x) === !0) && tc(this, w, "_pt"), delete b[x]), T !== "all" && (T[x] = 1);
      }
    return this._initted && !this._pt && p && ku(this), this;
  }, i.to = function(o, f) {
    return new i(o, f, arguments[2]);
  }, i.from = function(o, f) {
    return qu(1, arguments);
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
    return qu(2, arguments);
  }, i.set = function(o, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new i(o, f);
  }, i.killTweensOf = function(o, f, d) {
    return We.killTweensOf(o, f, d);
  }, i;
})(Wu);
fa(st.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Vt("staggerTo,staggerFrom,staggerFromTo", function(s) {
  st[s] = function() {
    var i = new Yt(), l = fs.call(arguments, 0);
    return l.splice(s === "staggerFromTo" ? 5 : 4, 0, 0), i[s].apply(i, l);
  };
});
var Ls = function(i, l, r) {
  return i[l] = r;
}, Y5 = function(i, l, r) {
  return i[l](r);
}, E7 = function(i, l, r, o) {
  return i[l](o.fp, r);
}, B7 = function(i, l, r) {
  return i.setAttribute(l, r);
}, js = function(i, l) {
  return at(i[l]) ? Y5 : zs(i[l]) && i.setAttribute ? B7 : Ls;
}, Q5 = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e6) / 1e6, l);
}, O7 = function(i, l) {
  return l.set(l.t, l.p, !!(l.s + l.c * i), l);
}, V5 = function(i, l) {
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
}, Us = function(i, l) {
  for (var r = l._pt; r; )
    r.r(i, r.d), r = r._next;
}, R7 = function(i, l, r, o) {
  for (var f = this._pt, d; f; )
    d = f._next, f.p === o && f.modifier(i, l, r), f = d;
}, M7 = function(i) {
  for (var l = this._pt, r, o; l; )
    o = l._next, l.p === i && !l.op || l.op === i ? tc(this, l, "_pt") : l.dep || (r = 1), l = o;
  return !r;
}, D7 = function(i, l, r, o) {
  o.mSet(i, l, o.m.call(o.tween, r, o.mt), o);
}, q5 = function(i) {
  for (var l = i._pt, r, o, f, d; l; ) {
    for (r = l._next, o = f; o && o.pr > l.pr; )
      o = o._next;
    (l._prev = o ? o._prev : d) ? l._prev._next = l : f = l, (l._next = o) ? o._prev = l : d = l, l = r;
  }
  i._pt = f;
}, qt = /* @__PURE__ */ (function() {
  function s(l, r, o, f, d, h, g, y, p) {
    this.t = r, this.s = f, this.c = d, this.p = o, this.r = h || Q5, this.d = g || this, this.set = y || Ls, this.pr = p || 0, this._next = l, l && (l._prev = this);
  }
  var i = s.prototype;
  return i.modifier = function(r, o, f) {
    this.mSet = this.mSet || this.set, this.set = D7, this.m = r, this.mt = f, this.tween = o;
  }, s;
})();
Vt(Os + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(s) {
  return Bs[s] = 1;
});
sa.TweenMax = sa.TweenLite = st;
sa.TimelineLite = sa.TimelineMax = Yt;
We = new Yt({
  sortChildren: !1,
  defaults: Ku,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
oa.stringFilter = j5;
var Mi = [], Y0 = {}, N7 = [], Rd = 0, L7 = 0, $1 = function(i) {
  return (Y0[i] || N7).map(function(l) {
    return l();
  });
}, Pu = function() {
  var i = Date.now(), l = [];
  i - Rd > 2 && ($1("matchMediaInit"), Mi.forEach(function(r) {
    var o = r.queries, f = r.conditions, d, h, g, y;
    for (h in o)
      d = Xa.matchMedia(o[h]).matches, d && (g = 1), d !== f[h] && (f[h] = d, y = 1);
    y && (r.revert(), g && l.push(r));
  }), $1("matchMediaRevert"), l.forEach(function(r) {
    return r.onMatch(r, function(o) {
      return r.add(null, o);
    });
  }), Rd = i, $1("matchMedia"));
}, G5 = /* @__PURE__ */ (function() {
  function s(l, r) {
    this.selector = r && ds(r), this.data = [], this._r = [], this.isReverted = !1, this.id = L7++, l && this.add(l);
  }
  var i = s.prototype;
  return i.add = function(r, o, f) {
    at(r) && (f = o, o = r, r = at);
    var d = this, h = function() {
      var y = Ze, p = d.selector, v;
      return y && y !== d && y.data.push(d), f && (d.selector = ds(f)), Ze = d, v = o.apply(d, arguments), at(v) && d._r.push(v), Ze = y, d.selector = p, d.isReverted = !1, v;
    };
    return d.last = h, r === at ? h(d, function(g) {
      return d.add(null, g);
    }) : r ? d[r] = h : h;
  }, i.ignore = function(r) {
    var o = Ze;
    Ze = null, r(this), Ze = o;
  }, i.getTweens = function() {
    var r = [];
    return this.data.forEach(function(o) {
      return o instanceof s ? r.push.apply(r, o.getTweens()) : o instanceof st && !(o.parent && o.parent.data === "nested") && r.push(o);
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
        y = f.data[g], y instanceof Yt ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof st) && y.revert && y.revert(r);
      f._r.forEach(function(p) {
        return p(r, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(h) {
      return h.kill && h.kill();
    }), this.clear(), o) {
      for (var d = Mi.length; d--; )
        Mi[d].id === this.id && Mi.splice(d, 1);
      this._mqs && this._mqs.forEach(function(h) {
        return h.removeListener ? h.removeListener(Pu) : h.removeEventListener("change", Pu);
      }), this._mqs = null;
    }
  }, i.revert = function(r) {
    this.kill(r || {});
  }, s;
})(), j7 = /* @__PURE__ */ (function() {
  function s(l) {
    this.contexts = [], this.scope = l, Ze && Ze.data.push(this);
  }
  var i = s.prototype;
  return i.add = function(r, o, f) {
    Ja(r) || (r = {
      matches: r
    });
    var d = new G5(0, f || this.scope), h = d.conditions = {}, g, y, p;
    Ze && !d.selector && (d.selector = Ze.selector), this.contexts.push(d), o = d.add("onMatch", o), d.queries = r;
    for (y in r)
      y === "all" ? p = 1 : (g = Xa.matchMedia(r[y]), g && (Mi.indexOf(d) < 0 && Mi.push(d), (h[y] = g.matches) && (p = 1), g.addListener ? g.addListener(Pu) : g.addEventListener("change", Pu), (d._mqs || (d._mqs = [])).push(g)));
    return p && o(d, function(v) {
      return d.add(null, v);
    }), this;
  }, i.revert = function(r) {
    this.kill(r || {});
  }, i.kill = function(r) {
    this.contexts.forEach(function(o) {
      return o.kill(r, !0);
    });
  }, s;
})(), J0 = {
  registerPlugin: function() {
    for (var i = arguments.length, l = new Array(i), r = 0; r < i; r++)
      l[r] = arguments[r];
    l.forEach(function(o) {
      return D5(o);
    });
  },
  timeline: function(i) {
    return new Yt(i);
  },
  getTweensOf: function(i, l) {
    return We.getTweensOf(i, l);
  },
  getProperty: function(i, l, r, o) {
    vt(i) && (i = wa(i)[0]);
    var f = Bi(i || {}).get, d = r ? b5 : _5;
    return r === "native" && (r = ""), i && (l ? d((la[l] && la[l].get || f)(i, l, r, o)) : function(h, g, y) {
      return d((la[h] && la[h].get || f)(i, h, g, y));
    });
  },
  quickSetter: function(i, l, r) {
    if (i = wa(i), i.length > 1) {
      var o = i.map(function(p) {
        return Xt.quickSetter(p, l, r);
      }), f = o.length;
      return function(p) {
        for (var v = f; v--; )
          o[v](p);
      };
    }
    i = i[0] || {};
    var d = la[l], h = Bi(i), g = h.harness && (h.harness.aliases || {})[l] || l, y = d ? function(p) {
      var v = new d();
      Rl._pt = 0, v.init(i, r ? p + r : p, Rl, 0, [i]), v.render(1, v), Rl._pt && Us(1, Rl);
    } : h.set(i, g);
    return d ? y : function(p) {
      return y(i, g, r ? p + r : p, h, 1);
    };
  },
  quickTo: function(i, l, r) {
    var o, f = Xt.to(i, fa((o = {}, o[l] = "+=0.1", o.paused = !0, o.stagger = 0, o), r || {})), d = function(g, y, p) {
      return f.resetTo(l, g, y, p);
    };
    return d.tween = f, d;
  },
  isTweening: function(i) {
    return We.getTweensOf(i, !0).length > 0;
  },
  defaults: function(i) {
    return i && i.ease && (i.ease = Ri(i.ease, Ku.ease)), Ad(Ku, i || {});
  },
  config: function(i) {
    return Ad(oa, i || {});
  },
  registerEffect: function(i) {
    var l = i.name, r = i.effect, o = i.plugins, f = i.defaults, d = i.extendTimeline;
    (o || "").split(",").forEach(function(h) {
      return h && !la[h] && !sa[h] && Zu(l + " effect requires " + h + " plugin.");
    }), K1[l] = function(h, g, y) {
      return r(wa(h), fa(g || {}, f), y);
    }, d && (Yt.prototype[l] = function(h, g, y) {
      return this.add(K1[l](h, Ja(g) ? g : (y = g) && {}, this), y);
    });
  },
  registerEase: function(i, l) {
    we[i] = Ri(l);
  },
  parseEase: function(i, l) {
    return arguments.length ? Ri(i, l) : we;
  },
  getById: function(i) {
    return We.getById(i);
  },
  exportRoot: function(i, l) {
    i === void 0 && (i = {});
    var r = new Yt(i), o, f;
    for (r.smoothChildTiming = Qt(i.smoothChildTiming), We.remove(r), r._dp = 0, r._time = r._tTime = We._time, o = We._first; o; )
      f = o._next, (l || !(!o._dur && o instanceof st && o.vars.onComplete === o._targets[0])) && Ka(r, o, o._start - o._delay), o = f;
    return Ka(We, r, 0), r;
  },
  context: function(i, l) {
    return i ? new G5(i, l) : Ze;
  },
  matchMedia: function(i) {
    return new j7(i);
  },
  matchMediaRefresh: function() {
    return Mi.forEach(function(i) {
      var l = i.conditions, r, o;
      for (o in l)
        l[o] && (l[o] = !1, r = 1);
      r && i.revert();
    }) || Pu();
  },
  addEventListener: function(i, l) {
    var r = Y0[i] || (Y0[i] = []);
    ~r.indexOf(l) || r.push(l);
  },
  removeEventListener: function(i, l) {
    var r = Y0[i], o = r && r.indexOf(l);
    o >= 0 && r.splice(o, 1);
  },
  utils: {
    wrap: m7,
    wrapYoyo: h7,
    distribute: w5,
    random: B5,
    snap: E5,
    normalize: d7,
    getUnit: Bt,
    clamp: c7,
    splitColor: N5,
    toArray: wa,
    selector: ds,
    mapRange: R5,
    pipe: s7,
    unitize: f7,
    interpolate: p7,
    shuffle: A5
  },
  install: h5,
  effects: K1,
  ticker: ua,
  updateRoot: Yt.updateRoot,
  plugins: la,
  globalTimeline: We,
  core: {
    PropTween: qt,
    globals: p5,
    Tween: st,
    Timeline: Yt,
    Animation: Wu,
    getCache: Bi,
    _removeLinkedListItem: tc,
    reverting: function() {
      return wt;
    },
    context: function(i) {
      return i && Ze && (Ze.data.push(i), i._ctx = Ze), Ze;
    },
    suppressOverwrites: function(i) {
      return Ts = i;
    }
  }
};
Vt("to,from,fromTo,delayedCall,set,killTweensOf", function(s) {
  return J0[s] = st[s];
});
ua.add(Yt.updateRoot);
Rl = J0.to({}, {
  duration: 0
});
var U7 = function(i, l) {
  for (var r = i._pt; r && r.p !== l && r.op !== l && r.fp !== l; )
    r = r._next;
  return r;
}, k7 = function(i, l) {
  var r = i._targets, o, f, d;
  for (o in l)
    for (f = r.length; f--; )
      d = i._ptLookup[f][o], d && (d = d.d) && (d._pt && (d = U7(d, o)), d && d.modifier && d.modifier(l[o], i, r[f], o));
}, W1 = function(i, l) {
  return {
    name: i,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(o, f, d) {
      d._onInit = function(h) {
        var g, y;
        if (vt(f) && (g = {}, Vt(f, function(p) {
          return g[p] = 1;
        }), f = g), l) {
          g = {};
          for (y in f)
            g[y] = l(f[y]);
          f = g;
        }
        k7(h, f);
      };
    }
  };
}, Xt = J0.registerPlugin({
  name: "attr",
  init: function(i, l, r, o, f) {
    var d, h, g;
    this.tween = r;
    for (d in l)
      g = i.getAttribute(d) || "", h = this.add(i, "setAttribute", (g || 0) + "", l[d], o, f, 0, 0, d), h.op = d, h.b = g, this._props.push(d);
  },
  render: function(i, l) {
    for (var r = l._pt; r; )
      wt ? r.set(r.t, r.p, r.b, r) : r.r(i, r.d), r = r._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(i, l) {
    for (var r = l.length; r--; )
      this.add(i, r, i[r] || 0, l[r], 0, 0, 0, 0, 0, 1);
  }
}, W1("roundProps", ms), W1("modifiers"), W1("snap", E5)) || J0;
st.version = Yt.version = Xt.version = "3.15.1";
m5 = 1;
As() && kl();
we.Power0;
we.Power1;
we.Power2;
we.Power3;
we.Power4;
we.Linear;
we.Quad;
we.Cubic;
we.Quart;
we.Quint;
we.Strong;
we.Elastic;
we.Back;
we.SteppedEase;
we.Bounce;
we.Sine;
we.Expo;
we.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Md, Xn, Dl, ks, Ei, Dd, Hs, H7 = function() {
  return typeof window < "u";
}, gn = {}, wi = 180 / Math.PI, Nl = Math.PI / 180, El = Math.atan2, Nd = 1e8, Fs = /([A-Z])/g, F7 = /(left|right|width|margin|padding|x)/i, Y7 = /[\s,\(]\S/, Za = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, ps = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, Q7 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, V7 = function(i, l) {
  return l.set(l.t, l.p, i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, q7 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, G7 = function(i, l) {
  var r = l.s + l.c * i;
  l.set(l.t, l.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + l.u, l);
}, X5 = function(i, l) {
  return l.set(l.t, l.p, i ? l.e : l.b, l);
}, K5 = function(i, l) {
  return l.set(l.t, l.p, i !== 1 ? l.b : l.e, l);
}, X7 = function(i, l, r) {
  return i.style[l] = r;
}, K7 = function(i, l, r) {
  return i.style.setProperty(l, r);
}, Z7 = function(i, l, r) {
  return i._gsap[l] = r;
}, J7 = function(i, l, r) {
  return i._gsap.scaleX = i._gsap.scaleY = r;
}, I7 = function(i, l, r, o, f) {
  var d = i._gsap;
  d.scaleX = d.scaleY = r, d.renderTransform(f, d);
}, $7 = function(i, l, r, o, f) {
  var d = i._gsap;
  d[l] = r, d.renderTransform(f, d);
}, Pe = "transform", Gt = Pe + "Origin", W7 = function s(i, l) {
  var r = this, o = this.target, f = o.style, d = o._gsap;
  if (i in gn && f) {
    if (this.tfm = this.tfm || {}, i !== "transform")
      i = Za[i] || i, ~i.indexOf(",") ? i.split(",").forEach(function(h) {
        return r.tfm[h] = hn(o, h);
      }) : this.tfm[i] = d.x ? d[i] : hn(o, i), i === Gt && (this.tfm.zOrigin = d.zOrigin);
    else
      return Za.transform.split(",").forEach(function(h) {
        return s.call(r, h, l);
      });
    if (this.props.indexOf(Pe) >= 0)
      return;
    d.svg && (this.svgo = o.getAttribute("data-svg-origin"), this.props.push(Gt, l, "")), i = Pe;
  }
  (f || l) && this.props.push(i, l, f[i]);
}, Z5 = function(i) {
  i.translate && (i.removeProperty("translate"), i.removeProperty("scale"), i.removeProperty("rotate"));
}, P7 = function() {
  var i = this.props, l = this.target, r = l.style, o = l._gsap, f, d;
  for (f = 0; f < i.length; f += 3)
    i[f + 1] ? i[f + 1] === 2 ? l[i[f]](i[f + 2]) : l[i[f]] = i[f + 2] : i[f + 2] ? r[i[f]] = i[f + 2] : r.removeProperty(i[f].substr(0, 2) === "--" ? i[f] : i[f].replace(Fs, "-$1").toLowerCase());
  if (this.tfm) {
    for (d in this.tfm)
      o[d] = this.tfm[d];
    o.svg && (o.renderTransform(), l.setAttribute("data-svg-origin", this.svgo || "")), f = Hs(), (!f || !f.isStart) && !r[Pe] && (Z5(r), o.zOrigin && r[Gt] && (r[Gt] += " " + o.zOrigin + "px", o.zOrigin = 0, o.renderTransform()), o.uncache = 1);
  }
}, J5 = function(i, l) {
  var r = {
    target: i,
    props: [],
    revert: P7,
    save: W7
  };
  return i._gsap || Xt.core.getCache(i), l && i.style && i.nodeType && l.split(",").forEach(function(o) {
    return r.save(o);
  }), r;
}, I5, gs = function(i, l) {
  var r = Xn.createElementNS ? Xn.createElementNS((l || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), i) : Xn.createElement(i);
  return r && r.style ? r : Xn.createElement(i);
}, ca = function s(i, l, r) {
  var o = getComputedStyle(i);
  return o[l] || o.getPropertyValue(l.replace(Fs, "-$1").toLowerCase()) || o.getPropertyValue(l) || !r && s(i, Hl(l) || l, 1) || "";
}, Ld = "O,Moz,ms,Ms,Webkit".split(","), Hl = function(i, l, r) {
  var o = l || Ei, f = o.style, d = 5;
  if (i in f && !r)
    return i;
  for (i = i.charAt(0).toUpperCase() + i.substr(1); d-- && !(Ld[d] + i in f); )
    ;
  return d < 0 ? null : (d === 3 ? "ms" : d >= 0 ? Ld[d] : "") + i;
}, ys = function() {
  H7() && window.document && (Md = window, Xn = Md.document, Dl = Xn.documentElement, Ei = gs("div") || {
    style: {}
  }, gs("div"), Pe = Hl(Pe), Gt = Pe + "Origin", Ei.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", I5 = !!Hl("perspective"), Hs = Xt.core.reverting, ks = 1);
}, jd = function(i) {
  var l = i.ownerSVGElement, r = gs("svg", l && l.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), o = i.cloneNode(!0), f;
  o.style.display = "block", r.appendChild(o), Dl.appendChild(r);
  try {
    f = o.getBBox();
  } catch {
  }
  return r.removeChild(o), Dl.removeChild(r), f;
}, Ud = function(i, l) {
  for (var r = l.length; r--; )
    if (i.hasAttribute(l[r]))
      return i.getAttribute(l[r]);
}, $5 = function(i) {
  var l, r;
  try {
    l = i.getBBox();
  } catch {
    l = jd(i), r = 1;
  }
  return l && (l.width || l.height) || r || (l = jd(i)), l && !l.width && !l.x && !l.y ? {
    x: +Ud(i, ["x", "cx", "x1"]) || 0,
    y: +Ud(i, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : l;
}, W5 = function(i) {
  return !!(i.getCTM && (!i.parentNode || i.ownerSVGElement) && $5(i));
}, $n = function(i, l) {
  if (l) {
    var r = i.style, o;
    l in gn && l !== Gt && (l = Pe), r.removeProperty ? (o = l.substr(0, 2), (o === "ms" || l.substr(0, 6) === "webkit") && (l = "-" + l), r.removeProperty(o === "--" ? l : l.replace(Fs, "-$1").toLowerCase())) : r.removeAttribute(l);
  }
}, Kn = function(i, l, r, o, f, d) {
  var h = new qt(i._pt, l, r, 0, 1, d ? K5 : X5);
  return i._pt = h, h.b = o, h.e = f, i._props.push(r), h;
}, kd = {
  deg: 1,
  rad: 1,
  turn: 1
}, e9 = {
  grid: 1,
  flex: 1
}, Wn = function s(i, l, r, o) {
  var f = parseFloat(r) || 0, d = (r + "").trim().substr((f + "").length) || "px", h = Ei.style, g = F7.test(l), y = i.tagName.toLowerCase() === "svg", p = (y ? "client" : "offset") + (g ? "Width" : "Height"), v = 100, b = o === "px", T = o === "%", O, x, w, k;
  if (o === d || !f || kd[o] || kd[d])
    return f;
  if (d !== "px" && !b && (f = s(i, l, r, "px")), k = i.getCTM && W5(i), (T || d === "%") && (gn[l] || ~l.indexOf("adius")))
    return O = k ? i.getBBox()[g ? "width" : "height"] : i[p], lt(T ? f / O * v : f / 100 * O);
  if (h[g ? "width" : "height"] = v + (b ? d : o), x = o !== "rem" && ~l.indexOf("adius") || o === "em" && i.appendChild && !y ? i : i.parentNode, k && (x = (i.ownerSVGElement || {}).parentNode), (!x || x === Xn || !x.appendChild) && (x = Xn.body), w = x._gsap, w && T && w.width && g && w.time === ua.time && !w.uncache)
    return lt(f / w.width * v);
  if (T && (l === "height" || l === "width")) {
    var j = i.style[l];
    i.style[l] = v + o, O = i[p], j ? i.style[l] = j : $n(i, l);
  } else
    (T || d === "%") && !e9[ca(x, "display")] && (h.position = ca(i, "position")), x === i && (h.position = "static"), x.appendChild(Ei), O = Ei[p], x.removeChild(Ei), h.position = "absolute";
  return g && T && (w = Bi(x), w.time = ua.time, w.width = x[p]), lt(b ? O * f / v : O && f ? v / O * f : 0);
}, hn = function(i, l, r, o) {
  var f;
  return ks || ys(), l in Za && l !== "transform" && (l = Za[l], ~l.indexOf(",") && (l = l.split(",")[0])), gn[l] && l !== "transform" ? (f = tr(i, o), f = l !== "transformOrigin" ? f[l] : f.svg ? f.origin : $0(ca(i, Gt)) + " " + f.zOrigin + "px") : (f = i.style[l], (!f || f === "auto" || o || ~(f + "").indexOf("calc(")) && (f = I0[l] && I0[l](i, l, r) || ca(i, l) || y5(i, l) || (l === "opacity" ? 1 : 0))), r && !~(f + "").trim().indexOf(" ") ? Wn(i, l, f, r) + r : f;
}, t9 = function(i, l, r, o) {
  if (!r || r === "none") {
    var f = Hl(l, i, 1), d = f && ca(i, f, 1);
    d && d !== r ? (l = f, r = d) : l === "borderColor" && (r = ca(i, "borderTopColor"));
  }
  var h = new qt(this._pt, i.style, l, 0, 1, V5), g = 0, y = 0, p, v, b, T, O, x, w, k, j, Y, Q, H;
  if (h.b = r, h.e = o, r += "", o += "", o.substring(0, 6) === "var(--" && (o = ca(i, o.substring(4, o.indexOf(")")))), o === "auto" && (x = i.style[l], i.style[l] = o, o = ca(i, l) || o, x ? i.style[l] = x : $n(i, l)), p = [r, o], j5(p), r = p[0], o = p[1], b = r.match(Ol) || [], H = o.match(Ol) || [], H.length) {
    for (; v = Ol.exec(o); )
      w = v[0], j = o.substring(g, v.index), O ? O = (O + 1) % 5 : (j.substr(-5) === "rgba(" || j.substr(-5) === "hsla(") && (O = 1), w !== (x = b[y++] || "") && (T = parseFloat(x) || 0, Q = x.substr((T + "").length), w.charAt(1) === "=" && (w = Ml(T, w) + Q), k = parseFloat(w), Y = w.substr((k + "").length), g = Ol.lastIndex - Y.length, Y || (Y = Y || oa.units[l] || Q, g === o.length && (o += Y, h.e += Y)), Q !== Y && (T = Wn(i, l, x, Y) || 0), h._pt = {
        _next: h._pt,
        p: j || y === 1 ? j : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: T,
        c: k - T,
        m: O && O < 4 || l === "zIndex" ? Math.round : 0
      });
    h.c = g < o.length ? o.substring(g, o.length) : "";
  } else
    h.r = l === "display" && o === "none" ? K5 : X5;
  return d5.test(o) && (h.e = 0), this._pt = h, h;
}, Hd = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, a9 = function(i) {
  var l = i.split(" "), r = l[0], o = l[1] || "50%";
  return (r === "top" || r === "bottom" || o === "left" || o === "right") && (i = r, r = o, o = i), l[0] = Hd[r] || r, l[1] = Hd[o] || o, l.join(" ");
}, n9 = function(i, l) {
  if (l.tween && l.tween._time === l.tween._dur) {
    var r = l.t, o = r.style, f = l.u, d = r._gsap, h, g, y;
    if (f === "all" || f === !0)
      o.cssText = "", g = 1;
    else
      for (f = f.split(","), y = f.length; --y > -1; )
        h = f[y], gn[h] && (g = 1, h = h === "transformOrigin" ? Gt : Pe), $n(r, h);
    g && ($n(r, Pe), d && (d.svg && r.removeAttribute("transform"), o.scale = o.rotate = o.translate = "none", tr(r, 1), d.uncache = 1, Z5(o)));
  }
}, I0 = {
  clearProps: function(i, l, r, o, f) {
    if (f.data !== "isFromStart") {
      var d = i._pt = new qt(i._pt, l, r, 0, 0, n9);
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
}, er = [1, 0, 0, 1, 0, 0], P5 = {}, em = function(i) {
  return i === "matrix(1, 0, 0, 1, 0, 0)" || i === "none" || !i;
}, Fd = function(i) {
  var l = ca(i, Pe);
  return em(l) ? er : l.substr(7).match(f5).map(lt);
}, Ys = function(i, l) {
  var r = i._gsap || Bi(i), o = i.style, f = Fd(i), d, h, g, y;
  return r.svg && i.getAttribute("transform") ? (g = i.transform.baseVal.consolidate().matrix, f = [g.a, g.b, g.c, g.d, g.e, g.f], f.join(",") === "1,0,0,1,0,0" ? er : f) : (f === er && !i.offsetParent && i !== Dl && !r.svg && (g = o.display, o.display = "block", d = i.parentNode, (!d || !i.offsetParent && !i.getBoundingClientRect().width) && (y = 1, h = i.nextElementSibling, Dl.appendChild(i)), f = Fd(i), g ? o.display = g : $n(i, "display"), y && (h ? d.insertBefore(i, h) : d ? d.appendChild(i) : Dl.removeChild(i))), l && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, vs = function(i, l, r, o, f, d) {
  var h = i._gsap, g = f || Ys(i, !0), y = h.xOrigin || 0, p = h.yOrigin || 0, v = h.xOffset || 0, b = h.yOffset || 0, T = g[0], O = g[1], x = g[2], w = g[3], k = g[4], j = g[5], Y = l.split(" "), Q = parseFloat(Y[0]) || 0, H = parseFloat(Y[1]) || 0, Z, U, G, X;
  r ? g !== er && (U = T * w - O * x) && (G = Q * (w / U) + H * (-x / U) + (x * j - w * k) / U, X = Q * (-O / U) + H * (T / U) - (T * j - O * k) / U, Q = G, H = X) : (Z = $5(i), Q = Z.x + (~Y[0].indexOf("%") ? Q / 100 * Z.width : Q), H = Z.y + (~(Y[1] || Y[0]).indexOf("%") ? H / 100 * Z.height : H)), o || o !== !1 && h.smooth ? (k = Q - y, j = H - p, h.xOffset = v + (k * T + j * x) - k, h.yOffset = b + (k * O + j * w) - j) : h.xOffset = h.yOffset = 0, h.xOrigin = Q, h.yOrigin = H, h.smooth = !!o, h.origin = l, h.originIsAbsolute = !!r, i.style[Gt] = "0px 0px", d && (Kn(d, h, "xOrigin", y, Q), Kn(d, h, "yOrigin", p, H), Kn(d, h, "xOffset", v, h.xOffset), Kn(d, h, "yOffset", b, h.yOffset)), i.setAttribute("data-svg-origin", Q + " " + H);
}, tr = function(i, l) {
  var r = i._gsap || new k5(i);
  if ("x" in r && !l && !r.uncache)
    return r;
  var o = i.style, f = r.scaleX < 0, d = "px", h = "deg", g = getComputedStyle(i), y = ca(i, Gt) || "0", p, v, b, T, O, x, w, k, j, Y, Q, H, Z, U, G, X, P, ye, fe, $, _e, ge, N, F, J, se, le, Ve, Ee, ft, z, K;
  return p = v = b = x = w = k = j = Y = Q = 0, T = O = 1, r.svg = !!(i.getCTM && W5(i)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (o[Pe] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[Pe] !== "none" ? g[Pe] : "")), o.scale = o.rotate = o.translate = "none"), U = Ys(i, r.svg), r.svg && (r.uncache ? (J = i.getBBox(), y = r.xOrigin - J.x + "px " + (r.yOrigin - J.y) + "px", F = "") : F = !l && i.getAttribute("data-svg-origin"), vs(i, F || y, !!F || r.originIsAbsolute, r.smooth !== !1, U)), H = r.xOrigin || 0, Z = r.yOrigin || 0, U !== er && (ye = U[0], fe = U[1], $ = U[2], _e = U[3], p = ge = U[4], v = N = U[5], U.length === 6 ? (T = Math.sqrt(ye * ye + fe * fe), O = Math.sqrt(_e * _e + $ * $), x = ye || fe ? El(fe, ye) * wi : 0, j = $ || _e ? El($, _e) * wi + x : 0, j && (O *= Math.abs(Math.cos(j * Nl))), r.svg && (p -= H - (H * ye + Z * $), v -= Z - (H * fe + Z * _e))) : (K = U[6], ft = U[7], le = U[8], Ve = U[9], Ee = U[10], z = U[11], p = U[12], v = U[13], b = U[14], G = El(K, Ee), w = G * wi, G && (X = Math.cos(-G), P = Math.sin(-G), F = ge * X + le * P, J = N * X + Ve * P, se = K * X + Ee * P, le = ge * -P + le * X, Ve = N * -P + Ve * X, Ee = K * -P + Ee * X, z = ft * -P + z * X, ge = F, N = J, K = se), G = El(-$, Ee), k = G * wi, G && (X = Math.cos(-G), P = Math.sin(-G), F = ye * X - le * P, J = fe * X - Ve * P, se = $ * X - Ee * P, z = _e * P + z * X, ye = F, fe = J, $ = se), G = El(fe, ye), x = G * wi, G && (X = Math.cos(G), P = Math.sin(G), F = ye * X + fe * P, J = ge * X + N * P, fe = fe * X - ye * P, N = N * X - ge * P, ye = F, ge = J), w && Math.abs(w) + Math.abs(x) > 359.9 && (w = x = 0, k = 180 - k), T = lt(Math.sqrt(ye * ye + fe * fe + $ * $)), O = lt(Math.sqrt(N * N + K * K)), G = El(ge, N), j = Math.abs(G) > 2e-4 ? G * wi : 0, Q = z ? 1 / (z < 0 ? -z : z) : 0), r.svg && (F = i.getAttribute("transform"), r.forceCSS = i.setAttribute("transform", "") || !em(ca(i, Pe)), F && i.setAttribute("transform", F))), Math.abs(j) > 90 && Math.abs(j) < 270 && (f ? (T *= -1, j += x <= 0 ? 180 : -180, x += x <= 0 ? 180 : -180) : (O *= -1, j += j <= 0 ? 180 : -180)), l = l || r.uncache, r.x = p - ((r.xPercent = p && (!l && r.xPercent || (Math.round(i.offsetWidth / 2) === Math.round(-p) ? -50 : 0))) ? i.offsetWidth * r.xPercent / 100 : 0) + d, r.y = v - ((r.yPercent = v && (!l && r.yPercent || (Math.round(i.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? i.offsetHeight * r.yPercent / 100 : 0) + d, r.z = b + d, r.scaleX = lt(T), r.scaleY = lt(O), r.rotation = lt(x) + h, r.rotationX = lt(w) + h, r.rotationY = lt(k) + h, r.skewX = j + h, r.skewY = Y + h, r.transformPerspective = Q + d, (r.zOrigin = parseFloat(y.split(" ")[2]) || !l && r.zOrigin || 0) && (o[Gt] = $0(y)), r.xOffset = r.yOffset = 0, r.force3D = oa.force3D, r.renderTransform = r.svg ? l9 : I5 ? tm : i9, r.uncache = 0, r;
}, $0 = function(i) {
  return (i = i.split(" "))[0] + " " + i[1];
}, P1 = function(i, l, r) {
  var o = Bt(l);
  return lt(parseFloat(l) + parseFloat(Wn(i, "x", r + "px", o))) + o;
}, i9 = function(i, l) {
  l.z = "0px", l.rotationY = l.rotationX = "0deg", l.force3D = 0, tm(i, l);
}, Si = "0deg", Lu = "0px", Ti = ") ", tm = function(i, l) {
  var r = l || this, o = r.xPercent, f = r.yPercent, d = r.x, h = r.y, g = r.z, y = r.rotation, p = r.rotationY, v = r.rotationX, b = r.skewX, T = r.skewY, O = r.scaleX, x = r.scaleY, w = r.transformPerspective, k = r.force3D, j = r.target, Y = r.zOrigin, Q = "", H = k === "auto" && i && i !== 1 || k === !0;
  if (Y && (v !== Si || p !== Si)) {
    var Z = parseFloat(p) * Nl, U = Math.sin(Z), G = Math.cos(Z), X;
    Z = parseFloat(v) * Nl, X = Math.cos(Z), d = P1(j, d, U * X * -Y), h = P1(j, h, -Math.sin(Z) * -Y), g = P1(j, g, G * X * -Y + Y);
  }
  w !== Lu && (Q += "perspective(" + w + Ti), (o || f) && (Q += "translate(" + o + "%, " + f + "%) "), (H || d !== Lu || h !== Lu || g !== Lu) && (Q += g !== Lu || H ? "translate3d(" + d + ", " + h + ", " + g + ") " : "translate(" + d + ", " + h + Ti), y !== Si && (Q += "rotate(" + y + Ti), p !== Si && (Q += "rotateY(" + p + Ti), v !== Si && (Q += "rotateX(" + v + Ti), (b !== Si || T !== Si) && (Q += "skew(" + b + ", " + T + Ti), (O !== 1 || x !== 1) && (Q += "scale(" + O + ", " + x + Ti), j.style[Pe] = Q || "translate(0, 0)";
}, l9 = function(i, l) {
  var r = l || this, o = r.xPercent, f = r.yPercent, d = r.x, h = r.y, g = r.rotation, y = r.skewX, p = r.skewY, v = r.scaleX, b = r.scaleY, T = r.target, O = r.xOrigin, x = r.yOrigin, w = r.xOffset, k = r.yOffset, j = r.forceCSS, Y = parseFloat(d), Q = parseFloat(h), H, Z, U, G, X;
  g = parseFloat(g), y = parseFloat(y), p = parseFloat(p), p && (p = parseFloat(p), y += p, g += p), g || y ? (g *= Nl, y *= Nl, H = Math.cos(g) * v, Z = Math.sin(g) * v, U = Math.sin(g - y) * -b, G = Math.cos(g - y) * b, y && (p *= Nl, X = Math.tan(y - p), X = Math.sqrt(1 + X * X), U *= X, G *= X, p && (X = Math.tan(p), X = Math.sqrt(1 + X * X), H *= X, Z *= X)), H = lt(H), Z = lt(Z), U = lt(U), G = lt(G)) : (H = v, G = b, Z = U = 0), (Y && !~(d + "").indexOf("px") || Q && !~(h + "").indexOf("px")) && (Y = Wn(T, "x", d, "px"), Q = Wn(T, "y", h, "px")), (O || x || w || k) && (Y = lt(Y + O - (O * H + x * U) + w), Q = lt(Q + x - (O * Z + x * G) + k)), (o || f) && (X = T.getBBox(), Y = lt(Y + o / 100 * X.width), Q = lt(Q + f / 100 * X.height)), X = "matrix(" + H + "," + Z + "," + U + "," + G + "," + Y + "," + Q + ")", T.setAttribute("transform", X), j && (T.style[Pe] = X);
}, u9 = function(i, l, r, o, f) {
  var d = 360, h = vt(f), g = parseFloat(f) * (h && ~f.indexOf("rad") ? wi : 1), y = g - o, p = o + y + "deg", v, b;
  return h && (v = f.split("_")[1], v === "short" && (y %= d, y !== y % (d / 2) && (y += y < 0 ? d : -d)), v === "cw" && y < 0 ? y = (y + d * Nd) % d - ~~(y / d) * d : v === "ccw" && y > 0 && (y = (y - d * Nd) % d - ~~(y / d) * d)), i._pt = b = new qt(i._pt, l, r, o, y, Q7), b.e = p, b.u = "deg", i._props.push(r), b;
}, Yd = function(i, l) {
  for (var r in l)
    i[r] = l[r];
  return i;
}, r9 = function(i, l, r) {
  var o = Yd({}, r._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", d = r.style, h, g, y, p, v, b, T, O;
  o.svg ? (y = r.getAttribute("transform"), r.setAttribute("transform", ""), d[Pe] = l, h = tr(r, 1), $n(r, Pe), r.setAttribute("transform", y)) : (y = getComputedStyle(r)[Pe], d[Pe] = l, h = tr(r, 1), d[Pe] = y);
  for (g in gn)
    y = o[g], p = h[g], y !== p && f.indexOf(g) < 0 && (T = Bt(y), O = Bt(p), v = T !== O ? Wn(r, g, y, O) : parseFloat(y), b = parseFloat(p), i._pt = new qt(i._pt, h, g, v, b - v, ps), i._pt.u = O || 0, i._props.push(g));
  Yd(h, o);
};
Vt("padding,margin,Width,Radius", function(s, i) {
  var l = "Top", r = "Right", o = "Bottom", f = "Left", d = (i < 3 ? [l, r, o, f] : [l + f, l + r, o + r, o + f]).map(function(h) {
    return i < 2 ? s + h : "border" + h + s;
  });
  I0[i > 1 ? "border" + s : s] = function(h, g, y, p, v) {
    var b, T;
    if (arguments.length < 4)
      return b = d.map(function(O) {
        return hn(h, O, y);
      }), T = b.join(" "), T.split(b[0]).length === 5 ? b[0] : T;
    b = (p + "").split(" "), T = {}, d.forEach(function(O, x) {
      return T[O] = b[x] = b[x] || b[(x - 1) / 2 | 0];
    }), h.init(g, T, v);
  };
});
var am = {
  name: "css",
  register: ys,
  targetTest: function(i) {
    return i.style && i.nodeType;
  },
  init: function(i, l, r, o, f) {
    var d = this._props, h = i.style, g = r.vars.startAt, y, p, v, b, T, O, x, w, k, j, Y, Q, H, Z, U, G, X;
    ks || ys(), this.styles = this.styles || J5(i), G = this.styles.props, this.tween = r;
    for (x in l)
      if (x !== "autoRound" && (p = l[x], !(la[x] && H5(x, l, r, o, i, f)))) {
        if (T = typeof p, O = I0[x], T === "function" && (p = p.call(r, o, i, f), T = typeof p), T === "string" && ~p.indexOf("random(") && (p = Iu(p)), O)
          O(this, i, x, p, r) && (U = 1);
        else if (x.substr(0, 2) === "--")
          y = (getComputedStyle(i).getPropertyValue(x) + "").trim(), p += "", Jn.lastIndex = 0, Jn.test(y) || (w = Bt(y), k = Bt(p), k ? w !== k && (y = Wn(i, x, y, k) + k) : w && (p += w)), this.add(h, "setProperty", y, p, o, f, 0, 0, x), d.push(x), G.push(x, 0, h[x]);
        else if (T !== "undefined") {
          if (g && x in g ? (y = typeof g[x] == "function" ? g[x].call(r, o, i, f) : g[x], vt(y) && ~y.indexOf("random(") && (y = Iu(y)), Bt(y + "") || y === "auto" || (y += oa.units[x] || Bt(hn(i, x)) || ""), (y + "").charAt(1) === "=" && (y = hn(i, x))) : y = hn(i, x), b = parseFloat(y), j = T === "string" && p.charAt(1) === "=" && p.substr(0, 2), j && (p = p.substr(2)), v = parseFloat(p), x in Za && (x === "autoAlpha" && (b === 1 && hn(i, "visibility") === "hidden" && v && (b = 0), G.push("visibility", 0, h.visibility), Kn(this, h, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), x !== "scale" && x !== "transform" && (x = Za[x], ~x.indexOf(",") && (x = x.split(",")[0]))), Y = x in gn, Y) {
            if (this.styles.save(x), X = p, T === "string" && p.substring(0, 6) === "var(--") {
              if (p = ca(i, p.substring(4, p.indexOf(")"))), p.substring(0, 5) === "calc(") {
                var P = i.style.perspective;
                i.style.perspective = p, p = ca(i, "perspective"), P ? i.style.perspective = P : $n(i, "perspective");
              }
              v = parseFloat(p);
            }
            if (Q || (H = i._gsap, H.renderTransform && !l.parseTransform || tr(i, l.parseTransform), Z = l.smoothOrigin !== !1 && H.smooth, Q = this._pt = new qt(this._pt, h, Pe, 0, 1, H.renderTransform, H, 0, -1), Q.dep = 1), x === "scale")
              this._pt = new qt(this._pt, H, "scaleY", H.scaleY, (j ? Ml(H.scaleY, j + v) : v) - H.scaleY || 0, ps), this._pt.u = 0, d.push("scaleY", x), x += "X";
            else if (x === "transformOrigin") {
              G.push(Gt, 0, h[Gt]), p = a9(p), H.svg ? vs(i, p, 0, Z, 0, this) : (k = parseFloat(p.split(" ")[2]) || 0, k !== H.zOrigin && Kn(this, H, "zOrigin", H.zOrigin, k), Kn(this, h, x, $0(y), $0(p)));
              continue;
            } else if (x === "svgOrigin") {
              vs(i, p, 1, Z, 0, this);
              continue;
            } else if (x in P5) {
              u9(this, H, x, b, j ? Ml(b, j + p) : p);
              continue;
            } else if (x === "smoothOrigin") {
              Kn(this, H, "smooth", H.smooth, p);
              continue;
            } else if (x === "force3D") {
              H[x] = p;
              continue;
            } else if (x === "transform") {
              r9(this, p, i);
              continue;
            }
          } else x in h || (x = Hl(x) || x);
          if (Y || (v || v === 0) && (b || b === 0) && !Y7.test(p) && x in h)
            w = (y + "").substr((b + "").length), v || (v = 0), k = Bt(p) || (x in oa.units ? oa.units[x] : w), w !== k && (b = Wn(i, x, y, k)), this._pt = new qt(this._pt, Y ? H : h, x, b, (j ? Ml(b, j + v) : v) - b, !Y && (k === "px" || x === "zIndex") && l.autoRound !== !1 ? G7 : ps), this._pt.u = k || 0, Y && X !== p ? (this._pt.b = y, this._pt.e = X, this._pt.r = q7) : w !== k && k !== "%" && (this._pt.b = y, this._pt.r = V7);
          else if (x in h)
            t9.call(this, i, x, y, j ? j + p : p);
          else if (x in i)
            this.add(i, x, y || i[x], j ? j + p : p, o, f);
          else if (x !== "parseTransform") {
            Es(x, p);
            continue;
          }
          Y || (x in h ? G.push(x, 0, h[x]) : typeof i[x] == "function" ? G.push(x, 2, i[x]()) : G.push(x, 1, y || i[x])), d.push(x);
        }
      }
    U && q5(this);
  },
  render: function(i, l) {
    if (l.tween._time || !Hs())
      for (var r = l._pt; r; )
        r.r(i, r.d), r = r._next;
    else
      l.styles.revert();
  },
  get: hn,
  aliases: Za,
  getSetter: function(i, l, r) {
    var o = Za[l];
    return o && o.indexOf(",") < 0 && (l = o), l in gn && l !== Gt && (i._gsap.x || hn(i, "x")) ? r && Dd === r ? l === "scale" ? J7 : Z7 : (Dd = r || {}) && (l === "scale" ? I7 : $7) : i.style && !zs(i.style[l]) ? X7 : ~l.indexOf("-") ? K7 : js(i, l);
  },
  core: {
    _removeProperty: $n,
    _getMatrix: Ys
  }
};
Xt.utils.checkPrefix = Hl;
Xt.core.getStyleSaver = J5;
(function(s, i, l, r) {
  var o = Vt(s + "," + i + "," + l, function(f) {
    gn[f] = 1;
  });
  Vt(i, function(f) {
    oa.units[f] = "deg", P5[f] = 1;
  }), Za[o[13]] = s + "," + i, Vt(r, function(f) {
    var d = f.split(":");
    Za[d[1]] = o[d[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Vt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(s) {
  oa.units[s] = "px";
});
Xt.registerPlugin(am);
var Q0 = Xt.registerPlugin(am) || Xt;
Q0.core.Tween;
function _s() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const nm = {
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
}, ju = Object.fromEntries(
  nm.sounds.map((s) => [s.id, s])
);
let At = null, Xu = null, Fu = !0;
function c9() {
  if (typeof window > "u") return null;
  if (!At) {
    const s = window.AudioContext || window.webkitAudioContext;
    if (s) {
      At = new s();
      const i = At.createDynamicsCompressor();
      i.threshold.setValueAtTime(-10, At.currentTime), i.knee.setValueAtTime(8, At.currentTime), i.ratio.setValueAtTime(4, At.currentTime), i.attack.setValueAtTime(3e-3, At.currentTime), i.release.setValueAtTime(0.2, At.currentTime), i.connect(At.destination), Xu = At.createGain(), Xu.gain.setValueAtTime(Fu ? 0 : 0.8, At.currentTime), Xu.connect(i);
    }
  }
  return At && At.state === "suspended" && At.resume().catch(() => {
  }), At;
}
function Qd(s) {
  return Fu = s, Xu && At && Xu.gain.setValueAtTime(Fu ? 0 : 0.8, At.currentTime), Fu || c9(), Fu;
}
const Vd = "modern_flash_sound_muted";
class o9 {
  constructor() {
    Ta(this, "audioCtx", null);
    Ta(this, "masterGain", null);
    Ta(this, "compressor", null);
    Ta(this, "bufferCache", /* @__PURE__ */ new Map());
    Ta(this, "pendingFetches", /* @__PURE__ */ new Map());
    Ta(this, "activeInstances", /* @__PURE__ */ new Set());
    Ta(this, "categoryGains", /* @__PURE__ */ new Map());
    Ta(this, "masterVolume", 0.8);
    Ta(this, "basePath", "");
    Ta(this, "muted", !1);
    Ta(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(Vd) === "true" && (this.muted = !0, Qd(!0));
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
    const l = ju[i];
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
    const l = Object.keys(ju).filter(
      (r) => ju[r].category === i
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
    const f = ju[i], d = this.getCategoryGain(f.category);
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
    if (this.muted = i, Qd(i), typeof window < "u")
      try {
        window.localStorage.setItem(Vd, String(i));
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
    return nm;
  }
  getCatalog() {
    return ju;
  }
}
const s9 = new o9();
function qd(s, i) {
  return s9.play(s, i);
}
var f9 = r5(), es = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var Gd;
function d9() {
  return Gd || (Gd = 1, (function(s) {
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
      s.exports ? (l.default = l, s.exports = l) : window.classNames = l;
    })();
  })(es)), es.exports;
}
var m9 = d9();
const im = /* @__PURE__ */ Cs(m9);
var N0 = { exports: {} }, L0 = { exports: {} }, ts, Xd;
function h9() {
  if (Xd) return ts;
  Xd = 1;
  var s = 1e3, i = s * 60, l = i * 60, r = l * 24, o = r * 365.25;
  ts = function(y, p) {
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
            return v * s;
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
    return y >= r ? Math.round(y / r) + "d" : y >= l ? Math.round(y / l) + "h" : y >= i ? Math.round(y / i) + "m" : y >= s ? Math.round(y / s) + "s" : y + "ms";
  }
  function h(y) {
    return g(y, r, "day") || g(y, l, "hour") || g(y, i, "minute") || g(y, s, "second") || y + " ms";
  }
  function g(y, p, v) {
    if (!(y < p))
      return y < p * 1.5 ? Math.floor(y / p) + " " + v : Math.ceil(y / p) + " " + v + "s";
  }
  return ts;
}
var Kd;
function p9() {
  return Kd || (Kd = 1, (function(s, i) {
    i = s.exports = o.debug = o.default = o, i.coerce = g, i.disable = d, i.enable = f, i.enabled = h, i.humanize = h9(), i.names = [], i.skips = [], i.formatters = {};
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
          for (var O = new Array(arguments.length), x = 0; x < O.length; x++)
            O[x] = arguments[x];
          O[0] = i.coerce(O[0]), typeof O[0] != "string" && O.unshift("%O");
          var w = 0;
          O[0] = O[0].replace(/%([a-zA-Z%])/g, function(j, Y) {
            if (j === "%%") return j;
            w++;
            var Q = i.formatters[Y];
            if (typeof Q == "function") {
              var H = O[w];
              j = Q.call(v, H), O.splice(w, 1), w--;
            }
            return j;
          }), i.formatArgs.call(v, O);
          var k = p.log || i.log || console.log.bind(console);
          k.apply(v, O);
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
  })(L0, L0.exports)), L0.exports;
}
var Zd;
function g9() {
  return Zd || (Zd = 1, (function(s, i) {
    i = s.exports = p9(), i.log = o, i.formatArgs = r, i.save = f, i.load = d, i.useColors = l, i.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : h(), i.colors = [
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
  })(N0, N0.exports)), N0.exports;
}
var as, Jd;
function y9() {
  if (Jd) return as;
  Jd = 1;
  var s = g9()("jsonp");
  as = r;
  var i = 0;
  function l() {
  }
  function r(o, f, d) {
    typeof f == "function" && (d = f, f = {}), f || (f = {});
    var h = f.prefix || "__jp", g = f.name || h + i++, y = f.param || "callback", p = f.timeout != null ? f.timeout : 6e4, v = encodeURIComponent, b = document.getElementsByTagName("script")[0] || document.head, T, O;
    p && (O = setTimeout(function() {
      x(), d && d(new Error("Timeout"));
    }, p));
    function x() {
      T.parentNode && T.parentNode.removeChild(T), window[g] = l, O && clearTimeout(O);
    }
    function w() {
      window[g] && x();
    }
    return window[g] = function(k) {
      s("jsonp got", k), x(), d && d(null, k);
    }, o += (~o.indexOf("?") ? "&" : "?") + y + "=" + v(g), o = o.replace("?&", "?"), s('jsonp req "%s"', o), T = document.createElement("script"), T.src = o, b.parentNode.insertBefore(T, b), w;
  }
  return as;
}
var v9 = y9();
const Ni = /* @__PURE__ */ Cs(v9);
var _9 = Object.defineProperty, b9 = Object.defineProperties, x9 = Object.getOwnPropertyDescriptors, W0 = Object.getOwnPropertySymbols, lm = Object.prototype.hasOwnProperty, um = Object.prototype.propertyIsEnumerable, Id = (s, i, l) => i in s ? _9(s, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : s[i] = l, oe = (s, i) => {
  for (var l in i || (i = {}))
    lm.call(i, l) && Id(s, l, i[l]);
  if (W0)
    for (var l of W0(i))
      um.call(i, l) && Id(s, l, i[l]);
  return s;
}, pe = (s, i) => b9(s, x9(i)), He = (s, i) => {
  var l = {};
  for (var r in s)
    lm.call(s, r) && i.indexOf(r) < 0 && (l[r] = s[r]);
  if (s != null && W0)
    for (var r of W0(s))
      i.indexOf(r) < 0 && um.call(s, r) && (l[r] = s[r]);
  return l;
};
function C9(s, i) {
  return I.Children.map(s, (l) => !I.isValidElement(l) || l.props.fill !== void 0 ? l : I.cloneElement(l, { fill: i }));
}
function nt(s) {
  var i = s, {
    bgStyle: l = {},
    borderRadius: r = 0,
    children: o,
    color: f,
    iconFillColor: d = "white",
    round: h = !1,
    size: g = 64
  } = i, y = He(i, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const p = C9(o, d);
  return /* @__PURE__ */ C.jsxs("svg", pe(oe({ viewBox: "0 0 64 64", width: g, height: g }, y), { children: [
    h ? /* @__PURE__ */ C.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: l }) : /* @__PURE__ */ C.jsx(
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
function S9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#1185FE" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class T9 extends Error {
  constructor(i) {
    super(i), this.name = "AssertionError";
  }
}
function Xe(s, i) {
  if (!s)
    throw new T9(i);
}
function Fe(s) {
  const i = Object.entries(s).filter(([, l]) => l != null).map(([l, r]) => `${encodeURIComponent(l)}=${encodeURIComponent(String(r))}`);
  return i.length > 0 ? `?${i.join("&")}` : "";
}
const z9 = {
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
}, A9 = (s) => !!s && (typeof s == "object" || typeof s == "function") && "then" in s && typeof s.then == "function", w9 = (s, i) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - s / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - i / 2
}), E9 = (s, i) => ({
  top: (window.screen.height - i) / 2,
  left: (window.screen.width - s) / 2
});
function B9(s) {
  var i;
  const l = I.Children.toArray(s);
  if (l.length !== 1)
    return;
  const [r] = l;
  if (I.isValidElement(r))
    return r.props.round ? "50%" : (i = r.props.borderRadius) != null ? i : 0;
}
function rm(s) {
  return I.Children.toArray(s).some((i) => typeof i == "string" ? i.trim().length > 0 : typeof i == "number" ? !0 : I.isValidElement(i) ? rm(i.props.children) : !1);
}
function O9(s, i, l) {
  var r = i, { height: o, width: f } = r, d = He(r, ["height", "width"]);
  const h = oe({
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
    s,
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
function Je(s) {
  var i = s, {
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
    onShareWindowClose: O,
    openShareDialogOnClick: x = !0,
    opts: w,
    resetButtonStyle: k = !0,
    style: j,
    title: Y,
    type: Q = "button",
    url: H,
    windowHeight: Z = 400,
    windowPosition: U = "windowCenter",
    windowWidth: G = 550
  } = i, X = He(i, [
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
  const P = B9(f), ye = !l && !r && !rm(f) ? z9[b] : void 0, fe = async (ge) => {
    if (h)
      return;
    const N = v(H, w);
    if (ge.preventDefault(), o) {
      const F = o();
      A9(F) && await F;
    }
    if (x) {
      const F = oe({
        height: Z,
        width: G
      }, U === "windowCenter" ? w9(G, Z) : E9(G, Z));
      O9(N, F, O);
    }
    T && T(ge, N);
  }, $ = im(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!h,
      disabled: !!h
    },
    d
  ), _e = oe(oe(k ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: P,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, j), h && g);
  return /* @__PURE__ */ C.jsx(
    "button",
    pe(oe({}, X), {
      "aria-label": l || ye,
      "aria-labelledby": r,
      className: $,
      disabled: h,
      onClick: fe,
      ref: y,
      style: _e,
      title: p,
      type: Q,
      children: f
    })
  );
}
function R9(s, { title: i, separator: l }) {
  return Xe(s, "bluesky.url"), "https://bsky.app/intent/compose" + Fe({
    text: i ? i + l + s : s
  });
}
const cm = I.forwardRef(
  (s, i) => {
    var l = s, { separator: r, title: o } = l, f = He(l, ["separator", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "bluesky",
        networkLink: R9,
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
cm.displayName = "BlueskyShareButton";
function M9(s, { subject: i, body: l, separator: r }) {
  return "mailto:" + Fe({ subject: i, body: l ? l + r + s : s });
}
const D9 = I.forwardRef(
  (s, i) => {
    var l = s, { body: r, separator: o, subject: f } = l, d = He(l, ["body", "separator", "subject"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, d), {
        forwardedRef: i,
        networkName: "email",
        networkLink: M9,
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
D9.displayName = "EmailShareButton";
function N9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#0866FF" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function L9(s, { appId: i, redirectUri: l, to: r }) {
  return "https://www.facebook.com/dialog/send" + Fe({
    link: s,
    redirect_uri: l || s,
    app_id: i,
    to: r
  });
}
const j9 = I.forwardRef((s, i) => {
  var l = s, { appId: r, redirectUri: o, to: f } = l, d = He(l, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ C.jsx(
    Je,
    pe(oe({}, d), {
      forwardedRef: i,
      networkName: "facebookmessenger",
      networkLink: L9,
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
j9.displayName = "FacebookMessengerShareButton";
function U9(s, { hashtag: i }) {
  return Xe(s, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + Fe({ u: s, hashtag: i });
}
const om = I.forwardRef(
  (s, i) => {
    var l = s, { hashtag: r } = l, o = He(l, ["hashtag"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "facebook",
        networkLink: U9,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
om.displayName = "FacebookShareButton";
function k9() {
  const s = I.useRef(!1);
  return I.useEffect(() => (s.current = !0, () => {
    s.current = !1;
  }), []), I.useCallback(() => s.current, []);
}
function H9(s) {
  var i = s, {
    children: l = (b) => b,
    className: r,
    getCount: o,
    url: f
  } = i, d = He(i, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const h = k9(), [g, y] = I.useState(void 0), [p, v] = I.useState(!1);
  return I.useEffect(() => {
    v(!0), o(f, (b) => {
      h() && (y(b), v(!1));
    });
  }, [f]), /* @__PURE__ */ C.jsx("span", pe(oe({ className: im("react-share__ShareCount", r) }, d), { children: !p && g !== void 0 && l(g) }));
}
function Li(s) {
  const i = (l) => /* @__PURE__ */ C.jsx(H9, oe({ getCount: s }, l));
  return i.displayName = `ShareCount(${s.name})`, i;
}
function F9(s, i) {
  const l = `https://graph.facebook.com/?id=${s}&fields=og_object{engagement}`;
  Ni(l, (r, o) => {
    i(
      !r && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
Li(F9);
function Y9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#00A4DE" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function Q9(s, { title: i }) {
  return Xe(s, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${s}&title=${i}`;
}
const sm = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "hatena",
        networkLink: Q9,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
sm.displayName = "HatenaShareButton";
function V9(s, i) {
  Ni(
    "https://bookmark.hatenaapis.com/count/entry" + Fe({
      url: s
    }),
    (r, o) => {
      i(o ?? void 0);
    }
  );
}
Li(V9);
function q9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#1F1F1F" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function G9(s, { title: i, description: l }) {
  return Xe(s, "instapaper.url"), "http://www.instapaper.com/hello2" + Fe({
    url: s,
    title: i,
    description: l
  });
}
const fm = I.forwardRef(
  (s, i) => {
    var l = s, { description: r, title: o } = l, f = He(l, ["description", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "instapaper",
        networkLink: G9,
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
fm.displayName = "InstapaperShareButton";
function X9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#06C755" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function K9(s, { title: i }) {
  return Xe(s, "line.url"), "https://social-plugins.line.me/lineit/share" + Fe({
    url: s,
    text: i
  });
}
const dm = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "line",
        networkLink: K9,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
dm.displayName = "LineShareButton";
function Z9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#0077B5" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function J9(s, { title: i, summary: l, source: r }) {
  return Xe(s, "linkedin.url"), "https://linkedin.com/shareArticle" + Fe({ url: s, mini: "true", title: i, summary: l, source: r });
}
const mm = I.forwardRef(
  (s, i) => {
    var l = s, { source: r, summary: o, title: f } = l, d = He(l, ["source", "summary", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, d), {
        forwardedRef: i,
        networkName: "linkedin",
        networkLink: J9,
        opts: { title: f, summary: o, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
mm.displayName = "LinkedinShareButton";
function I9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#00B0EA" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function $9(s, { title: i, description: l }) {
  return Xe(s, "livejournal.url"), "https://www.livejournal.com/update.bml" + Fe({
    subject: i,
    event: l
  });
}
const hm = I.forwardRef(
  (s, i) => {
    var l = s, { description: r, title: o } = l, f = He(l, ["description", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "livejournal",
        networkLink: $9,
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
hm.displayName = "LivejournalShareButton";
function W9(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#005FF9" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function P9(s, { title: i, description: l, imageUrl: r }) {
  return Xe(s, "mailru.url"), "https://connect.mail.ru/share" + Fe({
    url: s,
    title: i,
    description: l,
    image_url: r
  });
}
const pm = I.forwardRef(
  (s, i) => {
    var l = s, { description: r, imageUrl: o, title: f } = l, d = He(l, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, d), {
        forwardedRef: i,
        networkName: "mailru",
        networkLink: P9,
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
pm.displayName = "MailruShareButton";
function ep(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#FF7700" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function tp(s, { title: i, description: l, image: r }) {
  return Xe(s, "ok.url"), "https://connect.ok.ru/offer" + Fe({
    url: s,
    title: i,
    description: l,
    imageUrl: r
  });
}
const gm = I.forwardRef(
  (s, i) => {
    var l = s, { description: r, image: o, title: f } = l, d = He(l, ["description", "image", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, d), {
        forwardedRef: i,
        networkName: "ok",
        networkLink: tp,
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
gm.displayName = "OKShareButton";
function ap(s, i) {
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
  }, window.OK.callbacks.push(i), Ni(
    l + Fe({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: s
    })
  );
}
Li(ap);
function np(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#E60023" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function ip(s, { media: i, description: l, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (Xe(s, "pinterest.url"), Xe(i, "pinterest.media"), "https://pinterest.com/pin/create/button/" + Fe({
    url: s,
    media: i,
    description: l
  }));
}
const ym = I.forwardRef(
  (s, i) => {
    var l = s, { description: r, media: o, pinId: f } = l, d = He(l, ["description", "media", "pinId"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, d), {
        forwardedRef: i,
        networkName: "pinterest",
        networkLink: ip,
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
ym.displayName = "PinterestShareButton";
function lp(s, i) {
  Ni(
    "https://api.pinterest.com/v1/urls/count.json" + Fe({
      url: s
    }),
    (r, o) => {
      i(o ? o.count : void 0);
    }
  );
}
Li(lp);
function up(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#EF3F56" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function rp(s, { title: i }) {
  return Xe(s, "pocket.url"), "https://getpocket.com/save" + Fe({
    url: s,
    title: i
  });
}
const vm = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "pocket",
        networkLink: rp,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
vm.displayName = "PocketShareButton";
function cp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#FF4500" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function op(s, { title: i }) {
  return Xe(s, "reddit.url"), "https://www.reddit.com/submit" + Fe({
    url: s,
    title: i
  });
}
const _m = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "reddit",
        networkLink: op,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
_m.displayName = "RedditShareButton";
function sp(s, { title: i }) {
  return Xe(s, "gab.url"), "https://gab.com/compose" + Fe({
    url: s,
    text: i
  });
}
const bm = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "gab",
        networkLink: sp,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
bm.displayName = "GabShareButton";
function fp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#00d178" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function dp(s, i) {
  const l = `https://www.reddit.com/api/info.json?limit=1&url=${s}`;
  Ni(l, { param: "jsonp" }, (r, o) => {
    i(
      !r && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
Li(dp);
function mp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#26A5E4" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function hp(s, { title: i }) {
  return Xe(s, "telegram.url"), "https://telegram.me/share/url" + Fe({
    url: s,
    text: i
  });
}
const xm = I.forwardRef(
  (s, i) => {
    var l = s, { title: r } = l, o = He(l, ["title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, o), {
        forwardedRef: i,
        networkName: "telegram",
        networkLink: hp,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
xm.displayName = "TelegramShareButton";
function pp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#000000" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function gp(s, { title: i }) {
  return Xe(s, "threads.url"), "https://threads.net/intent/post" + Fe({
    url: s,
    text: i
  });
}
const Cm = I.forwardRef(
  (s, i) => {
    var l = s, { hashtags: r, related: o, title: f, via: d } = l, h = He(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, h), {
        forwardedRef: i,
        networkName: "threads",
        networkLink: gp,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Cm.displayName = "ThreadsShareButton";
function yp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#36465D" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function vp(s, {
  title: i,
  caption: l,
  tags: r,
  posttype: o
}) {
  return Xe(s, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + Fe({
    canonicalUrl: s,
    title: i,
    caption: l,
    tags: r,
    posttype: o
  });
}
const Sm = I.forwardRef(
  (s, i) => {
    var l = s, { caption: r, posttype: o, tags: f, title: d } = l, h = He(l, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, h), {
        forwardedRef: i,
        networkName: "tumblr",
        networkLink: vp,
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
Sm.displayName = "TumblrShareButton";
function _p(s, i) {
  return Ni(
    "https://api.tumblr.com/v2/share/stats" + Fe({
      url: s
    }),
    (r, o) => {
      i(!r && o && o.response ? o.response.note_count : void 0);
    }
  );
}
Li(_p);
function bp(s, {
  title: i,
  via: l,
  hashtags: r = [],
  related: o = []
}) {
  return Xe(s, "x.url"), Xe(Array.isArray(r), "x.hashtags is not an array"), Xe(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + Fe({
    url: s,
    text: i,
    via: l,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const Tm = I.forwardRef(
  (s, i) => {
    var l = s, { hashtags: r, related: o, title: f, via: d } = l, h = He(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, h), {
        forwardedRef: i,
        networkName: "twitter",
        networkLink: bp,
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
Tm.displayName = "XShareButton";
const zm = I.forwardRef((s, i) => /* @__PURE__ */ C.jsx(Tm, pe(oe({}, s), { ref: i })));
zm.displayName = "TwitterShareButton";
function xp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#7360F2" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function Cp(s, { title: i, separator: l }) {
  return Xe(s, "viber.url"), "viber://forward" + Fe({
    text: i ? i + l + s : s
  });
}
const Am = I.forwardRef(
  (s, i) => {
    var l = s, { separator: r, title: o } = l, f = He(l, ["separator", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "viber",
        networkLink: Cp,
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
Am.displayName = "ViberShareButton";
function Sp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#0077FF" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function Tp(s, { title: i, image: l, noParse: r, noVkLinks: o }) {
  return Xe(s, "vk.url"), "https://vk.com/share.php" + Fe({
    url: s,
    title: i,
    image: l,
    noparse: r ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const wm = I.forwardRef(
  (s, i) => {
    var l = s, { image: r, noParse: o, noVkLinks: f, title: d } = l, h = He(l, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, h), {
        forwardedRef: i,
        networkName: "vk",
        networkLink: Tp,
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
wm.displayName = "VKShareButton";
function zp(s, i) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, f) => {
      var d, h;
      return (h = (d = window.VK.callbacks) == null ? void 0 : d[o]) == null ? void 0 : h.call(d, f);
    }
  }, window.VK.callbacks = [];
  const l = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(i), Ni(
    l + Fe({
      act: "count",
      index: r,
      url: s
    })
  );
}
Li(zp);
function Ap(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#E6162D" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function wp(s, { title: i, image: l }) {
  return Xe(s, "weibo.url"), "http://service.weibo.com/share/share.php" + Fe({
    url: s,
    title: i,
    pic: l
  });
}
const Em = I.forwardRef(
  (s, i) => {
    var l = s, { image: r, title: o } = l, f = He(l, ["image", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "weibo",
        networkLink: wp,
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
Em.displayName = "WeiboShareButton";
function Ep(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#25D366" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function Bp(s, { title: i, separator: l }) {
  return Xe(s, "whatsapp.url"), "https://api.whatsapp.com/send" + Fe({
    text: i ? i + l + s : s
  });
}
const Bm = I.forwardRef(
  (s, i) => {
    var l = s, { separator: r, title: o } = l, f = He(l, ["separator", "title"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "whatsapp",
        networkLink: Bp,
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
Bm.displayName = "WhatsappShareButton";
function Op(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#4526CE" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function Rp(s, { quote: i, hashtag: l }) {
  return Xe(s, "workplace.url"), "https://work.facebook.com/sharer.php" + Fe({
    u: s,
    quote: i,
    hashtag: l
  });
}
const Om = I.forwardRef(
  (s, i) => {
    var l = s, { hashtag: r, quote: o } = l, f = He(l, ["hashtag", "quote"]);
    return /* @__PURE__ */ C.jsx(
      Je,
      pe(oe({}, f), {
        forwardedRef: i,
        networkName: "workplace",
        networkLink: Rp,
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
Om.displayName = "WorkplaceShareButton";
function Mp(s) {
  return /* @__PURE__ */ C.jsx(nt, pe(oe({ color: "#000000" }, s), { children: /* @__PURE__ */ C.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const Dp = "Modern Flash", Np = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", Lp = "/modern-flash-og.png", Qs = "https://modern-flash.pro", jp = (s) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", s), () => window.removeEventListener("popstate", s)), Up = () => typeof window < "u" ? window.location.href : Qs, kp = () => Qs, Rm = [
  {
    name: "WhatsApp",
    Button: Bm,
    Icon: Ep,
    getProps: (s, i) => ({ url: s, title: i, separator: " - " })
  },
  {
    name: "Facebook",
    Button: om,
    Icon: N9,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Twitter",
    Button: zm,
    Icon: Mp,
    getProps: (s, i, l) => ({ url: s, title: `${i} - ${l}` })
  },
  {
    name: "LinkedIn",
    Button: mm,
    Icon: Z9,
    getProps: (s, i, l) => ({ url: s, title: i, summary: l })
  },
  {
    name: "Reddit",
    Button: _m,
    Icon: cp,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Telegram",
    Button: xm,
    Icon: mp,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Bluesky",
    Button: cm,
    Icon: S9,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Threads",
    Button: Cm,
    Icon: pp,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Pinterest",
    Button: ym,
    Icon: np,
    getProps: (s, i, l, r) => ({ url: s, media: r, description: i })
  },
  {
    name: "Pocket",
    Button: vm,
    Icon: up,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Tumblr",
    Button: Sm,
    Icon: yp,
    getProps: (s, i, l) => ({ url: s, title: i, caption: l })
  },
  {
    name: "Line",
    Button: dm,
    Icon: X9,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Viber",
    Button: Am,
    Icon: xp,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "VK",
    Button: wm,
    Icon: Sp,
    getProps: (s, i, l, r) => ({ url: s, title: i, description: l, image: r })
  },
  {
    name: "Weibo",
    Button: Em,
    Icon: Ap,
    getProps: (s, i, l, r) => ({ url: s, title: i, image: r })
  },
  {
    name: "Workplace",
    Button: Om,
    Icon: Op,
    getProps: (s, i) => ({ url: s, quote: i })
  },
  {
    name: "Hatena",
    Button: sm,
    Icon: Y9,
    getProps: (s, i) => ({ url: s, title: i })
  },
  {
    name: "Instapaper",
    Button: fm,
    Icon: q9,
    getProps: (s, i, l) => ({ url: s, title: i, description: l })
  },
  {
    name: "LiveJournal",
    Button: hm,
    Icon: I9,
    getProps: (s, i, l) => ({ url: s, title: i, description: l })
  },
  {
    name: "Mail.ru",
    Button: pm,
    Icon: W9,
    getProps: (s, i, l, r) => ({ url: s, title: i, description: l, imageUrl: r })
  },
  {
    name: "OK",
    Button: gm,
    Icon: ep,
    getProps: (s, i, l, r) => ({ url: s, title: i, description: l, image: r })
  },
  {
    name: "Gab",
    Button: bm,
    Icon: fp,
    getProps: (s, i) => ({ url: s, title: i })
  }
], Hp = Rm.slice(0, 4), Fp = Rm.slice(4);
function Yp(s, i) {
  if (/^https?:\/\//i.test(s)) return s;
  try {
    const l = new URL(i);
    return new URL(s, l.origin).toString();
  } catch {
    return s;
  }
}
function Qp(s) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(s) : new Promise((i, l) => {
    try {
      const r = document.createElement("textarea");
      r.value = s, r.style.position = "fixed", r.style.opacity = "0", document.body.appendChild(r), r.select(), document.execCommand("copy"), document.body.removeChild(r), i();
    } catch (r) {
      l(r);
    }
  });
}
function Vp({
  isOpen: s,
  onClose: i,
  url: l,
  title: r = Dp,
  description: o = Np,
  image: f,
  theme: d = "default"
}) {
  var G;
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
  }, [v, b] = I.useState(!1), [T, O] = I.useState(!1), x = I.useRef(null), w = I.useSyncExternalStore(jp, Up, kp), k = l || w || Qs, j = typeof document < "u" && ((G = document.querySelector('meta[property="og:image"]')) == null ? void 0 : G.getAttribute("content")) || void 0, Y = f || j || Lp, Q = Yp(Y, k), H = (() => {
    try {
      return new URL(k).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (I.useEffect(() => {
    if (!s) return;
    const X = (P) => {
      P.key === "Escape" && (P.stopPropagation(), i());
    };
    return window.addEventListener("keydown", X, !0), () => {
      window.removeEventListener("keydown", X, !0);
    };
  }, [s, i]), I.useEffect(() => () => {
    x.current !== null && window.clearTimeout(x.current);
  }, []), !s || typeof document > "u")
    return null;
  const Z = async () => {
    try {
      await Qp(k), b(!0), x.current !== null && window.clearTimeout(x.current), x.current = window.setTimeout(() => {
        b(!1);
      }, 2e3);
    } catch {
    }
  }, U = ({ name: X, Button: P, Icon: ye, getProps: fe }) => {
    const $ = fe(k, r, o, Q);
    return /* @__PURE__ */ C.jsx(
      P,
      {
        ...$,
        className: "pd-share-network-btn",
        onClick: () => i(),
        children: /* @__PURE__ */ C.jsxs(
          "div",
          {
            title: `Share to ${X}`,
            "aria-label": `Share to ${X}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ C.jsx(ye, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ C.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: X })
            ]
          }
        )
      },
      X
    );
  };
  return f9.createPortal(
    /* @__PURE__ */ C.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (X) => {
          X.target === X.currentTarget && i();
        },
        children: [
          /* @__PURE__ */ C.jsx("style", { children: `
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
          /* @__PURE__ */ C.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ C.jsxs(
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
                  /* @__PURE__ */ C.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ C.jsx(
                      "div",
                      {
                        style: {
                          color: p.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ C.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ C.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ C.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ C.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ C.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ C.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ C.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: p.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ C.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: i,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ C.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ C.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ C.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ C.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ C.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ C.jsxs(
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
                      /* @__PURE__ */ C.jsxs(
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
                            /* @__PURE__ */ C.jsx(
                              "img",
                              {
                                src: Y,
                                alt: r,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ C.jsxs(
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
                                  /* @__PURE__ */ C.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ C.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ C.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ C.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ C.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${p.divider}`,
                            background: p.figcaptionBg
                          },
                          children: [
                            /* @__PURE__ */ C.jsx(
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
                                children: H
                              }
                            ),
                            /* @__PURE__ */ C.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: p.headingText }, children: r }),
                            o && /* @__PURE__ */ C.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: p.bodyText, lineHeight: 1.4 }, children: o })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ C.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: Z,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ C.jsx(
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
                          children: v ? /* @__PURE__ */ C.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ C.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ C.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ C.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ C.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ C.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ C.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ C.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: p.headingText }, children: v ? "Link Copied!" : "Copy Link" }),
                          v && /* @__PURE__ */ C.jsx(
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
                        /* @__PURE__ */ C.jsx(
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
              /* @__PURE__ */ C.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                Hp.map(U),
                /* @__PURE__ */ C.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => O((X) => !X),
                    "aria-expanded": T,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ C.jsx("span", { children: T ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ C.jsx(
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
                          children: /* @__PURE__ */ C.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                T && /* @__PURE__ */ C.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: Fp.map(U) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function qp({ size: s = 20 }) {
  return /* @__PURE__ */ C.jsxs(
    "svg",
    {
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ C.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ C.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ C.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ C.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ C.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const $d = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, Gp = I.forwardRef(function({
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
}, O) {
  const [x, w] = I.useState(!1), [k, j] = I.useState(!1), [Y, Q] = I.useState(!1), [H, Z] = I.useState(!1), U = $d[i] ?? $d.md, G = x || k, X = b === "dark" ? "#0F172A" : "#FFFFFF", P = b === "dark" ? "#0F172A" : "#FFFFFF", ye = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: U.dimension,
    height: U.dimension,
    minWidth: U.dimension,
    minHeight: U.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: G ? b === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: G ? b === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: G ? b === "dark" ? "#0F172A" : "#FFFFFF" : X,
    boxShadow: G ? b === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: k ? "scale(0.97)" : G ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: o ? "not-allowed" : "pointer",
    opacity: o ? 0.4 : 1,
    outline: Y ? `2px solid ${P}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, fe = () => {
    if (!o && (w(!0), h))
      try {
        qd("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, $ = (_e) => {
    if (!o) {
      if (h)
        try {
          qd("ui/click-01", { volume: 0.35 });
        } catch {
        }
      l ? l(_e) : Z(!0);
    }
  };
  return /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
    /* @__PURE__ */ C.jsx(
      "button",
      {
        ref: O,
        type: "button",
        "aria-label": r,
        title: r,
        disabled: o,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: ye,
        onClick: o ? void 0 : $,
        onMouseEnter: fe,
        onMouseLeave: () => {
          w(!1), j(!1);
        },
        onMouseDown: () => !o && j(!0),
        onMouseUp: () => !o && j(!1),
        onFocus: () => Q(!0),
        onBlur: () => {
          Q(!1), j(!1);
        },
        children: /* @__PURE__ */ C.jsx(qp, { size: U.iconSize })
      }
    ),
    !l && /* @__PURE__ */ C.jsx(
      Vp,
      {
        isOpen: H,
        onClose: () => Z(!1),
        url: g,
        title: y,
        description: p,
        image: v,
        theme: T
      }
    )
  ] });
}), ns = Math.PI / 180, Mm = [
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
], Xp = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, Kp = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, Zp = Jp({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function zi(s, i) {
  return { x: s.x + i.x, y: s.y + i.y, z: s.z + i.z };
}
function Uu(s, i) {
  return { x: s.x - i.x, y: s.y - i.y, z: s.z - i.z };
}
function is(s, i) {
  return { x: s.x * i, y: s.y * i, z: s.z * i };
}
function Wd(s, i) {
  return s.x * i.x + s.y * i.y + s.z * i.z;
}
function Jp(s) {
  const i = Math.hypot(s.x, s.y, s.z);
  return i === 0 ? { x: 0, y: 0, z: -1 } : { x: s.x / i, y: s.y / i, z: s.z / i };
}
function Yu(s, i) {
  const l = i.rx * ns, r = i.ry * ns, o = i.rz * ns, f = Math.cos(l), d = Math.sin(l), h = Math.cos(r), g = Math.sin(r), y = Math.cos(o), p = Math.sin(o), v = s.y * f - s.z * d, b = s.y * d + s.z * f, T = s.x, O = T * h + b * g, x = -T * g + b * h, w = v, k = O * y - w * p, j = O * p + w * y;
  return { x: k, y: j, z: x };
}
function Ai(s, i) {
  const l = Math.max(1, i.distance + s.z), r = i.focalLength / l;
  return {
    x: i.cx + s.x * r,
    y: i.cy + s.y * r
  };
}
function P0(s, i, l) {
  return {
    x: s.x + (i.x - s.x) * l,
    y: s.y + (i.y - s.y) * l
  };
}
function Ip(s, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0) {
    const [f, d, h, g] = s;
    return `M${f.x.toFixed(2)},${f.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${h.x.toFixed(2)},${h.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} Z`;
  }
  const r = s.map((f, d) => {
    const h = s[(d + 3) % 4], g = s[(d + 1) % 4];
    return {
      curr: f,
      inPt: P0(f, h, l),
      outPt: P0(f, g, l)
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
function Pd(s, i) {
  const l = s.x - i.x, r = s.y - i.y;
  return l * l + r * r;
}
function $p(s, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0 || s.length < 2)
    return [];
  const r = /* @__PURE__ */ new Map();
  for (const f of s)
    for (let d = 0; d < 4; d++) {
      const h = f.corners[d], g = f.corners[(d + 3) % 4], y = f.corners[(d + 1) % 4], p = `${Math.round(h.x * 10)},${Math.round(h.y * 10)}`, v = {
        face: f,
        curr: h,
        inPt: P0(h, g, l),
        outPt: P0(h, y, l)
      }, b = r.get(p);
      b ? b.push(v) : r.set(p, [v]);
    }
  const o = [];
  for (const [f, d] of r.entries())
    if (d.length === 2) {
      const [h, g] = d, y = [h.inPt, h.outPt], p = [g.inPt, g.outPt];
      let v = 0, b = 0, T = 1 / 0;
      for (let j = 0; j < 2; j++)
        for (let Y = 0; Y < 2; Y++) {
          const Q = Pd(y[j], p[Y]);
          Q < T && (T = Q, v = j, b = Y);
        }
      const O = y[v], x = y[1 - v], w = p[1 - b], k = h.curr;
      o.push({
        key: `bevel-2-${f}`,
        path: `M${x.x.toFixed(2)},${x.y.toFixed(2)} Q${k.x.toFixed(2)},${k.y.toFixed(2)} ${w.x.toFixed(2)},${w.y.toFixed(2)} L${O.x.toFixed(2)},${O.y.toFixed(2)} Z`,
        lightIntensity: (h.face.lightIntensity + g.face.lightIntensity) / 2,
        primaryFaceId: g.face.id
      });
    } else if (d.length >= 3) {
      const h = [];
      for (const g of d)
        for (const y of [g.inPt, g.outPt])
          h.some((p) => Pd(p, y) < 1) || h.push(y);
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
function Wp({
  halfSize: s,
  rotation: i,
  camera: l = Kp,
  lightDir: r = Zp,
  offset: o = { x: 0, y: 0, z: 0 },
  cornerRatio: f = 0.14
}) {
  const d = { x: 0, y: 0, z: -l.distance }, h = [];
  for (const g of Mm) {
    const y = Yu(g.normal, i), p = Yu(g.u, i), v = Yu(g.v, i), b = zi(
      is(Yu(g.center, i), s),
      o
    ), T = Uu(d, b);
    if (!(Wd(y, T) > 0))
      continue;
    const x = is(p, s), w = is(v, s), k = Uu(Uu(b, x), w), j = Uu(zi(b, x), w), Y = zi(zi(b, x), w), Q = zi(Uu(b, x), w), H = Ai(k, l), Z = Ai(j, l), U = Ai(Y, l), G = Ai(Q, l), X = Ai(b, l), P = Ai(zi(b, x), l), ye = Ai(zi(b, w), l), fe = (P.x - X.x) / 50, $ = (P.y - X.y) / 50, _e = (ye.x - X.x) / 50, ge = (ye.y - X.y) / 50, N = X.x - 50 * fe - 50 * _e, F = X.y - 50 * $ - 50 * ge, J = `matrix(${fe.toFixed(4)}, ${$.toFixed(4)}, ${_e.toFixed(4)}, ${ge.toFixed(4)}, ${N.toFixed(2)}, ${F.toFixed(2)})`, se = `${H.x.toFixed(2)},${H.y.toFixed(2)} ${Z.x.toFixed(2)},${Z.y.toFixed(2)} ${U.x.toFixed(2)},${U.y.toFixed(2)} ${G.x.toFixed(2)},${G.y.toFixed(2)}`, le = [H, Z, U, G], Ve = Ip(le, f), Ee = Wd(y, r), ft = Math.max(0.84, Math.min(1, 0.9 + Ee * 0.14));
    h.push({
      id: g.id,
      corners: le,
      pointsString: se,
      roundedPath: Ve,
      center: X,
      depth: b.z,
      normal: y,
      lightIntensity: ft,
      svgMatrix: J,
      visible: !0
    });
  }
  return h.sort((g, y) => y.depth - g.depth), h;
}
function e5(s) {
  let i = "front", l = 1 / 0;
  for (const r of Mm) {
    const o = Yu(r.normal, s);
    o.z < l && (l = o.z, i = r.id);
  }
  return i;
}
function t5(s, i) {
  const l = s.replace("#", "").trim(), r = l.length === 3 ? l.split("").map((g) => g + g).join("") : l;
  if (!/^[0-9a-fA-F]{6}$/.test(r))
    return s;
  const o = (g) => Math.max(0, Math.min(255, Math.round(g))), f = o(parseInt(r.slice(0, 2), 16) * i), d = o(parseInt(r.slice(2, 4), 16) * i), h = o(parseInt(r.slice(4, 6), 16) * i);
  return `rgb(${f}, ${d}, ${h})`;
}
const ia = ({ card: s, ...i }, l) => /* @__PURE__ */ C.jsx("svg", { ...i, viewBox: "0 0 15 25", children: l });
function a5(s) {
  let i = "#000000", l = "A";
  const { card: r } = s;
  switch (r && (r.color && (i = r.color), r.rank && (l = r.rank)), l) {
    case "A":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return ia(
        s,
        /* @__PURE__ */ C.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ C.jsx("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ C.jsx("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return ia(
        s,
        /* @__PURE__ */ C.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ C.jsx("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ C.jsx("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ C.jsx("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return ia(
        s,
        /* @__PURE__ */ C.jsx("g", { fill: i, children: /* @__PURE__ */ C.jsx("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const j0 = ({ card: s, ...i }, l) => /* @__PURE__ */ C.jsx("svg", { ...i, viewBox: "0 0 512 512", children: l });
function Pp(s) {
  let i = "#000000", l = "S";
  const { card: r } = s;
  switch (r && (r.color && (i = r.color), r.suit && (l = r.suit)), l) {
    case "S":
      return j0(
        s,
        /* @__PURE__ */ C.jsx(
          "path",
          {
            fill: i,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return j0(
        s,
        /* @__PURE__ */ C.jsx(
          "path",
          {
            fill: i,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return j0(
        s,
        /* @__PURE__ */ C.jsx(
          "path",
          {
            fill: i,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return j0(
        s,
        /* @__PURE__ */ C.jsx(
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
const eg = {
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
}, tg = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, ag = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, ng = {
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
function U0({
  suit: s,
  color: i,
  x: l,
  y: r,
  size: o,
  invert: f = !1
}) {
  const d = s === "S" !== f, h = l + o / 2, g = r + o / 2;
  return /* @__PURE__ */ C.jsx("g", { transform: d ? `rotate(180 ${h} ${g})` : void 0, children: /* @__PURE__ */ C.jsx(
    Pp,
    {
      card: { rank: "A", suit: s, color: i },
      x: l,
      y: r,
      width: o,
      height: o
    }
  ) });
}
function ig({
  faceId: s,
  value: i,
  lightIntensity: l,
  pipColor: r
}) {
  if (typeof i == "object" && i !== null) {
    if (i.render)
      return /* @__PURE__ */ C.jsx(C.Fragment, { children: i.render({ faceId: s, lightIntensity: l, pipColor: i.pipColor ?? r }) });
    const h = i.color ?? r ?? "#0F172A";
    return /* @__PURE__ */ C.jsxs("g", { children: [
      /* @__PURE__ */ C.jsx(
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
      i.label && /* @__PURE__ */ C.jsx(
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
      i.sublabel && /* @__PURE__ */ C.jsx(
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
    const h = eg[i], g = i === 1, y = r ?? (g ? "#DC2626" : "#0F172A"), p = g ? 13.5 : 8.5;
    return /* @__PURE__ */ C.jsx("g", { children: h.map(([v, b], T) => /* @__PURE__ */ C.jsxs("g", { children: [
      /* @__PURE__ */ C.jsx("circle", { cx: v, cy: b, r: p, fill: y }),
      /* @__PURE__ */ C.jsx(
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
  const o = ag[i], f = r ?? o.accent, d = { rank: i, suit: o.suit, color: f };
  return /* @__PURE__ */ C.jsxs("g", { children: [
    /* @__PURE__ */ C.jsx(a5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ C.jsx(U0, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ C.jsxs("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ C.jsx(a5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ C.jsx(U0, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 })
    ] }),
    i === "A" && /* @__PURE__ */ C.jsx(U0, { suit: o.suit, color: f, x: 24, y: 24, size: 52 }),
    (i === "K" || i === "Q" || i === "J") && /* @__PURE__ */ C.jsx("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ C.jsx(
      "path",
      {
        d: tg[i],
        fill: f,
        fillRule: "nonzero"
      }
    ) }),
    (i === "9" || i === "10") && /* @__PURE__ */ C.jsx("g", { children: ng[i].map((h, g) => /* @__PURE__ */ C.jsx(
      U0,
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
const lg = "InfoDice", ug = [{ id: "face-1", face: 1, chipLabel: "ChipLabel1", title: "Title1", subtitle: "Subtitle1: Short summary for face 1.", body: "Body1: Replace this copy with the main details for face 1." }, { id: "face-2", face: 2, chipLabel: "ChipLabel2", title: "Title2", subtitle: "Subtitle2: Short summary for face 2.", body: "Body2: Replace this copy with the main details for face 2." }, { id: "face-3", face: 3, chipLabel: "ChipLabel3", title: "Title3", subtitle: "Subtitle3: Short summary for face 3.", body: "Body3: Replace this copy with the main details for face 3." }, { id: "face-4", face: 4, chipLabel: "ChipLabel4", title: "Title4", subtitle: "Subtitle4: Short summary for face 4.", body: "Body4: Replace this copy with the main details for face 4." }, { id: "face-5", face: 5, chipLabel: "ChipLabel5", title: "Title5", subtitle: "Subtitle5: Short summary for face 5.", body: "Body5: Replace this copy with the main details for face 5." }, { id: "face-6", face: 6, chipLabel: "ChipLabel6", title: "Title6", subtitle: "Subtitle6: Short summary for face 6.", body: "Body6: Replace this copy with the main details for face 6." }], n5 = {
  appName: lg,
  faces: ug
}, rg = {
  appName: n5.appName,
  faces: n5.faces
};
function cg(s) {
  return s.faces.map((i) => ({
    id: i.id,
    title: i.title,
    wLabel: i.chipLabel,
    question: i.title,
    product: s.appName,
    subheader: i.subtitle,
    body: i.body,
    image: i.icon,
    bgHex: s.backgroundColor ?? "#3858E9"
  }));
}
const Bl = cg(
  rg
), k0 = 320, og = 74, i5 = 0.14, l5 = [
  "front",
  "right",
  "back",
  "left",
  "top",
  "bottom"
], sg = {
  front: Bl[0],
  right: Bl[1],
  top: Bl[2],
  bottom: Bl[3],
  left: Bl[4],
  back: Bl[5]
}, u5 = {
  front: 1,
  right: 2,
  top: 3,
  bottom: 4,
  left: 5,
  back: 6
}, Dm = I.forwardRef(
  ({
    mode: s,
    autoSpin: i,
    isRolling: l,
    speed: r = 1,
    size: o = "min(340px, 72vw, 56dvh)",
    interactive: f = !0,
    draggable: d = !0,
    decorative: h = !1,
    cards: g,
    imagePadding: y = 8,
    onDieClick: p,
    onRollComplete: v
  }, b) => {
    const T = I.useId(), O = I.useMemo(
      () => g && g.length >= 6 ? {
        front: g[0],
        right: g[1],
        top: g[2],
        bottom: g[3],
        left: g[4],
        back: g[5]
      } : sg,
      [g]
    ), x = I.useRef({
      rx: -22,
      ry: 32,
      rz: 0,
      scale: 0.96,
      liftY: 0
    }), [w, k] = I.useState({
      ...x.current
    }), j = I.useRef(null), Y = I.useRef({
      active: !1,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: !1
    }), Q = I.useRef({
      vx: 0.28,
      vy: 0.42,
      vz: 0.14,
      phase: Math.random() * Math.PI * 2
    }), H = I.useCallback(() => {
      k({ ...x.current });
    }, []);
    I.useEffect(() => {
      if (!i || l || _s())
        return;
      const N = (F, J) => {
        if (Y.current.active) return;
        const se = Math.min(J, 50) / 16.667, le = Q.current;
        le.phase += 8e-3 * se * r;
        const Ve = le.vx + Math.sin(le.phase * 1.1) * 0.14, Ee = le.vy + Math.cos(le.phase * 0.7) * 0.18, ft = le.vz + Math.sin(le.phase * 0.5) * 0.08;
        x.current.rx += Ve * se * r, x.current.ry += Ee * se * r, x.current.rz += ft * se * r, H();
      };
      return Q0.ticker.add(N), () => {
        Q0.ticker.remove(N);
      };
    }, [i, l, r, H]);
    const Z = I.useCallback(
      (N, F) => {
        var ji;
        (ji = j.current) == null || ji.kill();
        const J = Xp[N], se = O[N];
        if (_s()) {
          x.current.rx = J.rx, x.current.ry = J.ry, x.current.rz = J.rz, x.current.liftY = 0, x.current.scale = 1, H(), v == null || v(se, N);
          return;
        }
        const le = x.current, Ve = (F == null ? void 0 : F.dirX) ?? (Math.random() > 0.5 ? 1 : -1), Ee = (F == null ? void 0 : F.dirY) ?? (Math.random() > 0.5 ? 1 : -1), ft = (F == null ? void 0 : F.turnsX) ?? (Math.floor(Math.random() * 2) + 3) * 360, z = (F == null ? void 0 : F.turnsY) ?? (Math.floor(Math.random() * 2) + 3) * 360, K = (F == null ? void 0 : F.turnsZ) ?? 360, ie = (Ia, ma, dt, je) => {
          const ha = (Ia % 360 + 360) % 360, Na = (ma % 360 + 360) % 360 - ha;
          return Ia + Na + dt * je;
        }, ue = ie(le.rx, J.rx, ft, Ve), ee = ie(le.ry, J.ry, z, Ee), ae = ie(le.rz, J.rz, K, Ve), de = ((F == null ? void 0 : F.duration) ?? 1.85) / Math.max(0.25, r), te = (F == null ? void 0 : F.liftY) ?? -28, me = (F == null ? void 0 : F.scale) ?? 1.08, da = Q0.timeline({
          onUpdate: H,
          onComplete: () => {
            le.rx = J.rx, le.ry = J.ry, le.rz = J.rz, le.liftY = 0, le.scale = 1, H(), v == null || v(se, N);
          }
        });
        da.to(
          le,
          {
            liftY: te,
            scale: me,
            duration: de * 0.35,
            ease: "power2.out"
          },
          0
        ).to(
          le,
          {
            liftY: 0,
            scale: 1,
            duration: de * 0.65,
            ease: "bounce.out"
          },
          de * 0.35
        ).to(
          le,
          {
            rx: ue,
            ry: ee,
            rz: ae,
            duration: de,
            ease: "power3.out"
          },
          0
        ), j.current = da;
      },
      [O, v, r, H]
    ), U = I.useCallback(() => {
      const N = l5[Math.floor(Math.random() * l5.length)];
      Z(N);
    }, [Z]), G = I.useCallback(
      (N, F = 1) => {
        Z(N, {
          turnsX: 0,
          turnsY: 360,
          turnsZ: 0,
          dirX: F,
          dirY: F,
          duration: 0.72,
          liftY: -16,
          scale: 1.05
        });
      },
      [Z]
    );
    I.useImperativeHandle(
      b,
      () => ({
        roll: U,
        rollToFace: G,
        getFrontCard: () => O[e5(x.current)]
      }),
      [U, G, O]
    ), I.useEffect(() => () => {
      var N;
      (N = j.current) == null || N.kill();
    }, []);
    const X = (N) => {
      Y.current = {
        active: !0,
        pointerId: N.pointerId,
        startX: N.clientX,
        startY: N.clientY,
        lastX: N.clientX,
        lastY: N.clientY,
        moved: !1
      }, d && N.currentTarget.setPointerCapture(N.pointerId);
    }, P = (N) => {
      if (!Y.current.active || Y.current.pointerId !== N.pointerId)
        return;
      const F = N.clientX - Y.current.lastX, J = N.clientY - Y.current.lastY;
      Math.hypot(
        N.clientX - Y.current.startX,
        N.clientY - Y.current.startY
      ) > 6 && (Y.current.moved = !0), Y.current.lastX = N.clientX, Y.current.lastY = N.clientY, Y.current.moved && (x.current.ry -= F * 0.65, x.current.rx += J * 0.65, H());
    }, ye = (N) => {
      if (!Y.current.active || Y.current.pointerId !== N.pointerId)
        return;
      const F = !Y.current.moved;
      Y.current.active = !1, N.currentTarget.hasPointerCapture(N.pointerId) && N.currentTarget.releasePointerCapture(N.pointerId), F && (p == null || p());
    }, fe = I.useMemo(
      () => Wp({
        halfSize: og * w.scale,
        rotation: w,
        camera: {
          focalLength: 540,
          distance: 420,
          cx: k0 / 2,
          cy: k0 / 2 - 10
        },
        offset: { x: 0, y: w.liftY, z: 0 },
        cornerRatio: i5
      }),
      [w]
    ), $ = I.useMemo(
      () => $p(fe, i5),
      [fe]
    ), _e = I.useMemo(() => e5(w), [w]), ge = O[_e];
    return /* @__PURE__ */ C.jsxs(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${k0} ${k0}`,
        role: h ? void 0 : "img",
        "aria-hidden": h || void 0,
        "aria-label": h ? void 0 : `3D Die showing ${u5[_e]} (${ge.title}). Click to open info panel.`,
        onPointerDown: f ? X : void 0,
        onPointerMove: f && d ? P : void 0,
        onPointerUp: f ? ye : void 0,
        onPointerCancel: f ? ye : void 0,
        style: {
          width: o,
          height: o,
          touchAction: f && d ? "none" : "auto",
          cursor: f ? p ? "pointer" : d ? "grab" : "default" : "inherit",
          pointerEvents: f ? "auto" : "none",
          overflow: "visible",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTapHighlightColor: "transparent",
          WebkitTouchCallout: "none",
          outline: "none"
        },
        children: [
          $.length > 0 && /* @__PURE__ */ C.jsx("g", { children: $.map((N) => {
            const F = t5(
              "#FFFFFF",
              0.82 + N.lightIntensity * 0.18
            );
            return /* @__PURE__ */ C.jsx(
              "path",
              {
                d: N.path,
                fill: F,
                stroke: F,
                strokeWidth: 0.75,
                strokeLinejoin: "round"
              },
              N.key
            );
          }) }),
          /* @__PURE__ */ C.jsx("g", { children: fe.map((N) => {
            const F = O[N.id], J = t5(
              "#FFFFFF",
              0.85 + N.lightIntensity * 0.15
            ), se = `${T}-face-${N.id}`;
            return /* @__PURE__ */ C.jsx("g", { children: F.image ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
              /* @__PURE__ */ C.jsx("defs", { children: /* @__PURE__ */ C.jsx("clipPath", { id: se, children: /* @__PURE__ */ C.jsx("path", { d: N.roundedPath }) }) }),
              /* @__PURE__ */ C.jsx("path", { d: N.roundedPath, fill: "#FFFFFF" }),
              /* @__PURE__ */ C.jsx("g", { clipPath: `url(#${se})`, children: /* @__PURE__ */ C.jsx("g", { transform: N.svgMatrix, children: /* @__PURE__ */ C.jsx(
                "image",
                {
                  href: F.image,
                  x: y,
                  y,
                  width: 100 - y * 2,
                  height: 100 - y * 2,
                  preserveAspectRatio: y === 0 ? "xMidYMid slice" : "xMidYMid meet"
                }
              ) }) }),
              /* @__PURE__ */ C.jsx(
                "path",
                {
                  d: N.roundedPath,
                  fill: "none",
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              )
            ] }) : /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
              /* @__PURE__ */ C.jsx(
                "path",
                {
                  d: N.roundedPath,
                  fill: J,
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ C.jsx("g", { transform: N.svgMatrix, children: /* @__PURE__ */ C.jsx(
                ig,
                {
                  faceId: N.id,
                  value: u5[N.id],
                  lightIntensity: N.lightIntensity
                }
              ) })
            ] }) }, N.id);
          }) })
        ]
      }
    );
  }
);
Dm.displayName = "DieStage";
const Nm = "https://solvx.uk/api/ai-news.json", ic = "https://solvx.uk/ai-news.html", ec = {
  hot: {
    bg: "#FFFFFF",
    bgEnd: "#FFE4E6",
    accent: "#E11D48",
    badgeBg: "#FFE4E6",
    badgeText: "#9F1239"
  },
  launch: {
    bg: "#FFFFFF",
    bgEnd: "#E0F2FE",
    accent: "#0284C7",
    badgeBg: "#E0F2FE",
    badgeText: "#075985"
  },
  neutral: {
    bg: "#FFFFFF",
    bgEnd: "#CCFBF1",
    accent: "#0D9488",
    badgeBg: "#CCFBF1",
    badgeText: "#115E59"
  },
  cover: {
    bg: "#FFFFFF",
    bgEnd: "#EDE9FE",
    accent: "#7C3AED",
    badgeBg: "#EDE9FE",
    badgeText: "#5B21B6"
  }
};
function bs(s) {
  return ec[s] ?? ec.neutral;
}
function Qu(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function ls(s, i) {
  const l = s.trim();
  return l.length <= i ? l : `${l.slice(0, Math.max(1, i - 1)).trimEnd()}…`;
}
function fg(s, i, l, r, o) {
  const f = Qu(`#${s}`), d = Qu(ls(i.toUpperCase(), 12)), h = Qu(ls(l, 15)), g = Qu(ls(r, 20)), y = h.length > 10 ? 22 : 27, p = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="34" cy="34" r="16" fill="${o.accent}"/>
  <text x="34" y="39" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">${f}</text>
  <rect x="62" y="21" width="118" height="26" rx="13" fill="${o.badgeBg}"/>
  <text x="121" y="38" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="11" font-weight="700" letter-spacing="0.8" fill="${o.badgeText}">${d}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="${y}" font-weight="800" fill="#0F172A">${h}</text>
  <line x1="36" y1="142" x2="164" y2="142" stroke="${o.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
  <text x="100" y="168" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="600" fill="#475569">${g}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(p)}`;
}
function dg(s) {
  const i = ec.cover, l = Qu(`TOP ${s} AI STORIES`), r = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <rect x="40" y="24" width="120" height="24" rx="12" fill="${i.badgeBg}"/>
  <text x="100" y="40" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.9" fill="${i.badgeText}">${l}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="36" font-weight="900" letter-spacing="-0.5" fill="#0F172A">solv<tspan fill="${i.accent}">X</tspan></text>
  <text x="100" y="138" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="700" letter-spacing="1.4" fill="#475569">AI BRIEFING</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(r)}`;
}
function mg(s, i) {
  var h;
  const l = Number.isFinite(s.rank) ? s.rank : i + 1, r = s.story_type || s.category || "BRIEFING", o = s.bg_tone || "neutral", f = s.bg_word || ((h = s.entities) == null ? void 0 : h[0]) || s.source || `#${l}`, d = bs(o);
  return {
    id: `solvx-story-${l}`,
    title: s.headline || s.title,
    wLabel: r,
    question: s.headline || s.title,
    product: "solvX",
    subheader: s.source || "AI Briefing",
    body: s.so_what || s.takeaway || s.summary || "",
    image: fg(l, r, f, s.source || "", d),
    bgHex: d.bg,
    rank: l,
    storyType: r,
    bgTone: o,
    bgWord: f,
    source: s.source || "Unknown source",
    url: s.url || ic,
    publishedAt: s.publishedAt || "",
    beats: Array.isArray(s.beats) ? s.beats : [],
    takeaway: s.takeaway || "",
    soWhat: s.so_what || s.explainer || s.summary || "",
    explainer: s.explainer || s.summary || "",
    tags: Array.isArray(s.tags) ? s.tags : [],
    isBriefingCover: !1
  };
}
function hg(s) {
  const i = ec.cover, l = s.stories.length || s.count || 5;
  return {
    id: "solvx-briefing-cover",
    title: s.service || "solvX AI Briefing",
    wLabel: s.date || "DAILY",
    question: s.service || "solvX AI Briefing",
    product: "solvX",
    subheader: `${l} curated AI stories for business`,
    body: s.description || "Daily top 5 AI stories for business, curated from 70+ sources.",
    image: dg(l),
    bgHex: i.bg,
    rank: 6,
    storyType: "BRIEFING",
    bgTone: "cover",
    bgWord: "solvX",
    source: s.attribution || "Curated by solvX (https://solvx.uk)",
    url: s.homepage || ic,
    publishedAt: s.date || "",
    beats: [
      `${l} top stories curated from 70+ sources`,
      "Roll the die or step through faces 1 to 5"
    ],
    takeaway: s.description || "Daily top 5 AI stories for business.",
    soWhat: s.attribution || "Curated by solvX. Summaries from source publications.",
    explainer: s.license || "",
    tags: ["solvx", "ai-news", "briefing"],
    isBriefingCover: !0
  };
}
function pg(s) {
  const i = s.stories.slice(0, 5).map(mg), l = hg(s), r = [l, ...i];
  for (; r.length < 6; ) {
    const o = r.length;
    r.push({
      ...l,
      id: `solvx-briefing-slot-${o}`,
      rank: o
    });
  }
  return r;
}
async function gg(s = Nm, i) {
  const l = await fetch(s, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: i
  });
  if (!l.ok)
    throw new Error(`solvX feed returned HTTP ${l.status}`);
  const r = await l.json();
  if (!r || !Array.isArray(r.stories))
    throw new Error("Invalid solvX feed payload: missing stories array");
  return {
    service: r.service ?? "solvX AI Briefing",
    description: r.description ?? "Daily top 5 AI stories for business, curated from 70+ sources.",
    homepage: r.homepage ?? ic,
    attribution: r.attribution,
    license: r.license,
    date: r.date ?? "",
    generatedAt: r.generatedAt,
    count: typeof r.count == "number" ? r.count : r.stories.length,
    stories: r.stories
  };
}
const yg = ({
  width: s = 112,
  height: i = 44,
  decorative: l = !1,
  className: r = "",
  style: o
}) => /* @__PURE__ */ C.jsxs(
  "svg",
  {
    width: s,
    height: i,
    viewBox: "0 0 120 52",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": l || void 0,
    className: r,
    style: o,
    children: [
      /* @__PURE__ */ C.jsxs(
        "text",
        {
          x: "0",
          y: "31",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "28",
          fontWeight: "900",
          letterSpacing: "-0.8",
          fill: "currentColor",
          children: [
            "solv",
            /* @__PURE__ */ C.jsx("tspan", { fill: "#38BDF8", children: "X" })
          ]
        }
      ),
      /* @__PURE__ */ C.jsx(
        "text",
        {
          x: "1",
          y: "45",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "9.5",
          fontWeight: "700",
          letterSpacing: "2.2",
          fill: "#94A3B8",
          children: "AI BRIEFING"
        }
      )
    ]
  }
), us = [
  "front",
  "right",
  "top",
  "bottom",
  "left",
  "back"
];
function vg(s) {
  if (s) return s === "dark";
  if (typeof document < "u") {
    const i = document.documentElement.getAttribute("data-theme");
    if (i === "light") return !1;
    if (i === "dark") return !0;
  }
  return !0;
}
const _g = ({
  width: s = "100%",
  height: i = "100%",
  mode: l,
  theme: r,
  autoPlay: o = !0,
  speed: f = 1,
  feedUrl: d = Nm,
  onComplete: h,
  className: g = "",
  style: y
}) => {
  const p = vg(l ?? r), v = _s(), b = I.useRef(null), T = I.useRef(!1), [O, x] = I.useState(null), [w, k] = I.useState(!0), [j, Y] = I.useState(null), [Q, H] = I.useState(!1), [Z, U] = I.useState(0), [G, X] = I.useState(
    () => o && !v
  ), P = I.useCallback(() => {
    X(!1);
  }, []), [ye, fe] = I.useState(0), [$, _e] = I.useState(
    () => typeof window < "u" ? window.matchMedia("(max-width: 639px), (max-height: 700px)").matches : !1
  );
  I.useEffect(() => {
    if (typeof window > "u") return;
    const ee = window.matchMedia("(max-width: 639px), (max-height: 700px)"), ae = () => _e(ee.matches);
    return ae(), ee.addEventListener("change", ae), () => ee.removeEventListener("change", ae);
  }, []);
  const ge = I.useCallback(
    async (ee) => {
      k(!0), Y(null);
      try {
        const ae = await gg(d, ee);
        x(ae), U(0);
      } catch (ae) {
        if (ee != null && ee.aborted) return;
        const de = ae instanceof Error ? ae.message : "Unable to load solvX AI Briefing.";
        Y(de);
      } finally {
        ee != null && ee.aborted || k(!1);
      }
    },
    [d]
  );
  I.useEffect(() => {
    const ee = new AbortController();
    return ge(ee.signal), () => ee.abort();
  }, [ge, ye]);
  const N = I.useCallback(() => {
    T.current = !1, H(!1), x(null), U(0), Y(null), k(!0), fe((ee) => ee + 1);
  }, []), F = I.useMemo(
    () => O ? pg(O) : [],
    [O]
  ), J = F[Z] ?? null;
  I.useEffect(() => {
    if (w || j || F.length < 6 || T.current) return;
    if (T.current = !0, !o || v) {
      h == null || h();
      return;
    }
    const ee = requestAnimationFrame(() => {
      var ae;
      H(!0), (ae = b.current) == null || ae.rollToFace(us[0], 1);
    });
    return () => cancelAnimationFrame(ee);
  }, [o, F.length, j, w, h, v]);
  const se = I.useCallback(() => {
    var ee;
    P(), !(Q || F.length < 6) && (H(!0), (ee = b.current) == null || ee.roll());
  }, [P, F.length, Q]), le = I.useCallback(
    (ee, ae) => {
      var me;
      if (P(), Q || F.length < 6) return;
      const de = (ee + F.length) % F.length, te = us[de];
      H(!0), (me = b.current) == null || me.rollToFace(te, ae);
    },
    [P, F.length, Q]
  );
  I.useEffect(() => {
    if (!G || w || j || Q || F.length < 6)
      return;
    const ee = window.setTimeout(() => {
      var te;
      const ae = (Z + 1) % F.length, de = us[ae];
      H(!0), (te = b.current) == null || te.rollToFace(de, 1);
    }, 5e3);
    return () => window.clearTimeout(ee);
  }, [
    Z,
    G,
    F.length,
    j,
    Q,
    w
  ]);
  const Ve = I.useCallback(
    (ee) => {
      H(!1);
      const ae = F.findIndex((de) => de.id === ee.id);
      ae >= 0 && U(ae), h == null || h();
    },
    [F, h]
  );
  I.useEffect(() => {
    const ee = (ae) => {
      var de;
      if (ae.key === "ArrowRight")
        ae.preventDefault(), le(Z + 1, 1);
      else if (ae.key === "ArrowLeft")
        ae.preventDefault(), le(Z - 1, -1);
      else if (ae.key === " " || ae.key === "Enter") {
        const te = (de = ae.target) == null ? void 0 : de.tagName;
        if (te === "A" || te === "BUTTON") return;
        ae.preventDefault(), se();
      }
    };
    return window.addEventListener("keydown", ee), () => window.removeEventListener("keydown", ee);
  }, [Z, le, se]);
  const Ee = bs(J ? J.bgTone : "neutral"), ft = p ? "#060A14" : "#F1F5F9", z = p ? "rgba(15, 23, 42, 0.88)" : "rgba(255, 255, 255, 0.92)", K = p ? "#F8FAFC" : "#0F172A", ie = p ? "#94A3B8" : "#475569", ue = p ? "rgba(148, 163, 184, 0.2)" : "rgba(15, 23, 42, 0.12)";
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: g,
      onPointerDownCapture: P,
      onKeyDownCapture: P,
      style: {
        position: "relative",
        width: s,
        height: i,
        overflow: "hidden",
        overscrollBehavior: "none",
        background: p ? `radial-gradient(circle at 30% 25%, ${Ee.accent}22, ${ft} 68%)` : `radial-gradient(circle at 30% 25%, ${Ee.accent}1A, ${ft} 70%)`,
        color: K,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: $ ? "10px 12px" : "clamp(12px, 2.2vw, 24px)",
        boxSizing: "border-box",
        transition: "background 350ms ease",
        ...y
      },
      children: [
        /* @__PURE__ */ C.jsxs(
          "header",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: $ ? 6 : 12,
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ C.jsx("div", { style: { display: "flex", alignItems: "center", gap: $ ? 6 : 12, minWidth: 0 }, children: /* @__PURE__ */ C.jsx(
                "button",
                {
                  type: "button",
                  onClick: N,
                  "aria-label": "Refresh solvX AI Briefing",
                  title: "Refresh solvX AI Briefing",
                  style: {
                    appearance: "none",
                    background: "transparent",
                    border: "none",
                    padding: 0,
                    margin: 0,
                    color: "inherit",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    flexShrink: 0
                  },
                  children: /* @__PURE__ */ C.jsx(yg, { width: $ ? 68 : 94, height: $ ? 29 : 40, decorative: !0 })
                }
              ) }),
              /* @__PURE__ */ C.jsxs("div", { style: { display: "flex", alignItems: "center", gap: $ ? 6 : 8, flexShrink: 0 }, children: [
                /* @__PURE__ */ C.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: se,
                    disabled: w || !!j || Q,
                    style: {
                      appearance: "none",
                      border: `1px solid ${Ee.accent}`,
                      background: `${Ee.accent}22`,
                      color: K,
                      borderRadius: 999,
                      padding: $ ? "5px 10px" : "7px 14px",
                      fontSize: $ ? 11 : 12,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      cursor: w || Q ? "default" : "pointer",
                      opacity: w || Q ? 0.6 : 1
                    },
                    children: Q ? "Rolling…" : "Roll Die"
                  }
                ),
                /* @__PURE__ */ C.jsx(
                  "a",
                  {
                    href: (O == null ? void 0 : O.homepage) || ic,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    style: {
                      fontSize: $ ? 11 : 12,
                      fontWeight: 600,
                      color: ie,
                      textDecoration: "none",
                      padding: $ ? "5px 9px" : "7px 12px",
                      borderRadius: 999,
                      border: `1px solid ${ue}`,
                      whiteSpace: "nowrap"
                    },
                    children: "solvx.uk ↗"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ C.jsx(
          "div",
          {
            style: $ ? {
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              gap: 14,
              padding: "10px 0"
            } : {
              flex: 1,
              minHeight: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              alignItems: "center",
              gap: "clamp(14px, 2.5vw, 32px)",
              padding: "8px 0"
            },
            children: w ? /* @__PURE__ */ C.jsxs(
              "div",
              {
                style: {
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  color: ie
                },
                children: [
                  /* @__PURE__ */ C.jsx("div", { style: { fontSize: 15, fontWeight: 700, color: K }, children: "Loading solvX AI Briefing…" }),
                  /* @__PURE__ */ C.jsx("div", { style: { fontSize: 12 }, children: "Fetching live stories from solvx.uk" })
                ]
              }
            ) : j ? /* @__PURE__ */ C.jsxs(
              "div",
              {
                style: {
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  textAlign: "center"
                },
                children: [
                  /* @__PURE__ */ C.jsx("div", { style: { fontSize: 15, fontWeight: 700, color: "#F43F5E" }, children: "Could not load AI Briefing" }),
                  /* @__PURE__ */ C.jsx("div", { style: { fontSize: 13, color: ie, maxWidth: 420 }, children: j }),
                  /* @__PURE__ */ C.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => void ge(),
                      style: {
                        appearance: "none",
                        border: `1px solid ${ue}`,
                        background: z,
                        color: K,
                        borderRadius: 999,
                        padding: "8px 16px",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer"
                      },
                      children: "Retry"
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
              /* @__PURE__ */ C.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: $ ? 12 : 14,
                    padding: $ ? "10px 0 6px" : "12px 0",
                    minHeight: 0,
                    flexShrink: 0
                  },
                  children: [
                    /* @__PURE__ */ C.jsx(
                      Dm,
                      {
                        ref: b,
                        mode: p ? "dark" : "light",
                        autoSpin: !1,
                        isRolling: Q,
                        speed: f,
                        size: $ ? "min(220px, 54vw, 32dvh)" : "min(340px, 66vw, 48dvh)",
                        cards: F,
                        imagePadding: 0,
                        onDieClick: se,
                        onRollComplete: Ve
                      }
                    ),
                    /* @__PURE__ */ C.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: $ ? 4 : 6,
                          flexWrap: "wrap",
                          justifyContent: "center"
                        },
                        children: [
                          /* @__PURE__ */ C.jsx(
                            "button",
                            {
                              type: "button",
                              "aria-label": "Previous story",
                              onClick: () => le(Z - 1, -1),
                              disabled: Q,
                              style: {
                                appearance: "none",
                                border: `1px solid ${ue}`,
                                background: z,
                                color: K,
                                borderRadius: 999,
                                width: $ ? 26 : 30,
                                height: $ ? 26 : 30,
                                fontSize: $ ? 13 : 14,
                                fontWeight: 700,
                                cursor: Q ? "default" : "pointer"
                              },
                              children: "‹"
                            }
                          ),
                          F.map((ee, ae) => {
                            const de = ae === Z;
                            return /* @__PURE__ */ C.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => le(ae, ae >= Z ? 1 : -1),
                                disabled: Q,
                                style: {
                                  appearance: "none",
                                  border: `1px solid ${de ? Ee.accent : ue}`,
                                  background: de ? Ee.accent : z,
                                  color: de ? "#FFFFFF" : ie,
                                  borderRadius: 999,
                                  padding: $ ? "3px 8px" : "4px 10px",
                                  fontSize: 11,
                                  fontWeight: 800,
                                  cursor: Q ? "default" : "pointer"
                                },
                                children: ee.isBriefingCover ? "solvX" : `#${ee.rank}`
                              },
                              ee.id
                            );
                          }),
                          /* @__PURE__ */ C.jsx(
                            "button",
                            {
                              type: "button",
                              "aria-label": "Next story",
                              onClick: () => le(Z + 1, 1),
                              disabled: Q,
                              style: {
                                appearance: "none",
                                border: `1px solid ${ue}`,
                                background: z,
                                color: K,
                                borderRadius: 999,
                                width: $ ? 26 : 30,
                                height: $ ? 26 : 30,
                                fontSize: $ ? 13 : 14,
                                fontWeight: 700,
                                cursor: Q ? "default" : "pointer"
                              },
                              children: "›"
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ),
              J && /* @__PURE__ */ C.jsxs(
                "section",
                {
                  "aria-live": "polite",
                  style: {
                    background: z,
                    border: `1px solid ${ue}`,
                    borderLeft: `4px solid ${Ee.accent}`,
                    borderRadius: $ ? 14 : 16,
                    padding: $ ? "12px 14px" : "clamp(16px, 2.2vw, 24px)",
                    backdropFilter: "blur(12px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    gap: $ ? 7 : 12,
                    minHeight: 0,
                    maxHeight: "100%",
                    overflowY: $ ? "auto" : "hidden",
                    boxShadow: p ? "0 20px 45px rgba(0, 0, 0, 0.45)" : "0 14px 32px rgba(15, 23, 42, 0.08)"
                  },
                  children: [
                    /* @__PURE__ */ C.jsx(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                          flexWrap: "wrap"
                        },
                        children: /* @__PURE__ */ C.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                          /* @__PURE__ */ C.jsx(
                            "span",
                            {
                              style: {
                                fontSize: $ ? 10 : 11,
                                fontWeight: 800,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                padding: $ ? "2px 8px" : "3px 9px",
                                borderRadius: 999,
                                background: Ee.badgeBg,
                                color: Ee.badgeText
                              },
                              children: J.isBriefingCover ? "BRIEFING" : `#${J.rank} · ${J.storyType}`
                            }
                          ),
                          /* @__PURE__ */ C.jsx("span", { style: { fontSize: $ ? 11 : 12, fontWeight: 600, color: ie }, children: J.source })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ C.jsx(
                      "h2",
                      {
                        style: {
                          margin: 0,
                          fontSize: $ ? 16 : "clamp(18px, 2.1vw, 24px)",
                          lineHeight: 1.2,
                          fontWeight: 800,
                          color: K
                        },
                        children: J.title
                      }
                    ),
                    J.beats.length > 0 && /* @__PURE__ */ C.jsx(
                      "ul",
                      {
                        style: {
                          margin: 0,
                          paddingLeft: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: $ ? 3 : 5,
                          fontSize: $ ? 12.5 : 13.5,
                          lineHeight: 1.35,
                          color: p ? "#E2E8F0" : "#334155"
                        },
                        children: J.beats.slice(0, $ ? 2 : 3).map((ee, ae) => /* @__PURE__ */ C.jsx("li", { children: ee }, ae))
                      }
                    ),
                    J.soWhat && /* @__PURE__ */ C.jsxs(
                      "p",
                      {
                        style: {
                          margin: 0,
                          padding: $ ? "7px 10px" : "10px 12px",
                          borderRadius: 10,
                          background: p ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.04)",
                          fontSize: $ ? 12 : 13,
                          lineHeight: 1.38,
                          color: ie
                        },
                        children: [
                          /* @__PURE__ */ C.jsx("strong", { style: { color: K }, children: "So what? " }),
                          J.soWhat
                        ]
                      }
                    ),
                    /* @__PURE__ */ C.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          marginTop: $ ? 2 : 4,
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ C.jsx(
                            "a",
                            {
                              href: J.url,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: $ ? "7px 12px" : "8px 14px",
                                borderRadius: 999,
                                background: Ee.accent,
                                color: "#FFFFFF",
                                fontSize: $ ? 12 : 12.5,
                                fontWeight: 800,
                                textDecoration: "none",
                                whiteSpace: "nowrap"
                              },
                              children: J.isBriefingCover ? "Open solvX Briefing ↗" : "Read story ↗"
                            }
                          ),
                          !$ && /* @__PURE__ */ C.jsx("span", { style: { fontSize: 11, color: ie }, children: "Click die or press Space to roll" })
                        ]
                      }
                    )
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ C.jsx(
          "footer",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 12,
              flexShrink: 0
            },
            children: /* @__PURE__ */ C.jsx(
              Gp,
              {
                size: $ ? "sm" : "md",
                tone: p ? "light" : "dark",
                dialogTheme: p ? "solvx" : "light",
                image: "/solvx-og.png",
                title: "solvX AI Briefing",
                description: "Interactive 3D InfoDice for daily AI news from solvx.uk on Modern Flash."
              }
            )
          }
        )
      ]
    }
  );
}, xs = {
  id: "solvx",
  name: "solvX AI Briefing",
  version: "1.0.0",
  description: "Interactive 3D InfoDice stage powered by live AI news from https://solvx.uk/api/ai-news.json.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "#060A14",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%",
    autoPlay: !0
  }
};
function bg(s) {
  const i = s.container, l = F8.createRoot(i);
  let r = {
    ...xs.defaultProps,
    ...s.props,
    onComplete: () => {
      var f;
      (f = s.onComplete) == null || f.call(s), s.dispatchEvent("flash:complete", { id: xs.id });
    }
  };
  const o = (f) => {
    l.render(N8.createElement(_g, f));
  };
  return o(r), {
    play() {
      r = { ...r, autoPlay: !0 }, o(r);
    },
    pause() {
      r = { ...r, autoPlay: !1 }, o(r);
    },
    stop() {
      r = { ...r, autoPlay: !1 }, o(r);
    },
    destroy() {
      try {
        l.unmount();
      } catch (f) {
        console.warn("[SolvxMovie] Error during root unmount:", f);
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
const Cg = {
  manifest: xs,
  mount: bg
};
export {
  Cg as default,
  Cg as definition,
  xs as manifest,
  bg as mount
};
