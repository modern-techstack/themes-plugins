var X8 = Object.defineProperty;
var Z8 = (r, a, l) => a in r ? X8(r, a, { enumerable: !0, configurable: !0, writable: !0, value: l }) : r[a] = l;
var Zn = (r, a, l) => Z8(r, typeof a != "symbol" ? a + "" : a, l);
function wf(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var F1 = { exports: {} }, be = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var um;
function Q8() {
  if (um) return be;
  um = 1;
  var r = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function z(T) {
    return T === null || typeof T != "object" ? null : (T = S && T[S] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var C = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, E = Object.assign, k = {};
  function U(T, J, ce) {
    this.props = T, this.context = J, this.refs = k, this.updater = ce || C;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(T, J) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, J, "setState");
  }, U.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function V() {
  }
  V.prototype = U.prototype;
  function K(T, J, ce) {
    this.props = T, this.context = J, this.refs = k, this.updater = ce || C;
  }
  var L = K.prototype = new V();
  L.constructor = K, E(L, U.prototype), L.isPureReactComponent = !0;
  var Z = Array.isArray;
  function F() {
  }
  var D = { H: null, A: null, T: null, S: null }, G = Object.prototype.hasOwnProperty;
  function $(T, J, ce) {
    var se = ce.ref;
    return {
      $$typeof: r,
      type: T,
      key: J,
      ref: se !== void 0 ? se : null,
      props: ce
    };
  }
  function te(T, J) {
    return $(T.type, J, T.props);
  }
  function le(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function re(T) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ce) {
      return J[ce];
    });
  }
  var pe = /\/+/g;
  function he(T, J) {
    return typeof T == "object" && T !== null && T.key != null ? re("" + T.key) : J.toString(36);
  }
  function j(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(F, F) : (T.status = "pending", T.then(
          function(J) {
            T.status === "pending" && (T.status = "fulfilled", T.value = J);
          },
          function(J) {
            T.status === "pending" && (T.status = "rejected", T.reason = J);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function X(T, J, ce, se, xe) {
    var Te = typeof T;
    (Te === "undefined" || Te === "boolean") && (T = null);
    var ze = !1;
    if (T === null) ze = !0;
    else
      switch (Te) {
        case "bigint":
        case "string":
        case "number":
          ze = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case r:
            case a:
              ze = !0;
              break;
            case h:
              return ze = T._init, X(
                ze(T._payload),
                J,
                ce,
                se,
                xe
              );
          }
      }
    if (ze)
      return xe = xe(T), ze = se === "" ? "." + he(T, 0) : se, Z(xe) ? (ce = "", ze != null && (ce = ze.replace(pe, "$&/") + "/"), X(xe, J, ce, "", function(Gt) {
        return Gt;
      })) : xe != null && (le(xe) && (xe = te(
        xe,
        ce + (xe.key == null || T && T.key === xe.key ? "" : ("" + xe.key).replace(
          pe,
          "$&/"
        ) + "/") + ze
      )), J.push(xe)), 1;
    ze = 0;
    var ie = se === "" ? "." : se + ":";
    if (Z(T))
      for (var ge = 0; ge < T.length; ge++)
        se = T[ge], Te = ie + he(se, ge), ze += X(
          se,
          J,
          ce,
          Te,
          xe
        );
    else if (ge = z(T), typeof ge == "function")
      for (T = ge.call(T), ge = 0; !(se = T.next()).done; )
        se = se.value, Te = ie + he(se, ge++), ze += X(
          se,
          J,
          ce,
          Te,
          xe
        );
    else if (Te === "object") {
      if (typeof T.then == "function")
        return X(
          j(T),
          J,
          ce,
          se,
          xe
        );
      throw J = String(T), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ze;
  }
  function ee(T, J, ce) {
    if (T == null) return T;
    var se = [], xe = 0;
    return X(T, se, "", "", function(Te) {
      return J.call(ce, Te, xe++);
    }), se;
  }
  function I(T) {
    if (T._status === -1) {
      var J = T._result, ce = J();
      ce.then(
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = se, ce.status === void 0 && (ce.status = "fulfilled", ce.value = se));
        },
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = se, ce.status === void 0 && (ce.status = "rejected", ce.reason = se));
        }
      ), T._status === -1 && (T._status = 0, T._result = ce);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var oe = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function _e(T) {
    var J = D.T, ce = {};
    ce.types = J !== null ? J.types : null, D.T = ce;
    try {
      var se = T(), xe = D.S;
      xe !== null && xe(ce, se), typeof se == "object" && se !== null && typeof se.then == "function" && se.then(F, oe);
    } catch (Te) {
      oe(Te);
    } finally {
      J !== null && ce.types !== null && (J.types = ce.types), D.T = J;
    }
  }
  function Ne(T) {
    var J = D.T;
    if (J !== null) {
      var ce = J.types;
      ce === null ? J.types = [T] : ce.indexOf(T) === -1 && ce.push(T);
    } else _e(Ne.bind(null, T));
  }
  var ct = {
    map: ee,
    forEach: function(T, J, ce) {
      ee(
        T,
        function() {
          J.apply(this, arguments);
        },
        ce
      );
    },
    count: function(T) {
      var J = 0;
      return ee(T, function() {
        J++;
      }), J;
    },
    toArray: function(T) {
      return ee(T, function(J) {
        return J;
      }) || [];
    },
    only: function(T) {
      if (!le(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return be.Activity = v, be.Children = ct, be.Component = U, be.Fragment = l, be.Profiler = c, be.PureComponent = K, be.StrictMode = u, be.Suspense = g, be.ViewTransition = b, be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, be.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return D.H.useMemoCache(T);
    }
  }, be.addTransitionType = Ne, be.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, be.cacheSignal = function() {
    return null;
  }, be.cloneElement = function(T, J, ce) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var se = E({}, T.props), xe = T.key;
    if (J != null)
      for (Te in J.key !== void 0 && (xe = "" + J.key), J)
        !G.call(J, Te) || Te === "key" || Te === "__self" || Te === "__source" || Te === "ref" && J.ref === void 0 || (se[Te] = J[Te]);
    var Te = arguments.length - 2;
    if (Te === 1) se.children = ce;
    else if (1 < Te) {
      for (var ze = Array(Te), ie = 0; ie < Te; ie++)
        ze[ie] = arguments[ie + 2];
      se.children = ze;
    }
    return $(T.type, xe, se);
  }, be.createContext = function(T) {
    return T = {
      $$typeof: d,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: f,
      _context: T
    }, T;
  }, be.createElement = function(T, J, ce) {
    var se, xe = {}, Te = null;
    if (J != null)
      for (se in J.key !== void 0 && (Te = "" + J.key), J)
        G.call(J, se) && se !== "key" && se !== "__self" && se !== "__source" && (xe[se] = J[se]);
    var ze = arguments.length - 2;
    if (ze === 1) xe.children = ce;
    else if (1 < ze) {
      for (var ie = Array(ze), ge = 0; ge < ze; ge++)
        ie[ge] = arguments[ge + 2];
      xe.children = ie;
    }
    if (T && T.defaultProps)
      for (se in ze = T.defaultProps, ze)
        xe[se] === void 0 && (xe[se] = ze[se]);
    return $(T, Te, xe);
  }, be.createRef = function() {
    return { current: null };
  }, be.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, be.isValidElement = le, be.lazy = function(T) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: T },
      _init: I
    };
  }, be.memo = function(T, J) {
    return {
      $$typeof: y,
      type: T,
      compare: J === void 0 ? null : J
    };
  }, be.startTransition = _e, be.unstable_useCacheRefresh = function() {
    return D.H.useCacheRefresh();
  }, be.use = function(T) {
    return D.H.use(T);
  }, be.useActionState = function(T, J, ce) {
    return D.H.useActionState(T, J, ce);
  }, be.useCallback = function(T, J) {
    return D.H.useCallback(T, J);
  }, be.useContext = function(T) {
    return D.H.useContext(T);
  }, be.useDebugValue = function() {
  }, be.useDeferredValue = function(T, J) {
    return D.H.useDeferredValue(T, J);
  }, be.useEffect = function(T, J) {
    return D.H.useEffect(T, J);
  }, be.useEffectEvent = function(T) {
    return D.H.useEffectEvent(T);
  }, be.useId = function() {
    return D.H.useId();
  }, be.useImperativeHandle = function(T, J, ce) {
    return D.H.useImperativeHandle(T, J, ce);
  }, be.useInsertionEffect = function(T, J) {
    return D.H.useInsertionEffect(T, J);
  }, be.useLayoutEffect = function(T, J) {
    return D.H.useLayoutEffect(T, J);
  }, be.useMemo = function(T, J) {
    return D.H.useMemo(T, J);
  }, be.useOptimistic = function(T, J) {
    return D.H.useOptimistic(T, J);
  }, be.useReducer = function(T, J, ce) {
    return D.H.useReducer(T, J, ce);
  }, be.useRef = function(T) {
    return D.H.useRef(T);
  }, be.useState = function(T) {
    return D.H.useState(T);
  }, be.useSyncExternalStore = function(T, J, ce) {
    return D.H.useSyncExternalStore(
      T,
      J,
      ce
    );
  }, be.useTransition = function() {
    return D.H.useTransition();
  }, be.version = "19.3.1", be;
}
var om;
function Tf() {
  return om || (om = 1, F1.exports = Q8()), F1.exports;
}
var Y = Tf();
const q8 = /* @__PURE__ */ wf(Y);
var H1 = { exports: {} }, wu = {}, U1 = { exports: {} }, V1 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cm;
function K8() {
  return cm || (cm = 1, (function(r) {
    function a(j, X) {
      var ee = j.length;
      j.push(X);
      e: for (; 0 < ee; ) {
        var I = ee - 1 >>> 1, oe = j[I];
        if (0 < c(oe, X))
          j[I] = X, j[ee] = oe, ee = I;
        else break e;
      }
    }
    function l(j) {
      return j.length === 0 ? null : j[0];
    }
    function u(j) {
      if (j.length === 0) return null;
      var X = j[0], ee = j.pop();
      if (ee !== X) {
        j[0] = ee;
        e: for (var I = 0, oe = j.length, _e = oe >>> 1; I < _e; ) {
          var Ne = 2 * (I + 1) - 1, ct = j[Ne], T = Ne + 1, J = j[T];
          if (0 > c(ct, ee))
            T < oe && 0 > c(J, ct) ? (j[I] = J, j[T] = ee, I = T) : (j[I] = ct, j[Ne] = ee, I = Ne);
          else if (T < oe && 0 > c(J, ee))
            j[I] = J, j[T] = ee, I = T;
          else break e;
        }
      }
      return X;
    }
    function c(j, X) {
      var ee = j.sortIndex - X.sortIndex;
      return ee !== 0 ? ee : j.id - X.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      r.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, m = d.now();
      r.unstable_now = function() {
        return d.now() - m;
      };
    }
    var g = [], y = [], h = 1, v = null, b = 3, S = !1, z = !1, C = !1, E = !1, k = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function K(j) {
      for (var X = l(y); X !== null; ) {
        if (X.callback === null) u(y);
        else if (X.startTime <= j)
          u(y), X.sortIndex = X.expirationTime, a(g, X);
        else break;
        X = l(y);
      }
    }
    function L(j) {
      if (C = !1, K(j), !z)
        if (l(g) !== null)
          z = !0, Z || (Z = !0, le());
        else {
          var X = l(y);
          X !== null && he(L, X.startTime - j);
        }
    }
    var Z = !1, F = -1, D = 5, G = -1;
    function $() {
      return E ? !0 : !(r.unstable_now() - G < D);
    }
    function te() {
      if (E = !1, Z) {
        var j = r.unstable_now();
        G = j;
        var X = !0;
        try {
          e: {
            z = !1, C && (C = !1, U(F), F = -1), S = !0;
            var ee = b;
            try {
              t: {
                for (K(j), v = l(g); v !== null && !(v.expirationTime > j && $()); ) {
                  var I = v.callback;
                  if (typeof I == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var oe = I(
                      v.expirationTime <= j
                    );
                    if (j = r.unstable_now(), typeof oe == "function") {
                      v.callback = oe, K(j), X = !0;
                      break t;
                    }
                    v === l(g) && u(g), K(j);
                  } else u(g);
                  v = l(g);
                }
                if (v !== null) X = !0;
                else {
                  var _e = l(y);
                  _e !== null && he(
                    L,
                    _e.startTime - j
                  ), X = !1;
                }
              }
              break e;
            } finally {
              v = null, b = ee, S = !1;
            }
            X = void 0;
          }
        } finally {
          X ? le() : Z = !1;
        }
      }
    }
    var le;
    if (typeof V == "function")
      le = function() {
        V(te);
      };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), pe = re.port2;
      re.port1.onmessage = te, le = function() {
        pe.postMessage(null);
      };
    } else
      le = function() {
        k(te, 0);
      };
    function he(j, X) {
      F = k(function() {
        j(r.unstable_now());
      }, X);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, r.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < j ? Math.floor(1e3 / j) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, r.unstable_next = function(j) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = b;
      }
      var ee = b;
      b = X;
      try {
        return j();
      } finally {
        b = ee;
      }
    }, r.unstable_requestPaint = function() {
      E = !0;
    }, r.unstable_runWithPriority = function(j, X) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var ee = b;
      b = j;
      try {
        return X();
      } finally {
        b = ee;
      }
    }, r.unstable_scheduleCallback = function(j, X, ee) {
      var I = r.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? I + ee : I) : ee = I, j) {
        case 1:
          var oe = -1;
          break;
        case 2:
          oe = 250;
          break;
        case 5:
          oe = 1073741823;
          break;
        case 4:
          oe = 1e4;
          break;
        default:
          oe = 5e3;
      }
      return oe = ee + oe, j = {
        id: h++,
        callback: X,
        priorityLevel: j,
        startTime: ee,
        expirationTime: oe,
        sortIndex: -1
      }, ee > I ? (j.sortIndex = ee, a(y, j), l(g) === null && j === l(y) && (C ? (U(F), F = -1) : C = !0, he(L, ee - I))) : (j.sortIndex = oe, a(g, j), z || S || (z = !0, Z || (Z = !0, le()))), j;
    }, r.unstable_shouldYield = $, r.unstable_wrapCallback = function(j) {
      var X = b;
      return function() {
        var ee = b;
        b = X;
        try {
          return j.apply(this, arguments);
        } finally {
          b = ee;
        }
      };
    };
  })(V1)), V1;
}
var sm;
function J8() {
  return sm || (sm = 1, U1.exports = K8()), U1.exports;
}
var Y1 = { exports: {} }, Ut = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fm;
function I8() {
  if (fm) return Ut;
  fm = 1;
  var r = Tf();
  function a(h) {
    var v = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + h + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var u = {
    d: {
      f: l,
      r: function() {
        throw Error(a(522));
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
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function m(h, v, b) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === d ? d : "" + S,
      children: h,
      containerInfo: v,
      implementation: b
    };
  }
  var g = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(h, v) {
    if (h === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, Ut.browser = function(h) {
    return { $$typeof: f, _reason: h };
  }, Ut.createPortal = function(h, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return m(h, v, null, b);
  }, Ut.flushSync = function(h) {
    var v = g.T, b = u.p;
    try {
      if (g.T = null, u.p = 2, h) return h();
    } finally {
      g.T = v, u.p = b, u.d.f();
    }
  }, Ut.preconnect = function(h, v) {
    typeof h == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(h, v));
  }, Ut.prefetchDNS = function(h) {
    typeof h == "string" && u.d.D(h);
  }, Ut.preinit = function(h, v) {
    if (typeof h == "string" && v && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin), z = typeof v.integrity == "string" ? v.integrity : void 0, C = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? u.d.S(
        h,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: S,
          integrity: z,
          fetchPriority: C
        }
      ) : b === "script" && u.d.X(h, {
        crossOrigin: S,
        integrity: z,
        fetchPriority: C,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Ut.preinitModule = function(h, v) {
    if (typeof h == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          u.d.M(h, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && u.d.M(h);
  }, Ut.preload = function(h, v) {
    if (typeof h == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin);
      u.d.L(h, b, {
        crossOrigin: S,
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
  }, Ut.preloadModule = function(h, v) {
    if (typeof h == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        u.d.m(h, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else u.d.m(h);
  }, Ut.requestFormReset = function(h) {
    u.d.r(h);
  }, Ut.unstable_batchedUpdates = function(h, v) {
    return h(v);
  }, Ut.useFormState = function(h, v, b) {
    return g.H.useFormState(h, v, b);
  }, Ut.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Ut.version = "19.3.1", Ut;
}
var dm;
function gh() {
  if (dm) return Y1.exports;
  dm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), Y1.exports = I8(), Y1.exports;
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
var mm;
function W8() {
  if (mm) return wu;
  mm = 1;
  var r = J8(), a = Tf(), l = gh();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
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
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(u(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var s = o.alternate;
      if (s === null) {
        if (i = o.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (o.child === s.child) {
        for (s = o.child; s; ) {
          if (s === n) return g(o), e;
          if (s === i) return g(o), t;
          s = s.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== i.return) n = o, i = s;
      else {
        for (var p = !1, _ = o.child; _; ) {
          if (_ === n) {
            p = !0, n = o, i = s;
            break;
          }
          if (_ === i) {
            p = !0, i = o, n = s;
            break;
          }
          _ = _.sibling;
        }
        if (!p) {
          for (_ = s.child; _; ) {
            if (_ === n) {
              p = !0, n = s, i = o;
              break;
            }
            if (_ === i) {
              p = !0, i = s, n = o;
              break;
            }
            _ = _.sibling;
          }
          if (!p) throw Error(u(189));
        }
      }
      if (n.alternate !== i) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function h(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = h(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, i, o, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, i, o, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        i,
        o,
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
  function S(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function z(e) {
    var t = [null, null], n = b(e);
    return n === null || C(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function C(e, t, n, i) {
    for (; n !== null; ) {
      if (n === t) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && C(
        e,
        t,
        n.child,
        i
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function E(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var k = null, U = null;
  function V(e, t, n) {
    return e === n ? !0 : e === t ? (k = e, !0) : !1;
  }
  function K(e, t, n) {
    return e === n ? (U = e, !1) : e === t ? (U !== null && (k = e), !0) : !1;
  }
  function L(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Z(e, t, n) {
    for (var i = 0, o = e; o; o = n(o)) i++;
    o = 0;
    for (var s = t; s; s = n(s)) o++;
    for (; 0 < i - o; ) e = n(e), i--;
    for (; 0 < o - i; ) t = n(t), o--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var F = Object.assign, D = Symbol.for("react.element"), G = Symbol.for("react.transitional.element"), $ = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), pe = Symbol.for("react.consumer"), he = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), _e = Symbol.for("react.activity"), Ne = Symbol.for("react.legacy_hidden"), ct = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), J = Symbol.for("react.recoverable"), ce = Symbol.iterator;
  function se(e) {
    return e === null || typeof e != "object" ? null : (e = ce && e[ce] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case te:
        return "Fragment";
      case re:
        return "Profiler";
      case le:
        return "StrictMode";
      case X:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case _e:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case $:
          return "Portal";
        case he:
          return e.displayName || "Context";
        case pe:
          return (e._context.displayName || "Context") + ".Consumer";
        case j:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case I:
          return t = e.displayName || null, t !== null ? t : Te(e.type) || "Memo";
        case oe:
          t = e._payload, e = e._init;
          try {
            return Te(e(t));
          } catch {
          }
      }
    return null;
  }
  var ze = Array.isArray, ie = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Gt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, gn = [], Dn = -1;
  function Tt(e) {
    return { current: e };
  }
  function st(e) {
    0 > Dn || (e.current = gn[Dn], gn[Dn] = null, Dn--);
  }
  function Fe(e, t) {
    Dn++, gn[Dn] = e.current, e.current = t;
  }
  var qt = Tt(null), Wa = Tt(null), tn = Tt(null), Sl = Tt(null);
  function _t(e, t) {
    switch (Fe(tn, t), Fe(Wa, e), Fe(qt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? g3(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = g3(t), e = y3(t, e);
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
    st(qt), Fe(qt, e);
  }
  function wa() {
    st(qt), st(Wa), st(tn);
  }
  function Ni(e) {
    var t = e.memoizedState;
    t !== null && (dr._currentValue = t.memoizedState, Fe(Sl, e)), t = qt.current;
    var n = y3(t, e.type);
    t !== n && (Fe(Wa, e), Fe(qt, n));
  }
  function Ta(e) {
    Wa.current === e && (st(qt), st(Wa)), Sl.current === e && (st(Sl), dr._currentValue = Gt);
  }
  var wl, ki;
  function nn(e) {
    if (wl === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        wl = t && t[1] || "", ki = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + wl + e + ki;
  }
  var za = !1;
  function Aa(e, t) {
    if (!e || za) return "";
    za = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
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
                } catch (ne) {
                  var R = ne;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (ne) {
                  R = ne;
                }
                q = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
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
                  q && (N !== void 0 ? Object.defineProperty(e.prototype, "props", N) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ne) {
                R = ne;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (ne) {
            if (ne && R && typeof ne.stack == "string")
              return [ne.stack, R.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = i.DetermineComponentFrameRoot(), p = s[0], _ = s[1];
      if (p && _) {
        var w = p.split(`
`), M = _.split(`
`);
        for (o = i = 0; i < w.length && !w[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; o < M.length && !M[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (i === w.length || o === M.length)
          for (i = w.length - 1, o = M.length - 1; 1 <= i && 0 <= o && w[i] !== M[o]; )
            o--;
        for (; 1 <= i && 0 <= o; i--, o--)
          if (w[i] !== M[o]) {
            if (i !== 1 || o !== 1)
              do
                if (i--, o--, 0 > o || w[i] !== M[o]) {
                  var H = `
` + w[i].replace(" at new ", " at ");
                  return e.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", e.displayName)), H;
                }
              while (1 <= i && 0 <= o);
            break;
          }
      }
    } finally {
      za = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? nn(n) : "";
  }
  function os(e, t) {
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
        return Aa(e.type, !1);
      case 11:
        return Aa(e.type.render, !1);
      case 1:
        return Aa(e.type, !0);
      case 31:
        return nn("Activity");
      case 30:
        return nn("ViewTransition");
      default:
        return "";
    }
  }
  function Pa(e) {
    try {
      var t = "", n = null;
      do
        t += os(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var Ea = Object.prototype.hasOwnProperty, Ra = r.unstable_scheduleCallback, Fi = r.unstable_cancelCallback, $a = r.unstable_shouldYield, cs = r.unstable_requestPaint, Kt = r.unstable_now, no = r.unstable_getCurrentPriorityLevel, Hi = r.unstable_ImmediatePriority, ao = r.unstable_UserBlockingPriority, la = r.unstable_NormalPriority, ss = r.unstable_LowPriority, io = r.unstable_IdlePriority, fs = r.log, lo = r.unstable_setDisableYieldValue, Ui = null, W = null;
  function ae(e) {
    if (typeof fs == "function" && lo(e), W && typeof W.setStrictMode == "function")
      try {
        W.setStrictMode(Ui, e);
      } catch {
      }
  }
  var P = Math.clz32 ? Math.clz32 : ft, Oe = Math.log, Ce = Math.LN2;
  function ft(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Oe(e) / Ce | 0) | 0;
  }
  var Lt = 256, In = 262144, gt = 4194304;
  function He(e) {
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
  function jn(e, t, n) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var o = 0, s = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var _ = i & 134217727;
    return _ !== 0 ? (i = _ & ~s, i !== 0 ? o = He(i) : (p &= _, p !== 0 ? o = He(p) : n || (n = _ & ~e, n !== 0 && (o = He(n))))) : (_ = i & ~s, _ !== 0 ? o = He(_) : p !== 0 ? o = He(p) : n || (n = i & ~e, n !== 0 && (o = He(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & s) === 0 && (s = o & -o, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function Ba(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Mr(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - P(n), o = 1 << i;
        t |= e[i], n &= ~o;
      }
    return t;
  }
  function Tl(e, t) {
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
  function Or() {
    var e = gt;
    return gt <<= 1, (gt & 62914560) === 0 && (gt = 4194304), e;
  }
  function ra(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Vi(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ds(e, t, n, i, o, s) {
    var p = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var _ = e.entanglements, w = e.expirationTimes, M = e.hiddenUpdates;
    for (n = p & ~n; 0 < n; ) {
      var H = 31 - P(n), q = 1 << H;
      _[H] = 0, w[H] = -1;
      var R = M[H];
      if (R !== null)
        for (M[H] = null, H = 0; H < R.length; H++) {
          var N = R[H];
          N !== null && (N.lane &= -536870913);
        }
      n &= ~q;
    }
    i !== 0 && ua(e, i, 0), s !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(p & ~t));
  }
  function ua(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - P(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | n & 261930;
  }
  function ro(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - P(n), o = 1 << i;
      o & t | e[i] & t && (e[i] |= t), n &= ~o;
    }
  }
  function uo(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Lr(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Lr(e) {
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
  function ms(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qf() {
    var e = ge.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : em(e.type));
  }
  function Kf(e, t) {
    var n = ge.p;
    try {
      return ge.p = e, t();
    } finally {
      ge.p = n;
    }
  }
  var Ma = Math.random().toString(36).slice(2), Dt = "__reactFiber$" + Ma, an = "__reactProps$" + Ma, zl = "__reactContainer$" + Ma, Jf = "__reactEvents$" + Ma, r6 = "__reactListeners$" + Ma, u6 = "__reactHandles$" + Ma, If = "__reactResources$" + Ma, Dr = "__reactMarker$" + Ma, oo = "__reactLoad$" + Ma;
  function co(e) {
    delete e[Dt], delete e[an], delete e[r6], delete e[u6];
  }
  function Yi(e) {
    var t;
    if (t = e[Dt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[zl] || n[Dt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = D3(e); e !== null; ) {
            if (n = e[Dt]) return n;
            e = D3(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Al(e) {
    if (e = e[Dt] || e[zl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function jr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function El(e) {
    var t = e[If];
    return t || (t = e[If] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function At(e) {
    e[Dr] = !0;
  }
  function Wf(e) {
    e[oo] = void 0;
  }
  var Pf = /* @__PURE__ */ new Set(), $f = {};
  function Gi(e, t) {
    Rl(e, t), Rl(e + "Capture", t);
  }
  function Rl(e, t) {
    for ($f[e] = t, e = 0; e < t.length; e++)
      Pf.add(t[e]);
  }
  var o6 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), e2 = {}, t2 = {};
  function c6(e) {
    return Ea.call(t2, e) ? !0 : Ea.call(e2, e) ? !1 : o6.test(e) ? t2[e] = !0 : (e2[e] = !0, !1);
  }
  var je = !1;
  function n2() {
    var e = je;
    return je = !1, e;
  }
  function so(e, t, n) {
    if (c6(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function fo(e, t, n) {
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
  function Oa(e, t, n, i) {
    if (i === null) e.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, i);
    }
  }
  function yn(e) {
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
  function a2(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function s6(e, t, n) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var o = i.get, s = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(p) {
          n = "" + p, s.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(p) {
          n = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function hs(e) {
    if (!e._valueTracker) {
      var t = a2(e) ? "checked" : "value";
      e._valueTracker = s6(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function i2(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = a2(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  var f6 = /[\n"\\]/g;
  function Nn(e) {
    return e.replace(
      f6,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ps(e, t, n, i, o, s, p, _) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + yn(t)) : e.value !== "" + yn(t) && (e.value = "" + yn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? gs(e, yn(e.value)) : gs(e, yn(t)) : n != null ? gs(e, yn(n)) : i != null && e.removeAttribute("value"), o == null && s != null && (e.defaultChecked = !!s), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? e.name = "" + yn(_) : e.removeAttribute("name");
  }
  function l2(e, t, n, i, o, s, p, _) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        hs(e);
        return;
      }
      n = n != null ? "" + yn(n) : "", t = t != null ? "" + yn(t) : n, _ || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? o, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = _ ? e.checked : !!i, e.defaultChecked = !!i, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), hs(e);
  }
  function gs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Bl(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++)
        t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + yn(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, i && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function r2(e, t, n) {
    if (t != null && (t = "" + yn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + yn(n) : "";
  }
  function u2(e, t, n, i) {
    if (t == null) {
      if (i != null) {
        if (n != null) throw Error(u(92));
        if (ze(i)) {
          if (1 < i.length) throw Error(u(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), t = n;
    }
    n = yn(t), e.defaultValue = n, i = e.textContent, i === n && i !== "" && i !== null && (e.value = i), hs(e);
  }
  function Ml(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var d6 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function o2(e, t, n) {
    var i = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, n) : typeof n != "number" || n === 0 || d6.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function c2(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", je = !0);
      for (var o in t)
        i = t[o], t.hasOwnProperty(o) && n[o] !== i && (o2(e, o, i), je = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && o2(e, s, t[s]);
  }
  function ys(e) {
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
  var m6 = /* @__PURE__ */ new Map([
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
  ]), h6 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function mo(e) {
    return h6.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function oa() {
  }
  var vs = null;
  function _s(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ol = null, Ll = null;
  function s2(e) {
    var t = Al(e);
    if (t && (e = t.stateNode)) {
      var n = e[an] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ps(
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
              'input[name="' + Nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var i = n[t];
              if (i !== e && i.form === e.form) {
                var o = i[an] || null;
                if (!o) throw Error(u(90));
                ps(
                  i,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              i = n[t], i.form === e.form && i2(i);
          }
          break e;
        case "textarea":
          r2(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Bl(e, !!n.multiple, t, !1);
      }
    }
  }
  var bs = !1;
  function f2(e, t, n) {
    if (bs) return e(t, n);
    bs = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (bs = !1, (Ol !== null || Ll !== null) && (mc(), Ol && (t = Ol, e = Ll, Ll = Ol = null, s2(t), e)))
        for (t = 0; t < e.length; t++) s2(e[t]);
    }
  }
  function Nr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = n[an] || null;
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        u(231, t, typeof n)
      );
    return n;
  }
  var La = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), xs = !1;
  if (La)
    try {
      var kr = {};
      Object.defineProperty(kr, "passive", {
        get: function() {
          xs = !0;
        }
      }), window.addEventListener("test", kr, kr), window.removeEventListener("test", kr, kr);
    } catch {
      xs = !1;
    }
  var ei = null, Cs = null, ho = null;
  function d2() {
    if (ho) return ho;
    var e, t = Cs, n = t.length, i, o = "value" in ei ? ei.value : ei.textContent, s = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var p = n - e;
    for (i = 1; i <= p && t[n - i] === o[s - i]; i++) ;
    return ho = o.slice(e, 1 < i ? 1 - i : void 0);
  }
  function po(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function go() {
    return !0;
  }
  function m2() {
    return !1;
  }
  function Jt(e) {
    function t(n, i, o, s, p) {
      this._reactName = n, this._targetInst = o, this.type = i, this.nativeEvent = s, this.target = p, this.currentTarget = null;
      for (var _ in e)
        e.hasOwnProperty(_) && (n = e[_], this[_] = n ? n(s) : s[_]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? go : m2, this.isPropagationStopped = m2, this;
    }
    return F(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = go);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = go);
      },
      persist: function() {
      },
      isPersistent: go
    }), t;
  }
  var ti = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, yo = Jt(ti), Fr = F({}, ti, { view: 0, detail: 0 }), p6 = Jt(Fr), Ss, ws, Hr, vo = F({}, Fr, {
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
    getModifierState: zs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Hr && (Hr && e.type === "mousemove" ? (Ss = e.screenX - Hr.screenX, ws = e.screenY - Hr.screenY) : ws = Ss = 0, Hr = e), Ss);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ws;
    }
  }), h2 = Jt(vo), g6 = F({}, vo, { dataTransfer: 0 }), y6 = Jt(g6), v6 = F({}, Fr, { relatedTarget: 0 }), Ts = Jt(v6), _6 = F({}, ti, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), b6 = Jt(_6), x6 = F({}, ti, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), C6 = Jt(x6), S6 = F({}, ti, { data: 0 }), p2 = Jt(S6), w6 = {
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
  }, T6 = {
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
  }, z6 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function A6(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = z6[e]) ? !!t[e] : !1;
  }
  function zs() {
    return A6;
  }
  var E6 = F({}, Fr, {
    key: function(e) {
      if (e.key) {
        var t = w6[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = po(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? T6[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zs,
    charCode: function(e) {
      return e.type === "keypress" ? po(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? po(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), R6 = Jt(E6), B6 = F({}, vo, {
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
  }), g2 = Jt(B6), M6 = F({}, ti, { submitter: 0 }), O6 = Jt(M6), L6 = F({}, Fr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zs
  }), D6 = Jt(L6), j6 = F({}, ti, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), N6 = Jt(j6), k6 = F({}, vo, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), F6 = Jt(k6), H6 = F({}, ti, {
    newState: 0,
    oldState: 0,
    source: 0
  }), U6 = Jt(H6), V6 = [9, 13, 27, 32], As = La && "CompositionEvent" in window, Ur = null;
  La && "documentMode" in document && (Ur = document.documentMode);
  var Y6 = La && "TextEvent" in window && !Ur, y2 = La && (!As || Ur && 8 < Ur && 11 >= Ur), v2 = " ", _2 = !1;
  function b2(e, t) {
    switch (e) {
      case "keyup":
        return V6.indexOf(t.keyCode) !== -1;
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
  function x2(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dl = !1;
  function G6(e, t) {
    switch (e) {
      case "compositionend":
        return x2(t);
      case "keypress":
        return t.which !== 32 ? null : (_2 = !0, v2);
      case "textInput":
        return e = t.data, e === v2 && _2 ? null : e;
      default:
        return null;
    }
  }
  function X6(e, t) {
    if (Dl)
      return e === "compositionend" || !As && b2(e, t) ? (e = d2(), ho = Cs = ei = null, Dl = !1, e) : null;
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
        return y2 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Z6 = {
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
  function C2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Z6[e.type] : t === "textarea";
  }
  function S2(e, t, n, i) {
    Ol ? Ll ? Ll.push(i) : Ll = [i] : Ol = i, t = _c(t, "onChange"), 0 < t.length && (n = new yo(
      "onChange",
      "change",
      null,
      n,
      i
    ), e.push({ event: n, listeners: t }));
  }
  var Vr = null, Yr = null;
  function Q6(e) {
    s3(e, 0);
  }
  function _o(e) {
    var t = jr(e);
    if (i2(t)) return e;
  }
  function w2(e, t) {
    if (e === "change") return t;
  }
  var T2 = !1;
  if (La) {
    var Es;
    if (La) {
      var Rs = "oninput" in document;
      if (!Rs) {
        var z2 = document.createElement("div");
        z2.setAttribute("oninput", "return;"), Rs = typeof z2.oninput == "function";
      }
      Es = Rs;
    } else Es = !1;
    T2 = Es && (!document.documentMode || 9 < document.documentMode);
  }
  function A2() {
    Vr && (Vr.detachEvent("onpropertychange", E2), Yr = Vr = null);
  }
  function E2(e) {
    if (e.propertyName === "value" && _o(Yr)) {
      var t = [];
      S2(
        t,
        Yr,
        e,
        _s(e)
      ), f2(Q6, t);
    }
  }
  function q6(e, t, n) {
    e === "focusin" ? (A2(), Vr = t, Yr = n, Vr.attachEvent("onpropertychange", E2)) : e === "focusout" && A2();
  }
  function K6(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return _o(Yr);
  }
  function J6(e, t) {
    if (e === "click") return _o(t);
  }
  function I6(e, t) {
    if (e === "input" || e === "change")
      return _o(t);
  }
  function W6(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var vn = typeof Object.is == "function" ? Object.is : W6;
  function Gr(e, t) {
    if (vn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var o = n[i];
      if (!Ea.call(t, o) || !vn(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function Bs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function R2(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function B2(e, t) {
    var n = R2(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t)
          return { node: n, offset: t - e };
        e = i;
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
      n = R2(n);
    }
  }
  function M2(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? M2(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function O2(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Bs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Bs(e.document);
    }
    return t;
  }
  function Ms(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var P6 = La && "documentMode" in document && 11 >= document.documentMode, jl = null, Os = null, Xr = null, Ls = !1;
  function L2(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ls || jl == null || jl !== Bs(i) || (i = jl, "selectionStart" in i && Ms(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), Xr && Gr(Xr, i) || (Xr = i, i = _c(Os, "onSelect"), 0 < i.length && (t = new yo(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: i }), t.target = jl)));
  }
  function Xi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Nl = {
    animationend: Xi("Animation", "AnimationEnd"),
    animationiteration: Xi("Animation", "AnimationIteration"),
    animationstart: Xi("Animation", "AnimationStart"),
    transitionrun: Xi("Transition", "TransitionRun"),
    transitionstart: Xi("Transition", "TransitionStart"),
    transitioncancel: Xi("Transition", "TransitionCancel"),
    transitionend: Xi("Transition", "TransitionEnd")
  }, Ds = {}, D2 = {};
  La && (D2 = document.createElement("div").style, "AnimationEvent" in window || (delete Nl.animationend.animation, delete Nl.animationiteration.animation, delete Nl.animationstart.animation), "TransitionEvent" in window || delete Nl.transitionend.transition);
  function Zi(e) {
    if (Ds[e]) return Ds[e];
    if (!Nl[e]) return e;
    var t = Nl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in D2)
        return Ds[e] = t[n];
    return e;
  }
  var j2 = Zi("animationend"), N2 = Zi("animationiteration"), k2 = Zi("animationstart"), $6 = Zi("transitionrun"), ep = Zi("transitionstart"), tp = Zi("transitioncancel"), F2 = Zi("transitionend"), H2 = /* @__PURE__ */ new Map(), js = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  js.push("scrollEnd");
  function Wn(e, t) {
    H2.set(e, t), Gi(t, [e]);
  }
  var np = 0;
  function Da(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = ta.identifierPrefix;
    var n = np++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function U2(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = nr;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = e[n[i]];
        if (o != null) {
          if (o === "none") return "none";
          t = t == null ? o : t + (" " + o);
        }
      }
    return t ?? e.default;
  }
  function ja(e, t) {
    return e = U2(e), t = U2(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var bo = typeof reportError == "function" ? reportError : function(e) {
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
  }, kn = [], kl = 0, Ns = 0;
  function xo() {
    for (var e = kl, t = Ns = kl = 0; t < e; ) {
      var n = kn[t];
      kn[t++] = null;
      var i = kn[t];
      kn[t++] = null;
      var o = kn[t];
      kn[t++] = null;
      var s = kn[t];
      if (kn[t++] = null, i !== null && o !== null) {
        var p = i.pending;
        p === null ? o.next = o : (o.next = p.next, p.next = o), i.pending = o;
      }
      s !== 0 && V2(n, o, s);
    }
  }
  function Co(e, t, n, i) {
    kn[kl++] = e, kn[kl++] = t, kn[kl++] = n, kn[kl++] = i, Ns |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function ks(e, t, n, i) {
    return Co(e, t, n, i), So(e);
  }
  function Qi(e, t) {
    return Co(e, null, null, t), So(e);
  }
  function V2(e, t, n) {
    e.lanes |= n;
    var i = e.alternate;
    i !== null && (i.lanes |= n);
    for (var o = !1, s = e.return; s !== null; )
      s.childLanes |= n, i = s.alternate, i !== null && (i.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (o = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, o && t !== null && (o = 31 - P(n), e = s.hiddenUpdates, i = e[o], i === null ? e[o] = [t] : i.push(t), t.lane = n | 536870912), s) : null;
  }
  function So(e) {
    if (50 < du)
      throw du = 0, dc = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Fl = {};
  function ap(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, n, i) {
    return new ap(e, t, n, i);
  }
  function Fs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Na(e, t) {
    var n = e.alternate;
    return n === null ? (n = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Y2(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function wo(e, t, n, i, o, s) {
    var p = 0;
    if (i = e, typeof i == "function") Fs(i) && (p = 1);
    else if (typeof i == "string")
      p = M8(
        e,
        n,
        qt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case _e:
          return e = ln(31, n, t, o), e.elementType = _e, e.lanes = s, e;
        case te:
          return qi(n.children, o, s, t);
        case le:
          p = 8, o |= 24;
          break;
        case re:
          return e = ln(12, n, t, o | 2), e.elementType = re, e.lanes = s, e;
        case X:
          return e = ln(13, n, t, o), e.elementType = X, e.lanes = s, e;
        case ee:
          return e = ln(19, n, t, o), e.elementType = ee, e.lanes = s, e;
        case Ne:
        case T:
          return e = o | 32, e = ln(30, n, t, e), e.elementType = T, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case he:
                p = 10;
                break e;
              case pe:
                p = 9;
                break e;
              case j:
                p = 11;
                break e;
              case I:
                p = 14;
                break e;
              case oe:
                p = 16, i = null;
                break e;
            }
          p = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = ln(p, n, t, o), t.elementType = e, t.type = i, t.lanes = s, t;
  }
  function qi(e, t, n, i) {
    return e = ln(7, e, i, t), e.lanes = n, e;
  }
  function Hs(e, t, n) {
    return e = ln(6, e, null, t), e.lanes = n, e;
  }
  function G2(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Us(e, t, n) {
    return t = ln(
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
  var X2 = /* @__PURE__ */ new WeakMap();
  function Fn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = X2.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Pa(t)
      }, X2.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Pa(t)
    };
  }
  var Hl = [], Ul = 0, To = null, Zr = 0, Hn = [], Un = 0, ni = null, ca = 1, sa = "";
  function ka(e, t) {
    Hl[Ul++] = Zr, Hl[Ul++] = To, To = e, Zr = t;
  }
  function Z2(e, t, n) {
    Hn[Un++] = ca, Hn[Un++] = sa, Hn[Un++] = ni, ni = e;
    var i = ca;
    e = sa;
    var o = 32 - P(i) - 1;
    i &= ~(1 << o), n += 1;
    var s = 32 - P(t) + o;
    if (30 < s) {
      var p = o - o % 5;
      s = (i & (1 << p) - 1).toString(32), i >>= p, o -= p, ca = 1 << 32 - P(t) + o | n << o | i, sa = s + e;
    } else
      ca = 1 << s | n << o | i, sa = e;
  }
  function zo(e) {
    e.return !== null && (ka(e, 1), Z2(e, 1, 0));
  }
  function Vs(e) {
    for (; e === To; )
      To = Hl[--Ul], Hl[Ul] = null, Zr = Hl[--Ul], Hl[Ul] = null;
    for (; e === ni; )
      ni = Hn[--Un], Hn[Un] = null, sa = Hn[--Un], Hn[Un] = null, ca = Hn[--Un], Hn[Un] = null;
  }
  function Q2(e, t) {
    Hn[Un++] = ca, Hn[Un++] = sa, Hn[Un++] = ni, ca = t.id, sa = t.overflow, ni = e;
  }
  var Et = null, Pe = null, Ae = !1, ai = null, Vn = !1, Ys = Error(u(519));
  function ii(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Qr(Fn(t, e)), Ys;
  }
  function q2(e) {
    var t = e.stateNode, n = e.type, i = e.memoizedProps;
    switch (t[Dt] = e, t[an] = i, n) {
      case "dialog":
        Re("cancel", t), Re("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Re("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < hu.length; n++)
          Re(hu[n], t);
        break;
      case "source":
        Re("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Re("error", t), Re("load", t);
        break;
      case "details":
        Re("toggle", t);
        break;
      case "input":
        Re("invalid", t), l2(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        Re("invalid", t);
        break;
      case "textarea":
        Re("invalid", t), u2(t, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || i.suppressHydrationWarning === !0 || h3(t.textContent, n) ? (i.popover != null && (Re("beforetoggle", t), Re("toggle", t)), i.onScroll != null && Re("scroll", t), i.onScrollEnd != null && Re("scrollend", t), i.onClick != null && (t.onclick = oa), t = !0) : t = !1, t || ii(e, !0);
  }
  function Ao(e) {
    for (Et = e.return; Et; )
      switch (Et.tag) {
        case 5:
        case 31:
        case 13:
          Vn = !1;
          return;
        case 27:
        case 3:
          Vn = !0;
          return;
        default:
          Et = Et.return;
      }
  }
  function Vl(e) {
    if (e !== Et) return !1;
    if (!Ae) return Ao(e), Ae = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || v1(e.type, e.memoizedProps)), n = !n), n && Pe && ii(e), Ao(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Pe = L3(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Pe = L3(e);
    } else
      t === 27 ? (t = Pe, bi(e.type) ? (e = A1, A1 = null, Pe = e) : Pe = t) : Pe = Et ? Gn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ki() {
    Pe = Et = null, Ae = !1;
  }
  function Gs() {
    var e = ai;
    return e !== null && (on === null ? on = e : on.push.apply(
      on,
      e
    ), ai = null), e;
  }
  function Qr(e) {
    ai === null ? ai = [e] : ai.push(e);
  }
  var Xs = Tt(null), Ji = null, Fa = null;
  function li(e, t, n) {
    Fe(Xs, t._currentValue), t._currentValue = n;
  }
  function Ha(e) {
    e._currentValue = Xs.current, st(Xs);
  }
  function Eo(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Zs(e, t, n, i) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var s = o.dependencies;
      if (s !== null) {
        var p = o.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var _ = s;
          s = o;
          for (var w = 0; w < t.length; w++)
            if (_.context === t[w]) {
              s.lanes |= n, _ = s.alternate, _ !== null && (_.lanes |= n), Eo(
                s.return,
                n,
                e
              ), i || (p = null);
              break e;
            }
          s = _.next;
        }
      } else if (o.tag === 18) {
        if (p = o.return, p === null) throw Error(u(341));
        p.lanes |= n, s = p.alternate, s !== null && (s.lanes |= n), Eo(p, n, e), p = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, p = o.alternate, p !== null && (p.lanes |= n), Eo(
          o.return,
          n,
          e
        ), p = o.child, p = p !== null ? p.sibling : null) : p = o.child;
      if (p !== null) p.return = o;
      else
        for (p = o; p !== null; ) {
          if (p === e) {
            p = null;
            break;
          }
          if (o = p.sibling, o !== null) {
            o.return = p.return, p = o;
            break;
          }
          p = p.return;
        }
      o = p;
    }
  }
  function Ii(e, t, n, i) {
    e = null;
    for (var o = t, s = !1; o !== null; ) {
      if (!s) {
        if ((o.flags & 524288) !== 0) s = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var p = o.alternate;
        if (p === null) throw Error(u(387));
        if (p = p.memoizedProps, p !== null) {
          var _ = o.type;
          vn(o.pendingProps.value, p.value) || (e !== null ? e.push(_) : e = [_]);
        }
      } else if (o === Sl.current) {
        if (p = o.alternate, p === null) throw Error(u(387));
        p.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(dr) : e = [dr]);
      }
      o = o.return;
    }
    return e !== null && Zs(
      t,
      e,
      n,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Ro(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!vn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Wi(e) {
    Ji = e, Fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function jt(e) {
    return K2(Ji, e);
  }
  function Bo(e, t) {
    return Ji === null && Wi(e), K2(e, t);
  }
  function K2(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Fa === null) {
      if (e === null) throw Error(u(308));
      Fa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Fa = Fa.next = t;
    return n;
  }
  var ip = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, lp = r.unstable_scheduleCallback, rp = r.unstable_NormalPriority, bt = {
    $$typeof: he,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qs() {
    return {
      controller: new ip(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function qr(e) {
    e.refCount--, e.refCount === 0 && lp(rp, function() {
      e.controller.abort();
    });
  }
  function J2(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var Kr = null;
  function up(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Jr = null, qs = 0, Pi = 0, Yl = null;
  function op(e, t) {
    if (Jr === null) {
      var n = Jr = [];
      qs = 0, Pi = c1(), Yl = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return qs++, t.then(I2, I2), t;
  }
  function I2() {
    if (--qs === 0 && (Kr = null, Jr !== null)) {
      Yl !== null && (Yl.status = "fulfilled");
      var e = Jr;
      Jr = null, Pi = 0, Yl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function cp(e, t) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var o = 0; o < n.length; o++) (0, n[o])(t);
      },
      function(o) {
        for (i.status = "rejected", i.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), i;
  }
  var W2 = ie.S;
  ie.S = function(e, t) {
    if (G4 = Kt(), typeof t == "object" && t !== null && typeof t.then == "function" && op(e, t), Kr !== null)
      for (var n = rr; n !== null; )
        J2(n, Kr), n = n.next;
    if (n = e.types, n !== null) {
      for (var i = rr; i !== null; )
        J2(i, n), i = i.next;
      if (Pi !== 0) {
        i = Kr, i === null && (i = Kr = []);
        for (var o = 0; o < n.length; o++) {
          var s = n[o];
          i.indexOf(s) === -1 && i.push(s);
        }
      }
    }
    W2 !== null && W2(e, t);
  };
  var $i = Tt(null);
  function Ks() {
    var e = $i.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Mo(e, t) {
    t === null ? Fe($i, $i.current) : Fe($i, t.pool);
  }
  function P2() {
    var e = Ks();
    return e === null ? null : { parent: bt._currentValue, pool: e };
  }
  var Gl = Error(u(460)), Js = Error(u(474)), Oo = Error(u(542)), Lo = { then: function() {
  } };
  function $2(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function ed(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(oa, oa), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, nd(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(oa, oa);
        else {
          if (e = Ie, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var o = t;
                o.status = "fulfilled", o.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var o = t;
                o.status = "rejected", o.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, nd(e), e;
        }
        throw tl = t, Gl;
    }
  }
  function el(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (tl = n, Gl) : n;
    }
  }
  var tl = null;
  function td() {
    if (tl === null) throw Error(u(459));
    var e = tl;
    return tl = null, e;
  }
  function nd(e) {
    if (e === Gl || e === Oo)
      throw Error(u(483));
  }
  var Xl = null, Ir = 0;
  function Do(e) {
    var t = Ir;
    return Ir += 1, Xl === null && (Xl = []), ed(Xl, e, t);
  }
  function ri(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function jo(e, t) {
    throw t.$$typeof === D ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function ad(e) {
    function t(B, A) {
      if (e) {
        var O = B.deletions;
        O === null ? (B.deletions = [A], B.flags |= 16) : O.push(A);
      }
    }
    function n(B, A) {
      if (!e) return null;
      for (; A !== null; )
        t(B, A), A = A.sibling;
      return null;
    }
    function i(B) {
      for (var A = /* @__PURE__ */ new Map(); B !== null; )
        B.key === null ? A.set(B.index, B) : A.set(B.key, B), B = B.sibling;
      return A;
    }
    function o(B, A) {
      return B = Na(B, A), B.index = 0, B.sibling = null, B;
    }
    function s(B, A, O) {
      return B.index = O, e ? (O = B.alternate, O !== null ? (O = O.index, O < A ? (B.flags |= 2, A) : O) : (B.flags |= 134217730, A)) : (B.flags |= 1048576, A);
    }
    function p(B) {
      return e && B.alternate === null && (B.flags |= 134217730), B;
    }
    function _(B, A, O, Q) {
      return A === null || A.tag !== 6 ? (A = Hs(O, B.mode, Q), A.return = B, A) : (A = o(A, O), A.return = B, A);
    }
    function w(B, A, O, Q) {
      var ue = O.type;
      return ue === te ? (B = H(
        B,
        A,
        O.props.children,
        Q,
        O.key
      ), ri(B, O), B) : A !== null && (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === oe && el(ue) === A.type) ? (A = o(A, O.props), ri(A, O), A.return = B, A) : (A = wo(
        O.type,
        O.key,
        O.props,
        null,
        B.mode,
        Q
      ), ri(A, O), A.return = B, A);
    }
    function M(B, A, O, Q) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== O.containerInfo || A.stateNode.implementation !== O.implementation ? (A = Us(O, B.mode, Q), A.return = B, A) : (A = o(A, O.children || []), A.return = B, A);
    }
    function H(B, A, O, Q, ue) {
      return A === null || A.tag !== 7 ? (A = qi(
        O,
        B.mode,
        Q,
        ue
      ), A.return = B, A) : (A = o(A, O), A.return = B, A);
    }
    function q(B, A, O) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Hs(
          "" + A,
          B.mode,
          O
        ), A.return = B, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case G:
            return O = wo(
              A.type,
              A.key,
              A.props,
              null,
              B.mode,
              O
            ), ri(O, A), O.return = B, O;
          case $:
            return A = Us(
              A,
              B.mode,
              O
            ), A.return = B, A;
          case oe:
            return A = el(A), q(B, A, O);
        }
        if (ze(A) || se(A))
          return A = qi(
            A,
            B.mode,
            O,
            null
          ), A.return = B, A;
        if (typeof A.then == "function")
          return q(B, Do(A), O);
        if (A.$$typeof === he)
          return q(
            B,
            Bo(B, A),
            O
          );
        jo(B, A);
      }
      return null;
    }
    function R(B, A, O, Q) {
      var ue = A !== null ? A.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return ue !== null ? null : _(B, A, "" + O, Q);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case G:
            return O.key === ue ? w(B, A, O, Q) : null;
          case $:
            return O.key === ue ? M(B, A, O, Q) : null;
          case oe:
            return O = el(O), R(B, A, O, Q);
        }
        if (ze(O) || se(O))
          return ue !== null ? null : H(B, A, O, Q, null);
        if (typeof O.then == "function")
          return R(
            B,
            A,
            Do(O),
            Q
          );
        if (O.$$typeof === he)
          return R(
            B,
            A,
            Bo(B, O),
            Q
          );
        jo(B, O);
      }
      return null;
    }
    function N(B, A, O, Q, ue) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return B = B.get(O) || null, _(A, B, "" + Q, ue);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case G:
            return B = B.get(
              Q.key === null ? O : Q.key
            ) || null, w(A, B, Q, ue);
          case $:
            return B = B.get(
              Q.key === null ? O : Q.key
            ) || null, M(A, B, Q, ue);
          case oe:
            return Q = el(Q), N(
              B,
              A,
              O,
              Q,
              ue
            );
        }
        if (ze(Q) || se(Q))
          return B = B.get(O) || null, H(A, B, Q, ue, null);
        if (typeof Q.then == "function")
          return N(
            B,
            A,
            O,
            Do(Q),
            ue
          );
        if (Q.$$typeof === he)
          return N(
            B,
            A,
            O,
            Bo(A, Q),
            ue
          );
        jo(A, Q);
      }
      return null;
    }
    function ne(B, A, O, Q) {
      for (var ue = null, Me = null, de = A, ye = A = 0, St = null; de !== null && ye < O.length; ye++) {
        de.index > ye ? (St = de, de = null) : St = de.sibling;
        var De = R(
          B,
          de,
          O[ye],
          Q
        );
        if (De === null) {
          de === null && (de = St);
          break;
        }
        e && de && De.alternate === null && t(B, de), A = s(De, A, ye), Me === null ? ue = De : Me.sibling = De, Me = De, de = St;
      }
      if (ye === O.length)
        return n(B, de), Ae && ka(B, ye), ue;
      if (de === null) {
        for (; ye < O.length; ye++)
          de = q(B, O[ye], Q), de !== null && (A = s(
            de,
            A,
            ye
          ), Me === null ? ue = de : Me.sibling = de, Me = de);
        return Ae && ka(B, ye), ue;
      }
      for (de = i(de); ye < O.length; ye++)
        St = N(
          de,
          B,
          ye,
          O[ye],
          Q
        ), St !== null && (e && (De = St.alternate, De !== null && de.delete(De.key === null ? ye : De.key)), A = s(
          St,
          A,
          ye
        ), Me === null ? ue = St : Me.sibling = St, Me = St);
      return e && de.forEach(function(Ti) {
        return t(B, Ti);
      }), Ae && ka(B, ye), ue;
    }
    function fe(B, A, O, Q) {
      if (O == null) throw Error(u(151));
      for (var ue = null, Me = null, de = A, ye = A = 0, St = null, De = O.next(); de !== null && !De.done; ye++, De = O.next()) {
        de.index > ye ? (St = de, de = null) : St = de.sibling;
        var Ti = R(B, de, De.value, Q);
        if (Ti === null) {
          de === null && (de = St);
          break;
        }
        e && de && Ti.alternate === null && t(B, de), A = s(Ti, A, ye), Me === null ? ue = Ti : Me.sibling = Ti, Me = Ti, de = St;
      }
      if (De.done)
        return n(B, de), Ae && ka(B, ye), ue;
      if (de === null) {
        for (; !De.done; ye++, De = O.next())
          De = q(B, De.value, Q), De !== null && (A = s(De, A, ye), Me === null ? ue = De : Me.sibling = De, Me = De);
        return Ae && ka(B, ye), ue;
      }
      for (de = i(de); !De.done; ye++, De = O.next())
        De = N(de, B, ye, De.value, Q), De !== null && (e && (St = De.alternate, St !== null && de.delete(
          St.key === null ? ye : St.key
        )), A = s(De, A, ye), Me === null ? ue = De : Me.sibling = De, Me = De);
      return e && de.forEach(function(G8) {
        return t(B, G8);
      }), Ae && ka(B, ye), ue;
    }
    function we(B, A, O, Q) {
      if (typeof O == "object" && O !== null && O.type === te && O.key === null && O.props.ref === void 0 && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case G:
            e: {
              for (var ue = O.key; A !== null; ) {
                if (A.key === ue) {
                  if (ue = O.type, ue === te) {
                    if (A.tag === 7) {
                      n(
                        B,
                        A.sibling
                      ), Q = o(
                        A,
                        O.props.children
                      ), ri(Q, O), Q.return = B, B = Q;
                      break e;
                    }
                  } else if (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === oe && el(ue) === A.type) {
                    n(
                      B,
                      A.sibling
                    ), Q = o(A, O.props), ri(Q, O), Q.return = B, B = Q;
                    break e;
                  }
                  n(B, A);
                  break;
                } else t(B, A);
                A = A.sibling;
              }
              O.type === te ? (Q = qi(
                O.props.children,
                B.mode,
                Q,
                O.key
              ), ri(Q, O), Q.return = B, B = Q) : (Q = wo(
                O.type,
                O.key,
                O.props,
                null,
                B.mode,
                Q
              ), ri(Q, O), Q.return = B, B = Q);
            }
            return p(B);
          case $:
            e: {
              for (ue = O.key; A !== null; ) {
                if (A.key === ue)
                  if (A.tag === 4 && A.stateNode.containerInfo === O.containerInfo && A.stateNode.implementation === O.implementation) {
                    n(
                      B,
                      A.sibling
                    ), Q = o(A, O.children || []), Q.return = B, B = Q;
                    break e;
                  } else {
                    n(B, A);
                    break;
                  }
                else t(B, A);
                A = A.sibling;
              }
              Q = Us(O, B.mode, Q), Q.return = B, B = Q;
            }
            return p(B);
          case oe:
            return O = el(O), we(
              B,
              A,
              O,
              Q
            );
        }
        if (ze(O))
          return ne(
            B,
            A,
            O,
            Q
          );
        if (se(O)) {
          if (ue = se(O), typeof ue != "function") throw Error(u(150));
          return O = ue.call(O), fe(
            B,
            A,
            O,
            Q
          );
        }
        if (typeof O.then == "function")
          return we(
            B,
            A,
            Do(O),
            Q
          );
        if (O.$$typeof === he)
          return we(
            B,
            A,
            Bo(B, O),
            Q
          );
        jo(B, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint" ? (O = "" + O, A !== null && A.tag === 6 ? (n(B, A.sibling), Q = o(A, O), Q.return = B, B = Q) : (n(B, A), Q = Hs(O, B.mode, Q), Q.return = B, B = Q), p(B)) : n(B, A);
    }
    return function(B, A, O, Q) {
      try {
        Ir = 0;
        var ue = we(
          B,
          A,
          O,
          Q
        );
        return Xl = null, ue;
      } catch (de) {
        if (de === Gl || de === Oo) throw de;
        var Me = ln(29, de, null, B.mode);
        return Me.lanes = Q, Me.return = B, Me;
      } finally {
      }
    };
  }
  var nl = ad(!0), id = ad(!1), ui = !1;
  function Is(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ws(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function oi(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ci(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ke & 2) !== 0) {
      var o = i.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), i.pending = t, t = So(e), V2(e, null, n), t;
    }
    return Co(e, i, t, n), So(e);
  }
  function Wr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, ro(e, n);
    }
  }
  function Ps(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var o = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? o = s = p : s = s.next = p, n = n.next;
        } while (n !== null);
        s === null ? o = s = t : s = s.next = t;
      } else o = s = t;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: s,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var $s = !1;
  function Pr() {
    if ($s) {
      var e = Yl;
      if (e !== null) throw e;
    }
  }
  function $r(e, t, n, i) {
    $s = !1;
    var o = e.updateQueue;
    ui = !1;
    var s = o.firstBaseUpdate, p = o.lastBaseUpdate, _ = o.shared.pending;
    if (_ !== null) {
      o.shared.pending = null;
      var w = _, M = w.next;
      w.next = null, p === null ? s = M : p.next = M, p = w;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, _ = H.lastBaseUpdate, _ !== p && (_ === null ? H.firstBaseUpdate = M : _.next = M, H.lastBaseUpdate = w));
    }
    if (s !== null) {
      var q = o.baseState;
      p = 0, H = M = w = null, _ = s;
      do {
        var R = _.lane & -536870913, N = R !== _.lane;
        if (N ? (Be & R) === R : (i & R) === R) {
          R !== 0 && R === Pi && ($s = !0), H !== null && (H = H.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          e: {
            var ne = e, fe = _;
            R = t;
            var we = n;
            switch (fe.tag) {
              case 1:
                if (ne = fe.payload, typeof ne == "function") {
                  q = ne.call(we, q, R);
                  break e;
                }
                q = ne;
                break e;
              case 3:
                ne.flags = ne.flags & -65537 | 128;
              case 0:
                if (ne = fe.payload, R = typeof ne == "function" ? ne.call(we, q, R) : ne, R == null) break e;
                q = F({}, q, R);
                break e;
              case 2:
                ui = !0;
            }
          }
          R = _.callback, R !== null && (e.flags |= 64, N && (e.flags |= 8192), N = o.callbacks, N === null ? o.callbacks = [R] : N.push(R));
        } else
          N = {
            lane: R,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, H === null ? (M = H = N, w = q) : H = H.next = N, p |= R;
        if (_ = _.next, _ === null) {
          if (_ = o.shared.pending, _ === null)
            break;
          N = _, _ = N.next, N.next = null, o.lastBaseUpdate = N, o.shared.pending = null;
        }
      } while (!0);
      H === null && (w = q), o.baseState = w, o.firstBaseUpdate = M, o.lastBaseUpdate = H, s === null && (o.shared.lanes = 0), gi |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function ld(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function rd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        ld(n[e], t);
  }
  var si = Tt(null), No = Tt(0);
  function ud(e, t) {
    e = Xa, Fe(No, e), Fe(si, t), Xa = e | t.baseLanes;
  }
  function e0() {
    Fe(No, Xa), Fe(si, si.current);
  }
  function t0() {
    Xa = No.current, st(si), st(No);
  }
  var Nt = Tt(null), Xt = null;
  function fi(e) {
    var t = e.alternate;
    Fe(kt, kt.current & 1), Fe(Nt, e), Xt === null && (t === null || si.current !== null || t.memoizedState !== null) && (Xt = e);
  }
  function n0(e) {
    Fe(kt, kt.current), Fe(Nt, e), Xt === null && (Xt = e);
  }
  function od(e) {
    e.tag === 22 ? (Fe(kt, kt.current), Fe(Nt, e), Xt === null && (Xt = e)) : di();
  }
  function di() {
    Fe(kt, kt.current), Fe(Nt, Nt.current);
  }
  function _n(e) {
    st(Nt), Xt === e && (Xt = null), st(kt);
  }
  var kt = Tt(0);
  function eu(e, t) {
    Fe(Nt, Nt.current), Fe(kt, t);
  }
  function a0(e) {
    st(kt), st(Nt), Xt === e && (Xt = null);
  }
  function ko(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || T1(n) || z1(n)))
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
  var Ua = 0, Se = null, Qe = null, xt = null, Fo = !1, Zl = !1, al = !1, Ho = 0, tu = 0, Ql = null, sp = 0;
  function dt() {
    throw Error(u(321));
  }
  function i0(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!vn(e[n], t[n])) return !1;
    return !0;
  }
  function l0(e, t, n, i, o, s) {
    return Ua = s, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ie.H = e === null || e.memoizedState === null ? Zd : Qd, al = !1, s = n(i, o), al = !1, Zl && (s = sd(
      t,
      n,
      i,
      o
    )), cd(e), s;
  }
  function cd(e) {
    ie.H = Qo;
    var t = Qe !== null && Qe.next !== null;
    if (Ua = 0, xt = Qe = Se = null, Fo = !1, tu = 0, Ql = null, t) throw Error(u(300));
    e === null || Ct || (e = e.dependencies, e !== null && Ro(e) && (Ct = !0));
  }
  function sd(e, t, n, i) {
    Se = e;
    var o = 0;
    do {
      if (Zl && (Ql = null), tu = 0, Zl = !1, 25 <= o) throw Error(u(301));
      if (o += 1, xt = Qe = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      ie.H = vp, s = t(n, i);
    } while (Zl);
    return s;
  }
  function fp() {
    var e = ie.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? nu(t) : t, e = e.useState()[0], (Qe !== null ? Qe.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function r0() {
    var e = Ho !== 0;
    return Ho = 0, e;
  }
  function u0(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function o0(e) {
    if (Fo) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Fo = !1;
    }
    Ua = 0, xt = Qe = Se = null, Zl = !1, tu = Ho = 0, Ql = null;
  }
  function It() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return xt === null ? Se.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function yt() {
    if (Qe === null) {
      var e = Se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = xt === null ? Se.memoizedState : xt.next;
    if (t !== null)
      xt = t, Qe = e;
    else {
      if (e === null)
        throw Se.alternate === null ? Error(u(467)) : Error(u(310));
      Qe = e, e = {
        memoizedState: Qe.memoizedState,
        baseState: Qe.baseState,
        baseQueue: Qe.baseQueue,
        queue: Qe.queue,
        next: null
      }, xt === null ? Se.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function Uo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function nu(e) {
    var t = tu;
    return tu += 1, Ql === null && (Ql = []), e = ed(Ql, e, t), t = Se, (xt === null ? t.memoizedState : xt.next) === null && (t = t.alternate, ie.H = t === null || t.memoizedState === null ? Zd : Qd), e;
  }
  function Vo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return nu(e);
      if (e.$$typeof === J) return;
      if (e.$$typeof === he) return jt(e);
    }
    throw Error(u(438, String(e)));
  }
  function c0(e) {
    var t = null, n = Se.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var i = Se.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Uo(), Se.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), i = 0; i < e; i++)
        n[i] = ct;
    return t.index++, n;
  }
  function Va(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yo(e) {
    var t = yt();
    return s0(t, Qe, e);
  }
  function s0(e, t, n) {
    var i = e.queue;
    if (i === null) throw Error(u(311));
    i.lastRenderedReducer = n;
    var o = e.baseQueue, s = i.pending;
    if (s !== null) {
      if (o !== null) {
        var p = o.next;
        o.next = s.next, s.next = p;
      }
      t.baseQueue = o = s, i.pending = null;
    }
    if (s = e.baseState, o === null) e.memoizedState = s;
    else {
      t = o.next;
      var _ = p = null, w = null, M = t, H = !1;
      do {
        var q = M.lane & -536870913;
        if (q !== M.lane ? (Be & q) === q : (Ua & q) === q) {
          var R = M.revertLane;
          if (R === 0)
            w !== null && (w = w.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), q === Pi && (H = !0);
          else if ((Ua & R) === R) {
            M = M.next, R === Pi && (H = !0);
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
            }, w === null ? (_ = w = q, p = s) : w = w.next = q, Se.lanes |= R, gi |= R;
          q = M.action, al && n(s, q), s = M.hasEagerState ? M.eagerState : n(s, q);
        } else
          R = {
            lane: q,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, w === null ? (_ = w = R, p = s) : w = w.next = R, Se.lanes |= q, gi |= q;
        M = M.next;
      } while (M !== null && M !== t);
      if (w === null ? p = s : w.next = _, !vn(s, e.memoizedState) && (Ct = !0, H && (n = Yl, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = p, e.baseQueue = w, i.lastRenderedState = s;
    }
    return o === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function f0(e) {
    var t = yt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, o = n.pending, s = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var p = o = o.next;
      do
        s = e(s, p.action), p = p.next;
      while (p !== o);
      vn(s, t.memoizedState) || (Ct = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, i];
  }
  function fd(e, t, n) {
    var i = Se, o = yt(), s = Ae;
    if (s) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var p = !vn(
      (Qe || o).memoizedState,
      n
    );
    if (p && (o.memoizedState = n, Ct = !0), o = o.queue, h0(hd.bind(null, i, o, e), [
      e
    ]), e = o.getSnapshot !== t || p || xt !== null && (xt.memoizedState.tag & 1) !== 0, ql(
      e ? 9 : 8,
      { destroy: void 0 },
      md.bind(null, i, o, n, t),
      null
    ), e) {
      if (i.flags |= 2048, Ie === null) throw Error(u(349));
      s || (Ua & 127) !== 0 || dd(i, t, n);
    }
    return n;
  }
  function dd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Se.updateQueue, t === null ? (t = Uo(), Se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function md(e, t, n, i) {
    t.value = n, t.getSnapshot = i, pd(t) && gd(e);
  }
  function hd(e, t, n) {
    return n(function() {
      pd(t) && gd(e);
    });
  }
  function pd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !vn(e, n);
    } catch {
      return !0;
    }
  }
  function gd(e) {
    var t = Qi(e, 2);
    t !== null && cn(t, e, 2);
  }
  function d0(e) {
    var t = It();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), al) {
        ae(!0);
        try {
          n();
        } finally {
          ae(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Va,
      lastRenderedState: e
    }, t;
  }
  function yd(e, t, n, i) {
    return e.baseState = n, s0(
      e,
      Qe,
      typeof i == "function" ? i : Va
    );
  }
  function dp(e, t, n, i, o) {
    if (Zo(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(p) {
          s.listeners.push(p);
        }
      };
      ie.T !== null ? n(!0) : s.isTransition = !1, i(s), n = t.pending, n === null ? (s.next = t.pending = s, vd(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function vd(e, t) {
    var n = t.action, i = t.payload, o = e.state;
    if (t.isTransition) {
      var s = ie.T, p = {};
      p.types = s !== null ? s.types : null, ie.T = p;
      try {
        var _ = n(o, i), w = ie.S;
        w !== null && w(p, _), _d(e, t, _);
      } catch (M) {
        m0(e, t, M);
      } finally {
        s !== null && p.types !== null && (s.types = p.types), ie.T = s;
      }
    } else
      try {
        s = n(o, i), _d(e, t, s);
      } catch (M) {
        m0(e, t, M);
      }
  }
  function _d(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        bd(e, t, i);
      },
      function(i) {
        return m0(e, t, i);
      }
    ) : bd(e, t, n);
  }
  function bd(e, t, n) {
    t.status = "fulfilled", t.value = n, xd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, vd(e, n)));
  }
  function m0(e, t, n) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = n, xd(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function xd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Cd(e, t) {
    return t;
  }
  function Sd(e, t) {
    if (Ae) {
      var n = Ie.formState;
      if (n !== null) {
        e: {
          var i = Se;
          if (Ae) {
            if (Pe) {
              t: {
                for (var o = Pe, s = Vn; o.nodeType !== 8; ) {
                  if (!s) {
                    o = null;
                    break t;
                  }
                  if (o = Gn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break t;
                  }
                }
                s = o.data, o = s === "F!" || s === "F" ? o : null;
              }
              if (o) {
                Pe = Gn(
                  o.nextSibling
                ), i = o.data === "F!";
                break e;
              }
            }
            ii(i);
          }
          i = !1;
        }
        i && (t = n[0]);
      }
    }
    return n = It(), n.memoizedState = n.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cd,
      lastRenderedState: t
    }, n.queue = i, n = Yd.bind(
      null,
      Se,
      i
    ), i.dispatch = n, i = d0(!1), s = _0.bind(
      null,
      Se,
      !1,
      i.queue
    ), i = It(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = o, n = dp.bind(
      null,
      Se,
      o,
      s,
      n
    ), o.dispatch = n, i.memoizedState = e, [t, n, !1];
  }
  function wd(e) {
    var t = yt();
    return Td(t, Qe, e);
  }
  function Td(e, t, n) {
    if (t = s0(
      e,
      t,
      Cd
    )[0], e = Yo(Va)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = nu(t);
      } catch (p) {
        throw p === Gl ? Oo : p;
      }
    else i = t;
    t = yt();
    var o = t.queue, s = o.dispatch;
    return n !== t.memoizedState && (Se.flags |= 2048, ql(
      9,
      { destroy: void 0 },
      mp.bind(null, o, n),
      null
    )), [i, s, e];
  }
  function mp(e, t) {
    e.action = t;
  }
  function zd(e) {
    var t = yt(), n = Qe;
    if (n !== null)
      return Td(t, n, e);
    yt(), t = t.memoizedState, n = yt();
    var i = n.queue.dispatch;
    return n.memoizedState = e, [t, i, !1];
  }
  function ql(e, t, n, i) {
    return e = { tag: e, create: n, deps: i, inst: t, next: null }, t = Se.updateQueue, t === null && (t = Uo(), Se.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e), e;
  }
  function Ad() {
    return yt().memoizedState;
  }
  function Go(e, t, n, i) {
    var o = It();
    Se.flags |= e, o.memoizedState = ql(
      1 | t,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function Xo(e, t, n, i) {
    var o = yt();
    i = i === void 0 ? null : i;
    var s = o.memoizedState.inst;
    Qe !== null && i !== null && i0(i, Qe.memoizedState.deps) ? o.memoizedState = ql(t, s, n, i) : (Se.flags |= e, o.memoizedState = ql(
      1 | t,
      s,
      n,
      i
    ));
  }
  function Ed(e, t) {
    Go(8390656, 8, e, t);
  }
  function h0(e, t) {
    Xo(2048, 8, e, t);
  }
  function hp(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = Uo(), Se.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Rd(e) {
    var t = yt().memoizedState;
    return hp({ ref: t, nextImpl: e }), function() {
      if ((ke & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Bd(e, t) {
    return Xo(4, 2, e, t);
  }
  function Md(e, t) {
    return Xo(4, 4, e, t);
  }
  function Od(e, t) {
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
  function Ld(e, t, n) {
    n = n != null ? n.concat([e]) : null, Xo(4, 4, Od.bind(null, t, e), n);
  }
  function p0() {
  }
  function Dd(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return t !== null && i0(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function jd(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    if (t !== null && i0(t, i[1]))
      return i[0];
    if (i = e(), al) {
      ae(!0);
      try {
        e();
      } finally {
        ae(!1);
      }
    }
    return n.memoizedState = [i, t], i;
  }
  function g0(e, t, n) {
    return n === void 0 || (Ua & 1073741824) !== 0 && (Be & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Z4(), Se.lanes |= e, gi |= e, n);
  }
  function Nd(e, t, n, i) {
    return vn(n, t) ? n : si.current !== null ? (e = g0(e, n, i), vn(e, t) || (Ct = !0), e) : (Ua & 106) === 0 || (Ua & 1073741824) !== 0 && (Be & 261930) === 0 ? (Ct = !0, e.memoizedState = n) : (e = Z4(), Se.lanes |= e, gi |= e, t);
  }
  function kd(e, t, n, i, o) {
    var s = ge.p;
    ge.p = s !== 0 && 8 > s ? s : 8;
    var p = ie.T, _ = {};
    _.types = p !== null ? p.types : null, ie.T = _, _0(e, !1, t, n);
    try {
      var w = o(), M = ie.S;
      if (M !== null && M(_, w), w !== null && typeof w == "object" && typeof w.then == "function") {
        var H = cp(
          w,
          i
        );
        au(
          e,
          t,
          H,
          Sn(e)
        );
      } else
        au(
          e,
          t,
          i,
          Sn(e)
        );
    } catch (q) {
      au(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Sn()
      );
    } finally {
      ge.p = s, p !== null && _.types !== null && (p.types = _.types), ie.T = p;
    }
  }
  function pp() {
  }
  function y0(e, t, n, i) {
    if (e.tag !== 5) throw Error(u(476));
    var o = Fd(e).queue;
    kd(
      e,
      o,
      t,
      Gt,
      n === null ? pp : function() {
        return Hd(e), n(i);
      }
    );
  }
  function Fd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Gt,
      baseState: Gt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Va,
        lastRenderedState: Gt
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
        lastRenderedReducer: Va,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Hd(e) {
    var t = Fd(e);
    t.next === null && (t = e.alternate.memoizedState), au(
      e,
      t.next.queue,
      {},
      Sn()
    );
  }
  function v0() {
    return jt(dr);
  }
  function Ud() {
    return yt().memoizedState;
  }
  function Vd() {
    return yt().memoizedState;
  }
  function gp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Sn();
          e = oi(n);
          var i = ci(t, e, n);
          i !== null && (cn(i, t, n), Wr(i, t, n)), t = { cache: Qs() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function yp(e, t, n) {
    var i = Sn();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zo(e) ? Gd(t, n) : (n = ks(e, t, n, i), n !== null && (cn(n, e, i), Xd(n, t, i)));
  }
  function Yd(e, t, n) {
    var i = Sn();
    au(e, t, n, i);
  }
  function au(e, t, n, i) {
    var o = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Zo(e)) Gd(t, o);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var p = t.lastRenderedState, _ = s(p, n);
          if (o.hasEagerState = !0, o.eagerState = _, vn(_, p))
            return Co(e, t, o, 0), Ie === null && xo(), !1;
        } catch {
        } finally {
        }
      if (n = ks(e, t, o, i), n !== null)
        return cn(n, e, i), Xd(n, t, i), !0;
    }
    return !1;
  }
  function _0(e, t, n, i) {
    if (i = {
      lane: 2,
      revertLane: c1(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zo(e)) {
      if (t) throw Error(u(479));
    } else
      t = ks(
        e,
        n,
        i,
        2
      ), t !== null && cn(t, e, 2);
  }
  function Zo(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function Gd(e, t) {
    Zl = Fo = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Xd(e, t, n) {
    if ((n & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, ro(e, n);
    }
  }
  var Qo = {
    readContext: jt,
    use: Vo,
    useCallback: dt,
    useContext: dt,
    useEffect: dt,
    useImperativeHandle: dt,
    useLayoutEffect: dt,
    useInsertionEffect: dt,
    useMemo: dt,
    useReducer: dt,
    useRef: dt,
    useState: dt,
    useDebugValue: dt,
    useDeferredValue: dt,
    useTransition: dt,
    useSyncExternalStore: dt,
    useId: dt,
    useHostTransitionStatus: dt,
    useFormState: dt,
    useActionState: dt,
    useOptimistic: dt,
    useMemoCache: dt,
    useCacheRefresh: dt,
    useEffectEvent: dt
  }, Zd = {
    readContext: jt,
    use: Vo,
    useCallback: function(e, t) {
      return It().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: jt,
    useEffect: Ed,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Go(
        4194308,
        4,
        Od.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Go(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Go(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = It();
      t = t === void 0 ? null : t;
      var i = e();
      if (al) {
        ae(!0);
        try {
          e();
        } finally {
          ae(!1);
        }
      }
      return n.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, n) {
      var i = It();
      if (n !== void 0) {
        var o = n(t);
        if (al) {
          ae(!0);
          try {
            n(t);
          } finally {
            ae(!1);
          }
        }
      } else o = t;
      return i.memoizedState = i.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, i.queue = e, e = e.dispatch = yp.bind(
        null,
        Se,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = It();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = d0(e);
      var t = e.queue, n = Yd.bind(null, Se, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: p0,
    useDeferredValue: function(e, t) {
      var n = It();
      return g0(n, e, t);
    },
    useTransition: function() {
      var e = d0(!1);
      return e = kd.bind(
        null,
        Se,
        e.queue,
        !0,
        !1
      ), It().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var i = Se, o = It();
      if (Ae) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), Ie === null)
          throw Error(u(349));
        (Be & 127) !== 0 || dd(i, t, n);
      }
      o.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return o.queue = s, Ed(hd.bind(null, i, s, e), [
        e
      ]), i.flags |= 2048, ql(
        9,
        { destroy: void 0 },
        md.bind(
          null,
          i,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = It(), t = Ie.identifierPrefix;
      if (Ae) {
        var n = sa, i = ca;
        n = (i & ~(1 << 32 - P(i) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ho++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = sp++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: v0,
    useFormState: Sd,
    useActionState: Sd,
    useOptimistic: function(e) {
      var t = It();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = _0.bind(
        null,
        Se,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: c0,
    useCacheRefresh: function() {
      return It().memoizedState = gp.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = It(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((ke & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Qd = {
    readContext: jt,
    use: Vo,
    useCallback: Dd,
    useContext: jt,
    useEffect: h0,
    useImperativeHandle: Ld,
    useInsertionEffect: Bd,
    useLayoutEffect: Md,
    useMemo: jd,
    useReducer: Yo,
    useRef: Ad,
    useState: function() {
      return Yo(Va);
    },
    useDebugValue: p0,
    useDeferredValue: function(e, t) {
      var n = yt();
      return Nd(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Yo(Va)[0], t = yt().memoizedState;
      return [
        typeof e == "boolean" ? e : nu(e),
        t
      ];
    },
    useSyncExternalStore: fd,
    useId: Ud,
    useHostTransitionStatus: v0,
    useFormState: wd,
    useActionState: wd,
    useOptimistic: function(e, t) {
      var n = yt();
      return yd(n, Qe, e, t);
    },
    useMemoCache: c0,
    useCacheRefresh: Vd,
    useEffectEvent: Rd
  }, vp = {
    readContext: jt,
    use: Vo,
    useCallback: Dd,
    useContext: jt,
    useEffect: h0,
    useImperativeHandle: Ld,
    useInsertionEffect: Bd,
    useLayoutEffect: Md,
    useMemo: jd,
    useReducer: f0,
    useRef: Ad,
    useState: function() {
      return f0(Va);
    },
    useDebugValue: p0,
    useDeferredValue: function(e, t) {
      var n = yt();
      return Qe === null ? g0(n, e, t) : Nd(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = f0(Va)[0], t = yt().memoizedState;
      return [
        typeof e == "boolean" ? e : nu(e),
        t
      ];
    },
    useSyncExternalStore: fd,
    useId: Ud,
    useHostTransitionStatus: v0,
    useFormState: zd,
    useActionState: zd,
    useOptimistic: function(e, t) {
      var n = yt();
      return Qe !== null ? yd(n, Qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: c0,
    useCacheRefresh: Vd,
    useEffectEvent: Rd
  };
  function b0(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : F({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var x0 = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var i = Sn(), o = oi(i);
      o.payload = t, n != null && (o.callback = n), t = ci(e, o, i), t !== null && (cn(t, e, i), Wr(t, e, i));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var i = Sn(), o = oi(i);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ci(e, o, i), t !== null && (cn(t, e, i), Wr(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Sn(), i = oi(n);
      i.tag = 2, t != null && (i.callback = t), t = ci(e, i, n), t !== null && (cn(t, e, n), Wr(t, e, n));
    }
  };
  function qd(e, t, n, i, o, s, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, s, p) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, i) || !Gr(o, s) : !0;
  }
  function Kd(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && x0.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var i in t)
        i !== "ref" && (n[i] = t[i]);
    }
    if (e = e.defaultProps) {
      n === t && (n = F({}, n));
      for (var o in e)
        n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function Jd(e) {
    bo(e);
  }
  function Id(e) {
    console.error(e);
  }
  function Wd(e) {
    bo(e);
  }
  function qo(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Pd(e, t, n) {
    try {
      var i = e.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function C0(e, t, n) {
    return n = oi(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      qo(e, t);
    }, n;
  }
  function $d(e) {
    return e = oi(e), e.tag = 3, e;
  }
  function e4(e, t, n, i) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var s = i.value;
      e.payload = function() {
        return o(s);
      }, e.callback = function() {
        Pd(t, n, i);
      };
    }
    var p = n.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Pd(t, n, i), typeof o != "function" && (yi === null ? yi = /* @__PURE__ */ new Set([this]) : yi.add(this));
      var _ = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function _p(e, t, n, i, o) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = n.alternate, t !== null && Ii(
        t,
        n,
        o,
        !0
      ), n = Nt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Xt === null ? hc() : n.alternate === null && mt === 0 && (mt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, i === Lo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), r1(e, i, o)), !1;
          case 22:
            return n.flags |= 65536, i === Lo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), r1(e, i, o)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return r1(e, i, o), hc(), !1;
    }
    if (Ae)
      return t = Nt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, i !== Ys && (e = Error(u(422), { cause: i }), Qr(Fn(e, n)))) : (i !== Ys && (t = Error(u(423), {
        cause: i
      }), Qr(
        Fn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, i = Fn(i, n), o = C0(
        e.stateNode,
        i,
        o
      ), Ps(e, o), mt !== 4 && (mt = 2)), !1;
    var s = Error(u(520), { cause: i });
    if (s = Fn(s, n), fu === null ? fu = [s] : fu.push(s), mt !== 4 && (mt = 2), t === null) return !0;
    i = Fn(i, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = C0(n.stateNode, i, e), Ps(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (yi === null || !yi.has(s))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = $d(o), e4(
              o,
              e,
              n,
              i
            ), Ps(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var S0 = Error(u(461)), Ct = !1;
  function zt(e, t, n, i) {
    t.child = e === null ? id(t, null, n, i) : nl(
      t,
      e.child,
      n,
      i
    );
  }
  function t4(e, t, n, i, o) {
    n = n.render;
    var s = t.ref;
    if ("ref" in i) {
      var p = {};
      for (var _ in i)
        _ !== "ref" && (p[_] = i[_]);
    } else p = i;
    return Wi(t), i = l0(
      e,
      t,
      n,
      p,
      s,
      o
    ), _ = r0(), e !== null && !Ct ? (u0(e, t, o), Ya(e, t, o)) : (Ae && _ && zo(t), t.flags |= 1, zt(e, t, i, o), t.child);
  }
  function n4(e, t, n, i, o) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Fs(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, a4(
        e,
        t,
        s,
        i,
        o
      )) : (e = wo(
        n.type,
        null,
        i,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !M0(e, o)) {
      var p = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Gr, n(p, i) && e.ref === t.ref)
        return Ya(e, t, o);
    }
    return t.flags |= 1, e = Na(s, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function a4(e, t, n, i, o) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Gr(s, i) && e.ref === t.ref)
        if (Ct = !1, t.pendingProps = i = s, M0(e, o))
          (e.flags & 131072) !== 0 && (Ct = !0);
        else
          return t.lanes = e.lanes, Ya(e, t, o);
    }
    return w0(
      e,
      t,
      n,
      i,
      o
    );
  }
  function i4(e, t, n, i) {
    var o = i.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (i = t.child = e.child, o = 0; i !== null; )
            o = o | i.lanes | i.childLanes, i = i.sibling;
          i = o & ~s;
        } else i = 0, t.child = null;
        return l4(
          e,
          t,
          s,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Mo(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? ud(t, s) : e0(), od(t);
      else
        return i = t.lanes = 536870912, l4(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          i
        );
    } else
      s !== null ? (Mo(t, s.cachePool), ud(t, s), di(), t.memoizedState = null) : (e !== null && Mo(t, null), e0(), di());
    return zt(e, t, o, n), t.child;
  }
  function iu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function l4(e, t, n, i, o) {
    var s = Ks();
    return s = s === null ? null : { parent: bt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && Mo(t, null), e0(), od(t), e !== null && Ii(e, t, i, !0), t.childLanes = o, null;
  }
  function Ko(e, t) {
    return t = Jo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function r4(e, t, n) {
    return nl(t, e.child, null, n), e = Ko(t, t.pendingProps), e.flags |= 2, _n(t), t.memoizedState = null, e;
  }
  function bp(e, t, n) {
    var i = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ae) {
        if (i.mode === "hidden")
          return e = Ko(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, iu(null, e);
        if (n0(t), (e = Pe) ? (e = O3(
          e,
          Vn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ni !== null ? { id: ca, overflow: sa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = G2(e), n.return = t, t.child = n, Et = t, Pe = null)) : e = null, e === null) throw ii(t);
        return t.lanes = 536870912, null;
      }
      return Ko(t, i);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var p = s.dehydrated;
      if (n0(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = r4(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (Ct || Ii(e, t, n, !1), o = (n & e.childLanes) !== 0, Ct || o) {
        if (si.current === null) {
          if (i = Ie, i !== null && (p = uo(i, n), p !== 0 && p !== s.retryLane))
            throw s.retryLane = p, Qi(e, p), cn(i, e, p), S0;
          hc();
        }
        t = r4(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, Pe = Gn(p.nextSibling), Et = t, Ae = !0, ai = null, Vn = !1, e !== null && Q2(t, e), t = Ko(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Na(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Kl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function w0(e, t, n, i, o) {
    return Wi(t), n = l0(
      e,
      t,
      n,
      i,
      void 0,
      o
    ), i = r0(), e !== null && !Ct ? (u0(e, t, o), Ya(e, t, o)) : (Ae && i && zo(t), t.flags |= 1, zt(e, t, n, o), t.child);
  }
  function u4(e, t, n, i, o, s) {
    return Wi(t), t.updateQueue = null, n = sd(
      t,
      i,
      n,
      o
    ), cd(e), i = r0(), e !== null && !Ct ? (u0(e, t, s), Ya(e, t, s)) : (Ae && i && zo(t), t.flags |= 1, zt(e, t, n, s), t.child);
  }
  function o4(e, t, n, i, o) {
    if (Wi(t), t.stateNode === null) {
      var s = Fl, p = n.contextType;
      typeof p == "object" && p !== null && (s = jt(p)), s = new n(i, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = x0, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = i, s.state = t.memoizedState, s.refs = {}, Is(t), p = n.contextType, s.context = typeof p == "object" && p !== null ? jt(p) : Fl, s.state = t.memoizedState, p = n.getDerivedStateFromProps, typeof p == "function" && (b0(
        t,
        n,
        p,
        i
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (p = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), p !== s.state && x0.enqueueReplaceState(s, s.state, null), $r(t, i, s, o), Pr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      s = t.stateNode;
      var _ = t.memoizedProps, w = il(n, _);
      s.props = w;
      var M = s.context, H = n.contextType;
      p = Fl, typeof H == "object" && H !== null && (p = jt(H));
      var q = n.getDerivedStateFromProps;
      H = typeof q == "function" || typeof s.getSnapshotBeforeUpdate == "function", _ = t.pendingProps !== _, H || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (_ || M !== p) && Kd(
        t,
        s,
        i,
        p
      ), ui = !1;
      var R = t.memoizedState;
      s.state = R, $r(t, i, s, o), Pr(), M = t.memoizedState, _ || R !== M || ui ? (typeof q == "function" && (b0(
        t,
        n,
        q,
        i
      ), M = t.memoizedState), (w = ui || qd(
        t,
        n,
        w,
        i,
        R,
        M,
        p
      )) ? (H || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = M), s.props = i, s.state = M, s.context = p, i = w) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      s = t.stateNode, Ws(e, t), p = t.memoizedProps, H = il(n, p), s.props = H, q = t.pendingProps, R = s.context, M = n.contextType, w = Fl, typeof M == "object" && M !== null && (w = jt(M)), _ = n.getDerivedStateFromProps, (M = typeof _ == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (p !== q || R !== w) && Kd(
        t,
        s,
        i,
        w
      ), ui = !1, R = t.memoizedState, s.state = R, $r(t, i, s, o), Pr();
      var N = t.memoizedState;
      p !== q || R !== N || ui || e !== null && e.dependencies !== null && Ro(e.dependencies) ? (typeof _ == "function" && (b0(
        t,
        n,
        _,
        i
      ), N = t.memoizedState), (H = ui || qd(
        t,
        n,
        H,
        i,
        R,
        N,
        w
      ) || e !== null && e.dependencies !== null && Ro(e.dependencies)) ? (M || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, N, w), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        i,
        N,
        w
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = N), s.props = i, s.state = N, s.context = w, i = H) : (typeof s.componentDidUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return s = i, Kl(e, t), i = (t.flags & 128) !== 0, s || i ? (s = t.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && i ? (t.child = nl(
      t,
      e.child,
      null,
      o
    ), t.child = nl(
      t,
      null,
      n,
      o
    )) : zt(e, t, n, o), t.memoizedState = s.state, e = t.child) : e = Ya(
      e,
      t,
      o
    ), e;
  }
  function c4(e, t, n, i) {
    return Ki(), t.flags |= 256, zt(e, t, n, i), t.child;
  }
  var T0 = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function z0(e) {
    return { baseLanes: e, cachePool: P2() };
  }
  function A0(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Cn), e;
  }
  function s4(e, t, n) {
    var i = t.pendingProps, o = !1, s = (t.flags & 128) !== 0, p;
    if ((p = s) || (p = e !== null && e.memoizedState === null ? !1 : (kt.current & 2) !== 0), p && (o = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ae) {
        if (o ? fi(t) : di(), (e = Pe) ? (e = O3(
          e,
          Vn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ni !== null ? { id: ca, overflow: sa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = G2(e), n.return = t, t.child = n, Et = t, Pe = null)) : e = null, e === null) throw ii(t);
        return z1(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = i.children, i = i.fallback, o ? (di(), o = t.mode, s = Jo(
        { mode: "hidden", children: s },
        o
      ), i = qi(
        i,
        o,
        n,
        null
      ), s.return = t, i.return = t, s.sibling = i, t.child = s, i = t.child, i.memoizedState = z0(n), i.childLanes = A0(
        e,
        p,
        n
      ), t.memoizedState = T0, iu(null, i)) : (fi(t), E0(t, s));
    }
    var _ = e.memoizedState;
    if (_ !== null) {
      var w = _.dehydrated;
      if (w !== null)
        return xp(
          e,
          t,
          s,
          p,
          i,
          w,
          _,
          n
        );
    }
    return o ? (di(), o = i.fallback, s = t.mode, _ = e.child, w = _.sibling, i = Na(_, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = _.subtreeFlags & 1206910976, w !== null ? o = Na(w, o) : (o = qi(
      o,
      s,
      n,
      null
    ), o.flags |= 2), o.return = t, i.return = t, i.sibling = o, t.child = i, iu(null, i), i = t.child, o = e.child.memoizedState, o === null ? o = z0(n) : (s = o.cachePool, s !== null ? (_ = bt._currentValue, s = s.parent !== _ ? { parent: _, pool: _ } : s) : s = P2(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: s
    }), i.memoizedState = o, i.childLanes = A0(
      e,
      p,
      n
    ), t.memoizedState = T0, iu(e.child, i)) : (fi(t), n = e.child, e = n.sibling, n = Na(n, {
      mode: "visible",
      children: i.children
    }), n.return = t, n.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function E0(e, t) {
    return t = Jo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Jo(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function Io(e, t, n) {
    return nl(t, e.child, null, n), e = E0(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function xp(e, t, n, i, o, s, p, _) {
    if (n)
      return t.flags & 256 ? (fi(t), t.flags &= -257, Io(
        e,
        t,
        _
      )) : t.memoizedState !== null ? (di(), t.child = e.child, t.flags |= 128, null) : (di(), s = o.fallback, p = t.mode, o = Jo(
        { mode: "visible", children: o.children },
        p
      ), s = qi(
        s,
        p,
        _,
        null
      ), s.flags |= 2, o.return = t, s.return = t, o.sibling = s, t.child = o, nl(t, e.child, null, _), o = t.child, o.memoizedState = z0(_), o.childLanes = A0(
        e,
        i,
        _
      ), t.memoizedState = T0, iu(null, o));
    if (fi(t), z1(s)) {
      if (i = s.nextSibling && s.nextSibling.dataset, i) var w = i.dgst;
      return i = w, i !== "" && (o = Error(u(419)), o.stack = "", o.digest = i, Qr({ value: o, source: null, stack: null })), Io(
        e,
        t,
        _
      );
    }
    if (Ct || Ii(e, t, _, !1), i = (_ & e.childLanes) !== 0, Ct || i) {
      if (si.current !== null)
        return Io(
          e,
          t,
          _
        );
      if (i = Ie, i !== null && (o = uo(
        i,
        _
      ), o !== 0 && o !== p.retryLane))
        throw p.retryLane = o, Qi(e, o), cn(i, e, o), S0;
      return T1(s) || hc(), Io(
        e,
        t,
        _
      );
    }
    return T1(s) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, Pe = Gn(s.nextSibling), Et = t, Ae = !0, ai = null, Vn = !1, e !== null && Q2(t, e), t = E0(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function f4(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Eo(e.return, t, n);
  }
  function d4(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && ko(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Wo(e, t, n, i, o, s) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: o,
      treeForkCount: s
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = i, p.tail = n, p.tailMode = o, p.treeForkCount = s);
  }
  function R0(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function B0(e, t, n) {
    var i = t.pendingProps, o = i.revealOrder, s = i.tail;
    i = i.children;
    var p = kt.current;
    if (t.flags & 128)
      return eu(t, p), null;
    var _ = (p & 2) !== 0;
    if (_ ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, eu(t, p), o === "backwards" && e !== null ? (R0(e), zt(e, t, i, n), R0(e)) : zt(e, t, i, n), i = Ae ? Zr : 0, !_ && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && f4(e, n, t);
        else if (e.tag === 19)
          f4(e, n, t);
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
    switch (o) {
      case "backwards":
        n = d4(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, R0(t)), Wo(
          t,
          !0,
          o,
          null,
          s,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && ko(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Wo(
          t,
          !0,
          n,
          null,
          s,
          i
        );
        break;
      case "together":
        Wo(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = d4(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Wo(
          t,
          !1,
          o,
          n,
          s,
          i
        );
    }
    return t.child;
  }
  function m4(e, t, n) {
    var i = t.pendingProps;
    return li(t, t.type, i.value), zt(e, t, i.children, n), t.child;
  }
  function Ya(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), gi |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Ii(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = Na(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Na(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function M0(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ro(e)));
  }
  function Cp(e, t, n) {
    switch (t.tag) {
      case 3:
        _t(t, t.stateNode.containerInfo), li(t, bt, e.memoizedState.cache), Ki();
        break;
      case 27:
      case 5:
        Ni(t);
        break;
      case 4:
        _t(t, t.stateNode.containerInfo);
        break;
      case 10:
        li(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, n0(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return fi(t), t.flags |= 128, null;
          i = Ii(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return i || (n & o) !== 0 ? s4(e, t, n) : (fi(t), e = Ya(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        fi(t);
        break;
      case 19:
        if (t.flags & 128)
          return B0(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, i = (n & t.childLanes) !== 0, i || (Ii(
          e,
          t,
          n,
          !1
        ), i = (n & t.childLanes) !== 0), o) {
          if (i)
            return B0(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), eu(t, kt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, i4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        li(t, bt, e.memoizedState.cache);
    }
    return Ya(e, t, n);
  }
  function h4(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ct = !0;
      else {
        if (!M0(e, n) && (t.flags & 128) === 0)
          return Ct = !1, Cp(
            e,
            t,
            n
          );
        Ct = (e.flags & 131072) !== 0;
      }
    else
      Ct = !1, Ae && (t.flags & 1048576) !== 0 && Z2(t, Zr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = el(t.elementType), t.type = e, typeof e == "function")
            Fs(e) ? (i = il(e, i), t.tag = 1, t = o4(
              null,
              t,
              e,
              i,
              n
            )) : (t.tag = 0, t = w0(
              null,
              t,
              e,
              i,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === j) {
                t.tag = 11, t = t4(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (o === I) {
                t.tag = 14, t = n4(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (o === he) {
                t.tag = 10, t.type = e, t = m4(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Te(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return w0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return i = t.type, o = il(
          i,
          t.pendingProps
        ), o4(
          e,
          t,
          i,
          o,
          n
        );
      case 3:
        e: {
          if (_t(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          i = t.pendingProps;
          var s = t.memoizedState;
          o = s.element, Ws(e, t), $r(t, i, null, n);
          var p = t.memoizedState;
          if (i = p.cache, li(t, bt, i), i !== s.cache && Zs(
            t,
            [bt],
            n,
            !0
          ), Pr(), i = p.element, s.isDehydrated)
            if (s = {
              element: i,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = c4(
                e,
                t,
                i,
                n
              );
              break e;
            } else if (i !== o) {
              o = Fn(
                Error(u(424)),
                t
              ), Qr(o), t = c4(
                e,
                t,
                i,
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
              for (Pe = Gn(e.firstChild), Et = t, Ae = !0, ai = null, Vn = !0, n = id(
                t,
                null,
                i,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Ki(), i === o) {
              t = Ya(
                e,
                t,
                n
              );
              break e;
            }
            zt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Kl(e, t), e === null ? (n = H3(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ae || (t.stateNode = v3(
          t.type,
          t.pendingProps,
          tn.current,
          t
        )) : t.memoizedState = H3(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ni(t), e === null && Ae && (i = t.stateNode = j3(
          t.type,
          t.pendingProps,
          tn.current
        ), Et = t, Vn = !0, o = Pe, bi(t.type) ? (A1 = o, Pe = Gn(i.firstChild)) : Pe = o), zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Kl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ae && ((o = i = Pe) && (i = g8(
          i,
          t.type,
          t.pendingProps,
          Vn
        ), i !== null ? (t.stateNode = i, Et = t, Pe = Gn(i.firstChild), Vn = !1, o = !0) : o = !1), o || ii(t)), Ni(t), o = t.type, s = t.pendingProps, p = e !== null ? e.memoizedProps : null, i = s.children, v1(o, s) ? i = null : p !== null && v1(o, p) && (t.flags |= 32), t.memoizedState !== null && (o = l0(
          e,
          t,
          fp,
          null,
          null,
          n
        ), dr._currentValue = o), Kl(e, t), zt(e, t, i, n), t.child;
      case 6:
        return e === null && Ae && ((e = n = Pe) && (n = y8(
          n,
          t.pendingProps,
          Vn
        ), n !== null ? (t.stateNode = n, Et = t, Pe = null, e = !0) : e = !1), e || ii(t)), null;
      case 13:
        return s4(e, t, n);
      case 4:
        return _t(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = nl(
          t,
          null,
          i,
          n
        ) : zt(e, t, i, n), t.child;
      case 11:
        return t4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return i = t.pendingProps, Kl(e, t), zt(e, t, i, n), t.child;
      case 8:
        return zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return m4(e, t, n);
      case 9:
        return o = t.type._context, i = t.pendingProps.children, Wi(t), o = jt(o), i = i(o), t.flags |= 1, zt(e, t, i, n), t.child;
      case 14:
        return n4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return a4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return B0(e, t, n);
      case 31:
        return bp(e, t, n);
      case 22:
        return i4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Wi(t), i = jt(bt), e === null ? (o = Ks(), o === null && (o = Ie, s = Qs(), o.pooledCache = s, s.refCount++, s !== null && (o.pooledCacheLanes |= n), o = s), t.memoizedState = { parent: i, cache: o }, Is(t), li(t, bt, o)) : ((e.lanes & n) !== 0 && (Ws(e, t), $r(t, null, null, n), Pr()), o = e.memoizedState, s = t.memoizedState, o.parent !== i ? (o = { parent: i, cache: i }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), li(t, bt, i)) : (i = s.cache, li(t, bt, i), i !== o.cache && Zs(
          t,
          [bt],
          n,
          !0
        ))), zt(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ae && zo(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : Kl(e, t), zt(e, t, i.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Ga(e) {
    e.flags |= 4;
  }
  function O0(e, t, n, i, o) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? G3(t, i) : G3(t, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (J4()) e.flags |= 8192;
        else
          throw tl = Lo, Js;
    } else e.flags &= -16777217;
  }
  function p4(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !X3(t))
      if (J4()) e.flags |= 8192;
      else
        throw tl = Lo, Js;
  }
  function Po(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Or() : 536870912, e.lanes |= t, $l |= t);
  }
  function lu(e, t) {
    if (!Ae)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function $e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t)
      for (var o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, i |= o.subtreeFlags & 1206910976, i |= o.flags & 1206910976, o.return = e, o = o.sibling;
    else
      for (o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, i |= o.subtreeFlags, i |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Sp(e, t, n) {
    var i = t.pendingProps;
    switch (Vs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return $e(t), null;
      case 1:
        return $e(t), null;
      case 3:
        return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Ha(bt), wa(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Vl(t) ? Ga(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Gs())), $e(t), null;
      case 26:
        var o = t.type, s = t.memoizedState;
        return e === null ? (Ga(t), s !== null ? ($e(t), p4(t, s)) : ($e(t), O0(
          t,
          o,
          null,
          i,
          n
        ))) : s ? s !== e.memoizedState ? (Ga(t), $e(t), p4(t, s)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && Ga(t), $e(t), O0(
          t,
          o,
          e,
          i,
          n
        )), null;
      case 27:
        if (Ta(t), n = tn.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Ga(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), t.subtreeFlags &= -33554433, null;
          }
          e = qt.current, Vl(t) ? q2(t) : (e = j3(o, i, n), t.stateNode = e, Ga(t));
        }
        return $e(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ta(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Ga(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = qt.current, Vl(t))
            q2(t);
          else {
            var p = gu(
              tn.current
            );
            switch (s) {
              case 1:
                s = p.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                s = p.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    s = p.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    s = p.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    s = p.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof i.is == "string" ? p.createElement("select", {
                      is: i.is
                    }) : p.createElement("select"), i.multiple ? s.multiple = !0 : i.size && (s.size = i.size);
                    break;
                  default:
                    s = typeof i.is == "string" ? p.createElement(o, { is: i.is }) : p.createElement(o);
                }
            }
            s[Dt] = t, s[an] = i;
            e: for (p = t.child; p !== null; ) {
              if (p.tag === 5 || p.tag === 6)
                s.appendChild(p.stateNode);
              else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                p.child.return = p, p = p.child;
                continue;
              }
              if (p === t) break e;
              for (; p.sibling === null; ) {
                if (p.return === null || p.return === t)
                  break e;
                p = p.return;
              }
              p.sibling.return = p.return, p = p.sibling;
            }
            t.stateNode = s;
            e: switch (Ht(s, o, i), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Ga(t);
          }
        }
        return $e(t), t.subtreeFlags &= -33554433, O0(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && Ga(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = tn.current, Vl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, i = null, o = Et, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  i = o.memoizedProps;
              }
            e[Dt] = t, e = !!(e.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || h3(e.nodeValue, n)), e || ii(t, !0);
          } else
            e = gu(e).createTextNode(
              i
            ), e[Dt] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Vl(t), n !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[Dt] = t;
            } else
              Ki(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            n = Gs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (_n(t), t) : (_n(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return $e(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = Vl(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(u(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(u(317));
              o[Dt] = t;
            } else
              Ki(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), o = !1;
          } else
            o = Gs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (_n(t), t) : (_n(t), null);
        }
        return _n(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, o = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (o = i.alternate.memoizedState.cachePool.pool), s = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (s = i.memoizedState.cachePool.pool), s !== o && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Po(t, t.updateQueue), $e(t), null);
      case 4:
        return wa(), e === null && m1(t.stateNode.containerInfo), t.flags |= 67108864, $e(t), null;
      case 10:
        return Ha(t.type), $e(t), null;
      case 19:
        if (a0(t), i = t.memoizedState, i === null) return $e(t), null;
        if (o = (t.flags & 128) !== 0, s = i.rendering, s === null)
          if (o) lu(i, !1);
          else {
            if (mt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = ko(e), s !== null) {
                  for (t.flags |= 128, lu(i, !1), e = s.updateQueue, t.updateQueue = e, Po(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Y2(n, e), n = n.sibling;
                  return eu(
                    t,
                    kt.current & 1 | 2
                  ), Ae && ka(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && Kt() > sc && (t.flags |= 128, o = !0, lu(i, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = ko(s), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Po(t, e), lu(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !s.alternate && !Ae)
                return $e(t), null;
            } else
              2 * Kt() - i.renderingStartTime > sc && n !== 536870912 && (t.flags |= 128, o = !0, lu(i, !1), t.lanes = 4194304);
          i.isBackwards ? (s.sibling = t.child, t.child = s) : (e = i.last, e !== null ? e.sibling = s : t.child = s, i.last = s);
        }
        if (i.tail !== null) {
          e = i.tail;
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Kt(), e.sibling = null, s = kt.current, s = o ? s & 1 | 2 : s & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || Ae ? eu(t, s) : (n = s, Fe(Nt, t), Fe(kt, n), Xt === null && (Xt = t)), Ae && ka(t, i.treeForkCount), e;
        }
        return $e(t), null;
      case 22:
      case 23:
        return _n(t), t0(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), n = t.updateQueue, n !== null && Po(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && st($i), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ha(bt), $e(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, $e(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function wp(e, t) {
    switch (Vs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ha(bt), wa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ta(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (_n(t), t.alternate === null)
            throw Error(u(340));
          Ki();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (_n(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          Ki();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return a0(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return wa(), null;
      case 10:
        return Ha(t.type), null;
      case 22:
      case 23:
        return _n(t), t0(), e !== null && st($i), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ha(bt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function g4(e, t) {
    switch (Vs(t), t.tag) {
      case 3:
        Ha(bt), wa();
        break;
      case 26:
      case 27:
      case 5:
        Ta(t);
        break;
      case 4:
        wa();
        break;
      case 31:
        t.memoizedState !== null && _n(t);
        break;
      case 13:
        _n(t);
        break;
      case 19:
        a0(t);
        break;
      case 10:
        Ha(t.type);
        break;
      case 22:
      case 23:
        _n(t), t0(), e !== null && st($i);
        break;
      case 24:
        Ha(bt);
    }
  }
  function ru(e, t) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            i = void 0;
            var s = n.create, p = n.inst;
            i = s(), p.destroy = i;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (_) {
      Xe(t, t.return, _);
    }
  }
  function mi(e, t, n) {
    try {
      var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var s = o.next;
        i = s;
        do {
          if ((i.tag & e) === e) {
            var p = i.inst, _ = p.destroy;
            if (_ !== void 0) {
              p.destroy = void 0, o = t;
              var w = n, M = _;
              try {
                M();
              } catch (H) {
                Xe(
                  o,
                  w,
                  H
                );
              }
            }
          }
          i = i.next;
        } while (i !== s);
      }
    } catch (H) {
      Xe(t, t.return, H);
    }
  }
  function y4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        rd(t, n);
      } catch (i) {
        Xe(e, e.return, i);
      }
    }
  }
  function v4(e, t, n) {
    n.props = il(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Xe(e, t, i);
    }
  }
  function fa(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            var o = e.stateNode, s = Da(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== s) && (o.ref = T3(s)), i = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new wn(e);
              v(
                e.child,
                !1,
                h8,
                p,
                void 0,
                void 0
              ), e.stateNode = p;
            }
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(i) : n.current = i;
      }
    } catch (_) {
      Xe(e, t, _);
    }
  }
  function Ft(e, t) {
    var n = e.ref, i = e.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (o) {
          Xe(e, t, o);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Xe(e, t, o);
        }
      else n.current = null;
  }
  function $o(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        M3(
          e.stateNode,
          t[n]
        );
  }
  function _4(e) {
    for (var t = e.return; t !== null && (D0(t) && M3(e.stateNode, t.stateNode), !L0(t)); )
      t = t.return;
  }
  function uu(e) {
    for (var t = e.return; t !== null && (D0(t) && p8(e.stateNode, t.stateNode), !L0(t)); )
      t = t.return;
  }
  function L0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function D0(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function j0(e) {
    var t = e.type, n = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break e;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (o) {
      Xe(e, e.return, o);
    }
  }
  function N0(e, t, n) {
    try {
      var i = e.stateNode;
      Ip(i, e.type, n, t), i[an] = t;
    } catch (o) {
      Xe(e, e.return, o);
    }
  }
  function b4(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && bi(e.type) || e.tag === 4;
  }
  function k0(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || b4(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && bi(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function F0(e, t, n, i) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = oa)), $o(e, i), je = !0;
    else if (o !== 4 && (o === 27 && ($o(e, i), i = null, bi(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (F0(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        F0(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function ec(e, t, n, i) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), $o(e, i), je = !0;
    else if (o !== 4 && (o === 27 && ($o(e, i), i = null, bi(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (ec(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        ec(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function x4(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var i = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      Ht(t, i, n), t[Dt] = e, t[an] = n;
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  var tc = !1, bn = null;
  function C4(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (tc = !0);
  }
  var da = null;
  function S4() {
    var e = da;
    return da = null, e;
  }
  var rn = 0;
  function Jl(e, t, n, i, o) {
    return rn = 0, w4(
      e.child,
      t,
      n,
      i,
      o
    );
  }
  function w4(e, t, n, i, o) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null) {
          var _ = x1(p);
          i.push(_), _.view && (s = !0);
        } else
          s || x1(p).view && (s = !0);
        tc = !0, S3(
          p,
          rn === 0 ? t : t + "_" + rn,
          n
        ), rn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || w4(
        e.child,
        t,
        n,
        i,
        o
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function ma(e, t) {
    for (; e !== null; )
      e.tag === 5 ? w3(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ma(
        e.child,
        t
      )), e = e.sibling;
  }
  function nc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (nc(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = ja(t.default, t.share), t !== "none" && (Jl(
            e,
            n,
            t,
            null,
            !1
          ) || ma(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function H0(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, i = e.memoizedProps, o = Da(i, n), s = ja(
        i.default,
        n.paired ? i.share : i.enter
      );
      s !== "none" ? Jl(e, o, s, null, !1) ? (nc(e), n.paired || t || ar(e, i.onEnter)) : ma(e.child, !1) : nc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        H0(e, t), e = e.sibling;
    else nc(e);
  }
  function U0(e) {
    if (bn !== null && bn.size !== 0) {
      var t = bn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var o = t.get(i);
                if (o !== void 0) {
                  var s = ja(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Jl(
                    e,
                    i,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, o.paired = s, s.paired = o, ar(e, n.onShare)) : ma(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            U0(e);
          }
          e = e.sibling;
        }
    }
  }
  function V0(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Da(t, e.stateNode), i = bn !== null ? bn.get(n) : void 0, o = ja(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      o !== "none" && (Jl(e, n, o, null, !1) ? i !== void 0 ? (o = e.stateNode, i.paired = o, o.paired = i, bn.delete(n), ar(e, t.onShare)) : ar(e, t.onExit) : ma(e.child, !1)), bn !== null && U0(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        V0(e), e = e.sibling;
    else
      bn !== null && U0(e);
  }
  function T4(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Da(t, e.stateNode);
        t = ja(t.default, t.update), e.flags &= -5, t !== "none" && Jl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && T4(e);
      e = e.sibling;
    }
  }
  function Y0(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ma(e.child, !1));
          }
          Y0(e);
        }
        e = e.sibling;
      }
  }
  function ac(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ma(e.child, !1), Y0(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ac(e), e = e.sibling;
    else Y0(e);
  }
  function z4(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ma(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && z4(e), e = e.sibling;
  }
  function G0(e, t, n, i, o, s, p) {
    for (var _ = !1; t !== null; ) {
      if (t.tag === 5) {
        var w = t.stateNode;
        if (s !== null && rn < s.length) {
          var M = s[rn], H = x1(w);
          (M.view || H.view) && (_ = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (H.clip) q = !0;
            else {
              q = M.rect;
              var R = H.rect;
              q = q.y !== R.y || q.x !== R.x || q.height !== R.height || q.width !== R.width;
            }
          q && (e.flags |= 4), H.abs ? H = !M.abs : (M = M.rect, H = H.rect, H = M.height !== H.height || M.width !== H.width), H && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && S3(
          w,
          rn === 0 ? n : n + "_" + rn,
          o
        ), _ && (e.flags & 4) !== 0 || (da === null && (da = []), da.push(
          w,
          rn === 0 ? i : i + "_" + rn,
          t.memoizedProps
        )), rn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : G0(
        e,
        t.child,
        n,
        i,
        o,
        s,
        p
      ) && (_ = !0));
      t = t.sibling;
    }
    return _;
  }
  function A4(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, i = e.stateNode, o = Da(n, i), s = ja(n.default, n.update), p;
        p = e.memoizedState, e.memoizedState = null, i = e;
        var _ = e.child;
        rn = 0, o = G0(
          i,
          _,
          o,
          o,
          s,
          p,
          !1
        ), (e.flags & 4) !== 0 && o && ar(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && A4(e);
      e = e.sibling;
    }
  }
  var Rt = !1, Ue = !1, ha = !1, X0 = !1, E4 = typeof WeakSet == "function" ? WeakSet : Set, Bt = null, pa = !1, ou = !1, ic = !1, Z0 = !1;
  function Tp(e, t, n) {
    if (e = e.containerInfo, g1 = mr, e = O2(e), Ms(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var o = i.getSelection && i.getSelection();
          if (o && o.rangeCount !== 0) {
            i = o.anchorNode;
            var s = o.anchorOffset, p = o.focusNode;
            o = o.focusOffset;
            try {
              i.nodeType, p.nodeType;
            } catch {
              i = null;
              break e;
            }
            var _ = 0, w = -1, M = -1, H = 0, q = 0, R = e, N = null;
            t: for (; ; ) {
              for (var ne; R !== i || s !== 0 && R.nodeType !== 3 || (w = _ + s), R !== p || o !== 0 && R.nodeType !== 3 || (M = _ + o), R.nodeType === 3 && (_ += R.nodeValue.length), (ne = R.firstChild) !== null; )
                N = R, R = ne;
              for (; ; ) {
                if (R === e) break t;
                if (N === i && ++H === s && (w = _), N === p && ++q === o && (M = _), (ne = R.nextSibling) !== null) break;
                R = N, N = R.parentNode;
              }
              R = ne;
            }
            i = w === -1 || M === -1 ? null : { start: w, end: M };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (y1 = { focusedElem: e, selectionRange: i }, mr = !1, n = (n & 335544064) === n, Bt = t, t = n ? 9270 : 1024; Bt !== null; ) {
      if (e = Bt, n && (i = e.deletions, i !== null))
        for (s = 0; s < i.length; s++)
          n && V0(i[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && C4(e), lc(n);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && V0(i), lc(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && C4(e), lc(n);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, Bt = i) : (n && T4(e), lc(n));
      }
    }
    bn = null;
  }
  function lc(e) {
    for (; Bt !== null; ) {
      var t = Bt, n = e, i = t.alternate, o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && i !== null) {
            n = void 0, o = i.memoizedProps, i = i.memoizedState;
            var s = t.stateNode;
            try {
              var p = il(
                t.type,
                o
              );
              n = s.getSnapshotBeforeUpdate(
                p,
                i
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (_) {
              Xe(t, t.return, _);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, n = i.nodeType, n === 9)
              w1(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  w1(i);
                  break;
                default:
                  i.textContent = "";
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
          n && i !== null && (n = Da(
            i.memoizedProps,
            i.stateNode
          ), o = t.memoizedProps, o = ja(o.default, o.update), o !== "none" && Jl(
            i,
            n,
            o,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(u(163));
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, Bt = i;
        break;
      }
      Bt = t.return;
    }
  }
  function R4(e, t, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ga(e, n), i & 4 && ru(5, n);
        break;
      case 1:
        if (ga(e, n), i & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Xe(n, n.return, p);
            }
          else {
            var o = il(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (p) {
              Xe(
                n,
                n.return,
                p
              );
            }
          }
        i & 64 && y4(n), i & 512 && fa(n, n.return);
        break;
      case 3:
        if (ga(e, n), i & 64 && (e = n.updateQueue, e !== null)) {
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
            rd(e, t);
          } catch (p) {
            Xe(n, n.return, p);
          }
        }
        break;
      case 27:
        t === null && i & 4 && x4(n);
      case 26:
      case 5:
        ga(e, n), t === null && i & 4 && j0(n), i & 512 && fa(n, n.return);
        break;
      case 12:
        ga(e, n);
        break;
      case 31:
        ga(e, n), i & 4 && L4(e, n);
        break;
      case 13:
        ga(e, n), i & 4 && D4(e, n), i & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = kp.bind(
          null,
          n
        ), v8(e, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || Rt, !i) {
          var s = t !== null && t.memoizedState !== null || Ue;
          t = Rt, o = Ue, Rt = i, (Ue = s) && !o ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), ea(
            e,
            n,
            i
          )) : ga(e, n), Rt = t, Ue = o;
        }
        break;
      case 30:
        ga(e, n), i & 512 && fa(n, n.return);
        break;
      case 7:
        i & 512 && fa(n, n.return);
      default:
        ga(e, n);
    }
  }
  function Q0(e, t) {
    for (e = e.child; e !== null; )
      B4(e, t), e = e.sibling;
  }
  function B4(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var o = e.stateNode, s = e.memoizedProps.style, p = s != null && s.hasOwnProperty("display") ? s.display : null;
            o.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
          }
        } catch (w) {
          Xe(e, e.return, w);
        }
        q0(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (w) {
          Xe(e, e.return, w);
        }
        break;
      case 18:
        try {
          var _ = e.stateNode;
          t ? C3(_, !0) : C3(e.stateNode, !1);
        } catch (w) {
          Xe(e, e.return, w);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Q0(e, t);
        break;
      default:
        Q0(e, t);
    }
  }
  function q0(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, i = t;
          switch (n.tag) {
            case 4:
              B4(n, i);
              break e;
            case 22:
              n.memoizedState === null && q0(n, i);
              break e;
            default:
              q0(n, i);
          }
        }
        e = e.sibling;
      }
  }
  function M4(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, M4(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && co(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var tt = null, un = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; )
      O4(e, t, n), n = n.sibling;
  }
  function O4(e, t, n) {
    if (W && typeof W.onCommitFiberUnmount == "function")
      try {
        W.onCommitFiberUnmount(Ui, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ue || Ft(n, t), Pn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ue && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ue || Ft(n, t), uu(n);
        var i = tt, o = un;
        bi(n.type) && (tt = n.stateNode, un = !1), Pn(
          e,
          t,
          n
        ), N3(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), tt = i, un = o;
        break;
      case 5:
        Ue || Ft(n, t), uu(n);
      case 6:
        if (n.tag === 6 && uu(n), i = tt, o = un, tt = null, Pn(
          e,
          t,
          n
        ), tt = i, un = o, tt !== null)
          if (un)
            try {
              (tt.nodeType === 9 ? tt.body : tt.nodeName === "HTML" ? tt.ownerDocument.body : tt).removeChild(n.stateNode), je = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
          else
            try {
              tt.removeChild(n.stateNode), je = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        tt !== null && (un ? (e = tt, x3(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), hr(e)) : x3(tt, n.stateNode));
        break;
      case 4:
        i = tt, o = un, tt = n.stateNode.containerInfo, un = !0, Pn(
          e,
          t,
          n
        ), tt = i, un = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        mi(2, n, t), Ue || mi(4, n, t), Pn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ue || (Ft(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function" && v4(
          n,
          t,
          i
        )), Pn(
          e,
          t,
          n
        );
        break;
      case 21:
        Pn(
          e,
          t,
          n
        );
        break;
      case 22:
        Ue = (i = Ue) || n.memoizedState !== null, Pn(
          e,
          t,
          n
        ), Ue = i;
        break;
      case 30:
        Ft(n, t), Pn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ue || Ft(n, t), Pn(
          e,
          t,
          n
        );
        break;
      default:
        Pn(
          e,
          t,
          n
        );
    }
  }
  function L4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        hr(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function D4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        hr(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function zp(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new E4()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new E4()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function rc(e, t) {
    var n = zp(e);
    t.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var o = Fp.bind(null, e, i);
        i.then(o, o);
      }
    });
  }
  function Wt(e, t, n) {
    var i = t.deletions;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var s = i[o], p = e, _ = t, w = _;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 27:
              if (bi(w.type)) {
                tt = w.stateNode, un = !1;
                break e;
              }
              break;
            case 5:
              tt = w.stateNode, un = !1;
              break e;
            case 3:
            case 4:
              tt = w.stateNode.containerInfo, un = !0;
              break e;
          }
          w = w.return;
        }
        if (tt === null) throw Error(u(160));
        O4(p, _, s), tt = null, un = !1, p = s.alternate, p !== null && (p.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        j4(t, e, n), t = t.sibling;
  }
  var $n = null;
  function j4(e, t, n) {
    var i = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var s = 0; s < i.length; s++) {
            var p = i[s];
            p.ref.impl = p.nextImpl;
          }
        Wt(t, e, n), Pt(e), o & 4 && (mi(3, e, e.return), ru(3, e), mi(5, e, e.return));
        break;
      case 1:
        Wt(t, e, n), Pt(e), o & 512 && (Ue || i === null || Ft(i, i.return)), o & 64 && Rt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (s = $n, Wt(t, e, n), Pt(e), o & 512 && (Ue || i === null || Ft(i, i.return)), o & 4)
          if (o = i !== null ? i.memoizedState : null, n = e.memoizedState, i === null)
            if (n === null)
              if (e.stateNode === null)
                if (Rt)
                  e.stateNode = v3(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, o = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        i = o.getElementsByTagName("title")[0], (!i || i[Dr] || i[Dt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = o.createElement(t), o.head.insertBefore(
                          i,
                          o.querySelector("head > title")
                        )), Ht(i, t, n), i[Dt] = e, At(i), t = i;
                        break e;
                      case "link":
                        if (s = Y3(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (p = 0; p < s.length; p++)
                            if (i = s[p], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(p, 1);
                              break t;
                            }
                        }
                        i = o.createElement(t), Ht(i, t, n), o.head.appendChild(i);
                        break;
                      case "meta":
                        if (s = Y3(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (p = 0; p < s.length; p++)
                            if (i = s[p], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(p, 1);
                              break t;
                            }
                        }
                        i = o.createElement(t), Ht(i, t, n), o.head.appendChild(i);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    i[Dt] = e, At(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                Rt || M1(s, e.type, e.stateNode);
            else
              e.stateNode = V3(
                s,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = i.stateNode, t === null || Ue || t.parentNode.removeChild(t)) : o.count--, n === null ? Rt || M1(s, e.type, e.stateNode) : V3(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && N0(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        Wt(t, e, n), Pt(e), o & 512 && (Ue || i === null || Ft(i, i.return)), i !== null && o & 4 && N0(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (s = ha, ha = !1, Wt(t, e, n), ha = s, Pt(e), o & 512 && (Ue || i === null || Ft(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ml(t, ""), je = !0;
          } catch (H) {
            Xe(e, e.return, H);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, N0(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), o & 1024 && (X0 = !0);
        break;
      case 6:
        if (Wt(t, e, n), Pt(e), o & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, je = !0;
          } catch (H) {
            Xe(e, e.return, H);
          }
        }
        break;
      case 3:
        if (je = !1, xc = null, s = $n, $n = yu(t.containerInfo), Wt(t, e, n), $n = s, Pt(e), o & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            hr(t.containerInfo);
          } catch (H) {
            Xe(e, e.return, H);
          }
        X0 && (X0 = !1, N4(e)), je = !1;
        break;
      case 4:
        o = ha, ha = Rt, i = n2(), s = $n, $n = yu(
          e.stateNode.containerInfo
        ), Wt(t, e, n), Pt(e), $n = s, je && ou && (ic = !0), je = i, ha = o;
        break;
      case 12:
        Wt(t, e, n), Pt(e);
        break;
      case 31:
        Wt(t, e, n), Pt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 13:
        Wt(t, e, n), Pt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (cc = Kt()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, p = i !== null && i.memoizedState !== null;
        var _ = Rt, w = Ue, M = ha;
        Rt = _ || s, ha = M || s, Ue = w || p, Wt(t, e, n), Ue = w, ha = M, Rt = _, Pt(e), o & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || i === null || p || Rt || Ue || (t = p || Ue, n = Rt, i = Ue, Rt = s || Rt, Ue = t, hi(e, 2), Rt = n, Ue = i), !s && ha || Q0(e, s)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, rc(e, n))));
        break;
      case 19:
        Wt(t, e, n), Pt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 30:
        o & 512 && (Ue || i === null || Ft(i, i.return)), o = n2(), s = ou, p = (n & 335544064) === n, _ = e.memoizedProps, ou = p && ja(
          _.default,
          _.update
        ) !== "none", Wt(t, e, n), Pt(e), p && i !== null && je && (e.flags |= 4), ou = s, je = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Ue || i === null || Ft(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        Wt(t, e, n), Pt(e);
    }
  }
  function Pt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, i = e.return; i !== null; ) {
          if (b4(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var o = e.return; o !== null; ) {
          if (D0(o)) {
            var s = o.stateNode;
            i === null ? i = [s] : i.push(s);
          }
          if (L0(o)) break;
          o = o.return;
        }
        var p = i;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var _ = n.stateNode, w = k0(e);
            ec(
              e,
              w,
              _,
              p
            );
            break;
          case 5:
            var M = n.stateNode;
            n.flags & 32 && (Ml(M, ""), n.flags &= -33);
            var H = k0(e);
            ec(
              e,
              H,
              M,
              p
            );
            break;
          case 3:
          case 4:
            var q = n.stateNode.containerInfo, R = k0(e);
            F0(
              e,
              R,
              q,
              p
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        Xe(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function N4(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        N4(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, mr = !0, t.reset(), mr = !1), e = e.sibling;
      }
  }
  function Il(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        k4(t, e), t = t.sibling;
    else A4(t);
  }
  function k4(e, t) {
    var n = e.alternate;
    if (n === null) H0(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Z0 = pa = !1, S4(), Il(t, e), !pa && !ic) {
            if (e = da, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                n = e[i];
                var o = e[i + 1];
                w3(n, e[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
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
            )), Z0 = !0;
          }
          da = null;
          break;
        case 5:
          Il(t, e);
          break;
        case 4:
          i = pa, pa = !1, Il(t, e), pa && (ic = !0), pa = i;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? H0(e, !1) : Il(t, e));
          break;
        case 30:
          i = pa, o = S4(), pa = !1, Il(t, e), pa && (e.flags |= 4);
          var s = e.memoizedProps, p = e.stateNode;
          t = Da(s, p), p = Da(n.memoizedProps, p);
          var _ = ja(s.default, s.update);
          _ === "none" ? t = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, rn = 0, t = G0(
            e,
            n,
            t,
            p,
            _,
            s,
            !0
          ), rn !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (ar(
            e,
            e.memoizedProps.onUpdate
          ), da = o) : o !== null && (o.push.apply(o, da), da = o), pa = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Il(t, e);
      }
  }
  function ga(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        R4(e, t.alternate, t), t = t.sibling;
  }
  function hi(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, i = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          mi(4, n, n.return), hi(
            n,
            i
          );
          break;
        case 1:
          Ft(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && v4(
            n,
            n.return,
            o
          ), hi(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && N3(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Ft(n, n.return), n.tag !== 5 && n.tag !== 27 || uu(n), hi(
            n,
            i
          );
          break;
        case 6:
          uu(n);
          break;
        case 26:
          Ft(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Ue || o.parentNode.removeChild(o), hi(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && hi(
            n,
            i
          );
          break;
        case 30:
          Ft(n, n.return), hi(
            n,
            i
          );
          break;
        case 7:
          Ft(n, n.return);
        default:
          hi(
            n,
            i
          );
      }
      e = e.sibling;
    }
  }
  function ea(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var i = t.alternate, o = e, s = t, p = s.flags, _ = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          ea(
            o,
            s,
            n
          ), ru(4, s);
          break;
        case 1:
          if (ea(
            o,
            s,
            n
          ), i = s, o = i.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (H) {
              Xe(i, i.return, H);
            }
          if (i = s, o = i.updateQueue, o !== null) {
            var w = i.stateNode;
            try {
              var M = o.shared.hiddenCallbacks;
              if (M !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < M.length; o++)
                  ld(M[o], w);
            } catch (H) {
              Xe(i, i.return, H);
            }
          }
          _ && p & 64 && y4(s), fa(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && x4(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || _4(s), ea(
            o,
            s,
            n
          ), _ && i === null && p & 4 && j0(s), fa(s, s.return);
          break;
        case 6:
          _4(s);
          break;
        case 26:
          w = s.stateNode, s.memoizedState !== null || w === null || Rt || M1(
            yu(w.ownerDocument),
            s.type,
            w
          ), ea(
            o,
            s,
            n
          ), _ && i === null && p & 4 && j0(s), fa(s, s.return);
          break;
        case 12:
          ea(
            o,
            s,
            n
          );
          break;
        case 31:
          ea(
            o,
            s,
            n
          ), _ && p & 4 && L4(o, s);
          break;
        case 13:
          ea(
            o,
            s,
            n
          ), _ && p & 4 && D4(o, s);
          break;
        case 22:
          s.memoizedState === null && ea(
            o,
            s,
            n
          ), fa(s, s.return);
          break;
        case 30:
          ea(
            o,
            s,
            n
          ), fa(s, s.return);
          break;
        case 7:
          fa(s, s.return);
        default:
          ea(
            o,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function K0(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && qr(n));
  }
  function J0(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && qr(e));
  }
  function Yn(e, t, n, i) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        F4(
          e,
          t,
          n,
          i
        ), t = t.sibling;
    else o && z4(t);
  }
  function F4(e, t, n, i) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && ac(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yn(
          e,
          t,
          n,
          i
        ), s & 2048 && ru(9, t);
        break;
      case 1:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 3:
        Yn(
          e,
          t,
          n,
          i
        ), o && Z0 && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && qr(s)));
        break;
      case 12:
        if (s & 2048) {
          Yn(
            e,
            t,
            n,
            i
          ), s = t.stateNode;
          try {
            var p = t.memoizedProps, _ = p.id, w = p.onPostCommit;
            typeof w == "function" && w(
              _,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Xe(t, t.return, M);
          }
        } else
          Yn(
            e,
            t,
            n,
            i
          );
        break;
      case 31:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 13:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        p = t.stateNode, _ = t.alternate, t.memoizedState !== null ? (o && _ !== null && _.memoizedState === null && ac(_), p._visibility & 2 ? Yn(
          e,
          t,
          n,
          i
        ) : cu(
          e,
          t
        )) : (o && _ !== null && _.memoizedState !== null && ac(t), p._visibility & 2 ? Yn(
          e,
          t,
          n,
          i
        ) : (p._visibility |= 2, Wl(
          e,
          t,
          n,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && K0(_, t);
        break;
      case 24:
        Yn(
          e,
          t,
          n,
          i
        ), s & 2048 && J0(t.alternate, t);
        break;
      case 30:
        o && (s = t.alternate, s !== null && (ma(s.child, !0), ma(t.child, !0))), Yn(
          e,
          t,
          n,
          i
        );
        break;
      default:
        Yn(
          e,
          t,
          n,
          i
        );
    }
  }
  function Wl(e, t, n, i, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, p = t, _ = n, w = i, M = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          Wl(
            s,
            p,
            _,
            w,
            o
          ), ru(8, p);
          break;
        case 23:
          break;
        case 22:
          var H = p.stateNode;
          p.memoizedState !== null ? H._visibility & 2 ? Wl(
            s,
            p,
            _,
            w,
            o
          ) : cu(
            s,
            p
          ) : (H._visibility |= 2, Wl(
            s,
            p,
            _,
            w,
            o
          )), o && M & 2048 && K0(
            p.alternate,
            p
          );
          break;
        case 24:
          Wl(
            s,
            p,
            _,
            w,
            o
          ), o && M & 2048 && J0(p.alternate, p);
          break;
        default:
          Wl(
            s,
            p,
            _,
            w,
            o
          );
      }
      t = t.sibling;
    }
  }
  function cu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, i = t, o = i.flags;
        switch (i.tag) {
          case 22:
            cu(n, i), o & 2048 && K0(
              i.alternate,
              i
            );
            break;
          case 24:
            cu(n, i), o & 2048 && J0(i.alternate, i);
            break;
          default:
            cu(n, i);
        }
        t = t.sibling;
      }
  }
  var ll = 8192;
  function rl(e, t, n) {
    if (e.subtreeFlags & ll)
      for (e = e.child; e !== null; )
        H4(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function H4(e, t, n) {
    switch (e.tag) {
      case 26:
        rl(
          e,
          t,
          n
        ), e.flags & ll && (e.memoizedState !== null ? O8(
          n,
          $n,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Q3(n, e)));
        break;
      case 5:
        rl(
          e,
          t,
          n
        ), e.flags & ll && (e = e.stateNode, (t & 335544128) === t && Q3(n, e));
        break;
      case 3:
      case 4:
        var i = $n;
        $n = yu(e.stateNode.containerInfo), rl(
          e,
          t,
          n
        ), $n = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = ll, ll = 16777216, rl(
          e,
          t,
          n
        ), ll = i) : rl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & ll) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var o = e.stateNode;
          o.paired = null, bn === null && (bn = /* @__PURE__ */ new Map()), bn.set(i, o);
        }
        rl(
          e,
          t,
          n
        );
        break;
      default:
        rl(
          e,
          t,
          n
        );
    }
  }
  function U4(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Bt = i, Y4(
            i,
            e
          );
        }
      U4(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        V4(e), e = e.sibling;
  }
  function V4(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        su(e), e.flags & 2048 && mi(9, e, e.return);
        break;
      case 3:
        su(e);
        break;
      case 12:
        su(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, uc(e)) : su(e);
        break;
      default:
        su(e);
    }
  }
  function uc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Bt = i, Y4(
            i,
            e
          );
        }
      U4(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          mi(8, t, t.return), uc(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, uc(t));
          break;
        default:
          uc(t);
      }
      e = e.sibling;
    }
  }
  function Y4(e, t) {
    for (; Bt !== null; ) {
      var n = Bt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          mi(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          qr(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, Bt = i;
      else
        e: for (n = e; Bt !== null; ) {
          i = Bt;
          var o = i.sibling, s = i.return;
          if (M4(i), i === n) {
            Bt = null;
            break e;
          }
          if (o !== null) {
            o.return = s, Bt = o;
            break e;
          }
          Bt = s;
        }
    }
  }
  var Ap = {
    getCacheForType: function(e) {
      var t = jt(bt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return jt(bt).controller.signal;
    }
  }, Ep = typeof WeakMap == "function" ? WeakMap : Map, ke = 0, Ie = null, Ee = null, Be = 0, Ge = 0, xn = null, pi = !1, Pl = !1, I0 = !1, Xa = 0, mt = 0, gi = 0, ul = 0, oc = 0, Cn = 0, $l = 0, fu = null, on = null, W0 = !1, cc = 0, G4 = 0, sc = 1 / 0, fc = null, yi = null, lt = 0, ta = null, ol = null, ya = 0, P0 = 0, $0 = null, X4 = null, er = null, tr = null, nr = null, du = 0, dc = null;
  function Sn() {
    return (ke & 2) !== 0 && Be !== 0 ? Be & -Be : ie.T !== null ? c1() : qf();
  }
  function Z4() {
    if (Cn === 0)
      if ((Be & 536870912) === 0 || Ae) {
        var e = In;
        In <<= 1, (In & 3932160) === 0 && (In = 262144), Cn = e;
      } else Cn = 536870912;
    return e = Nt.current, e !== null && (e.flags |= 32), Cn;
  }
  function ar(e, t) {
    if (t != null) {
      var n = e.stateNode, i = n.ref;
      i === null && (i = n.ref = T3(
        Da(e.memoizedProps, n)
      )), tr === null && (tr = []), tr.push(t.bind(null, i));
    }
  }
  function cn(e, t, n) {
    (e === Ie && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (ir(e, 0), vi(
      e,
      Be,
      Cn,
      !1
    )), Vi(e, n), ((ke & 2) === 0 || e !== Ie) && (e === Ie && ((ke & 2) === 0 && (ul |= n), mt === 4 && vi(
      e,
      Be,
      Cn,
      !1
    )), va(e));
  }
  function Q4(e, t, n) {
    if ((ke & 6) !== 0) throw Error(u(327));
    var i = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ba(e, t), o = i ? Mp(e, t) : t1(e, t, !0), s = i;
    do {
      if (o === 0) {
        Pl && !i && vi(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Rp(n)) {
          o = t1(e, t, !1), s = !1;
          continue;
        }
        if (o === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var p = 0;
          else
            p = e.pendingLanes & -536870913, p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
          if (p !== 0) {
            t = p;
            e: {
              var _ = e;
              o = fu;
              var w = _.current.memoizedState.isDehydrated;
              if (w && (ir(_, p).flags |= 256), p = t1(
                _,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (I0 && !w) {
                  _.errorRecoveryDisabledLanes |= s, ul |= s, o = 4;
                  break e;
                }
                s = on, on = o, s !== null && (on === null ? on = s : on.push.apply(
                  on,
                  s
                ));
              }
              o = p;
            }
            if (s = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          ir(e, 0), vi(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, s = o, s) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              vi(
                i,
                t,
                Cn,
                !pi
              );
              break e;
            case 2:
              on = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (o = cc + 300 - Kt(), 10 < o)) {
            if (vi(
              i,
              t,
              Cn,
              !pi
            ), jn(i, 0, !0) !== 0) break e;
            ya = t, i.timeoutHandle = b1(
              q4.bind(
                null,
                i,
                n,
                on,
                fc,
                W0,
                t,
                Cn,
                ul,
                $l,
                pi,
                s,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          q4(
            i,
            n,
            on,
            fc,
            W0,
            t,
            Cn,
            ul,
            $l,
            pi,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    va(e);
  }
  function q4(e, t, n, i, o, s, p, _, w, M, H, q, R, N) {
    e.timeoutHandle = -1;
    var ne = t.subtreeFlags, fe = (s & 335544064) === s;
    if (q = null, (fe || ne & 8192 || (ne & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: oa
    }, bn = null, H4(
      t,
      s,
      q
    ), fe && (ne = q, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (ne.count++, ne.waitingForViewTransition = !0, ne = bu.bind(ne), fe.finished.then(ne, ne))), ne = (s & 62914560) === s ? cc - Kt() : (s & 4194048) === s ? G4 - Kt() : 0, ne = L8(
      q,
      ne
    ), ne !== null)) {
      ya = s, e.cancelPendingCommit = ne(
        t3.bind(
          null,
          e,
          t,
          s,
          n,
          i,
          o,
          p,
          _,
          w,
          M,
          H,
          q,
          null,
          R,
          N
        )
      ), vi(e, s, p, !M);
      return;
    }
    t3(
      e,
      t,
      s,
      n,
      i,
      o,
      p,
      _,
      w,
      M,
      H,
      q
    );
  }
  function Rp(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var o = n[i], s = o.getSnapshot;
          o = o.value;
          try {
            if (!vn(s(), o)) return !1;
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
  function vi(e, t, n, i) {
    t = Mr(e, t), t &= ~oc, t &= ~ul, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var s = 31 - P(o), p = 1 << s;
      i[s] = -1, o &= ~p;
    }
    n !== 0 && ua(e, n, t);
  }
  function mc() {
    return (ke & 6) === 0 ? (mu(0), !1) : !0;
  }
  function e1() {
    if (Ee !== null) {
      if (Ge === 0)
        var e = Ee.return;
      else
        e = Ee, Fa = Ji = null, o0(e), Xl = null, Ir = 0, e = Ee;
      for (; e !== null; )
        g4(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function ir(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, $p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), ya = 0, e1(), Ie = e, Ee = n = Na(e.current, null), Be = t, Ge = 0, xn = null, pi = !1, Pl = Ba(e, t), I0 = !1, $l = Cn = oc = ul = gi = mt = 0, on = fu = null, W0 = !1, Xa = Mr(e, t), xo(), n;
  }
  function K4(e, t) {
    Se = null, ie.H = Qo, t === Gl || t === Oo ? (t = td(), Ge = 3) : t === Js ? (t = td(), Ge = 4) : Ge = t === S0 ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, xn = t, Ee === null && (mt = 1, qo(
      e,
      Fn(t, e.current)
    ));
  }
  function J4() {
    var e = Nt.current;
    return e === null ? !0 : (Be & 4194048) === Be ? Xt === null : (Be & 62914560) === Be || (Be & 536870912) !== 0 ? e === Xt : !1;
  }
  function I4() {
    var e = ie.H;
    return ie.H = Qo, e === null ? Qo : e;
  }
  function W4() {
    var e = ie.A;
    return ie.A = Ap, e;
  }
  function hc() {
    mt = 4, pi || (Be & 4194048) !== Be && Nt.current !== null || (Pl = !0), (gi & 134217727) === 0 && (ul & 134217727) === 0 || Ie === null || vi(
      Ie,
      Be,
      Cn,
      !1
    );
  }
  function t1(e, t, n) {
    var i = ke;
    ke |= 2;
    var o = I4(), s = W4();
    (Ie !== e || Be !== t) && (fc = null, ir(e, t)), t = !1;
    var p = mt;
    e: do
      try {
        if (Ge !== 0 && Ee !== null) {
          var _ = Ee, w = xn;
          switch (Ge) {
            case 8:
              e1(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Nt.current === null && (t = !0);
              var M = Ge;
              if (Ge = 0, xn = null, lr(e, _, w, M), n && Pl) {
                p = 0;
                break e;
              }
              break;
            default:
              M = Ge, Ge = 0, xn = null, lr(e, _, w, M);
          }
        }
        Bp(), p = mt;
        break;
      } catch (H) {
        K4(e, H);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Fa = Ji = null, ke = i, ie.H = o, ie.A = s, Ee === null && (Ie = null, Be = 0, xo()), p;
  }
  function Bp() {
    for (; Ee !== null; ) P4(Ee);
  }
  function Mp(e, t) {
    var n = ke;
    ke |= 2;
    var i = I4(), o = W4();
    Ie !== e || Be !== t ? (fc = null, sc = Kt() + 500, ir(e, t)) : Pl = Ba(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && Ee !== null) {
          t = Ee;
          var s = xn;
          t: switch (Ge) {
            case 1:
              Ge = 0, xn = null, lr(e, t, s, 1);
              break;
            case 2:
            case 9:
              if ($2(s)) {
                Ge = 0, xn = null, $4(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || Ie !== e || (Ge = 7), va(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              $2(s) ? (Ge = 0, xn = null, $4(t)) : (Ge = 0, xn = null, lr(e, t, s, 7));
              break;
            case 5:
              var p = null;
              switch (Ee.tag) {
                case 26:
                  p = Ee.memoizedState;
                case 5:
                case 27:
                  var _ = Ee;
                  if (p ? X3(p) : _.stateNode.complete) {
                    Ge = 0, xn = null;
                    var w = _.sibling;
                    if (w !== null) Ee = w;
                    else {
                      var M = _.return;
                      M !== null ? (Ee = M, pc(M)) : Ee = null;
                    }
                    break t;
                  }
              }
              Ge = 0, xn = null, lr(e, t, s, 5);
              break;
            case 6:
              Ge = 0, xn = null, lr(e, t, s, 6);
              break;
            case 8:
              e1(), mt = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        Op();
        break;
      } catch (H) {
        K4(e, H);
      }
    while (!0);
    return Fa = Ji = null, ie.H = i, ie.A = o, ke = n, Ee !== null ? 0 : (Ie = null, Be = 0, xo(), mt);
  }
  function Op() {
    for (; Ee !== null && !$a(); )
      P4(Ee);
  }
  function P4(e) {
    var t = h4(e.alternate, e, Xa);
    e.memoizedProps = e.pendingProps, t === null ? pc(e) : Ee = t;
  }
  function $4(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = u4(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Be
        );
        break;
      case 11:
        t = u4(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Be
        );
        break;
      case 5:
        o0(t);
        var i = t;
        i === Et && (Ae ? (Ao(i), i.tag === 5 && i.stateNode != null && (Pe = i.stateNode)) : (Ao(i), Ae = !0));
      default:
        g4(n, t), t = Ee = Y2(t, Xa), t = h4(n, t, Xa);
    }
    e.memoizedProps = e.pendingProps, t === null ? pc(e) : Ee = t;
  }
  function lr(e, t, n, i) {
    Fa = Ji = null, o0(t), Xl = null, Ir = 0;
    var o = t.return;
    try {
      if (_p(
        e,
        o,
        t,
        n,
        Be
      )) {
        mt = 1, qo(
          e,
          Fn(n, e.current)
        ), Ee = null;
        return;
      }
    } catch (s) {
      if (o !== null) throw Ee = o, s;
      mt = 1, qo(
        e,
        Fn(n, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Ae || i === 1 ? e = !0 : Pl || (Be & 536870912) !== 0 ? e = !1 : (pi = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = Nt.current, i !== null && i.tag === 13 && (i.flags |= 16384))), e3(t, e)) : pc(t);
  }
  function pc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        e3(
          t,
          pi
        );
        return;
      }
      e = t.return;
      var n = Sp(
        t.alternate,
        t,
        Xa
      );
      if (n !== null) {
        Ee = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    mt === 0 && (mt = 5);
  }
  function e3(e, t) {
    do {
      var n = wp(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ee = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = n;
    } while (e !== null);
    mt = 6, Ee = null;
  }
  function t3(e, t, n, i, o, s, p, _, w, M, H, q) {
    e.cancelPendingCommit = null;
    do
      gc();
    while (lt !== 0);
    if ((ke & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === Ie && (Ee = Ie = null, Be = 0), ol = t, ta = e, ya = n, $0 = o, X4 = i, Lp(
        e,
        t,
        n,
        p,
        _,
        w,
        q
      );
    }
  }
  function Lp(e, t, n, i, o, s, p) {
    var _ = t.lanes | t.childLanes;
    if (P0 = _, _ |= Ns, ds(
      e,
      n,
      _,
      i,
      o,
      s
    ), tr = null, (n & 335544064) === n ? (nr = up(e), i = 10262) : (nr = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Hp(la, function() {
      return l1(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), tc = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = ie.T, ie.T = null, o = ge.p, ge.p = 2, s = ke, ke |= 4;
      try {
        Tp(e, t, n);
      } finally {
        ke = s, ge.p = o, ie.T = i;
      }
    }
    lt = 1, tc ? er = l8(
      p,
      e.containerInfo,
      nr,
      n1,
      a1,
      jp,
      i1,
      l1,
      Dp
    ) : (n1(), a1(), i1());
  }
  function Dp(e) {
    if (lt !== 0) {
      var t = ta.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function jp() {
    lt === 3 && (lt = 0, k4(ol, ta), lt = 4);
  }
  function n1() {
    if (lt === 1) {
      lt = 0;
      var e = ta, t = ol, n = ya, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = ie.T, ie.T = null;
        var o = ge.p;
        ge.p = 2;
        var s = ke;
        ke |= 4;
        try {
          ou = ic = !1, j4(t, e, n), n = y1;
          var p = O2(e.containerInfo), _ = n.focusedElem, w = n.selectionRange;
          if (p !== _ && _ && _.ownerDocument && M2(
            _.ownerDocument.documentElement,
            _
          )) {
            if (w !== null && Ms(_)) {
              var M = w.start, H = w.end;
              if (H === void 0 && (H = M), "selectionStart" in _)
                _.selectionStart = M, _.selectionEnd = Math.min(
                  H,
                  _.value.length
                );
              else {
                var q = _.ownerDocument || document, R = q && q.defaultView || window;
                if (R.getSelection) {
                  var N = R.getSelection(), ne = _.textContent.length, fe = Math.min(w.start, ne), we = w.end === void 0 ? fe : Math.min(w.end, ne);
                  !N.extend && fe > we && (p = we, we = fe, fe = p);
                  var B = B2(
                    _,
                    fe
                  ), A = B2(
                    _,
                    we
                  );
                  if (B && A && (N.rangeCount !== 1 || N.anchorNode !== B.node || N.anchorOffset !== B.offset || N.focusNode !== A.node || N.focusOffset !== A.offset)) {
                    var O = q.createRange();
                    O.setStart(B.node, B.offset), N.removeAllRanges(), fe > we ? (N.addRange(O), N.extend(A.node, A.offset)) : (O.setEnd(A.node, A.offset), N.addRange(O));
                  }
                }
              }
            }
            for (q = [], N = _; N = N.parentNode; )
              N.nodeType === 1 && q.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < q.length; _++) {
              var Q = q[_];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          mr = !!g1, y1 = g1 = null;
        } finally {
          ke = s, ge.p = o, ie.T = i;
        }
      }
      e.current = t, lt = 2;
    }
  }
  function a1() {
    if (lt === 2) {
      lt = 0;
      var e = ta, t = ol, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ie.T, ie.T = null;
        var i = ge.p;
        ge.p = 2;
        var o = ke;
        ke |= 4;
        try {
          R4(e, t.alternate, t);
        } finally {
          ke = o, ge.p = i, ie.T = n;
        }
      }
      lt = 3;
    }
  }
  function i1() {
    if (lt === 4 || lt === 3) {
      lt = 0;
      var e = er;
      er = null, cs();
      var t = ta, n = ol, i = ya, o = X4, s = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? lt = 5 : (lt = 0, ol = ta = null, n3(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (yi = null), ms(i), n = n.stateNode, W && typeof W.onCommitFiberRoot == "function")
        try {
          W.onCommitFiberRoot(
            Ui,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = ie.T, s = ge.p, ge.p = 2, ie.T = null;
        try {
          for (var p = t.onRecoverableError, _ = 0; _ < o.length; _++) {
            var w = o[_];
            p(w.value, {
              componentStack: w.stack
            });
          }
        } finally {
          ie.T = n, ge.p = s;
        }
      }
      if (o = tr, p = nr, nr = null, o !== null && (tr = null, p === null && (p = []), e !== null))
        for (w = 0; w < o.length; w++)
          n = (0, o[w])(
            p
          ), n !== void 0 && e.finished.finally(n);
      (ya & 3) !== 0 && gc(), va(t), s = t.pendingLanes, (i & 261930) !== 0 && (s & 42) !== 0 ? t === dc ? du++ : (du = 0, dc = t) : (du = 0, dc = null), mu(0);
    }
  }
  function n3(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, qr(t)));
  }
  function gc() {
    return er !== null && (er.skipTransition(), er = null), n1(), a1(), i1(), l1();
  }
  function l1() {
    if (lt !== 5) return !1;
    var e = ta, t = P0;
    P0 = 0;
    var n = ms(ya), i = ie.T, o = ge.p;
    try {
      ge.p = 32 > n ? 32 : n, ie.T = null, n = $0, $0 = null;
      var s = ta, p = ya;
      if (lt = 0, ol = ta = null, ya = 0, (ke & 6) !== 0) throw Error(u(331));
      var _ = ke;
      if (ke |= 4, V4(s.current), F4(
        s,
        s.current,
        p,
        n
      ), ke = _, mu(0, !1), W && typeof W.onPostCommitFiberRoot == "function")
        try {
          W.onPostCommitFiberRoot(Ui, s);
        } catch {
        }
      return !0;
    } finally {
      ge.p = o, ie.T = i, n3(e, t);
    }
  }
  function a3(e, t, n) {
    t = Fn(n, t), t = C0(e.stateNode, t, 2), e = ci(e, t, 2), e !== null && (Vi(e, 2), va(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      a3(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          a3(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (yi === null || !yi.has(i))) {
            e = Fn(n, e), n = $d(2), i = ci(t, n, 2), i !== null && (e4(
              n,
              i,
              t,
              e
            ), Vi(i, 2), va(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function r1(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Ep();
      var o = /* @__PURE__ */ new Set();
      i.set(t, o);
    } else
      o = i.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), i.set(t, o));
    o.has(n) || (I0 = !0, o.add(n), e = Np.bind(null, e, t, n), t.then(e, e));
  }
  function Np(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ie === e && (Be & n) === n && ((mt === 4 || mt === 3 && (Be & 62914560) === Be && 300 > Kt() - cc) && (ke & 2) === 0 ? ir(e, 0) : oc |= n, $l === Be && ($l = 0)), va(e);
  }
  function i3(e, t) {
    t === 0 && (t = Or()), e = Qi(e, t), e !== null && (Vi(e, t), va(e));
  }
  function kp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), i3(e, n);
  }
  function Fp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    i !== null && i.delete(t), i3(e, n);
  }
  function Hp(e, t) {
    return Ra(e, t);
  }
  var rr = null, ur = null, u1 = !1, yc = !1, o1 = !1, _i = 0;
  function va(e) {
    e !== ur && e.next === null && (ur === null ? rr = ur = e : ur = ur.next = e), yc = !0, u1 || (u1 = !0, Vp());
  }
  function mu(e, t) {
    if (!o1 && yc) {
      o1 = !0;
      do
        for (var n = !1, i = rr; i !== null; ) {
          if (e !== 0) {
            var o = i.pendingLanes;
            if (o === 0) var s = 0;
            else {
              var p = i.suspendedLanes, _ = i.pingedLanes;
              s = (1 << 31 - P(42 | e) + 1) - 1, s &= o & ~(p & ~_), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, o3(i, s));
          } else
            s = Be, s = jn(
              i,
              i === Ie ? s : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (s & 3) === 0 || Ba(i, s) || (n = !0, o3(i, s));
          i = i.next;
        }
      while (n);
      o1 = !1;
    }
  }
  function Up() {
    l3();
  }
  function l3() {
    yc = u1 = !1;
    var e = 0;
    _i !== 0 && Pp() && (e = _i);
    for (var t = Kt(), n = null, i = rr; i !== null; ) {
      var o = i.next, s = r3(i, t);
      s === 0 ? (i.next = null, n === null ? rr = o : n.next = o, o === null && (ur = n)) : (n = i, (e !== 0 || (s & 3) !== 0) && (yc = !0)), i = o;
    }
    lt !== 0 && lt !== 5 || mu(e), _i !== 0 && (_i = 0);
  }
  function r3(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, o = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var p = 31 - P(s), _ = 1 << p, w = o[p];
      w === -1 ? ((_ & n) === 0 || (_ & i) !== 0) && (o[p] = Tl(_, t)) : w <= t && (e.expiredLanes |= _), s &= ~_;
    }
    if (t = Ie, n = Be, n = jn(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, n === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && Fi(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ba(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (i !== null && Fi(i), ms(n)) {
        case 2:
        case 8:
          n = ao;
          break;
        case 32:
          n = la;
          break;
        case 268435456:
          n = io;
          break;
        default:
          n = la;
      }
      return i = u3.bind(null, e), n = Ra(n, i), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return i !== null && i !== null && Fi(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function u3(e, t) {
    if (lt !== 0 && lt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (gc() && e.callbackNode !== n)
      return null;
    var i = Be;
    return i = jn(
      e,
      e === Ie ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Q4(e, i, t), r3(e, Kt()), e.callbackNode != null && e.callbackNode === n ? u3.bind(null, e) : null);
  }
  function o3(e, t) {
    if (gc()) return null;
    Q4(e, t, !0);
  }
  function Vp() {
    e8(function() {
      (ke & 6) !== 0 ? Ra(
        Hi,
        Up
      ) : l3();
    });
  }
  function c1() {
    if (_i === 0) {
      var e = Pi;
      e === 0 && (e = Lt, Lt <<= 1, (Lt & 261888) === 0 && (Lt = 256)), _i = e;
    }
    return _i;
  }
  function c3(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : mo(e);
  }
  function Yp(e, t, n, i, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var s = c3(
        (o[an] || null).action
      ), p = i.submitter;
      p && (t = (t = p[an] || null) ? c3(t.formAction) : p.getAttribute("formAction"), t !== null && (s = t, p = null));
      var _ = new yo(
        "action",
        "action",
        null,
        i,
        o
      );
      e.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (_i !== 0) {
                  var w = new FormData(o, p);
                  y0(
                    n,
                    {
                      pending: !0,
                      data: w,
                      method: o.method,
                      action: s
                    },
                    null,
                    w
                  );
                }
              } else
                typeof s == "function" && (_.preventDefault(), w = new FormData(o, p), y0(
                  n,
                  {
                    pending: !0,
                    data: w,
                    method: o.method,
                    action: s
                  },
                  s,
                  w
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var s1 = 0; s1 < js.length; s1++) {
    var f1 = js[s1], Gp = f1.toLowerCase(), Xp = f1[0].toUpperCase() + f1.slice(1);
    Wn(
      Gp,
      "on" + Xp
    );
  }
  Wn(j2, "onAnimationEnd"), Wn(N2, "onAnimationIteration"), Wn(k2, "onAnimationStart"), Wn("dblclick", "onDoubleClick"), Wn("focusin", "onFocus"), Wn("focusout", "onBlur"), Wn($6, "onTransitionRun"), Wn(ep, "onTransitionStart"), Wn(tp, "onTransitionCancel"), Wn(F2, "onTransitionEnd"), Rl("onMouseEnter", ["mouseout", "mouseover"]), Rl("onMouseLeave", ["mouseout", "mouseover"]), Rl("onPointerEnter", ["pointerout", "pointerover"]), Rl("onPointerLeave", ["pointerout", "pointerover"]), Gi(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Gi(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Gi("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Gi(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Gi(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Gi(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var hu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Zp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hu)
  );
  function s3(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], o = i.event;
      i = i.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var p = i.length - 1; 0 <= p; p--) {
            var _ = i[p], w = _.instance, M = _.currentTarget;
            if (_ = _.listener, w !== s && o.isPropagationStopped())
              break e;
            s = _, o.currentTarget = M;
            try {
              s(o);
            } catch (H) {
              bo(H);
            }
            o.currentTarget = null, s = w;
          }
        else
          for (p = 0; p < i.length; p++) {
            if (_ = i[p], w = _.instance, M = _.currentTarget, _ = _.listener, w !== s && o.isPropagationStopped())
              break e;
            s = _, o.currentTarget = M;
            try {
              s(o);
            } catch (H) {
              bo(H);
            }
            o.currentTarget = null, s = w;
          }
      }
    }
  }
  function Re(e, t) {
    var n = t[Jf];
    n === void 0 && (n = t[Jf] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (f3(t, e, 2, !1), n.add(i));
  }
  function d1(e, t, n) {
    var i = 0;
    t && (i |= 4), f3(
      n,
      e,
      i,
      t
    );
  }
  var vc = "_reactListening" + Math.random().toString(36).slice(2);
  function m1(e) {
    if (!e[vc]) {
      e[vc] = !0, Pf.forEach(function(n) {
        n !== "selectionchange" && (Zp.has(n) || d1(n, !1, e), d1(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vc] || (t[vc] = !0, d1("selectionchange", !1, t));
    }
  }
  function f3(e, t, n, i) {
    switch (em(t)) {
      case 2:
        var o = k8;
        break;
      case 8:
        o = F8;
        break;
      default:
        o = L1;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), i ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function h1(e, t, n, i, o) {
    var s = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var p = i.tag;
        if (p === 3 || p === 4) {
          var _ = i.stateNode.containerInfo;
          if (_ === o) break;
          if (p === 4)
            for (p = i.return; p !== null; ) {
              var w = p.tag;
              if ((w === 3 || w === 4) && p.stateNode.containerInfo === o)
                return;
              p = p.return;
            }
          for (; _ !== null; ) {
            if (p = Yi(_), p === null) return;
            if (w = p.tag, w === 5 || w === 6 || w === 26 || w === 27) {
              i = s = p;
              continue e;
            }
            _ = _.parentNode;
          }
        }
        i = i.return;
      }
    f2(function() {
      var M = s, H = _s(n), q = [];
      e: {
        var R = H2.get(e);
        if (R !== void 0) {
          var N = yo, ne = e;
          switch (e) {
            case "keypress":
              if (po(n) === 0) break e;
            case "keydown":
            case "keyup":
              N = R6;
              break;
            case "focusin":
              ne = "focus", N = Ts;
              break;
            case "focusout":
              ne = "blur", N = Ts;
              break;
            case "beforeblur":
            case "afterblur":
              N = Ts;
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
              N = h2;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = y6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = D6;
              break;
            case j2:
            case N2:
            case k2:
              N = b6;
              break;
            case F2:
              N = N6;
              break;
            case "scroll":
            case "scrollend":
              N = p6;
              break;
            case "wheel":
              N = F6;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = C6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = g2;
              break;
            case "submit":
              N = O6;
              break;
            case "toggle":
            case "beforetoggle":
              N = U6;
          }
          var fe = (t & 4) !== 0, we = !fe && (e === "scroll" || e === "scrollend"), B = fe ? R !== null ? R + "Capture" : null : R;
          fe = [];
          for (var A = M, O; A !== null; ) {
            var Q = A;
            if (O = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || O === null || B === null || (Q = Nr(A, B), Q != null && fe.push(
              pu(A, Q, O)
            )), we) break;
            A = A.return;
          }
          0 < fe.length && (R = new N(
            R,
            ne,
            null,
            n,
            H
          ), q.push({ event: R, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", N && n !== vs && (ne = n.relatedTarget || n.fromElement) && (Yi(ne) || ne[zl]))
            break e;
          (R || N) && (ne = H.window === H ? H : (N = H.ownerDocument) ? N.defaultView || N.parentWindow : window, R ? (N = n.relatedTarget || n.toElement, R = M, N = N ? Yi(N) : null, N !== null && (we = f(N), fe = N.tag, N !== we || fe !== 5 && fe !== 27 && fe !== 6) && (N = null)) : (R = null, N = M), R !== N && (fe = h2, Q = "onMouseLeave", B = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (fe = g2, Q = "onPointerLeave", B = "onPointerEnter", A = "pointer"), we = R == null ? ne : jr(R), O = N == null ? ne : jr(N), ne = new fe(
            Q,
            A + "leave",
            R,
            n,
            H
          ), ne.target = we, ne.relatedTarget = O, Q = null, Yi(H) === M && (fe = new fe(
            B,
            A + "enter",
            N,
            n,
            H
          ), fe.target = O, fe.relatedTarget = we, Q = fe), we = Q, fe = R && N ? Z(
            R,
            N,
            Qp
          ) : null, R !== null && d3(
            q,
            ne,
            R,
            fe,
            !1
          ), N !== null && we !== null && d3(
            q,
            we,
            N,
            fe,
            !0
          )));
        }
        e: {
          if (R = M ? jr(M) : window, N = R.nodeName && R.nodeName.toLowerCase(), N === "select" || N === "input" && R.type === "file")
            var ue = w2;
          else if (C2(R))
            if (T2)
              ue = I6;
            else {
              ue = K6;
              var Me = q6;
            }
          else
            N = R.nodeName, !N || N.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? M && ys(M.elementType) && (ue = w2) : ue = J6;
          if (ue && (ue = ue(e, M))) {
            S2(
              q,
              ue,
              n,
              H
            );
            break e;
          }
          Me && Me(e, R, M);
        }
        switch (Me = M ? jr(M) : window, e) {
          case "focusin":
            (C2(Me) || Me.contentEditable === "true") && (jl = Me, Os = M, Xr = null);
            break;
          case "focusout":
            Xr = Os = jl = null;
            break;
          case "mousedown":
            Ls = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ls = !1, L2(q, n, H);
            break;
          case "selectionchange":
            if (P6) break;
          case "keydown":
          case "keyup":
            L2(q, n, H);
        }
        var de;
        if (As)
          e: {
            switch (e) {
              case "compositionstart":
                var ye = "onCompositionStart";
                break e;
              case "compositionend":
                ye = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ye = "onCompositionUpdate";
                break e;
            }
            ye = void 0;
          }
        else
          Dl ? b2(e, n) && (ye = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ye = "onCompositionStart");
        ye && (y2 && n.locale !== "ko" && (Dl || ye !== "onCompositionStart" ? ye === "onCompositionEnd" && Dl && (de = d2()) : (ei = H, Cs = "value" in ei ? ei.value : ei.textContent, Dl = !0)), Me = _c(M, ye), 0 < Me.length && (ye = new p2(
          ye,
          e,
          null,
          n,
          H
        ), q.push({ event: ye, listeners: Me }), de ? ye.data = de : (de = x2(n), de !== null && (ye.data = de)))), (de = Y6 ? G6(e, n) : X6(e, n)) && (ye = _c(M, "onBeforeInput"), 0 < ye.length && (Me = new p2(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          H
        ), q.push({
          event: Me,
          listeners: ye
        }), Me.data = de)), Yp(
          q,
          e,
          M,
          n,
          H
        );
      }
      s3(q, t);
    });
  }
  function pu(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function _c(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var o = e, s = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || s === null || (o = Nr(e, n), o != null && i.unshift(
        pu(e, o, s)
      ), o = Nr(e, t), o != null && i.push(
        pu(e, o, s)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function Qp(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function d3(e, t, n, i, o) {
    for (var s = t._reactName, p = []; n !== null && n !== i; ) {
      var _ = n, w = _.alternate, M = _.stateNode;
      if (_ = _.tag, w !== null && w === i) break;
      _ !== 5 && _ !== 26 && _ !== 27 || M === null || (w = M, o ? (M = Nr(n, s), M != null && p.unshift(
        pu(n, M, w)
      )) : o || (M = Nr(n, s), M != null && p.push(
        pu(n, M, w)
      ))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var qp = /\r\n?/g, Kp = /\u0000|\uFFFD/g;
  function m3(e) {
    return (typeof e == "string" ? e : "" + e).replace(qp, `
`).replace(Kp, "");
  }
  function h3(e, t) {
    return t = m3(t), m3(e) === t;
  }
  function Ze(e, t, n, i, o, s) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || Ml(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && Ml(e, "" + i);
        else return;
        break;
      case "className":
        fo(e, "class", i);
        break;
      case "tabIndex":
        fo(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fo(e, n, i);
        break;
      case "style":
        c2(e, i, s);
        return;
      case "data":
        if (t !== "object") {
          fo(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = mo(i), e.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", o.name, o, null), Ze(
            e,
            t,
            "formEncType",
            o.formEncType,
            o,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            o.formMethod,
            o,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (Ze(e, t, "encType", o.encType, o, null), Ze(e, t, "method", o.method, o, null), Ze(e, t, "target", o.target, o, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = mo(i), e.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (e.onclick = oa);
        return;
      case "onScroll":
        i != null && Re("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Re("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (o.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = mo(i), e.setAttributeNS(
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
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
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
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(n) : e.setAttribute(n, i);
        break;
      case "popover":
        Re("beforetoggle", e), Re("toggle", e), so(e, "popover", i);
        break;
      case "xlinkActuate":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Oa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Oa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Oa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Oa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        so(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = m6.get(n) || n, so(e, n, i);
        else return;
    }
    je = !0;
  }
  function p1(e, t, n, i, o, s) {
    switch (n) {
      case "style":
        c2(e, i, s);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (o.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") Ml(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          Ml(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && Re("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Re("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = oa);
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
        if (!$f.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), s = n.slice(2, o ? n.length - 7 : void 0), t = e[an] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(s, t, o), typeof i == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, i, o);
              break e;
            }
            je = !0, n in e ? e[n] = i : i === !0 ? e.setAttribute(n, "") : so(e, n, i);
          }
        return;
    }
    je = !0;
  }
  function Ht(e, t, n) {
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
        Re("error", e), Re("load", e);
        var i = !1, o = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var p = n[s];
            if (p != null)
              switch (s) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Ze(e, t, s, p, n, null);
              }
          }
        o && Ze(e, t, "srcSet", n.srcSet, n, null), i && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        Re("invalid", e);
        var _ = s = p = o = null, w = null, M = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var H = n[i];
            if (H != null)
              switch (i) {
                case "name":
                  o = H;
                  break;
                case "type":
                  p = H;
                  break;
                case "checked":
                  w = H;
                  break;
                case "defaultChecked":
                  M = H;
                  break;
                case "value":
                  s = H;
                  break;
                case "defaultValue":
                  _ = H;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (H != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Ze(e, t, i, H, n, null);
              }
          }
        l2(
          e,
          s,
          _,
          w,
          M,
          p,
          o,
          !1
        );
        return;
      case "select":
        Re("invalid", e), i = p = s = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (_ = n[o], _ != null))
            switch (o) {
              case "value":
                s = _;
                break;
              case "defaultValue":
                p = _;
                break;
              case "multiple":
                i = _;
              default:
                Ze(e, t, o, _, n, null);
            }
        t = s, n = p, e.multiple = !!i, t != null ? Bl(e, !!i, t, !1) : n != null && Bl(e, !!i, n, !0);
        return;
      case "textarea":
        Re("invalid", e), s = o = i = null;
        for (p in n)
          if (n.hasOwnProperty(p) && (_ = n[p], _ != null))
            switch (p) {
              case "value":
                i = _;
                break;
              case "defaultValue":
                o = _;
                break;
              case "children":
                s = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(u(91));
                break;
              default:
                Ze(e, t, p, _, n, null);
            }
        u2(e, i, o, s);
        return;
      case "option":
        for (w in n)
          if (n.hasOwnProperty(w) && (i = n[w], i != null))
            switch (w) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ze(e, t, w, i, n, null);
            }
        return;
      case "dialog":
        Re("beforetoggle", e), Re("toggle", e), Re("cancel", e), Re("close", e);
        break;
      case "iframe":
      case "object":
        Re("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < hu.length; i++)
          Re(hu[i], e);
        break;
      case "image":
        Re("error", e), Re("load", e);
        break;
      case "details":
        Re("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Re("error", e), Re("load", e);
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
          if (n.hasOwnProperty(M) && (i = n[M], i != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Ze(e, t, M, i, n, null);
            }
        return;
      default:
        if (ys(t)) {
          for (H in n)
            n.hasOwnProperty(H) && (i = n[H], i !== void 0 && p1(
              e,
              t,
              H,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (_ in n)
      n.hasOwnProperty(_) && (i = n[_], i != null && Ze(e, t, _, i, n, null));
  }
  var Jp = {};
  function Ip(e, t, n, i) {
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
        var o = null, s = null, p = null, _ = null, w = null, M = null, H = null;
        for (N in n) {
          var q = n[N];
          if (n.hasOwnProperty(N) && q != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                w = q;
              default:
                i.hasOwnProperty(N) || Ze(e, t, N, null, i, q);
            }
        }
        for (var R in i) {
          var N = i[R];
          if (q = n[R], i.hasOwnProperty(R) && (N != null || q != null))
            switch (R) {
              case "type":
                N !== q && (je = !0), s = N;
                break;
              case "name":
                N !== q && (je = !0), o = N;
                break;
              case "checked":
                N !== q && (je = !0), M = N;
                break;
              case "defaultChecked":
                N !== q && (je = !0), H = N;
                break;
              case "value":
                N !== q && (je = !0), p = N;
                break;
              case "defaultValue":
                N !== q && (je = !0), _ = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(u(137, t));
                break;
              default:
                N !== q && Ze(
                  e,
                  t,
                  R,
                  N,
                  i,
                  q
                );
            }
        }
        ps(
          e,
          p,
          _,
          w,
          M,
          H,
          s,
          o
        );
        return;
      case "select":
        N = p = _ = R = null;
        for (s in n)
          if (w = n[s], n.hasOwnProperty(s) && w != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                N = w;
              default:
                i.hasOwnProperty(s) || Ze(
                  e,
                  t,
                  s,
                  null,
                  i,
                  w
                );
            }
        for (o in i)
          if (s = i[o], w = n[o], i.hasOwnProperty(o) && (s != null || w != null))
            switch (o) {
              case "value":
                s !== w && (je = !0), R = s;
                break;
              case "defaultValue":
                s !== w && (je = !0), _ = s;
                break;
              case "multiple":
                s !== w && (je = !0), p = s;
              default:
                s !== w && Ze(
                  e,
                  t,
                  o,
                  s,
                  i,
                  w
                );
            }
        t = _, n = p, i = N, R != null ? Bl(e, !!n, R, !1) : !!i != !!n && (t != null ? Bl(e, !!n, t, !0) : Bl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        N = R = null;
        for (_ in n)
          if (o = n[_], n.hasOwnProperty(_) && o != null && !i.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, _, null, i, o);
            }
        for (p in i)
          if (o = i[p], s = n[p], i.hasOwnProperty(p) && (o != null || s != null))
            switch (p) {
              case "value":
                o !== s && (je = !0), R = o;
                break;
              case "defaultValue":
                o !== s && (je = !0), N = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(u(91));
                break;
              default:
                o !== s && Ze(e, t, p, o, i, s);
            }
        r2(e, R, N);
        return;
      case "option":
        for (var ne in n)
          if (R = n[ne], n.hasOwnProperty(ne) && R != null && !i.hasOwnProperty(ne))
            switch (ne) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  ne,
                  null,
                  i,
                  R
                );
            }
        for (w in i)
          if (R = i[w], N = n[w], i.hasOwnProperty(w) && R !== N && (R != null || N != null))
            switch (w) {
              case "selected":
                R !== N && (je = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  w,
                  R,
                  i,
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
        for (var fe in n)
          R = n[fe], n.hasOwnProperty(fe) && R != null && !i.hasOwnProperty(fe) && Ze(e, t, fe, null, i, R);
        for (M in i)
          if (R = i[M], N = n[M], i.hasOwnProperty(M) && R !== N && (R != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(u(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  M,
                  R,
                  i,
                  N
                );
            }
        return;
      default:
        if (ys(t)) {
          for (var we in n)
            R = n[we], n.hasOwnProperty(we) && R !== void 0 && !i.hasOwnProperty(we) && p1(
              e,
              t,
              we,
              void 0,
              i,
              R
            );
          for (H in i)
            R = i[H], N = n[H], !i.hasOwnProperty(H) || R === N || R === void 0 && N === void 0 || p1(
              e,
              t,
              H,
              R,
              i,
              N
            );
          return;
        }
    }
    for (var B in n)
      R = n[B], n.hasOwnProperty(B) && R != null && !i.hasOwnProperty(B) && Ze(e, t, B, null, i, R);
    for (q in i)
      R = i[q], N = n[q], !i.hasOwnProperty(q) || R === N || R == null && N == null || Ze(e, t, q, R, i, N);
  }
  function p3(e) {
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
  function Wp() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var o = n[i], s = o.transferSize, p = o.initiatorType, _ = o.duration;
        if (s && _ && p3(p)) {
          for (p = 0, _ = o.responseEnd, i += 1; i < n.length; i++) {
            var w = n[i], M = w.startTime;
            if (M > _) break;
            var H = w.transferSize, q = w.initiatorType;
            H && p3(q) && (w = w.responseEnd, p += H * (w < _ ? 1 : (_ - M) / (w - M)));
          }
          if (--i, t += 8 * (s + p) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var g1 = null, y1 = null;
  function gu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function g3(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function y3(e, t) {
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
  function v3(e, t, n, i) {
    return n = gu(
      n
    ).createElement(e), n[Dt] = i, n[an] = t, Ht(n, e, t), At(n), n;
  }
  function v1(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var _1 = null;
  function Pp() {
    var e = window.event;
    return e && e.type === "popstate" ? e === _1 ? !1 : (_1 = e, !0) : (_1 = null, !1);
  }
  var b1 = typeof setTimeout == "function" ? setTimeout : void 0, $p = typeof clearTimeout == "function" ? clearTimeout : void 0, _3 = typeof Promise == "function" ? Promise : void 0, b3 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : b1, e8 = typeof queueMicrotask == "function" ? queueMicrotask : typeof _3 < "u" ? function(e) {
    return _3.resolve(null).then(e).catch(t8);
  } : b1;
  function t8(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function bi(e) {
    return e === "head";
  }
  function x3(e, t) {
    var n = t, i = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (i === 0) {
            e.removeChild(o), hr(t);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          E1(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, E1(n);
          for (var s = n.firstChild; s; ) {
            var p = s.nextSibling, _ = s.nodeName;
            s[Dr] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = p;
          }
        } else
          n === "body" && E1(e.ownerDocument.body);
      n = o;
    } while (n);
    hr(t);
  }
  function C3(e, t) {
    var n = e;
    e = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = i;
    } while (n);
  }
  function S3(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var i = 1;
      else
        for (var o = i = 0; o < t.length; o++) {
          var s = t[o];
          0 < s.width && 0 < s.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function w3(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function n8(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function x1(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return n8(t, n, e);
  }
  function a8(e) {
    return e.documentElement.clientHeight;
  }
  function i8(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function l8(e, t, n, i, o, s, p, _, w) {
    var M = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var H = M.startViewTransition({
        update: function() {
          var R = M.defaultView, N = R.navigation && R.navigation.transition, ne = M.fonts.status;
          i();
          var fe = [];
          if (ne === "loaded" && (a8(M), M.fonts.status === "loading" && fe.push(M.fonts.ready)), ne = fe.length, e !== null)
            for (var we = e.suspenseyImages, B = 0, A = 0; A < we.length; A++) {
              var O = we[A];
              if (!O.complete) {
                var Q = O.getBoundingClientRect();
                if (0 < Q.bottom && 0 < Q.right && Q.top < R.innerHeight && Q.left < R.innerWidth) {
                  if (B += Z3(O), B > Cc) {
                    fe.length = ne;
                    break;
                  }
                  O = new Promise(
                    i8.bind(O)
                  ), fe.push(O);
                }
              }
            }
          if (0 < fe.length)
            return R = Promise.race([
              Promise.all(fe),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(o, o), (N ? Promise.allSettled([N.finished, R]) : R).then(s, s);
          if (o(), N)
            return N.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      M.__reactViewTransition = H;
      var q = [];
      return H.ready.then(
        function() {
          for (var R = M.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < R.length; N++) {
            var ne = R[N], fe = ne.effect, we = fe.pseudoElement;
            if (we != null && we.startsWith("::view-transition")) {
              q.push(ne), ne = fe.getKeyframes();
              for (var B = we = void 0, A = !0, O = 0; O < ne.length; O++) {
                var Q = ne[O], ue = Q.width;
                if (we === void 0) we = ue;
                else if (we !== ue) {
                  A = !1;
                  break;
                }
                if (ue = Q.height, B === void 0) B = ue;
                else if (B !== ue) {
                  A = !1;
                  break;
                }
                delete Q.width, delete Q.height, Q.transform === "none" && delete Q.transform;
              }
              A && we !== void 0 && B !== void 0 && (fe.setKeyframes(ne), A = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), A.width !== we || A.height !== B) && (A = ne[0], A.width = we, A.height = B, A = ne[ne.length - 1], A.width = we, A.height = B, fe.setKeyframes(ne));
            }
          }
          p();
        },
        function(R) {
          M.__reactViewTransition === H && (M.__reactViewTransition = null);
          try {
            if (typeof R == "object" && R !== null)
              switch (R.name) {
                case "InvalidStateError":
                  (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null);
              }
            R !== null && w(R);
          } finally {
            i(), o(), p();
          }
        }
      ), H.finished.finally(function() {
        for (var R = 0; R < q.length; R++)
          q[R].cancel();
        M.__reactViewTransition === H && (M.__reactViewTransition = null), _();
      }), H;
    } catch {
      return i(), o(), p(), null;
    }
  }
  function cl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  cl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : F({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, cl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), i = [], o = 0; o < n.length; o++) {
      var s = n[o].effect;
      s !== null && s.target === e && s.pseudoElement === t && i.push(n[o]);
    }
    return i;
  }, cl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function T3(e) {
    return {
      name: e,
      group: new cl("group", e),
      imagePair: new cl("image-pair", e),
      old: new cl("old", e),
      new: new cl("new", e)
    };
  }
  function wn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  wn.prototype.addEventListener = function(e, t, n) {
    var i = null, o = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (A3(s, e, t, n) === -1) {
        var p = this, _ = t;
        n != null && typeof n != "boolean" && n.once === !0 && (_ = function(w) {
          p.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, w) : t.handleEvent(w);
        }), i !== null && (o = p.removeEventListener.bind(
          p,
          e,
          t,
          n
        ), i.addEventListener("abort", o, { once: !0 }), o = i.removeEventListener.bind(i, "abort", o)), i = or(n), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: _,
          cleanup: o
        }), v(
          this._fragmentFiber.child,
          !1,
          r8,
          e,
          _,
          i
        );
      }
      this._eventListeners = s;
    }
  };
  function r8(e, t, n, i) {
    return E(e).addEventListener(
      t,
      n,
      i
    ), !1;
  }
  wn.prototype.removeEventListener = function(e, t, n) {
    var i = this._eventListeners;
    if (i !== null && (t = A3(
      i,
      e,
      t,
      n
    ), t !== -1)) {
      var o = i[t];
      n = o.attachedListener;
      var s = o.cleanup;
      o = or(o.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        u8,
        e,
        n,
        o
      ), i.splice(t, 1), s !== null && s();
    }
  };
  function u8(e, t, n, i) {
    return E(e).removeEventListener(
      t,
      n,
      i
    ), !1;
  }
  function or(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function z3(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function A3(e, t, n, i) {
    if (e.length === 0) return -1;
    i = z3(i);
    for (var o = 0; o < e.length; o++) {
      var s = e[o];
      if (s.type === t && s.listener === n && z3(s.optionsOrUseCapture) === i)
        return o;
    }
    return -1;
  }
  wn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = E(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var s = n[o];
          i.addEventListener(
            s.type,
            s.attachedListener,
            or(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          s = n[o], i.removeEventListener(
            s.type,
            s.attachedListener,
            or(s.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, wn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      E3,
      e,
      void 0,
      void 0
    );
  };
  function E3(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), _8(e, t));
  }
  wn.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      C1,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !E3(t[n], e); n--) ;
  };
  function C1(e, t) {
    return t.push(e), !1;
  }
  wn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = E(e), e = gu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      o8,
      e,
      void 0,
      void 0
    ));
  };
  function o8(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  wn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      c8,
      e,
      void 0,
      void 0
    );
  };
  function c8(e, t) {
    return e.tag === 6 || (e = E(e), t.observe(e)), !1;
  }
  wn.prototype.unobserveUsing = function(e) {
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
      for (var n = t = 0; n < na.length; n++) {
        var i = na[n];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : na[t++] = i;
      }
      na.length = t;
    }
  };
  function s8(e, t) {
    return e.tag === 6 || (e = E(e), t.unobserve(e)), !1;
  }
  var na = [], S1 = !1;
  function f8(e, t, n) {
    na.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), S1 || (S1 = !0, b8(function() {
      S1 = !1;
      var i = na;
      na = [];
      for (var o = 0; o < i.length; o++) {
        var s = i[o];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  wn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      d8,
      e,
      void 0,
      void 0
    ), e;
  };
  function d8(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = E(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  wn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : E(t).getRootNode(e);
  }, wn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      C1,
      n,
      void 0,
      void 0
    );
    var i = E(t);
    if (n.length === 0) {
      if (n = i, S(this._fragmentFiber)) {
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
      var o = i = n.compareDocumentPosition(e);
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = z(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = E(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = E(n[0]), o = E(n[n.length - 1]);
    var s = S(this._fragmentFiber) ? t.parentElement : i;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), _ = o.compareDocumentPosition(e), w = p & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = i && s && p & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || s && o === e || w || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !s && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || m8(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function m8(e, t, n, i, o) {
    var s = Yi(o);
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
        return s = o.ownerDocument, o === s || o === s.documentElement || o === s.body;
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
      L
    ), t === null ? t = !1 : (v(
      t,
      !0,
      V,
      s,
      n
    ), s = k, k = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === i) && (t = Z(
      i,
      s,
      L
    ), t === null ? t = !1 : (v(
      t,
      !0,
      K,
      s,
      i
    ), s = k, U = k = null, t = s !== null)), t) : !1;
  }
  function R3(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  wn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      C1,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var i = z(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || b(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = E(i), R3(e, n);
        return;
      }
      if (i = E(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        i.scrollIntoView(e);
      }
    }
    for (i = n ? t.length - 1 : 0; i !== (n ? -1 : t.length); ) {
      var o = t[i];
      o.tag === 6 ? (o = E(o), R3(o, n)) : E(o).scrollIntoView(e), i += n ? -1 : 1;
    }
  };
  function h8(e, t) {
    return e = E(e), B3(e, t), !1;
  }
  function B3(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function M3(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = n[i];
        e.addEventListener(
          o.type,
          o.attachedListener,
          or(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      for (var p = 0, _ = 0; _ < na.length; _++) {
        var w = na[_];
        (w.fragmentInstance !== t || w.observer !== s || w.instance !== e) && (na[p++] = w);
      }
      na.length = p, s.observe(e);
    }), B3(e, t));
  }
  function p8(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = n[i];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          or(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? f8(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function w1(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          w1(n), co(n);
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
  function g8(e, t, n, i) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Dr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = Gn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function y8(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function O3(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function T1(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function z1(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function v8(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function Gn(e) {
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
  var A1 = null;
  function L3(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Gn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function D3(e) {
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
  function _8(e, t) {
    function n() {
      i = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var i = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return i;
  }
  function b8(e) {
    b3(function() {
      b3(function(t) {
        return e(t);
      });
    });
  }
  function j3(e, t, n) {
    switch (t = gu(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function N3(e, t, n) {
    for (var i in n) {
      var o = n[i];
      n.hasOwnProperty(i) && o != null && Ze(e, t, i, null, Jp, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === oa && (e.onclick = null), co(e);
  }
  function E1(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    co(e);
  }
  var Xn = /* @__PURE__ */ new Map(), k3 = /* @__PURE__ */ new Set();
  function yu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Za = ge.d;
  ge.d = {
    f: x8,
    r: C8,
    D: S8,
    C: w8,
    L: T8,
    m: z8,
    X: E8,
    S: A8,
    M: R8
  };
  function x8() {
    var e = Za.f(), t = mc();
    return e || t;
  }
  function C8(e) {
    var t = Al(e);
    t !== null && t.tag === 5 && t.type === "form" ? Hd(t) : Za.r(e);
  }
  var cr = typeof document > "u" ? null : document;
  function F3(e, t, n) {
    var i = cr;
    if (i && typeof t == "string" && t) {
      var o = Nn(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), k3.has(o) || (k3.add(o), e = { rel: e, crossOrigin: n, href: t }, i.querySelector(o) === null && (t = i.createElement("link"), Ht(t, "link", e), At(t), i.head.appendChild(t)));
    }
  }
  function S8(e) {
    Za.D(e), F3("dns-prefetch", e, null);
  }
  function w8(e, t) {
    Za.C(e, t), F3("preconnect", e, t);
  }
  function T8(e, t, n) {
    Za.L(e, t, n);
    var i = cr;
    if (i && e && t) {
      var o = 'link[rel="preload"][as="' + Nn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Nn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Nn(
        n.imageSizes
      ) + '"]')) : o += '[href="' + Nn(e) + '"]';
      var s = o;
      switch (t) {
        case "style":
          s = sr(e);
          break;
        case "script":
          s = fr(e);
      }
      if (!(Xn.has(s) || (e = F(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Xn.set(s, e), i.querySelector(o) !== null || t === "style" && i.querySelector(vu(s)) || t === "script" && i.querySelector(_u(s))))) {
        var p = i.createElement("link");
        Ht(p, "link", e), t === "style" && (p[oo] = !0, p.onload = p.onerror = function() {
          Wf(p);
        }), At(p), i.head.appendChild(p);
      }
    }
  }
  function z8(e, t) {
    Za.m(e, t);
    var n = cr;
    if (n && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Nn(i) + '"][href="' + Nn(e) + '"]', s = o;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = fr(e);
      }
      if (!Xn.has(s) && (e = F({ rel: "modulepreload", href: e }, t), Xn.set(s, e), n.querySelector(o) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(_u(s)))
              return;
        }
        i = n.createElement("link"), Ht(i, "link", e), At(i), n.head.appendChild(i);
      }
    }
  }
  function A8(e, t, n) {
    Za.S(e, t, n);
    var i = cr;
    if (i && e) {
      var o = El(i).hoistableStyles, s = sr(e);
      t = t || "default";
      var p = o.get(s);
      if (!p) {
        var _ = { loading: 0, preload: null };
        if (p = i.querySelector(
          vu(s)
        ))
          _.loading = 5;
        else {
          e = F(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Xn.get(s)) && R1(e, n);
          var w = p = i.createElement("link");
          At(w), Ht(w, "link", e), w._p = new Promise(function(M, H) {
            w.onload = M, w.onerror = H;
          }), w.addEventListener("load", function() {
            _.loading |= 1;
          }), w.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, bc(p, t, i);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: _
        }, o.set(s, p);
      }
    }
  }
  function E8(e, t) {
    Za.X(e, t);
    var n = cr;
    if (n && e) {
      var i = El(n).hoistableScripts, o = fr(e), s = i.get(o);
      s || (s = n.querySelector(_u(o)), s || (e = F({ src: e, async: !0 }, t), (t = Xn.get(o)) && B1(e, t), s = n.createElement("script"), At(s), Ht(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(o, s));
    }
  }
  function R8(e, t) {
    Za.M(e, t);
    var n = cr;
    if (n && e) {
      var i = El(n).hoistableScripts, o = fr(e), s = i.get(o);
      s || (s = n.querySelector(_u(o)), s || (e = F({ src: e, async: !0, type: "module" }, t), (t = Xn.get(o)) && B1(e, t), s = n.createElement("script"), At(s), Ht(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(o, s));
    }
  }
  function H3(e, t, n, i) {
    var o = (o = tn.current) ? yu(o) : null;
    if (!o) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = sr(n.href), t = El(
          o
        ).hoistableStyles, i = t.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = sr(n.href);
          var s = El(
            o
          ).hoistableStyles, p = s.get(e);
          if (p || (o = o.ownerDocument || o, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, p), (s = o.querySelector(
            vu(e)
          )) ? s._p || (p.instance = s, p.state.loading = 5) : (s = Xn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Xn.set(e, s)), B8(
            o,
            e,
            s,
            p.state
          ))), t && i === null)
            throw Error(u(528, ""));
          return p;
        }
        if (t && i !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = fr(n), t = El(
          o
        ).hoistableScripts, i = t.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function sr(e) {
    return 'href="' + Nn(e) + '"';
  }
  function vu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function U3(e) {
    return F({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function B8(e, t, n, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[oo] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[oo] = !0, t.onload = t.onerror = Wf.bind(null, t), Ht(t, "link", n), At(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function fr(e) {
    return '[src="' + Nn(e) + '"]';
  }
  function _u(e) {
    return "script[async]" + e;
  }
  function V3(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + Nn(n.href) + '"]'
          );
          if (i)
            return t.instance = i, At(i), i;
          var o = F({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), At(i), Ht(i, "style", o), bc(i, n.precedence, e), t.instance = i;
        case "stylesheet":
          o = sr(n.href);
          var s = e.querySelector(
            vu(o)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, At(s), s;
          i = U3(n), (o = Xn.get(o)) && R1(i, o), s = (e.ownerDocument || e).createElement("link"), At(s);
          var p = s;
          return p._p = new Promise(function(_, w) {
            p.onload = _, p.onerror = w;
          }), Ht(s, "link", i), t.state.loading |= 4, bc(s, n.precedence, e), t.instance = s;
        case "script":
          return s = fr(n.src), (o = e.querySelector(
            _u(s)
          )) ? (t.instance = o, At(o), o) : (i = n, (o = Xn.get(s)) && (i = F({}, n), B1(i, o)), e = e.ownerDocument || e, o = e.createElement("script"), At(o), Ht(o, "link", i), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, bc(i, n.precedence, e));
    return t.instance;
  }
  function bc(e, t, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = i.length ? i[i.length - 1] : null, s = o, p = 0; p < i.length; p++) {
      var _ = i[p];
      if (_.dataset.precedence === t) s = _;
      else if (s !== o) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function R1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function B1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var xc = null;
  function Y3(e, t, n) {
    if (xc === null) {
      var i = /* @__PURE__ */ new Map(), o = xc = /* @__PURE__ */ new Map();
      o.set(n, i);
    } else
      o = xc, i = o.get(n), i || (i = /* @__PURE__ */ new Map(), o.set(n, i));
    if (i.has(e)) return i;
    for (i.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var s = n[o];
      if (!(s[Dr] || s[Dt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = s.getAttribute(t) || "";
        p = e + p;
        var _ = i.get(p);
        _ ? _.push(s) : i.set(p, [s]);
      }
    }
    return i;
  }
  function M1(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function M8(e, t, n) {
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
  function G3(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function X3(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Z3(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Q3(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Z3(t), e.suspenseyImages.push(t)), e = D8.bind(e), t.decode().then(e, e));
  }
  function O8(e, t, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = sr(i.href), s = t.querySelector(
          vu(o)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = bu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, At(s);
          return;
        }
        s = t.ownerDocument || t, i = U3(i), (o = Xn.get(o)) && R1(i, o), s = s.createElement("link"), At(s);
        var p = s;
        p._p = new Promise(function(_, w) {
          p.onload = _, p.onerror = w;
        }), Ht(s, "link", i), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = bu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Cc = 0;
  function L8(e, t) {
    return e.stylesheets && e.count === 0 && wc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (e.stylesheets && wc(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Cc === 0 && (Cc = 62500 * Wp());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && wc(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Cc ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(o);
      };
    } : null;
  }
  function q3(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) wc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function bu() {
    this.count--, q3(this);
  }
  function D8() {
    this.imgCount--, q3(this);
  }
  var Sc = null;
  function wc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Sc = /* @__PURE__ */ new Map(), t.forEach(j8, e), Sc = null, bu.call(e));
  }
  function j8(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Sc.get(e);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Sc.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < o.length; s++) {
          var p = o[s];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (n.set(p.dataset.precedence, p), i = p);
        }
        i && n.set(null, i);
      }
      o = t.instance, p = o.getAttribute("data-precedence"), s = n.get(p) || i, s === i && n.set(null, o), n.set(p, o), this.count++, i = bu.bind(this), o.addEventListener("load", i), o.addEventListener("error", i), s ? s.parentNode.insertBefore(o, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var dr = {
    $$typeof: he,
    Provider: null,
    Consumer: null,
    _currentValue: Gt,
    _currentValue2: Gt,
    _threadCount: 0
  };
  function N8(e, t, n, i, o, s, p, _, w) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ra(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ra(0), this.hiddenUpdates = ra(null), this.identifierPrefix = i, this.onUncaughtError = o, this.onCaughtError = s, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = w, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function K3(e, t, n, i, o, s, p, _, w, M, H, q) {
    return e = new N8(
      e,
      t,
      n,
      p,
      w,
      M,
      H,
      q,
      _
    ), t = 1, s === !0 && (t |= 24), s = ln(3, null, null, t), e.current = s, s.stateNode = e, t = Qs(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: t
    }, Is(s), e;
  }
  function J3(e) {
    return e ? (e = Fl, e) : Fl;
  }
  function I3(e, t, n, i, o, s) {
    o = J3(o), i.context === null ? i.context = o : i.pendingContext = o, i = oi(t), i.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (i.callback = s), n = ci(e, i, t), n !== null && (cn(n, e, t), Wr(n, e, t));
  }
  function W3(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function O1(e, t) {
    W3(e, t), (e = e.alternate) && W3(e, t);
  }
  function P3(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qi(e, 67108864);
      t !== null && cn(t, e, 67108864), O1(e, 67108864);
    }
  }
  function $3(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Sn();
      t = Lr(t);
      var n = Qi(e, t);
      n !== null && cn(n, e, t), O1(e, t);
    }
  }
  var mr = !0;
  function k8(e, t, n, i) {
    var o = ie.T;
    ie.T = null;
    var s = ge.p;
    try {
      ge.p = 2, L1(e, t, n, i);
    } finally {
      ge.p = s, ie.T = o;
    }
  }
  function F8(e, t, n, i) {
    var o = ie.T;
    ie.T = null;
    var s = ge.p;
    try {
      ge.p = 8, L1(e, t, n, i);
    } finally {
      ge.p = s, ie.T = o;
    }
  }
  function L1(e, t, n, i) {
    if (mr) {
      var o = D1(i);
      if (o === null)
        h1(
          e,
          t,
          i,
          Tc,
          n
        ), tm(e, i);
      else if (U8(
        o,
        e,
        t,
        n,
        i
      ))
        i.stopPropagation();
      else if (tm(e, i), t & 4 && -1 < H8.indexOf(e)) {
        for (; o !== null; ) {
          var s = Al(o);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var p = He(s.pendingLanes);
                  if (p !== 0) {
                    var _ = s;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; p; ) {
                      var w = 1 << 31 - P(p);
                      _.entanglements[1] |= w, p &= ~w;
                    }
                    va(s), (ke & 6) === 0 && (sc = Kt() + 500, mu(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = Qi(s, 2), _ !== null && cn(_, s, 2), mc(), O1(s, 2);
            }
          if (s = D1(i), s === null && h1(
            e,
            t,
            i,
            Tc,
            n
          ), s === o) break;
          o = s;
        }
        o !== null && i.stopPropagation();
      } else
        h1(
          e,
          t,
          i,
          null,
          n
        );
    }
  }
  function D1(e) {
    return e = _s(e), j1(e);
  }
  var Tc = null;
  function j1(e) {
    if (Tc = null, e = Yi(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Tc = e, null;
  }
  function em(e) {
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
        switch (no()) {
          case Hi:
            return 2;
          case ao:
            return 8;
          case la:
          case ss:
            return 32;
          case io:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var N1 = !1, xi = null, Ci = null, Si = null, xu = /* @__PURE__ */ new Map(), Cu = /* @__PURE__ */ new Map(), wi = [], H8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function tm(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        xi = null;
        break;
      case "dragenter":
      case "dragleave":
        Ci = null;
        break;
      case "mouseover":
      case "mouseout":
        Si = null;
        break;
      case "pointerover":
      case "pointerout":
        xu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cu.delete(t.pointerId);
    }
  }
  function Su(e, t, n, i, o, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: s,
      targetContainers: [o]
    }, t !== null && (t = Al(t), t !== null && P3(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function U8(e, t, n, i, o) {
    switch (t) {
      case "focusin":
        return xi = Su(
          xi,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "dragenter":
        return Ci = Su(
          Ci,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "mouseover":
        return Si = Su(
          Si,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "pointerover":
        var s = o.pointerId;
        return xu.set(
          s,
          Su(
            xu.get(s) || null,
            e,
            t,
            n,
            i,
            o
          )
        ), !0;
      case "gotpointercapture":
        return s = o.pointerId, Cu.set(
          s,
          Su(
            Cu.get(s) || null,
            e,
            t,
            n,
            i,
            o
          )
        ), !0;
    }
    return !1;
  }
  function nm(e) {
    var t = Yi(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Kf(e.priority, function() {
              $3(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Kf(e.priority, function() {
              $3(n);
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
  function zc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = D1(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        vs = i, n.target.dispatchEvent(i), vs = null;
      } else
        return t = Al(n), t !== null && P3(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function am(e, t, n) {
    zc(e) && n.delete(t);
  }
  function V8() {
    N1 = !1, xi !== null && zc(xi) && (xi = null), Ci !== null && zc(Ci) && (Ci = null), Si !== null && zc(Si) && (Si = null), xu.forEach(am), Cu.forEach(am);
  }
  function Ac(e, t) {
    e.blockedOn === t && (e.blockedOn = null, N1 || (N1 = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      V8
    )));
  }
  var Ec = null;
  function im(e) {
    Ec !== e && (Ec = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Ec === e && (Ec = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], i = e[t + 1], o = e[t + 2];
          if (typeof i != "function") {
            if (j1(i || n) === null)
              continue;
            break;
          }
          var s = Al(n);
          s !== null && (e.splice(t, 3), t -= 3, y0(
            s,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: i
            },
            i,
            o
          ));
        }
      }
    ));
  }
  function hr(e) {
    function t(w) {
      return Ac(w, e);
    }
    xi !== null && Ac(xi, e), Ci !== null && Ac(Ci, e), Si !== null && Ac(Si, e), xu.forEach(t), Cu.forEach(t);
    for (var n = 0; n < wi.length; n++) {
      var i = wi[n];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < wi.length && (n = wi[0], n.blockedOn === null); )
      nm(n), n.blockedOn === null && wi.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var o = n[i], s = n[i + 1], p = o[an] || null;
        if (typeof s == "function")
          p || im(n);
        else if (p) {
          var _ = null;
          if (s && s.hasAttribute("formAction")) {
            if (o = s, p = s[an] || null)
              _ = p.formAction;
            else if (j1(o) !== null) continue;
          } else _ = p.action;
          typeof _ == "function" ? n[i + 1] = _ : (n.splice(i, 3), i -= 3), im(n);
        }
      }
  }
  function lm() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(p) {
            return o = p;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      o !== null && (o(), o = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, o = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), o !== null && (o(), o = null);
      };
    }
  }
  function k1(e) {
    this._internalRoot = e;
  }
  Rc.prototype.render = k1.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, i = Sn();
    I3(n, i, e, t, null, null);
  }, Rc.prototype.unmount = k1.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      I3(e.current, 2, null, e, null, null), mc(), t[zl] = null;
    }
  };
  function Rc(e) {
    this._internalRoot = e;
  }
  Rc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = qf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < wi.length && t !== 0 && t < wi[n].priority; n++) ;
      wi.splice(n, 0, e), n === 0 && nm(e);
    }
  };
  var rm = a.version;
  if (rm !== "19.3.1")
    throw Error(
      u(
        527,
        rm,
        "19.3.1"
      )
    );
  ge.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = y(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Y8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ie,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bc.isDisabled && Bc.supportsFiber)
      try {
        Ui = Bc.inject(
          Y8
        ), W = Bc;
      } catch {
      }
  }
  return wu.createRoot = function(e, t) {
    if (!c(e)) throw Error(u(299));
    var n = !1, i = "", o = Jd, s = Id, p = Wd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = K3(
      e,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      o,
      s,
      p,
      lm
    ), e[zl] = t.current, m1(e), new k1(t);
  }, wu.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(u(299));
    var i = !1, o = "", s = Jd, p = Id, _ = Wd, w = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (p = n.onCaughtError), n.onRecoverableError !== void 0 && (_ = n.onRecoverableError), n.formState !== void 0 && (w = n.formState)), t = K3(
      e,
      1,
      !0,
      t,
      n ?? null,
      i,
      o,
      w,
      s,
      p,
      _,
      lm
    ), t.context = J3(null), n = t.current, i = Sn(), i = Lr(i), o = oi(i), o.callback = null, ci(n, o, i), n = i, t.current.lanes = n, Vi(t, n), va(t), e[zl] = t.current, m1(e), new Rc(t);
  }, wu.version = "19.3.1", wu;
}
var hm;
function P8() {
  if (hm) return H1.exports;
  hm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), H1.exports = W8(), H1.exports;
}
var $8 = P8(), G1 = { exports: {} }, Tu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pm;
function e9() {
  if (pm) return Tu;
  pm = 1;
  var r = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function l(u, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: r,
      type: u,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Tu.Fragment = a, Tu.jsx = l, Tu.jsxs = l, Tu;
}
var gm;
function t9() {
  return gm || (gm = 1, G1.exports = e9()), G1.exports;
}
var x = t9();
function Qa(r) {
  if (r === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function yh(r, a) {
  r.prototype = Object.create(a.prototype), r.prototype.constructor = r, r.__proto__ = a;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Mn = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Yu = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, zf, Yt, at, Kn = 1e8, qe = 1 / Kn, of = Math.PI * 2, n9 = of / 4, a9 = 0, vh = Math.sqrt, i9 = Math.cos, l9 = Math.sin, Mt = function(a) {
  return typeof a == "string";
}, ht = function(a) {
  return typeof a == "function";
}, Ja = function(a) {
  return typeof a == "number";
}, Af = function(a) {
  return typeof a > "u";
}, Sa = function(a) {
  return typeof a == "object";
}, fn = function(a) {
  return a !== !1;
}, Ef = function() {
  return typeof window < "u";
}, Mc = function(a) {
  return ht(a) || Mt(a);
}, _h = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Qt = Array.isArray, r9 = /random\([^)]+\)/g, u9 = /,\s*/g, ym = /(?:-?\.?\d|\.)+/gi, bh = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, br = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, X1 = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, xh = /[+-]=-?[.\d]+/, o9 = /[^,'"\[\]\s]+/gi, c9 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, ut, _a, cf, Rf, On = {}, Zc = {}, Ch, Sh = function(a) {
  return (Zc = Tr(a, On)) && pn;
}, Bf = function(a, l) {
  return console.warn("Invalid property", a, "set to", l, "Missing plugin? gsap.registerPlugin()");
}, Gu = function(a, l) {
  return !l && console.warn(a);
}, wh = function(a, l) {
  return a && (On[a] = l) && Zc && (Zc[a] = l) || On;
}, Xu = function() {
  return 0;
}, s9 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, Uc = {
  suppressEvents: !0,
  kill: !1
}, f9 = {
  suppressEvents: !0
}, Mf = {}, Bi = [], sf = {}, Th, An = {}, Z1 = {}, vm = 30, Vc = [], Of = "", Lf = function(a) {
  var l = a[0], u, c;
  if (Sa(l) || ht(l) || (a = [a]), !(u = (l._gsap || {}).harness)) {
    for (c = Vc.length; c-- && !Vc[c].targetTest(l); )
      ;
    u = Vc[c];
  }
  for (c = a.length; c--; )
    a[c] && (a[c]._gsap || (a[c]._gsap = new qh(a[c], u))) || a.splice(c, 1);
  return a;
}, gl = function(a) {
  return a._gsap || Lf(Jn(a))[0]._gsap;
}, zh = function(a, l, u) {
  return (u = a[l]) && ht(u) ? a[l]() : Af(u) && a.getAttribute && a.getAttribute(l) || u;
}, dn = function(a, l) {
  return (a = a.split(",")).forEach(l) || a;
}, vt = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, rt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, Cr = function(a, l) {
  var u = l.charAt(0), c = parseFloat(l.substr(2));
  return a = parseFloat(a), u === "+" ? a + c : u === "-" ? a - c : u === "*" ? a * c : a / c;
}, d9 = function(a, l) {
  for (var u = l.length, c = 0; a.indexOf(l[c]) < 0 && ++c < u; )
    ;
  return c < u;
}, Qc = function() {
  var a = Bi.length, l = Bi.slice(0), u, c;
  for (sf = {}, Bi.length = 0, u = 0; u < a; u++)
    c = l[u], c && c._lazy && (c.render(c._lazy[0], c._lazy[1], !0)._lazy = 0);
}, Df = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, Ah = function(a, l, u, c) {
  Bi.length && !Yt && Qc(), a.render(l, u, !!(Yt && l < 0 && Df(a))), Bi.length && !Yt && Qc();
}, Eh = function(a) {
  var l = parseFloat(a);
  return (l || l === 0) && (a + "").match(o9).length < 2 ? l : Mt(a) ? a.trim() : a;
}, Rh = function(a) {
  return a;
}, Ln = function(a, l) {
  for (var u in l)
    u in a || (a[u] = l[u]);
  return a;
}, m9 = function(a) {
  return function(l, u) {
    for (var c in u)
      c in l || c === "duration" && a || c === "ease" || (l[c] = u[c]);
  };
}, Tr = function(a, l) {
  for (var u in l)
    a[u] = l[u];
  return a;
}, _m = function r(a, l) {
  for (var u in l)
    u !== "__proto__" && u !== "constructor" && u !== "prototype" && (a[u] = Sa(l[u]) ? r(a[u] || (a[u] = {}), l[u]) : l[u]);
  return a;
}, qc = function(a, l) {
  var u = {}, c;
  for (c in a)
    c in l || (u[c] = a[c]);
  return u;
}, ju = function(a) {
  var l = a.parent || ut, u = a.keyframes ? m9(Qt(a.keyframes)) : Ln;
  if (fn(a.inherit))
    for (; l; )
      u(a, l.vars.defaults), l = l.parent || l._dp;
  return a;
}, h9 = function(a, l) {
  for (var u = a.length, c = u === l.length; c && u-- && a[u] === l[u]; )
    ;
  return u < 0;
}, Bh = function(a, l, u, c, f) {
  var d = a[c], m;
  if (f)
    for (m = l[f]; d && d[f] > m; )
      d = d._prev;
  return d ? (l._next = d._next, d._next = l) : (l._next = a[u], a[u] = l), l._next ? l._next._prev = l : a[c] = l, l._prev = d, l.parent = l._dp = a, l;
}, as = function(a, l, u, c) {
  u === void 0 && (u = "_first"), c === void 0 && (c = "_last");
  var f = l._prev, d = l._next;
  f ? f._next = d : a[u] === l && (a[u] = d), d ? d._prev = f : a[c] === l && (a[c] = f), l._next = l._prev = l.parent = null;
}, Oi = function(a, l) {
  a.parent && (!l || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, yl = function(a, l) {
  if (a && (!l || l._end > a._dur || l._start < 0))
    for (var u = a; u; )
      u._dirty = 1, u = u.parent;
  return a;
}, p9 = function(a) {
  for (var l = a.parent; l && l.parent; )
    l._dirty = 1, l.totalDuration(), l = l.parent;
  return a;
}, ff = function(a, l, u, c) {
  return a._startAt && (Yt ? a._startAt.revert(Uc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(l, !0, c));
}, g9 = function r(a) {
  return !a || a._ts && r(a.parent);
}, bm = function(a) {
  return a._repeat ? zr(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, zr = function(a, l) {
  var u = Math.floor(a = rt(a / l));
  return a && u === a ? u - 1 : u;
}, Kc = function(a, l) {
  return (a - l._start) * l._ts + (l._ts >= 0 ? 0 : l._dirty ? l.totalDuration() : l._tDur);
}, is = function(a) {
  return a._end = rt(a._start + (a._tDur / Math.abs(a._ts || a._rts || qe) || 0));
}, ls = function(a, l) {
  var u = a._dp;
  return u && u.smoothChildTiming && a._ts && (a._start = rt(u._time - (a._ts > 0 ? l / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - l) / -a._ts)), is(a), u._dirty || yl(u, a)), a;
}, Mh = function(a, l) {
  var u;
  if ((l._time || !l._dur && l._initted || l._start < a._time && (l._dur || !l.add)) && (u = Kc(a.rawTime(), l), (!l._dur || Pu(0, l.totalDuration(), u) - l._tTime > qe) && l.render(u, !0)), yl(a, l)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (u = a; u._dp; )
        u.rawTime() >= 0 && u.totalTime(u._tTime), u = u._dp;
    a._zTime = -qe;
  }
}, ba = function(a, l, u, c) {
  return l.parent && Oi(l), l._start = rt((Ja(u) ? u : !u && Jc(l) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : u || a !== ut ? Qn(a, u, l) : a._time) + l._delay), l._end = rt(l._start + (l.totalDuration() / Math.abs(l.timeScale()) || 0)), Bh(a, l, "_first", "_last", a._sort ? "_start" : 0), Jc(l) || (a._recent = l), c || Mh(a, l), a._ts < 0 && ls(a, a._tTime), a;
}, Oh = function(a, l) {
  return (On.ScrollTrigger || Bf("scrollTrigger", l)) && On.ScrollTrigger.create(l, a);
}, Lh = function(a, l, u, c, f) {
  if (Nf(a, l, f), !a._initted)
    return 1;
  if (!u && a._pt && !Yt && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && Th !== En.frame)
    return Bi.push(a), a._lazy = [f, c], 1;
}, y9 = function r(a) {
  var l = a.parent;
  return l && l._ts && l._initted && !l._lock && (l.rawTime() < 0 || r(l));
}, Jc = function(a) {
  var l = a.data;
  return l === "isFromStart" || l === "isStart";
}, v9 = function(a, l, u, c) {
  var f = a.ratio, d = l < 0 || !l && (!a._start && y9(a) && !(!a._initted && Jc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Jc(a)) ? 0 : 1, m = a._rDelay, g = 0, y, h, v;
  if (m && a._repeat && (g = Pu(0, a._tDur, l), h = zr(g, m), a._yoyo && h & 1 && (d = 1 - d), h !== zr(a._tTime, m) && (f = 1 - d, a.vars.repeatRefresh && a._initted && a.invalidate())), d !== f || Yt || c || a._zTime === qe || !l && a._zTime) {
    if (!a._initted && Lh(a, l, c, u, g))
      return;
    for (v = a._zTime, a._zTime = l || (u ? qe : 0), u || (u = l && !v), a.ratio = d, a._from && (d = 1 - d), a._time = 0, a._tTime = g, y = a._pt; y; )
      y.r(d, y.d), y = y._next;
    l < 0 && ff(a, l, u, !0), a._onUpdate && !u && Rn(a, "onUpdate"), g && a._repeat && !u && a.parent && Rn(a, "onRepeat"), (l >= a._tDur || l < 0) && a.ratio === d && (d && Oi(a, 1), !u && !Yt && (Rn(a, d ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = l);
}, _9 = function(a, l, u) {
  var c;
  if (u > l)
    for (c = a._first; c && c._start <= u; ) {
      if (c.data === "isPause" && c._start > l)
        return c;
      c = c._next;
    }
  else
    for (c = a._last; c && c._start >= u; ) {
      if (c.data === "isPause" && c._start < l)
        return c;
      c = c._prev;
    }
}, Ar = function(a, l, u, c) {
  var f = a._repeat, d = rt(l) || 0, m = a._tTime / a._tDur;
  return m && !c && (a._time *= d / a._dur), a._dur = d, a._tDur = f ? f < 0 ? 1e10 : rt(d * (f + 1) + a._rDelay * f) : d, m > 0 && !c && ls(a, a._tTime = a._tDur * m), a.parent && is(a), u || yl(a.parent, a), a;
}, xm = function(a) {
  return a instanceof sn ? yl(a) : Ar(a, a._dur);
}, b9 = {
  _start: 0,
  endTime: Xu,
  totalDuration: Xu
}, Qn = function r(a, l, u) {
  var c = a.labels, f = a._recent || b9, d = a.duration() >= Kn ? f.endTime(!1) : a._dur, m, g, y;
  return Mt(l) && (isNaN(l) || l in c) ? (g = l.charAt(0), y = l.substr(-1) === "%", m = l.indexOf("="), g === "<" || g === ">" ? (m >= 0 && (l = l.replace(/=/, "")), (g === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(l.substr(1)) || 0) * (y ? (m < 0 ? f : u).totalDuration() / 100 : 1)) : m < 0 ? (l in c || (c[l] = d), c[l]) : (g = parseFloat(l.charAt(m - 1) + l.substr(m + 1)), y && u && (g = g / 100 * (Qt(u) ? u[0] : u).totalDuration()), m > 1 ? r(a, l.substr(0, m - 1), u) + g : d + g)) : l == null ? d : +l;
}, Nu = function(a, l, u) {
  var c = Ja(l[1]), f = (c ? 2 : 1) + (a < 2 ? 0 : 1), d = l[f], m, g;
  if (c && (d.duration = l[1]), d.parent = u, a) {
    for (m = d, g = u; g && !("immediateRender" in m); )
      m = g.vars.defaults || {}, g = fn(g.vars.inherit) && g.parent;
    d.immediateRender = fn(m.immediateRender), a < 2 ? d.runBackwards = 1 : d.startAt = l[f - 1];
  }
  return new wt(l[0], d, l[f + 1]);
}, ji = function(a, l) {
  return a || a === 0 ? l(a) : l;
}, Pu = function(a, l, u) {
  return u < a ? a : u > l ? l : u;
}, Zt = function(a, l) {
  return !Mt(a) || !(l = c9.exec(a)) ? "" : l[1];
}, x9 = function(a, l, u) {
  return ji(u, function(c) {
    return Pu(a, l, c);
  });
}, df = [].slice, Dh = function(a, l) {
  return a && Sa(a) && "length" in a && (!l && !a.length || a.length - 1 in a && Sa(a[0])) && !a.nodeType && a !== _a;
}, C9 = function(a, l, u) {
  return u === void 0 && (u = []), a.forEach(function(c) {
    var f;
    return Mt(c) && !l || Dh(c, 1) ? (f = u).push.apply(f, Jn(c)) : u.push(c);
  }) || u;
}, Jn = function(a, l, u) {
  return at && !l && at.selector ? at.selector(a) : Mt(a) && !u && (cf || !Er()) ? df.call((l || Rf).querySelectorAll(a), 0) : Qt(a) ? C9(a, u) : Dh(a) ? df.call(a, 0) : a ? [a] : [];
}, mf = function(a) {
  return a = Jn(a)[0] || Gu("Invalid scope") || {}, function(l) {
    var u = a.current || a.nativeElement || a;
    return Jn(l, u.querySelectorAll ? u : u === a ? Gu("Invalid scope") || Rf.createElement("div") : a);
  };
}, jh = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, Nh = function(a) {
  if (ht(a))
    return a;
  var l = Sa(a) ? a : {
    each: a
  }, u = vl(l.ease), c = l.from || 0, f = parseFloat(l.base) || 0, d = {}, m = c > 0 && c < 1, g = isNaN(c) || m, y = l.axis, h = c, v = c;
  return Mt(c) ? h = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[c] || 0 : !m && g && (h = c[0], v = c[1]), function(b, S, z) {
    var C = (z || l).length, E = d[C], k, U, V, K, L, Z, F, D, G;
    if (!E) {
      if (G = l.grid === "auto" ? 0 : (l.grid || [1, Kn])[1], !G) {
        for (F = -Kn; F < (F = z[G++].getBoundingClientRect().left) && G < C; )
          ;
        G < C && G--;
      }
      for (E = d[C] = [], k = g ? Math.min(G, C) * h - 0.5 : c % G, U = G === Kn ? 0 : g ? C * v / G - 0.5 : c / G | 0, F = 0, D = Kn, Z = 0; Z < C; Z++)
        V = Z % G - k, K = U - (Z / G | 0), E[Z] = L = y ? Math.abs(y === "y" ? K : V) : vh(V * V + K * K), L > F && (F = L), L < D && (D = L);
      c === "random" && jh(E), E.max = F - D, E.min = D, E.v = C = (parseFloat(l.amount) || parseFloat(l.each) * (G > C ? C - 1 : y ? y === "y" ? C / G : G : Math.max(G, C / G)) || 0) * (c === "edges" ? -1 : 1), E.b = C < 0 ? f - C : f, E.u = Zt(l.amount || l.each) || 0, u = u && C < 0 ? j9(u) : u;
    }
    return C = (E[b] - E.min) / E.max || 0, rt(E.b + (u ? u(C) : C) * E.v) + E.u;
  };
}, hf = function(a) {
  var l = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(u) {
    var c = rt(Math.round(parseFloat(u) / a) * a * l);
    return (c - c % 1) / l + (Ja(u) ? 0 : Zt(u));
  };
}, kh = function(a, l) {
  var u = Qt(a), c, f;
  return !u && Sa(a) && (c = u = a.radius || Kn, a.values ? (a = Jn(a.values), (f = !Ja(a[0])) && (c *= c)) : a = hf(a.increment)), ji(l, u ? ht(a) ? function(d) {
    return f = a(d), Math.abs(f - d) <= c ? f : d;
  } : function(d) {
    for (var m = parseFloat(f ? d.x : d), g = parseFloat(f ? d.y : 0), y = Kn, h = 0, v = a.length, b, S; v--; )
      f ? (b = a[v].x - m, S = a[v].y - g, b = b * b + S * S) : b = Math.abs(a[v] - m), b < y && (y = b, h = v);
    return h = !c || y <= c ? a[h] : d, f || h === d || Ja(d) ? h : h + Zt(d);
  } : hf(a));
}, Fh = function(a, l, u, c) {
  return ji(Qt(a) ? !l : u === !0 ? !!(u = 0) : !c, function() {
    return Qt(a) ? a[~~(Math.random() * a.length)] : (u = u || 1e-5) && (c = u < 1 ? Math.pow(10, (u + "").length - 2) : 1) && Math.floor(Math.round((a - u / 2 + Math.random() * (l - a + u * 0.99)) / u) * u * c) / c;
  });
}, S9 = function() {
  for (var a = arguments.length, l = new Array(a), u = 0; u < a; u++)
    l[u] = arguments[u];
  return function(c) {
    return l.reduce(function(f, d) {
      return d(f);
    }, c);
  };
}, w9 = function(a, l) {
  return function(u) {
    return a(parseFloat(u)) + (l || Zt(u));
  };
}, T9 = function(a, l, u) {
  return Uh(a, l, 0, 1, u);
}, Hh = function(a, l, u) {
  return ji(u, function(c) {
    return a[~~l(c)];
  });
}, z9 = function r(a, l, u) {
  var c = l - a;
  return Qt(a) ? Hh(a, r(0, a.length), l) : ji(u, function(f) {
    return (c + (f - a) % c) % c + a;
  });
}, A9 = function r(a, l, u) {
  var c = l - a, f = c * 2;
  return Qt(a) ? Hh(a, r(0, a.length - 1), l) : ji(u, function(d) {
    return d = (f + (d - a) % f) % f || 0, a + (d > c ? f - d : d);
  });
}, Zu = function(a) {
  return a.replace(r9, function(l) {
    var u = l.indexOf("[") + 1, c = l.substring(u || 7, u ? l.indexOf("]") : l.length - 1).split(u9);
    return Fh(u ? c : +c[0], u ? 0 : +c[1], +c[2] || 1e-5);
  });
}, Uh = function(a, l, u, c, f) {
  var d = l - a, m = c - u;
  return ji(f, function(g) {
    return u + ((g - a) / d * m || 0);
  });
}, E9 = function r(a, l, u, c) {
  var f = isNaN(a + l) ? 0 : function(S) {
    return (1 - S) * a + S * l;
  };
  if (!f) {
    var d = Mt(a), m = {}, g, y, h, v, b;
    if (u === !0 && (c = 1) && (u = null), d)
      a = {
        p: a
      }, l = {
        p: l
      };
    else if (Qt(a) && !Qt(l)) {
      for (h = [], v = a.length, b = v - 2, y = 1; y < v; y++)
        h.push(r(a[y - 1], a[y]));
      v--, f = function(z) {
        z *= v;
        var C = Math.min(b, ~~z);
        return h[C](z - C);
      }, u = l;
    } else c || (a = Tr(Qt(a) ? [] : {}, a));
    if (!h) {
      for (g in l)
        jf.call(m, a, g, "get", l[g]);
      f = function(z) {
        return Hf(z, m) || (d ? a.p : a);
      };
    }
  }
  return ji(u, f);
}, Cm = function(a, l, u) {
  var c = a.labels, f = Kn, d, m, g;
  for (d in c)
    m = c[d] - l, m < 0 == !!u && m && f > (m = Math.abs(m)) && (g = d, f = m);
  return g;
}, Rn = function(a, l, u) {
  var c = a.vars, f = c[l], d = at, m = a._ctx, g, y, h;
  if (f)
    return g = c[l + "Params"], y = c.callbackScope || a, u && Bi.length && Qc(), m && (at = m), h = g ? f.apply(y, g) : f.call(y), at = d, h;
}, Bu = function(a) {
  return Oi(a), a.scrollTrigger && a.scrollTrigger.kill(!!Yt), a.progress() < 1 && Rn(a, "onInterrupt"), a;
}, xr, Vh = [], Yh = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Ef() || a.headless) {
      var l = a.name, u = ht(a), c = l && !u && a.init ? function() {
        this._props = [];
      } : a, f = {
        init: Xu,
        render: Hf,
        add: jf,
        kill: Z9,
        modifier: X9,
        rawVars: 0
      }, d = {
        targetTest: 0,
        get: 0,
        getSetter: Ff,
        aliases: {},
        register: 0
      };
      if (Er(), a !== c) {
        if (An[l])
          return;
        Ln(c, Ln(qc(a, f), d)), Tr(c.prototype, Tr(f, qc(a, d))), An[c.prop = l] = c, a.targetTest && (Vc.push(c), Mf[l] = 1), l = (l === "css" ? "CSS" : l.charAt(0).toUpperCase() + l.substr(1)) + "Plugin";
      }
      wh(l, c), a.register && a.register(pn, c, mn);
    } else
      Vh.push(a);
}, We = 255, Mu = {
  aqua: [0, We, We],
  lime: [0, We, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, We],
  navy: [0, 0, 128],
  white: [We, We, We],
  olive: [128, 128, 0],
  yellow: [We, We, 0],
  orange: [We, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [We, 0, 0],
  pink: [We, 192, 203],
  cyan: [0, We, We],
  transparent: [We, We, We, 0]
}, Q1 = function(a, l, u) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? l + (u - l) * a * 6 : a < 0.5 ? u : a * 3 < 2 ? l + (u - l) * (2 / 3 - a) * 6 : l) * We + 0.5 | 0;
}, Gh = function(a, l, u) {
  var c = a ? Ja(a) ? [a >> 16, a >> 8 & We, a & We] : 0 : Mu.black, f, d, m, g, y, h, v, b, S, z;
  if (!c) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Mu[a])
      c = Mu[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (f = a.charAt(1), d = a.charAt(2), m = a.charAt(3), a = "#" + f + f + d + d + m + m + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return c = parseInt(a.substr(1, 6), 16), [c >> 16, c >> 8 & We, c & We, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), c = [a >> 16, a >> 8 & We, a & We];
    } else if (a.substr(0, 3) === "hsl") {
      if (c = z = a.match(ym), !l)
        g = +c[0] % 360 / 360, y = +c[1] / 100, h = +c[2] / 100, d = h <= 0.5 ? h * (y + 1) : h + y - h * y, f = h * 2 - d, c.length > 3 && (c[3] *= 1), c[0] = Q1(g + 1 / 3, f, d), c[1] = Q1(g, f, d), c[2] = Q1(g - 1 / 3, f, d);
      else if (~a.indexOf("="))
        return c = a.match(bh), u && c.length < 4 && (c[3] = 1), c;
    } else
      c = a.match(ym) || Mu.transparent;
    c = c.map(Number);
  }
  return l && !z && (f = c[0] / We, d = c[1] / We, m = c[2] / We, v = Math.max(f, d, m), b = Math.min(f, d, m), h = (v + b) / 2, v === b ? g = y = 0 : (S = v - b, y = h > 0.5 ? S / (2 - v - b) : S / (v + b), g = v === f ? (d - m) / S + (d < m ? 6 : 0) : v === d ? (m - f) / S + 2 : (f - d) / S + 4, g *= 60), c[0] = ~~(g + 0.5), c[1] = ~~(y * 100 + 0.5), c[2] = ~~(h * 100 + 0.5)), u && c.length < 4 && (c[3] = 1), c;
}, Xh = function(a) {
  var l = [], u = [], c = -1;
  return a.split(Mi).forEach(function(f) {
    var d = f.match(br) || [];
    l.push.apply(l, d), u.push(c += d.length + 1);
  }), l.c = u, l;
}, Sm = function(a, l, u) {
  var c = "", f = (a + c).match(Mi), d = l ? "hsla(" : "rgba(", m = 0, g, y, h, v;
  if (!f)
    return a;
  if (f = f.map(function(b) {
    return (b = Gh(b, l, 1)) && d + (l ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), u && (h = Xh(a), g = u.c, g.join(c) !== h.c.join(c)))
    for (y = a.replace(Mi, "1").split(br), v = y.length - 1; m < v; m++)
      c += y[m] + (~g.indexOf(m) ? f.shift() || d + "0,0,0,0)" : (h.length ? h : f.length ? f : u).shift());
  if (!y)
    for (y = a.split(Mi), v = y.length - 1; m < v; m++)
      c += y[m] + f[m];
  return c + y[v];
}, Mi = (function() {
  var r = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Mu)
    r += "|" + a + "\\b";
  return new RegExp(r + ")", "gi");
})(), R9 = /hsl[a]?\(/, Zh = function(a) {
  var l = a.join(" "), u;
  if (Mi.lastIndex = 0, Mi.test(l))
    return u = R9.test(l), a[1] = Sm(a[1], u), a[0] = Sm(a[0], u, Xh(a[1])), !0;
}, Qu, En = (function() {
  var r = Date.now, a = 500, l = 33, u = r(), c = u, f = 1e3 / 240, d = f, m = [], g, y, h, v, b, S, z = function C(E) {
    var k = r() - c, U = E === !0, V, K, L, Z;
    if ((k > a || k < 0) && (u += k - l), c += k, L = c - u, V = L - d, (V > 0 || U) && (Z = ++v.frame, b = L - v.time * 1e3, v.time = L = L / 1e3, d += V + (V >= f ? 0 : f - V), K = 1), U || (g = y(C)), K)
      for (S = 0; S < m.length; S++)
        m[S](L, b, Z, E);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      z(!0);
    },
    deltaRatio: function(E) {
      return b / (1e3 / (E || 60));
    },
    wake: function() {
      Ch && (!cf && Ef() && (_a = cf = window, Rf = _a.document || {}, On.gsap = pn, (_a.gsapVersions || (_a.gsapVersions = [])).push(pn.version), Sh(Zc || _a.GreenSockGlobals || !_a.gsap && _a || {}), Vh.forEach(Yh)), h = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && v.sleep(), y = h || function(E) {
        return setTimeout(E, d - v.time * 1e3 + 1 | 0);
      }, Qu = 1, z(2));
    },
    sleep: function() {
      (h ? cancelAnimationFrame : clearTimeout)(g), Qu = 0, y = Xu;
    },
    lagSmoothing: function(E, k) {
      a = E || 1 / 0, l = Math.min(k || 33, a);
    },
    fps: function(E) {
      f = 1e3 / (E || 240), d = v.time * 1e3 + f;
    },
    add: function(E, k, U) {
      var V = k ? function(K, L, Z, F) {
        E(K, L, Z, F), v.remove(V);
      } : E;
      return v.remove(E), m[U ? "unshift" : "push"](V), Er(), V;
    },
    remove: function(E, k) {
      ~(k = m.indexOf(E)) && m.splice(k, 1) && S >= k && S--;
    },
    _listeners: m
  }, v;
})(), Er = function() {
  return !Qu && En.wake();
}, Le = {}, B9 = /^[\d.\-M][\d.\-,\s]/, M9 = /["']/g, O9 = function(a) {
  for (var l = {}, u = a.substr(1, a.length - 3).split(":"), c = u[0], f = 1, d = u.length, m, g, y; f < d; f++)
    g = u[f], m = f !== d - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, m), l[c] = isNaN(y) ? y.replace(M9, "").trim() : +y, c = g.substr(m + 1).trim();
  return l;
}, L9 = function(a) {
  var l = a.indexOf("(") + 1, u = a.indexOf(")"), c = a.indexOf("(", l);
  return a.substring(l, ~c && c < u ? a.indexOf(")", u + 1) : u);
}, D9 = function(a) {
  var l = (a + "").split("("), u = Le[l[0]];
  return u && l.length > 1 && u.config ? u.config.apply(null, ~a.indexOf("{") ? [O9(l[1])] : L9(a).split(",").map(Eh)) : Le._CE && B9.test(a) ? Le._CE("", a) : u;
}, j9 = function(a) {
  return function(l) {
    return 1 - a(1 - l);
  };
}, vl = function(a, l) {
  return a && (ht(a) ? a : Le[a] || D9(a)) || l;
}, bl = function(a, l, u, c) {
  u === void 0 && (u = function(g) {
    return 1 - l(1 - g);
  }), c === void 0 && (c = function(g) {
    return g < 0.5 ? l(g * 2) / 2 : 1 - l((1 - g) * 2) / 2;
  });
  var f = {
    easeIn: l,
    easeOut: u,
    easeInOut: c
  }, d;
  return dn(a, function(m) {
    Le[m] = On[m] = f, Le[d = m.toLowerCase()] = u;
    for (var g in f)
      Le[d + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = Le[m + "." + g] = f[g];
  }), f;
}, Qh = function(a) {
  return function(l) {
    return l < 0.5 ? (1 - a(1 - l * 2)) / 2 : 0.5 + a((l - 0.5) * 2) / 2;
  };
}, q1 = function r(a, l, u) {
  var c = l >= 1 ? l : 1, f = (u || (a ? 0.3 : 0.45)) / (l < 1 ? l : 1), d = f / of * (Math.asin(1 / c) || 0), m = function(h) {
    return h === 1 ? 1 : c * Math.pow(2, -10 * h) * l9((h - d) * f) + 1;
  }, g = a === "out" ? m : a === "in" ? function(y) {
    return 1 - m(1 - y);
  } : Qh(m);
  return f = of / f, g.config = function(y, h) {
    return r(a, y, h);
  }, g;
}, K1 = function r(a, l) {
  l === void 0 && (l = 1.70158);
  var u = function(d) {
    return d ? --d * d * ((l + 1) * d + l) + 1 : 0;
  }, c = a === "out" ? u : a === "in" ? function(f) {
    return 1 - u(1 - f);
  } : Qh(u);
  return c.config = function(f) {
    return r(a, f);
  }, c;
};
dn("Linear,Quad,Cubic,Quart,Quint,Strong", function(r, a) {
  var l = a < 5 ? a + 1 : a;
  bl(r + ",Power" + (l - 1), a ? function(u) {
    return Math.pow(u, l);
  } : function(u) {
    return u;
  }, function(u) {
    return 1 - Math.pow(1 - u, l);
  }, function(u) {
    return u < 0.5 ? Math.pow(u * 2, l) / 2 : 1 - Math.pow((1 - u) * 2, l) / 2;
  });
});
Le.Linear.easeNone = Le.none = Le.Linear.easeIn;
bl("Elastic", q1("in"), q1("out"), q1());
(function(r, a) {
  var l = 1 / a, u = 2 * l, c = 2.5 * l, f = function(m) {
    return m < l ? r * m * m : m < u ? r * Math.pow(m - 1.5 / a, 2) + 0.75 : m < c ? r * (m -= 2.25 / a) * m + 0.9375 : r * Math.pow(m - 2.625 / a, 2) + 0.984375;
  };
  bl("Bounce", function(d) {
    return 1 - f(1 - d);
  }, f);
})(7.5625, 2.75);
bl("Expo", function(r) {
  return Math.pow(2, 10 * (r - 1)) * r + r * r * r * r * r * r * (1 - r);
});
bl("Circ", function(r) {
  return -(vh(1 - r * r) - 1);
});
bl("Sine", function(r) {
  return r === 1 ? 1 : -i9(r * n9) + 1;
});
bl("Back", K1("in"), K1("out"), K1());
Le.SteppedEase = Le.steps = On.SteppedEase = {
  config: function(a, l) {
    a === void 0 && (a = 1);
    var u = 1 / a, c = a + (l ? 0 : 1), f = l ? 1 : 0, d = 1 - qe;
    return function(m) {
      return ((c * Pu(0, d, m) | 0) + f) * u;
    };
  }
};
Yu.ease = Le["quad.out"];
dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(r) {
  return Of += r + "," + r + "Params,";
});
var qh = function(a, l) {
  this.id = a9++, a._gsap = this, this.target = a, this.harness = l, this.get = l ? l.get : zh, this.set = l ? l.getSetter : Ff;
}, qu = /* @__PURE__ */ (function() {
  function r(l) {
    this.vars = l, this._delay = +l.delay || 0, (this._repeat = l.repeat === 1 / 0 ? -2 : l.repeat || 0) && (this._rDelay = l.repeatDelay || 0, this._yoyo = !!l.yoyo || !!l.yoyoEase), this._ts = 1, Ar(this, +l.duration, 1, 1), this.data = l.data, at && (this._ctx = at, at.data.push(this)), Qu || En.wake();
  }
  var a = r.prototype;
  return a.delay = function(u) {
    return u || u === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + u - this._delay), this._delay = u, this) : this._delay;
  }, a.duration = function(u) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? u + (u + this._rDelay) * this._repeat : u) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(u) {
    return arguments.length ? (this._dirty = 0, Ar(this, this._repeat < 0 ? u : (u - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(u, c) {
    if (Er(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for (ls(this, u), !f._dp || f.parent || Mh(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && u < this._tDur || this._ts < 0 && u > 0 || !this._tDur && !u) && ba(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== u || !this._dur && !c || this._initted && Math.abs(this._zTime) === qe || !this._initted && this._dur && u || !u && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = u), Ah(this, u, c)), this;
  }, a.time = function(u, c) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), u + bm(this)) % (this._dur + this._rDelay) || (u ? this._dur : 0), c) : this._time;
  }, a.totalProgress = function(u, c) {
    return arguments.length ? this.totalTime(this.totalDuration() * u, c) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(u, c) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - u : u) + bm(this), c) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(u, c) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (u - 1) * f, c) : this._repeat ? zr(this._tTime, f) + 1 : 1;
  }, a.timeScale = function(u, c) {
    if (!arguments.length)
      return this._rts === -qe ? 0 : this._rts;
    if (this._rts === u)
      return this;
    var f = this.parent && this._ts ? Kc(this.parent._time, this) : this._tTime, d = this._rts < 0;
    this._rts = +u || 0, this._ts = this._ps || u === -qe ? 0 : this._rts;
    var m = this.totalDuration();
    return (d !== this._rts < 0 || f > 0 && f < m) && this.totalTime(Pu(-Math.abs(this._delay), m, f), c !== !1), is(this), p9(this);
  }, a.paused = function(u) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== u)
      if (this._ps = u, u)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Er(), this._ts = this._rts;
        var c = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== qe, d;
        if (f)
          for (this._tTime -= qe, d = this._first; d; ) {
            if (!d._dur && d._zTime < 0 && d._ts && d._start <= c + qe) {
              f = !1;
              break;
            }
            d = d._next;
          }
        this.totalTime(c, f);
      }
    return this;
  }, a.startTime = function(u) {
    if (arguments.length) {
      this._start = rt(u);
      var c = this.parent || this._dp;
      return c && (c._sort || !this.parent) && ba(c, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(u) {
    return this._start + (fn(u) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(u) {
    var c = this.parent || this._dp;
    return c ? u && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Kc(c.rawTime(u), this) : this._tTime : this._tTime;
  }, a.revert = function(u) {
    u === void 0 && (u = f9);
    var c = Yt;
    return Yt = u, Df(this) && (this.timeline && this.timeline.revert(u), this.totalTime(-0.01, u.suppressEvents)), this.data !== "nested" && u.kill !== !1 && this.kill(), Yt = c, this;
  }, a.globalTime = function(u) {
    for (var c = this, f = arguments.length ? u : c.rawTime(); c; )
      f = c._start + f / (Math.abs(c._ts) || 1), c = c._dp;
    return !this.parent && this._sat ? this._sat.globalTime(u) : f;
  }, a.repeat = function(u) {
    return arguments.length ? (this._repeat = u === 1 / 0 ? -2 : u, xm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(u) {
    if (arguments.length) {
      var c = this._time;
      return this._rDelay = u, xm(this), c ? this.time(c) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(u) {
    return arguments.length ? (this._yoyo = u, this) : this._yoyo;
  }, a.seek = function(u, c) {
    return this.totalTime(Qn(this, u), fn(c));
  }, a.restart = function(u, c) {
    return this.play().totalTime(u ? -this._delay : 0, fn(c)), this._dur || (this._zTime = -qe), this;
  }, a.play = function(u, c) {
    return u != null && this.seek(u, c), this.reversed(!1).paused(!1);
  }, a.reverse = function(u, c) {
    return u != null && this.seek(u || this.totalDuration(), c), this.reversed(!0).paused(!1);
  }, a.pause = function(u, c) {
    return u != null && this.seek(u, c), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(u) {
    return arguments.length ? (!!u !== this.reversed() && this.timeScale(-this._rts || (u ? -qe : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -qe, this;
  }, a.isActive = function() {
    var u = this.parent || this._dp, c = this._start, f;
    return !!(!u || this._ts && this._initted && u.isActive() && (f = u.rawTime(!0)) >= c && f < this.endTime(!0) - qe);
  }, a.eventCallback = function(u, c, f) {
    var d = this.vars;
    return arguments.length > 1 ? (c ? (d[u] = c, f && (d[u + "Params"] = f), u === "onUpdate" && (this._onUpdate = c)) : delete d[u], this) : d[u];
  }, a.then = function(u) {
    var c = this, f = c._prom;
    return new Promise(function(d) {
      var m = ht(u) ? u : Rh, g = function() {
        var h = c.then;
        c.then = null, f && f(), ht(m) && (m = m(c)) && (m.then || m === c) && (c.then = h), d(m), c.then = h;
      };
      c._initted && c.totalProgress() === 1 && c._ts >= 0 || !c._tTime && c._ts < 0 ? g() : c._prom = g;
    });
  }, a.kill = function() {
    Bu(this);
  }, r;
})();
Ln(qu.prototype, {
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
  _zTime: -qe,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var sn = /* @__PURE__ */ (function(r) {
  yh(a, r);
  function a(u, c) {
    var f;
    return u === void 0 && (u = {}), f = r.call(this, u) || this, f.labels = {}, f.smoothChildTiming = !!u.smoothChildTiming, f.autoRemoveChildren = !!u.autoRemoveChildren, f._sort = fn(u.sortChildren), ut && ba(u.parent || ut, Qa(f), c), u.reversed && f.reverse(), u.paused && f.paused(!0), u.scrollTrigger && Oh(Qa(f), u.scrollTrigger), f;
  }
  var l = a.prototype;
  return l.to = function(c, f, d) {
    return Nu(0, arguments, this), this;
  }, l.from = function(c, f, d) {
    return Nu(1, arguments, this), this;
  }, l.fromTo = function(c, f, d, m) {
    return Nu(2, arguments, this), this;
  }, l.set = function(c, f, d) {
    return f.duration = 0, f.parent = this, ju(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new wt(c, f, Qn(this, d), 1), this;
  }, l.call = function(c, f, d) {
    return ba(this, wt.delayedCall(0, c, f), d);
  }, l.staggerTo = function(c, f, d, m, g, y, h) {
    return d.duration = f, d.stagger = d.stagger || m, d.onComplete = y, d.onCompleteParams = h, d.parent = this, new wt(c, d, Qn(this, g)), this;
  }, l.staggerFrom = function(c, f, d, m, g, y, h) {
    return d.runBackwards = 1, ju(d).immediateRender = fn(d.immediateRender), this.staggerTo(c, f, d, m, g, y, h);
  }, l.staggerFromTo = function(c, f, d, m, g, y, h, v) {
    return m.startAt = d, ju(m).immediateRender = fn(m.immediateRender), this.staggerTo(c, f, m, g, y, h, v);
  }, l.render = function(c, f, d) {
    var m = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, h = c <= 0 ? 0 : rt(c), v = this._zTime < 0 != c < 0 && (this._initted || !y), b, S, z, C, E, k, U, V, K, L, Z, F;
    if (this !== ut && h > g && c >= 0 && (h = g), h !== this._tTime || d || v) {
      if (m !== this._time && y && (h += this._time - m, c += this._time - m), b = h, K = this._start, V = this._ts, k = !V, v && (y || (m = this._zTime), (c || !f) && (this._zTime = c)), this._repeat) {
        if (Z = this._yoyo, E = y + this._rDelay, this._repeat < -1 && c < 0)
          return this.totalTime(E * 100 + c, f, d);
        if (b = rt(h % E), h === g ? (C = this._repeat, b = y) : (L = rt(h / E), C = ~~L, C && C === L && (b = y, C--), b > y && (b = y)), L = zr(this._tTime, E), !m && this._tTime && L !== C && this._tTime - L * E - this._dur <= 0 && (L = C), Z && C & 1 && (b = y - b, F = 1), C !== L && !this._lock) {
          var D = Z && L & 1, G = D === (Z && C & 1);
          if (C < L && (D = !D), m = D ? 0 : h % y ? y : h, this._lock = 1, this.render(m || (F ? 0 : rt(C * E)), f, !y)._lock = 0, this._tTime = h, !f && this.parent && Rn(this, "onRepeat"), this.vars.repeatRefresh && !F && (this.invalidate()._lock = 1, L = C), m && m !== this._time || k !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, G && (this._lock = 2, m = D ? y : -1e-4, this.render(m, !0), this.vars.repeatRefresh && !F && this.invalidate()), this._lock = 0, !this._ts && !k)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (U = _9(this, rt(m), rt(b)), U && (h -= b - (b = U._start))), this._tTime = h, this._time = b, this._act = !!V, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = c, m = 0), !m && h && y && !f && !L && (Rn(this, "onStart"), this._tTime !== h))
        return this;
      if (b >= m && c >= 0)
        for (S = this._first; S; ) {
          if (z = S._next, (S._act || b >= S._start) && S._ts && U !== S) {
            if (S.parent !== this)
              return this.render(c, f, d);
            if (S.render(S._ts > 0 ? (b - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + (b - S._start) * S._ts, f, d), b !== this._time || !this._ts && !k) {
              U = 0, z && (h += this._zTime = -qe);
              break;
            }
          }
          S = z;
        }
      else {
        S = this._last;
        for (var $ = c < 0 ? c : b; S; ) {
          if (z = S._prev, (S._act || $ <= S._end) && S._ts && U !== S) {
            if (S.parent !== this)
              return this.render(c, f, d);
            if (S.render(S._ts > 0 ? ($ - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + ($ - S._start) * S._ts, f, d || Yt && Df(S)), b !== this._time || !this._ts && !k) {
              U = 0, z && (h += this._zTime = $ ? -qe : qe);
              break;
            }
          }
          S = z;
        }
      }
      if (U && !f && (this.pause(), U.render(b >= m ? 0 : -qe)._zTime = b >= m ? 1 : -1, this._ts))
        return this._start = K, is(this), this.render(c, f, d);
      this._onUpdate && !f && Rn(this, "onUpdate", !0), (h === g && this._tTime >= this.totalDuration() || !h && m) && (K === this._start || Math.abs(V) !== Math.abs(this._ts)) && (this._lock || ((c || !y) && (h === g && this._ts > 0 || !h && this._ts < 0) && Oi(this, 1), !f && !(c < 0 && !m) && (h || m || !g) && (Rn(this, h === g && c >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(h < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, l.add = function(c, f) {
    var d = this;
    if (Ja(f) || (f = Qn(this, f, c)), !(c instanceof qu)) {
      if (Qt(c))
        return c.forEach(function(m) {
          return d.add(m, f);
        }), this;
      if (Mt(c))
        return this.addLabel(c, f);
      if (ht(c))
        c = wt.delayedCall(0, c);
      else
        return this;
    }
    return this !== c ? ba(this, c, f) : this;
  }, l.getChildren = function(c, f, d, m) {
    c === void 0 && (c = !0), f === void 0 && (f = !0), d === void 0 && (d = !0), m === void 0 && (m = -Kn);
    for (var g = [], y = this._first; y; )
      y._start >= m && (y instanceof wt ? f && g.push(y) : (d && g.push(y), c && g.push.apply(g, y.getChildren(!0, f, d)))), y = y._next;
    return g;
  }, l.getById = function(c) {
    for (var f = this.getChildren(1, 1, 1), d = f.length; d--; )
      if (f[d].vars.id === c)
        return f[d];
  }, l.remove = function(c) {
    return Mt(c) ? this.removeLabel(c) : ht(c) ? this.killTweensOf(c) : (c.parent === this && as(this, c), c === this._recent && (this._recent = this._last), yl(this));
  }, l.totalTime = function(c, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = rt(En.time - (this._ts > 0 ? c / this._ts : (this.totalDuration() - c) / -this._ts))), r.prototype.totalTime.call(this, c, f), this._forcing = 0, this) : this._tTime;
  }, l.addLabel = function(c, f) {
    return this.labels[c] = Qn(this, f), this;
  }, l.removeLabel = function(c) {
    return delete this.labels[c], this;
  }, l.addPause = function(c, f, d) {
    var m = wt.delayedCall(0, f || Xu, d);
    return m.data = "isPause", this._hasPause = 1, ba(this, m, Qn(this, c));
  }, l.removePause = function(c) {
    var f = this._first;
    for (c = Qn(this, c); f; )
      f._start === c && f.data === "isPause" && Oi(f), f = f._next;
  }, l.killTweensOf = function(c, f, d) {
    for (var m = this.getTweensOf(c, d), g = m.length; g--; )
      Ai !== m[g] && m[g].kill(c, f);
    return this;
  }, l.getTweensOf = function(c, f) {
    for (var d = [], m = Jn(c), g = this._first, y = Ja(f), h; g; )
      g instanceof wt ? d9(g._targets, m) && (y ? (!Ai || g._initted && g._ts) && g.globalTime(0) <= f && g.globalTime(g.totalDuration()) > f : !f || g.isActive()) && d.push(g) : (h = g.getTweensOf(m, f)).length && d.push.apply(d, h), g = g._next;
    return d;
  }, l.tweenTo = function(c, f) {
    f = f || {};
    var d = this, m = Qn(d, c), g = f, y = g.startAt, h = g.onStart, v = g.onStartParams, b = g.immediateRender, S, z = wt.to(d, Ln({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: m,
      overwrite: "auto",
      duration: f.duration || Math.abs((m - (y && "time" in y ? y.time : d._time)) / d.timeScale()) || qe,
      onStart: function() {
        if (d.pause(), !S) {
          var E = f.duration || Math.abs((m - (y && "time" in y ? y.time : d._time)) / d.timeScale());
          z._dur !== E && Ar(z, E, 0, 1).render(z._time, !0, !0), S = 1;
        }
        h && h.apply(z, v || []);
      }
    }, f));
    return b ? z.render(0) : z;
  }, l.tweenFromTo = function(c, f, d) {
    return this.tweenTo(f, Ln({
      startAt: {
        time: Qn(this, c)
      }
    }, d));
  }, l.recent = function() {
    return this._recent;
  }, l.nextLabel = function(c) {
    return c === void 0 && (c = this._time), Cm(this, Qn(this, c));
  }, l.previousLabel = function(c) {
    return c === void 0 && (c = this._time), Cm(this, Qn(this, c), 1);
  }, l.currentLabel = function(c) {
    return arguments.length ? this.seek(c, !0) : this.previousLabel(this._time + qe);
  }, l.shiftChildren = function(c, f, d) {
    d === void 0 && (d = 0);
    var m = this._first, g = this.labels, y;
    for (c = rt(c); m; )
      m._start >= d && (m._start += c, m._end += c), m = m._next;
    if (f)
      for (y in g)
        g[y] >= d && (g[y] += c);
    return yl(this);
  }, l.invalidate = function(c) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(c), f = f._next;
    return r.prototype.invalidate.call(this, c);
  }, l.clear = function(c) {
    c === void 0 && (c = !0);
    for (var f = this._first, d; f; )
      d = f._next, this.remove(f), f = d;
    return this._dp && (this._time = this._tTime = this._pTime = 0), c && (this.labels = {}), yl(this);
  }, l.totalDuration = function(c) {
    var f = 0, d = this, m = d._last, g = Kn, y, h, v;
    if (arguments.length)
      return d.timeScale((d._repeat < 0 ? d.duration() : d.totalDuration()) / (d.reversed() ? -c : c));
    if (d._dirty) {
      for (v = d.parent; m; )
        y = m._prev, m._dirty && m.totalDuration(), h = m._start, h > g && d._sort && m._ts && !d._lock ? (d._lock = 1, ba(d, m, h - m._delay, 1)._lock = 0) : g = h, h < 0 && m._ts && (f -= h, (!v && !d._dp || v && v.smoothChildTiming) && (d._start += rt(h / d._ts), d._time -= h, d._tTime -= h), d.shiftChildren(-h, !1, -1 / 0), g = 0), m._end > f && m._ts && (f = m._end), m = y;
      Ar(d, d === ut && d._time > f ? d._time : f, 1, 1), d._dirty = 0;
    }
    return d._tDur;
  }, a.updateRoot = function(c) {
    if (ut._ts && (Ah(ut, Kc(c, ut)), Th = En.frame), En.frame >= vm) {
      vm += Mn.autoSleep || 120;
      var f = ut._first;
      if ((!f || !f._ts) && Mn.autoSleep && En._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || En.sleep();
      }
    }
  }, a;
})(qu);
Ln(sn.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var N9 = function(a, l, u, c, f, d, m) {
  var g = new mn(this._pt, a, l, 0, 1, Ph, null, f), y = 0, h = 0, v, b, S, z, C, E, k, U;
  for (g.b = u, g.e = c, u += "", c += "", (k = ~c.indexOf("random(")) && (c = Zu(c)), d && (U = [u, c], d(U, a, l), u = U[0], c = U[1]), b = u.match(X1) || []; v = X1.exec(c); )
    z = v[0], C = c.substring(y, v.index), S ? S = (S + 1) % 5 : C.substr(-5) === "rgba(" && (S = 1), z !== b[h++] && (E = parseFloat(b[h - 1]) || 0, g._pt = {
      _next: g._pt,
      p: C || h === 1 ? C : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: E,
      c: z.charAt(1) === "=" ? Cr(E, z) - E : parseFloat(z) - E,
      m: S && S < 4 ? Math.round : 0
    }, y = X1.lastIndex);
  return g.c = y < c.length ? c.substring(y, c.length) : "", g.fp = m, (xh.test(c) || k) && (g.e = 0), this._pt = g, g;
}, jf = function(a, l, u, c, f, d, m, g, y, h) {
  ht(c) && (c = c(f || 0, a, d));
  var v = a[l], b = u !== "get" ? u : ht(v) ? y ? a[l.indexOf("set") || !ht(a["get" + l.substr(3)]) ? l : "get" + l.substr(3)](y) : a[l]() : v, S = ht(v) ? y ? V9 : Ih : kf, z;
  if (Mt(c) && (~c.indexOf("random(") && (c = Zu(c)), c.charAt(1) === "=" && (z = Cr(b, c) + (Zt(b) || 0), (z || z === 0) && (c = z))), !h || b !== c || pf)
    return !isNaN(b * c) && c !== "" ? (z = new mn(this._pt, a, l, +b || 0, c - (b || 0), typeof v == "boolean" ? G9 : Wh, 0, S), y && (z.fp = y), m && z.modifier(m, this, a), this._pt = z) : (!v && !(l in a) && Bf(l, c), N9.call(this, a, l, b, c, S, g || Mn.stringFilter, y));
}, k9 = function(a, l, u, c, f) {
  if (ht(a) && (a = ku(a, f, l, u, c)), !Sa(a) || a.style && a.nodeType || Qt(a) || _h(a))
    return Mt(a) ? ku(a, f, l, u, c) : a;
  var d = {}, m;
  for (m in a)
    d[m] = ku(a[m], f, l, u, c);
  return d;
}, Kh = function(a, l, u, c, f, d) {
  var m, g, y, h;
  if (An[a] && (m = new An[a]()).init(f, m.rawVars ? l[a] : k9(l[a], c, f, d, u), u, c, d) !== !1 && (u._pt = g = new mn(u._pt, f, a, 0, 1, m.render, m, 0, m.priority), u !== xr))
    for (y = u._ptLookup[u._targets.indexOf(f)], h = m._props.length; h--; )
      y[m._props[h]] = g;
  return m;
}, Ai, pf, Nf = function r(a, l, u) {
  var c = a.vars, f = c.ease, d = c.startAt, m = c.immediateRender, g = c.lazy, y = c.onUpdate, h = c.runBackwards, v = c.yoyoEase, b = c.keyframes, S = c.autoRevert, z = a._dur, C = a._startAt, E = a._targets, k = a.parent, U = k && k.data === "nested" ? k.vars.targets : E, V = a._overwrite === "auto" && !zf, K = a.timeline, L = c.easeReverse || v, Z, F, D, G, $, te, le, re, pe, he, j, X, ee;
  if (K && (!b || !f) && (f = "none"), a._ease = vl(f, Yu.ease), a._rEase = L && (vl(L) || a._ease), a._from = !K && !!c.runBackwards, a._from && (a.ratio = 1), !K || b && !c.stagger) {
    if (re = E[0] ? gl(E[0]).harness : 0, X = re && c[re.prop], Z = qc(c, Mf), C && (C._zTime < 0 && C.progress(1), l < 0 && h && m && !S ? C.render(-1, !0) : C.revert(h && z ? Uc : s9), C._lazy = 0), d) {
      if (Oi(a._startAt = wt.set(E, Ln({
        data: "isStart",
        overwrite: !1,
        parent: k,
        immediateRender: !0,
        lazy: !C && fn(g),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return Rn(a, "onUpdate");
        },
        stagger: 0
      }, d))), a._startAt._dp = 0, a._startAt._sat = a, l < 0 && (Yt || !m && !S) && a._startAt.revert(Uc), m && z && l <= 0 && u <= 0) {
        l && (a._zTime = l);
        return;
      }
    } else if (h && z && !C) {
      if (l && (m = !1), D = Ln({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: m && !C && fn(g),
        immediateRender: m,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: k
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, Z), X && (D[re.prop] = X), Oi(a._startAt = wt.set(E, D)), a._startAt._dp = 0, a._startAt._sat = a, l < 0 && (Yt ? a._startAt.revert(Uc) : a._startAt.render(-1, !0)), a._zTime = l, !m)
        r(a._startAt, qe, qe);
      else if (!l)
        return;
    }
    for (a._pt = a._ptCache = 0, g = z && fn(g) || g && !z, F = 0; F < E.length; F++) {
      if ($ = E[F], le = $._gsap || Lf(E)[F]._gsap, a._ptLookup[F] = he = {}, sf[le.id] && Bi.length && Qc(), j = U === E ? F : U.indexOf($), re && (pe = new re()).init($, X || Z, a, j, U) !== !1 && (a._pt = G = new mn(a._pt, $, pe.name, 0, 1, pe.render, pe, 0, pe.priority), pe._props.forEach(function(I) {
        he[I] = G;
      }), pe.priority && (te = 1)), !re || X)
        for (D in Z)
          An[D] && (pe = Kh(D, Z, a, j, $, U)) ? pe.priority && (te = 1) : he[D] = G = jf.call(a, $, D, "get", Z[D], j, U, 0, c.stringFilter);
      a._op && a._op[F] && a.kill($, a._op[F]), V && a._pt && (Ai = a, ut.killTweensOf($, he, a.globalTime(l)), ee = !a.parent, Ai = 0), a._pt && g && (sf[le.id] = 1);
    }
    te && $h(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = y, a._initted = (!a._op || a._pt) && !ee, b && l <= 0 && K.render(Kn, !0, !0);
}, F9 = function(a, l, u, c, f, d, m, g) {
  var y = (a._pt && a._ptCache || (a._ptCache = {}))[l], h, v, b, S;
  if (!y)
    for (y = a._ptCache[l] = [], b = a._ptLookup, S = a._targets.length; S--; ) {
      if (h = b[S][l], h && h.d && h.d._pt)
        for (h = h.d._pt; h && h.p !== l && h.fp !== l; )
          h = h._next;
      if (!h)
        return pf = 1, a.vars[l] = "+=0", Nf(a, m), pf = 0, g ? Gu(l + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(h);
    }
  for (S = y.length; S--; )
    v = y[S], h = v._pt || v, h.s = (c || c === 0) && !f ? c : h.s + (c || 0) + d * h.c, h.c = u - h.s, v.e && (v.e = vt(u) + Zt(v.e)), v.b && (v.b = h.s + Zt(v.b));
}, H9 = function(a, l) {
  var u = a[0] ? gl(a[0]).harness : 0, c = u && u.aliases, f, d, m, g;
  if (!c)
    return l;
  f = Tr({}, l);
  for (d in c)
    if (d in f)
      for (g = c[d].split(","), m = g.length; m--; )
        f[g[m]] = f[d];
  return f;
}, U9 = function(a, l, u, c) {
  var f = l.ease || c || "power1.inOut", d, m;
  if (Qt(l))
    m = u[a] || (u[a] = []), l.forEach(function(g, y) {
      return m.push({
        t: y / (l.length - 1) * 100,
        v: g,
        e: f
      });
    });
  else
    for (d in l)
      m = u[d] || (u[d] = []), d === "ease" || m.push({
        t: parseFloat(a),
        v: l[d],
        e: f
      });
}, ku = function(a, l, u, c, f) {
  return ht(a) ? a.call(l, u, c, f) : Mt(a) && ~a.indexOf("random(") ? Zu(a) : a;
}, Ic = Of + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Jh = {};
dn(Ic + ",id,stagger,delay,duration,paused,scrollTrigger", function(r) {
  return Jh[r] = 1;
});
Ic = Ic.split(",");
var wt = /* @__PURE__ */ (function(r) {
  yh(a, r);
  function a(u, c, f, d) {
    var m;
    typeof c == "number" && (f.duration = c, c = f, f = null), m = r.call(this, d ? c : ju(c)) || this;
    var g = m.vars, y = g.duration, h = g.delay, v = g.immediateRender, b = g.stagger, S = g.overwrite, z = g.keyframes, C = g.defaults, E = g.scrollTrigger, k = c.parent || ut, U = (Qt(u) || _h(u) ? Ja(u[0]) : "length" in c) ? [u] : Jn(u), V, K, L, Z, F, D, G, $;
    if (m._targets = U.length ? Lf(U) : Gu("GSAP target " + u + " not found. https://gsap.com", !Mn.nullTargetWarn) || [], m._ptLookup = [], m._overwrite = S, z || b || Mc(y) || Mc(h)) {
      c = m.vars;
      var te = c.easeReverse || c.yoyoEase;
      if (V = m.timeline = new sn({
        data: "nested",
        defaults: C || {},
        targets: k && k.data === "nested" ? k.vars.targets : U
      }), V.kill(), V.parent = V._dp = Qa(m), V._start = 0, b || Mc(y) || Mc(h)) {
        if (Z = U.length, G = b && Nh(b), Sa(b))
          for (F in b)
            ~Ic.indexOf(F) && ($ || ($ = {}), $[F] = b[F]);
        for (K = 0; K < Z; K++)
          L = qc(c, Jh), L.stagger = 0, te && (L.easeReverse = te), $ && Tr(L, $), D = U[K], L.duration = +ku(y, Qa(m), K, D, U), L.delay = (+ku(h, Qa(m), K, D, U) || 0) - m._delay, !b && Z === 1 && L.delay && (m._delay = h = L.delay, m._start += h, L.delay = 0), V.to(D, L, G ? G(K, D, U) : 0), V._ease = Le.none;
        V.duration() ? y = h = 0 : m.timeline = 0;
      } else if (z) {
        ju(Ln(V.vars.defaults, {
          ease: "none"
        })), V._ease = vl(z.ease || c.ease || "none");
        var le = 0, re, pe, he;
        if (Qt(z))
          z.forEach(function(j) {
            return V.to(U, j, ">");
          }), V.duration();
        else {
          L = {};
          for (F in z)
            F === "ease" || F === "easeEach" || U9(F, z[F], L, z.easeEach);
          for (F in L)
            for (re = L[F].sort(function(j, X) {
              return j.t - X.t;
            }), le = 0, K = 0; K < re.length; K++)
              pe = re[K], he = {
                ease: pe.e,
                duration: (pe.t - (K ? re[K - 1].t : 0)) / 100 * y
              }, he[F] = pe.v, V.to(U, he, le), le += he.duration;
          V.duration() < y && V.to({}, {
            duration: y - V.duration()
          });
        }
      }
      y || m.duration(y = V.duration());
    } else
      m.timeline = 0;
    return S === !0 && !zf && (Ai = Qa(m), ut.killTweensOf(U), Ai = 0), ba(k, Qa(m), f), c.reversed && m.reverse(), c.paused && m.paused(!0), (v || !y && !z && m._start === rt(k._time) && fn(v) && g9(Qa(m)) && k.data !== "nested") && (m._tTime = -qe, m.render(Math.max(0, -h) || 0)), E && Oh(Qa(m), E), m;
  }
  var l = a.prototype;
  return l.render = function(c, f, d) {
    var m = this._time, g = this._tDur, y = this._dur, h = c < 0, v = c > g - qe && !h ? g : c < qe ? 0 : c, b, S, z, C, E, k, U, V;
    if (!y)
      v9(this, c, f, d);
    else if (v !== this._tTime || !c || d || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== h || this._lazy) {
      if (b = v, V = this.timeline, this._repeat) {
        if (C = y + this._rDelay, this._repeat < -1 && h)
          return this.totalTime(C * 100 + c, f, d);
        if (b = rt(v % C), v === g ? (z = this._repeat, b = y) : (E = rt(v / C), z = ~~E, z && z === E ? (b = y, z--) : b > y && (b = y)), k = this._yoyo && z & 1, k && (b = y - b), E = zr(this._tTime, C), b === m && !d && this._initted && z === E)
          return this._tTime = v, this;
        z !== E && this.vars.repeatRefresh && !k && !this._lock && b !== C && this._initted && (this._lock = d = 1, this.render(rt(C * z), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Lh(this, h ? c : b, d, f, v))
          return this._tTime = 0, this;
        if (m !== this._time && !(d && this.vars.repeatRefresh && z !== E))
          return this;
        if (y !== this._dur)
          return this.render(c, f, d);
      }
      if (this._rEase) {
        var K = b < m;
        if (K !== this._inv) {
          var L = K ? m : y - m;
          this._inv = K, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = m, this._invRecip = L ? (K ? -1 : 1) / L : 0, this._invScale = K ? -this.ratio : 1 - this.ratio, this._invEase = K ? this._rEase : this._ease;
        }
        this.ratio = U = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = U = this._ease(b / y);
      if (this._from && (this.ratio = U = 1 - U), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !m && v && !f && !E && (Rn(this, "onStart"), this._tTime !== v))
        return this;
      for (S = this._pt; S; )
        S.r(U, S.d), S = S._next;
      V && V.render(c < 0 ? c : V._dur * V._ease(b / this._dur), f, d) || this._startAt && (this._zTime = c), this._onUpdate && !f && (h && ff(this, c, f, d), Rn(this, "onUpdate")), this._repeat && z !== E && this.vars.onRepeat && !f && this.parent && Rn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (h && !this._onUpdate && ff(this, c, !0, !0), (c || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Oi(this, 1), !f && !(h && !m) && (v || m || k) && (Rn(this, v === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, l.targets = function() {
    return this._targets;
  }, l.invalidate = function(c) {
    return (!c || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(c), r.prototype.invalidate.call(this, c);
  }, l.resetTo = function(c, f, d, m, g) {
    Qu || En.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), h;
    return this._initted || Nf(this, y), h = this._ease(y / this._dur), F9(this, c, f, d, m, h, y, g) ? this.resetTo(c, f, d, m, 1) : (ls(this, 0), this.parent || Bh(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, l.kill = function(c, f) {
    if (f === void 0 && (f = "all"), !c && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? Bu(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Yt), this;
    if (this.timeline) {
      var d = this.timeline.totalDuration();
      return this.timeline.killTweensOf(c, f, Ai && Ai.vars.overwrite !== !0)._first || Bu(this), this.parent && d !== this.timeline.totalDuration() && Ar(this, this._dur * this.timeline._tDur / d, 0, 1), this;
    }
    var m = this._targets, g = c ? Jn(c) : m, y = this._ptLookup, h = this._pt, v, b, S, z, C, E, k;
    if ((!f || f === "all") && h9(m, g))
      return f === "all" && (this._pt = 0), Bu(this);
    for (v = this._op = this._op || [], f !== "all" && (Mt(f) && (C = {}, dn(f, function(U) {
      return C[U] = 1;
    }), f = C), f = H9(m, f)), k = m.length; k--; )
      if (~g.indexOf(m[k])) {
        b = y[k], f === "all" ? (v[k] = f, z = b, S = {}) : (S = v[k] = v[k] || {}, z = f);
        for (C in z)
          E = b && b[C], E && ((!("kill" in E.d) || E.d.kill(C) === !0) && as(this, E, "_pt"), delete b[C]), S !== "all" && (S[C] = 1);
      }
    return this._initted && !this._pt && h && Bu(this), this;
  }, a.to = function(c, f) {
    return new a(c, f, arguments[2]);
  }, a.from = function(c, f) {
    return Nu(1, arguments);
  }, a.delayedCall = function(c, f, d, m) {
    return new a(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: c,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: d,
      onReverseCompleteParams: d,
      callbackScope: m
    });
  }, a.fromTo = function(c, f, d) {
    return Nu(2, arguments);
  }, a.set = function(c, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new a(c, f);
  }, a.killTweensOf = function(c, f, d) {
    return ut.killTweensOf(c, f, d);
  }, a;
})(qu);
Ln(wt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
dn("staggerTo,staggerFrom,staggerFromTo", function(r) {
  wt[r] = function() {
    var a = new sn(), l = df.call(arguments, 0);
    return l.splice(r === "staggerFromTo" ? 5 : 4, 0, 0), a[r].apply(a, l);
  };
});
var kf = function(a, l, u) {
  return a[l] = u;
}, Ih = function(a, l, u) {
  return a[l](u);
}, V9 = function(a, l, u, c) {
  return a[l](c.fp, u);
}, Y9 = function(a, l, u) {
  return a.setAttribute(l, u);
}, Ff = function(a, l) {
  return ht(a[l]) ? Ih : Af(a[l]) && a.setAttribute ? Y9 : kf;
}, Wh = function(a, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * a) * 1e6) / 1e6, l);
}, G9 = function(a, l) {
  return l.set(l.t, l.p, !!(l.s + l.c * a), l);
}, Ph = function(a, l) {
  var u = l._pt, c = "";
  if (!a && l.b)
    c = l.b;
  else if (a === 1 && l.e)
    c = l.e;
  else {
    for (; u; )
      c = u.p + (u.m ? u.m(u.s + u.c * a) : Math.round((u.s + u.c * a) * 1e4) / 1e4) + c, u = u._next;
    c += l.c;
  }
  l.set(l.t, l.p, c, l);
}, Hf = function(a, l) {
  for (var u = l._pt; u; )
    u.r(a, u.d), u = u._next;
}, X9 = function(a, l, u, c) {
  for (var f = this._pt, d; f; )
    d = f._next, f.p === c && f.modifier(a, l, u), f = d;
}, Z9 = function(a) {
  for (var l = this._pt, u, c; l; )
    c = l._next, l.p === a && !l.op || l.op === a ? as(this, l, "_pt") : l.dep || (u = 1), l = c;
  return !u;
}, Q9 = function(a, l, u, c) {
  c.mSet(a, l, c.m.call(c.tween, u, c.mt), c);
}, $h = function(a) {
  for (var l = a._pt, u, c, f, d; l; ) {
    for (u = l._next, c = f; c && c.pr > l.pr; )
      c = c._next;
    (l._prev = c ? c._prev : d) ? l._prev._next = l : f = l, (l._next = c) ? c._prev = l : d = l, l = u;
  }
  a._pt = f;
}, mn = /* @__PURE__ */ (function() {
  function r(l, u, c, f, d, m, g, y, h) {
    this.t = u, this.s = f, this.c = d, this.p = c, this.r = m || Wh, this.d = g || this, this.set = y || kf, this.pr = h || 0, this._next = l, l && (l._prev = this);
  }
  var a = r.prototype;
  return a.modifier = function(u, c, f) {
    this.mSet = this.mSet || this.set, this.set = Q9, this.m = u, this.mt = f, this.tween = c;
  }, r;
})();
dn(Of + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(r) {
  return Mf[r] = 1;
});
On.TweenMax = On.TweenLite = wt;
On.TimelineLite = On.TimelineMax = sn;
ut = new sn({
  sortChildren: !1,
  defaults: Yu,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Mn.stringFilter = Zh;
var _l = [], Yc = {}, q9 = [], wm = 0, K9 = 0, J1 = function(a) {
  return (Yc[a] || q9).map(function(l) {
    return l();
  });
}, Ku = function() {
  var a = Date.now(), l = [];
  a - wm > 2 && (J1("matchMediaInit"), _l.forEach(function(u) {
    var c = u.queries, f = u.conditions, d, m, g, y;
    for (m in c)
      d = _a.matchMedia(c[m]).matches, d && (g = 1), d !== f[m] && (f[m] = d, y = 1);
    y && (u.revert(), g && l.push(u));
  }), J1("matchMediaRevert"), l.forEach(function(u) {
    return u.onMatch(u, function(c) {
      return u.add(null, c);
    });
  }), wm = a, J1("matchMedia"));
}, e5 = /* @__PURE__ */ (function() {
  function r(l, u) {
    this.selector = u && mf(u), this.data = [], this._r = [], this.isReverted = !1, this.id = K9++, l && this.add(l);
  }
  var a = r.prototype;
  return a.add = function(u, c, f) {
    ht(u) && (f = c, c = u, u = ht);
    var d = this, m = function() {
      var y = at, h = d.selector, v;
      return y && y !== d && y.data.push(d), f && (d.selector = mf(f)), at = d, v = c.apply(d, arguments), ht(v) && d._r.push(v), at = y, d.selector = h, d.isReverted = !1, v;
    };
    return d.last = m, u === ht ? m(d, function(g) {
      return d.add(null, g);
    }) : u ? d[u] = m : m;
  }, a.ignore = function(u) {
    var c = at;
    at = null, u(this), at = c;
  }, a.getTweens = function() {
    var u = [];
    return this.data.forEach(function(c) {
      return c instanceof r ? u.push.apply(u, c.getTweens()) : c instanceof wt && !(c.parent && c.parent.data === "nested") && u.push(c);
    }), u;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(u, c) {
    var f = this;
    if (u ? (function() {
      for (var m = f.getTweens(), g = f.data.length, y; g--; )
        y = f.data[g], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(h) {
          return m.splice(m.indexOf(h), 1);
        }));
      for (m.map(function(h) {
        return {
          g: h._dur || h._delay || h._sat && !h._sat.vars.immediateRender ? h.globalTime(0) : -1 / 0,
          t: h
        };
      }).sort(function(h, v) {
        return v.g - h.g || -1 / 0;
      }).forEach(function(h) {
        return h.t.revert(u);
      }), g = f.data.length; g--; )
        y = f.data[g], y instanceof sn ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof wt) && y.revert && y.revert(u);
      f._r.forEach(function(h) {
        return h(u, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(m) {
      return m.kill && m.kill();
    }), this.clear(), c) {
      for (var d = _l.length; d--; )
        _l[d].id === this.id && _l.splice(d, 1);
      this._mqs && this._mqs.forEach(function(m) {
        return m.removeListener ? m.removeListener(Ku) : m.removeEventListener("change", Ku);
      }), this._mqs = null;
    }
  }, a.revert = function(u) {
    this.kill(u || {});
  }, r;
})(), J9 = /* @__PURE__ */ (function() {
  function r(l) {
    this.contexts = [], this.scope = l, at && at.data.push(this);
  }
  var a = r.prototype;
  return a.add = function(u, c, f) {
    Sa(u) || (u = {
      matches: u
    });
    var d = new e5(0, f || this.scope), m = d.conditions = {}, g, y, h;
    at && !d.selector && (d.selector = at.selector), this.contexts.push(d), c = d.add("onMatch", c), d.queries = u;
    for (y in u)
      y === "all" ? h = 1 : (g = _a.matchMedia(u[y]), g && (_l.indexOf(d) < 0 && _l.push(d), (m[y] = g.matches) && (h = 1), g.addListener ? g.addListener(Ku) : g.addEventListener("change", Ku), (d._mqs || (d._mqs = [])).push(g)));
    return h && c(d, function(v) {
      return d.add(null, v);
    }), this;
  }, a.revert = function(u) {
    this.kill(u || {});
  }, a.kill = function(u) {
    this.contexts.forEach(function(c) {
      return c.kill(u, !0);
    });
  }, r;
})(), Wc = {
  registerPlugin: function() {
    for (var a = arguments.length, l = new Array(a), u = 0; u < a; u++)
      l[u] = arguments[u];
    l.forEach(function(c) {
      return Yh(c);
    });
  },
  timeline: function(a) {
    return new sn(a);
  },
  getTweensOf: function(a, l) {
    return ut.getTweensOf(a, l);
  },
  getProperty: function(a, l, u, c) {
    Mt(a) && (a = Jn(a)[0]);
    var f = gl(a || {}).get, d = u ? Rh : Eh;
    return u === "native" && (u = ""), a && (l ? d((An[l] && An[l].get || f)(a, l, u, c)) : function(m, g, y) {
      return d((An[m] && An[m].get || f)(a, m, g, y));
    });
  },
  quickSetter: function(a, l, u) {
    if (a = Jn(a), a.length > 1) {
      var c = a.map(function(h) {
        return pn.quickSetter(h, l, u);
      }), f = c.length;
      return function(h) {
        for (var v = f; v--; )
          c[v](h);
      };
    }
    a = a[0] || {};
    var d = An[l], m = gl(a), g = m.harness && (m.harness.aliases || {})[l] || l, y = d ? function(h) {
      var v = new d();
      xr._pt = 0, v.init(a, u ? h + u : h, xr, 0, [a]), v.render(1, v), xr._pt && Hf(1, xr);
    } : m.set(a, g);
    return d ? y : function(h) {
      return y(a, g, u ? h + u : h, m, 1);
    };
  },
  quickTo: function(a, l, u) {
    var c, f = pn.to(a, Ln((c = {}, c[l] = "+=0.1", c.paused = !0, c.stagger = 0, c), u || {})), d = function(g, y, h) {
      return f.resetTo(l, g, y, h);
    };
    return d.tween = f, d;
  },
  isTweening: function(a) {
    return ut.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = vl(a.ease, Yu.ease)), _m(Yu, a || {});
  },
  config: function(a) {
    return _m(Mn, a || {});
  },
  registerEffect: function(a) {
    var l = a.name, u = a.effect, c = a.plugins, f = a.defaults, d = a.extendTimeline;
    (c || "").split(",").forEach(function(m) {
      return m && !An[m] && !On[m] && Gu(l + " effect requires " + m + " plugin.");
    }), Z1[l] = function(m, g, y) {
      return u(Jn(m), Ln(g || {}, f), y);
    }, d && (sn.prototype[l] = function(m, g, y) {
      return this.add(Z1[l](m, Sa(g) ? g : (y = g) && {}, this), y);
    });
  },
  registerEase: function(a, l) {
    Le[a] = vl(l);
  },
  parseEase: function(a, l) {
    return arguments.length ? vl(a, l) : Le;
  },
  getById: function(a) {
    return ut.getById(a);
  },
  exportRoot: function(a, l) {
    a === void 0 && (a = {});
    var u = new sn(a), c, f;
    for (u.smoothChildTiming = fn(a.smoothChildTiming), ut.remove(u), u._dp = 0, u._time = u._tTime = ut._time, c = ut._first; c; )
      f = c._next, (l || !(!c._dur && c instanceof wt && c.vars.onComplete === c._targets[0])) && ba(u, c, c._start - c._delay), c = f;
    return ba(ut, u, 0), u;
  },
  context: function(a, l) {
    return a ? new e5(a, l) : at;
  },
  matchMedia: function(a) {
    return new J9(a);
  },
  matchMediaRefresh: function() {
    return _l.forEach(function(a) {
      var l = a.conditions, u, c;
      for (c in l)
        l[c] && (l[c] = !1, u = 1);
      u && a.revert();
    }) || Ku();
  },
  addEventListener: function(a, l) {
    var u = Yc[a] || (Yc[a] = []);
    ~u.indexOf(l) || u.push(l);
  },
  removeEventListener: function(a, l) {
    var u = Yc[a], c = u && u.indexOf(l);
    c >= 0 && u.splice(c, 1);
  },
  utils: {
    wrap: z9,
    wrapYoyo: A9,
    distribute: Nh,
    random: Fh,
    snap: kh,
    normalize: T9,
    getUnit: Zt,
    clamp: x9,
    splitColor: Gh,
    toArray: Jn,
    selector: mf,
    mapRange: Uh,
    pipe: S9,
    unitize: w9,
    interpolate: E9,
    shuffle: jh
  },
  install: Sh,
  effects: Z1,
  ticker: En,
  updateRoot: sn.updateRoot,
  plugins: An,
  globalTimeline: ut,
  core: {
    PropTween: mn,
    globals: wh,
    Tween: wt,
    Timeline: sn,
    Animation: qu,
    getCache: gl,
    _removeLinkedListItem: as,
    reverting: function() {
      return Yt;
    },
    context: function(a) {
      return a && at && (at.data.push(a), a._ctx = at), at;
    },
    suppressOverwrites: function(a) {
      return zf = a;
    }
  }
};
dn("to,from,fromTo,delayedCall,set,killTweensOf", function(r) {
  return Wc[r] = wt[r];
});
En.add(sn.updateRoot);
xr = Wc.to({}, {
  duration: 0
});
var I9 = function(a, l) {
  for (var u = a._pt; u && u.p !== l && u.op !== l && u.fp !== l; )
    u = u._next;
  return u;
}, W9 = function(a, l) {
  var u = a._targets, c, f, d;
  for (c in l)
    for (f = u.length; f--; )
      d = a._ptLookup[f][c], d && (d = d.d) && (d._pt && (d = I9(d, c)), d && d.modifier && d.modifier(l[c], a, u[f], c));
}, I1 = function(a, l) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(c, f, d) {
      d._onInit = function(m) {
        var g, y;
        if (Mt(f) && (g = {}, dn(f, function(h) {
          return g[h] = 1;
        }), f = g), l) {
          g = {};
          for (y in f)
            g[y] = l(f[y]);
          f = g;
        }
        W9(m, f);
      };
    }
  };
}, pn = Wc.registerPlugin({
  name: "attr",
  init: function(a, l, u, c, f) {
    var d, m, g;
    this.tween = u;
    for (d in l)
      g = a.getAttribute(d) || "", m = this.add(a, "setAttribute", (g || 0) + "", l[d], c, f, 0, 0, d), m.op = d, m.b = g, this._props.push(d);
  },
  render: function(a, l) {
    for (var u = l._pt; u; )
      Yt ? u.set(u.t, u.p, u.b, u) : u.r(a, u.d), u = u._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, l) {
    for (var u = l.length; u--; )
      this.add(a, u, a[u] || 0, l[u], 0, 0, 0, 0, 0, 1);
  }
}, I1("roundProps", hf), I1("modifiers"), I1("snap", kh)) || Wc;
wt.version = sn.version = pn.version = "3.15.1";
Ch = 1;
Ef() && Er();
Le.Power0;
Le.Power1;
Le.Power2;
Le.Power3;
Le.Power4;
Le.Linear;
Le.Quad;
Le.Cubic;
Le.Quart;
Le.Quint;
Le.Strong;
Le.Elastic;
Le.Back;
Le.SteppedEase;
Le.Bounce;
Le.Sine;
Le.Expo;
Le.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Tm, Ei, Sr, Uf, pl, zm, Vf, P9 = function() {
  return typeof window < "u";
}, Ia = {}, hl = 180 / Math.PI, wr = Math.PI / 180, pr = Math.atan2, Am = 1e8, Yf = /([A-Z])/g, $9 = /(left|right|width|margin|padding|x)/i, e7 = /[\s,\(]\S/, xa = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, gf = function(a, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u, l);
}, t7 = function(a, l) {
  return l.set(l.t, l.p, a === 1 ? l.e : Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u, l);
}, n7 = function(a, l) {
  return l.set(l.t, l.p, a ? Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u : l.b, l);
}, a7 = function(a, l) {
  return l.set(l.t, l.p, a === 1 ? l.e : a ? Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u : l.b, l);
}, i7 = function(a, l) {
  var u = l.s + l.c * a;
  l.set(l.t, l.p, ~~(u + (u < 0 ? -0.5 : 0.5)) + l.u, l);
}, t5 = function(a, l) {
  return l.set(l.t, l.p, a ? l.e : l.b, l);
}, n5 = function(a, l) {
  return l.set(l.t, l.p, a !== 1 ? l.b : l.e, l);
}, l7 = function(a, l, u) {
  return a.style[l] = u;
}, r7 = function(a, l, u) {
  return a.style.setProperty(l, u);
}, u7 = function(a, l, u) {
  return a._gsap[l] = u;
}, o7 = function(a, l, u) {
  return a._gsap.scaleX = a._gsap.scaleY = u;
}, c7 = function(a, l, u, c, f) {
  var d = a._gsap;
  d.scaleX = d.scaleY = u, d.renderTransform(f, d);
}, s7 = function(a, l, u, c, f) {
  var d = a._gsap;
  d[l] = u, d.renderTransform(f, d);
}, ot = "transform", hn = ot + "Origin", f7 = function r(a, l) {
  var u = this, c = this.target, f = c.style, d = c._gsap;
  if (a in Ia && f) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = xa[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(m) {
        return u.tfm[m] = qa(c, m);
      }) : this.tfm[a] = d.x ? d[a] : qa(c, a), a === hn && (this.tfm.zOrigin = d.zOrigin);
    else
      return xa.transform.split(",").forEach(function(m) {
        return r.call(u, m, l);
      });
    if (this.props.indexOf(ot) >= 0)
      return;
    d.svg && (this.svgo = c.getAttribute("data-svg-origin"), this.props.push(hn, l, "")), a = ot;
  }
  (f || l) && this.props.push(a, l, f[a]);
}, a5 = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, d7 = function() {
  var a = this.props, l = this.target, u = l.style, c = l._gsap, f, d;
  for (f = 0; f < a.length; f += 3)
    a[f + 1] ? a[f + 1] === 2 ? l[a[f]](a[f + 2]) : l[a[f]] = a[f + 2] : a[f + 2] ? u[a[f]] = a[f + 2] : u.removeProperty(a[f].substr(0, 2) === "--" ? a[f] : a[f].replace(Yf, "-$1").toLowerCase());
  if (this.tfm) {
    for (d in this.tfm)
      c[d] = this.tfm[d];
    c.svg && (c.renderTransform(), l.setAttribute("data-svg-origin", this.svgo || "")), f = Vf(), (!f || !f.isStart) && !u[ot] && (a5(u), c.zOrigin && u[hn] && (u[hn] += " " + c.zOrigin + "px", c.zOrigin = 0, c.renderTransform()), c.uncache = 1);
  }
}, i5 = function(a, l) {
  var u = {
    target: a,
    props: [],
    revert: d7,
    save: f7
  };
  return a._gsap || pn.core.getCache(a), l && a.style && a.nodeType && l.split(",").forEach(function(c) {
    return u.save(c);
  }), u;
}, l5, yf = function(a, l) {
  var u = Ei.createElementNS ? Ei.createElementNS((l || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Ei.createElement(a);
  return u && u.style ? u : Ei.createElement(a);
}, Bn = function r(a, l, u) {
  var c = getComputedStyle(a);
  return c[l] || c.getPropertyValue(l.replace(Yf, "-$1").toLowerCase()) || c.getPropertyValue(l) || !u && r(a, Rr(l) || l, 1) || "";
}, Em = "O,Moz,ms,Ms,Webkit".split(","), Rr = function(a, l, u) {
  var c = l || pl, f = c.style, d = 5;
  if (a in f && !u)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); d-- && !(Em[d] + a in f); )
    ;
  return d < 0 ? null : (d === 3 ? "ms" : d >= 0 ? Em[d] : "") + a;
}, vf = function() {
  P9() && window.document && (Tm = window, Ei = Tm.document, Sr = Ei.documentElement, pl = yf("div") || {
    style: {}
  }, yf("div"), ot = Rr(ot), hn = ot + "Origin", pl.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", l5 = !!Rr("perspective"), Vf = pn.core.reverting, Uf = 1);
}, Rm = function(a) {
  var l = a.ownerSVGElement, u = yf("svg", l && l.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), c = a.cloneNode(!0), f;
  c.style.display = "block", u.appendChild(c), Sr.appendChild(u);
  try {
    f = c.getBBox();
  } catch {
  }
  return u.removeChild(c), Sr.removeChild(u), f;
}, Bm = function(a, l) {
  for (var u = l.length; u--; )
    if (a.hasAttribute(l[u]))
      return a.getAttribute(l[u]);
}, r5 = function(a) {
  var l, u;
  try {
    l = a.getBBox();
  } catch {
    l = Rm(a), u = 1;
  }
  return l && (l.width || l.height) || u || (l = Rm(a)), l && !l.width && !l.x && !l.y ? {
    x: +Bm(a, ["x", "cx", "x1"]) || 0,
    y: +Bm(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : l;
}, u5 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && r5(a));
}, Li = function(a, l) {
  if (l) {
    var u = a.style, c;
    l in Ia && l !== hn && (l = ot), u.removeProperty ? (c = l.substr(0, 2), (c === "ms" || l.substr(0, 6) === "webkit") && (l = "-" + l), u.removeProperty(c === "--" ? l : l.replace(Yf, "-$1").toLowerCase())) : u.removeAttribute(l);
  }
}, Ri = function(a, l, u, c, f, d) {
  var m = new mn(a._pt, l, u, 0, 1, d ? n5 : t5);
  return a._pt = m, m.b = c, m.e = f, a._props.push(u), m;
}, Mm = {
  deg: 1,
  rad: 1,
  turn: 1
}, m7 = {
  grid: 1,
  flex: 1
}, Di = function r(a, l, u, c) {
  var f = parseFloat(u) || 0, d = (u + "").trim().substr((f + "").length) || "px", m = pl.style, g = $9.test(l), y = a.tagName.toLowerCase() === "svg", h = (y ? "client" : "offset") + (g ? "Width" : "Height"), v = 100, b = c === "px", S = c === "%", z, C, E, k;
  if (c === d || !f || Mm[c] || Mm[d])
    return f;
  if (d !== "px" && !b && (f = r(a, l, u, "px")), k = a.getCTM && u5(a), (S || d === "%") && (Ia[l] || ~l.indexOf("adius")))
    return z = k ? a.getBBox()[g ? "width" : "height"] : a[h], vt(S ? f / z * v : f / 100 * z);
  if (m[g ? "width" : "height"] = v + (b ? d : c), C = c !== "rem" && ~l.indexOf("adius") || c === "em" && a.appendChild && !y ? a : a.parentNode, k && (C = (a.ownerSVGElement || {}).parentNode), (!C || C === Ei || !C.appendChild) && (C = Ei.body), E = C._gsap, E && S && E.width && g && E.time === En.time && !E.uncache)
    return vt(f / E.width * v);
  if (S && (l === "height" || l === "width")) {
    var U = a.style[l];
    a.style[l] = v + c, z = a[h], U ? a.style[l] = U : Li(a, l);
  } else
    (S || d === "%") && !m7[Bn(C, "display")] && (m.position = Bn(a, "position")), C === a && (m.position = "static"), C.appendChild(pl), z = pl[h], C.removeChild(pl), m.position = "absolute";
  return g && S && (E = gl(C), E.time = En.time, E.width = C[h]), vt(b ? z * f / v : z && f ? v / z * f : 0);
}, qa = function(a, l, u, c) {
  var f;
  return Uf || vf(), l in xa && l !== "transform" && (l = xa[l], ~l.indexOf(",") && (l = l.split(",")[0])), Ia[l] && l !== "transform" ? (f = Iu(a, c), f = l !== "transformOrigin" ? f[l] : f.svg ? f.origin : $c(Bn(a, hn)) + " " + f.zOrigin + "px") : (f = a.style[l], (!f || f === "auto" || c || ~(f + "").indexOf("calc(")) && (f = Pc[l] && Pc[l](a, l, u) || Bn(a, l) || zh(a, l) || (l === "opacity" ? 1 : 0))), u && !~(f + "").trim().indexOf(" ") ? Di(a, l, f, u) + u : f;
}, h7 = function(a, l, u, c) {
  if (!u || u === "none") {
    var f = Rr(l, a, 1), d = f && Bn(a, f, 1);
    d && d !== u ? (l = f, u = d) : l === "borderColor" && (u = Bn(a, "borderTopColor"));
  }
  var m = new mn(this._pt, a.style, l, 0, 1, Ph), g = 0, y = 0, h, v, b, S, z, C, E, k, U, V, K, L;
  if (m.b = u, m.e = c, u += "", c += "", c.substring(0, 6) === "var(--" && (c = Bn(a, c.substring(4, c.indexOf(")")))), c === "auto" && (C = a.style[l], a.style[l] = c, c = Bn(a, l) || c, C ? a.style[l] = C : Li(a, l)), h = [u, c], Zh(h), u = h[0], c = h[1], b = u.match(br) || [], L = c.match(br) || [], L.length) {
    for (; v = br.exec(c); )
      E = v[0], U = c.substring(g, v.index), z ? z = (z + 1) % 5 : (U.substr(-5) === "rgba(" || U.substr(-5) === "hsla(") && (z = 1), E !== (C = b[y++] || "") && (S = parseFloat(C) || 0, K = C.substr((S + "").length), E.charAt(1) === "=" && (E = Cr(S, E) + K), k = parseFloat(E), V = E.substr((k + "").length), g = br.lastIndex - V.length, V || (V = V || Mn.units[l] || K, g === c.length && (c += V, m.e += V)), K !== V && (S = Di(a, l, C, V) || 0), m._pt = {
        _next: m._pt,
        p: U || y === 1 ? U : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: S,
        c: k - S,
        m: z && z < 4 || l === "zIndex" ? Math.round : 0
      });
    m.c = g < c.length ? c.substring(g, c.length) : "";
  } else
    m.r = l === "display" && c === "none" ? n5 : t5;
  return xh.test(c) && (m.e = 0), this._pt = m, m;
}, Om = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, p7 = function(a) {
  var l = a.split(" "), u = l[0], c = l[1] || "50%";
  return (u === "top" || u === "bottom" || c === "left" || c === "right") && (a = u, u = c, c = a), l[0] = Om[u] || u, l[1] = Om[c] || c, l.join(" ");
}, g7 = function(a, l) {
  if (l.tween && l.tween._time === l.tween._dur) {
    var u = l.t, c = u.style, f = l.u, d = u._gsap, m, g, y;
    if (f === "all" || f === !0)
      c.cssText = "", g = 1;
    else
      for (f = f.split(","), y = f.length; --y > -1; )
        m = f[y], Ia[m] && (g = 1, m = m === "transformOrigin" ? hn : ot), Li(u, m);
    g && (Li(u, ot), d && (d.svg && u.removeAttribute("transform"), c.scale = c.rotate = c.translate = "none", Iu(u, 1), d.uncache = 1, a5(c)));
  }
}, Pc = {
  clearProps: function(a, l, u, c, f) {
    if (f.data !== "isFromStart") {
      var d = a._pt = new mn(a._pt, l, u, 0, 0, g7);
      return d.u = c, d.pr = -10, d.tween = f, a._props.push(u), 1;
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
}, Ju = [1, 0, 0, 1, 0, 0], o5 = {}, c5 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, Lm = function(a) {
  var l = Bn(a, ot);
  return c5(l) ? Ju : l.substr(7).match(bh).map(vt);
}, Gf = function(a, l) {
  var u = a._gsap || gl(a), c = a.style, f = Lm(a), d, m, g, y;
  return u.svg && a.getAttribute("transform") ? (g = a.transform.baseVal.consolidate().matrix, f = [g.a, g.b, g.c, g.d, g.e, g.f], f.join(",") === "1,0,0,1,0,0" ? Ju : f) : (f === Ju && !a.offsetParent && a !== Sr && !u.svg && (g = c.display, c.display = "block", d = a.parentNode, (!d || !a.offsetParent && !a.getBoundingClientRect().width) && (y = 1, m = a.nextElementSibling, Sr.appendChild(a)), f = Lm(a), g ? c.display = g : Li(a, "display"), y && (m ? d.insertBefore(a, m) : d ? d.appendChild(a) : Sr.removeChild(a))), l && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, _f = function(a, l, u, c, f, d) {
  var m = a._gsap, g = f || Gf(a, !0), y = m.xOrigin || 0, h = m.yOrigin || 0, v = m.xOffset || 0, b = m.yOffset || 0, S = g[0], z = g[1], C = g[2], E = g[3], k = g[4], U = g[5], V = l.split(" "), K = parseFloat(V[0]) || 0, L = parseFloat(V[1]) || 0, Z, F, D, G;
  u ? g !== Ju && (F = S * E - z * C) && (D = K * (E / F) + L * (-C / F) + (C * U - E * k) / F, G = K * (-z / F) + L * (S / F) - (S * U - z * k) / F, K = D, L = G) : (Z = r5(a), K = Z.x + (~V[0].indexOf("%") ? K / 100 * Z.width : K), L = Z.y + (~(V[1] || V[0]).indexOf("%") ? L / 100 * Z.height : L)), c || c !== !1 && m.smooth ? (k = K - y, U = L - h, m.xOffset = v + (k * S + U * C) - k, m.yOffset = b + (k * z + U * E) - U) : m.xOffset = m.yOffset = 0, m.xOrigin = K, m.yOrigin = L, m.smooth = !!c, m.origin = l, m.originIsAbsolute = !!u, a.style[hn] = "0px 0px", d && (Ri(d, m, "xOrigin", y, K), Ri(d, m, "yOrigin", h, L), Ri(d, m, "xOffset", v, m.xOffset), Ri(d, m, "yOffset", b, m.yOffset)), a.setAttribute("data-svg-origin", K + " " + L);
}, Iu = function(a, l) {
  var u = a._gsap || new qh(a);
  if ("x" in u && !l && !u.uncache)
    return u;
  var c = a.style, f = u.scaleX < 0, d = "px", m = "deg", g = getComputedStyle(a), y = Bn(a, hn) || "0", h, v, b, S, z, C, E, k, U, V, K, L, Z, F, D, G, $, te, le, re, pe, he, j, X, ee, I, oe, _e, Ne, ct, T, J;
  return h = v = b = C = E = k = U = V = K = 0, S = z = 1, u.svg = !!(a.getCTM && u5(a)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (c[ot] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[ot] !== "none" ? g[ot] : "")), c.scale = c.rotate = c.translate = "none"), F = Gf(a, u.svg), u.svg && (u.uncache ? (ee = a.getBBox(), y = u.xOrigin - ee.x + "px " + (u.yOrigin - ee.y) + "px", X = "") : X = !l && a.getAttribute("data-svg-origin"), _f(a, X || y, !!X || u.originIsAbsolute, u.smooth !== !1, F)), L = u.xOrigin || 0, Z = u.yOrigin || 0, F !== Ju && (te = F[0], le = F[1], re = F[2], pe = F[3], h = he = F[4], v = j = F[5], F.length === 6 ? (S = Math.sqrt(te * te + le * le), z = Math.sqrt(pe * pe + re * re), C = te || le ? pr(le, te) * hl : 0, U = re || pe ? pr(re, pe) * hl + C : 0, U && (z *= Math.abs(Math.cos(U * wr))), u.svg && (h -= L - (L * te + Z * re), v -= Z - (L * le + Z * pe))) : (J = F[6], ct = F[7], oe = F[8], _e = F[9], Ne = F[10], T = F[11], h = F[12], v = F[13], b = F[14], D = pr(J, Ne), E = D * hl, D && (G = Math.cos(-D), $ = Math.sin(-D), X = he * G + oe * $, ee = j * G + _e * $, I = J * G + Ne * $, oe = he * -$ + oe * G, _e = j * -$ + _e * G, Ne = J * -$ + Ne * G, T = ct * -$ + T * G, he = X, j = ee, J = I), D = pr(-re, Ne), k = D * hl, D && (G = Math.cos(-D), $ = Math.sin(-D), X = te * G - oe * $, ee = le * G - _e * $, I = re * G - Ne * $, T = pe * $ + T * G, te = X, le = ee, re = I), D = pr(le, te), C = D * hl, D && (G = Math.cos(D), $ = Math.sin(D), X = te * G + le * $, ee = he * G + j * $, le = le * G - te * $, j = j * G - he * $, te = X, he = ee), E && Math.abs(E) + Math.abs(C) > 359.9 && (E = C = 0, k = 180 - k), S = vt(Math.sqrt(te * te + le * le + re * re)), z = vt(Math.sqrt(j * j + J * J)), D = pr(he, j), U = Math.abs(D) > 2e-4 ? D * hl : 0, K = T ? 1 / (T < 0 ? -T : T) : 0), u.svg && (X = a.getAttribute("transform"), u.forceCSS = a.setAttribute("transform", "") || !c5(Bn(a, ot)), X && a.setAttribute("transform", X))), Math.abs(U) > 90 && Math.abs(U) < 270 && (f ? (S *= -1, U += C <= 0 ? 180 : -180, C += C <= 0 ? 180 : -180) : (z *= -1, U += U <= 0 ? 180 : -180)), l = l || u.uncache, u.x = h - ((u.xPercent = h && (!l && u.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-h) ? -50 : 0))) ? a.offsetWidth * u.xPercent / 100 : 0) + d, u.y = v - ((u.yPercent = v && (!l && u.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetHeight * u.yPercent / 100 : 0) + d, u.z = b + d, u.scaleX = vt(S), u.scaleY = vt(z), u.rotation = vt(C) + m, u.rotationX = vt(E) + m, u.rotationY = vt(k) + m, u.skewX = U + m, u.skewY = V + m, u.transformPerspective = K + d, (u.zOrigin = parseFloat(y.split(" ")[2]) || !l && u.zOrigin || 0) && (c[hn] = $c(y)), u.xOffset = u.yOffset = 0, u.force3D = Mn.force3D, u.renderTransform = u.svg ? v7 : l5 ? s5 : y7, u.uncache = 0, u;
}, $c = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, W1 = function(a, l, u) {
  var c = Zt(l);
  return vt(parseFloat(l) + parseFloat(Di(a, "x", u + "px", c))) + c;
}, y7 = function(a, l) {
  l.z = "0px", l.rotationY = l.rotationX = "0deg", l.force3D = 0, s5(a, l);
}, sl = "0deg", zu = "0px", fl = ") ", s5 = function(a, l) {
  var u = l || this, c = u.xPercent, f = u.yPercent, d = u.x, m = u.y, g = u.z, y = u.rotation, h = u.rotationY, v = u.rotationX, b = u.skewX, S = u.skewY, z = u.scaleX, C = u.scaleY, E = u.transformPerspective, k = u.force3D, U = u.target, V = u.zOrigin, K = "", L = k === "auto" && a && a !== 1 || k === !0;
  if (V && (v !== sl || h !== sl)) {
    var Z = parseFloat(h) * wr, F = Math.sin(Z), D = Math.cos(Z), G;
    Z = parseFloat(v) * wr, G = Math.cos(Z), d = W1(U, d, F * G * -V), m = W1(U, m, -Math.sin(Z) * -V), g = W1(U, g, D * G * -V + V);
  }
  E !== zu && (K += "perspective(" + E + fl), (c || f) && (K += "translate(" + c + "%, " + f + "%) "), (L || d !== zu || m !== zu || g !== zu) && (K += g !== zu || L ? "translate3d(" + d + ", " + m + ", " + g + ") " : "translate(" + d + ", " + m + fl), y !== sl && (K += "rotate(" + y + fl), h !== sl && (K += "rotateY(" + h + fl), v !== sl && (K += "rotateX(" + v + fl), (b !== sl || S !== sl) && (K += "skew(" + b + ", " + S + fl), (z !== 1 || C !== 1) && (K += "scale(" + z + ", " + C + fl), U.style[ot] = K || "translate(0, 0)";
}, v7 = function(a, l) {
  var u = l || this, c = u.xPercent, f = u.yPercent, d = u.x, m = u.y, g = u.rotation, y = u.skewX, h = u.skewY, v = u.scaleX, b = u.scaleY, S = u.target, z = u.xOrigin, C = u.yOrigin, E = u.xOffset, k = u.yOffset, U = u.forceCSS, V = parseFloat(d), K = parseFloat(m), L, Z, F, D, G;
  g = parseFloat(g), y = parseFloat(y), h = parseFloat(h), h && (h = parseFloat(h), y += h, g += h), g || y ? (g *= wr, y *= wr, L = Math.cos(g) * v, Z = Math.sin(g) * v, F = Math.sin(g - y) * -b, D = Math.cos(g - y) * b, y && (h *= wr, G = Math.tan(y - h), G = Math.sqrt(1 + G * G), F *= G, D *= G, h && (G = Math.tan(h), G = Math.sqrt(1 + G * G), L *= G, Z *= G)), L = vt(L), Z = vt(Z), F = vt(F), D = vt(D)) : (L = v, D = b, Z = F = 0), (V && !~(d + "").indexOf("px") || K && !~(m + "").indexOf("px")) && (V = Di(S, "x", d, "px"), K = Di(S, "y", m, "px")), (z || C || E || k) && (V = vt(V + z - (z * L + C * F) + E), K = vt(K + C - (z * Z + C * D) + k)), (c || f) && (G = S.getBBox(), V = vt(V + c / 100 * G.width), K = vt(K + f / 100 * G.height)), G = "matrix(" + L + "," + Z + "," + F + "," + D + "," + V + "," + K + ")", S.setAttribute("transform", G), U && (S.style[ot] = G);
}, _7 = function(a, l, u, c, f) {
  var d = 360, m = Mt(f), g = parseFloat(f) * (m && ~f.indexOf("rad") ? hl : 1), y = g - c, h = c + y + "deg", v, b;
  return m && (v = f.split("_")[1], v === "short" && (y %= d, y !== y % (d / 2) && (y += y < 0 ? d : -d)), v === "cw" && y < 0 ? y = (y + d * Am) % d - ~~(y / d) * d : v === "ccw" && y > 0 && (y = (y - d * Am) % d - ~~(y / d) * d)), a._pt = b = new mn(a._pt, l, u, c, y, t7), b.e = h, b.u = "deg", a._props.push(u), b;
}, Dm = function(a, l) {
  for (var u in l)
    a[u] = l[u];
  return a;
}, b7 = function(a, l, u) {
  var c = Dm({}, u._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", d = u.style, m, g, y, h, v, b, S, z;
  c.svg ? (y = u.getAttribute("transform"), u.setAttribute("transform", ""), d[ot] = l, m = Iu(u, 1), Li(u, ot), u.setAttribute("transform", y)) : (y = getComputedStyle(u)[ot], d[ot] = l, m = Iu(u, 1), d[ot] = y);
  for (g in Ia)
    y = c[g], h = m[g], y !== h && f.indexOf(g) < 0 && (S = Zt(y), z = Zt(h), v = S !== z ? Di(u, g, y, z) : parseFloat(y), b = parseFloat(h), a._pt = new mn(a._pt, m, g, v, b - v, gf), a._pt.u = z || 0, a._props.push(g));
  Dm(m, c);
};
dn("padding,margin,Width,Radius", function(r, a) {
  var l = "Top", u = "Right", c = "Bottom", f = "Left", d = (a < 3 ? [l, u, c, f] : [l + f, l + u, c + u, c + f]).map(function(m) {
    return a < 2 ? r + m : "border" + m + r;
  });
  Pc[a > 1 ? "border" + r : r] = function(m, g, y, h, v) {
    var b, S;
    if (arguments.length < 4)
      return b = d.map(function(z) {
        return qa(m, z, y);
      }), S = b.join(" "), S.split(b[0]).length === 5 ? b[0] : S;
    b = (h + "").split(" "), S = {}, d.forEach(function(z, C) {
      return S[z] = b[C] = b[C] || b[(C - 1) / 2 | 0];
    }), m.init(g, S, v);
  };
});
var f5 = {
  name: "css",
  register: vf,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, l, u, c, f) {
    var d = this._props, m = a.style, g = u.vars.startAt, y, h, v, b, S, z, C, E, k, U, V, K, L, Z, F, D, G;
    Uf || vf(), this.styles = this.styles || i5(a), D = this.styles.props, this.tween = u;
    for (C in l)
      if (C !== "autoRound" && (h = l[C], !(An[C] && Kh(C, l, u, c, a, f)))) {
        if (S = typeof h, z = Pc[C], S === "function" && (h = h.call(u, c, a, f), S = typeof h), S === "string" && ~h.indexOf("random(") && (h = Zu(h)), z)
          z(this, a, C, h, u) && (F = 1);
        else if (C.substr(0, 2) === "--")
          y = (getComputedStyle(a).getPropertyValue(C) + "").trim(), h += "", Mi.lastIndex = 0, Mi.test(y) || (E = Zt(y), k = Zt(h), k ? E !== k && (y = Di(a, C, y, k) + k) : E && (h += E)), this.add(m, "setProperty", y, h, c, f, 0, 0, C), d.push(C), D.push(C, 0, m[C]);
        else if (S !== "undefined") {
          if (g && C in g ? (y = typeof g[C] == "function" ? g[C].call(u, c, a, f) : g[C], Mt(y) && ~y.indexOf("random(") && (y = Zu(y)), Zt(y + "") || y === "auto" || (y += Mn.units[C] || Zt(qa(a, C)) || ""), (y + "").charAt(1) === "=" && (y = qa(a, C))) : y = qa(a, C), b = parseFloat(y), U = S === "string" && h.charAt(1) === "=" && h.substr(0, 2), U && (h = h.substr(2)), v = parseFloat(h), C in xa && (C === "autoAlpha" && (b === 1 && qa(a, "visibility") === "hidden" && v && (b = 0), D.push("visibility", 0, m.visibility), Ri(this, m, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), C !== "scale" && C !== "transform" && (C = xa[C], ~C.indexOf(",") && (C = C.split(",")[0]))), V = C in Ia, V) {
            if (this.styles.save(C), G = h, S === "string" && h.substring(0, 6) === "var(--") {
              if (h = Bn(a, h.substring(4, h.indexOf(")"))), h.substring(0, 5) === "calc(") {
                var $ = a.style.perspective;
                a.style.perspective = h, h = Bn(a, "perspective"), $ ? a.style.perspective = $ : Li(a, "perspective");
              }
              v = parseFloat(h);
            }
            if (K || (L = a._gsap, L.renderTransform && !l.parseTransform || Iu(a, l.parseTransform), Z = l.smoothOrigin !== !1 && L.smooth, K = this._pt = new mn(this._pt, m, ot, 0, 1, L.renderTransform, L, 0, -1), K.dep = 1), C === "scale")
              this._pt = new mn(this._pt, L, "scaleY", L.scaleY, (U ? Cr(L.scaleY, U + v) : v) - L.scaleY || 0, gf), this._pt.u = 0, d.push("scaleY", C), C += "X";
            else if (C === "transformOrigin") {
              D.push(hn, 0, m[hn]), h = p7(h), L.svg ? _f(a, h, 0, Z, 0, this) : (k = parseFloat(h.split(" ")[2]) || 0, k !== L.zOrigin && Ri(this, L, "zOrigin", L.zOrigin, k), Ri(this, m, C, $c(y), $c(h)));
              continue;
            } else if (C === "svgOrigin") {
              _f(a, h, 1, Z, 0, this);
              continue;
            } else if (C in o5) {
              _7(this, L, C, b, U ? Cr(b, U + h) : h);
              continue;
            } else if (C === "smoothOrigin") {
              Ri(this, L, "smooth", L.smooth, h);
              continue;
            } else if (C === "force3D") {
              L[C] = h;
              continue;
            } else if (C === "transform") {
              b7(this, h, a);
              continue;
            }
          } else C in m || (C = Rr(C) || C);
          if (V || (v || v === 0) && (b || b === 0) && !e7.test(h) && C in m)
            E = (y + "").substr((b + "").length), v || (v = 0), k = Zt(h) || (C in Mn.units ? Mn.units[C] : E), E !== k && (b = Di(a, C, y, k)), this._pt = new mn(this._pt, V ? L : m, C, b, (U ? Cr(b, U + v) : v) - b, !V && (k === "px" || C === "zIndex") && l.autoRound !== !1 ? i7 : gf), this._pt.u = k || 0, V && G !== h ? (this._pt.b = y, this._pt.e = G, this._pt.r = a7) : E !== k && k !== "%" && (this._pt.b = y, this._pt.r = n7);
          else if (C in m)
            h7.call(this, a, C, y, U ? U + h : h);
          else if (C in a)
            this.add(a, C, y || a[C], U ? U + h : h, c, f);
          else if (C !== "parseTransform") {
            Bf(C, h);
            continue;
          }
          V || (C in m ? D.push(C, 0, m[C]) : typeof a[C] == "function" ? D.push(C, 2, a[C]()) : D.push(C, 1, y || a[C])), d.push(C);
        }
      }
    F && $h(this);
  },
  render: function(a, l) {
    if (l.tween._time || !Vf())
      for (var u = l._pt; u; )
        u.r(a, u.d), u = u._next;
    else
      l.styles.revert();
  },
  get: qa,
  aliases: xa,
  getSetter: function(a, l, u) {
    var c = xa[l];
    return c && c.indexOf(",") < 0 && (l = c), l in Ia && l !== hn && (a._gsap.x || qa(a, "x")) ? u && zm === u ? l === "scale" ? o7 : u7 : (zm = u || {}) && (l === "scale" ? c7 : s7) : a.style && !Af(a.style[l]) ? l7 : ~l.indexOf("-") ? r7 : Ff(a, l);
  },
  core: {
    _removeProperty: Li,
    _getMatrix: Gf
  }
};
pn.utils.checkPrefix = Rr;
pn.core.getStyleSaver = i5;
(function(r, a, l, u) {
  var c = dn(r + "," + a + "," + l, function(f) {
    Ia[f] = 1;
  });
  dn(a, function(f) {
    Mn.units[f] = "deg", o5[f] = 1;
  }), xa[c[13]] = r + "," + a, dn(u, function(f) {
    var d = f.split(":");
    xa[d[1]] = c[d[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(r) {
  Mn.units[r] = "px";
});
pn.registerPlugin(f5);
var Ye = pn.registerPlugin(f5) || pn;
Ye.core.Tween;
var d5 = "5.3.0";
function x7(r, a) {
  for (let l = 0, u = r.length; l < u; ++l)
    if (r[l] === a)
      return !0;
  return !1;
}
function C7(r, a) {
  return !x7(r, a);
}
function Xf(r) {
  return parseInt(r);
}
function aa(r) {
  return parseFloat(r);
}
function Ka(r, a) {
  return typeof r == "number" && isNaN(r) ? a : r;
}
function Ot(r) {
  return r.reduce((a, l) => a + (l ? 1 : 0), 0);
}
function m5(r, a = 1) {
  if (Math.abs(a) >= 1)
    return Math.round(r / a) * a;
  {
    const l = 1 / a;
    return Math.round(r * l) / l;
  }
}
function S7(r) {
  var a, l;
  const u = `Unexpected syntax '${r}'`, c = /^\s*([a-z-]*)(.*)$/i.exec(r), f = c[1] || void 0, d = {}, m = /([.:#][\w-]+|\[.+?\])/gi, g = (y, h) => {
    d[y] = d[y] || [], d[y].push(h);
  };
  for (; ; ) {
    const y = m.exec(c[2]);
    if (!y)
      break;
    const h = y[0];
    switch (h[0]) {
      case ".":
        g("class", h.slice(1));
        break;
      case "#":
        g("id", h.slice(1));
        break;
      case "[": {
        const v = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(h);
        if (v)
          g(v[1], (l = (a = v[4]) !== null && a !== void 0 ? a : v[5]) !== null && l !== void 0 ? l : "");
        else
          throw new Error(u);
        break;
      }
      default:
        throw new Error(u);
    }
  }
  return [f, d];
}
function w7(r) {
  const a = new Uint8Array(r.length);
  for (let l = 0; l < r.length; l++) {
    const u = r.charCodeAt(l);
    if (u > 127)
      return new TextEncoder().encode(r);
    a[l] = u;
  }
  return a;
}
function T7(r) {
  var a;
  return {
    name: r.name,
    message: r.message,
    stack: (a = r.stack) === null || a === void 0 ? void 0 : a.split(`
`),
    // The fields are not enumerable, so TS is wrong saying that they will be overridden
    ...r
  };
}
function z7(r) {
  return /^function\s.*?\{\s*\[native code]\s*}$/.test(String(r));
}
function h5() {
  const r = window, a = navigator;
  return Ot([
    "MSCSSMatrix" in r,
    "msSetImmediate" in r,
    "msIndexedDB" in r,
    "msMaxTouchPoints" in a,
    "msPointerEnabled" in a
  ]) >= 4;
}
function A7() {
  const r = window, a = navigator;
  return Ot(["msWriteProfilerMark" in r, "MSStream" in r, "msLaunchUri" in a, "msSaveBlob" in a]) >= 3 && !h5();
}
function Br() {
  const r = window, a = navigator;
  return Ot([
    "webkitPersistentStorage" in a,
    "webkitTemporaryStorage" in a,
    (a.vendor || "").indexOf("Google") === 0,
    "webkitResolveLocalFileSystemURL" in r,
    "BatteryManager" in r,
    "webkitMediaStream" in r,
    "webkitSpeechGrammar" in r
  ]) >= 5;
}
function ia() {
  const r = window, a = navigator;
  return Ot([
    "ApplePayError" in r,
    "CSSPrimitiveValue" in r,
    "Counter" in r,
    a.vendor.indexOf("Apple") === 0,
    "RGBColor" in r,
    "WebKitMediaKeys" in r
  ]) >= 4;
}
function Zf() {
  const r = window, { HTMLElement: a, Document: l } = r;
  return Ot([
    "safari" in r,
    !("ongestureend" in r),
    !("TouchEvent" in r),
    !("orientation" in r),
    a && !("autocapitalize" in a.prototype),
    l && "pointerLockElement" in l.prototype
  ]) >= 4;
}
function $u() {
  const r = window;
  return (
    // Filters-out Chrome, Yandex, DuckDuckGo (macOS and iOS), Edge
    z7(r.print) && // Doesn't work in Safari < 15.4
    String(r.browser) === "[object WebPageNamespace]"
  );
}
function eo() {
  var r, a;
  const l = window;
  return Ot([
    "buildID" in navigator,
    "MozAppearance" in ((a = (r = document.documentElement) === null || r === void 0 ? void 0 : r.style) !== null && a !== void 0 ? a : {}),
    "onmozfullscreenchange" in l,
    "mozInnerScreenX" in l,
    "CSSMozDocumentRule" in l,
    "CanvasCaptureMediaStream" in l
  ]) >= 4;
}
function E7() {
  const r = window, a = navigator, { CSS: l } = r;
  return Ot([
    // User Activation API - added in Firefox 120
    "userActivation" in a,
    // CSS light-dark() function - added in Firefox 120
    l.supports("color", "light-dark(#000, #fff)"),
    // CSS lh unit - added in Firefox 120
    l.supports("height", "1lh"),
    // Global Privacy Control - added in Firefox 120 (desktop) / Firefox 122 (mobile)
    "globalPrivacyControl" in a
  ]) >= 3;
}
function p5() {
  const { CSS: r } = window;
  return Ot([
    // CSS ::details-content pseudo-element - added in Firefox 143
    r.supports("selector(::details-content)"),
    // CSS ::before::marker nested pseudo-element - added in Firefox 143
    r.supports("selector(::before::marker)"),
    // CSS ::after::marker nested pseudo-element - added in Firefox 143
    r.supports("selector(::after::marker)"),
    // CompositionEvent.locale property - removed in Firefox 143 (Bug 1700969)
    !("locale" in CompositionEvent.prototype)
  ]) >= 3;
}
function R7() {
  const r = window;
  return Ot([
    !("MediaSettingsRange" in r),
    "RTCEncodedAudioFrame" in r,
    `${r.Intl}` == "[object Intl]",
    `${r.Reflect}` == "[object Reflect]"
  ]) >= 3;
}
function B7() {
  const r = window, { URLPattern: a } = r;
  return Ot([
    "union" in Set.prototype,
    "Iterator" in r,
    a && "hasRegExpGroups" in a.prototype,
    "RGB8" in WebGLRenderingContext.prototype
  ]) >= 3;
}
function M7() {
  const r = window, a = document, { CSS: l, Promise: u, AudioContext: c } = r;
  return Ot([
    u && "try" in u,
    "caretPositionFromPoint" in a,
    c && "onerror" in c.prototype,
    l.supports("ruby-align", "space-around")
  ]) >= 3;
}
function O7() {
  const r = window;
  return Ot([
    "DOMRectList" in r,
    "RTCPeerConnectionIceEvent" in r,
    "SVGGeometryElement" in r,
    "ontransitioncancel" in r
  ]) >= 3;
}
function to() {
  const r = window, a = navigator, { CSS: l, HTMLButtonElement: u } = r;
  return Ot([
    !("getStorageUpdates" in a),
    u && "popover" in u.prototype,
    "CSSCounterStyleRule" in r,
    l.supports("font-size-adjust: ex-height 0.5"),
    l.supports("text-transform: full-width")
  ]) >= 4;
}
function L7() {
  if (navigator.platform === "iPad")
    return !0;
  const r = screen, a = r.width / r.height;
  return Ot([
    // Since iOS 13. Doesn't work in Chrome on iPadOS <15, but works in desktop mode.
    "MediaSource" in window,
    // Since iOS 12. Doesn't work in Chrome on iPadOS.
    !!Element.prototype.webkitRequestFullscreen,
    // iPhone 4S that runs iOS 9 matches this, but it is not supported
    // Doesn't work in incognito mode of Safari ≥17 with split screen because of tracking prevention
    a > 0.65 && a < 1.53
  ]) >= 2;
}
function D7() {
  const r = document;
  return r.fullscreenElement || r.msFullscreenElement || r.mozFullScreenElement || r.webkitFullscreenElement || null;
}
function j7() {
  const r = document;
  return (r.exitFullscreen || r.msExitFullscreen || r.mozCancelFullScreen || r.webkitExitFullscreen).call(r);
}
function rs() {
  var r, a;
  const l = Br(), u = eo(), c = window, f = navigator;
  return l ? Ot([
    k7(),
    "HTMLInputElement" in c && "capture" in HTMLInputElement.prototype,
    // `typechange` is deprecated, but it's still present on Android (tested on Chrome Mobile 117)
    // Removal proposal https://bugs.chromium.org/p/chromium/issues/detail?id=699892
    // Note: this expression returns true on ChromeOS, so additional detectors are required to avoid false-positives
    "NetworkInformation" in c && "ontypechange" in ((a = (r = c.NetworkInformation) === null || r === void 0 ? void 0 : r.prototype) !== null && a !== void 0 ? a : {}),
    !("sinkId" in new Audio())
  ]) >= 2 : u ? Ot(["onorientationchange" in c, "orientation" in c, /android/i.test(f.appVersion)]) >= 2 : !1;
}
function N7() {
  const r = navigator, a = window, l = Audio.prototype, { visualViewport: u } = a;
  return Ot([
    "srLatency" in l,
    "srChannelCount" in l,
    "devicePosture" in r,
    u && "segments" in u,
    "getTextInformation" in Image.prototype
    // Not available in Samsung Internet 21
  ]) >= 3;
}
function k7() {
  var r, a;
  try {
    return !!(!((a = (r = window.Intl) === null || r === void 0 ? void 0 : r.supportedValuesOf) === null || a === void 0) && a.call(r, "collation").includes("dict"));
  } catch {
    return !1;
  }
}
const F7 = "$ if upgrade to Pro: https://fingerprint.com/github/?utm_source=oss&utm_medium=referral&utm_campaign=confidence_score";
function H7(r) {
  const a = U7(r), l = V7(a);
  return { score: a, comment: F7.replace(/\$/g, `${l}`) };
}
function U7(r) {
  if (rs())
    return 0.4;
  if (ia())
    return Zf() && !(to() && $u()) ? 0.5 : 0.3;
  const a = "value" in r.platform ? r.platform.value : "";
  return /^Win/.test(a) ? 0.6 : /^Mac/.test(a) ? 0.5 : 0.7;
}
function V7(r) {
  return m5(0.99 + 0.01 * r, 1e-4);
}
function es(r, a) {
  return new Promise((l) => setTimeout(l, r, a));
}
function Y7() {
  return new Promise((r) => {
    const a = new MessageChannel();
    a.port1.onmessage = () => r(), a.port2.postMessage(null);
  });
}
function G7(r, a = 1 / 0) {
  const { requestIdleCallback: l } = window;
  return l ? new Promise((u) => l.call(window, () => u(), { timeout: a })) : es(Math.min(r, a));
}
function g5(r) {
  return !!r && typeof r.then == "function";
}
function jm(r, a) {
  try {
    const l = r();
    g5(l) ? l.then((u) => a(!0, u), (u) => a(!1, u)) : a(!0, l);
  } catch (l) {
    a(!1, l);
  }
}
async function Nm(r, a, l = 16) {
  const u = Array(r.length);
  let c = Date.now();
  for (let f = 0; f < r.length; ++f) {
    u[f] = a(r[f], f);
    const d = Date.now();
    d >= c + l && (c = d, await Y7());
  }
  return u;
}
function Wu(r) {
  return r.then(void 0, () => {
  }), r;
}
function X7(r) {
  return typeof r != "function";
}
function Z7(r, a) {
  const l = Wu(new Promise((u) => {
    const c = Date.now();
    jm(r.bind(null, a), (...f) => {
      const d = Date.now() - c;
      if (!f[0])
        return u(() => ({ error: f[1], duration: d }));
      const m = f[1];
      if (X7(m))
        return u(() => ({ value: m, duration: d }));
      u(() => new Promise((g) => {
        const y = Date.now();
        jm(m, (...h) => {
          const v = d + Date.now() - y;
          if (!h[0])
            return g({ error: h[1], duration: v });
          g({ value: h[1], duration: v });
        });
      }));
    });
  }));
  return function() {
    return l.then((c) => c());
  };
}
function Q7(r, a, l, u) {
  const c = Object.keys(r).filter((d) => C7(l, d)), f = Wu(Nm(c, (d) => Z7(r[d], a), u));
  return async function() {
    const m = await f, g = await Nm(m, (v) => Wu(v()), u), y = await Promise.all(g), h = {};
    for (let v = 0; v < c.length; ++v)
      h[c[v]] = y[v];
    return h;
  };
}
async function y5(r, a, l = 50) {
  var u, c, f;
  const d = document;
  for (; !d.body; )
    await es(l);
  const m = d.createElement("iframe");
  try {
    for (await new Promise((g, y) => {
      let h = !1;
      const v = () => {
        h = !0, g();
      }, b = (C) => {
        h = !0, y(C);
      };
      m.onload = v, m.onerror = b;
      const { style: S } = m;
      S.setProperty("display", "block", "important"), S.position = "absolute", S.top = "0", S.left = "0", S.visibility = "hidden", a && "srcdoc" in m ? m.srcdoc = a : m.src = "about:blank", d.body.appendChild(m);
      const z = () => {
        var C, E;
        h || (((E = (C = m.contentWindow) === null || C === void 0 ? void 0 : C.document) === null || E === void 0 ? void 0 : E.readyState) === "complete" ? v() : setTimeout(z, 10));
      };
      z();
    }); !(!((c = (u = m.contentWindow) === null || u === void 0 ? void 0 : u.document) === null || c === void 0) && c.body); )
      await es(l);
    return await r(m, m.contentWindow);
  } finally {
    (f = m.parentNode) === null || f === void 0 || f.removeChild(m);
  }
}
function q7(r) {
  const [a, l] = S7(r), u = document.createElement(a ?? "div");
  for (const c of Object.keys(l)) {
    const f = l[c].join(" ");
    c === "style" ? K7(u.style, f) : u.setAttribute(c, f);
  }
  return u;
}
function K7(r, a) {
  for (const l of a.split(";")) {
    const u = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(l);
    if (u) {
      const [, c, f, , d] = u;
      r.setProperty(c, f, d || "");
    }
  }
}
function J7() {
  let r = window;
  for (; ; ) {
    const a = r.parent;
    if (!a || a === r)
      return !1;
    try {
      if (a.location.origin !== r.location.origin)
        return !0;
    } catch (l) {
      if (l instanceof Error && l.name === "SecurityError")
        return !0;
      throw l;
    }
    r = a;
  }
}
function I7() {
  const { ApplePaySession: r } = window;
  if (typeof (r == null ? void 0 : r.canMakePayments) != "function")
    return -1;
  if (W7())
    return -3;
  try {
    return r.canMakePayments() ? 1 : 0;
  } catch (a) {
    return P7(a);
  }
}
const W7 = J7;
function P7(r) {
  if (r instanceof Error && r.name === "InvalidAccessError" && /\bfrom\b.*\binsecure\b/i.test(r.message))
    return -2;
  throw r;
}
function $7() {
  const r = new Float32Array(1), a = new Uint8Array(r.buffer);
  return r[0] = 1 / 0, r[0] = r[0] - r[0], a[3];
}
function eg() {
  return ag() ? -4 : tg();
}
function tg() {
  const r = window, a = r.OfflineAudioContext || r.webkitOfflineAudioContext;
  if (!a)
    return -2;
  if (ng())
    return -1;
  const l = 4500, u = 5e3, c = new a(1, u, 44100), f = c.createOscillator();
  f.type = "triangle", f.frequency.value = 1e4;
  const d = c.createDynamicsCompressor();
  d.threshold.value = -50, d.knee.value = 40, d.ratio.value = 12, d.attack.value = 0, d.release.value = 0.25, f.connect(d), d.connect(c.destination), f.start(0);
  const [m, g] = ig(c), y = Wu(m.then((h) => lg(h.getChannelData(0).subarray(l)), (h) => {
    if (h.name === "timeout" || h.name === "suspended")
      return -3;
    throw h;
  }));
  return () => (g(), y);
}
function ng() {
  return ia() && !Zf() && !O7();
}
function ag() {
  return (
    // Safari ≥17
    ia() && to() && $u() || // Samsung Internet ≥26
    Br() && N7() && B7()
  );
}
function ig(r) {
  let f = () => {
  };
  return [new Promise((m, g) => {
    let y = !1, h = 0, v = 0;
    r.oncomplete = (z) => m(z.renderedBuffer);
    const b = () => {
      setTimeout(() => g(km(
        "timeout"
        /* InnerErrorName.Timeout */
      )), Math.min(500, v + 5e3 - Date.now()));
    }, S = () => {
      try {
        const z = r.startRendering();
        switch (g5(z) && Wu(z), r.state) {
          case "running":
            v = Date.now(), y && b();
            break;
          // Sometimes the audio context doesn't start after calling `startRendering` (in addition to the cases where
          // audio context doesn't start at all). A known case is starting an audio context when the browser tab is in
          // background on iPhone. Retries usually help in this case.
          case "suspended":
            document.hidden || h++, y && h >= 3 ? g(km(
              "suspended"
              /* InnerErrorName.Suspended */
            )) : setTimeout(S, 500);
            break;
        }
      } catch (z) {
        g(z);
      }
    };
    S(), f = () => {
      y || (y = !0, v > 0 && b());
    };
  }), f];
}
function lg(r) {
  let a = 0;
  for (let l = 0; l < r.length; ++l)
    a += Math.abs(r[l]);
  return a;
}
function km(r) {
  const a = new Error(r);
  return a.name = r, a;
}
function rg() {
  if (!(rs() || ia()))
    return -2;
  if (!window.AudioContext)
    return -1;
  const a = new AudioContext().baseLatency;
  return a == null ? -1 : isFinite(a) ? a : -3;
}
function ug() {
  return og(pg());
}
function og(r) {
  let a = !1, l, u;
  const [c, f] = cg();
  return sg(c, f) ? (a = fg(f), r ? l = u = "skipped" : [l, u] = dg(c, f)) : l = u = "unsupported", { winding: a, geometry: l, text: u };
}
function cg() {
  const r = document.createElement("canvas");
  return r.width = 1, r.height = 1, [r, r.getContext("2d")];
}
function sg(r, a) {
  return !!(a && r.toDataURL);
}
function fg(r) {
  return r.rect(0, 0, 10, 10), r.rect(2, 2, 6, 6), !r.isPointInPath(5, 5, "evenodd");
}
function dg(r, a) {
  mg(r, a);
  const l = P1(r), u = P1(r);
  return l !== u ? [
    "unstable",
    "unstable"
    /* ImageStatus.Unstable */
  ] : (hg(r, a), [P1(r), l]);
}
function mg(r, a) {
  r.width = 240, r.height = 60, a.textBaseline = "alphabetic", a.fillStyle = "#f60", a.fillRect(100, 1, 62, 20), a.fillStyle = "#069", a.font = '11pt "Times New Roman"';
  const l = "Cwm fjordbank gly 😃";
  a.fillText(l, 2, 15), a.fillStyle = "rgba(102, 204, 0, 0.2)", a.font = "18pt Arial", a.fillText(l, 4, 45);
}
function hg(r, a) {
  r.width = 122, r.height = 110, a.globalCompositeOperation = "multiply";
  for (const [l, u, c] of [
    ["#f2f", 40, 40],
    ["#2ff", 80, 40],
    ["#ff2", 60, 80]
  ])
    a.fillStyle = l, a.beginPath(), a.arc(u, c, 40, 0, Math.PI * 2, !0), a.closePath(), a.fill();
  a.fillStyle = "#f9c", a.arc(60, 60, 60, 0, Math.PI * 2, !0), a.arc(60, 60, 20, 0, Math.PI * 2, !0), a.fill("evenodd");
}
function P1(r) {
  return r.toDataURL();
}
function pg() {
  const r = ia() && to() && $u(), a = eo() && E7();
  return r || a;
}
function gg() {
  return window.screen.colorDepth;
}
function yg() {
  for (const r of ["rec2020", "p3", "srgb"])
    if (matchMedia(`(color-gamut: ${r})`).matches)
      return r;
}
function vg() {
  if (gr("no-preference"))
    return 0;
  if (gr("high") || gr("more"))
    return 1;
  if (gr("low") || gr("less"))
    return -1;
  if (gr("forced"))
    return 10;
}
function gr(r) {
  return matchMedia(`(prefers-contrast: ${r})`).matches;
}
function _g() {
  const r = document;
  try {
    r.cookie = "cookietest=1; SameSite=Strict;";
    const a = r.cookie.indexOf("cookietest=") !== -1;
    return r.cookie = "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT", a;
  } catch {
    return !1;
  }
}
function bg() {
  return navigator.cpuClass;
}
function xg() {
  if (!window.Intl)
    return -1;
  const r = window.Intl.DateTimeFormat;
  if (!r)
    return -2;
  const a = r().resolvedOptions().locale;
  return !a && a !== "" ? -3 : a;
}
function Cg() {
  return Ka(aa(navigator.deviceMemory), void 0);
}
function Sg() {
  const r = atob;
  return {
    abpIndo: [
      "#Iklan-Melayang",
      "#Kolom-Iklan-728",
      "#SidebarIklan-wrapper",
      '[title="ALIENBOLA" i]',
      r("I0JveC1CYW5uZXItYWRz")
    ],
    abpvn: [".quangcao", "#mobileCatfish", r("LmNsb3NlLWFkcw=="), '[id^="bn_bottom_fixed_"]', "#pmadv"],
    adBlockFinland: [
      ".mainostila",
      r("LnNwb25zb3JpdA=="),
      ".ylamainos",
      r("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")
    ],
    adBlockPersian: [
      "#navbar_notice_50",
      ".kadr",
      'TABLE[width="140px"]',
      "#divAgahi",
      r("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd")
    ],
    adBlockWarningRemoval: [
      "#adblock-honeypot",
      ".adblocker-root",
      ".wp_adblock_detect",
      r("LmhlYWRlci1ibG9ja2VkLWFk"),
      r("I2FkX2Jsb2NrZXI=")
    ],
    adGuardAnnoyances: [
      ".hs-sosyal",
      "#cookieconsentdiv",
      'div[class^="app_gdpr"]',
      ".as-oil",
      '[data-cypress="soft-push-notification-modal"]'
    ],
    adGuardBase: [
      ".BetterJsPopOverlay",
      r("I2FkXzMwMFgyNTA="),
      r("I2Jhbm5lcmZsb2F0MjI="),
      r("I2NhbXBhaWduLWJhbm5lcg=="),
      r("I0FkLUNvbnRlbnQ=")
    ],
    adGuardChinese: [
      r("LlppX2FkX2FfSA=="),
      r("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
      "#widget-quan",
      r("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
      r("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=")
    ],
    adGuardFrench: [
      "#pavePub",
      r("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
      ".mobile_adhesion",
      ".widgetadv",
      r("LmFkc19iYW4=")
    ],
    adGuardGerman: ['aside[data-portal-id="leaderboard"]'],
    adGuardJapanese: [
      "#kauli_yad_1",
      r("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
      r("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
      r("LmFkZ29vZ2xl"),
      r("Ll9faXNib29zdFJldHVybkFk")
    ],
    adGuardMobile: [
      r("YW1wLWF1dG8tYWRz"),
      r("LmFtcF9hZA=="),
      'amp-embed[type="24smi"]',
      "#mgid_iframe1",
      r("I2FkX2ludmlld19hcmVh")
    ],
    adGuardRussian: [
      r("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
      r("LnJlY2xhbWE="),
      'div[id^="smi2adblock"]',
      r("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
      "#psyduckpockeball"
    ],
    adGuardSocial: [
      r("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),
      r("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
      ".etsy-tweet",
      "#inlineShare",
      ".popup-social"
    ],
    adGuardSpanishPortuguese: ["#barraPublicidade", "#Publicidade", "#publiEspecial", "#queTooltip", ".cnt-publi"],
    adGuardTrackingProtection: [
      "#qoo-counter",
      r("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
      r("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),
      r("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
      "#top100counter"
    ],
    adGuardTurkish: [
      "#backkapat",
      r("I3Jla2xhbWk="),
      r("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
      r("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
      r("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")
    ],
    bulgarian: [r("dGQjZnJlZW5ldF90YWJsZV9hZHM="), "#ea_intext_div", ".lapni-pop-over", "#xenium_hot_offers"],
    easyList: [
      ".yb-floorad",
      r("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
      r("LnRyYWZmaWNqdW5reS1hZA=="),
      ".textad_headline",
      r("LnNwb25zb3JlZC10ZXh0LWxpbmtz")
    ],
    easyListChina: [
      r("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
      r("LmZyb250cGFnZUFkdk0="),
      "#taotaole",
      "#aafoot.top_box",
      ".cfa_popup"
    ],
    easyListCookie: [
      ".ezmob-footer",
      ".cc-CookieWarning",
      "[data-cookie-number]",
      r("LmF3LWNvb2tpZS1iYW5uZXI="),
      ".sygnal24-gdpr-modal-wrap"
    ],
    easyListCzechSlovak: [
      "#onlajny-stickers",
      r("I3Jla2xhbW5pLWJveA=="),
      r("LnJla2xhbWEtbWVnYWJvYXJk"),
      ".sklik",
      r("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")
    ],
    easyListDutch: [
      r("I2FkdmVydGVudGll"),
      r("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
      ".adstekst",
      r("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
      "#semilo-lrectangle"
    ],
    easyListGermany: [
      "#SSpotIMPopSlider",
      r("LnNwb25zb3JsaW5rZ3J1ZW4="),
      r("I3dlcmJ1bmdza3k="),
      r("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
      r("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=")
    ],
    easyListItaly: [
      r("LmJveF9hZHZfYW5udW5jaQ=="),
      ".sb-box-pubbliredazionale",
      r("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")
    ],
    easyListLithuania: [
      r("LnJla2xhbW9zX3RhcnBhcw=="),
      r("LnJla2xhbW9zX251b3JvZG9z"),
      r("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
      r("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
      r("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")
    ],
    estonian: [r("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],
    fanboyAnnoyances: ["#ac-lre-player", ".navigate-to-top", "#subscribe_popup", ".newsletter_holder", "#back-top"],
    fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
    fanboyEnhancedTrackers: [
      ".open.pushModal",
      "#issuem-leaky-paywall-articles-zero-remaining-nag",
      "#sovrn_container",
      'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',
      ".BlockNag__Card"
    ],
    fanboySocial: ["#FollowUs", "#meteored_share", "#social_follow", ".article-sharer", ".community__social-desc"],
    frellwitSwedish: [
      r("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),
      r("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
      "article.category-samarbete",
      r("ZGl2LmhvbGlkQWRz"),
      "ul.adsmodern"
    ],
    greekAdBlock: [
      r("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
      r("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),
      r("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),
      "DIV.agores300",
      "TABLE.advright"
    ],
    hungarian: [
      "#cemp_doboz",
      ".optimonk-iframe-container",
      r("LmFkX19tYWlu"),
      r("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
      "#hirdetesek_box"
    ],
    iDontCareAboutCookies: [
      '.alert-info[data-block-track*="CookieNotice"]',
      ".ModuleTemplateCookieIndicator",
      ".o--cookies--container",
      "#cookies-policy-sticky",
      "#stickyCookieBar"
    ],
    icelandicAbp: [r("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],
    latvian: [
      r("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="),
      r("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")
    ],
    listKr: [
      r("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
      r("I2xpdmVyZUFkV3JhcHBlcg=="),
      r("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
      r("aW5zLmZhc3R2aWV3LWFk"),
      ".revenue_unit_item.dable"
    ],
    listeAr: [
      r("LmdlbWluaUxCMUFk"),
      ".right-and-left-sponsers",
      r("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
      r("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
      r("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")
    ],
    listeFr: [
      r("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
      r("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
      r("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
      ".site-pub-interstitiel",
      'div[id^="crt-"][data-criteo-id]'
    ],
    officialPolish: [
      "#ceneo-placeholder-ceneo-12",
      r("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
      r("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),
      r("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),
      r("ZGl2I3NrYXBpZWNfYWQ=")
    ],
    ro: [
      r("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),
      r("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
      'a[href^="/url/"]'
    ],
    ruAd: [
      r("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
      r("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
      r("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
      "#pgeldiz",
      ".yandex-rtb-block"
    ],
    thaiAds: [
      "a[href*=macau-uta-popup]",
      r("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
      r("LmFkczMwMHM="),
      ".bumq",
      ".img-kosana"
    ],
    webAnnoyancesUltralist: [
      "#mod-social-share-2",
      "#social-tools",
      r("LmN0cGwtZnVsbGJhbm5lcg=="),
      ".zergnet-recommend",
      ".yt.btn-link.btn-md.btn"
    ]
  };
}
async function wg({ debug: r } = {}) {
  if (!Tg())
    return;
  const a = Sg(), l = Object.keys(a), u = [].concat(...l.map((d) => a[d])), c = await zg(u);
  r && Ag(a, c);
  const f = l.filter((d) => {
    const m = a[d];
    return Ot(m.map((y) => c[y])) > m.length * 0.6;
  });
  return f.sort(), f;
}
function Tg() {
  return ia() || rs();
}
async function zg(r) {
  var a;
  const l = document, u = l.createElement("div"), c = new Array(r.length), f = {};
  Fm(u);
  for (let d = 0; d < r.length; ++d) {
    const m = q7(r[d]);
    m.tagName === "DIALOG" && m.show();
    const g = l.createElement("div");
    Fm(g), g.appendChild(m), u.appendChild(g), c[d] = m;
  }
  for (; !l.body; )
    await es(50);
  l.body.appendChild(u);
  try {
    for (let d = 0; d < r.length; ++d)
      c[d].offsetParent || (f[r[d]] = !0);
  } finally {
    (a = u.parentNode) === null || a === void 0 || a.removeChild(u);
  }
  return f;
}
function Fm(r) {
  r.style.setProperty("visibility", "hidden", "important"), r.style.setProperty("display", "block", "important");
}
function Ag(r, a) {
  let l = "DOM blockers debug:\n```";
  for (const u of Object.keys(r)) {
    l += `
${u}:`;
    for (const c of r[u])
      l += `
  ${a[c] ? "🚫" : "➡️"} ${c}`;
  }
  console.log(`${l}
\`\`\``);
}
const Eg = "mmMwWLliI0fiflO&1", $1 = {
  /**
   * The default font. User can change it in desktop Chrome, desktop Firefox, IE 11,
   * Android Chrome (but only when the size is ≥ than the default) and Android Firefox.
   */
  default: [],
  /** OS font on macOS. User can change its size and weight. Applies after Safari restart. */
  apple: [{ font: "-apple-system-body" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  serif: [{ fontFamily: "serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  sans: [{ fontFamily: "sans-serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  mono: [{ fontFamily: "monospace" }],
  /**
   * Check the smallest allowed font size. User can change it in desktop Chrome, desktop Firefox and desktop Safari.
   * The height can be 0 in Chrome on a retina display.
   */
  min: [{ fontSize: "1px" }],
  /** Tells one OS from another in desktop Chrome. */
  system: [{ fontFamily: "system-ui" }]
};
function Rg() {
  return Mg((r, a, l) => {
    const u = {}, c = {};
    for (const d of Object.keys($1)) {
      const [m = {}, g = Eg] = $1[d], y = r.createElement("span");
      y.textContent = g, y.style.whiteSpace = "nowrap";
      for (const h of Object.keys(m)) {
        const v = m[h];
        v !== void 0 && (y.style[h] = v);
      }
      u[d] = y, a.append(r.createElement("br"), y);
    }
    const f = Br() && M7();
    for (const d of Object.keys($1)) {
      const m = u[d].getBoundingClientRect().width;
      c[d] = f ? Bg(m * l.devicePixelRatio) : m;
    }
    return c;
  });
}
function Bg(r) {
  const a = rs() ? 0 : 3, l = Math.pow(10, a);
  return Math.floor(r * l) / l;
}
function Mg(r, a = 4e3) {
  return y5((l, u) => {
    const c = u.document, f = c.body, d = f.style;
    d.width = `${a}px`, d.webkitTextSizeAdjust = d.textSizeAdjust = "none", Br() ? f.style.zoom = `${1 / u.devicePixelRatio}` : ia() && (f.style.zoom = "reset");
    const m = c.createElement("div");
    return m.textContent = [...Array(a / 20 << 0)].map(() => "word").join(" "), f.appendChild(m), r(c, f, u);
  }, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">');
}
const Og = "mmMwWLliI0O&1", Lg = "48px", yr = ["monospace", "sans-serif", "serif"], Hm = [
  // This is android-specific font from "Roboto" family
  "sans-serif-thin",
  "ARNO PRO",
  "Agency FB",
  "Arabic Typesetting",
  "Arial Unicode MS",
  "AvantGarde Bk BT",
  "BankGothic Md BT",
  "Batang",
  "Bitstream Vera Sans Mono",
  "Calibri",
  "Century",
  "Century Gothic",
  "Clarendon",
  "EUROSTILE",
  "Franklin Gothic",
  "Futura Bk BT",
  "Futura Md BT",
  "GOTHAM",
  "Gill Sans",
  "HELV",
  "Haettenschweiler",
  "Helvetica Neue",
  "Humanst521 BT",
  "Leelawadee",
  "Letter Gothic",
  "Levenim MT",
  "Lucida Bright",
  "Lucida Sans",
  "Menlo",
  "MS Mincho",
  "MS Outlook",
  "MS Reference Specialty",
  "MS UI Gothic",
  "MT Extra",
  "MYRIAD PRO",
  "Marlett",
  "Meiryo UI",
  "Microsoft Uighur",
  "Minion Pro",
  "Monotype Corsiva",
  "PMingLiU",
  "Pristina",
  "SCRIPTINA",
  "Segoe UI Light",
  "Serifa",
  "SimHei",
  "Small Fonts",
  "Staccato222 BT",
  "TRAJAN PRO",
  "Univers CE 55 Medium",
  "Vrinda",
  "ZWAdobeF"
];
function Dg() {
  return y5((r, { document: a }) => {
    const l = a.body;
    l.style.fontSize = Lg;
    const u = a.createElement("div");
    u.style.setProperty("visibility", "hidden", "important");
    const c = {}, f = {}, d = (S) => {
      const z = a.createElement("span"), { style: C } = z;
      return C.position = "absolute", C.top = "0", C.left = "0", C.fontFamily = S, z.textContent = Og, u.appendChild(z), z;
    }, m = (S, z) => d(`'${S}',${z}`), g = () => yr.map(d), y = () => {
      const S = {};
      for (const z of Hm)
        S[z] = yr.map((C) => m(z, C));
      return S;
    }, h = (S) => yr.some((z, C) => S[C].offsetWidth !== c[z] || S[C].offsetHeight !== f[z]), v = g(), b = y();
    l.appendChild(u);
    for (let S = 0; S < yr.length; S++)
      c[yr[S]] = v[S].offsetWidth, f[yr[S]] = v[S].offsetHeight;
    return Hm.filter((S) => h(b[S]));
  });
}
function jg() {
  if (Um("active"))
    return !0;
  if (Um("none"))
    return !1;
}
function Um(r) {
  return matchMedia(`(forced-colors: ${r})`).matches;
}
function Ng() {
  const r = kg();
  return r !== void 0 && eo() && p5() ? r >= 8 ? 8 : 4 : r;
}
function kg() {
  return Ka(Xf(navigator.hardwareConcurrency), void 0);
}
function Fg() {
  if (Vm("high"))
    return !0;
  if (Vm("standard"))
    return !1;
}
function Vm(r) {
  return matchMedia(`(dynamic-range: ${r})`).matches;
}
function Hg() {
  if (!(h5() || A7()))
    try {
      return !!window.indexedDB;
    } catch {
      return !0;
    }
}
function Ug() {
  if (Ym("inverted"))
    return !0;
  if (Ym("none"))
    return !1;
}
function Ym(r) {
  return matchMedia(`(inverted-colors: ${r})`).matches;
}
function Vg() {
  const r = navigator, a = [], l = r.language || r.userLanguage || r.browserLanguage || r.systemLanguage;
  if (l !== void 0 && a.push([l]), Array.isArray(r.languages))
    Br() && R7() || a.push(r.languages);
  else if (typeof r.languages == "string") {
    const u = r.languages;
    u && a.push(u.split(","));
  }
  return a;
}
function Yg() {
  try {
    return !!window.localStorage;
  } catch {
    return !0;
  }
}
const Ve = Math, $t = () => 0;
function Gg() {
  const r = Ve.acos || $t, a = Ve.acosh || $t, l = Ve.asin || $t, u = Ve.asinh || $t, c = Ve.atanh || $t, f = Ve.atan || $t, d = Ve.sin || $t, m = Ve.sinh || $t, g = Ve.cos || $t, y = Ve.cosh || $t, h = Ve.tan || $t, v = Ve.tanh || $t, b = Ve.exp || $t, S = Ve.expm1 || $t, z = Ve.log1p || $t, C = (D) => Ve.pow(Ve.PI, D), E = (D) => Ve.log(D + Ve.sqrt(D * D - 1)), k = (D) => Ve.log(D + Ve.sqrt(D * D + 1)), U = (D) => Ve.log((1 + D) / (1 - D)) / 2, V = (D) => Ve.exp(D) - 1 / Ve.exp(D) / 2, K = (D) => (Ve.exp(D) + 1 / Ve.exp(D)) / 2, L = (D) => Ve.exp(D) - 1, Z = (D) => (Ve.exp(2 * D) - 1) / (Ve.exp(2 * D) + 1), F = (D) => Ve.log(1 + D);
  return {
    acos: r(0.12312423423423424),
    acosh: a(1e308),
    acoshPf: E(1e154),
    asin: l(0.12312423423423424),
    asinh: u(1),
    asinhPf: k(1),
    atanh: c(0.5),
    atanhPf: U(0.5),
    atan: f(0.5),
    sin: d(-1e300),
    sinh: m(1),
    sinhPf: V(1),
    cos: g(10.000000000123),
    cosh: y(1),
    coshPf: K(1),
    tan: h(-1e300),
    tanh: v(1),
    tanhPf: Z(1),
    exp: b(1),
    expm1: S(1),
    expm1Pf: L(1),
    log1p: z(10),
    log1pPf: F(10),
    powPI: C(-100)
  };
}
const Xg = 100;
function Zg() {
  if (matchMedia("(min-monochrome: 0)").matches) {
    for (let r = 0; r <= Xg; ++r)
      if (matchMedia(`(max-monochrome: ${r})`).matches)
        return r;
    throw new Error("Too high value");
  }
}
function Qg() {
  return !!window.openDatabase;
}
function qg() {
  return navigator.oscpu;
}
function Kg() {
  return navigator.pdfViewerEnabled;
}
function Jg() {
  const { platform: r } = navigator;
  return r === "MacIntel" && ia() && !Zf() ? L7() ? "iPad" : "iPhone" : r;
}
function Ig() {
  const r = navigator.plugins;
  if (!r)
    return;
  const a = [];
  for (let l = 0; l < r.length; ++l) {
    const u = r[l];
    if (!u)
      continue;
    const c = [];
    for (let f = 0; f < u.length; ++f) {
      const d = u[f];
      c.push({
        type: d.type,
        suffixes: d.suffixes
      });
    }
    a.push({
      name: u.name,
      description: u.description,
      mimeTypes: c
    });
  }
  return a;
}
function Wg() {
  var r;
  const a = document.createElement("a"), l = (r = a.attributionSourceId) !== null && r !== void 0 ? r : a.attributionsourceid;
  return l === void 0 ? void 0 : String(l);
}
function Pg() {
  if (Gm("reduce"))
    return !0;
  if (Gm("no-preference"))
    return !1;
}
function Gm(r) {
  return matchMedia(`(prefers-reduced-motion: ${r})`).matches;
}
function $g() {
  if (Xm("reduce"))
    return !0;
  if (Xm("no-preference"))
    return !1;
}
function Xm(r) {
  return matchMedia(`(prefers-reduced-transparency: ${r})`).matches;
}
const ey = 2500, ty = 10;
let Gc, ef;
function ny() {
  if (ef !== void 0)
    return;
  const r = () => {
    const a = bf();
    xf(a) ? ef = setTimeout(r, ey) : (Gc = a, ef = void 0);
  };
  r();
}
function ay() {
  return ny(), async () => {
    let r = bf();
    if (xf(r)) {
      if (Gc)
        return [...Gc];
      D7() && (await j7(), r = bf());
    }
    return xf(r) || (Gc = r), r;
  };
}
function iy() {
  const r = ia() && to() && $u(), a = eo() && p5();
  if (r || a)
    return () => Promise.resolve(void 0);
  const l = ay();
  return async () => {
    const u = await l(), c = (f) => f === null ? null : m5(f, ty);
    return [c(u[0]), c(u[1]), c(u[2]), c(u[3])];
  };
}
function bf() {
  const r = screen;
  return [
    Ka(aa(r.availTop), null),
    Ka(aa(r.width) - aa(r.availWidth) - Ka(aa(r.availLeft), 0), null),
    Ka(aa(r.height) - aa(r.availHeight) - Ka(aa(r.availTop), 0), null),
    Ka(aa(r.availLeft), null)
  ];
}
function xf(r) {
  for (let a = 0; a < 4; ++a)
    if (r[a])
      return !1;
  return !0;
}
function ly() {
  if (!(ia() && to() && $u()))
    return ry();
}
function ry() {
  const r = screen, a = (u) => Ka(Xf(u), null), l = [a(r.width), a(r.height)];
  return l.sort().reverse(), l;
}
function uy() {
  try {
    return !!window.sessionStorage;
  } catch {
    return !0;
  }
}
function oy() {
  var r;
  const a = (r = window.Intl) === null || r === void 0 ? void 0 : r.DateTimeFormat;
  if (a) {
    const u = new a().resolvedOptions().timeZone;
    if (u)
      return u;
  }
  const l = -cy();
  return `UTC${l >= 0 ? "+" : ""}${l}`;
}
function cy() {
  const r = (/* @__PURE__ */ new Date()).getFullYear();
  return Math.max(
    // `getTimezoneOffset` returns a number as a string in some unidentified cases
    aa(new Date(r, 0, 1).getTimezoneOffset()),
    aa(new Date(r, 6, 1).getTimezoneOffset())
  );
}
function sy() {
  const r = navigator;
  let a = 0, l;
  r.maxTouchPoints !== void 0 ? a = Xf(r.maxTouchPoints) : r.msMaxTouchPoints !== void 0 && (a = r.msMaxTouchPoints);
  try {
    document.createEvent("TouchEvent"), l = !0;
  } catch {
    l = !1;
  }
  const u = "ontouchstart" in window;
  return {
    maxTouchPoints: a,
    touchEvent: l,
    touchStart: u
  };
}
function fy(r) {
  return /not/i.test(r);
}
async function dy() {
  const r = navigator.userAgentData;
  if (!r)
    return;
  const a = r.brands.filter(({ brand: c }) => !fy(c)).map(({ brand: c }) => c), u = {
    brands: a.length > 1 ? a.filter((c) => c !== "Chromium") : a,
    mobile: r.mobile,
    platform: r.platform
  };
  if (r.getHighEntropyValues)
    try {
      const c = await r.getHighEntropyValues(["architecture", "bitness", "model", "platformVersion"]);
      u.architecture = c.architecture, u.bitness = c.bitness, u.model = c.model, u.platformVersion = c.platformVersion;
    } catch (c) {
      if (c instanceof DOMException && c.name === "NotAllowedError")
        u.highEntropyStatus = "not_allowed";
      else
        throw c;
    }
  return u;
}
function my() {
  return navigator.vendor || "";
}
function hy() {
  const r = [];
  for (const a of [
    // Blink and some browsers on iOS
    "chrome",
    // Safari on macOS
    "safari",
    // Chrome on iOS (checked in 85 on 13 and 87 on 14)
    "__crWeb",
    "__gCrWeb",
    // Yandex Browser on iOS, macOS and Android (checked in 21.2 on iOS 14, macOS and Android)
    "yandex",
    // Yandex Browser on iOS (checked in 21.2 on 14)
    "__yb",
    "__ybro",
    // Firefox on iOS (checked in 32 on 14)
    "__firefox__",
    // Edge on iOS (checked in 46 on 14)
    "__edgeTrackingPreventionStatistics",
    "webkit",
    // Opera Touch on iOS (checked in 2.6 on 14)
    "oprt",
    // Samsung Internet on Android (checked in 11.1)
    "samsungAr",
    // UC Browser on Android (checked in 12.10 and 13.0)
    "ucweb",
    "UCShellJava",
    // Puffin on Android (checked in 9.0)
    "puffinDevice"
    // UC on iOS and Opera on Android have no specific global variables
    // Edge for Android isn't checked
  ]) {
    const l = window[a];
    l && typeof l == "object" && r.push(a);
  }
  return r.sort();
}
const v5 = -1, _5 = -2, py = /* @__PURE__ */ new Set([
  10752,
  2849,
  2884,
  2885,
  2886,
  2928,
  2929,
  2930,
  2931,
  2932,
  2960,
  2961,
  2962,
  2963,
  2964,
  2965,
  2966,
  2967,
  2968,
  2978,
  3024,
  3042,
  3088,
  3089,
  3106,
  3107,
  32773,
  32777,
  32777,
  32823,
  32824,
  32936,
  32937,
  32938,
  32939,
  32968,
  32969,
  32970,
  32971,
  3317,
  33170,
  3333,
  3379,
  3386,
  33901,
  33902,
  34016,
  34024,
  34076,
  3408,
  3410,
  3411,
  3412,
  3413,
  3414,
  3415,
  34467,
  34816,
  34817,
  34818,
  34819,
  34877,
  34921,
  34930,
  35660,
  35661,
  35724,
  35738,
  35739,
  36003,
  36004,
  36005,
  36347,
  36348,
  36349,
  37440,
  37441,
  37443,
  7936,
  7937,
  7938
  // SAMPLE_ALPHA_TO_COVERAGE (32926) and SAMPLE_COVERAGE (32928) are excluded because they trigger a console warning
  // in IE, Chrome ≤ 59 and Safari ≤ 13 and give no entropy.
]), gy = /* @__PURE__ */ new Set([
  34047,
  35723,
  36063,
  34852,
  34853,
  34854,
  34229,
  36392,
  36795,
  38449
  // MAX_VIEWS_OVR
]), yy = ["FRAGMENT_SHADER", "VERTEX_SHADER"], vy = ["LOW_FLOAT", "MEDIUM_FLOAT", "HIGH_FLOAT", "LOW_INT", "MEDIUM_INT", "HIGH_INT"], b5 = "WEBGL_debug_renderer_info", _y = "WEBGL_polygon_mode";
function by({ cache: r }) {
  var a, l, u, c, f, d;
  const m = x5(r);
  if (!m)
    return v5;
  if (!S5(m))
    return _5;
  const g = C5() ? null : m.getExtension(b5);
  return {
    version: ((a = m.getParameter(m.VERSION)) === null || a === void 0 ? void 0 : a.toString()) || "",
    vendor: ((l = m.getParameter(m.VENDOR)) === null || l === void 0 ? void 0 : l.toString()) || "",
    vendorUnmasked: g ? (u = m.getParameter(g.UNMASKED_VENDOR_WEBGL)) === null || u === void 0 ? void 0 : u.toString() : "",
    renderer: ((c = m.getParameter(m.RENDERER)) === null || c === void 0 ? void 0 : c.toString()) || "",
    rendererUnmasked: g ? (f = m.getParameter(g.UNMASKED_RENDERER_WEBGL)) === null || f === void 0 ? void 0 : f.toString() : "",
    shadingLanguageVersion: ((d = m.getParameter(m.SHADING_LANGUAGE_VERSION)) === null || d === void 0 ? void 0 : d.toString()) || ""
  };
}
function xy({ cache: r }) {
  const a = x5(r);
  if (!a)
    return v5;
  if (!S5(a))
    return _5;
  const l = a.getSupportedExtensions(), u = a.getContextAttributes(), c = [], f = [], d = [], m = [], g = [];
  if (u)
    for (const h of Object.keys(u))
      f.push(`${h}=${u[h]}`);
  const y = Zm(a);
  for (const h of y) {
    const v = a[h];
    d.push(`${h}=${v}${py.has(v) ? `=${a.getParameter(v)}` : ""}`);
  }
  if (l)
    for (const h of l) {
      if (h === b5 && C5() || h === _y && wy())
        continue;
      const v = a.getExtension(h);
      if (!v) {
        c.push(h);
        continue;
      }
      for (const b of Zm(v)) {
        const S = v[b];
        m.push(`${b}=${S}${gy.has(S) ? `=${a.getParameter(S)}` : ""}`);
      }
    }
  for (const h of yy)
    for (const v of vy) {
      const b = Cy(a, h, v);
      g.push(`${h}.${v}=${b.join(",")}`);
    }
  return m.sort(), d.sort(), {
    contextAttributes: f,
    parameters: d,
    shaderPrecisions: g,
    extensions: l,
    extensionParameters: m,
    unsupportedExtensions: c
  };
}
function x5(r) {
  if (r.webgl)
    return r.webgl.context;
  const a = document.createElement("canvas");
  let l;
  a.addEventListener("webglCreateContextError", () => l = void 0);
  for (const u of ["webgl", "experimental-webgl"]) {
    try {
      l = a.getContext(u);
    } catch {
    }
    if (l)
      break;
  }
  return r.webgl = { context: l }, l;
}
function Cy(r, a, l) {
  const u = r.getShaderPrecisionFormat(r[a], r[l]);
  return u ? [u.rangeMin, u.rangeMax, u.precision] : [];
}
function Zm(r) {
  return Object.keys(r.__proto__).filter(Sy);
}
function Sy(r) {
  return typeof r == "string" && !r.match(/[^A-Z0-9_x]/);
}
function C5() {
  return eo();
}
function wy() {
  return Br() || ia();
}
function S5(r) {
  return typeof r.getParameter == "function";
}
const Ty = {
  // READ FIRST:
  // See https://github.com/fingerprintjs/fingerprintjs/blob/master/contributing.md#how-to-add-an-entropy-source
  // to learn how entropy source works and how to make your own.
  // The sources run in this exact order.
  // The asynchronous sources are at the start to run in parallel with other sources.
  userAgentData: dy,
  fonts: Dg,
  domBlockers: wg,
  fontPreferences: Rg,
  audio: eg,
  screenFrame: iy,
  canvas: ug,
  osCpu: qg,
  languages: Vg,
  colorDepth: gg,
  deviceMemory: Cg,
  screenResolution: ly,
  hardwareConcurrency: Ng,
  timezone: oy,
  sessionStorage: uy,
  localStorage: Yg,
  indexedDB: Hg,
  openDatabase: Qg,
  cpuClass: bg,
  platform: Jg,
  plugins: Ig,
  touchSupport: sy,
  vendor: my,
  vendorFlavors: hy,
  cookiesEnabled: _g,
  colorGamut: yg,
  invertedColors: Ug,
  forcedColors: jg,
  monochrome: Zg,
  contrast: vg,
  reducedMotion: Pg,
  reducedTransparency: $g,
  hdr: Fg,
  math: Gg,
  pdfViewerEnabled: Kg,
  architecture: $7,
  applePay: I7,
  privateClickMeasurement: Wg,
  audioBaseLatency: rg,
  dateTimeLocale: xg,
  // Some sources can affect other sources (e.g. WebGL can affect canvas), so it's important to run these sources
  // after other sources.
  webGlBasics: by,
  webGlExtensions: xy
};
function zy(r) {
  return Q7(Ty, r, []);
}
function zi(r, a) {
  const l = r[0] >>> 16, u = r[0] & 65535, c = r[1] >>> 16, f = r[1] & 65535, d = a[0] >>> 16, m = a[0] & 65535, g = a[1] >>> 16, y = a[1] & 65535;
  let h = 0, v = 0, b = 0, S = 0;
  S += f + y, b += S >>> 16, S &= 65535, b += c + g, v += b >>> 16, b &= 65535, v += u + m, h += v >>> 16, v &= 65535, h += l + d, h &= 65535, r[0] = h << 16 | v, r[1] = b << 16 | S;
}
function qn(r, a) {
  const l = r[0] >>> 16, u = r[0] & 65535, c = r[1] >>> 16, f = r[1] & 65535, d = a[0] >>> 16, m = a[0] & 65535, g = a[1] >>> 16, y = a[1] & 65535;
  let h = 0, v = 0, b = 0, S = 0;
  S += f * y, b += S >>> 16, S &= 65535, b += c * y, v += b >>> 16, b &= 65535, b += f * g, v += b >>> 16, b &= 65535, v += u * y, h += v >>> 16, v &= 65535, v += c * g, h += v >>> 16, v &= 65535, v += f * m, h += v >>> 16, v &= 65535, h += l * y + u * g + c * m + f * d, h &= 65535, r[0] = h << 16 | v, r[1] = b << 16 | S;
}
function vr(r, a) {
  const l = r[0];
  a %= 64, a === 32 ? (r[0] = r[1], r[1] = l) : a < 32 ? (r[0] = l << a | r[1] >>> 32 - a, r[1] = r[1] << a | l >>> 32 - a) : (a -= 32, r[0] = r[1] << a | l >>> 32 - a, r[1] = l << a | r[1] >>> 32 - a);
}
function Tn(r, a) {
  a %= 64, a !== 0 && (a < 32 ? (r[0] = r[1] >>> 32 - a, r[1] = r[1] << a) : (r[0] = r[1] << a - 32, r[1] = 0));
}
function nt(r, a) {
  r[0] ^= a[0], r[1] ^= a[1];
}
const Ay = [4283543511, 3981806797], Ey = [3301882366, 444984403];
function Qm(r) {
  const a = [0, r[0] >>> 1];
  nt(r, a), qn(r, Ay), a[1] = r[0] >>> 1, nt(r, a), qn(r, Ey), a[1] = r[0] >>> 1, nt(r, a);
}
const Oc = [2277735313, 289559509], Lc = [1291169091, 658871167], qm = [0, 5], Ry = [0, 1390208809], By = [0, 944331445];
function My(r, a) {
  const l = w7(r);
  a = a || 0;
  const u = [0, l.length], c = u[1] % 16, f = u[1] - c, d = [0, a], m = [0, a], g = [0, 0], y = [0, 0];
  let h;
  for (h = 0; h < f; h = h + 16)
    g[0] = l[h + 4] | l[h + 5] << 8 | l[h + 6] << 16 | l[h + 7] << 24, g[1] = l[h] | l[h + 1] << 8 | l[h + 2] << 16 | l[h + 3] << 24, y[0] = l[h + 12] | l[h + 13] << 8 | l[h + 14] << 16 | l[h + 15] << 24, y[1] = l[h + 8] | l[h + 9] << 8 | l[h + 10] << 16 | l[h + 11] << 24, qn(g, Oc), vr(g, 31), qn(g, Lc), nt(d, g), vr(d, 27), zi(d, m), qn(d, qm), zi(d, Ry), qn(y, Lc), vr(y, 33), qn(y, Oc), nt(m, y), vr(m, 31), zi(m, d), qn(m, qm), zi(m, By);
  g[0] = 0, g[1] = 0, y[0] = 0, y[1] = 0;
  const v = [0, 0];
  switch (c) {
    case 15:
      v[1] = l[h + 14], Tn(v, 48), nt(y, v);
    // fallthrough
    case 14:
      v[1] = l[h + 13], Tn(v, 40), nt(y, v);
    // fallthrough
    case 13:
      v[1] = l[h + 12], Tn(v, 32), nt(y, v);
    // fallthrough
    case 12:
      v[1] = l[h + 11], Tn(v, 24), nt(y, v);
    // fallthrough
    case 11:
      v[1] = l[h + 10], Tn(v, 16), nt(y, v);
    // fallthrough
    case 10:
      v[1] = l[h + 9], Tn(v, 8), nt(y, v);
    // fallthrough
    case 9:
      v[1] = l[h + 8], nt(y, v), qn(y, Lc), vr(y, 33), qn(y, Oc), nt(m, y);
    // fallthrough
    case 8:
      v[1] = l[h + 7], Tn(v, 56), nt(g, v);
    // fallthrough
    case 7:
      v[1] = l[h + 6], Tn(v, 48), nt(g, v);
    // fallthrough
    case 6:
      v[1] = l[h + 5], Tn(v, 40), nt(g, v);
    // fallthrough
    case 5:
      v[1] = l[h + 4], Tn(v, 32), nt(g, v);
    // fallthrough
    case 4:
      v[1] = l[h + 3], Tn(v, 24), nt(g, v);
    // fallthrough
    case 3:
      v[1] = l[h + 2], Tn(v, 16), nt(g, v);
    // fallthrough
    case 2:
      v[1] = l[h + 1], Tn(v, 8), nt(g, v);
    // fallthrough
    case 1:
      v[1] = l[h], nt(g, v), qn(g, Oc), vr(g, 31), qn(g, Lc), nt(d, g);
  }
  return nt(d, u), nt(m, u), zi(d, m), zi(m, d), Qm(d), Qm(m), zi(d, m), zi(m, d), `00000000${(d[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(d[1] >>> 0).toString(16)}`.slice(-8) + `00000000${(m[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(m[1] >>> 0).toString(16)}`.slice(-8);
}
function Oy(r) {
  let a = "";
  for (const l of Object.keys(r).sort()) {
    const u = r[l], c = "error" in u ? "error" : JSON.stringify(u.value);
    a += `${a ? "|" : ""}${l.replace(/([:|\\])/g, "\\$1")}:${c}`;
  }
  return a;
}
function w5(r) {
  return JSON.stringify(r, (a, l) => l instanceof Error ? T7(l) : l, 2);
}
function T5(r) {
  return My(Oy(r));
}
function Ly(r) {
  let a;
  const l = H7(r);
  return {
    get visitorId() {
      return a === void 0 && (a = T5(this.components)), a;
    },
    set visitorId(u) {
      a = u;
    },
    confidence: l,
    components: r,
    version: d5
  };
}
function Dy(r = 50) {
  return G7(r, r * 2);
}
function jy(r, a) {
  const l = Date.now();
  return {
    async get(u) {
      const c = Date.now(), f = await r(), d = Ly(f);
      return (a || u != null && u.debug) && console.log(`Copy the text below to get the debug data:

\`\`\`
version: ${d.version}
userAgent: ${navigator.userAgent}
timeBetweenLoadAndGet: ${c - l}
visitorId: ${d.visitorId}
components: ${w5(f)}
\`\`\``), d;
    }
  };
}
function Ny() {
  if (!(window.__fpjs_d_m || Math.random() >= 1e-3))
    try {
      const r = new XMLHttpRequest();
      r.open("get", `https://m1.openfpcdn.io/fingerprintjs/v${d5}/npm-monitoring`, !0), r.send();
    } catch (r) {
      console.error(r);
    }
}
async function ky(r = {}) {
  const { delayFallback: a, debug: l, monitoring: u = !0 } = r;
  u && Ny(), await Dy(a);
  const c = zy({ cache: {}, debug: l });
  return jy(c, l);
}
var Fy = { load: ky, hashComponents: T5, componentsToDebugString: w5 };
const Ou = {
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
  typography: {
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif'
  },
  radii: {
    pill: "9999px"
  },
  shadows: {
    subtle: "0 2px 8px rgba(0, 0, 0, 0.24)",
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    glow: "0 4px 20px rgba(255, 255, 255, 0.55)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, us = {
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
function Ca() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Fu(r) {
  if (!r) return null;
  if (Ye.killTweensOf(r), Ca())
    return Ye.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: a } = us, l = Ye.timeline();
  return l.to(r, {
    scaleX: a.squashScaleX,
    scaleY: a.squashScaleY,
    y: a.squashY,
    duration: a.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(r, {
    scaleX: a.targetScaleX,
    scaleY: a.targetScaleY,
    y: a.targetY,
    duration: a.reboundDuration,
    ease: a.ease,
    transformOrigin: "center center"
  }), l;
}
function Hu(r) {
  if (!r) return null;
  if (Ye.killTweensOf(r), Ca())
    return Ye.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: a } = us;
  return Ye.to(r, {
    scaleX: a.scaleX,
    scaleY: a.scaleY,
    y: a.y,
    duration: a.duration,
    ease: a.ease,
    transformOrigin: "center center"
  });
}
function Xc(r, a = !1) {
  if (!r) return null;
  if (Ye.killTweensOf(r), Ca())
    return Ye.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: l, hover: u } = us, c = a ? u.targetScaleX : 1, f = a ? u.targetScaleY : 1, d = a ? u.targetY : 0, m = Ye.timeline();
  return m.to(r, {
    scaleX: l.squashScaleX,
    scaleY: l.squashScaleY,
    y: l.squashY,
    duration: l.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(r, {
    scaleX: c,
    scaleY: f,
    y: d,
    duration: l.reboundDuration,
    ease: l.ease,
    transformOrigin: "center center"
  }), m;
}
function Uu(r) {
  if (!r) return null;
  if (Ye.killTweensOf(r), Ca())
    return Ye.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: a } = us;
  return Ye.to(r, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: a.duration,
    ease: a.ease,
    transformOrigin: "center center"
  });
}
const Dc = Y.forwardRef(function({
  variant: a = "primary",
  size: l = "fat",
  label: u,
  children: c,
  onClick: f,
  className: d,
  style: m,
  disabled: g = !1,
  ariaLabel: y,
  leadingIcon: h,
  trailingIcon: v,
  selected: b = !1,
  onMouseEnter: S,
  onMouseLeave: z
}, C) {
  const [E, k] = Y.useState(!1), [U, V] = Y.useState(!1), [K, L] = Y.useState(!1), Z = Y.useRef(null), F = Y.useRef(b), D = Y.useCallback(
    (I) => {
      Z.current = I, typeof C == "function" ? C(I) : C && (C.current = I);
    },
    [C]
  );
  Y.useEffect(() => {
    const I = F.current;
    F.current = b, !(g || !Z.current) && (b && !I ? Fu(Z.current) : !b && I && !E && Uu(Z.current));
  }, [b, g, E]), Y.useEffect(() => () => {
    Z.current && Ye.killTweensOf(Z.current);
  }, []);
  const G = {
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
  }, $ = G[l] ?? G.fat, { palette: te, shadows: le } = Ou, re = b || E || U;
  let pe = te.primary, he = te.secondary, j = "1px solid rgba(255, 255, 255, 0.16)", X = `0 3px 12px ${te.primaryGlow}, ${le.insetBevel}`;
  a === "primary" ? g ? (pe = "rgba(56, 88, 233, 0.3)", he = "rgba(255, 255, 255, 0.5)", j = "1px solid rgba(255, 255, 255, 0.08)", X = "none") : re ? (pe = te.secondary, he = te.textPrimary, X = `${le.glow}, ${le.insetBevel}`) : pe = `linear-gradient(180deg, ${te.primaryHover} 0%, ${te.primary} 100%)` : a === "secondary" ? (he = te.textPrimary, pe = re ? te.secondaryHover : te.secondary, j = `1px solid ${te.borderLight}`, X = re ? le.glow : le.subtle) : a === "frosted" ? (pe = re ? "rgba(255, 255, 255, 0.24)" : te.surfaceFrosted, j = `1px solid ${te.border}`, X = le.elevated) : a === "outline" && (pe = re ? te.secondary : "transparent", he = re ? te.textPrimary : te.secondary, j = `2px solid ${te.primary}`, X = "none"), K && !g && (X = `${X ? `${X}, ` : ""}0 0 0 4px ${Ou.palette.focusRing}`);
  const ee = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: $.minHeight,
    padding: $.padding,
    borderRadius: Ou.radii.pill,
    fontFamily: Ou.typography.headlineFontFamily,
    fontSize: $.fontSize,
    fontWeight: $.fontWeight,
    letterSpacing: $.letterSpacing,
    lineHeight: 1.2,
    color: g && a !== "primary" ? "rgba(0, 0, 0, 0.35)" : he,
    background: pe,
    border: j,
    boxShadow: X,
    transformOrigin: "center center",
    willChange: "transform",
    gap: $.gap,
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
    ...m
  };
  return /* @__PURE__ */ x.jsxs(
    "button",
    {
      ref: D,
      type: "button",
      className: `modern-flash-theme-apple-button ${d ?? ""}`.trim(),
      style: ee,
      onClick: () => {
        g || (Xc(Z.current, E || b), f == null || f());
      },
      onMouseEnter: (I) => {
        g || (k(!0), Fu(Z.current)), S == null || S(I);
      },
      onMouseLeave: (I) => {
        k(!1), V(!1), !g && !b && Uu(Z.current), z == null || z(I);
      },
      onMouseDown: () => {
        g || (V(!0), Hu(Z.current));
      },
      onMouseUp: () => {
        g || V(!1);
      },
      onKeyDown: (I) => {
        !g && (I.key === "Enter" || I.key === " ") && (V(!0), Hu(Z.current));
      },
      onKeyUp: (I) => {
        !g && (I.key === "Enter" || I.key === " ") && V(!1);
      },
      onFocus: (I) => L(!0),
      onBlur: () => L(!1),
      disabled: g,
      role: b !== void 0 ? "menuitem" : void 0,
      "aria-selected": b,
      "aria-label": y ?? (typeof u == "string" ? u : void 0),
      children: [
        h && /* @__PURE__ */ x.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: h }),
        /* @__PURE__ */ x.jsx(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: u ?? c
          }
        ),
        v && /* @__PURE__ */ x.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: v })
      ]
    }
  );
}), z5 = {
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
}, Au = Object.fromEntries(
  z5.sounds.map((r) => [r.id, r])
);
let Vt = null, Vu = null, Lu = !0;
function Hy() {
  if (typeof window > "u") return null;
  if (!Vt) {
    const r = window.AudioContext || window.webkitAudioContext;
    if (r) {
      Vt = new r();
      const a = Vt.createDynamicsCompressor();
      a.threshold.setValueAtTime(-10, Vt.currentTime), a.knee.setValueAtTime(8, Vt.currentTime), a.ratio.setValueAtTime(4, Vt.currentTime), a.attack.setValueAtTime(3e-3, Vt.currentTime), a.release.setValueAtTime(0.2, Vt.currentTime), a.connect(Vt.destination), Vu = Vt.createGain(), Vu.gain.setValueAtTime(Lu ? 0 : 0.8, Vt.currentTime), Vu.connect(a);
    }
  }
  return Vt && Vt.state === "suspended" && Vt.resume().catch(() => {
  }), Vt;
}
function Km(r) {
  return Lu = r, Vu && Vt && Vu.gain.setValueAtTime(Lu ? 0 : 0.8, Vt.currentTime), Lu || Hy(), Lu;
}
const Jm = "modern_flash_sound_muted";
class Uy {
  constructor() {
    Zn(this, "audioCtx", null);
    Zn(this, "masterGain", null);
    Zn(this, "compressor", null);
    Zn(this, "bufferCache", /* @__PURE__ */ new Map());
    Zn(this, "pendingFetches", /* @__PURE__ */ new Map());
    Zn(this, "activeInstances", /* @__PURE__ */ new Set());
    Zn(this, "categoryGains", /* @__PURE__ */ new Map());
    Zn(this, "masterVolume", 0.8);
    Zn(this, "basePath", "");
    Zn(this, "muted", !1);
    Zn(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(Jm) === "true" && (this.muted = !0, Km(!0));
      } catch {
      }
      const a = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", a), window.removeEventListener("keydown", a);
      };
      window.addEventListener("pointerdown", a, { once: !0 }), window.addEventListener("keydown", a, { once: !0 }), window.addEventListener("modern-flash:mute-change", (l) => {
        const u = l.detail;
        typeof (u == null ? void 0 : u.muted) == "boolean" && u.muted !== this.muted && this.setMuted(u.muted);
      });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(a) {
    this.basePath = a.endsWith("/") ? a.slice(0, -1) : a;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const a = window.AudioContext || window.webkitAudioContext;
      if (a) {
        this.audioCtx = new a(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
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
  getCategoryGain(a) {
    const l = this.getAudioContext();
    if (!l || !this.masterGain) return null;
    if (!this.categoryGains.has(a)) {
      const u = l.createGain();
      u.gain.setValueAtTime(1, l.currentTime), u.connect(this.masterGain), this.categoryGains.set(a, u);
    }
    return this.categoryGains.get(a) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(a) {
    const l = Au[a];
    if (!l)
      return console.warn(`[Modern Flash Sound] Sound id "${a}" not found in catalog.`), null;
    if (this.bufferCache.has(l.path))
      return this.bufferCache.get(l.path);
    if (this.pendingFetches.has(l.path))
      return this.pendingFetches.get(l.path);
    const u = (async () => {
      try {
        const c = this.getAudioContext();
        if (!c) return null;
        const f = this.basePath ? `${this.basePath}${l.path}` : l.path, d = await fetch(f);
        if (!d.ok)
          throw new Error(`HTTP ${d.status} loading ${f}`);
        const m = await d.arrayBuffer(), g = await c.decodeAudioData(m);
        return this.bufferCache.set(l.path, g), g;
      } catch (c) {
        return console.warn(`[Modern Flash Sound] Failed to load "${l.path}":`, c), null;
      } finally {
        this.pendingFetches.delete(l.path);
      }
    })();
    return this.pendingFetches.set(l.path, u), u;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(a) {
    const l = Object.keys(Au).filter(
      (u) => Au[u].category === a
    );
    await Promise.all(l.map((u) => this.loadSound(u)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(a, l = {}) {
    const u = this.getAudioContext();
    if (!u || this.isMuted()) return null;
    const c = await this.loadSound(a);
    if (!c) return null;
    const f = Au[a], d = this.getCategoryGain(f.category);
    if (!d) return null;
    const m = u.currentTime, g = u.createBufferSource();
    g.buffer = c, g.loop = l.loop ?? !1, l.playbackRate !== void 0 && g.playbackRate.setValueAtTime(l.playbackRate, m);
    const y = u.createGain(), h = Math.max(0, Math.min(1, l.volume ?? 1));
    y.gain.setValueAtTime(h, m);
    let v;
    l.pan !== void 0 && typeof u.createStereoPanner == "function" ? (v = u.createStereoPanner(), v.pan.setValueAtTime(Math.max(-1, Math.min(1, l.pan)), m), g.connect(y), y.connect(v), v.connect(d)) : (g.connect(y), y.connect(d));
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
      var S;
      this.activeInstances.delete(b), (S = l.onEnded) == null || S.call(l);
    }, this.activeInstances.add(b), g.start(m, Math.max(0, l.offset ?? 0)), b;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const a of Array.from(this.activeInstances))
      a.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(a) {
    this.masterVolume = Math.max(0, Math.min(1, a)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(a) {
    if (this.muted = a, Km(a), typeof window < "u")
      try {
        window.localStorage.setItem(Jm, String(a));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(a ? 0 : this.masterVolume, this.audioCtx.currentTime), a || this.getAudioContext(), this.muteListeners.forEach((l) => l(a)), a;
  }
  subscribeMuteChange(a) {
    return this.muteListeners.add(a), () => {
      this.muteListeners.delete(a);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const a = !this.isMuted();
    return this.setMuted(a);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(a, l) {
    const u = this.getCategoryGain(a);
    u && this.audioCtx && u.gain.setValueAtTime(Math.max(0, Math.min(1, l)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return z5;
  }
  getCatalog() {
    return Au;
  }
}
const Vy = new Uy();
function Im(r, a) {
  return Vy.play(r, a);
}
var Yy = gh(), tf = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var Wm;
function Gy() {
  return Wm || (Wm = 1, (function(r) {
    (function() {
      var a = {}.hasOwnProperty;
      function l() {
        for (var f = "", d = 0; d < arguments.length; d++) {
          var m = arguments[d];
          m && (f = c(f, u(m)));
        }
        return f;
      }
      function u(f) {
        if (typeof f == "string" || typeof f == "number")
          return f;
        if (typeof f != "object")
          return "";
        if (Array.isArray(f))
          return l.apply(null, f);
        if (f.toString !== Object.prototype.toString && !f.toString.toString().includes("[native code]"))
          return f.toString();
        var d = "";
        for (var m in f)
          a.call(f, m) && f[m] && (d = c(d, m));
        return d;
      }
      function c(f, d) {
        return d ? f ? f + " " + d : f + d : f;
      }
      r.exports ? (l.default = l, r.exports = l) : window.classNames = l;
    })();
  })(tf)), tf.exports;
}
var Xy = Gy();
const A5 = /* @__PURE__ */ wf(Xy);
var jc = { exports: {} }, Nc = { exports: {} }, nf, Pm;
function Zy() {
  if (Pm) return nf;
  Pm = 1;
  var r = 1e3, a = r * 60, l = a * 60, u = l * 24, c = u * 365.25;
  nf = function(y, h) {
    h = h || {};
    var v = typeof y;
    if (v === "string" && y.length > 0)
      return f(y);
    if (v === "number" && isNaN(y) === !1)
      return h.long ? m(y) : d(y);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(y)
    );
  };
  function f(y) {
    if (y = String(y), !(y.length > 100)) {
      var h = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        y
      );
      if (h) {
        var v = parseFloat(h[1]), b = (h[2] || "ms").toLowerCase();
        switch (b) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return v * c;
          case "days":
          case "day":
          case "d":
            return v * u;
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
            return v * a;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return v * r;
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
    return y >= u ? Math.round(y / u) + "d" : y >= l ? Math.round(y / l) + "h" : y >= a ? Math.round(y / a) + "m" : y >= r ? Math.round(y / r) + "s" : y + "ms";
  }
  function m(y) {
    return g(y, u, "day") || g(y, l, "hour") || g(y, a, "minute") || g(y, r, "second") || y + " ms";
  }
  function g(y, h, v) {
    if (!(y < h))
      return y < h * 1.5 ? Math.floor(y / h) + " " + v : Math.ceil(y / h) + " " + v + "s";
  }
  return nf;
}
var $m;
function Qy() {
  return $m || ($m = 1, (function(r, a) {
    a = r.exports = c.debug = c.default = c, a.coerce = g, a.disable = d, a.enable = f, a.enabled = m, a.humanize = Zy(), a.names = [], a.skips = [], a.formatters = {};
    var l;
    function u(y) {
      var h = 0, v;
      for (v in y)
        h = (h << 5) - h + y.charCodeAt(v), h |= 0;
      return a.colors[Math.abs(h) % a.colors.length];
    }
    function c(y) {
      function h() {
        if (h.enabled) {
          var v = h, b = +/* @__PURE__ */ new Date(), S = b - (l || b);
          v.diff = S, v.prev = l, v.curr = b, l = b;
          for (var z = new Array(arguments.length), C = 0; C < z.length; C++)
            z[C] = arguments[C];
          z[0] = a.coerce(z[0]), typeof z[0] != "string" && z.unshift("%O");
          var E = 0;
          z[0] = z[0].replace(/%([a-zA-Z%])/g, function(U, V) {
            if (U === "%%") return U;
            E++;
            var K = a.formatters[V];
            if (typeof K == "function") {
              var L = z[E];
              U = K.call(v, L), z.splice(E, 1), E--;
            }
            return U;
          }), a.formatArgs.call(v, z);
          var k = h.log || a.log || console.log.bind(console);
          k.apply(v, z);
        }
      }
      return h.namespace = y, h.enabled = a.enabled(y), h.useColors = a.useColors(), h.color = u(y), typeof a.init == "function" && a.init(h), h;
    }
    function f(y) {
      a.save(y), a.names = [], a.skips = [];
      for (var h = (typeof y == "string" ? y : "").split(/[\s,]+/), v = h.length, b = 0; b < v; b++)
        h[b] && (y = h[b].replace(/\*/g, ".*?"), y[0] === "-" ? a.skips.push(new RegExp("^" + y.substr(1) + "$")) : a.names.push(new RegExp("^" + y + "$")));
    }
    function d() {
      a.enable("");
    }
    function m(y) {
      var h, v;
      for (h = 0, v = a.skips.length; h < v; h++)
        if (a.skips[h].test(y))
          return !1;
      for (h = 0, v = a.names.length; h < v; h++)
        if (a.names[h].test(y))
          return !0;
      return !1;
    }
    function g(y) {
      return y instanceof Error ? y.stack || y.message : y;
    }
  })(Nc, Nc.exports)), Nc.exports;
}
var eh;
function qy() {
  return eh || (eh = 1, (function(r, a) {
    a = r.exports = Qy(), a.log = c, a.formatArgs = u, a.save = f, a.load = d, a.useColors = l, a.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : m(), a.colors = [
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
    a.formatters.j = function(g) {
      try {
        return JSON.stringify(g);
      } catch (y) {
        return "[UnexpectedJSONParseError]: " + y.message;
      }
    };
    function u(g) {
      var y = this.useColors;
      if (g[0] = (y ? "%c" : "") + this.namespace + (y ? " %c" : " ") + g[0] + (y ? "%c " : " ") + "+" + a.humanize(this.diff), !!y) {
        var h = "color: " + this.color;
        g.splice(1, 0, h, "color: inherit");
        var v = 0, b = 0;
        g[0].replace(/%[a-zA-Z%]/g, function(S) {
          S !== "%%" && (v++, S === "%c" && (b = v));
        }), g.splice(b, 0, h);
      }
    }
    function c() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function f(g) {
      try {
        g == null ? a.storage.removeItem("debug") : a.storage.debug = g;
      } catch {
      }
    }
    function d() {
      var g;
      try {
        g = a.storage.debug;
      } catch {
      }
      return !g && typeof process < "u" && "env" in process && (g = process.env.DEBUG), g;
    }
    a.enable(d());
    function m() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(jc, jc.exports)), jc.exports;
}
var af, th;
function Ky() {
  if (th) return af;
  th = 1;
  var r = qy()("jsonp");
  af = u;
  var a = 0;
  function l() {
  }
  function u(c, f, d) {
    typeof f == "function" && (d = f, f = {}), f || (f = {});
    var m = f.prefix || "__jp", g = f.name || m + a++, y = f.param || "callback", h = f.timeout != null ? f.timeout : 6e4, v = encodeURIComponent, b = document.getElementsByTagName("script")[0] || document.head, S, z;
    h && (z = setTimeout(function() {
      C(), d && d(new Error("Timeout"));
    }, h));
    function C() {
      S.parentNode && S.parentNode.removeChild(S), window[g] = l, z && clearTimeout(z);
    }
    function E() {
      window[g] && C();
    }
    return window[g] = function(k) {
      r("jsonp got", k), C(), d && d(null, k);
    }, c += (~c.indexOf("?") ? "&" : "?") + y + "=" + v(g), c = c.replace("?&", "?"), r('jsonp req "%s"', c), S = document.createElement("script"), S.src = c, b.parentNode.insertBefore(S, b), E;
  }
  return af;
}
var Jy = Ky();
const xl = /* @__PURE__ */ wf(Jy);
var Iy = Object.defineProperty, Wy = Object.defineProperties, Py = Object.getOwnPropertyDescriptors, ts = Object.getOwnPropertySymbols, E5 = Object.prototype.hasOwnProperty, R5 = Object.prototype.propertyIsEnumerable, nh = (r, a, l) => a in r ? Iy(r, a, { enumerable: !0, configurable: !0, writable: !0, value: l }) : r[a] = l, me = (r, a) => {
  for (var l in a || (a = {}))
    E5.call(a, l) && nh(r, l, a[l]);
  if (ts)
    for (var l of ts(a))
      R5.call(a, l) && nh(r, l, a[l]);
  return r;
}, ve = (r, a) => Wy(r, Py(a)), Ke = (r, a) => {
  var l = {};
  for (var u in r)
    E5.call(r, u) && a.indexOf(u) < 0 && (l[u] = r[u]);
  if (r != null && ts)
    for (var u of ts(r))
      a.indexOf(u) < 0 && R5.call(r, u) && (l[u] = r[u]);
  return l;
};
function $y(r, a) {
  return Y.Children.map(r, (l) => !Y.isValidElement(l) || l.props.fill !== void 0 ? l : Y.cloneElement(l, { fill: a }));
}
function pt(r) {
  var a = r, {
    bgStyle: l = {},
    borderRadius: u = 0,
    children: c,
    color: f,
    iconFillColor: d = "white",
    round: m = !1,
    size: g = 64
  } = a, y = Ke(a, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const h = $y(c, d);
  return /* @__PURE__ */ x.jsxs("svg", ve(me({ viewBox: "0 0 64 64", width: g, height: g }, y), { children: [
    m ? /* @__PURE__ */ x.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: l }) : /* @__PURE__ */ x.jsx(
      "rect",
      {
        width: "64",
        height: "64",
        rx: u,
        ry: u,
        fill: f,
        style: l
      }
    ),
    h
  ] }));
}
function ev(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#1185FE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class tv extends Error {
  constructor(a) {
    super(a), this.name = "AssertionError";
  }
}
function et(r, a) {
  if (!r)
    throw new tv(a);
}
function Je(r) {
  const a = Object.entries(r).filter(([, l]) => l != null).map(([l, u]) => `${encodeURIComponent(l)}=${encodeURIComponent(String(u))}`);
  return a.length > 0 ? `?${a.join("&")}` : "";
}
const nv = {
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
}, av = (r) => !!r && (typeof r == "object" || typeof r == "function") && "then" in r && typeof r.then == "function", iv = (r, a) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - r / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - a / 2
}), lv = (r, a) => ({
  top: (window.screen.height - a) / 2,
  left: (window.screen.width - r) / 2
});
function rv(r) {
  var a;
  const l = Y.Children.toArray(r);
  if (l.length !== 1)
    return;
  const [u] = l;
  if (Y.isValidElement(u))
    return u.props.round ? "50%" : (a = u.props.borderRadius) != null ? a : 0;
}
function B5(r) {
  return Y.Children.toArray(r).some((a) => typeof a == "string" ? a.trim().length > 0 : typeof a == "number" ? !0 : Y.isValidElement(a) ? B5(a.props.children) : !1);
}
function uv(r, a, l) {
  var u = a, { height: c, width: f } = u, d = Ke(u, ["height", "width"]);
  const m = me({
    height: c,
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
    r,
    "",
    Object.keys(m).map((y) => `${y}=${m[y]}`).join(", ")
  );
  if (l) {
    const y = window.setInterval(() => {
      try {
        (g === null || g.closed) && (window.clearInterval(y), l(g));
      } catch (h) {
        console.error(h);
      }
    }, 1e3);
  }
  return g;
}
function it(r) {
  var a = r, {
    "aria-label": l,
    "aria-labelledby": u,
    beforeOnClick: c,
    children: f,
    className: d,
    disabled: m,
    disabledStyle: g = { opacity: 0.6 },
    forwardedRef: y,
    htmlTitle: h,
    networkLink: v,
    networkName: b,
    onClick: S,
    onShareWindowClose: z,
    openShareDialogOnClick: C = !0,
    opts: E,
    resetButtonStyle: k = !0,
    style: U,
    title: V,
    type: K = "button",
    url: L,
    windowHeight: Z = 400,
    windowPosition: F = "windowCenter",
    windowWidth: D = 550
  } = a, G = Ke(a, [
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
  const $ = rv(f), te = !l && !u && !B5(f) ? nv[b] : void 0, le = async (he) => {
    if (m)
      return;
    const j = v(L, E);
    if (he.preventDefault(), c) {
      const X = c();
      av(X) && await X;
    }
    if (C) {
      const X = me({
        height: Z,
        width: D
      }, F === "windowCenter" ? iv(D, Z) : lv(D, Z));
      uv(j, X, z);
    }
    S && S(he, j);
  }, re = A5(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!m,
      disabled: !!m
    },
    d
  ), pe = me(me(k ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: $,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, U), m && g);
  return /* @__PURE__ */ x.jsx(
    "button",
    ve(me({}, G), {
      "aria-label": l || te,
      "aria-labelledby": u,
      className: re,
      disabled: m,
      onClick: le,
      ref: y,
      style: pe,
      title: h,
      type: K,
      children: f
    })
  );
}
function ov(r, { title: a, separator: l }) {
  return et(r, "bluesky.url"), "https://bsky.app/intent/compose" + Je({
    text: a ? a + l + r : r
  });
}
const M5 = Y.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = Ke(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "bluesky",
        networkLink: ov,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
M5.displayName = "BlueskyShareButton";
function cv(r, { subject: a, body: l, separator: u }) {
  return "mailto:" + Je({ subject: a, body: l ? l + u + r : r });
}
const sv = Y.forwardRef(
  (r, a) => {
    var l = r, { body: u, separator: c, subject: f } = l, d = Ke(l, ["body", "separator", "subject"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, d), {
        forwardedRef: a,
        networkName: "email",
        networkLink: cv,
        onClick: (m, g) => {
          window.location.href = g;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: f,
          body: u,
          separator: c || " "
        }
      })
    );
  }
);
sv.displayName = "EmailShareButton";
function fv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#0866FF" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function dv(r, { appId: a, redirectUri: l, to: u }) {
  return "https://www.facebook.com/dialog/send" + Je({
    link: r,
    redirect_uri: l || r,
    app_id: a,
    to: u
  });
}
const mv = Y.forwardRef((r, a) => {
  var l = r, { appId: u, redirectUri: c, to: f } = l, d = Ke(l, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ x.jsx(
    it,
    ve(me({}, d), {
      forwardedRef: a,
      networkName: "facebookmessenger",
      networkLink: dv,
      opts: {
        appId: u,
        redirectUri: c,
        to: f
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
mv.displayName = "FacebookMessengerShareButton";
function hv(r, { hashtag: a }) {
  return et(r, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + Je({ u: r, hashtag: a });
}
const O5 = Y.forwardRef(
  (r, a) => {
    var l = r, { hashtag: u } = l, c = Ke(l, ["hashtag"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "facebook",
        networkLink: hv,
        opts: { hashtag: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
O5.displayName = "FacebookShareButton";
function pv() {
  const r = Y.useRef(!1);
  return Y.useEffect(() => (r.current = !0, () => {
    r.current = !1;
  }), []), Y.useCallback(() => r.current, []);
}
function gv(r) {
  var a = r, {
    children: l = (b) => b,
    className: u,
    getCount: c,
    url: f
  } = a, d = Ke(a, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const m = pv(), [g, y] = Y.useState(void 0), [h, v] = Y.useState(!1);
  return Y.useEffect(() => {
    v(!0), c(f, (b) => {
      m() && (y(b), v(!1));
    });
  }, [f]), /* @__PURE__ */ x.jsx("span", ve(me({ className: A5("react-share__ShareCount", u) }, d), { children: !h && g !== void 0 && l(g) }));
}
function Cl(r) {
  const a = (l) => /* @__PURE__ */ x.jsx(gv, me({ getCount: r }, l));
  return a.displayName = `ShareCount(${r.name})`, a;
}
function yv(r, a) {
  const l = `https://graph.facebook.com/?id=${r}&fields=og_object{engagement}`;
  xl(l, (u, c) => {
    a(
      !u && c && c.og_object && c.og_object.engagement ? c.og_object.engagement.count : void 0
    );
  });
}
Cl(yv);
function vv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#00A4DE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function _v(r, { title: a }) {
  return et(r, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${r}&title=${a}`;
}
const L5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "hatena",
        networkLink: _v,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
L5.displayName = "HatenaShareButton";
function bv(r, a) {
  xl(
    "https://bookmark.hatenaapis.com/count/entry" + Je({
      url: r
    }),
    (u, c) => {
      a(c ?? void 0);
    }
  );
}
Cl(bv);
function xv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#1F1F1F" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function Cv(r, { title: a, description: l }) {
  return et(r, "instapaper.url"), "http://www.instapaper.com/hello2" + Je({
    url: r,
    title: a,
    description: l
  });
}
const D5 = Y.forwardRef(
  (r, a) => {
    var l = r, { description: u, title: c } = l, f = Ke(l, ["description", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "instapaper",
        networkLink: Cv,
        opts: {
          title: c,
          description: u
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
D5.displayName = "InstapaperShareButton";
function Sv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#06C755" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function wv(r, { title: a }) {
  return et(r, "line.url"), "https://social-plugins.line.me/lineit/share" + Je({
    url: r,
    text: a
  });
}
const j5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "line",
        networkLink: wv,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
j5.displayName = "LineShareButton";
function Tv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#0077B5" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function zv(r, { title: a, summary: l, source: u }) {
  return et(r, "linkedin.url"), "https://linkedin.com/shareArticle" + Je({ url: r, mini: "true", title: a, summary: l, source: u });
}
const N5 = Y.forwardRef(
  (r, a) => {
    var l = r, { source: u, summary: c, title: f } = l, d = Ke(l, ["source", "summary", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, d), {
        forwardedRef: a,
        networkName: "linkedin",
        networkLink: zv,
        opts: { title: f, summary: c, source: u },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
N5.displayName = "LinkedinShareButton";
function Av(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#00B0EA" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function Ev(r, { title: a, description: l }) {
  return et(r, "livejournal.url"), "https://www.livejournal.com/update.bml" + Je({
    subject: a,
    event: l
  });
}
const k5 = Y.forwardRef(
  (r, a) => {
    var l = r, { description: u, title: c } = l, f = Ke(l, ["description", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "livejournal",
        networkLink: Ev,
        opts: {
          title: c,
          description: u
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
k5.displayName = "LivejournalShareButton";
function Rv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#005FF9" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function Bv(r, { title: a, description: l, imageUrl: u }) {
  return et(r, "mailru.url"), "https://connect.mail.ru/share" + Je({
    url: r,
    title: a,
    description: l,
    image_url: u
  });
}
const F5 = Y.forwardRef(
  (r, a) => {
    var l = r, { description: u, imageUrl: c, title: f } = l, d = Ke(l, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, d), {
        forwardedRef: a,
        networkName: "mailru",
        networkLink: Bv,
        opts: {
          title: f,
          description: u,
          imageUrl: c
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
F5.displayName = "MailruShareButton";
function Mv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#FF7700" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function Ov(r, { title: a, description: l, image: u }) {
  return et(r, "ok.url"), "https://connect.ok.ru/offer" + Je({
    url: r,
    title: a,
    description: l,
    imageUrl: u
  });
}
const H5 = Y.forwardRef(
  (r, a) => {
    var l = r, { description: u, image: c, title: f } = l, d = Ke(l, ["description", "image", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, d), {
        forwardedRef: a,
        networkName: "ok",
        networkLink: Ov,
        opts: {
          title: f,
          description: u,
          image: c
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
H5.displayName = "OKShareButton";
function Lv(r, a) {
  window.OK || (window.OK = {
    Share: {
      count: function(f, d) {
        var m, g;
        (g = (m = window.OK.callbacks)[f]) == null || g.call(m, d);
      }
    },
    callbacks: []
  });
  const l = "https://connect.ok.ru/dk", u = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(c, f) {
      var d, m;
      const g = c === "" ? 0 : parseInt(c.replace("react-share-", ""), 10);
      (m = (d = window.OK.callbacks)[g]) == null || m.call(d, f === "" ? void 0 : parseInt(f, 10));
    }
  }, window.OK.callbacks.push(a), xl(
    l + Je({
      "st.cmd": "extLike",
      uid: `react-share-${u}`,
      ref: r
    })
  );
}
Cl(Lv);
function Dv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#E60023" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function jv(r, { media: a, description: l, pinId: u }) {
  return u ? `https://pinterest.com/pin/${u}/repin/x/` : (et(r, "pinterest.url"), et(a, "pinterest.media"), "https://pinterest.com/pin/create/button/" + Je({
    url: r,
    media: a,
    description: l
  }));
}
const U5 = Y.forwardRef(
  (r, a) => {
    var l = r, { description: u, media: c, pinId: f } = l, d = Ke(l, ["description", "media", "pinId"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, d), {
        forwardedRef: a,
        networkName: "pinterest",
        networkLink: jv,
        opts: {
          media: c,
          description: u,
          pinId: f
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
U5.displayName = "PinterestShareButton";
function Nv(r, a) {
  xl(
    "https://api.pinterest.com/v1/urls/count.json" + Je({
      url: r
    }),
    (u, c) => {
      a(c ? c.count : void 0);
    }
  );
}
Cl(Nv);
function kv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#EF3F56" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Fv(r, { title: a }) {
  return et(r, "pocket.url"), "https://getpocket.com/save" + Je({
    url: r,
    title: a
  });
}
const V5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "pocket",
        networkLink: Fv,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
V5.displayName = "PocketShareButton";
function Hv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#FF4500" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function Uv(r, { title: a }) {
  return et(r, "reddit.url"), "https://www.reddit.com/submit" + Je({
    url: r,
    title: a
  });
}
const Y5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "reddit",
        networkLink: Uv,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Y5.displayName = "RedditShareButton";
function Vv(r, { title: a }) {
  return et(r, "gab.url"), "https://gab.com/compose" + Je({
    url: r,
    text: a
  });
}
const G5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "gab",
        networkLink: Vv,
        opts: { title: u },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
G5.displayName = "GabShareButton";
function Yv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#00d178" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Gv(r, a) {
  const l = `https://www.reddit.com/api/info.json?limit=1&url=${r}`;
  xl(l, { param: "jsonp" }, (u, c) => {
    a(
      !u && c && c.data && c.data.children.length > 0 && c.data.children[0].data.score ? c.data.children[0].data.score : void 0
    );
  });
}
Cl(Gv);
function Xv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#26A5E4" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function Zv(r, { title: a }) {
  return et(r, "telegram.url"), "https://telegram.me/share/url" + Je({
    url: r,
    text: a
  });
}
const X5 = Y.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = Ke(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, c), {
        forwardedRef: a,
        networkName: "telegram",
        networkLink: Zv,
        opts: { title: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
X5.displayName = "TelegramShareButton";
function Qv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#000000" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function qv(r, { title: a }) {
  return et(r, "threads.url"), "https://threads.net/intent/post" + Je({
    url: r,
    text: a
  });
}
const Z5 = Y.forwardRef(
  (r, a) => {
    var l = r, { hashtags: u, related: c, title: f, via: d } = l, m = Ke(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, m), {
        forwardedRef: a,
        networkName: "threads",
        networkLink: qv,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Z5.displayName = "ThreadsShareButton";
function Kv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#36465D" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function Jv(r, {
  title: a,
  caption: l,
  tags: u,
  posttype: c
}) {
  return et(r, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + Je({
    canonicalUrl: r,
    title: a,
    caption: l,
    tags: u,
    posttype: c
  });
}
const Q5 = Y.forwardRef(
  (r, a) => {
    var l = r, { caption: u, posttype: c, tags: f, title: d } = l, m = Ke(l, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, m), {
        forwardedRef: a,
        networkName: "tumblr",
        networkLink: Jv,
        opts: {
          title: d,
          tags: (f || []).join(","),
          caption: u,
          posttype: c || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Q5.displayName = "TumblrShareButton";
function Iv(r, a) {
  return xl(
    "https://api.tumblr.com/v2/share/stats" + Je({
      url: r
    }),
    (u, c) => {
      a(!u && c && c.response ? c.response.note_count : void 0);
    }
  );
}
Cl(Iv);
function Wv(r, {
  title: a,
  via: l,
  hashtags: u = [],
  related: c = []
}) {
  return et(r, "x.url"), et(Array.isArray(u), "x.hashtags is not an array"), et(Array.isArray(c), "x.related is not an array"), "https://twitter.com/intent/tweet" + Je({
    url: r,
    text: a,
    via: l,
    hashtags: u.length > 0 ? u.join(",") : void 0,
    related: c.length > 0 ? c.join(",") : void 0
  });
}
const q5 = Y.forwardRef(
  (r, a) => {
    var l = r, { hashtags: u, related: c, title: f, via: d } = l, m = Ke(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, m), {
        forwardedRef: a,
        networkName: "twitter",
        networkLink: Wv,
        opts: {
          hashtags: u,
          title: f,
          via: d,
          related: c
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
q5.displayName = "XShareButton";
const K5 = Y.forwardRef((r, a) => /* @__PURE__ */ x.jsx(q5, ve(me({}, r), { ref: a })));
K5.displayName = "TwitterShareButton";
function Pv(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#7360F2" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function $v(r, { title: a, separator: l }) {
  return et(r, "viber.url"), "viber://forward" + Je({
    text: a ? a + l + r : r
  });
}
const J5 = Y.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = Ke(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "viber",
        networkLink: $v,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
J5.displayName = "ViberShareButton";
function e_(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#0077FF" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function t_(r, { title: a, image: l, noParse: u, noVkLinks: c }) {
  return et(r, "vk.url"), "https://vk.com/share.php" + Je({
    url: r,
    title: a,
    image: l,
    noparse: u ? 1 : 0,
    no_vk_links: c ? 1 : 0
  });
}
const I5 = Y.forwardRef(
  (r, a) => {
    var l = r, { image: u, noParse: c, noVkLinks: f, title: d } = l, m = Ke(l, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, m), {
        forwardedRef: a,
        networkName: "vk",
        networkLink: t_,
        opts: {
          title: d,
          image: u,
          noParse: c,
          noVkLinks: f
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
I5.displayName = "VKShareButton";
function n_(r, a) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (c, f) => {
      var d, m;
      return (m = (d = window.VK.callbacks) == null ? void 0 : d[c]) == null ? void 0 : m.call(d, f);
    }
  }, window.VK.callbacks = [];
  const l = "https://vk.com/share.php", u = window.VK.callbacks.length;
  return window.VK.callbacks.push(a), xl(
    l + Je({
      act: "count",
      index: u,
      url: r
    })
  );
}
Cl(n_);
function a_(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#E6162D" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function i_(r, { title: a, image: l }) {
  return et(r, "weibo.url"), "http://service.weibo.com/share/share.php" + Je({
    url: r,
    title: a,
    pic: l
  });
}
const W5 = Y.forwardRef(
  (r, a) => {
    var l = r, { image: u, title: c } = l, f = Ke(l, ["image", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "weibo",
        networkLink: i_,
        opts: {
          title: c,
          image: u
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
W5.displayName = "WeiboShareButton";
function l_(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#25D366" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function r_(r, { title: a, separator: l }) {
  return et(r, "whatsapp.url"), "https://api.whatsapp.com/send" + Je({
    text: a ? a + l + r : r
  });
}
const P5 = Y.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = Ke(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "whatsapp",
        networkLink: r_,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
P5.displayName = "WhatsappShareButton";
function u_(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#4526CE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function o_(r, { quote: a, hashtag: l }) {
  return et(r, "workplace.url"), "https://work.facebook.com/sharer.php" + Je({
    u: r,
    quote: a,
    hashtag: l
  });
}
const $5 = Y.forwardRef(
  (r, a) => {
    var l = r, { hashtag: u, quote: c } = l, f = Ke(l, ["hashtag", "quote"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ve(me({}, f), {
        forwardedRef: a,
        networkName: "workplace",
        networkLink: o_,
        opts: {
          quote: c,
          hashtag: u
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
$5.displayName = "WorkplaceShareButton";
function c_(r) {
  return /* @__PURE__ */ x.jsx(pt, ve(me({ color: "#000000" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const s_ = "Modern Flash", f_ = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", d_ = "/modern-flash-og.png", Qf = "https://modern-flash.pro", m_ = (r) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", r), () => window.removeEventListener("popstate", r)), h_ = () => typeof window < "u" ? window.location.href : Qf, p_ = () => Qf, e6 = [
  {
    name: "WhatsApp",
    Button: P5,
    Icon: l_,
    getProps: (r, a) => ({ url: r, title: a, separator: " - " })
  },
  {
    name: "Facebook",
    Button: O5,
    Icon: fv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Twitter",
    Button: K5,
    Icon: c_,
    getProps: (r, a, l) => ({ url: r, title: `${a} - ${l}` })
  },
  {
    name: "LinkedIn",
    Button: N5,
    Icon: Tv,
    getProps: (r, a, l) => ({ url: r, title: a, summary: l })
  },
  {
    name: "Reddit",
    Button: Y5,
    Icon: Hv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Telegram",
    Button: X5,
    Icon: Xv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Bluesky",
    Button: M5,
    Icon: ev,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Threads",
    Button: Z5,
    Icon: Qv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Pinterest",
    Button: U5,
    Icon: Dv,
    getProps: (r, a, l, u) => ({ url: r, media: u, description: a })
  },
  {
    name: "Pocket",
    Button: V5,
    Icon: kv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Tumblr",
    Button: Q5,
    Icon: Kv,
    getProps: (r, a, l) => ({ url: r, title: a, caption: l })
  },
  {
    name: "Line",
    Button: j5,
    Icon: Sv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Viber",
    Button: J5,
    Icon: Pv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "VK",
    Button: I5,
    Icon: e_,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, image: u })
  },
  {
    name: "Weibo",
    Button: W5,
    Icon: a_,
    getProps: (r, a, l, u) => ({ url: r, title: a, image: u })
  },
  {
    name: "Workplace",
    Button: $5,
    Icon: u_,
    getProps: (r, a) => ({ url: r, quote: a })
  },
  {
    name: "Hatena",
    Button: L5,
    Icon: vv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Instapaper",
    Button: D5,
    Icon: xv,
    getProps: (r, a, l) => ({ url: r, title: a, description: l })
  },
  {
    name: "LiveJournal",
    Button: k5,
    Icon: Av,
    getProps: (r, a, l) => ({ url: r, title: a, description: l })
  },
  {
    name: "Mail.ru",
    Button: F5,
    Icon: Rv,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, imageUrl: u })
  },
  {
    name: "OK",
    Button: H5,
    Icon: Mv,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, image: u })
  },
  {
    name: "Gab",
    Button: G5,
    Icon: Yv,
    getProps: (r, a) => ({ url: r, title: a })
  }
], g_ = e6.slice(0, 4), y_ = e6.slice(4);
function v_(r, a) {
  if (/^https?:\/\//i.test(r)) return r;
  try {
    const l = new URL(a);
    return new URL(r, l.origin).toString();
  } catch {
    return r;
  }
}
function __(r) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(r) : new Promise((a, l) => {
    try {
      const u = document.createElement("textarea");
      u.value = r, u.style.position = "fixed", u.style.opacity = "0", document.body.appendChild(u), u.select(), document.execCommand("copy"), document.body.removeChild(u), a();
    } catch (u) {
      l(u);
    }
  });
}
function b_({
  isOpen: r,
  onClose: a,
  url: l,
  title: u = s_,
  description: c = f_,
  image: f,
  theme: d = "default"
}) {
  var D;
  const h = d === "budbuddies" ? {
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
  }, [v, b] = Y.useState(!1), [S, z] = Y.useState(!1), C = Y.useRef(null), E = Y.useSyncExternalStore(m_, h_, p_), k = l || E || Qf, U = typeof document < "u" && ((D = document.querySelector('meta[property="og:image"]')) == null ? void 0 : D.getAttribute("content")) || void 0, V = f || U || d_, K = v_(V, k), L = (() => {
    try {
      return new URL(k).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (Y.useEffect(() => {
    if (!r) return;
    const G = ($) => {
      $.key === "Escape" && ($.stopPropagation(), a());
    };
    return window.addEventListener("keydown", G, !0), () => {
      window.removeEventListener("keydown", G, !0);
    };
  }, [r, a]), Y.useEffect(() => () => {
    C.current !== null && window.clearTimeout(C.current);
  }, []), !r || typeof document > "u")
    return null;
  const Z = async () => {
    try {
      await __(k), b(!0), C.current !== null && window.clearTimeout(C.current), C.current = window.setTimeout(() => {
        b(!1);
      }, 2e3);
    } catch {
    }
  }, F = ({ name: G, Button: $, Icon: te, getProps: le }) => {
    const re = le(k, u, c, K);
    return /* @__PURE__ */ x.jsx(
      $,
      {
        ...re,
        className: "pd-share-network-btn",
        onClick: () => a(),
        children: /* @__PURE__ */ x.jsxs(
          "div",
          {
            title: `Share to ${G}`,
            "aria-label": `Share to ${G}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ x.jsx(te, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ x.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: G })
            ]
          }
        )
      },
      G
    );
  };
  return Yy.createPortal(
    /* @__PURE__ */ x.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (G) => {
          G.target === G.currentTarget && a();
        },
        children: [
          /* @__PURE__ */ x.jsx("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${h.backdrop};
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
          background: ${h.panelBg};
          color: ${h.headingText};
          border: ${h.panelBorder};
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
            border-left: 1px solid ${h.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid ${h.surfaceBorder};
          background: ${h.surfaceBg};
          color: ${h.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${h.surfaceHoverBg};
          border-color: ${h.accentBorder};
          color: ${h.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${h.accent};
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
          border: 1px solid ${h.surfaceBorder};
          background: ${h.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${h.surfaceHoverBg};
          border-color: ${h.accentBorder};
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
          background: ${h.surfaceBg};
          border: 1px solid ${h.surfaceBorder};
          color: ${h.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${h.surfaceHoverBg};
          border-color: ${h.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${h.surfaceBorder};
          background: ${h.surfaceBg};
          color: ${h.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${h.surfaceHoverBg};
          border-color: ${h.accentBorder};
          color: ${h.headingText};
        }
      ` }),
          /* @__PURE__ */ x.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ x.jsxs(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: `1px solid ${h.divider}`,
                  background: h.headerBg
                },
                children: [
                  /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ x.jsx(
                      "div",
                      {
                        style: {
                          color: h.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ x.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ x.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ x.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ x.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ x.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: h.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: a,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ x.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ x.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ x.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ x.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ x.jsxs(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: `1px solid ${h.surfaceBorder}`,
                      background: h.figureBg,
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ x.jsxs(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: h.previewBg
                          },
                          children: [
                            /* @__PURE__ */ x.jsx(
                              "img",
                              {
                                src: V,
                                alt: u,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ x.jsxs(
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
                                  background: h.previewBadgeBg,
                                  color: h.previewBadgeText,
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: `1px solid ${h.previewBadgeBorder}`
                                },
                                children: [
                                  /* @__PURE__ */ x.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ x.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ x.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ x.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${h.divider}`,
                            background: h.figcaptionBg
                          },
                          children: [
                            /* @__PURE__ */ x.jsx(
                              "span",
                              {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.06em",
                                  color: h.mutedText,
                                  display: "block"
                                },
                                children: L
                              }
                            ),
                            /* @__PURE__ */ x.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: h.headingText }, children: u }),
                            c && /* @__PURE__ */ x.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: h.bodyText, lineHeight: 1.4 }, children: c })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: Z,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ x.jsx(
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
                            background: v ? h.copiedIconBg : h.copyIconBg,
                            color: "#ffffff"
                          },
                          children: v ? /* @__PURE__ */ x.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ x.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ x.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ x.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ x.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ x.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ x.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: h.headingText }, children: v ? "Link Copied!" : "Copy Link" }),
                          v && /* @__PURE__ */ x.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: h.copiedBadgeText,
                                background: h.copiedBadgeBg,
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: `1px solid ${h.copiedBadgeBorder}`
                              },
                              children: "Copied"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ x.jsx(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              color: h.mutedText,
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
              /* @__PURE__ */ x.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                g_.map(F),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => z((G) => !G),
                    "aria-expanded": S,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ x.jsx("span", { children: S ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ x.jsx(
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
                            transform: S ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ x.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                S && /* @__PURE__ */ x.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: y_.map(F) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function x_({ size: r = 20 }) {
  return /* @__PURE__ */ x.jsxs(
    "svg",
    {
      width: r,
      height: r,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ x.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ x.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ x.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const ah = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, C_ = Y.forwardRef(function({
  size: a = "md",
  onClick: l,
  ariaLabel: u = "Share",
  disabled: c = !1,
  className: f,
  style: d,
  soundEnabled: m = !0,
  url: g,
  title: y,
  description: h,
  image: v,
  tone: b = "light",
  dialogTheme: S = "default"
}, z) {
  const [C, E] = Y.useState(!1), [k, U] = Y.useState(!1), [V, K] = Y.useState(!1), [L, Z] = Y.useState(!1), F = ah[a] ?? ah.md, D = C || k, G = b === "dark" ? "#0F172A" : "#FFFFFF", $ = b === "dark" ? "#0F172A" : "#FFFFFF", te = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: F.dimension,
    height: F.dimension,
    minWidth: F.dimension,
    minHeight: F.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: D ? b === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: D ? b === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: D ? b === "dark" ? "#0F172A" : "#FFFFFF" : G,
    boxShadow: D ? b === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: k ? "scale(0.97)" : D ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: c ? "not-allowed" : "pointer",
    opacity: c ? 0.4 : 1,
    outline: V ? `2px solid ${$}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, le = () => {
    if (!c && (E(!0), m))
      try {
        Im("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, re = (pe) => {
    if (!c) {
      if (m)
        try {
          Im("ui/click-01", { volume: 0.35 });
        } catch {
        }
      l ? l(pe) : Z(!0);
    }
  };
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx(
      "button",
      {
        ref: z,
        type: "button",
        "aria-label": u,
        title: u,
        disabled: c,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: te,
        onClick: c ? void 0 : re,
        onMouseEnter: le,
        onMouseLeave: () => {
          E(!1), U(!1);
        },
        onMouseDown: () => !c && U(!0),
        onMouseUp: () => !c && U(!1),
        onFocus: () => K(!0),
        onBlur: () => {
          K(!1), U(!1);
        },
        children: /* @__PURE__ */ x.jsx(x_, { size: F.iconSize })
      }
    ),
    !l && /* @__PURE__ */ x.jsx(
      b_,
      {
        isOpen: L,
        onClose: () => Z(!1),
        url: g,
        title: y,
        description: h,
        image: v,
        theme: S
      }
    )
  ] });
}), S_ = "InfoDice", w_ = [{ id: "face-1", face: 1, chipLabel: "ChipLabel1", title: "Title1", subtitle: "Subtitle1: Short summary for face 1.", body: "Body1: Replace this copy with the main details for face 1." }, { id: "face-2", face: 2, chipLabel: "ChipLabel2", title: "Title2", subtitle: "Subtitle2: Short summary for face 2.", body: "Body2: Replace this copy with the main details for face 2." }, { id: "face-3", face: 3, chipLabel: "ChipLabel3", title: "Title3", subtitle: "Subtitle3: Short summary for face 3.", body: "Body3: Replace this copy with the main details for face 3." }, { id: "face-4", face: 4, chipLabel: "ChipLabel4", title: "Title4", subtitle: "Subtitle4: Short summary for face 4.", body: "Body4: Replace this copy with the main details for face 4." }, { id: "face-5", face: 5, chipLabel: "ChipLabel5", title: "Title5", subtitle: "Subtitle5: Short summary for face 5.", body: "Body5: Replace this copy with the main details for face 5." }, { id: "face-6", face: 6, chipLabel: "ChipLabel6", title: "Title6", subtitle: "Subtitle6: Short summary for face 6.", body: "Body6: Replace this copy with the main details for face 6." }], ih = {
  appName: S_,
  faces: w_
}, t6 = {
  appName: ih.appName,
  faces: ih.faces
};
function n6(r) {
  return r.faces.map((a) => ({
    id: a.id,
    title: a.title,
    wLabel: a.chipLabel,
    question: a.title,
    product: r.appName,
    subheader: a.subtitle,
    body: a.body,
    image: a.icon,
    bgHex: r.backgroundColor ?? "#3858E9"
  }));
}
const _r = n6(
  t6
), lf = Math.PI / 180, a6 = [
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
], T_ = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, z_ = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, A_ = E_({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function dl(r, a) {
  return { x: r.x + a.x, y: r.y + a.y, z: r.z + a.z };
}
function Eu(r, a) {
  return { x: r.x - a.x, y: r.y - a.y, z: r.z - a.z };
}
function rf(r, a) {
  return { x: r.x * a, y: r.y * a, z: r.z * a };
}
function lh(r, a) {
  return r.x * a.x + r.y * a.y + r.z * a.z;
}
function E_(r) {
  const a = Math.hypot(r.x, r.y, r.z);
  return a === 0 ? { x: 0, y: 0, z: -1 } : { x: r.x / a, y: r.y / a, z: r.z / a };
}
function Du(r, a) {
  const l = a.rx * lf, u = a.ry * lf, c = a.rz * lf, f = Math.cos(l), d = Math.sin(l), m = Math.cos(u), g = Math.sin(u), y = Math.cos(c), h = Math.sin(c), v = r.y * f - r.z * d, b = r.y * d + r.z * f, S = r.x, z = S * m + b * g, C = -S * g + b * m, E = v, k = z * y - E * h, U = z * h + E * y;
  return { x: k, y: U, z: C };
}
function ml(r, a) {
  const l = Math.max(1, a.distance + r.z), u = a.focalLength / l;
  return {
    x: a.cx + r.x * u,
    y: a.cy + r.y * u
  };
}
function ns(r, a, l) {
  return {
    x: r.x + (a.x - r.x) * l,
    y: r.y + (a.y - r.y) * l
  };
}
function R_(r, a = 0.14) {
  const l = Math.max(0, Math.min(0.35, a));
  if (l === 0) {
    const [f, d, m, g] = r;
    return `M${f.x.toFixed(2)},${f.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${m.x.toFixed(2)},${m.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} Z`;
  }
  const u = r.map((f, d) => {
    const m = r[(d + 3) % 4], g = r[(d + 1) % 4];
    return {
      curr: f,
      inPt: ns(f, m, l),
      outPt: ns(f, g, l)
    };
  }), c = [
    `M${u[0].outPt.x.toFixed(2)},${u[0].outPt.y.toFixed(2)}`
  ];
  for (let f = 1; f <= 4; f++) {
    const d = u[f % 4];
    c.push(`L${d.inPt.x.toFixed(2)},${d.inPt.y.toFixed(2)}`), c.push(
      `Q${d.curr.x.toFixed(2)},${d.curr.y.toFixed(2)} ${d.outPt.x.toFixed(2)},${d.outPt.y.toFixed(2)}`
    );
  }
  return c.push("Z"), c.join(" ");
}
function rh(r, a) {
  const l = r.x - a.x, u = r.y - a.y;
  return l * l + u * u;
}
function B_(r, a = 0.14) {
  const l = Math.max(0, Math.min(0.35, a));
  if (l === 0 || r.length < 2)
    return [];
  const u = /* @__PURE__ */ new Map();
  for (const f of r)
    for (let d = 0; d < 4; d++) {
      const m = f.corners[d], g = f.corners[(d + 3) % 4], y = f.corners[(d + 1) % 4], h = `${Math.round(m.x * 10)},${Math.round(m.y * 10)}`, v = {
        face: f,
        curr: m,
        inPt: ns(m, g, l),
        outPt: ns(m, y, l)
      }, b = u.get(h);
      b ? b.push(v) : u.set(h, [v]);
    }
  const c = [];
  for (const [f, d] of u.entries())
    if (d.length === 2) {
      const [m, g] = d, y = [m.inPt, m.outPt], h = [g.inPt, g.outPt];
      let v = 0, b = 0, S = 1 / 0;
      for (let U = 0; U < 2; U++)
        for (let V = 0; V < 2; V++) {
          const K = rh(y[U], h[V]);
          K < S && (S = K, v = U, b = V);
        }
      const z = y[v], C = y[1 - v], E = h[1 - b], k = m.curr;
      c.push({
        key: `bevel-2-${f}`,
        path: `M${C.x.toFixed(2)},${C.y.toFixed(2)} Q${k.x.toFixed(2)},${k.y.toFixed(2)} ${E.x.toFixed(2)},${E.y.toFixed(2)} L${z.x.toFixed(2)},${z.y.toFixed(2)} Z`,
        lightIntensity: (m.face.lightIntensity + g.face.lightIntensity) / 2,
        primaryFaceId: g.face.id
      });
    } else if (d.length >= 3) {
      const m = [];
      for (const g of d)
        for (const y of [g.inPt, g.outPt])
          m.some((h) => rh(h, y) < 1) || m.push(y);
      if (m.length >= 3) {
        const [g, y, h] = m, v = d.reduce((b, S) => b + S.face.lightIntensity, 0) / d.length;
        c.push({
          key: `bevel-3-${f}`,
          path: `M${g.x.toFixed(2)},${g.y.toFixed(2)} L${y.x.toFixed(2)},${y.y.toFixed(2)} L${h.x.toFixed(2)},${h.y.toFixed(2)} Z`,
          lightIntensity: v,
          primaryFaceId: d[d.length - 1].face.id
        });
      }
    }
  return c;
}
function M_({
  halfSize: r,
  rotation: a,
  camera: l = z_,
  lightDir: u = A_,
  offset: c = { x: 0, y: 0, z: 0 },
  cornerRatio: f = 0.14
}) {
  const d = { x: 0, y: 0, z: -l.distance }, m = [];
  for (const g of a6) {
    const y = Du(g.normal, a), h = Du(g.u, a), v = Du(g.v, a), b = dl(
      rf(Du(g.center, a), r),
      c
    ), S = Eu(d, b);
    if (!(lh(y, S) > 0))
      continue;
    const C = rf(h, r), E = rf(v, r), k = Eu(Eu(b, C), E), U = Eu(dl(b, C), E), V = dl(dl(b, C), E), K = dl(Eu(b, C), E), L = ml(k, l), Z = ml(U, l), F = ml(V, l), D = ml(K, l), G = ml(b, l), $ = ml(dl(b, C), l), te = ml(dl(b, E), l), le = ($.x - G.x) / 50, re = ($.y - G.y) / 50, pe = (te.x - G.x) / 50, he = (te.y - G.y) / 50, j = G.x - 50 * le - 50 * pe, X = G.y - 50 * re - 50 * he, ee = `matrix(${le.toFixed(4)}, ${re.toFixed(4)}, ${pe.toFixed(4)}, ${he.toFixed(4)}, ${j.toFixed(2)}, ${X.toFixed(2)})`, I = `${L.x.toFixed(2)},${L.y.toFixed(2)} ${Z.x.toFixed(2)},${Z.y.toFixed(2)} ${F.x.toFixed(2)},${F.y.toFixed(2)} ${D.x.toFixed(2)},${D.y.toFixed(2)}`, oe = [L, Z, F, D], _e = R_(oe, f), Ne = lh(y, u), ct = Math.max(0.84, Math.min(1, 0.9 + Ne * 0.14));
    m.push({
      id: g.id,
      corners: oe,
      pointsString: I,
      roundedPath: _e,
      center: G,
      depth: b.z,
      normal: y,
      lightIntensity: ct,
      svgMatrix: ee,
      visible: !0
    });
  }
  return m.sort((g, y) => y.depth - g.depth), m;
}
function uh(r) {
  let a = "front", l = 1 / 0;
  for (const u of a6) {
    const c = Du(u.normal, r);
    c.z < l && (l = c.z, a = u.id);
  }
  return a;
}
function oh(r, a) {
  const l = r.replace("#", "").trim(), u = l.length === 3 ? l.split("").map((g) => g + g).join("") : l;
  if (!/^[0-9a-fA-F]{6}$/.test(u))
    return r;
  const c = (g) => Math.max(0, Math.min(255, Math.round(g))), f = c(parseInt(u.slice(0, 2), 16) * a), d = c(parseInt(u.slice(2, 4), 16) * a), m = c(parseInt(u.slice(4, 6), 16) * a);
  return `rgb(${f}, ${d}, ${m})`;
}
const zn = ({ card: r, ...a }, l) => /* @__PURE__ */ x.jsx("svg", { ...a, viewBox: "0 0 15 25", children: l });
function ch(r) {
  let a = "#000000", l = "A";
  const { card: u } = r;
  switch (u && (u.color && (a = u.color), u.rank && (l = u.rank)), l) {
    case "A":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return zn(
        r,
        /* @__PURE__ */ x.jsxs("g", { fill: a, children: [
          /* @__PURE__ */ x.jsx("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ x.jsx("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return zn(
        r,
        /* @__PURE__ */ x.jsxs("g", { fill: a, children: [
          /* @__PURE__ */ x.jsx("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ x.jsx("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ x.jsx("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const kc = ({ card: r, ...a }, l) => /* @__PURE__ */ x.jsx("svg", { ...a, viewBox: "0 0 512 512", children: l });
function O_(r) {
  let a = "#000000", l = "S";
  const { card: u } = r;
  switch (u && (u.color && (a = u.color), u.suit && (l = u.suit)), l) {
    case "S":
      return kc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return kc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return kc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return kc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const L_ = {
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
}, D_ = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, j_ = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, N_ = {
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
function Fc({
  suit: r,
  color: a,
  x: l,
  y: u,
  size: c,
  invert: f = !1
}) {
  const d = r === "S" !== f, m = l + c / 2, g = u + c / 2;
  return /* @__PURE__ */ x.jsx("g", { transform: d ? `rotate(180 ${m} ${g})` : void 0, children: /* @__PURE__ */ x.jsx(
    O_,
    {
      card: { rank: "A", suit: r, color: a },
      x: l,
      y: u,
      width: c,
      height: c
    }
  ) });
}
function Cf({
  faceId: r,
  value: a,
  lightIntensity: l,
  pipColor: u
}) {
  if (typeof a == "object" && a !== null) {
    if (a.render)
      return /* @__PURE__ */ x.jsx(x.Fragment, { children: a.render({ faceId: r, lightIntensity: l, pipColor: a.pipColor ?? u }) });
    const m = a.color ?? u ?? "#0F172A";
    return /* @__PURE__ */ x.jsxs("g", { children: [
      /* @__PURE__ */ x.jsx(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: m,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      a.label && /* @__PURE__ */ x.jsx(
        "text",
        {
          x: "50",
          y: a.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: m,
          fontSize: a.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: a.label
        }
      ),
      a.sublabel && /* @__PURE__ */ x.jsx(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: m,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: a.sublabel
        }
      )
    ] });
  }
  if (typeof a == "number") {
    const m = L_[a], g = a === 1, y = u ?? (g ? "#DC2626" : "#0F172A"), h = g ? 13.5 : 8.5;
    return /* @__PURE__ */ x.jsx("g", { children: m.map(([v, b], S) => /* @__PURE__ */ x.jsxs("g", { children: [
      /* @__PURE__ */ x.jsx("circle", { cx: v, cy: b, r: h, fill: y }),
      /* @__PURE__ */ x.jsx(
        "circle",
        {
          cx: v - h * 0.25,
          cy: b - h * 0.25,
          r: h * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, S)) });
  }
  const c = j_[a], f = u ?? c.accent, d = { rank: a, suit: c.suit, color: f };
  return /* @__PURE__ */ x.jsxs("g", { children: [
    /* @__PURE__ */ x.jsx(ch, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ x.jsx(Fc, { suit: c.suit, color: f, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ x.jsxs("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ x.jsx(ch, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ x.jsx(Fc, { suit: c.suit, color: f, x: 10.75, y: 28.5, size: 10 })
    ] }),
    a === "A" && /* @__PURE__ */ x.jsx(Fc, { suit: c.suit, color: f, x: 24, y: 24, size: 52 }),
    (a === "K" || a === "Q" || a === "J") && /* @__PURE__ */ x.jsx("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ x.jsx(
      "path",
      {
        d: D_[a],
        fill: f,
        fillRule: "nonzero"
      }
    ) }),
    (a === "9" || a === "10") && /* @__PURE__ */ x.jsx("g", { children: N_[a].map((m, g) => /* @__PURE__ */ x.jsx(
      Fc,
      {
        suit: c.suit,
        color: f,
        x: m.x,
        y: m.y,
        size: 12,
        invert: m.invert
      },
      g
    )) })
  ] });
}
const Hc = 320, k_ = 74, sh = 0.14, fh = [
  "front",
  "right",
  "back",
  "left",
  "top",
  "bottom"
], F_ = {
  front: _r[0],
  right: _r[1],
  top: _r[2],
  bottom: _r[3],
  left: _r[4],
  back: _r[5]
}, dh = {
  front: 1,
  right: 2,
  top: 3,
  bottom: 4,
  left: 5,
  back: 6
}, i6 = Y.forwardRef(
  ({
    mode: r,
    autoSpin: a,
    isRolling: l,
    speed: u = 1,
    size: c = "min(340px, 72vw, 56dvh)",
    interactive: f = !0,
    draggable: d = !0,
    decorative: m = !1,
    cards: g,
    imagePadding: y = 8,
    onDieClick: h,
    onRollComplete: v
  }, b) => {
    const S = Y.useId(), z = Y.useMemo(
      () => g && g.length >= 6 ? {
        front: g[0],
        right: g[1],
        top: g[2],
        bottom: g[3],
        left: g[4],
        back: g[5]
      } : F_,
      [g]
    ), C = Y.useRef({
      rx: -22,
      ry: 32,
      rz: 0,
      scale: 0.96,
      liftY: 0
    }), [E, k] = Y.useState({
      ...C.current
    }), U = Y.useRef(null), V = Y.useRef({
      active: !1,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: !1
    }), K = Y.useRef({
      vx: 0.28,
      vy: 0.42,
      vz: 0.14,
      phase: Math.random() * Math.PI * 2
    }), L = Y.useCallback(() => {
      k({ ...C.current });
    }, []);
    Y.useEffect(() => {
      if (!a || l || Ca())
        return;
      const j = (X, ee) => {
        if (V.current.active) return;
        const I = Math.min(ee, 50) / 16.667, oe = K.current;
        oe.phase += 8e-3 * I * u;
        const _e = oe.vx + Math.sin(oe.phase * 1.1) * 0.14, Ne = oe.vy + Math.cos(oe.phase * 0.7) * 0.18, ct = oe.vz + Math.sin(oe.phase * 0.5) * 0.08;
        C.current.rx += _e * I * u, C.current.ry += Ne * I * u, C.current.rz += ct * I * u, L();
      };
      return Ye.ticker.add(j), () => {
        Ye.ticker.remove(j);
      };
    }, [a, l, u, L]);
    const Z = Y.useCallback(
      (j, X) => {
        var gn;
        (gn = U.current) == null || gn.kill();
        const ee = T_[j], I = z[j];
        if (Ca()) {
          C.current.rx = ee.rx, C.current.ry = ee.ry, C.current.rz = ee.rz, C.current.liftY = 0, C.current.scale = 1, L(), v == null || v(I, j);
          return;
        }
        const oe = C.current, _e = (X == null ? void 0 : X.dirX) ?? (Math.random() > 0.5 ? 1 : -1), Ne = (X == null ? void 0 : X.dirY) ?? (Math.random() > 0.5 ? 1 : -1), ct = (X == null ? void 0 : X.turnsX) ?? (Math.floor(Math.random() * 2) + 3) * 360, T = (X == null ? void 0 : X.turnsY) ?? (Math.floor(Math.random() * 2) + 3) * 360, J = (X == null ? void 0 : X.turnsZ) ?? 360, ce = (Dn, Tt, st, Fe) => {
          const qt = (Dn % 360 + 360) % 360, tn = (Tt % 360 + 360) % 360 - qt;
          return Dn + tn + st * Fe;
        }, se = ce(oe.rx, ee.rx, ct, _e), xe = ce(oe.ry, ee.ry, T, Ne), Te = ce(oe.rz, ee.rz, J, _e), ze = ((X == null ? void 0 : X.duration) ?? 1.85) / Math.max(0.25, u), ie = (X == null ? void 0 : X.liftY) ?? -28, ge = (X == null ? void 0 : X.scale) ?? 1.08, Gt = Ye.timeline({
          onUpdate: L,
          onComplete: () => {
            oe.rx = ee.rx, oe.ry = ee.ry, oe.rz = ee.rz, oe.liftY = 0, oe.scale = 1, L(), v == null || v(I, j);
          }
        });
        Gt.to(
          oe,
          {
            liftY: ie,
            scale: ge,
            duration: ze * 0.35,
            ease: "power2.out"
          },
          0
        ).to(
          oe,
          {
            liftY: 0,
            scale: 1,
            duration: ze * 0.65,
            ease: "bounce.out"
          },
          ze * 0.35
        ).to(
          oe,
          {
            rx: se,
            ry: xe,
            rz: Te,
            duration: ze,
            ease: "power3.out"
          },
          0
        ), U.current = Gt;
      },
      [z, v, u, L]
    ), F = Y.useCallback(() => {
      const j = fh[Math.floor(Math.random() * fh.length)];
      Z(j);
    }, [Z]), D = Y.useCallback(
      (j, X = 1) => {
        Z(j, {
          turnsX: 0,
          turnsY: 360,
          turnsZ: 0,
          dirX: X,
          dirY: X,
          duration: 0.72,
          liftY: -16,
          scale: 1.05
        });
      },
      [Z]
    );
    Y.useImperativeHandle(
      b,
      () => ({
        roll: F,
        rollToFace: D,
        getFrontCard: () => z[uh(C.current)]
      }),
      [F, D, z]
    ), Y.useEffect(() => () => {
      var j;
      (j = U.current) == null || j.kill();
    }, []);
    const G = (j) => {
      V.current = {
        active: !0,
        pointerId: j.pointerId,
        startX: j.clientX,
        startY: j.clientY,
        lastX: j.clientX,
        lastY: j.clientY,
        moved: !1
      }, d && j.currentTarget.setPointerCapture(j.pointerId);
    }, $ = (j) => {
      if (!V.current.active || V.current.pointerId !== j.pointerId)
        return;
      const X = j.clientX - V.current.lastX, ee = j.clientY - V.current.lastY;
      Math.hypot(
        j.clientX - V.current.startX,
        j.clientY - V.current.startY
      ) > 6 && (V.current.moved = !0), V.current.lastX = j.clientX, V.current.lastY = j.clientY, V.current.moved && (C.current.ry -= X * 0.65, C.current.rx += ee * 0.65, L());
    }, te = (j) => {
      if (!V.current.active || V.current.pointerId !== j.pointerId)
        return;
      const X = !V.current.moved;
      V.current.active = !1, j.currentTarget.hasPointerCapture(j.pointerId) && j.currentTarget.releasePointerCapture(j.pointerId), X && (h == null || h());
    }, le = Y.useMemo(
      () => M_({
        halfSize: k_ * E.scale,
        rotation: E,
        camera: {
          focalLength: 540,
          distance: 420,
          cx: Hc / 2,
          cy: Hc / 2 - 10
        },
        offset: { x: 0, y: E.liftY, z: 0 },
        cornerRatio: sh
      }),
      [E]
    ), re = Y.useMemo(
      () => B_(le, sh),
      [le]
    ), pe = Y.useMemo(() => uh(E), [E]), he = z[pe];
    return /* @__PURE__ */ x.jsxs(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${Hc} ${Hc}`,
        role: m ? void 0 : "img",
        "aria-hidden": m || void 0,
        "aria-label": m ? void 0 : `3D Die showing ${dh[pe]} (${he.title}). Click to open info panel.`,
        onPointerDown: f ? G : void 0,
        onPointerMove: f && d ? $ : void 0,
        onPointerUp: f ? te : void 0,
        onPointerCancel: f ? te : void 0,
        style: {
          width: c,
          height: c,
          touchAction: f && d ? "none" : "auto",
          cursor: f ? h ? "pointer" : d ? "grab" : "default" : "inherit",
          pointerEvents: f ? "auto" : "none",
          overflow: "visible",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTapHighlightColor: "transparent",
          WebkitTouchCallout: "none",
          outline: "none"
        },
        children: [
          re.length > 0 && /* @__PURE__ */ x.jsx("g", { children: re.map((j) => {
            const X = oh(
              "#FFFFFF",
              0.82 + j.lightIntensity * 0.18
            );
            return /* @__PURE__ */ x.jsx(
              "path",
              {
                d: j.path,
                fill: X,
                stroke: X,
                strokeWidth: 0.75,
                strokeLinejoin: "round"
              },
              j.key
            );
          }) }),
          /* @__PURE__ */ x.jsx("g", { children: le.map((j) => {
            const X = z[j.id], ee = oh(
              "#FFFFFF",
              0.85 + j.lightIntensity * 0.15
            ), I = `${S}-face-${j.id}`;
            return /* @__PURE__ */ x.jsx("g", { children: X.image ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
              /* @__PURE__ */ x.jsx("defs", { children: /* @__PURE__ */ x.jsx("clipPath", { id: I, children: /* @__PURE__ */ x.jsx("path", { d: j.roundedPath }) }) }),
              /* @__PURE__ */ x.jsx("path", { d: j.roundedPath, fill: "#FFFFFF" }),
              /* @__PURE__ */ x.jsx("g", { clipPath: `url(#${I})`, children: /* @__PURE__ */ x.jsx("g", { transform: j.svgMatrix, children: /* @__PURE__ */ x.jsx(
                "image",
                {
                  href: X.image,
                  x: y,
                  y,
                  width: 100 - y * 2,
                  height: 100 - y * 2,
                  preserveAspectRatio: y === 0 ? "xMidYMid slice" : "xMidYMid meet"
                }
              ) }) }),
              /* @__PURE__ */ x.jsx(
                "path",
                {
                  d: j.roundedPath,
                  fill: "none",
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              )
            ] }) : /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
              /* @__PURE__ */ x.jsx(
                "path",
                {
                  d: j.roundedPath,
                  fill: ee,
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ x.jsx("g", { transform: j.svgMatrix, children: /* @__PURE__ */ x.jsx(
                Cf,
                {
                  faceId: j.id,
                  value: dh[j.id],
                  lightIntensity: j.lightIntensity
                }
              ) })
            ] }) }, j.id);
          }) })
        ]
      }
    );
  }
);
i6.displayName = "DieStage";
const l6 = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "M12 20h9" }),
      /* @__PURE__ */ x.jsx("path", { d: "M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" })
    ]
  }
), Ru = ({
  value: r,
  label: a,
  isEditing: l,
  onStartEdit: u,
  onCancel: c,
  onSave: f,
  multiline: d = !1,
  maxLength: m = 200,
  allowEmpty: g = !0,
  containerStyle: y,
  renderDisplay: h
}) => {
  const [v, b] = Y.useState(r), [S, z] = Y.useState(!1);
  Y.useEffect(() => {
    l && (b(r), z(!1));
  }, [l, r]);
  const C = v !== r && (g || v.trim().length > 0), E = async () => {
    if (!(!C || S)) {
      z(!0);
      try {
        await f(v.trim()) && c();
      } finally {
        z(!1);
      }
    }
  };
  return l ? /* @__PURE__ */ x.jsxs(
    "div",
    {
      onClick: (k) => k.stopPropagation(),
      style: {
        display: "flex",
        flexDirection: d ? "column" : "row",
        alignItems: d ? "stretch" : "center",
        justifyContent: "center",
        gap: "6px",
        width: "100%",
        maxWidth: "100%",
        ...y
      },
      children: [
        d ? /* @__PURE__ */ x.jsx(
          "textarea",
          {
            "aria-label": a,
            value: v,
            maxLength: m,
            rows: 3,
            autoFocus: !0,
            disabled: S,
            onChange: (k) => b(k.target.value),
            onKeyDown: (k) => {
              k.key === "Escape" && (k.preventDefault(), k.stopPropagation(), c());
            },
            style: {
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              lineHeight: 1.4,
              fontFamily: "inherit",
              resize: "vertical",
              boxSizing: "border-box"
            }
          }
        ) : /* @__PURE__ */ x.jsx(
          "input",
          {
            type: "text",
            "aria-label": a,
            value: v,
            maxLength: m,
            autoFocus: !0,
            disabled: S,
            onChange: (k) => b(k.target.value),
            onKeyDown: (k) => {
              k.key === "Escape" ? (k.preventDefault(), k.stopPropagation(), c()) : k.key === "Enter" && (k.preventDefault(), k.stopPropagation(), E());
            },
            style: {
              flex: 1,
              minWidth: "80px",
              padding: "4px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              fontFamily: "inherit",
              boxSizing: "border-box"
            }
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "div",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: d ? "flex-end" : "center",
              gap: "4px",
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ x.jsx(
                "button",
                {
                  type: "button",
                  disabled: !C || S,
                  onClick: () => void E(),
                  style: {
                    padding: "4px 10px",
                    borderRadius: "7px",
                    border: "none",
                    backgroundColor: C && !S ? "#15868F" : "#CBD5E1",
                    color: C && !S ? "#FFFFFF" : "#64748B",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: C && !S ? "pointer" : "not-allowed"
                  },
                  children: S ? "Saving..." : "Save"
                }
              ),
              /* @__PURE__ */ x.jsx(
                "button",
                {
                  type: "button",
                  disabled: S,
                  "aria-label": `Cancel editing ${a}`,
                  onClick: c,
                  style: {
                    padding: "4px 8px",
                    borderRadius: "7px",
                    border: "1px solid rgba(15, 23, 42, 0.16)",
                    backgroundColor: "#F8FAFC",
                    color: "#475569",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: S ? "not-allowed" : "pointer"
                  },
                  children: "Cancel"
                }
              )
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ x.jsxs(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        maxWidth: "100%",
        ...y
      },
      children: [
        /* @__PURE__ */ x.jsx(
          "button",
          {
            type: "button",
            "aria-label": `Edit ${a}`,
            title: `Edit ${a}`,
            onClick: (k) => {
              k.stopPropagation(), u();
            },
            style: {
              width: "22px",
              height: "22px",
              padding: 0,
              flexShrink: 0,
              borderRadius: "6px",
              border: "1px solid rgba(15, 23, 42, 0.16)",
              backgroundColor: "#F8FAFC",
              color: "#475569",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            },
            children: /* @__PURE__ */ x.jsx(l6, {})
          }
        ),
        h(r)
      ]
    }
  );
}, en = 512, H_ = /* @__PURE__ */ new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "link",
  "meta"
]);
function U_(r) {
  var d;
  if (typeof DOMParser > "u" || typeof XMLSerializer > "u")
    return null;
  const l = new DOMParser().parseFromString(r, "image/svg+xml"), u = l.querySelector("parsererror"), c = l.documentElement;
  if (u || !c || c.tagName.toLowerCase() !== "svg")
    return null;
  const f = (m) => {
    const g = Array.from(m.children);
    for (const y of g) {
      if (H_.has(y.tagName.toLowerCase())) {
        y.remove();
        continue;
      }
      f(y);
    }
    for (const y of Array.from(m.attributes)) {
      const h = y.name.toLowerCase(), v = y.value.trim().toLowerCase();
      if (h.startsWith("on")) {
        m.removeAttribute(y.name);
        continue;
      }
      (h === "href" || h === "xlink:href" || h === "src") && (v.startsWith("javascript:") || v.startsWith("data:text/html")) && m.removeAttribute(y.name);
    }
  };
  if (f(c), c.getAttribute("xmlns") || c.setAttribute("xmlns", "http://www.w3.org/2000/svg"), !c.getAttribute("width") || !c.getAttribute("height")) {
    const m = (d = c.getAttribute("viewBox")) == null ? void 0 : d.trim().split(/[\s,]+/), g = m && m.length === 4 ? Number(m[2]) : NaN, y = m && m.length === 4 ? Number(m[3]) : NaN;
    c.getAttribute("width") || c.setAttribute("width", Number.isFinite(g) && g > 0 ? String(g) : String(en)), c.getAttribute("height") || c.setAttribute("height", Number.isFinite(y) && y > 0 ? String(y) : String(en));
  }
  return new XMLSerializer().serializeToString(c);
}
function V_(r) {
  return r.type === "image/svg+xml" || r.name.toLowerCase().endsWith(".svg");
}
const Y_ = ({
  file: r,
  faceNumber: a,
  isUploading: l = !1,
  onCancel: u,
  onConfirm: c
}) => {
  const f = Y.useRef(null), d = Y.useRef(null), m = Y.useRef(null), [g, y] = Y.useState(null), [h, v] = Y.useState(!1), [b, S] = Y.useState(1), [z, C] = Y.useState({ x: 0, y: 0 });
  Y.useEffect(() => {
    let L = !1, Z = null;
    v(!1), y(null), S(1), C({ x: 0, y: 0 }), d.current = null;
    async function F() {
      try {
        if (V_(r)) {
          const G = await r.text(), $ = U_(G);
          if (!$)
            throw new Error("Invalid or unsafe SVG file.");
          Z = URL.createObjectURL(
            new Blob([$], { type: "image/svg+xml;charset=utf-8" })
          );
        } else
          Z = URL.createObjectURL(r);
        if (L) return;
        const D = new Image();
        D.onload = () => {
          L || (d.current = D, v(!0));
        }, D.onerror = () => {
          L || y("Could not decode this image file.");
        }, D.src = Z;
      } catch (D) {
        L || y(D.message || "Failed to load image.");
      }
    }
    return F(), () => {
      L = !0, Z && URL.revokeObjectURL(Z);
    };
  }, [r]);
  const E = Y.useCallback(() => {
    const L = f.current, Z = d.current;
    if (!L || !Z) return;
    const F = L.getContext("2d");
    if (!F) return;
    const D = Z.naturalWidth || en, G = Z.naturalHeight || en, te = Math.max(en / D, en / G) * b, le = D * te, re = G * te, pe = Math.max(0, (le - en) / 2), he = Math.max(0, (re - en) / 2), j = Math.max(-pe, Math.min(pe, z.x)), X = Math.max(-he, Math.min(he, z.y));
    F.clearRect(0, 0, en, en), F.imageSmoothingEnabled = !0, F.imageSmoothingQuality = "high", F.drawImage(
      Z,
      (en - le) / 2 + j,
      (en - re) / 2 + X,
      le,
      re
    );
  }, [z.x, z.y, b]);
  Y.useEffect(() => {
    h && E();
  }, [h, E]);
  const k = (L) => {
    !h || l || (L.currentTarget.setPointerCapture(L.pointerId), m.current = {
      startX: L.clientX,
      startY: L.clientY,
      origX: z.x,
      origY: z.y
    });
  }, U = (L) => {
    if (!m.current || !f.current) return;
    const Z = f.current.getBoundingClientRect(), F = Z.width > 0 ? en / Z.width : 1, D = (L.clientX - m.current.startX) * F, G = (L.clientY - m.current.startY) * F;
    C({
      x: m.current.origX + D,
      y: m.current.origY + G
    });
  }, V = () => {
    m.current = null;
  }, K = async () => {
    const L = f.current;
    if (!L || !h || l) return;
    E();
    let Z = "image/webp", F = "webp", D = await new Promise(
      ($) => L.toBlob((te) => $(te), "image/webp", 0.85)
    );
    if (D || (Z = "image/png", F = "png", D = await new Promise(
      ($) => L.toBlob((te) => $(te), "image/png")
    )), !D) {
      y("Failed to render 512px image.");
      return;
    }
    const G = new File([D], `face-${a}.${F}`, {
      type: Z
    });
    await c(G);
  };
  return /* @__PURE__ */ x.jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": `Create square face ${a} image`,
      onClick: (L) => L.stopPropagation(),
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 25,
        borderRadius: "14px",
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        padding: "clamp(14px, 2.6vw, 24px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        boxSizing: "border-box"
      },
      children: [
        /* @__PURE__ */ x.jsxs("div", { style: { textAlign: "center" }, children: [
          /* @__PURE__ */ x.jsxs("div", { style: { fontSize: "14px", fontWeight: 700, color: "#0F172A" }, children: [
            "Dice Face ",
            a,
            " Preview (512 × 512)"
          ] }),
          /* @__PURE__ */ x.jsx("div", { style: { fontSize: "11.5px", color: "#64748B", marginTop: "2px" }, children: "Drag to frame and zoom into a square" })
        ] }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            style: {
              width: "clamp(164px, 34vh, 210px)",
              height: "clamp(164px, 34vh, 210px)",
              padding: 0,
              overflow: "hidden",
              borderRadius: "16px",
              backgroundColor: "transparent",
              border: "2px solid rgba(15, 23, 42, 0.16)",
              boxShadow: "0 8px 20px rgba(15, 23, 42, 0.12)",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            },
            children: g ? /* @__PURE__ */ x.jsx(
              "div",
              {
                style: {
                  fontSize: "12px",
                  color: "#DC2626",
                  textAlign: "center",
                  padding: "8px"
                },
                children: g
              }
            ) : /* @__PURE__ */ x.jsx(
              "canvas",
              {
                ref: f,
                width: en,
                height: en,
                onPointerDown: k,
                onPointerMove: U,
                onPointerUp: V,
                onPointerCancel: V,
                style: {
                  width: "100%",
                  height: "100%",
                  cursor: h ? "grab" : "wait",
                  touchAction: "none",
                  backgroundColor: "transparent"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "label",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              width: "100%",
              maxWidth: "220px",
              fontSize: "12px",
              color: "#475569",
              fontWeight: 600
            },
            children: [
              /* @__PURE__ */ x.jsx("span", { children: "Zoom" }),
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  type: "range",
                  min: 1,
                  max: 3,
                  step: 0.05,
                  value: b,
                  disabled: !h || l,
                  onChange: (L) => S(Number(L.target.value)),
                  style: { flex: 1, accentColor: "#15868F" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              disabled: !h || !!g || l,
              onClick: () => void K(),
              style: {
                padding: "7px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: h && !g && !l ? "#15868F" : "#CBD5E1",
                color: h && !g && !l ? "#FFFFFF" : "#64748B",
                fontSize: "13px",
                fontWeight: 600,
                cursor: h && !g && !l ? "pointer" : "not-allowed"
              },
              children: l ? "Saving..." : "Save 512px Face"
            }
          ),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              disabled: l,
              onClick: u,
              style: {
                padding: "7px 12px",
                borderRadius: "8px",
                border: "1px solid rgba(15, 23, 42, 0.16)",
                backgroundColor: "#F8FAFC",
                color: "#475569",
                fontSize: "13px",
                fontWeight: 600,
                cursor: l ? "not-allowed" : "pointer"
              },
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
};
function mh() {
  var l;
  if (typeof window > "u" || typeof document > "u")
    return "dark";
  const r = document.documentElement, a = r.getAttribute("data-theme");
  return a === "light" || a === "dark" ? a : r.classList.contains("dark") ? "dark" : (l = window.matchMedia) != null && l.call(window, "(prefers-color-scheme: light)").matches ? "light" : "dark";
}
const hh = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "4" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "8.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "15.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "12", cy: "12", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "8.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "15.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" })
    ]
  }
), uf = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
      /* @__PURE__ */ x.jsx("path", { d: "M12 9v4" }),
      /* @__PURE__ */ x.jsx("path", { d: "M12 17h.01" })
    ]
  }
), G_ = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "M18 6 6 18" }),
      /* @__PURE__ */ x.jsx("path", { d: "m6 6 12 12" })
    ]
  }
), X_ = ({
  width: r = "100%",
  height: a = "100%",
  mode: l,
  theme: u,
  initialState: c = "unrolled",
  speed: f = 1,
  config: d,
  isLoading: m = !1,
  onConfigSave: g,
  onFaceIconUpload: y,
  onRestart: h,
  fingerprint: v,
  hideControls: b = !1,
  rollOnDieClick: S = !1,
  rollOnMount: z = !1,
  sharePosition: C = "bottom-right",
  shareTheme: E = "default",
  shareTitle: k = "InfoDice",
  shareDescription: U = "Interactive 3D InfoDice and unrolled card grid on Modern Flash.",
  shareImage: V = "/info-dice-og.png",
  onStateChange: K,
  onCardSelect: L,
  onComplete: Z,
  shareRightOffset: F,
  className: D = "",
  style: G
}) => {
  const [$, te] = Y.useState(null), le = d ?? $ ?? t6, re = Y.useMemo(() => n6(le), [le]), [pe, he] = Y.useState(mh), j = l ?? u ?? pe, X = j === "dark", ee = !!(z && c === "die"), [I, oe] = Y.useState(
    ee ? "rolling" : c
  ), [_e, Ne] = Y.useState(null), [ct, T] = Y.useState(null);
  Y.useEffect(() => {
    T(null), Tt(null);
  }, [_e]);
  const [J, ce] = Y.useState(0), [se, xe] = Y.useState(ee), [Te, ze] = Y.useState(!1), [ie, ge] = Y.useState(!1), [Gt, gn] = Y.useState(!1), [Dn, Tt] = Y.useState(null), st = Y.useRef(null), [Fe, qt] = Y.useState(
    v === void 0 ? "resolving..." : null
  ), [Wa, tn] = Y.useState(
    v !== void 0
  );
  Y.useEffect(() => {
    if (v !== void 0) {
      tn(!0);
      return;
    }
    let W = !1;
    tn(!1);
    async function ae() {
      try {
        const Oe = await (await Fy.load()).get();
        if (W) return;
        const Ce = Oe.visitorId;
        if (qt(Ce), d === void 0)
          try {
            const ft = await fetch(`/api/infodice?id=${encodeURIComponent(Ce)}`);
            if (ft.ok && !W) {
              const Lt = await ft.json();
              !W && Lt.config && te(Lt.config);
            }
          } catch {
          }
      } catch {
        W || qt("unavailable");
      } finally {
        W || tn(!0);
      }
    }
    return ae(), () => {
      W = !0;
    };
  }, [v, d]);
  const Sl = Wa && !m, _t = v !== void 0 ? v : Fe, wa = Y.useRef(null), Ni = Y.useRef(null), Ta = Y.useRef([]), wl = Y.useRef(null), ki = Y.useRef(null), nn = Y.useRef(null), za = Y.useRef(null), Aa = Y.useRef(!1), os = Y.useRef(null), Pa = Y.useRef(null), Ea = Y.useRef(null), Ra = Y.useRef(ee);
  Y.useEffect(() => {
    var Oe, Ce;
    if (l || u || typeof window > "u") return;
    const W = () => he(mh()), ae = new MutationObserver(W);
    ae.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"]
    });
    const P = (Oe = window.matchMedia) == null ? void 0 : Oe.call(window, "(prefers-color-scheme: light)");
    return (Ce = P == null ? void 0 : P.addEventListener) == null || Ce.call(P, "change", W), () => {
      var ft;
      ae.disconnect(), (ft = P == null ? void 0 : P.removeEventListener) == null || ft.call(P, "change", W);
    };
  }, [l, u]), Y.useEffect(() => {
    K == null || K(I);
  }, [I, K]), Y.useEffect(() => () => {
    var W, ae;
    (W = Ea.current) == null || W.kill(), (ae = za.current) == null || ae.kill();
  }, []), Y.useEffect(() => {
    var ae;
    if (_e === null || !nn.current) return;
    const W = nn.current;
    if ((ae = za.current) == null || ae.kill(), Aa.current = !1, Ye.killTweensOf(W), Ca()) {
      Ye.set(W, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    Ye.fromTo(
      W,
      { opacity: 0, scale: 0.94, y: 8 },
      { opacity: 1, scale: 1, y: 0, duration: 0.28 / Math.max(0.25, f), ease: "back.out(1.3)" }
    );
  }, [_e, f]), Y.useEffect(() => {
    if (I !== "unrolled") return;
    const W = Ni.current, ae = Ta.current.filter((P) => P !== null);
    if (ae.length !== 0) {
      if (Ye.killTweensOf(ae), Ye.set(ae, {
        opacity: 1,
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        borderRadius: "14px"
      }), Ca()) {
        W && Ye.set(W, { opacity: 1 });
        return;
      }
      W && Ye.fromTo(
        W,
        { opacity: 0 },
        { opacity: 1, duration: 0.25 / Math.max(0.25, f), ease: "power2.out" }
      ), Ye.fromTo(
        ae,
        { scale: 0.88, y: 14 },
        {
          scale: 1,
          y: 0,
          duration: 0.36 / Math.max(0.25, f),
          ease: "back.out(1.25)",
          stagger: 0.035,
          clearProps: "transform"
        }
      );
    }
  }, [I, f]);
  const Fi = Y.useCallback(
    (W, ae) => {
      ce(ae), Ne(ae), L == null || L(W.id);
    },
    [L]
  ), $a = Y.useCallback(() => {
    var ae;
    if (Aa.current) return;
    const W = nn.current;
    if (!W || Ca()) {
      (ae = za.current) == null || ae.kill(), Aa.current = !1, Ne(null);
      return;
    }
    Aa.current = !0, Ye.killTweensOf(W), za.current = Ye.to(W, {
      opacity: 0,
      scale: 0.92,
      y: 10,
      duration: 0.2 / Math.max(0.25, f),
      ease: "power2.in",
      onComplete: () => {
        Aa.current = !1, za.current = null, Ne(null);
      }
    });
  }, [f]);
  Y.useEffect(() => {
    if (I !== "unrolled" || _e === null || typeof document > "u")
      return;
    const W = (ae) => {
      const P = nn.current;
      P && (P.contains(ae.target) || $a());
    };
    return document.addEventListener("pointerdown", W), () => {
      document.removeEventListener("pointerdown", W);
    };
  }, [I, _e, $a]);
  const cs = Y.useCallback(() => {
    var Mr;
    if (I === "wrapping" || I === "die" || I === "rolling")
      return;
    Ne(null), xe(!1);
    const W = Ni.current, ae = Ta.current.filter((Tl) => Tl !== null);
    if (!W || ae.length === 0 || Ca()) {
      Ra.current = !0, xe(!0), oe("rolling");
      return;
    }
    oe("wrapping"), (Mr = Ea.current) == null || Mr.kill();
    const Oe = (W.parentElement ?? W).getBoundingClientRect(), Ce = 0.62 / Math.max(0.25, f), ft = typeof window < "u" ? Math.min(340, window.innerWidth * 0.72, window.innerHeight * 0.56) : 280, Lt = ft * 0.62, In = Oe.left + Oe.width / 2, gt = Oe.top + Oe.height / 2 - 32 - 10 / 320 * ft, He = Lt * 0.48, jn = [
      { ox: -He * 0.42, oy: He * 0.22, rx: -18, ry: 28, rz: 0, z: He, opacity: 1 },
      { ox: He * 0.82, oy: He * 0.14, rx: -18, ry: 72, rz: 0, z: He * 0.25, opacity: 0.88 },
      { ox: He * 0.42, oy: -He * 0.22, rx: 18, ry: -48, rz: 0, z: -He * 0.6, opacity: 0.42 },
      { ox: -He * 0.82, oy: -He * 0.14, rx: -18, ry: -58, rz: 0, z: He * 0.25, opacity: 0.88 },
      { ox: 0, oy: -He * 0.85, rx: 58, ry: 0, rz: 24, z: He * 0.3, opacity: 0.9 },
      { ox: 0, oy: He * 0.85, rx: -58, ry: 0, rz: -24, z: -He * 0.3, opacity: 0.55 }
    ], Ba = Ye.timeline({
      onComplete: () => {
        Ra.current = !0, xe(!0), oe("rolling");
      }
    });
    ae.forEach((Tl, Or) => {
      const ra = Tl.getBoundingClientRect(), Vi = ra.left + ra.width / 2, ds = ra.top + ra.height / 2, ua = jn[Or % jn.length], ro = In + ua.ox - Vi, uo = gt + ua.oy - ds, Lr = ra.width > 0 ? Math.max(0.95, Math.min(1.35, Lt / ra.width)) : 1.05;
      Ba.to(
        Tl,
        {
          transformPerspective: 900,
          x: ro,
          y: uo,
          z: ua.z,
          scale: Lr,
          rotationX: ua.rx,
          rotationY: ua.ry,
          rotationZ: ua.rz,
          borderRadius: "18px",
          opacity: ua.opacity,
          duration: Ce,
          ease: "power3.in"
        },
        Or * 0.025
      );
    }), Ba.to(
      ae,
      {
        opacity: 0,
        duration: Ce * 0.32,
        ease: "power2.in"
      },
      Ce * 0.88
    ), Ea.current = Ba;
  }, [I, f, Z]);
  Y.useEffect(() => {
    if (I !== "rolling" || !Ra.current) return;
    const W = requestAnimationFrame(() => {
      Ra.current && Pa.current && (Ra.current = !1, Pa.current.roll());
    });
    return () => cancelAnimationFrame(W);
  }, [I]), Y.useEffect(() => {
    I !== "die" && I !== "rolling" || !ki.current || (Ye.killTweensOf(ki.current), Ye.set(ki.current, { opacity: 1, scale: 1, y: 0, clearProps: "transform,opacity" }));
  }, [I, se]);
  const Kt = Y.useCallback(() => {
    var Oe, Ce;
    if (se) return;
    const W = ((Oe = Pa.current) == null ? void 0 : Oe.getFrontCard()) ?? re[0], ae = re.findIndex((ft) => ft.id === W.id), P = ae >= 0 ? ae : 0;
    (Ce = Ea.current) == null || Ce.kill(), xe(!1), ce(P), oe("unrolled"), Ne(P), L == null || L(W.id);
  }, [re, se, L]), no = Y.useCallback(() => {
    var W;
    (W = Ea.current) == null || W.kill(), xe(!1), Ne(null), ce(0), oe("unrolled");
  }, []), Hi = Y.useCallback(() => {
    var W;
    se || I !== "die" && I !== "rolling" || (oe("rolling"), xe(!0), (W = Pa.current) == null || W.roll());
  }, [se, I]), ao = Y.useCallback(() => {
    xe(!1);
  }, []), la = Y.useCallback(
    async (W, ae) => {
      if (_e === null) return !1;
      const P = W === "appName" ? { ...le, appName: ae } : {
        ...le,
        faces: le.faces.map(
          (Oe, Ce) => Ce === _e ? { ...Oe, [W]: ae } : Oe
        )
      };
      if (g) {
        const Oe = await g(P);
        return Oe && d === void 0 && te(P), Oe;
      }
      if (!_t || _t === "resolving..." || _t === "unavailable")
        return te(P), !0;
      try {
        const Oe = await fetch("/api/infodice", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: _t, config: P })
        });
        if (!Oe.ok) return !1;
        const Ce = await Oe.json();
        return te(Ce.config ?? P), !0;
      } catch {
        return !1;
      }
    },
    [le, d, g, _e, _t]
  ), ss = Y.useCallback(
    (W) => {
      var P;
      const ae = (P = W.target.files) == null ? void 0 : P[0];
      W.target.value = "", !(!ae || _e === null) && Tt(ae);
    },
    [_e]
  ), io = Y.useCallback(
    async (W) => {
      if (_e === null) return;
      const ae = _e + 1;
      ze(!0);
      try {
        if (y) {
          const ft = await y(ae, W);
          ft && d === void 0 && te({
            ...le,
            faces: le.faces.map(
              (Lt, In) => In === _e ? { ...Lt, icon: ft } : Lt
            )
          }), Tt(null);
          return;
        }
        if (!_t || _t === "resolving..." || _t === "unavailable")
          return;
        const P = new FormData();
        P.append("id", _t), P.append("face", String(ae)), P.append("file", W);
        const Oe = await fetch("/api/infodice/upload", {
          method: "POST",
          body: P
        });
        if (!Oe.ok) return;
        const Ce = await Oe.json();
        Ce.config ? te(Ce.config) : Ce.iconUrl && te({
          ...le,
          faces: le.faces.map(
            (ft, Lt) => Lt === _e ? { ...ft, icon: Ce.iconUrl } : ft
          )
        }), Tt(null);
      } finally {
        ze(!1);
      }
    },
    [le, d, y, _e, _t]
  ), fs = Y.useCallback(async () => {
    if (!ie) {
      ge(!0);
      try {
        h ? await h() : _t && _t !== "resolving..." && _t !== "unavailable" && await fetch(
          `/api/infodice?id=${encodeURIComponent(_t)}`,
          { method: "DELETE" }
        ).catch(() => {
        }), te(null), Ne(null), T(null), Tt(null), gn(!1), Z == null || Z();
      } finally {
        ge(!1);
      }
    }
  }, [ie, Z, h, _t]);
  Y.useEffect(() => {
    const W = (ae) => {
      var In;
      if (ae.defaultPrevented) return;
      const P = ae.target;
      if (P instanceof HTMLElement && (P.tagName === "INPUT" || P.tagName === "TEXTAREA" || P.isContentEditable))
        return;
      const Oe = typeof window < "u" && window.innerWidth >= 640 ? 3 : 2, Ce = re.length, ft = Ce + 1, Lt = (gt) => {
        var He, jn;
        ce(gt), gt < Ce ? (He = Ta.current[gt]) == null || He.focus() : (jn = wl.current) == null || jn.focus();
      };
      if (ae.key === "Escape") {
        Gt ? (ae.preventDefault(), ie || gn(!1)) : I === "unrolled" && _e !== null ? (ae.preventDefault(), $a()) : I === "rolling" ? (ae.preventDefault(), xe(!1), oe("die")) : I === "die" && (ae.preventDefault(), no());
        return;
      }
      if (ae.key === "Enter") {
        if (((In = document.activeElement) == null ? void 0 : In.closest('[data-role="stage-controls"]')) !== null) return;
        if (I === "die" || I === "rolling") {
          ae.preventDefault(), Hi();
          return;
        }
        if (I === "unrolled")
          if (ae.preventDefault(), _e !== null)
            $a();
          else {
            const He = J < Ce ? J : 0, jn = re[He] ?? re[0];
            Fi(jn, He);
          }
        return;
      }
      if (I === "unrolled" && _e === null) {
        let gt = null;
        ae.key === "ArrowRight" ? gt = (J + 1) % ft : ae.key === "ArrowLeft" ? gt = (J - 1 + ft) % ft : ae.key === "ArrowDown" ? J < Ce ? gt = J + Oe < Ce ? J + Oe : Ce : gt = 0 : ae.key === "ArrowUp" && (J >= Ce ? gt = Ce - 1 : J - Oe >= 0 ? gt = J - Oe : gt = Ce), gt !== null && (ae.preventDefault(), Lt(gt));
      }
    };
    return window.addEventListener("keydown", W), () => window.removeEventListener("keydown", W);
  }, [
    re,
    J,
    $a,
    Fi,
    ie,
    _e,
    Gt,
    I,
    no,
    Hi
  ]);
  const lo = le.backgroundColor ?? Ou.palette.primary, Ui = "#F8FAFC";
  return Sl ? /* @__PURE__ */ x.jsxs(
    "div",
    {
      ref: wa,
      className: `flash-info-dice ${D}`.trim(),
      role: "region",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        width: r,
        height: a,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(14px, 2.5vh, 24px)",
        backgroundColor: lo,
        color: Ui,
        overflow: "hidden",
        padding: "clamp(12px, 2.5vh, 24px) 16px",
        boxSizing: "border-box",
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTapHighlightColor: "transparent",
        WebkitTouchCallout: "none",
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
        ...G
      },
      children: [
        /* @__PURE__ */ x.jsx("style", { children: `
        .flash-info-dice,
        .flash-info-dice * {
          -webkit-tap-highlight-color: transparent;
          -webkit-touch-callout: none;
        }
        .flash-info-dice-grid-wrap {
          position: relative;
          width: 100%;
          max-width: min(460px, 86vw);
        }
        .flash-info-dice-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (min-width: 640px) {
          .flash-info-dice-grid-wrap {
            max-width: min(600px, 68dvh);
          }
          .flash-info-dice-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }
        }
        .flash-info-dice-card:focus-visible {
          outline: 3px solid #15868F;
          outline-offset: 3px;
        }
      ` }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            style: C === "bottom-center" ? {
              position: "absolute",
              bottom: "clamp(2px, 0.8vh, 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 36,
              display: "flex",
              justifyContent: "center"
            } : {
              position: "absolute",
              bottom: "clamp(12px, 2vh, 20px)",
              right: F ?? "clamp(12px, 2vw, 24px)",
              zIndex: 36,
              display: "flex",
              justifyContent: "flex-end"
            },
            children: /* @__PURE__ */ x.jsx(
              C_,
              {
                size: "fat",
                tone: "light",
                title: k,
                description: U,
                image: V,
                dialogTheme: E
              }
            )
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "main",
          {
            style: {
              flex: 1,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              minHeight: 0
            },
            children: [
              (I === "unrolled" || I === "wrapping") && /* @__PURE__ */ x.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ x.jsxs("div", { className: "flash-info-dice-grid-wrap", children: [
                    /* @__PURE__ */ x.jsx(
                      "nav",
                      {
                        ref: Ni,
                        "aria-label": "Six Dice Faces",
                        className: "flash-info-dice-grid",
                        children: re.map((W, ae) => {
                          const P = J === ae;
                          return /* @__PURE__ */ x.jsx(
                            "button",
                            {
                              ref: (Ce) => {
                                Ta.current[ae] = Ce;
                              },
                              type: "button",
                              className: "flash-info-dice-card",
                              "aria-label": `${W.question} (${W.title}): ${W.subheader}`,
                              onMouseEnter: (Ce) => {
                                ce(ae), Fu(Ce.currentTarget);
                              },
                              onMouseLeave: (Ce) => Uu(Ce.currentTarget),
                              onPointerDown: (Ce) => Hu(Ce.currentTarget),
                              onFocus: () => ce(ae),
                              onClick: (Ce) => {
                                Xc(Ce.currentTarget), Fi(W, ae);
                              },
                              style: {
                                position: "relative",
                                width: "100%",
                                aspectRatio: "1 / 1",
                                minHeight: "44px",
                                padding: W.image ? 0 : "10%",
                                borderRadius: "14px",
                                overflow: W.image ? "hidden" : void 0,
                                border: W.image ? P ? "2px solid #15868F" : "none" : I === "wrapping" ? "2px solid #FFFFFF" : P ? "2px solid #15868F" : `2px solid ${X ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.16)"}`,
                                backgroundColor: W.image ? "transparent" : "#FFFFFF",
                                boxShadow: P ? "0 0 0 2px rgba(21, 134, 143, 0.35)" : "0 8px 20px rgba(0, 0, 0, 0.22)",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxSizing: "border-box",
                                willChange: "transform"
                              },
                              children: W.image ? /* @__PURE__ */ x.jsx(
                                "img",
                                {
                                  src: W.image,
                                  alt: W.title,
                                  draggable: !1,
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    pointerEvents: "none"
                                  }
                                }
                              ) : /* @__PURE__ */ x.jsx(
                                "svg",
                                {
                                  viewBox: "0 0 100 100",
                                  "aria-hidden": "true",
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    pointerEvents: "none"
                                  },
                                  children: /* @__PURE__ */ x.jsx(
                                    Cf,
                                    {
                                      faceId: "front",
                                      value: ae + 1,
                                      lightIntensity: 1
                                    }
                                  )
                                }
                              )
                            },
                            W.id
                          );
                        })
                      }
                    ),
                    I === "unrolled" && _e !== null && (() => {
                      const W = re[_e] ?? re[0], ae = _e + 1;
                      return /* @__PURE__ */ x.jsxs(
                        "article",
                        {
                          ref: nn,
                          "aria-label": W.question,
                          style: {
                            position: "absolute",
                            inset: 0,
                            zIndex: 15,
                            borderRadius: "14px",
                            backgroundColor: "#FFFFFF",
                            color: "#0F172A",
                            border: "2px solid rgba(15, 23, 42, 0.14)",
                            boxShadow: "0 14px 34px rgba(0, 0, 0, 0.28)",
                            padding: "clamp(16px, 3vw, 28px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            gap: "12px",
                            boxSizing: "border-box",
                            overflow: "hidden"
                          },
                          children: [
                            /* @__PURE__ */ x.jsx(
                              "input",
                              {
                                ref: st,
                                type: "file",
                                accept: "image/*,.svg",
                                "aria-label": `Upload image file for face ${ae}`,
                                onChange: ss,
                                style: { display: "none" }
                              }
                            ),
                            /* @__PURE__ */ x.jsxs(
                              "button",
                              {
                                type: "button",
                                disabled: Te,
                                "aria-label": `Upload image for face ${ae}`,
                                title: Te ? "Uploading..." : "Upload face image",
                                onMouseEnter: (P) => Fu(P.currentTarget),
                                onMouseLeave: (P) => Uu(P.currentTarget),
                                onPointerDown: (P) => Hu(P.currentTarget),
                                onClick: (P) => {
                                  var Oe;
                                  P.stopPropagation(), Xc(P.currentTarget), (Oe = st.current) == null || Oe.click();
                                },
                                style: {
                                  position: "relative",
                                  width: "92px",
                                  height: "92px",
                                  padding: W.image ? 0 : "8px",
                                  borderRadius: "16px",
                                  backgroundColor: W.image ? "transparent" : "#F8FAFC",
                                  border: "1.5px solid rgba(15, 23, 42, 0.16)",
                                  boxShadow: "0 4px 10px rgba(15, 23, 42, 0.1)",
                                  boxSizing: "border-box",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  marginTop: "clamp(-20px, -2.5vh, -10px)",
                                  marginBottom: "clamp(6px, 1.5vh, 12px)",
                                  cursor: Te ? "wait" : "pointer",
                                  opacity: Te ? 0.65 : 1,
                                  willChange: "transform"
                                },
                                children: [
                                  W.image ? /* @__PURE__ */ x.jsx(
                                    "img",
                                    {
                                      src: W.image,
                                      alt: W.title,
                                      draggable: !1,
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "14px",
                                        pointerEvents: "none"
                                      }
                                    }
                                  ) : /* @__PURE__ */ x.jsx(
                                    "svg",
                                    {
                                      viewBox: "0 0 100 100",
                                      "aria-hidden": "true",
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ x.jsx(
                                        Cf,
                                        {
                                          faceId: "front",
                                          value: ae,
                                          lightIntensity: 1
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ x.jsx(
                                    "span",
                                    {
                                      "aria-hidden": "true",
                                      style: {
                                        position: "absolute",
                                        bottom: "-6px",
                                        right: "-6px",
                                        width: "26px",
                                        height: "26px",
                                        borderRadius: "9999px",
                                        backgroundColor: "#FFFFFF",
                                        color: "#0F172A",
                                        border: "1.5px solid rgba(15, 23, 42, 0.18)",
                                        boxShadow: "0 2px 6px rgba(15, 23, 42, 0.18)",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ x.jsx(l6, {})
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ x.jsx(
                              "div",
                              {
                                "data-role": "stage-controls",
                                style: {
                                  position: "absolute",
                                  top: "14px",
                                  right: "14px"
                                },
                                children: /* @__PURE__ */ x.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: "flash-info-dice-card",
                                    "aria-label": "Close card",
                                    onMouseEnter: (P) => Fu(P.currentTarget),
                                    onMouseLeave: (P) => Uu(P.currentTarget),
                                    onPointerDown: (P) => Hu(P.currentTarget),
                                    onClick: (P) => {
                                      Xc(P.currentTarget), $a();
                                    },
                                    style: {
                                      width: "44px",
                                      height: "44px",
                                      padding: 0,
                                      border: "none",
                                      background: "transparent",
                                      color: "#475569",
                                      borderRadius: "9999px",
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      cursor: "pointer",
                                      willChange: "transform"
                                    },
                                    children: /* @__PURE__ */ x.jsx(G_, {})
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ x.jsxs("div", { style: { maxWidth: "460px", width: "100%" }, children: [
                              /* @__PURE__ */ x.jsx(
                                Ru,
                                {
                                  value: W.question,
                                  label: "title",
                                  isEditing: ct === "title",
                                  onStartEdit: () => T("title"),
                                  onCancel: () => T(null),
                                  onSave: (P) => la("title", P),
                                  maxLength: 120,
                                  containerStyle: { width: "100%" },
                                  renderDisplay: (P) => /* @__PURE__ */ x.jsx(
                                    "h2",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(18px, 2.6vw, 22px)",
                                        fontWeight: 700,
                                        letterSpacing: "-0.02em",
                                        color: "#0F172A"
                                      },
                                      children: P
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ x.jsx(
                                Ru,
                                {
                                  value: W.subheader,
                                  label: "subtitle",
                                  isEditing: ct === "subtitle",
                                  onStartEdit: () => T("subtitle"),
                                  onCancel: () => T(null),
                                  onSave: (P) => la("subtitle", P),
                                  maxLength: 200,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: (P) => /* @__PURE__ */ x.jsx(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(13px, 1.8vw, 14.5px)",
                                        fontWeight: 600,
                                        lineHeight: 1.4,
                                        color: "#1E293B"
                                      },
                                      children: P
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ x.jsx(
                                Ru,
                                {
                                  value: W.body,
                                  label: "body",
                                  isEditing: ct === "body",
                                  onStartEdit: () => T("body"),
                                  onCancel: () => T(null),
                                  onSave: (P) => la("body", P),
                                  multiline: !0,
                                  maxLength: 2e3,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: (P) => /* @__PURE__ */ x.jsx(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(12px, 1.6vw, 13.5px)",
                                        lineHeight: 1.5,
                                        color: "#475569"
                                      },
                                      children: P
                                    }
                                  )
                                }
                              )
                            ] }),
                            /* @__PURE__ */ x.jsxs(
                              "div",
                              {
                                style: {
                                  display: "inline-flex",
                                  flexWrap: "wrap",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "6px",
                                  padding: "4px 10px",
                                  borderRadius: "999px",
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  backgroundColor: "#F1F5F9",
                                  color: "#475569",
                                  maxWidth: "100%"
                                },
                                children: [
                                  /* @__PURE__ */ x.jsx(
                                    Ru,
                                    {
                                      value: W.wLabel,
                                      label: "chip label",
                                      isEditing: ct === "chipLabel",
                                      onStartEdit: () => T("chipLabel"),
                                      onCancel: () => T(null),
                                      onSave: (P) => la("chipLabel", P),
                                      maxLength: 40,
                                      renderDisplay: (P) => /* @__PURE__ */ x.jsx("span", { children: P })
                                    }
                                  ),
                                  /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true", children: "·" }),
                                  /* @__PURE__ */ x.jsx(
                                    Ru,
                                    {
                                      value: W.product,
                                      label: "app name",
                                      isEditing: ct === "appName",
                                      onStartEdit: () => T("appName"),
                                      onCancel: () => T(null),
                                      onSave: (P) => la("appName", P),
                                      maxLength: 64,
                                      allowEmpty: !1,
                                      renderDisplay: (P) => /* @__PURE__ */ x.jsx("span", { children: P })
                                    }
                                  )
                                ]
                              }
                            ),
                            Dn && /* @__PURE__ */ x.jsx(
                              Y_,
                              {
                                file: Dn,
                                faceNumber: ae,
                                isUploading: Te,
                                onCancel: () => Tt(null),
                                onConfirm: io
                              }
                            )
                          ]
                        }
                      );
                    })()
                  ] })
                }
              ),
              (I === "die" || I === "rolling") && /* @__PURE__ */ x.jsx(
                "div",
                {
                  ref: os,
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ x.jsx(
                    i6,
                    {
                      ref: Pa,
                      mode: j,
                      autoSpin: I === "die",
                      isRolling: se,
                      speed: f,
                      cards: re,
                      onDieClick: S ? Hi : Kt,
                      onRollComplete: ao
                    }
                  )
                }
              ),
              !b && /* @__PURE__ */ x.jsxs(
                "div",
                {
                  "data-role": "stage-controls",
                  style: {
                    height: "52px",
                    marginTop: "clamp(12px, 2vh, 20px)",
                    marginBottom: "clamp(12px, 2vh, 20px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    flexShrink: 0
                  },
                  children: [
                    I === "unrolled" && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                      /* @__PURE__ */ x.jsx(
                        Dc,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ x.jsx(uf, {}),
                          disabled: ie,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => gn(!0)
                        }
                      ),
                      /* @__PURE__ */ x.jsx(
                        Dc,
                        {
                          ref: wl,
                          variant: "primary",
                          size: "md",
                          label: "Roll",
                          ariaLabel: "Wrap into 3D Die and roll",
                          leadingIcon: /* @__PURE__ */ x.jsx(hh, {}),
                          onClick: cs
                        }
                      )
                    ] }),
                    (I === "die" || I === "rolling") && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                      /* @__PURE__ */ x.jsx(
                        Dc,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ x.jsx(uf, {}),
                          disabled: ie,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => gn(!0)
                        }
                      ),
                      /* @__PURE__ */ x.jsx(
                        Dc,
                        {
                          ref: ki,
                          variant: "primary",
                          size: "md",
                          label: "Roll again",
                          ariaLabel: "Roll the die again",
                          leadingIcon: /* @__PURE__ */ x.jsx(hh, {}),
                          disabled: se,
                          onClick: Hi
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        Gt && /* @__PURE__ */ x.jsx(
          "div",
          {
            role: "alertdialog",
            "aria-modal": "true",
            "aria-labelledby": "infodice-restart-title",
            "aria-describedby": "infodice-restart-desc",
            onClick: () => {
              ie || gn(!1);
            },
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 50,
              backgroundColor: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            children: /* @__PURE__ */ x.jsxs(
              "div",
              {
                onClick: (W) => W.stopPropagation(),
                style: {
                  width: "100%",
                  maxWidth: "340px",
                  borderRadius: "16px",
                  backgroundColor: "#FFFFFF",
                  color: "#0F172A",
                  border: "1.5px solid rgba(15, 23, 42, 0.14)",
                  boxShadow: "0 20px 44px rgba(0, 0, 0, 0.32)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  textAlign: "center"
                },
                children: [
                  /* @__PURE__ */ x.jsx(
                    "div",
                    {
                      style: {
                        width: "40px",
                        height: "40px",
                        margin: "0 auto",
                        borderRadius: "9999px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      children: /* @__PURE__ */ x.jsx(uf, {})
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "h3",
                    {
                      id: "infodice-restart-title",
                      style: {
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#0F172A"
                      },
                      children: "Delete customisation?"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "p",
                    {
                      id: "infodice-restart-desc",
                      style: {
                        margin: 0,
                        fontSize: "13px",
                        lineHeight: 1.45,
                        color: "#475569"
                      },
                      children: "This will delete your saved text and custom dice face images and return to the game menu."
                    }
                  ),
                  /* @__PURE__ */ x.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        marginTop: "4px"
                      },
                      children: [
                        /* @__PURE__ */ x.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: ie,
                            onClick: () => gn(!1),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "1px solid rgba(15, 23, 42, 0.16)",
                              backgroundColor: "#F8FAFC",
                              color: "#334155",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: ie ? "not-allowed" : "pointer"
                            },
                            children: "No"
                          }
                        ),
                        /* @__PURE__ */ x.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: ie,
                            onClick: () => void fs(),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "none",
                              backgroundColor: ie ? "#FCA5A5" : "#DC2626",
                              color: "#FFFFFF",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: ie ? "wait" : "pointer"
                            },
                            children: ie ? "Deleting..." : "Yes"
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
      ]
    }
  ) : /* @__PURE__ */ x.jsx(
    "div",
    {
      ref: wa,
      className: D,
      "aria-busy": "true",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        position: "relative",
        width: r,
        height: a,
        overflow: "hidden",
        backgroundColor: lo,
        ...G
      }
    }
  );
}, Sf = {
  id: "infodice",
  name: "InfoDice Flash Movie",
  version: "1.0.0",
  description: "Interactive 3D InfoDice and unrolled card grid on the Modern Flash stage.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%"
  }
};
function Z_(r) {
  const a = r.container, l = $8.createRoot(a);
  let u = {
    ...Sf.defaultProps,
    ...r.props,
    onComplete: () => {
      var f;
      (f = r.onComplete) == null || f.call(r), r.dispatchEvent("flash:complete", { id: Sf.id });
    }
  };
  const c = (f) => {
    l.render(q8.createElement(X_, f));
  };
  return c(u), {
    play() {
      c(u);
    },
    pause() {
      c(u);
    },
    stop() {
      c(u);
    },
    destroy() {
      try {
        l.unmount();
      } catch (f) {
        console.warn("[InfoDiceMovie] Error during root unmount:", f);
      }
    },
    setProps(f) {
      u = {
        ...u,
        ...f
      }, c(u);
    }
  };
}
const Q_ = {
  manifest: Sf,
  mount: Z_
};
var ph;
typeof window < "u" && ((ph = window.FlashPlayer) == null || ph.registerMovie(Q_));
export {
  Q_ as default,
  Q_ as definition,
  Sf as manifest,
  Z_ as mount
};
