function Ef(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const l in r)
        if (l !== "default" && !(l in e)) {
          const o = Object.getOwnPropertyDescriptor(r, l);
          o &&
            Object.defineProperty(
              e,
              l,
              o.get ? o : { enumerable: !0, get: () => r[l] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const o of l)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && r(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const o = {};
    return (
      l.integrity && (o.integrity = l.integrity),
      l.referrerPolicy && (o.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : l.crossOrigin === "anonymous"
        ? (o.credentials = "omit")
        : (o.credentials = "same-origin"),
      o
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const o = n(l);
    fetch(l.href, o);
  }
})();
function kf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ta = { exports: {} },
  Zl = {},
  Ra = { exports: {} },
  F = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Or = Symbol.for("react.element"),
  Nf = Symbol.for("react.portal"),
  jf = Symbol.for("react.fragment"),
  Cf = Symbol.for("react.strict_mode"),
  Pf = Symbol.for("react.profiler"),
  Tf = Symbol.for("react.provider"),
  Rf = Symbol.for("react.context"),
  Lf = Symbol.for("react.forward_ref"),
  _f = Symbol.for("react.suspense"),
  $f = Symbol.for("react.memo"),
  Of = Symbol.for("react.lazy"),
  iu = Symbol.iterator;
function Mf(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (iu && e[iu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var La = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  _a = Object.assign,
  $a = {};
function In(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = $a),
    (this.updater = n || La);
}
In.prototype.isReactComponent = {};
In.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
In.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Oa() {}
Oa.prototype = In.prototype;
function ts(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = $a),
    (this.updater = n || La);
}
var ns = (ts.prototype = new Oa());
ns.constructor = ts;
_a(ns, In.prototype);
ns.isPureReactComponent = !0;
var su = Array.isArray,
  Ma = Object.prototype.hasOwnProperty,
  rs = { current: null },
  Fa = { key: !0, ref: !0, __self: !0, __source: !0 };
function za(e, t, n) {
  var r,
    l = {},
    o = null,
    i = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (o = "" + t.key),
    t))
      Ma.call(t, r) && !Fa.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((s = e.defaultProps), s)) l[r] === void 0 && (l[r] = s[r]);
  return {
    $$typeof: Or,
    type: e,
    key: o,
    ref: i,
    props: l,
    _owner: rs.current,
  };
}
function Ff(e, t) {
  return {
    $$typeof: Or,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function ls(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Or;
}
function zf(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var uu = /\/+/g;
function So(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? zf("" + e.key)
    : t.toString(36);
}
function ul(e, t, n, r, l) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (o) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Or:
          case Nf:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (l = l(i)),
      (e = r === "" ? "." + So(i, 0) : r),
      su(l)
        ? ((n = ""),
          e != null && (n = e.replace(uu, "$&/") + "/"),
          ul(l, t, n, "", function (c) {
            return c;
          }))
        : l != null &&
          (ls(l) &&
            (l = Ff(
              l,
              n +
                (!l.key || (i && i.key === l.key)
                  ? ""
                  : ("" + l.key).replace(uu, "$&/") + "/") +
                e
            )),
          t.push(l)),
      1
    );
  if (((i = 0), (r = r === "" ? "." : r + ":"), su(e)))
    for (var s = 0; s < e.length; s++) {
      o = e[s];
      var u = r + So(o, s);
      i += ul(o, t, n, u, l);
    }
  else if (((u = Mf(e)), typeof u == "function"))
    for (e = u.call(e), s = 0; !(o = e.next()).done; )
      (o = o.value), (u = r + So(o, s++)), (i += ul(o, t, n, u, l));
  else if (o === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return i;
}
function Hr(e, t, n) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    ul(e, r, "", "", function (o) {
      return t.call(n, o, l++);
    }),
    r
  );
}
function Df(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ve = { current: null },
  al = { transition: null },
  If = {
    ReactCurrentDispatcher: ve,
    ReactCurrentBatchConfig: al,
    ReactCurrentOwner: rs,
  };
F.Children = {
  map: Hr,
  forEach: function (e, t, n) {
    Hr(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Hr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Hr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!ls(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
F.Component = In;
F.Fragment = jf;
F.Profiler = Pf;
F.PureComponent = ts;
F.StrictMode = Cf;
F.Suspense = _f;
F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = If;
F.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = _a({}, e.props),
    l = e.key,
    o = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((o = t.ref), (i = rs.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var s = e.type.defaultProps;
    for (u in t)
      Ma.call(t, u) &&
        !Fa.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: Or, type: e.type, key: l, ref: o, props: r, _owner: i };
};
F.createContext = function (e) {
  return (
    (e = {
      $$typeof: Rf,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Tf, _context: e }),
    (e.Consumer = e)
  );
};
F.createElement = za;
F.createFactory = function (e) {
  var t = za.bind(null, e);
  return (t.type = e), t;
};
F.createRef = function () {
  return { current: null };
};
F.forwardRef = function (e) {
  return { $$typeof: Lf, render: e };
};
F.isValidElement = ls;
F.lazy = function (e) {
  return { $$typeof: Of, _payload: { _status: -1, _result: e }, _init: Df };
};
F.memo = function (e, t) {
  return { $$typeof: $f, type: e, compare: t === void 0 ? null : t };
};
F.startTransition = function (e) {
  var t = al.transition;
  al.transition = {};
  try {
    e();
  } finally {
    al.transition = t;
  }
};
F.unstable_act = function () {
  throw Error("act(...) is not supported in production builds of React.");
};
F.useCallback = function (e, t) {
  return ve.current.useCallback(e, t);
};
F.useContext = function (e) {
  return ve.current.useContext(e);
};
F.useDebugValue = function () {};
F.useDeferredValue = function (e) {
  return ve.current.useDeferredValue(e);
};
F.useEffect = function (e, t) {
  return ve.current.useEffect(e, t);
};
F.useId = function () {
  return ve.current.useId();
};
F.useImperativeHandle = function (e, t, n) {
  return ve.current.useImperativeHandle(e, t, n);
};
F.useInsertionEffect = function (e, t) {
  return ve.current.useInsertionEffect(e, t);
};
F.useLayoutEffect = function (e, t) {
  return ve.current.useLayoutEffect(e, t);
};
F.useMemo = function (e, t) {
  return ve.current.useMemo(e, t);
};
F.useReducer = function (e, t, n) {
  return ve.current.useReducer(e, t, n);
};
F.useRef = function (e) {
  return ve.current.useRef(e);
};
F.useState = function (e) {
  return ve.current.useState(e);
};
F.useSyncExternalStore = function (e, t, n) {
  return ve.current.useSyncExternalStore(e, t, n);
};
F.useTransition = function () {
  return ve.current.useTransition();
};
F.version = "18.2.0";
Ra.exports = F;
var p = Ra.exports;
const O = kf(p),
  Rn = Ef({ __proto__: null, default: O }, [p]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Af = p,
  Uf = Symbol.for("react.element"),
  Bf = Symbol.for("react.fragment"),
  Hf = Object.prototype.hasOwnProperty,
  Vf = Af.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Wf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Da(e, t, n) {
  var r,
    l = {},
    o = null,
    i = null;
  n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
  for (r in t) Hf.call(t, r) && !Wf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
  return {
    $$typeof: Uf,
    type: e,
    key: o,
    ref: i,
    props: l,
    _owner: Vf.current,
  };
}
Zl.Fragment = Bf;
Zl.jsx = Da;
Zl.jsxs = Da;
Ta.exports = Zl;
var a = Ta.exports,
  bo = {},
  Ia = { exports: {} },
  $e = {},
  Aa = { exports: {} },
  Ua = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(T, j) {
    var _ = T.length;
    T.push(j);
    e: for (; 0 < _; ) {
      var M = (_ - 1) >>> 1,
        U = T[M];
      if (0 < l(U, j)) (T[M] = j), (T[_] = U), (_ = M);
      else break e;
    }
  }
  function n(T) {
    return T.length === 0 ? null : T[0];
  }
  function r(T) {
    if (T.length === 0) return null;
    var j = T[0],
      _ = T.pop();
    if (_ !== j) {
      T[0] = _;
      e: for (var M = 0, U = T.length, Y = U >>> 1; M < Y; ) {
        var me = 2 * (M + 1) - 1,
          Hn = T[me],
          lt = me + 1,
          Ht = T[lt];
        if (0 > l(Hn, _))
          lt < U && 0 > l(Ht, Hn)
            ? ((T[M] = Ht), (T[lt] = _), (M = lt))
            : ((T[M] = Hn), (T[me] = _), (M = me));
        else if (lt < U && 0 > l(Ht, _)) (T[M] = Ht), (T[lt] = _), (M = lt);
        else break e;
      }
    }
    return j;
  }
  function l(T, j) {
    var _ = T.sortIndex - j.sortIndex;
    return _ !== 0 ? _ : T.id - j.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function () {
      return o.now();
    };
  } else {
    var i = Date,
      s = i.now();
    e.unstable_now = function () {
      return i.now() - s;
    };
  }
  var u = [],
    c = [],
    m = 1,
    h = null,
    v = 3,
    x = !1,
    w = !1,
    y = !1,
    L = typeof setTimeout == "function" ? setTimeout : null,
    f = typeof clearTimeout == "function" ? clearTimeout : null,
    d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(T) {
    for (var j = n(c); j !== null; ) {
      if (j.callback === null) r(c);
      else if (j.startTime <= T)
        r(c), (j.sortIndex = j.expirationTime), t(u, j);
      else break;
      j = n(c);
    }
  }
  function S(T) {
    if (((y = !1), g(T), !w))
      if (n(u) !== null) (w = !0), yt(k);
      else {
        var j = n(c);
        j !== null && Ze(S, j.startTime - T);
      }
  }
  function k(T, j) {
    (w = !1), y && ((y = !1), f(P), (P = -1)), (x = !0);
    var _ = v;
    try {
      for (
        g(j), h = n(u);
        h !== null && (!(h.expirationTime > j) || (T && !le()));

      ) {
        var M = h.callback;
        if (typeof M == "function") {
          (h.callback = null), (v = h.priorityLevel);
          var U = M(h.expirationTime <= j);
          (j = e.unstable_now()),
            typeof U == "function" ? (h.callback = U) : h === n(u) && r(u),
            g(j);
        } else r(u);
        h = n(u);
      }
      if (h !== null) var Y = !0;
      else {
        var me = n(c);
        me !== null && Ze(S, me.startTime - j), (Y = !1);
      }
      return Y;
    } finally {
      (h = null), (v = _), (x = !1);
    }
  }
  var C = !1,
    N = null,
    P = -1,
    D = 5,
    $ = -1;
  function le() {
    return !(e.unstable_now() - $ < D);
  }
  function te() {
    if (N !== null) {
      var T = e.unstable_now();
      $ = T;
      var j = !0;
      try {
        j = N(!0, T);
      } finally {
        j ? pe() : ((C = !1), (N = null));
      }
    } else C = !1;
  }
  var pe;
  if (typeof d == "function")
    pe = function () {
      d(te);
    };
  else if (typeof MessageChannel < "u") {
    var on = new MessageChannel(),
      Bn = on.port2;
    (on.port1.onmessage = te),
      (pe = function () {
        Bn.postMessage(null);
      });
  } else
    pe = function () {
      L(te, 0);
    };
  function yt(T) {
    (N = T), C || ((C = !0), pe());
  }
  function Ze(T, j) {
    P = L(function () {
      T(e.unstable_now());
    }, j);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (T) {
      T.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      w || x || ((w = !0), yt(k));
    }),
    (e.unstable_forceFrameRate = function (T) {
      0 > T || 125 < T
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (D = 0 < T ? Math.floor(1e3 / T) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return v;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (T) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = v;
      }
      var _ = v;
      v = j;
      try {
        return T();
      } finally {
        v = _;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (T, j) {
      switch (T) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          T = 3;
      }
      var _ = v;
      v = T;
      try {
        return j();
      } finally {
        v = _;
      }
    }),
    (e.unstable_scheduleCallback = function (T, j, _) {
      var M = e.unstable_now();
      switch (
        (typeof _ == "object" && _ !== null
          ? ((_ = _.delay), (_ = typeof _ == "number" && 0 < _ ? M + _ : M))
          : (_ = M),
        T)
      ) {
        case 1:
          var U = -1;
          break;
        case 2:
          U = 250;
          break;
        case 5:
          U = 1073741823;
          break;
        case 4:
          U = 1e4;
          break;
        default:
          U = 5e3;
      }
      return (
        (U = _ + U),
        (T = {
          id: m++,
          callback: j,
          priorityLevel: T,
          startTime: _,
          expirationTime: U,
          sortIndex: -1,
        }),
        _ > M
          ? ((T.sortIndex = _),
            t(c, T),
            n(u) === null &&
              T === n(c) &&
              (y ? (f(P), (P = -1)) : (y = !0), Ze(S, _ - M)))
          : ((T.sortIndex = U), t(u, T), w || x || ((w = !0), yt(k))),
        T
      );
    }),
    (e.unstable_shouldYield = le),
    (e.unstable_wrapCallback = function (T) {
      var j = v;
      return function () {
        var _ = v;
        v = j;
        try {
          return T.apply(this, arguments);
        } finally {
          v = _;
        }
      };
    });
})(Ua);
Aa.exports = Ua;
var Qf = Aa.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ba = p,
  _e = Qf;
function E(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Ha = new Set(),
  hr = {};
function rn(e, t) {
  Ln(e, t), Ln(e + "Capture", t);
}
function Ln(e, t) {
  for (hr[e] = t, e = 0; e < t.length; e++) Ha.add(t[e]);
}
var ft = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  qo = Object.prototype.hasOwnProperty,
  Gf =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  au = {},
  cu = {};
function Kf(e) {
  return qo.call(cu, e)
    ? !0
    : qo.call(au, e)
    ? !1
    : Gf.test(e)
    ? (cu[e] = !0)
    : ((au[e] = !0), !1);
}
function Yf(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Xf(e, t, n, r) {
  if (t === null || typeof t > "u" || Yf(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function ye(e, t, n, r, l, o, i) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = o),
    (this.removeEmptyString = i);
}
var ue = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ue[e] = new ye(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ue[t] = new ye(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ue[e] = new ye(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ue[e] = new ye(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ue[e] = new ye(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ue[e] = new ye(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ue[e] = new ye(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ue[e] = new ye(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ue[e] = new ye(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var os = /[\-:]([a-z])/g;
function is(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(os, is);
    ue[t] = new ye(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(os, is);
    ue[t] = new ye(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(os, is);
  ue[t] = new ye(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ue[e] = new ye(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ue.xlinkHref = new ye(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ue[e] = new ye(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ss(e, t, n, r) {
  var l = ue.hasOwnProperty(t) ? ue[t] : null;
  (l !== null
    ? l.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Xf(t, n, l, r) && (n = null),
    r || l === null
      ? Kf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
      ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
      : ((t = l.attributeName),
        (r = l.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((l = l.type),
            (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var vt = Ba.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Vr = Symbol.for("react.element"),
  an = Symbol.for("react.portal"),
  cn = Symbol.for("react.fragment"),
  us = Symbol.for("react.strict_mode"),
  ei = Symbol.for("react.profiler"),
  Va = Symbol.for("react.provider"),
  Wa = Symbol.for("react.context"),
  as = Symbol.for("react.forward_ref"),
  ti = Symbol.for("react.suspense"),
  ni = Symbol.for("react.suspense_list"),
  cs = Symbol.for("react.memo"),
  St = Symbol.for("react.lazy"),
  Qa = Symbol.for("react.offscreen"),
  du = Symbol.iterator;
function Vn(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (du && e[du]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var K = Object.assign,
  Eo;
function er(e) {
  if (Eo === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Eo = (t && t[1]) || "";
    }
  return (
    `
` +
    Eo +
    e
  );
}
var ko = !1;
function No(e, t) {
  if (!e || ko) return "";
  ko = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var l = c.stack.split(`
`),
          o = r.stack.split(`
`),
          i = l.length - 1,
          s = o.length - 1;
        1 <= i && 0 <= s && l[i] !== o[s];

      )
        s--;
      for (; 1 <= i && 0 <= s; i--, s--)
        if (l[i] !== o[s]) {
          if (i !== 1 || s !== 1)
            do
              if ((i--, s--, 0 > s || l[i] !== o[s])) {
                var u =
                  `
` + l[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= i && 0 <= s);
          break;
        }
    }
  } finally {
    (ko = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? er(e) : "";
}
function Zf(e) {
  switch (e.tag) {
    case 5:
      return er(e.type);
    case 16:
      return er("Lazy");
    case 13:
      return er("Suspense");
    case 19:
      return er("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = No(e.type, !1)), e;
    case 11:
      return (e = No(e.type.render, !1)), e;
    case 1:
      return (e = No(e.type, !0)), e;
    default:
      return "";
  }
}
function ri(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case cn:
      return "Fragment";
    case an:
      return "Portal";
    case ei:
      return "Profiler";
    case us:
      return "StrictMode";
    case ti:
      return "Suspense";
    case ni:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Wa:
        return (e.displayName || "Context") + ".Consumer";
      case Va:
        return (e._context.displayName || "Context") + ".Provider";
      case as:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case cs:
        return (
          (t = e.displayName || null), t !== null ? t : ri(e.type) || "Memo"
        );
      case St:
        (t = e._payload), (e = e._init);
        try {
          return ri(e(t));
        } catch {}
    }
  return null;
}
function Jf(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ri(t);
    case 8:
      return t === us ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Dt(e) {
  switch (typeof e) {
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
function Ga(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function bf(e) {
  var t = Ga(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      o = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (i) {
          (r = "" + i), o.call(this, i);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (i) {
          r = "" + i;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Wr(e) {
  e._valueTracker || (e._valueTracker = bf(e));
}
function Ka(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Ga(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function wl(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function li(e, t) {
  var n = t.checked;
  return K({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function fu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = Dt(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function Ya(e, t) {
  (t = t.checked), t != null && ss(e, "checked", t, !1);
}
function oi(e, t) {
  Ya(e, t);
  var n = Dt(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? ii(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && ii(e, t.type, Dt(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function pu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function ii(e, t, n) {
  (t !== "number" || wl(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var tr = Array.isArray;
function Sn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      (l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Dt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        (e[l].selected = !0), r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function si(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(E(91));
  return K({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function mu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(E(92));
      if (tr(n)) {
        if (1 < n.length) throw Error(E(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: Dt(n) };
}
function Xa(e, t) {
  var n = Dt(t.value),
    r = Dt(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function hu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Za(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ui(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Za(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var Qr,
  Ja = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Qr = Qr || document.createElement("div"),
          Qr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Qr.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function gr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ir = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  qf = ["Webkit", "ms", "Moz", "O"];
Object.keys(ir).forEach(function (e) {
  qf.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (ir[t] = ir[e]);
  });
});
function ba(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (ir.hasOwnProperty(e) && ir[e])
    ? ("" + t).trim()
    : t + "px";
}
function qa(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        l = ba(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l);
    }
}
var ep = K(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function ai(e, t) {
  if (t) {
    if (ep[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(E(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(E(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(E(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(E(62));
  }
}
function ci(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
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
var di = null;
function ds(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var fi = null,
  En = null,
  kn = null;
function gu(e) {
  if ((e = zr(e))) {
    if (typeof fi != "function") throw Error(E(280));
    var t = e.stateNode;
    t && ((t = to(t)), fi(e.stateNode, e.type, t));
  }
}
function ec(e) {
  En ? (kn ? kn.push(e) : (kn = [e])) : (En = e);
}
function tc() {
  if (En) {
    var e = En,
      t = kn;
    if (((kn = En = null), gu(e), t)) for (e = 0; e < t.length; e++) gu(t[e]);
  }
}
function nc(e, t) {
  return e(t);
}
function rc() {}
var jo = !1;
function lc(e, t, n) {
  if (jo) return e(t, n);
  jo = !0;
  try {
    return nc(e, t, n);
  } finally {
    (jo = !1), (En !== null || kn !== null) && (rc(), tc());
  }
}
function vr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = to(n);
  if (r === null) return null;
  n = r[t];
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
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(E(231, t, typeof n));
  return n;
}
var pi = !1;
if (ft)
  try {
    var Wn = {};
    Object.defineProperty(Wn, "passive", {
      get: function () {
        pi = !0;
      },
    }),
      window.addEventListener("test", Wn, Wn),
      window.removeEventListener("test", Wn, Wn);
  } catch {
    pi = !1;
  }
function tp(e, t, n, r, l, o, i, s, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (m) {
    this.onError(m);
  }
}
var sr = !1,
  Sl = null,
  El = !1,
  mi = null,
  np = {
    onError: function (e) {
      (sr = !0), (Sl = e);
    },
  };
function rp(e, t, n, r, l, o, i, s, u) {
  (sr = !1), (Sl = null), tp.apply(np, arguments);
}
function lp(e, t, n, r, l, o, i, s, u) {
  if ((rp.apply(this, arguments), sr)) {
    if (sr) {
      var c = Sl;
      (sr = !1), (Sl = null);
    } else throw Error(E(198));
    El || ((El = !0), (mi = c));
  }
}
function ln(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function oc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function vu(e) {
  if (ln(e) !== e) throw Error(E(188));
}
function op(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = ln(e)), t === null)) throw Error(E(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var o = l.alternate;
    if (o === null) {
      if (((r = l.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === o.child) {
      for (o = l.child; o; ) {
        if (o === n) return vu(l), e;
        if (o === r) return vu(l), t;
        o = o.sibling;
      }
      throw Error(E(188));
    }
    if (n.return !== r.return) (n = l), (r = o);
    else {
      for (var i = !1, s = l.child; s; ) {
        if (s === n) {
          (i = !0), (n = l), (r = o);
          break;
        }
        if (s === r) {
          (i = !0), (r = l), (n = o);
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = o.child; s; ) {
          if (s === n) {
            (i = !0), (n = o), (r = l);
            break;
          }
          if (s === r) {
            (i = !0), (r = o), (n = l);
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(E(189));
      }
    }
    if (n.alternate !== r) throw Error(E(190));
  }
  if (n.tag !== 3) throw Error(E(188));
  return n.stateNode.current === n ? e : t;
}
function ic(e) {
  return (e = op(e)), e !== null ? sc(e) : null;
}
function sc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = sc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var uc = _e.unstable_scheduleCallback,
  yu = _e.unstable_cancelCallback,
  ip = _e.unstable_shouldYield,
  sp = _e.unstable_requestPaint,
  Z = _e.unstable_now,
  up = _e.unstable_getCurrentPriorityLevel,
  fs = _e.unstable_ImmediatePriority,
  ac = _e.unstable_UserBlockingPriority,
  kl = _e.unstable_NormalPriority,
  ap = _e.unstable_LowPriority,
  cc = _e.unstable_IdlePriority,
  Jl = null,
  tt = null;
function cp(e) {
  if (tt && typeof tt.onCommitFiberRoot == "function")
    try {
      tt.onCommitFiberRoot(Jl, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Ke = Math.clz32 ? Math.clz32 : pp,
  dp = Math.log,
  fp = Math.LN2;
function pp(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((dp(e) / fp) | 0)) | 0;
}
var Gr = 64,
  Kr = 4194304;
function nr(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Nl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    o = e.pingedLanes,
    i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? (r = nr(s)) : ((o &= i), o !== 0 && (r = nr(o)));
  } else (i = n & ~l), i !== 0 ? (r = nr(i)) : o !== 0 && (r = nr(o));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & l) &&
    ((l = r & -r), (o = t & -t), l >= o || (l === 16 && (o & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - Ke(t)), (l = 1 << n), (r |= e[n]), (t &= ~l);
  return r;
}
function mp(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function hp(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      l = e.expirationTimes,
      o = e.pendingLanes;
    0 < o;

  ) {
    var i = 31 - Ke(o),
      s = 1 << i,
      u = l[i];
    u === -1
      ? (!(s & n) || s & r) && (l[i] = mp(s, t))
      : u <= t && (e.expiredLanes |= s),
      (o &= ~s);
  }
}
function hi(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function dc() {
  var e = Gr;
  return (Gr <<= 1), !(Gr & 4194240) && (Gr = 64), e;
}
function Co(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Mr(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Ke(t)),
    (e[t] = n);
}
function gp(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Ke(n),
      o = 1 << l;
    (t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~o);
  }
}
function ps(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Ke(n),
      l = 1 << r;
    (l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l);
  }
}
var A = 0;
function fc(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var pc,
  ms,
  mc,
  hc,
  gc,
  gi = !1,
  Yr = [],
  Rt = null,
  Lt = null,
  _t = null,
  yr = new Map(),
  xr = new Map(),
  kt = [],
  vp =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function xu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Rt = null;
      break;
    case "dragenter":
    case "dragleave":
      Lt = null;
      break;
    case "mouseover":
    case "mouseout":
      _t = null;
      break;
    case "pointerover":
    case "pointerout":
      yr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      xr.delete(t.pointerId);
  }
}
function Qn(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [l],
      }),
      t !== null && ((t = zr(t)), t !== null && ms(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function yp(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return (Rt = Qn(Rt, e, t, n, r, l)), !0;
    case "dragenter":
      return (Lt = Qn(Lt, e, t, n, r, l)), !0;
    case "mouseover":
      return (_t = Qn(_t, e, t, n, r, l)), !0;
    case "pointerover":
      var o = l.pointerId;
      return yr.set(o, Qn(yr.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return (
        (o = l.pointerId), xr.set(o, Qn(xr.get(o) || null, e, t, n, r, l)), !0
      );
  }
  return !1;
}
function vc(e) {
  var t = Qt(e.target);
  if (t !== null) {
    var n = ln(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = oc(n)), t !== null)) {
          (e.blockedOn = t),
            gc(e.priority, function () {
              mc(n);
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
function cl(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = vi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (di = r), n.target.dispatchEvent(r), (di = null);
    } else return (t = zr(n)), t !== null && ms(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function wu(e, t, n) {
  cl(e) && n.delete(t);
}
function xp() {
  (gi = !1),
    Rt !== null && cl(Rt) && (Rt = null),
    Lt !== null && cl(Lt) && (Lt = null),
    _t !== null && cl(_t) && (_t = null),
    yr.forEach(wu),
    xr.forEach(wu);
}
function Gn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    gi ||
      ((gi = !0),
      _e.unstable_scheduleCallback(_e.unstable_NormalPriority, xp)));
}
function wr(e) {
  function t(l) {
    return Gn(l, e);
  }
  if (0 < Yr.length) {
    Gn(Yr[0], e);
    for (var n = 1; n < Yr.length; n++) {
      var r = Yr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Rt !== null && Gn(Rt, e),
      Lt !== null && Gn(Lt, e),
      _t !== null && Gn(_t, e),
      yr.forEach(t),
      xr.forEach(t),
      n = 0;
    n < kt.length;
    n++
  )
    (r = kt[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < kt.length && ((n = kt[0]), n.blockedOn === null); )
    vc(n), n.blockedOn === null && kt.shift();
}
var Nn = vt.ReactCurrentBatchConfig,
  jl = !0;
function wp(e, t, n, r) {
  var l = A,
    o = Nn.transition;
  Nn.transition = null;
  try {
    (A = 1), hs(e, t, n, r);
  } finally {
    (A = l), (Nn.transition = o);
  }
}
function Sp(e, t, n, r) {
  var l = A,
    o = Nn.transition;
  Nn.transition = null;
  try {
    (A = 4), hs(e, t, n, r);
  } finally {
    (A = l), (Nn.transition = o);
  }
}
function hs(e, t, n, r) {
  if (jl) {
    var l = vi(e, t, n, r);
    if (l === null) zo(e, t, r, Cl, n), xu(e, r);
    else if (yp(l, e, t, n, r)) r.stopPropagation();
    else if ((xu(e, r), t & 4 && -1 < vp.indexOf(e))) {
      for (; l !== null; ) {
        var o = zr(l);
        if (
          (o !== null && pc(o),
          (o = vi(e, t, n, r)),
          o === null && zo(e, t, r, Cl, n),
          o === l)
        )
          break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else zo(e, t, r, null, n);
  }
}
var Cl = null;
function vi(e, t, n, r) {
  if (((Cl = null), (e = ds(r)), (e = Qt(e)), e !== null))
    if (((t = ln(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = oc(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Cl = e), null;
}
function yc(e) {
  switch (e) {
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
    case "resize":
    case "seeked":
    case "submit":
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
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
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
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (up()) {
        case fs:
          return 1;
        case ac:
          return 4;
        case kl:
        case ap:
          return 16;
        case cc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Ct = null,
  gs = null,
  dl = null;
function xc() {
  if (dl) return dl;
  var e,
    t = gs,
    n = t.length,
    r,
    l = "value" in Ct ? Ct.value : Ct.textContent,
    o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++);
  return (dl = l.slice(e, 1 < r ? 1 - r : void 0));
}
function fl(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Xr() {
  return !0;
}
function Su() {
  return !1;
}
function Oe(e) {
  function t(n, r, l, o, i) {
    (this._reactName = n),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = o),
      (this.target = i),
      (this.currentTarget = null);
    for (var s in e)
      e.hasOwnProperty(s) && ((n = e[s]), (this[s] = n ? n(o) : o[s]));
    return (
      (this.isDefaultPrevented = (
        o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
      )
        ? Xr
        : Su),
      (this.isPropagationStopped = Su),
      this
    );
  }
  return (
    K(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Xr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Xr));
      },
      persist: function () {},
      isPersistent: Xr,
    }),
    t
  );
}
var An = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  vs = Oe(An),
  Fr = K({}, An, { view: 0, detail: 0 }),
  Ep = Oe(Fr),
  Po,
  To,
  Kn,
  bl = K({}, Fr, {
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
    getModifierState: ys,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Kn &&
            (Kn && e.type === "mousemove"
              ? ((Po = e.screenX - Kn.screenX), (To = e.screenY - Kn.screenY))
              : (To = Po = 0),
            (Kn = e)),
          Po);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : To;
    },
  }),
  Eu = Oe(bl),
  kp = K({}, bl, { dataTransfer: 0 }),
  Np = Oe(kp),
  jp = K({}, Fr, { relatedTarget: 0 }),
  Ro = Oe(jp),
  Cp = K({}, An, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Pp = Oe(Cp),
  Tp = K({}, An, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Rp = Oe(Tp),
  Lp = K({}, An, { data: 0 }),
  ku = Oe(Lp),
  _p = {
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
    MozPrintableKey: "Unidentified",
  },
  $p = {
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
    224: "Meta",
  },
  Op = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Mp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Op[e]) ? !!t[e] : !1;
}
function ys() {
  return Mp;
}
var Fp = K({}, Fr, {
    key: function (e) {
      if (e.key) {
        var t = _p[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = fl(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? $p[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ys,
    charCode: function (e) {
      return e.type === "keypress" ? fl(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? fl(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  zp = Oe(Fp),
  Dp = K({}, bl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Nu = Oe(Dp),
  Ip = K({}, Fr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ys,
  }),
  Ap = Oe(Ip),
  Up = K({}, An, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Bp = Oe(Up),
  Hp = K({}, bl, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Vp = Oe(Hp),
  Wp = [9, 13, 27, 32],
  xs = ft && "CompositionEvent" in window,
  ur = null;
ft && "documentMode" in document && (ur = document.documentMode);
var Qp = ft && "TextEvent" in window && !ur,
  wc = ft && (!xs || (ur && 8 < ur && 11 >= ur)),
  ju = String.fromCharCode(32),
  Cu = !1;
function Sc(e, t) {
  switch (e) {
    case "keyup":
      return Wp.indexOf(t.keyCode) !== -1;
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
function Ec(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var dn = !1;
function Gp(e, t) {
  switch (e) {
    case "compositionend":
      return Ec(t);
    case "keypress":
      return t.which !== 32 ? null : ((Cu = !0), ju);
    case "textInput":
      return (e = t.data), e === ju && Cu ? null : e;
    default:
      return null;
  }
}
function Kp(e, t) {
  if (dn)
    return e === "compositionend" || (!xs && Sc(e, t))
      ? ((e = xc()), (dl = gs = Ct = null), (dn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return wc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Yp = {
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
  week: !0,
};
function Pu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Yp[e.type] : t === "textarea";
}
function kc(e, t, n, r) {
  ec(r),
    (t = Pl(t, "onChange")),
    0 < t.length &&
      ((n = new vs("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var ar = null,
  Sr = null;
function Xp(e) {
  Mc(e, 0);
}
function ql(e) {
  var t = mn(e);
  if (Ka(t)) return e;
}
function Zp(e, t) {
  if (e === "change") return t;
}
var Nc = !1;
if (ft) {
  var Lo;
  if (ft) {
    var _o = "oninput" in document;
    if (!_o) {
      var Tu = document.createElement("div");
      Tu.setAttribute("oninput", "return;"),
        (_o = typeof Tu.oninput == "function");
    }
    Lo = _o;
  } else Lo = !1;
  Nc = Lo && (!document.documentMode || 9 < document.documentMode);
}
function Ru() {
  ar && (ar.detachEvent("onpropertychange", jc), (Sr = ar = null));
}
function jc(e) {
  if (e.propertyName === "value" && ql(Sr)) {
    var t = [];
    kc(t, Sr, e, ds(e)), lc(Xp, t);
  }
}
function Jp(e, t, n) {
  e === "focusin"
    ? (Ru(), (ar = t), (Sr = n), ar.attachEvent("onpropertychange", jc))
    : e === "focusout" && Ru();
}
function bp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return ql(Sr);
}
function qp(e, t) {
  if (e === "click") return ql(t);
}
function em(e, t) {
  if (e === "input" || e === "change") return ql(t);
}
function tm(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Xe = typeof Object.is == "function" ? Object.is : tm;
function Er(e, t) {
  if (Xe(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!qo.call(t, l) || !Xe(e[l], t[l])) return !1;
  }
  return !0;
}
function Lu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function _u(e, t) {
  var n = Lu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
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
    n = Lu(n);
  }
}
function Cc(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? Cc(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function Pc() {
  for (var e = window, t = wl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = wl(e.document);
  }
  return t;
}
function ws(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function nm(e) {
  var t = Pc(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Cc(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && ws(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          o = Math.min(r.start, l);
        (r = r.end === void 0 ? o : Math.min(r.end, l)),
          !e.extend && o > r && ((l = r), (r = o), (o = l)),
          (l = _u(n, o));
        var i = _u(n, r);
        l &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          o > r
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var rm = ft && "documentMode" in document && 11 >= document.documentMode,
  fn = null,
  yi = null,
  cr = null,
  xi = !1;
function $u(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  xi ||
    fn == null ||
    fn !== wl(r) ||
    ((r = fn),
    "selectionStart" in r && ws(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (cr && Er(cr, r)) ||
      ((cr = r),
      (r = Pl(yi, "onSelect")),
      0 < r.length &&
        ((t = new vs("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = fn))));
}
function Zr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var pn = {
    animationend: Zr("Animation", "AnimationEnd"),
    animationiteration: Zr("Animation", "AnimationIteration"),
    animationstart: Zr("Animation", "AnimationStart"),
    transitionend: Zr("Transition", "TransitionEnd"),
  },
  $o = {},
  Tc = {};
ft &&
  ((Tc = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete pn.animationend.animation,
    delete pn.animationiteration.animation,
    delete pn.animationstart.animation),
  "TransitionEvent" in window || delete pn.transitionend.transition);
function eo(e) {
  if ($o[e]) return $o[e];
  if (!pn[e]) return e;
  var t = pn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Tc) return ($o[e] = t[n]);
  return e;
}
var Rc = eo("animationend"),
  Lc = eo("animationiteration"),
  _c = eo("animationstart"),
  $c = eo("transitionend"),
  Oc = new Map(),
  Ou =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function At(e, t) {
  Oc.set(e, t), rn(t, [e]);
}
for (var Oo = 0; Oo < Ou.length; Oo++) {
  var Mo = Ou[Oo],
    lm = Mo.toLowerCase(),
    om = Mo[0].toUpperCase() + Mo.slice(1);
  At(lm, "on" + om);
}
At(Rc, "onAnimationEnd");
At(Lc, "onAnimationIteration");
At(_c, "onAnimationStart");
At("dblclick", "onDoubleClick");
At("focusin", "onFocus");
At("focusout", "onBlur");
At($c, "onTransitionEnd");
Ln("onMouseEnter", ["mouseout", "mouseover"]);
Ln("onMouseLeave", ["mouseout", "mouseover"]);
Ln("onPointerEnter", ["pointerout", "pointerover"]);
Ln("onPointerLeave", ["pointerout", "pointerover"]);
rn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
rn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
rn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
rn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
rn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
rn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var rr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  im = new Set("cancel close invalid load scroll toggle".split(" ").concat(rr));
function Mu(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), lp(r, t, void 0, e), (e.currentTarget = null);
}
function Mc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var i = r.length - 1; 0 <= i; i--) {
          var s = r[i],
            u = s.instance,
            c = s.currentTarget;
          if (((s = s.listener), u !== o && l.isPropagationStopped())) break e;
          Mu(l, s, c), (o = u);
        }
      else
        for (i = 0; i < r.length; i++) {
          if (
            ((s = r[i]),
            (u = s.instance),
            (c = s.currentTarget),
            (s = s.listener),
            u !== o && l.isPropagationStopped())
          )
            break e;
          Mu(l, s, c), (o = u);
        }
    }
  }
  if (El) throw ((e = mi), (El = !1), (mi = null), e);
}
function H(e, t) {
  var n = t[Ni];
  n === void 0 && (n = t[Ni] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Fc(t, e, 2, !1), n.add(r));
}
function Fo(e, t, n) {
  var r = 0;
  t && (r |= 4), Fc(n, e, r, t);
}
var Jr = "_reactListening" + Math.random().toString(36).slice(2);
function kr(e) {
  if (!e[Jr]) {
    (e[Jr] = !0),
      Ha.forEach(function (n) {
        n !== "selectionchange" && (im.has(n) || Fo(n, !1, e), Fo(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Jr] || ((t[Jr] = !0), Fo("selectionchange", !1, t));
  }
}
function Fc(e, t, n, r) {
  switch (yc(t)) {
    case 1:
      var l = wp;
      break;
    case 4:
      l = Sp;
      break;
    default:
      l = hs;
  }
  (n = l.bind(null, t, n, e)),
    (l = void 0),
    !pi ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
      ? e.addEventListener(t, n, { passive: l })
      : e.addEventListener(t, n, !1);
}
function zo(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var s = r.stateNode.containerInfo;
        if (s === l || (s.nodeType === 8 && s.parentNode === l)) break;
        if (i === 4)
          for (i = r.return; i !== null; ) {
            var u = i.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = i.stateNode.containerInfo),
              u === l || (u.nodeType === 8 && u.parentNode === l))
            )
              return;
            i = i.return;
          }
        for (; s !== null; ) {
          if (((i = Qt(s)), i === null)) return;
          if (((u = i.tag), u === 5 || u === 6)) {
            r = o = i;
            continue e;
          }
          s = s.parentNode;
        }
      }
      r = r.return;
    }
  lc(function () {
    var c = o,
      m = ds(n),
      h = [];
    e: {
      var v = Oc.get(e);
      if (v !== void 0) {
        var x = vs,
          w = e;
        switch (e) {
          case "keypress":
            if (fl(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = zp;
            break;
          case "focusin":
            (w = "focus"), (x = Ro);
            break;
          case "focusout":
            (w = "blur"), (x = Ro);
            break;
          case "beforeblur":
          case "afterblur":
            x = Ro;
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
            x = Eu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = Np;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Ap;
            break;
          case Rc:
          case Lc:
          case _c:
            x = Pp;
            break;
          case $c:
            x = Bp;
            break;
          case "scroll":
            x = Ep;
            break;
          case "wheel":
            x = Vp;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = Rp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = Nu;
        }
        var y = (t & 4) !== 0,
          L = !y && e === "scroll",
          f = y ? (v !== null ? v + "Capture" : null) : v;
        y = [];
        for (var d = c, g; d !== null; ) {
          g = d;
          var S = g.stateNode;
          if (
            (g.tag === 5 &&
              S !== null &&
              ((g = S),
              f !== null && ((S = vr(d, f)), S != null && y.push(Nr(d, S, g)))),
            L)
          )
            break;
          d = d.return;
        }
        0 < y.length &&
          ((v = new x(v, w, null, n, m)), h.push({ event: v, listeners: y }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((v = e === "mouseover" || e === "pointerover"),
          (x = e === "mouseout" || e === "pointerout"),
          v &&
            n !== di &&
            (w = n.relatedTarget || n.fromElement) &&
            (Qt(w) || w[pt]))
        )
          break e;
        if (
          (x || v) &&
          ((v =
            m.window === m
              ? m
              : (v = m.ownerDocument)
              ? v.defaultView || v.parentWindow
              : window),
          x
            ? ((w = n.relatedTarget || n.toElement),
              (x = c),
              (w = w ? Qt(w) : null),
              w !== null &&
                ((L = ln(w)), w !== L || (w.tag !== 5 && w.tag !== 6)) &&
                (w = null))
            : ((x = null), (w = c)),
          x !== w)
        ) {
          if (
            ((y = Eu),
            (S = "onMouseLeave"),
            (f = "onMouseEnter"),
            (d = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((y = Nu),
              (S = "onPointerLeave"),
              (f = "onPointerEnter"),
              (d = "pointer")),
            (L = x == null ? v : mn(x)),
            (g = w == null ? v : mn(w)),
            (v = new y(S, d + "leave", x, n, m)),
            (v.target = L),
            (v.relatedTarget = g),
            (S = null),
            Qt(m) === c &&
              ((y = new y(f, d + "enter", w, n, m)),
              (y.target = g),
              (y.relatedTarget = L),
              (S = y)),
            (L = S),
            x && w)
          )
            t: {
              for (y = x, f = w, d = 0, g = y; g; g = sn(g)) d++;
              for (g = 0, S = f; S; S = sn(S)) g++;
              for (; 0 < d - g; ) (y = sn(y)), d--;
              for (; 0 < g - d; ) (f = sn(f)), g--;
              for (; d--; ) {
                if (y === f || (f !== null && y === f.alternate)) break t;
                (y = sn(y)), (f = sn(f));
              }
              y = null;
            }
          else y = null;
          x !== null && Fu(h, v, x, y, !1),
            w !== null && L !== null && Fu(h, L, w, y, !0);
        }
      }
      e: {
        if (
          ((v = c ? mn(c) : window),
          (x = v.nodeName && v.nodeName.toLowerCase()),
          x === "select" || (x === "input" && v.type === "file"))
        )
          var k = Zp;
        else if (Pu(v))
          if (Nc) k = em;
          else {
            k = bp;
            var C = Jp;
          }
        else
          (x = v.nodeName) &&
            x.toLowerCase() === "input" &&
            (v.type === "checkbox" || v.type === "radio") &&
            (k = qp);
        if (k && (k = k(e, c))) {
          kc(h, k, n, m);
          break e;
        }
        C && C(e, v, c),
          e === "focusout" &&
            (C = v._wrapperState) &&
            C.controlled &&
            v.type === "number" &&
            ii(v, "number", v.value);
      }
      switch (((C = c ? mn(c) : window), e)) {
        case "focusin":
          (Pu(C) || C.contentEditable === "true") &&
            ((fn = C), (yi = c), (cr = null));
          break;
        case "focusout":
          cr = yi = fn = null;
          break;
        case "mousedown":
          xi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (xi = !1), $u(h, n, m);
          break;
        case "selectionchange":
          if (rm) break;
        case "keydown":
        case "keyup":
          $u(h, n, m);
      }
      var N;
      if (xs)
        e: {
          switch (e) {
            case "compositionstart":
              var P = "onCompositionStart";
              break e;
            case "compositionend":
              P = "onCompositionEnd";
              break e;
            case "compositionupdate":
              P = "onCompositionUpdate";
              break e;
          }
          P = void 0;
        }
      else
        dn
          ? Sc(e, n) && (P = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
      P &&
        (wc &&
          n.locale !== "ko" &&
          (dn || P !== "onCompositionStart"
            ? P === "onCompositionEnd" && dn && (N = xc())
            : ((Ct = m),
              (gs = "value" in Ct ? Ct.value : Ct.textContent),
              (dn = !0))),
        (C = Pl(c, P)),
        0 < C.length &&
          ((P = new ku(P, e, null, n, m)),
          h.push({ event: P, listeners: C }),
          N ? (P.data = N) : ((N = Ec(n)), N !== null && (P.data = N)))),
        (N = Qp ? Gp(e, n) : Kp(e, n)) &&
          ((c = Pl(c, "onBeforeInput")),
          0 < c.length &&
            ((m = new ku("onBeforeInput", "beforeinput", null, n, m)),
            h.push({ event: m, listeners: c }),
            (m.data = N)));
    }
    Mc(h, t);
  });
}
function Nr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Pl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e,
      o = l.stateNode;
    l.tag === 5 &&
      o !== null &&
      ((l = o),
      (o = vr(e, n)),
      o != null && r.unshift(Nr(e, o, l)),
      (o = vr(e, t)),
      o != null && r.push(Nr(e, o, l))),
      (e = e.return);
  }
  return r;
}
function sn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Fu(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n,
      u = s.alternate,
      c = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 &&
      c !== null &&
      ((s = c),
      l
        ? ((u = vr(n, o)), u != null && i.unshift(Nr(n, u, s)))
        : l || ((u = vr(n, o)), u != null && i.push(Nr(n, u, s)))),
      (n = n.return);
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var sm = /\r\n?/g,
  um = /\u0000|\uFFFD/g;
function zu(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      sm,
      `
`
    )
    .replace(um, "");
}
function br(e, t, n) {
  if (((t = zu(t)), zu(e) !== t && n)) throw Error(E(425));
}
function Tl() {}
var wi = null,
  Si = null;
function Ei(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ki = typeof setTimeout == "function" ? setTimeout : void 0,
  am = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Du = typeof Promise == "function" ? Promise : void 0,
  cm =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Du < "u"
      ? function (e) {
          return Du.resolve(null).then(e).catch(dm);
        }
      : ki;
function dm(e) {
  setTimeout(function () {
    throw e;
  });
}
function Do(e, t) {
  var n = t,
    r = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(l), wr(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = l;
  } while (n);
  wr(t);
}
function $t(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Iu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Un = Math.random().toString(36).slice(2),
  et = "__reactFiber$" + Un,
  jr = "__reactProps$" + Un,
  pt = "__reactContainer$" + Un,
  Ni = "__reactEvents$" + Un,
  fm = "__reactListeners$" + Un,
  pm = "__reactHandles$" + Un;
function Qt(e) {
  var t = e[et];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[pt] || n[et])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = Iu(e); e !== null; ) {
          if ((n = e[et])) return n;
          e = Iu(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function zr(e) {
  return (
    (e = e[et] || e[pt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function mn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(E(33));
}
function to(e) {
  return e[jr] || null;
}
var ji = [],
  hn = -1;
function Ut(e) {
  return { current: e };
}
function V(e) {
  0 > hn || ((e.current = ji[hn]), (ji[hn] = null), hn--);
}
function B(e, t) {
  hn++, (ji[hn] = e.current), (e.current = t);
}
var It = {},
  fe = Ut(It),
  Ee = Ut(!1),
  bt = It;
function _n(e, t) {
  var n = e.type.contextTypes;
  if (!n) return It;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    o;
  for (o in n) l[o] = t[o];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function ke(e) {
  return (e = e.childContextTypes), e != null;
}
function Rl() {
  V(Ee), V(fe);
}
function Au(e, t, n) {
  if (fe.current !== It) throw Error(E(168));
  B(fe, t), B(Ee, n);
}
function zc(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(E(108, Jf(e) || "Unknown", l));
  return K({}, n, r);
}
function Ll(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || It),
    (bt = fe.current),
    B(fe, e),
    B(Ee, Ee.current),
    !0
  );
}
function Uu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(E(169));
  n
    ? ((e = zc(e, t, bt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      V(Ee),
      V(fe),
      B(fe, e))
    : V(Ee),
    B(Ee, n);
}
var st = null,
  no = !1,
  Io = !1;
function Dc(e) {
  st === null ? (st = [e]) : st.push(e);
}
function mm(e) {
  (no = !0), Dc(e);
}
function Bt() {
  if (!Io && st !== null) {
    Io = !0;
    var e = 0,
      t = A;
    try {
      var n = st;
      for (A = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (st = null), (no = !1);
    } catch (l) {
      throw (st !== null && (st = st.slice(e + 1)), uc(fs, Bt), l);
    } finally {
      (A = t), (Io = !1);
    }
  }
  return null;
}
var gn = [],
  vn = 0,
  _l = null,
  $l = 0,
  ze = [],
  De = 0,
  qt = null,
  ut = 1,
  at = "";
function Vt(e, t) {
  (gn[vn++] = $l), (gn[vn++] = _l), (_l = e), ($l = t);
}
function Ic(e, t, n) {
  (ze[De++] = ut), (ze[De++] = at), (ze[De++] = qt), (qt = e);
  var r = ut;
  e = at;
  var l = 32 - Ke(r) - 1;
  (r &= ~(1 << l)), (n += 1);
  var o = 32 - Ke(t) + l;
  if (30 < o) {
    var i = l - (l % 5);
    (o = (r & ((1 << i) - 1)).toString(32)),
      (r >>= i),
      (l -= i),
      (ut = (1 << (32 - Ke(t) + l)) | (n << l) | r),
      (at = o + e);
  } else (ut = (1 << o) | (n << l) | r), (at = e);
}
function Ss(e) {
  e.return !== null && (Vt(e, 1), Ic(e, 1, 0));
}
function Es(e) {
  for (; e === _l; )
    (_l = gn[--vn]), (gn[vn] = null), ($l = gn[--vn]), (gn[vn] = null);
  for (; e === qt; )
    (qt = ze[--De]),
      (ze[De] = null),
      (at = ze[--De]),
      (ze[De] = null),
      (ut = ze[--De]),
      (ze[De] = null);
}
var Le = null,
  Re = null,
  W = !1,
  Qe = null;
function Ac(e, t) {
  var n = Ie(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function Bu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Le = e), (Re = $t(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Le = e), (Re = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = qt !== null ? { id: ut, overflow: at } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Ie(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Le = e),
            (Re = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Ci(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Pi(e) {
  if (W) {
    var t = Re;
    if (t) {
      var n = t;
      if (!Bu(e, t)) {
        if (Ci(e)) throw Error(E(418));
        t = $t(n.nextSibling);
        var r = Le;
        t && Bu(e, t)
          ? Ac(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (W = !1), (Le = e));
      }
    } else {
      if (Ci(e)) throw Error(E(418));
      (e.flags = (e.flags & -4097) | 2), (W = !1), (Le = e);
    }
  }
}
function Hu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Le = e;
}
function qr(e) {
  if (e !== Le) return !1;
  if (!W) return Hu(e), (W = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Ei(e.type, e.memoizedProps))),
    t && (t = Re))
  ) {
    if (Ci(e)) throw (Uc(), Error(E(418)));
    for (; t; ) Ac(e, t), (t = $t(t.nextSibling));
  }
  if ((Hu(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(E(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Re = $t(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Re = null;
    }
  } else Re = Le ? $t(e.stateNode.nextSibling) : null;
  return !0;
}
function Uc() {
  for (var e = Re; e; ) e = $t(e.nextSibling);
}
function $n() {
  (Re = Le = null), (W = !1);
}
function ks(e) {
  Qe === null ? (Qe = [e]) : Qe.push(e);
}
var hm = vt.ReactCurrentBatchConfig;
function Ve(e, t) {
  if (e && e.defaultProps) {
    (t = K({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
var Ol = Ut(null),
  Ml = null,
  yn = null,
  Ns = null;
function js() {
  Ns = yn = Ml = null;
}
function Cs(e) {
  var t = Ol.current;
  V(Ol), (e._currentValue = t);
}
function Ti(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function jn(e, t) {
  (Ml = e),
    (Ns = yn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Se = !0), (e.firstContext = null));
}
function Ue(e) {
  var t = e._currentValue;
  if (Ns !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), yn === null)) {
      if (Ml === null) throw Error(E(308));
      (yn = e), (Ml.dependencies = { lanes: 0, firstContext: e });
    } else yn = yn.next = e;
  return t;
}
var Gt = null;
function Ps(e) {
  Gt === null ? (Gt = [e]) : Gt.push(e);
}
function Bc(e, t, n, r) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), Ps(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    mt(e, r)
  );
}
function mt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var Et = !1;
function Ts(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Hc(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function ct(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Ot(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), z & 2)) {
    var l = r.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (r.pending = t),
      mt(e, n)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((t.next = t), Ps(r)) : ((t.next = l.next), (l.next = t)),
    (r.interleaved = t),
    mt(e, n)
  );
}
function pl(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), ps(e, n);
  }
}
function Vu(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var l = null,
      o = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var i = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        o === null ? (l = o = i) : (o = o.next = i), (n = n.next);
      } while (n !== null);
      o === null ? (l = o = t) : (o = o.next = t);
    } else l = o = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: o,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Fl(e, t, n, r) {
  var l = e.updateQueue;
  Et = !1;
  var o = l.firstBaseUpdate,
    i = l.lastBaseUpdate,
    s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var u = s,
      c = u.next;
    (u.next = null), i === null ? (o = c) : (i.next = c), (i = u);
    var m = e.alternate;
    m !== null &&
      ((m = m.updateQueue),
      (s = m.lastBaseUpdate),
      s !== i &&
        (s === null ? (m.firstBaseUpdate = c) : (s.next = c),
        (m.lastBaseUpdate = u)));
  }
  if (o !== null) {
    var h = l.baseState;
    (i = 0), (m = c = u = null), (s = o);
    do {
      var v = s.lane,
        x = s.eventTime;
      if ((r & v) === v) {
        m !== null &&
          (m = m.next =
            {
              eventTime: x,
              lane: 0,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            });
        e: {
          var w = e,
            y = s;
          switch (((v = t), (x = n), y.tag)) {
            case 1:
              if (((w = y.payload), typeof w == "function")) {
                h = w.call(x, h, v);
                break e;
              }
              h = w;
              break e;
            case 3:
              w.flags = (w.flags & -65537) | 128;
            case 0:
              if (
                ((w = y.payload),
                (v = typeof w == "function" ? w.call(x, h, v) : w),
                v == null)
              )
                break e;
              h = K({}, h, v);
              break e;
            case 2:
              Et = !0;
          }
        }
        s.callback !== null &&
          s.lane !== 0 &&
          ((e.flags |= 64),
          (v = l.effects),
          v === null ? (l.effects = [s]) : v.push(s));
      } else
        (x = {
          eventTime: x,
          lane: v,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null,
        }),
          m === null ? ((c = m = x), (u = h)) : (m = m.next = x),
          (i |= v);
      if (((s = s.next), s === null)) {
        if (((s = l.shared.pending), s === null)) break;
        (v = s),
          (s = v.next),
          (v.next = null),
          (l.lastBaseUpdate = v),
          (l.shared.pending = null);
      }
    } while (1);
    if (
      (m === null && (u = h),
      (l.baseState = u),
      (l.firstBaseUpdate = c),
      (l.lastBaseUpdate = m),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do (i |= l.lane), (l = l.next);
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    (tn |= i), (e.lanes = i), (e.memoizedState = h);
  }
}
function Wu(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = n), typeof l != "function"))
          throw Error(E(191, l));
        l.call(r);
      }
    }
}
var Vc = new Ba.Component().refs;
function Ri(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : K({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ro = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? ln(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ge(),
      l = Ft(e),
      o = ct(r, l);
    (o.payload = t),
      n != null && (o.callback = n),
      (t = Ot(e, o, l)),
      t !== null && (Ye(t, e, l, r), pl(t, e, l));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ge(),
      l = Ft(e),
      o = ct(r, l);
    (o.tag = 1),
      (o.payload = t),
      n != null && (o.callback = n),
      (t = Ot(e, o, l)),
      t !== null && (Ye(t, e, l, r), pl(t, e, l));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ge(),
      r = Ft(e),
      l = ct(n, r);
    (l.tag = 2),
      t != null && (l.callback = t),
      (t = Ot(e, l, r)),
      t !== null && (Ye(t, e, r, n), pl(t, e, r));
  },
};
function Qu(e, t, n, r, l, o, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, o, i)
      : t.prototype && t.prototype.isPureReactComponent
      ? !Er(n, r) || !Er(l, o)
      : !0
  );
}
function Wc(e, t, n) {
  var r = !1,
    l = It,
    o = t.contextType;
  return (
    typeof o == "object" && o !== null
      ? (o = Ue(o))
      : ((l = ke(t) ? bt : fe.current),
        (r = t.contextTypes),
        (o = (r = r != null) ? _n(e, l) : It)),
    (t = new t(n, o)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = ro),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    t
  );
}
function Gu(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ro.enqueueReplaceState(t, t.state, null);
}
function Li(e, t, n, r) {
  var l = e.stateNode;
  (l.props = n), (l.state = e.memoizedState), (l.refs = Vc), Ts(e);
  var o = t.contextType;
  typeof o == "object" && o !== null
    ? (l.context = Ue(o))
    : ((o = ke(t) ? bt : fe.current), (l.context = _n(e, o))),
    (l.state = e.memoizedState),
    (o = t.getDerivedStateFromProps),
    typeof o == "function" && (Ri(e, t, o, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && ro.enqueueReplaceState(l, l.state, null),
      Fl(e, n, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Yn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(E(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(E(147, e));
      var l = r,
        o = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === o
        ? t.ref
        : ((t = function (i) {
            var s = l.refs;
            s === Vc && (s = l.refs = {}),
              i === null ? delete s[o] : (s[o] = i);
          }),
          (t._stringRef = o),
          t);
    }
    if (typeof e != "string") throw Error(E(284));
    if (!n._owner) throw Error(E(290, e));
  }
  return e;
}
function el(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      E(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function Ku(e) {
  var t = e._init;
  return t(e._payload);
}
function Qc(e) {
  function t(f, d) {
    if (e) {
      var g = f.deletions;
      g === null ? ((f.deletions = [d]), (f.flags |= 16)) : g.push(d);
    }
  }
  function n(f, d) {
    if (!e) return null;
    for (; d !== null; ) t(f, d), (d = d.sibling);
    return null;
  }
  function r(f, d) {
    for (f = new Map(); d !== null; )
      d.key !== null ? f.set(d.key, d) : f.set(d.index, d), (d = d.sibling);
    return f;
  }
  function l(f, d) {
    return (f = zt(f, d)), (f.index = 0), (f.sibling = null), f;
  }
  function o(f, d, g) {
    return (
      (f.index = g),
      e
        ? ((g = f.alternate),
          g !== null
            ? ((g = g.index), g < d ? ((f.flags |= 2), d) : g)
            : ((f.flags |= 2), d))
        : ((f.flags |= 1048576), d)
    );
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, d, g, S) {
    return d === null || d.tag !== 6
      ? ((d = Qo(g, f.mode, S)), (d.return = f), d)
      : ((d = l(d, g)), (d.return = f), d);
  }
  function u(f, d, g, S) {
    var k = g.type;
    return k === cn
      ? m(f, d, g.props.children, S, g.key)
      : d !== null &&
        (d.elementType === k ||
          (typeof k == "object" &&
            k !== null &&
            k.$$typeof === St &&
            Ku(k) === d.type))
      ? ((S = l(d, g.props)), (S.ref = Yn(f, d, g)), (S.return = f), S)
      : ((S = xl(g.type, g.key, g.props, null, f.mode, S)),
        (S.ref = Yn(f, d, g)),
        (S.return = f),
        S);
  }
  function c(f, d, g, S) {
    return d === null ||
      d.tag !== 4 ||
      d.stateNode.containerInfo !== g.containerInfo ||
      d.stateNode.implementation !== g.implementation
      ? ((d = Go(g, f.mode, S)), (d.return = f), d)
      : ((d = l(d, g.children || [])), (d.return = f), d);
  }
  function m(f, d, g, S, k) {
    return d === null || d.tag !== 7
      ? ((d = Zt(g, f.mode, S, k)), (d.return = f), d)
      : ((d = l(d, g)), (d.return = f), d);
  }
  function h(f, d, g) {
    if ((typeof d == "string" && d !== "") || typeof d == "number")
      return (d = Qo("" + d, f.mode, g)), (d.return = f), d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Vr:
          return (
            (g = xl(d.type, d.key, d.props, null, f.mode, g)),
            (g.ref = Yn(f, null, d)),
            (g.return = f),
            g
          );
        case an:
          return (d = Go(d, f.mode, g)), (d.return = f), d;
        case St:
          var S = d._init;
          return h(f, S(d._payload), g);
      }
      if (tr(d) || Vn(d))
        return (d = Zt(d, f.mode, g, null)), (d.return = f), d;
      el(f, d);
    }
    return null;
  }
  function v(f, d, g, S) {
    var k = d !== null ? d.key : null;
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return k !== null ? null : s(f, d, "" + g, S);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Vr:
          return g.key === k ? u(f, d, g, S) : null;
        case an:
          return g.key === k ? c(f, d, g, S) : null;
        case St:
          return (k = g._init), v(f, d, k(g._payload), S);
      }
      if (tr(g) || Vn(g)) return k !== null ? null : m(f, d, g, S, null);
      el(f, g);
    }
    return null;
  }
  function x(f, d, g, S, k) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return (f = f.get(g) || null), s(d, f, "" + S, k);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case Vr:
          return (f = f.get(S.key === null ? g : S.key) || null), u(d, f, S, k);
        case an:
          return (f = f.get(S.key === null ? g : S.key) || null), c(d, f, S, k);
        case St:
          var C = S._init;
          return x(f, d, g, C(S._payload), k);
      }
      if (tr(S) || Vn(S)) return (f = f.get(g) || null), m(d, f, S, k, null);
      el(d, S);
    }
    return null;
  }
  function w(f, d, g, S) {
    for (
      var k = null, C = null, N = d, P = (d = 0), D = null;
      N !== null && P < g.length;
      P++
    ) {
      N.index > P ? ((D = N), (N = null)) : (D = N.sibling);
      var $ = v(f, N, g[P], S);
      if ($ === null) {
        N === null && (N = D);
        break;
      }
      e && N && $.alternate === null && t(f, N),
        (d = o($, d, P)),
        C === null ? (k = $) : (C.sibling = $),
        (C = $),
        (N = D);
    }
    if (P === g.length) return n(f, N), W && Vt(f, P), k;
    if (N === null) {
      for (; P < g.length; P++)
        (N = h(f, g[P], S)),
          N !== null &&
            ((d = o(N, d, P)), C === null ? (k = N) : (C.sibling = N), (C = N));
      return W && Vt(f, P), k;
    }
    for (N = r(f, N); P < g.length; P++)
      (D = x(N, f, P, g[P], S)),
        D !== null &&
          (e && D.alternate !== null && N.delete(D.key === null ? P : D.key),
          (d = o(D, d, P)),
          C === null ? (k = D) : (C.sibling = D),
          (C = D));
    return (
      e &&
        N.forEach(function (le) {
          return t(f, le);
        }),
      W && Vt(f, P),
      k
    );
  }
  function y(f, d, g, S) {
    var k = Vn(g);
    if (typeof k != "function") throw Error(E(150));
    if (((g = k.call(g)), g == null)) throw Error(E(151));
    for (
      var C = (k = null), N = d, P = (d = 0), D = null, $ = g.next();
      N !== null && !$.done;
      P++, $ = g.next()
    ) {
      N.index > P ? ((D = N), (N = null)) : (D = N.sibling);
      var le = v(f, N, $.value, S);
      if (le === null) {
        N === null && (N = D);
        break;
      }
      e && N && le.alternate === null && t(f, N),
        (d = o(le, d, P)),
        C === null ? (k = le) : (C.sibling = le),
        (C = le),
        (N = D);
    }
    if ($.done) return n(f, N), W && Vt(f, P), k;
    if (N === null) {
      for (; !$.done; P++, $ = g.next())
        ($ = h(f, $.value, S)),
          $ !== null &&
            ((d = o($, d, P)), C === null ? (k = $) : (C.sibling = $), (C = $));
      return W && Vt(f, P), k;
    }
    for (N = r(f, N); !$.done; P++, $ = g.next())
      ($ = x(N, f, P, $.value, S)),
        $ !== null &&
          (e && $.alternate !== null && N.delete($.key === null ? P : $.key),
          (d = o($, d, P)),
          C === null ? (k = $) : (C.sibling = $),
          (C = $));
    return (
      e &&
        N.forEach(function (te) {
          return t(f, te);
        }),
      W && Vt(f, P),
      k
    );
  }
  function L(f, d, g, S) {
    if (
      (typeof g == "object" &&
        g !== null &&
        g.type === cn &&
        g.key === null &&
        (g = g.props.children),
      typeof g == "object" && g !== null)
    ) {
      switch (g.$$typeof) {
        case Vr:
          e: {
            for (var k = g.key, C = d; C !== null; ) {
              if (C.key === k) {
                if (((k = g.type), k === cn)) {
                  if (C.tag === 7) {
                    n(f, C.sibling),
                      (d = l(C, g.props.children)),
                      (d.return = f),
                      (f = d);
                    break e;
                  }
                } else if (
                  C.elementType === k ||
                  (typeof k == "object" &&
                    k !== null &&
                    k.$$typeof === St &&
                    Ku(k) === C.type)
                ) {
                  n(f, C.sibling),
                    (d = l(C, g.props)),
                    (d.ref = Yn(f, C, g)),
                    (d.return = f),
                    (f = d);
                  break e;
                }
                n(f, C);
                break;
              } else t(f, C);
              C = C.sibling;
            }
            g.type === cn
              ? ((d = Zt(g.props.children, f.mode, S, g.key)),
                (d.return = f),
                (f = d))
              : ((S = xl(g.type, g.key, g.props, null, f.mode, S)),
                (S.ref = Yn(f, d, g)),
                (S.return = f),
                (f = S));
          }
          return i(f);
        case an:
          e: {
            for (C = g.key; d !== null; ) {
              if (d.key === C)
                if (
                  d.tag === 4 &&
                  d.stateNode.containerInfo === g.containerInfo &&
                  d.stateNode.implementation === g.implementation
                ) {
                  n(f, d.sibling),
                    (d = l(d, g.children || [])),
                    (d.return = f),
                    (f = d);
                  break e;
                } else {
                  n(f, d);
                  break;
                }
              else t(f, d);
              d = d.sibling;
            }
            (d = Go(g, f.mode, S)), (d.return = f), (f = d);
          }
          return i(f);
        case St:
          return (C = g._init), L(f, d, C(g._payload), S);
      }
      if (tr(g)) return w(f, d, g, S);
      if (Vn(g)) return y(f, d, g, S);
      el(f, g);
    }
    return (typeof g == "string" && g !== "") || typeof g == "number"
      ? ((g = "" + g),
        d !== null && d.tag === 6
          ? (n(f, d.sibling), (d = l(d, g)), (d.return = f), (f = d))
          : (n(f, d), (d = Qo(g, f.mode, S)), (d.return = f), (f = d)),
        i(f))
      : n(f, d);
  }
  return L;
}
var On = Qc(!0),
  Gc = Qc(!1),
  Dr = {},
  nt = Ut(Dr),
  Cr = Ut(Dr),
  Pr = Ut(Dr);
function Kt(e) {
  if (e === Dr) throw Error(E(174));
  return e;
}
function Rs(e, t) {
  switch ((B(Pr, t), B(Cr, e), B(nt, Dr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ui(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = ui(t, e));
  }
  V(nt), B(nt, t);
}
function Mn() {
  V(nt), V(Cr), V(Pr);
}
function Kc(e) {
  Kt(Pr.current);
  var t = Kt(nt.current),
    n = ui(t, e.type);
  t !== n && (B(Cr, e), B(nt, n));
}
function Ls(e) {
  Cr.current === e && (V(nt), V(Cr));
}
var Q = Ut(0);
function zl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var Ao = [];
function _s() {
  for (var e = 0; e < Ao.length; e++)
    Ao[e]._workInProgressVersionPrimary = null;
  Ao.length = 0;
}
var ml = vt.ReactCurrentDispatcher,
  Uo = vt.ReactCurrentBatchConfig,
  en = 0,
  G = null,
  q = null,
  ne = null,
  Dl = !1,
  dr = !1,
  Tr = 0,
  gm = 0;
function ae() {
  throw Error(E(321));
}
function $s(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Xe(e[n], t[n])) return !1;
  return !0;
}
function Os(e, t, n, r, l, o) {
  if (
    ((en = o),
    (G = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (ml.current = e === null || e.memoizedState === null ? wm : Sm),
    (e = n(r, l)),
    dr)
  ) {
    o = 0;
    do {
      if (((dr = !1), (Tr = 0), 25 <= o)) throw Error(E(301));
      (o += 1),
        (ne = q = null),
        (t.updateQueue = null),
        (ml.current = Em),
        (e = n(r, l));
    } while (dr);
  }
  if (
    ((ml.current = Il),
    (t = q !== null && q.next !== null),
    (en = 0),
    (ne = q = G = null),
    (Dl = !1),
    t)
  )
    throw Error(E(300));
  return e;
}
function Ms() {
  var e = Tr !== 0;
  return (Tr = 0), e;
}
function be() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return ne === null ? (G.memoizedState = ne = e) : (ne = ne.next = e), ne;
}
function Be() {
  if (q === null) {
    var e = G.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = q.next;
  var t = ne === null ? G.memoizedState : ne.next;
  if (t !== null) (ne = t), (q = e);
  else {
    if (e === null) throw Error(E(310));
    (q = e),
      (e = {
        memoizedState: q.memoizedState,
        baseState: q.baseState,
        baseQueue: q.baseQueue,
        queue: q.queue,
        next: null,
      }),
      ne === null ? (G.memoizedState = ne = e) : (ne = ne.next = e);
  }
  return ne;
}
function Rr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Bo(e) {
  var t = Be(),
    n = t.queue;
  if (n === null) throw Error(E(311));
  n.lastRenderedReducer = e;
  var r = q,
    l = r.baseQueue,
    o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      (l.next = o.next), (o.next = i);
    }
    (r.baseQueue = l = o), (n.pending = null);
  }
  if (l !== null) {
    (o = l.next), (r = r.baseState);
    var s = (i = null),
      u = null,
      c = o;
    do {
      var m = c.lane;
      if ((en & m) === m)
        u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action));
      else {
        var h = {
          lane: m,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        u === null ? ((s = u = h), (i = r)) : (u = u.next = h),
          (G.lanes |= m),
          (tn |= m);
      }
      c = c.next;
    } while (c !== null && c !== o);
    u === null ? (i = r) : (u.next = s),
      Xe(r, t.memoizedState) || (Se = !0),
      (t.memoizedState = r),
      (t.baseState = i),
      (t.baseQueue = u),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do (o = l.lane), (G.lanes |= o), (tn |= o), (l = l.next);
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ho(e) {
  var t = Be(),
    n = t.queue;
  if (n === null) throw Error(E(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    l = n.pending,
    o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = (l = l.next);
    do (o = e(o, i.action)), (i = i.next);
    while (i !== l);
    Xe(o, t.memoizedState) || (Se = !0),
      (t.memoizedState = o),
      t.baseQueue === null && (t.baseState = o),
      (n.lastRenderedState = o);
  }
  return [o, r];
}
function Yc() {}
function Xc(e, t) {
  var n = G,
    r = Be(),
    l = t(),
    o = !Xe(r.memoizedState, l);
  if (
    (o && ((r.memoizedState = l), (Se = !0)),
    (r = r.queue),
    Fs(bc.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || (ne !== null && ne.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Lr(9, Jc.bind(null, n, r, l, t), void 0, null),
      re === null)
    )
      throw Error(E(349));
    en & 30 || Zc(n, t, l);
  }
  return l;
}
function Zc(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = G.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (G.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function Jc(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), qc(t) && ed(e);
}
function bc(e, t, n) {
  return n(function () {
    qc(t) && ed(e);
  });
}
function qc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Xe(e, n);
  } catch {
    return !0;
  }
}
function ed(e) {
  var t = mt(e, 1);
  t !== null && Ye(t, e, 1, -1);
}
function Yu(e) {
  var t = be();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Rr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = xm.bind(null, G, e)),
    [t.memoizedState, e]
  );
}
function Lr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = G.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (G.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function td() {
  return Be().memoizedState;
}
function hl(e, t, n, r) {
  var l = be();
  (G.flags |= e),
    (l.memoizedState = Lr(1 | t, n, void 0, r === void 0 ? null : r));
}
function lo(e, t, n, r) {
  var l = Be();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (q !== null) {
    var i = q.memoizedState;
    if (((o = i.destroy), r !== null && $s(r, i.deps))) {
      l.memoizedState = Lr(t, n, o, r);
      return;
    }
  }
  (G.flags |= e), (l.memoizedState = Lr(1 | t, n, o, r));
}
function Xu(e, t) {
  return hl(8390656, 8, e, t);
}
function Fs(e, t) {
  return lo(2048, 8, e, t);
}
function nd(e, t) {
  return lo(4, 2, e, t);
}
function rd(e, t) {
  return lo(4, 4, e, t);
}
function ld(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function od(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), lo(4, 4, ld.bind(null, t, e), n)
  );
}
function zs() {}
function id(e, t) {
  var n = Be();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && $s(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function sd(e, t) {
  var n = Be();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && $s(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function ud(e, t, n) {
  return en & 21
    ? (Xe(n, t) || ((n = dc()), (G.lanes |= n), (tn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Se = !0)), (e.memoizedState = n));
}
function vm(e, t) {
  var n = A;
  (A = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = Uo.transition;
  Uo.transition = {};
  try {
    e(!1), t();
  } finally {
    (A = n), (Uo.transition = r);
  }
}
function ad() {
  return Be().memoizedState;
}
function ym(e, t, n) {
  var r = Ft(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    cd(e))
  )
    dd(t, n);
  else if (((n = Bc(e, t, n, r)), n !== null)) {
    var l = ge();
    Ye(n, e, r, l), fd(n, t, r);
  }
}
function xm(e, t, n) {
  var r = Ft(e),
    l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (cd(e)) dd(t, l);
  else {
    var o = e.alternate;
    if (
      e.lanes === 0 &&
      (o === null || o.lanes === 0) &&
      ((o = t.lastRenderedReducer), o !== null)
    )
      try {
        var i = t.lastRenderedState,
          s = o(i, n);
        if (((l.hasEagerState = !0), (l.eagerState = s), Xe(s, i))) {
          var u = t.interleaved;
          u === null
            ? ((l.next = l), Ps(t))
            : ((l.next = u.next), (u.next = l)),
            (t.interleaved = l);
          return;
        }
      } catch {
      } finally {
      }
    (n = Bc(e, t, l, r)),
      n !== null && ((l = ge()), Ye(n, e, r, l), fd(n, t, r));
  }
}
function cd(e) {
  var t = e.alternate;
  return e === G || (t !== null && t === G);
}
function dd(e, t) {
  dr = Dl = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function fd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), ps(e, n);
  }
}
var Il = {
    readContext: Ue,
    useCallback: ae,
    useContext: ae,
    useEffect: ae,
    useImperativeHandle: ae,
    useInsertionEffect: ae,
    useLayoutEffect: ae,
    useMemo: ae,
    useReducer: ae,
    useRef: ae,
    useState: ae,
    useDebugValue: ae,
    useDeferredValue: ae,
    useTransition: ae,
    useMutableSource: ae,
    useSyncExternalStore: ae,
    useId: ae,
    unstable_isNewReconciler: !1,
  },
  wm = {
    readContext: Ue,
    useCallback: function (e, t) {
      return (be().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Ue,
    useEffect: Xu,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        hl(4194308, 4, ld.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return hl(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return hl(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = be();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = be();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = ym.bind(null, G, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = be();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: Yu,
    useDebugValue: zs,
    useDeferredValue: function (e) {
      return (be().memoizedState = e);
    },
    useTransition: function () {
      var e = Yu(!1),
        t = e[0];
      return (e = vm.bind(null, e[1])), (be().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = G,
        l = be();
      if (W) {
        if (n === void 0) throw Error(E(407));
        n = n();
      } else {
        if (((n = t()), re === null)) throw Error(E(349));
        en & 30 || Zc(r, t, n);
      }
      l.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return (
        (l.queue = o),
        Xu(bc.bind(null, r, o, e), [e]),
        (r.flags |= 2048),
        Lr(9, Jc.bind(null, r, o, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = be(),
        t = re.identifierPrefix;
      if (W) {
        var n = at,
          r = ut;
        (n = (r & ~(1 << (32 - Ke(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Tr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = gm++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Sm = {
    readContext: Ue,
    useCallback: id,
    useContext: Ue,
    useEffect: Fs,
    useImperativeHandle: od,
    useInsertionEffect: nd,
    useLayoutEffect: rd,
    useMemo: sd,
    useReducer: Bo,
    useRef: td,
    useState: function () {
      return Bo(Rr);
    },
    useDebugValue: zs,
    useDeferredValue: function (e) {
      var t = Be();
      return ud(t, q.memoizedState, e);
    },
    useTransition: function () {
      var e = Bo(Rr)[0],
        t = Be().memoizedState;
      return [e, t];
    },
    useMutableSource: Yc,
    useSyncExternalStore: Xc,
    useId: ad,
    unstable_isNewReconciler: !1,
  },
  Em = {
    readContext: Ue,
    useCallback: id,
    useContext: Ue,
    useEffect: Fs,
    useImperativeHandle: od,
    useInsertionEffect: nd,
    useLayoutEffect: rd,
    useMemo: sd,
    useReducer: Ho,
    useRef: td,
    useState: function () {
      return Ho(Rr);
    },
    useDebugValue: zs,
    useDeferredValue: function (e) {
      var t = Be();
      return q === null ? (t.memoizedState = e) : ud(t, q.memoizedState, e);
    },
    useTransition: function () {
      var e = Ho(Rr)[0],
        t = Be().memoizedState;
      return [e, t];
    },
    useMutableSource: Yc,
    useSyncExternalStore: Xc,
    useId: ad,
    unstable_isNewReconciler: !1,
  };
function Fn(e, t) {
  try {
    var n = "",
      r = t;
    do (n += Zf(r)), (r = r.return);
    while (r);
    var l = n;
  } catch (o) {
    l =
      `
Error generating stack: ` +
      o.message +
      `
` +
      o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Vo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function _i(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var km = typeof WeakMap == "function" ? WeakMap : Map;
function pd(e, t, n) {
  (n = ct(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      Ul || ((Ul = !0), (Bi = r)), _i(e, t);
    }),
    n
  );
}
function md(e, t, n) {
  (n = ct(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    (n.payload = function () {
      return r(l);
    }),
      (n.callback = function () {
        _i(e, t);
      });
  }
  var o = e.stateNode;
  return (
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (n.callback = function () {
        _i(e, t),
          typeof r != "function" &&
            (Mt === null ? (Mt = new Set([this])) : Mt.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    n
  );
}
function Zu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new km();
    var l = new Set();
    r.set(t, l);
  } else (l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l));
  l.has(n) || (l.add(n), (e = Dm.bind(null, e, t, n)), t.then(e, e));
}
function Ju(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function bu(e, t, n, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = ct(-1, 1)), (t.tag = 2), Ot(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Nm = vt.ReactCurrentOwner,
  Se = !1;
function he(e, t, n, r) {
  t.child = e === null ? Gc(t, null, n, r) : On(t, e.child, n, r);
}
function qu(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return (
    jn(t, l),
    (r = Os(e, t, n, r, o, l)),
    (n = Ms()),
    e !== null && !Se
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        ht(e, t, l))
      : (W && n && Ss(t), (t.flags |= 1), he(e, t, r, l), t.child)
  );
}
function ea(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" &&
      !Ws(o) &&
      o.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = o), hd(e, t, o, r, l))
      : ((e = xl(n.type, null, r, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((o = e.child), !(e.lanes & l))) {
    var i = o.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Er), n(i, r) && e.ref === t.ref)
    )
      return ht(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = zt(o, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function hd(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Er(o, r) && e.ref === t.ref)
      if (((Se = !1), (t.pendingProps = r = o), (e.lanes & l) !== 0))
        e.flags & 131072 && (Se = !0);
      else return (t.lanes = e.lanes), ht(e, t, l);
  }
  return $i(e, t, n, r, l);
}
function gd(e, t, n) {
  var r = t.pendingProps,
    l = r.children,
    o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        B(wn, Te),
        (Te |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = o !== null ? o.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          B(wn, Te),
          (Te |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = o !== null ? o.baseLanes : n),
        B(wn, Te),
        (Te |= r);
    }
  else
    o !== null ? ((r = o.baseLanes | n), (t.memoizedState = null)) : (r = n),
      B(wn, Te),
      (Te |= r);
  return he(e, t, l, n), t.child;
}
function vd(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function $i(e, t, n, r, l) {
  var o = ke(n) ? bt : fe.current;
  return (
    (o = _n(t, o)),
    jn(t, l),
    (n = Os(e, t, n, r, o, l)),
    (r = Ms()),
    e !== null && !Se
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        ht(e, t, l))
      : (W && r && Ss(t), (t.flags |= 1), he(e, t, n, l), t.child)
  );
}
function ta(e, t, n, r, l) {
  if (ke(n)) {
    var o = !0;
    Ll(t);
  } else o = !1;
  if ((jn(t, l), t.stateNode === null))
    gl(e, t), Wc(t, n, r), Li(t, n, r, l), (r = !0);
  else if (e === null) {
    var i = t.stateNode,
      s = t.memoizedProps;
    i.props = s;
    var u = i.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Ue(c))
      : ((c = ke(n) ? bt : fe.current), (c = _n(t, c)));
    var m = n.getDerivedStateFromProps,
      h =
        typeof m == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    h ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((s !== r || u !== c) && Gu(t, i, r, c)),
      (Et = !1);
    var v = t.memoizedState;
    (i.state = v),
      Fl(t, r, i, l),
      (u = t.memoizedState),
      s !== r || v !== u || Ee.current || Et
        ? (typeof m == "function" && (Ri(t, n, m, r), (u = t.memoizedState)),
          (s = Et || Qu(t, n, s, r, v, u, c))
            ? (h ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (i.props = r),
          (i.state = u),
          (i.context = c),
          (r = s))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (i = t.stateNode),
      Hc(e, t),
      (s = t.memoizedProps),
      (c = t.type === t.elementType ? s : Ve(t.type, s)),
      (i.props = c),
      (h = t.pendingProps),
      (v = i.context),
      (u = n.contextType),
      typeof u == "object" && u !== null
        ? (u = Ue(u))
        : ((u = ke(n) ? bt : fe.current), (u = _n(t, u)));
    var x = n.getDerivedStateFromProps;
    (m =
      typeof x == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((s !== h || v !== u) && Gu(t, i, r, u)),
      (Et = !1),
      (v = t.memoizedState),
      (i.state = v),
      Fl(t, r, i, l);
    var w = t.memoizedState;
    s !== h || v !== w || Ee.current || Et
      ? (typeof x == "function" && (Ri(t, n, x, r), (w = t.memoizedState)),
        (c = Et || Qu(t, n, c, r, v, w, u) || !1)
          ? (m ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(r, w, u),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(r, w, u)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (s === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (s === e.memoizedProps && v === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = w)),
        (i.props = r),
        (i.state = w),
        (i.context = u),
        (r = c))
      : (typeof i.componentDidUpdate != "function" ||
          (s === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (s === e.memoizedProps && v === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Oi(e, t, n, r, o, l);
}
function Oi(e, t, n, r, l, o) {
  vd(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Uu(t, n, !1), ht(e, t, o);
  (r = t.stateNode), (Nm.current = t);
  var s =
    i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = On(t, e.child, null, o)), (t.child = On(t, null, s, o)))
      : he(e, t, s, o),
    (t.memoizedState = r.state),
    l && Uu(t, n, !0),
    t.child
  );
}
function yd(e) {
  var t = e.stateNode;
  t.pendingContext
    ? Au(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Au(e, t.context, !1),
    Rs(e, t.containerInfo);
}
function na(e, t, n, r, l) {
  return $n(), ks(l), (t.flags |= 256), he(e, t, n, r), t.child;
}
var Mi = { dehydrated: null, treeContext: null, retryLane: 0 };
function Fi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function xd(e, t, n) {
  var r = t.pendingProps,
    l = Q.current,
    o = !1,
    i = (t.flags & 128) !== 0,
    s;
  if (
    ((s = i) ||
      (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    s
      ? ((o = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    B(Q, l & 1),
    e === null)
  )
    return (
      Pi(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = r.children),
          (e = r.fallback),
          o
            ? ((r = t.mode),
              (o = t.child),
              (i = { mode: "hidden", children: i }),
              !(r & 1) && o !== null
                ? ((o.childLanes = 0), (o.pendingProps = i))
                : (o = so(i, r, 0, null)),
              (e = Zt(e, r, n, null)),
              (o.return = t),
              (e.return = t),
              (o.sibling = e),
              (t.child = o),
              (t.child.memoizedState = Fi(n)),
              (t.memoizedState = Mi),
              e)
            : Ds(t, i))
    );
  if (((l = e.memoizedState), l !== null && ((s = l.dehydrated), s !== null)))
    return jm(e, t, i, r, s, l, n);
  if (o) {
    (o = r.fallback), (i = t.mode), (l = e.child), (s = l.sibling);
    var u = { mode: "hidden", children: r.children };
    return (
      !(i & 1) && t.child !== l
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (t.deletions = null))
        : ((r = zt(l, u)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      s !== null ? (o = zt(s, o)) : ((o = Zt(o, i, n, null)), (o.flags |= 2)),
      (o.return = t),
      (r.return = t),
      (r.sibling = o),
      (t.child = r),
      (r = o),
      (o = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? Fi(n)
          : {
              baseLanes: i.baseLanes | n,
              cachePool: null,
              transitions: i.transitions,
            }),
      (o.memoizedState = i),
      (o.childLanes = e.childLanes & ~n),
      (t.memoizedState = Mi),
      r
    );
  }
  return (
    (o = e.child),
    (e = o.sibling),
    (r = zt(o, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Ds(e, t) {
  return (
    (t = so({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function tl(e, t, n, r) {
  return (
    r !== null && ks(r),
    On(t, e.child, null, n),
    (e = Ds(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function jm(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Vo(Error(E(422)))), tl(e, t, i, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((o = r.fallback),
        (l = t.mode),
        (r = so({ mode: "visible", children: r.children }, l, 0, null)),
        (o = Zt(o, l, i, null)),
        (o.flags |= 2),
        (r.return = t),
        (o.return = t),
        (r.sibling = o),
        (t.child = r),
        t.mode & 1 && On(t, e.child, null, i),
        (t.child.memoizedState = Fi(i)),
        (t.memoizedState = Mi),
        o);
  if (!(t.mode & 1)) return tl(e, t, i, null);
  if (l.data === "$!") {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var s = r.dgst;
    return (r = s), (o = Error(E(419))), (r = Vo(o, r, void 0)), tl(e, t, i, r);
  }
  if (((s = (i & e.childLanes) !== 0), Se || s)) {
    if (((r = re), r !== null)) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      (l = l & (r.suspendedLanes | i) ? 0 : l),
        l !== 0 &&
          l !== o.retryLane &&
          ((o.retryLane = l), mt(e, l), Ye(r, e, l, -1));
    }
    return Vs(), (r = Vo(Error(E(421)))), tl(e, t, i, r);
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Im.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = o.treeContext),
      (Re = $t(l.nextSibling)),
      (Le = t),
      (W = !0),
      (Qe = null),
      e !== null &&
        ((ze[De++] = ut),
        (ze[De++] = at),
        (ze[De++] = qt),
        (ut = e.id),
        (at = e.overflow),
        (qt = t)),
      (t = Ds(t, r.children)),
      (t.flags |= 4096),
      t);
}
function ra(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ti(e.return, t, n);
}
function Wo(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l,
      })
    : ((o.isBackwards = t),
      (o.rendering = null),
      (o.renderingStartTime = 0),
      (o.last = r),
      (o.tail = n),
      (o.tailMode = l));
}
function wd(e, t, n) {
  var r = t.pendingProps,
    l = r.revealOrder,
    o = r.tail;
  if ((he(e, t, r.children, n), (r = Q.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ra(e, n, t);
        else if (e.tag === 19) ra(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((B(Q, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          (e = n.alternate),
            e !== null && zl(e) === null && (l = n),
            (n = n.sibling);
        (n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          Wo(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && zl(e) === null)) {
            t.child = l;
            break;
          }
          (e = l.sibling), (l.sibling = n), (n = l), (l = e);
        }
        Wo(t, !0, n, null, o);
        break;
      case "together":
        Wo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function gl(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function ht(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (tn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(E(153));
  if (t.child !== null) {
    for (
      e = t.child, n = zt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = zt(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function Cm(e, t, n) {
  switch (t.tag) {
    case 3:
      yd(t), $n();
      break;
    case 5:
      Kc(t);
      break;
    case 1:
      ke(t.type) && Ll(t);
      break;
    case 4:
      Rs(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        l = t.memoizedProps.value;
      B(Ol, r._currentValue), (r._currentValue = l);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (B(Q, Q.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? xd(e, t, n)
          : (B(Q, Q.current & 1),
            (e = ht(e, t, n)),
            e !== null ? e.sibling : null);
      B(Q, Q.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return wd(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        B(Q, Q.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), gd(e, t, n);
  }
  return ht(e, t, n);
}
var Sd, zi, Ed, kd;
Sd = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
zi = function () {};
Ed = function (e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    (e = t.stateNode), Kt(nt.current);
    var o = null;
    switch (n) {
      case "input":
        (l = li(e, l)), (r = li(e, r)), (o = []);
        break;
      case "select":
        (l = K({}, l, { value: void 0 })),
          (r = K({}, r, { value: void 0 })),
          (o = []);
        break;
      case "textarea":
        (l = si(e, l)), (r = si(e, r)), (o = []);
        break;
      default:
        typeof l.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Tl);
    }
    ai(n, r);
    var i;
    n = null;
    for (c in l)
      if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
        if (c === "style") {
          var s = l[c];
          for (i in s) s.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (hr.hasOwnProperty(c)
              ? o || (o = [])
              : (o = o || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (
        ((s = l != null ? l[c] : void 0),
        r.hasOwnProperty(c) && u !== s && (u != null || s != null))
      )
        if (c === "style")
          if (s) {
            for (i in s)
              !s.hasOwnProperty(i) ||
                (u && u.hasOwnProperty(i)) ||
                (n || (n = {}), (n[i] = ""));
            for (i in u)
              u.hasOwnProperty(i) &&
                s[i] !== u[i] &&
                (n || (n = {}), (n[i] = u[i]));
          } else n || (o || (o = []), o.push(c, n)), (n = u);
        else
          c === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (s = s ? s.__html : void 0),
              u != null && s !== u && (o = o || []).push(c, u))
            : c === "children"
            ? (typeof u != "string" && typeof u != "number") ||
              (o = o || []).push(c, "" + u)
            : c !== "suppressContentEditableWarning" &&
              c !== "suppressHydrationWarning" &&
              (hr.hasOwnProperty(c)
                ? (u != null && c === "onScroll" && H("scroll", e),
                  o || s === u || (o = []))
                : (o = o || []).push(c, u));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
kd = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Xn(e, t) {
  if (!W)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ce(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling);
  else
    for (l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function Pm(e, t, n) {
  var r = t.pendingProps;
  switch ((Es(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ce(t), null;
    case 1:
      return ke(t.type) && Rl(), ce(t), null;
    case 3:
      return (
        (r = t.stateNode),
        Mn(),
        V(Ee),
        V(fe),
        _s(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (qr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Qe !== null && (Wi(Qe), (Qe = null)))),
        zi(e, t),
        ce(t),
        null
      );
    case 5:
      Ls(t);
      var l = Kt(Pr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        Ed(e, t, n, r, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(E(166));
          return ce(t), null;
        }
        if (((e = Kt(nt.current)), qr(t))) {
          (r = t.stateNode), (n = t.type);
          var o = t.memoizedProps;
          switch (((r[et] = t), (r[jr] = o), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              H("cancel", r), H("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              H("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < rr.length; l++) H(rr[l], r);
              break;
            case "source":
              H("error", r);
              break;
            case "img":
            case "image":
            case "link":
              H("error", r), H("load", r);
              break;
            case "details":
              H("toggle", r);
              break;
            case "input":
              fu(r, o), H("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!o.multiple }),
                H("invalid", r);
              break;
            case "textarea":
              mu(r, o), H("invalid", r);
          }
          ai(n, o), (l = null);
          for (var i in o)
            if (o.hasOwnProperty(i)) {
              var s = o[i];
              i === "children"
                ? typeof s == "string"
                  ? r.textContent !== s &&
                    (o.suppressHydrationWarning !== !0 &&
                      br(r.textContent, s, e),
                    (l = ["children", s]))
                  : typeof s == "number" &&
                    r.textContent !== "" + s &&
                    (o.suppressHydrationWarning !== !0 &&
                      br(r.textContent, s, e),
                    (l = ["children", "" + s]))
                : hr.hasOwnProperty(i) &&
                  s != null &&
                  i === "onScroll" &&
                  H("scroll", r);
            }
          switch (n) {
            case "input":
              Wr(r), pu(r, o, !0);
              break;
            case "textarea":
              Wr(r), hu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Tl);
          }
          (r = l), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (i = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Za(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = i.createElement(n, { is: r.is }))
                : ((e = i.createElement(n)),
                  n === "select" &&
                    ((i = e),
                    r.multiple
                      ? (i.multiple = !0)
                      : r.size && (i.size = r.size)))
              : (e = i.createElementNS(e, n)),
            (e[et] = t),
            (e[jr] = r),
            Sd(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((i = ci(n, r)), n)) {
              case "dialog":
                H("cancel", e), H("close", e), (l = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                H("load", e), (l = r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < rr.length; l++) H(rr[l], e);
                l = r;
                break;
              case "source":
                H("error", e), (l = r);
                break;
              case "img":
              case "image":
              case "link":
                H("error", e), H("load", e), (l = r);
                break;
              case "details":
                H("toggle", e), (l = r);
                break;
              case "input":
                fu(e, r), (l = li(e, r)), H("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = K({}, r, { value: void 0 })),
                  H("invalid", e);
                break;
              case "textarea":
                mu(e, r), (l = si(e, r)), H("invalid", e);
                break;
              default:
                l = r;
            }
            ai(n, l), (s = l);
            for (o in s)
              if (s.hasOwnProperty(o)) {
                var u = s[o];
                o === "style"
                  ? qa(e, u)
                  : o === "dangerouslySetInnerHTML"
                  ? ((u = u ? u.__html : void 0), u != null && Ja(e, u))
                  : o === "children"
                  ? typeof u == "string"
                    ? (n !== "textarea" || u !== "") && gr(e, u)
                    : typeof u == "number" && gr(e, "" + u)
                  : o !== "suppressContentEditableWarning" &&
                    o !== "suppressHydrationWarning" &&
                    o !== "autoFocus" &&
                    (hr.hasOwnProperty(o)
                      ? u != null && o === "onScroll" && H("scroll", e)
                      : u != null && ss(e, o, u, i));
              }
            switch (n) {
              case "input":
                Wr(e), pu(e, r, !1);
                break;
              case "textarea":
                Wr(e), hu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Dt(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (o = r.value),
                  o != null
                    ? Sn(e, !!r.multiple, o, !1)
                    : r.defaultValue != null &&
                      Sn(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Tl);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return ce(t), null;
    case 6:
      if (e && t.stateNode != null) kd(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(E(166));
        if (((n = Kt(Pr.current)), Kt(nt.current), qr(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[et] = t),
            (o = r.nodeValue !== n) && ((e = Le), e !== null))
          )
            switch (e.tag) {
              case 3:
                br(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  br(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[et] = t),
            (t.stateNode = r);
      }
      return ce(t), null;
    case 13:
      if (
        (V(Q),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (W && Re !== null && t.mode & 1 && !(t.flags & 128))
          Uc(), $n(), (t.flags |= 98560), (o = !1);
        else if (((o = qr(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!o) throw Error(E(318));
            if (
              ((o = t.memoizedState),
              (o = o !== null ? o.dehydrated : null),
              !o)
            )
              throw Error(E(317));
            o[et] = t;
          } else
            $n(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          ce(t), (o = !1);
        } else Qe !== null && (Wi(Qe), (Qe = null)), (o = !0);
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || Q.current & 1 ? ee === 0 && (ee = 3) : Vs())),
          t.updateQueue !== null && (t.flags |= 4),
          ce(t),
          null);
    case 4:
      return (
        Mn(), zi(e, t), e === null && kr(t.stateNode.containerInfo), ce(t), null
      );
    case 10:
      return Cs(t.type._context), ce(t), null;
    case 17:
      return ke(t.type) && Rl(), ce(t), null;
    case 19:
      if ((V(Q), (o = t.memoizedState), o === null)) return ce(t), null;
      if (((r = (t.flags & 128) !== 0), (i = o.rendering), i === null))
        if (r) Xn(o, !1);
        else {
          if (ee !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = zl(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    Xn(o, !1),
                    r = i.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (o = n),
                    (e = r),
                    (o.flags &= 14680066),
                    (i = o.alternate),
                    i === null
                      ? ((o.childLanes = 0),
                        (o.lanes = e),
                        (o.child = null),
                        (o.subtreeFlags = 0),
                        (o.memoizedProps = null),
                        (o.memoizedState = null),
                        (o.updateQueue = null),
                        (o.dependencies = null),
                        (o.stateNode = null))
                      : ((o.childLanes = i.childLanes),
                        (o.lanes = i.lanes),
                        (o.child = i.child),
                        (o.subtreeFlags = 0),
                        (o.deletions = null),
                        (o.memoizedProps = i.memoizedProps),
                        (o.memoizedState = i.memoizedState),
                        (o.updateQueue = i.updateQueue),
                        (o.type = i.type),
                        (e = i.dependencies),
                        (o.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return B(Q, (Q.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          o.tail !== null &&
            Z() > zn &&
            ((t.flags |= 128), (r = !0), Xn(o, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = zl(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Xn(o, !0),
              o.tail === null && o.tailMode === "hidden" && !i.alternate && !W)
            )
              return ce(t), null;
          } else
            2 * Z() - o.renderingStartTime > zn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), Xn(o, !1), (t.lanes = 4194304));
        o.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((n = o.last),
            n !== null ? (n.sibling = i) : (t.child = i),
            (o.last = i));
      }
      return o.tail !== null
        ? ((t = o.tail),
          (o.rendering = t),
          (o.tail = t.sibling),
          (o.renderingStartTime = Z()),
          (t.sibling = null),
          (n = Q.current),
          B(Q, r ? (n & 1) | 2 : n & 1),
          t)
        : (ce(t), null);
    case 22:
    case 23:
      return (
        Hs(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Te & 1073741824 && (ce(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ce(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(E(156, t.tag));
}
function Tm(e, t) {
  switch ((Es(t), t.tag)) {
    case 1:
      return (
        ke(t.type) && Rl(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Mn(),
        V(Ee),
        V(fe),
        _s(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return Ls(t), null;
    case 13:
      if ((V(Q), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(E(340));
        $n();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return V(Q), null;
    case 4:
      return Mn(), null;
    case 10:
      return Cs(t.type._context), null;
    case 22:
    case 23:
      return Hs(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var nl = !1,
  de = !1,
  Rm = typeof WeakSet == "function" ? WeakSet : Set,
  R = null;
function xn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        X(e, t, r);
      }
    else n.current = null;
}
function Di(e, t, n) {
  try {
    n();
  } catch (r) {
    X(e, t, r);
  }
}
var la = !1;
function Lm(e, t) {
  if (((wi = jl), (e = Pc()), ws(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset,
            o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0,
            s = -1,
            u = -1,
            c = 0,
            m = 0,
            h = e,
            v = null;
          t: for (;;) {
            for (
              var x;
              h !== n || (l !== 0 && h.nodeType !== 3) || (s = i + l),
                h !== o || (r !== 0 && h.nodeType !== 3) || (u = i + r),
                h.nodeType === 3 && (i += h.nodeValue.length),
                (x = h.firstChild) !== null;

            )
              (v = h), (h = x);
            for (;;) {
              if (h === e) break t;
              if (
                (v === n && ++c === l && (s = i),
                v === o && ++m === r && (u = i),
                (x = h.nextSibling) !== null)
              )
                break;
              (h = v), (v = h.parentNode);
            }
            h = x;
          }
          n = s === -1 || u === -1 ? null : { start: s, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Si = { focusedElem: e, selectionRange: n }, jl = !1, R = t; R !== null; )
    if (((t = R), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (R = e);
    else
      for (; R !== null; ) {
        t = R;
        try {
          var w = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (w !== null) {
                  var y = w.memoizedProps,
                    L = w.memoizedState,
                    f = t.stateNode,
                    d = f.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? y : Ve(t.type, y),
                      L
                    );
                  f.__reactInternalSnapshotBeforeUpdate = d;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1
                  ? (g.textContent = "")
                  : g.nodeType === 9 &&
                    g.documentElement &&
                    g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(E(163));
            }
        } catch (S) {
          X(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (R = e);
          break;
        }
        R = t.return;
      }
  return (w = la), (la = !1), w;
}
function fr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        (l.destroy = void 0), o !== void 0 && Di(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function oo(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ii(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Nd(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), Nd(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[et], delete t[jr], delete t[Ni], delete t[fm], delete t[pm])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function jd(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function oa(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || jd(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ai(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Tl));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ai(e, t, n), e = e.sibling; e !== null; ) Ai(e, t, n), (e = e.sibling);
}
function Ui(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ui(e, t, n), e = e.sibling; e !== null; ) Ui(e, t, n), (e = e.sibling);
}
var ie = null,
  We = !1;
function xt(e, t, n) {
  for (n = n.child; n !== null; ) Cd(e, t, n), (n = n.sibling);
}
function Cd(e, t, n) {
  if (tt && typeof tt.onCommitFiberUnmount == "function")
    try {
      tt.onCommitFiberUnmount(Jl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      de || xn(n, t);
    case 6:
      var r = ie,
        l = We;
      (ie = null),
        xt(e, t, n),
        (ie = r),
        (We = l),
        ie !== null &&
          (We
            ? ((e = ie),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ie.removeChild(n.stateNode));
      break;
    case 18:
      ie !== null &&
        (We
          ? ((e = ie),
            (n = n.stateNode),
            e.nodeType === 8
              ? Do(e.parentNode, n)
              : e.nodeType === 1 && Do(e, n),
            wr(e))
          : Do(ie, n.stateNode));
      break;
    case 4:
      (r = ie),
        (l = We),
        (ie = n.stateNode.containerInfo),
        (We = !0),
        xt(e, t, n),
        (ie = r),
        (We = l);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !de &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        l = r = r.next;
        do {
          var o = l,
            i = o.destroy;
          (o = o.tag),
            i !== void 0 && (o & 2 || o & 4) && Di(n, t, i),
            (l = l.next);
        } while (l !== r);
      }
      xt(e, t, n);
      break;
    case 1:
      if (
        !de &&
        (xn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (s) {
          X(n, t, s);
        }
      xt(e, t, n);
      break;
    case 21:
      xt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((de = (r = de) || n.memoizedState !== null), xt(e, t, n), (de = r))
        : xt(e, t, n);
      break;
    default:
      xt(e, t, n);
  }
}
function ia(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Rm()),
      t.forEach(function (r) {
        var l = Am.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
  }
}
function He(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e,
          i = t,
          s = i;
        e: for (; s !== null; ) {
          switch (s.tag) {
            case 5:
              (ie = s.stateNode), (We = !1);
              break e;
            case 3:
              (ie = s.stateNode.containerInfo), (We = !0);
              break e;
            case 4:
              (ie = s.stateNode.containerInfo), (We = !0);
              break e;
          }
          s = s.return;
        }
        if (ie === null) throw Error(E(160));
        Cd(o, i, l), (ie = null), (We = !1);
        var u = l.alternate;
        u !== null && (u.return = null), (l.return = null);
      } catch (c) {
        X(l, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) Pd(t, e), (t = t.sibling);
}
function Pd(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((He(t, e), Je(e), r & 4)) {
        try {
          fr(3, e, e.return), oo(3, e);
        } catch (y) {
          X(e, e.return, y);
        }
        try {
          fr(5, e, e.return);
        } catch (y) {
          X(e, e.return, y);
        }
      }
      break;
    case 1:
      He(t, e), Je(e), r & 512 && n !== null && xn(n, n.return);
      break;
    case 5:
      if (
        (He(t, e),
        Je(e),
        r & 512 && n !== null && xn(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          gr(l, "");
        } catch (y) {
          X(e, e.return, y);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var o = e.memoizedProps,
          i = n !== null ? n.memoizedProps : o,
          s = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            s === "input" && o.type === "radio" && o.name != null && Ya(l, o),
              ci(s, i);
            var c = ci(s, o);
            for (i = 0; i < u.length; i += 2) {
              var m = u[i],
                h = u[i + 1];
              m === "style"
                ? qa(l, h)
                : m === "dangerouslySetInnerHTML"
                ? Ja(l, h)
                : m === "children"
                ? gr(l, h)
                : ss(l, m, h, c);
            }
            switch (s) {
              case "input":
                oi(l, o);
                break;
              case "textarea":
                Xa(l, o);
                break;
              case "select":
                var v = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var x = o.value;
                x != null
                  ? Sn(l, !!o.multiple, x, !1)
                  : v !== !!o.multiple &&
                    (o.defaultValue != null
                      ? Sn(l, !!o.multiple, o.defaultValue, !0)
                      : Sn(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[jr] = o;
          } catch (y) {
            X(e, e.return, y);
          }
      }
      break;
    case 6:
      if ((He(t, e), Je(e), r & 4)) {
        if (e.stateNode === null) throw Error(E(162));
        (l = e.stateNode), (o = e.memoizedProps);
        try {
          l.nodeValue = o;
        } catch (y) {
          X(e, e.return, y);
        }
      }
      break;
    case 3:
      if (
        (He(t, e), Je(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          wr(t.containerInfo);
        } catch (y) {
          X(e, e.return, y);
        }
      break;
    case 4:
      He(t, e), Je(e);
      break;
    case 13:
      He(t, e),
        Je(e),
        (l = e.child),
        l.flags & 8192 &&
          ((o = l.memoizedState !== null),
          (l.stateNode.isHidden = o),
          !o ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (Us = Z())),
        r & 4 && ia(e);
      break;
    case 22:
      if (
        ((m = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((de = (c = de) || m), He(t, e), (de = c)) : He(t, e),
        Je(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !m && e.mode & 1)
        )
          for (R = e, m = e.child; m !== null; ) {
            for (h = R = m; R !== null; ) {
              switch (((v = R), (x = v.child), v.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  fr(4, v, v.return);
                  break;
                case 1:
                  xn(v, v.return);
                  var w = v.stateNode;
                  if (typeof w.componentWillUnmount == "function") {
                    (r = v), (n = v.return);
                    try {
                      (t = r),
                        (w.props = t.memoizedProps),
                        (w.state = t.memoizedState),
                        w.componentWillUnmount();
                    } catch (y) {
                      X(r, n, y);
                    }
                  }
                  break;
                case 5:
                  xn(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    ua(h);
                    continue;
                  }
              }
              x !== null ? ((x.return = v), (R = x)) : ua(h);
            }
            m = m.sibling;
          }
        e: for (m = null, h = e; ; ) {
          if (h.tag === 5) {
            if (m === null) {
              m = h;
              try {
                (l = h.stateNode),
                  c
                    ? ((o = l.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none"))
                    : ((s = h.stateNode),
                      (u = h.memoizedProps.style),
                      (i =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (s.style.display = ba("display", i)));
              } catch (y) {
                X(e, e.return, y);
              }
            }
          } else if (h.tag === 6) {
            if (m === null)
              try {
                h.stateNode.nodeValue = c ? "" : h.memoizedProps;
              } catch (y) {
                X(e, e.return, y);
              }
          } else if (
            ((h.tag !== 22 && h.tag !== 23) ||
              h.memoizedState === null ||
              h === e) &&
            h.child !== null
          ) {
            (h.child.return = h), (h = h.child);
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            m === h && (m = null), (h = h.return);
          }
          m === h && (m = null), (h.sibling.return = h.return), (h = h.sibling);
        }
      }
      break;
    case 19:
      He(t, e), Je(e), r & 4 && ia(e);
      break;
    case 21:
      break;
    default:
      He(t, e), Je(e);
  }
}
function Je(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (jd(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(E(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (gr(l, ""), (r.flags &= -33));
          var o = oa(e);
          Ui(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo,
            s = oa(e);
          Ai(e, s, i);
          break;
        default:
          throw Error(E(161));
      }
    } catch (u) {
      X(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function _m(e, t, n) {
  (R = e), Td(e);
}
function Td(e, t, n) {
  for (var r = (e.mode & 1) !== 0; R !== null; ) {
    var l = R,
      o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || nl;
      if (!i) {
        var s = l.alternate,
          u = (s !== null && s.memoizedState !== null) || de;
        s = nl;
        var c = de;
        if (((nl = i), (de = u) && !c))
          for (R = l; R !== null; )
            (i = R),
              (u = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? aa(l)
                : u !== null
                ? ((u.return = i), (R = u))
                : aa(l);
        for (; o !== null; ) (R = o), Td(o), (o = o.sibling);
        (R = l), (nl = s), (de = c);
      }
      sa(e);
    } else
      l.subtreeFlags & 8772 && o !== null ? ((o.return = l), (R = o)) : sa(e);
  }
}
function sa(e) {
  for (; R !== null; ) {
    var t = R;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              de || oo(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !de)
                if (n === null) r.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Ve(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    l,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var o = t.updateQueue;
              o !== null && Wu(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Wu(t, i, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var u = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && n.focus();
                    break;
                  case "img":
                    u.src && (n.src = u.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var m = c.memoizedState;
                  if (m !== null) {
                    var h = m.dehydrated;
                    h !== null && wr(h);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(E(163));
          }
        de || (t.flags & 512 && Ii(t));
      } catch (v) {
        X(t, t.return, v);
      }
    }
    if (t === e) {
      R = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (R = n);
      break;
    }
    R = t.return;
  }
}
function ua(e) {
  for (; R !== null; ) {
    var t = R;
    if (t === e) {
      R = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (R = n);
      break;
    }
    R = t.return;
  }
}
function aa(e) {
  for (; R !== null; ) {
    var t = R;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            oo(4, t);
          } catch (u) {
            X(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              X(t, l, u);
            }
          }
          var o = t.return;
          try {
            Ii(t);
          } catch (u) {
            X(t, o, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Ii(t);
          } catch (u) {
            X(t, i, u);
          }
      }
    } catch (u) {
      X(t, t.return, u);
    }
    if (t === e) {
      R = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      (s.return = t.return), (R = s);
      break;
    }
    R = t.return;
  }
}
var $m = Math.ceil,
  Al = vt.ReactCurrentDispatcher,
  Is = vt.ReactCurrentOwner,
  Ae = vt.ReactCurrentBatchConfig,
  z = 0,
  re = null,
  b = null,
  se = 0,
  Te = 0,
  wn = Ut(0),
  ee = 0,
  _r = null,
  tn = 0,
  io = 0,
  As = 0,
  pr = null,
  we = null,
  Us = 0,
  zn = 1 / 0,
  it = null,
  Ul = !1,
  Bi = null,
  Mt = null,
  rl = !1,
  Pt = null,
  Bl = 0,
  mr = 0,
  Hi = null,
  vl = -1,
  yl = 0;
function ge() {
  return z & 6 ? Z() : vl !== -1 ? vl : (vl = Z());
}
function Ft(e) {
  return e.mode & 1
    ? z & 2 && se !== 0
      ? se & -se
      : hm.transition !== null
      ? (yl === 0 && (yl = dc()), yl)
      : ((e = A),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : yc(e.type))),
        e)
    : 1;
}
function Ye(e, t, n, r) {
  if (50 < mr) throw ((mr = 0), (Hi = null), Error(E(185)));
  Mr(e, n, r),
    (!(z & 2) || e !== re) &&
      (e === re && (!(z & 2) && (io |= n), ee === 4 && Nt(e, se)),
      Ne(e, r),
      n === 1 && z === 0 && !(t.mode & 1) && ((zn = Z() + 500), no && Bt()));
}
function Ne(e, t) {
  var n = e.callbackNode;
  hp(e, t);
  var r = Nl(e, e === re ? se : 0);
  if (r === 0)
    n !== null && yu(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && yu(n), t === 1))
      e.tag === 0 ? mm(ca.bind(null, e)) : Dc(ca.bind(null, e)),
        cm(function () {
          !(z & 6) && Bt();
        }),
        (n = null);
    else {
      switch (fc(r)) {
        case 1:
          n = fs;
          break;
        case 4:
          n = ac;
          break;
        case 16:
          n = kl;
          break;
        case 536870912:
          n = cc;
          break;
        default:
          n = kl;
      }
      n = zd(n, Rd.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function Rd(e, t) {
  if (((vl = -1), (yl = 0), z & 6)) throw Error(E(327));
  var n = e.callbackNode;
  if (Cn() && e.callbackNode !== n) return null;
  var r = Nl(e, e === re ? se : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Hl(e, r);
  else {
    t = r;
    var l = z;
    z |= 2;
    var o = _d();
    (re !== e || se !== t) && ((it = null), (zn = Z() + 500), Xt(e, t));
    do
      try {
        Fm();
        break;
      } catch (s) {
        Ld(e, s);
      }
    while (1);
    js(),
      (Al.current = o),
      (z = l),
      b !== null ? (t = 0) : ((re = null), (se = 0), (t = ee));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = hi(e)), l !== 0 && ((r = l), (t = Vi(e, l)))), t === 1)
    )
      throw ((n = _r), Xt(e, 0), Nt(e, r), Ne(e, Z()), n);
    if (t === 6) Nt(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !Om(l) &&
          ((t = Hl(e, r)),
          t === 2 && ((o = hi(e)), o !== 0 && ((r = o), (t = Vi(e, o)))),
          t === 1))
      )
        throw ((n = _r), Xt(e, 0), Nt(e, r), Ne(e, Z()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(E(345));
        case 2:
          Wt(e, we, it);
          break;
        case 3:
          if (
            (Nt(e, r), (r & 130023424) === r && ((t = Us + 500 - Z()), 10 < t))
          ) {
            if (Nl(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              ge(), (e.pingedLanes |= e.suspendedLanes & l);
              break;
            }
            e.timeoutHandle = ki(Wt.bind(null, e, we, it), t);
            break;
          }
          Wt(e, we, it);
          break;
        case 4:
          if ((Nt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - Ke(r);
            (o = 1 << i), (i = t[i]), i > l && (l = i), (r &= ~o);
          }
          if (
            ((r = l),
            (r = Z() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * $m(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = ki(Wt.bind(null, e, we, it), r);
            break;
          }
          Wt(e, we, it);
          break;
        case 5:
          Wt(e, we, it);
          break;
        default:
          throw Error(E(329));
      }
    }
  }
  return Ne(e, Z()), e.callbackNode === n ? Rd.bind(null, e) : null;
}
function Vi(e, t) {
  var n = pr;
  return (
    e.current.memoizedState.isDehydrated && (Xt(e, t).flags |= 256),
    (e = Hl(e, t)),
    e !== 2 && ((t = we), (we = n), t !== null && Wi(t)),
    e
  );
}
function Wi(e) {
  we === null ? (we = e) : we.push.apply(we, e);
}
function Om(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r],
            o = l.getSnapshot;
          l = l.value;
          try {
            if (!Xe(o(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function Nt(e, t) {
  for (
    t &= ~As,
      t &= ~io,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Ke(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function ca(e) {
  if (z & 6) throw Error(E(327));
  Cn();
  var t = Nl(e, 0);
  if (!(t & 1)) return Ne(e, Z()), null;
  var n = Hl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = hi(e);
    r !== 0 && ((t = r), (n = Vi(e, r)));
  }
  if (n === 1) throw ((n = _r), Xt(e, 0), Nt(e, t), Ne(e, Z()), n);
  if (n === 6) throw Error(E(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Wt(e, we, it),
    Ne(e, Z()),
    null
  );
}
function Bs(e, t) {
  var n = z;
  z |= 1;
  try {
    return e(t);
  } finally {
    (z = n), z === 0 && ((zn = Z() + 500), no && Bt());
  }
}
function nn(e) {
  Pt !== null && Pt.tag === 0 && !(z & 6) && Cn();
  var t = z;
  z |= 1;
  var n = Ae.transition,
    r = A;
  try {
    if (((Ae.transition = null), (A = 1), e)) return e();
  } finally {
    (A = r), (Ae.transition = n), (z = t), !(z & 6) && Bt();
  }
}
function Hs() {
  (Te = wn.current), V(wn);
}
function Xt(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), am(n)), b !== null))
    for (n = b.return; n !== null; ) {
      var r = n;
      switch ((Es(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && Rl();
          break;
        case 3:
          Mn(), V(Ee), V(fe), _s();
          break;
        case 5:
          Ls(r);
          break;
        case 4:
          Mn();
          break;
        case 13:
          V(Q);
          break;
        case 19:
          V(Q);
          break;
        case 10:
          Cs(r.type._context);
          break;
        case 22:
        case 23:
          Hs();
      }
      n = n.return;
    }
  if (
    ((re = e),
    (b = e = zt(e.current, null)),
    (se = Te = t),
    (ee = 0),
    (_r = null),
    (As = io = tn = 0),
    (we = pr = null),
    Gt !== null)
  ) {
    for (t = 0; t < Gt.length; t++)
      if (((n = Gt[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var l = r.next,
          o = n.pending;
        if (o !== null) {
          var i = o.next;
          (o.next = l), (r.next = i);
        }
        n.pending = r;
      }
    Gt = null;
  }
  return e;
}
function Ld(e, t) {
  do {
    var n = b;
    try {
      if ((js(), (ml.current = Il), Dl)) {
        for (var r = G.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), (r = r.next);
        }
        Dl = !1;
      }
      if (
        ((en = 0),
        (ne = q = G = null),
        (dr = !1),
        (Tr = 0),
        (Is.current = null),
        n === null || n.return === null)
      ) {
        (ee = 1), (_r = t), (b = null);
        break;
      }
      e: {
        var o = e,
          i = n.return,
          s = n,
          u = t;
        if (
          ((t = se),
          (s.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var c = u,
            m = s,
            h = m.tag;
          if (!(m.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var v = m.alternate;
            v
              ? ((m.updateQueue = v.updateQueue),
                (m.memoizedState = v.memoizedState),
                (m.lanes = v.lanes))
              : ((m.updateQueue = null), (m.memoizedState = null));
          }
          var x = Ju(i);
          if (x !== null) {
            (x.flags &= -257),
              bu(x, i, s, o, t),
              x.mode & 1 && Zu(o, c, t),
              (t = x),
              (u = c);
            var w = t.updateQueue;
            if (w === null) {
              var y = new Set();
              y.add(u), (t.updateQueue = y);
            } else w.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              Zu(o, c, t), Vs();
              break e;
            }
            u = Error(E(426));
          }
        } else if (W && s.mode & 1) {
          var L = Ju(i);
          if (L !== null) {
            !(L.flags & 65536) && (L.flags |= 256),
              bu(L, i, s, o, t),
              ks(Fn(u, s));
            break e;
          }
        }
        (o = u = Fn(u, s)),
          ee !== 4 && (ee = 2),
          pr === null ? (pr = [o]) : pr.push(o),
          (o = i);
        do {
          switch (o.tag) {
            case 3:
              (o.flags |= 65536), (t &= -t), (o.lanes |= t);
              var f = pd(o, u, t);
              Vu(o, f);
              break e;
            case 1:
              s = u;
              var d = o.type,
                g = o.stateNode;
              if (
                !(o.flags & 128) &&
                (typeof d.getDerivedStateFromError == "function" ||
                  (g !== null &&
                    typeof g.componentDidCatch == "function" &&
                    (Mt === null || !Mt.has(g))))
              ) {
                (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                var S = md(o, s, t);
                Vu(o, S);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Od(n);
    } catch (k) {
      (t = k), b === n && n !== null && (b = n = n.return);
      continue;
    }
    break;
  } while (1);
}
function _d() {
  var e = Al.current;
  return (Al.current = Il), e === null ? Il : e;
}
function Vs() {
  (ee === 0 || ee === 3 || ee === 2) && (ee = 4),
    re === null || (!(tn & 268435455) && !(io & 268435455)) || Nt(re, se);
}
function Hl(e, t) {
  var n = z;
  z |= 2;
  var r = _d();
  (re !== e || se !== t) && ((it = null), Xt(e, t));
  do
    try {
      Mm();
      break;
    } catch (l) {
      Ld(e, l);
    }
  while (1);
  if ((js(), (z = n), (Al.current = r), b !== null)) throw Error(E(261));
  return (re = null), (se = 0), ee;
}
function Mm() {
  for (; b !== null; ) $d(b);
}
function Fm() {
  for (; b !== null && !ip(); ) $d(b);
}
function $d(e) {
  var t = Fd(e.alternate, e, Te);
  (e.memoizedProps = e.pendingProps),
    t === null ? Od(e) : (b = t),
    (Is.current = null);
}
function Od(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Tm(n, t)), n !== null)) {
        (n.flags &= 32767), (b = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (ee = 6), (b = null);
        return;
      }
    } else if (((n = Pm(n, t, Te)), n !== null)) {
      b = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      b = t;
      return;
    }
    b = t = e;
  } while (t !== null);
  ee === 0 && (ee = 5);
}
function Wt(e, t, n) {
  var r = A,
    l = Ae.transition;
  try {
    (Ae.transition = null), (A = 1), zm(e, t, n, r);
  } finally {
    (Ae.transition = l), (A = r);
  }
  return null;
}
function zm(e, t, n, r) {
  do Cn();
  while (Pt !== null);
  if (z & 6) throw Error(E(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(E(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var o = n.lanes | n.childLanes;
  if (
    (gp(e, o),
    e === re && ((b = re = null), (se = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      rl ||
      ((rl = !0),
      zd(kl, function () {
        return Cn(), null;
      })),
    (o = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || o)
  ) {
    (o = Ae.transition), (Ae.transition = null);
    var i = A;
    A = 1;
    var s = z;
    (z |= 4),
      (Is.current = null),
      Lm(e, n),
      Pd(n, e),
      nm(Si),
      (jl = !!wi),
      (Si = wi = null),
      (e.current = n),
      _m(n),
      sp(),
      (z = s),
      (A = i),
      (Ae.transition = o);
  } else e.current = n;
  if (
    (rl && ((rl = !1), (Pt = e), (Bl = l)),
    (o = e.pendingLanes),
    o === 0 && (Mt = null),
    cp(n.stateNode),
    Ne(e, Z()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Ul) throw ((Ul = !1), (e = Bi), (Bi = null), e);
  return (
    Bl & 1 && e.tag !== 0 && Cn(),
    (o = e.pendingLanes),
    o & 1 ? (e === Hi ? mr++ : ((mr = 0), (Hi = e))) : (mr = 0),
    Bt(),
    null
  );
}
function Cn() {
  if (Pt !== null) {
    var e = fc(Bl),
      t = Ae.transition,
      n = A;
    try {
      if (((Ae.transition = null), (A = 16 > e ? 16 : e), Pt === null))
        var r = !1;
      else {
        if (((e = Pt), (Pt = null), (Bl = 0), z & 6)) throw Error(E(331));
        var l = z;
        for (z |= 4, R = e.current; R !== null; ) {
          var o = R,
            i = o.child;
          if (R.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var c = s[u];
                for (R = c; R !== null; ) {
                  var m = R;
                  switch (m.tag) {
                    case 0:
                    case 11:
                    case 15:
                      fr(8, m, o);
                  }
                  var h = m.child;
                  if (h !== null) (h.return = m), (R = h);
                  else
                    for (; R !== null; ) {
                      m = R;
                      var v = m.sibling,
                        x = m.return;
                      if ((Nd(m), m === c)) {
                        R = null;
                        break;
                      }
                      if (v !== null) {
                        (v.return = x), (R = v);
                        break;
                      }
                      R = x;
                    }
                }
              }
              var w = o.alternate;
              if (w !== null) {
                var y = w.child;
                if (y !== null) {
                  w.child = null;
                  do {
                    var L = y.sibling;
                    (y.sibling = null), (y = L);
                  } while (y !== null);
                }
              }
              R = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) (i.return = o), (R = i);
          else
            e: for (; R !== null; ) {
              if (((o = R), o.flags & 2048))
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    fr(9, o, o.return);
                }
              var f = o.sibling;
              if (f !== null) {
                (f.return = o.return), (R = f);
                break e;
              }
              R = o.return;
            }
        }
        var d = e.current;
        for (R = d; R !== null; ) {
          i = R;
          var g = i.child;
          if (i.subtreeFlags & 2064 && g !== null) (g.return = i), (R = g);
          else
            e: for (i = d; R !== null; ) {
              if (((s = R), s.flags & 2048))
                try {
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      oo(9, s);
                  }
                } catch (k) {
                  X(s, s.return, k);
                }
              if (s === i) {
                R = null;
                break e;
              }
              var S = s.sibling;
              if (S !== null) {
                (S.return = s.return), (R = S);
                break e;
              }
              R = s.return;
            }
        }
        if (
          ((z = l), Bt(), tt && typeof tt.onPostCommitFiberRoot == "function")
        )
          try {
            tt.onPostCommitFiberRoot(Jl, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (A = n), (Ae.transition = t);
    }
  }
  return !1;
}
function da(e, t, n) {
  (t = Fn(n, t)),
    (t = pd(e, t, 1)),
    (e = Ot(e, t, 1)),
    (t = ge()),
    e !== null && (Mr(e, 1, t), Ne(e, t));
}
function X(e, t, n) {
  if (e.tag === 3) da(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        da(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Mt === null || !Mt.has(r)))
        ) {
          (e = Fn(n, e)),
            (e = md(t, e, 1)),
            (t = Ot(t, e, 1)),
            (e = ge()),
            t !== null && (Mr(t, 1, e), Ne(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Dm(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = ge()),
    (e.pingedLanes |= e.suspendedLanes & n),
    re === e &&
      (se & n) === n &&
      (ee === 4 || (ee === 3 && (se & 130023424) === se && 500 > Z() - Us)
        ? Xt(e, 0)
        : (As |= n)),
    Ne(e, t);
}
function Md(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Kr), (Kr <<= 1), !(Kr & 130023424) && (Kr = 4194304))
      : (t = 1));
  var n = ge();
  (e = mt(e, t)), e !== null && (Mr(e, t, n), Ne(e, n));
}
function Im(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), Md(e, n);
}
function Am(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(E(314));
  }
  r !== null && r.delete(t), Md(e, n);
}
var Fd;
Fd = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ee.current) Se = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (Se = !1), Cm(e, t, n);
      Se = !!(e.flags & 131072);
    }
  else (Se = !1), W && t.flags & 1048576 && Ic(t, $l, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      gl(e, t), (e = t.pendingProps);
      var l = _n(t, fe.current);
      jn(t, n), (l = Os(null, t, r, e, l, n));
      var o = Ms();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ke(r) ? ((o = !0), Ll(t)) : (o = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            Ts(t),
            (l.updater = ro),
            (t.stateNode = l),
            (l._reactInternals = t),
            Li(t, r, e, n),
            (t = Oi(null, t, r, !0, o, n)))
          : ((t.tag = 0), W && o && Ss(t), he(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (gl(e, t),
          (e = t.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (t.type = r),
          (l = t.tag = Bm(r)),
          (e = Ve(r, e)),
          l)
        ) {
          case 0:
            t = $i(null, t, r, e, n);
            break e;
          case 1:
            t = ta(null, t, r, e, n);
            break e;
          case 11:
            t = qu(null, t, r, e, n);
            break e;
          case 14:
            t = ea(null, t, r, Ve(r.type, e), n);
            break e;
        }
        throw Error(E(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        $i(e, t, r, l, n)
      );
    case 1:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        ta(e, t, r, l, n)
      );
    case 3:
      e: {
        if ((yd(t), e === null)) throw Error(E(387));
        (r = t.pendingProps),
          (o = t.memoizedState),
          (l = o.element),
          Hc(e, t),
          Fl(t, r, null, n);
        var i = t.memoizedState;
        if (((r = i.element), o.isDehydrated))
          if (
            ((o = {
              element: r,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = o),
            (t.memoizedState = o),
            t.flags & 256)
          ) {
            (l = Fn(Error(E(423)), t)), (t = na(e, t, r, n, l));
            break e;
          } else if (r !== l) {
            (l = Fn(Error(E(424)), t)), (t = na(e, t, r, n, l));
            break e;
          } else
            for (
              Re = $t(t.stateNode.containerInfo.firstChild),
                Le = t,
                W = !0,
                Qe = null,
                n = Gc(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if (($n(), r === l)) {
            t = ht(e, t, n);
            break e;
          }
          he(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Kc(t),
        e === null && Pi(t),
        (r = t.type),
        (l = t.pendingProps),
        (o = e !== null ? e.memoizedProps : null),
        (i = l.children),
        Ei(r, l) ? (i = null) : o !== null && Ei(r, o) && (t.flags |= 32),
        vd(e, t),
        he(e, t, i, n),
        t.child
      );
    case 6:
      return e === null && Pi(t), null;
    case 13:
      return xd(e, t, n);
    case 4:
      return (
        Rs(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = On(t, null, r, n)) : he(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        qu(e, t, r, l, n)
      );
    case 7:
      return he(e, t, t.pendingProps, n), t.child;
    case 8:
      return he(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return he(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (l = t.pendingProps),
          (o = t.memoizedProps),
          (i = l.value),
          B(Ol, r._currentValue),
          (r._currentValue = i),
          o !== null)
        )
          if (Xe(o.value, i)) {
            if (o.children === l.children && !Ee.current) {
              t = ht(e, t, n);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var s = o.dependencies;
              if (s !== null) {
                i = o.child;
                for (var u = s.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (o.tag === 1) {
                      (u = ct(-1, n & -n)), (u.tag = 2);
                      var c = o.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var m = c.pending;
                        m === null
                          ? (u.next = u)
                          : ((u.next = m.next), (m.next = u)),
                          (c.pending = u);
                      }
                    }
                    (o.lanes |= n),
                      (u = o.alternate),
                      u !== null && (u.lanes |= n),
                      Ti(o.return, n, t),
                      (s.lanes |= n);
                    break;
                  }
                  u = u.next;
                }
              } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (((i = o.return), i === null)) throw Error(E(341));
                (i.lanes |= n),
                  (s = i.alternate),
                  s !== null && (s.lanes |= n),
                  Ti(i, n, t),
                  (i = o.sibling);
              } else i = o.child;
              if (i !== null) i.return = o;
              else
                for (i = o; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((o = i.sibling), o !== null)) {
                    (o.return = i.return), (i = o);
                    break;
                  }
                  i = i.return;
                }
              o = i;
            }
        he(e, t, l.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (r = t.pendingProps.children),
        jn(t, n),
        (l = Ue(l)),
        (r = r(l)),
        (t.flags |= 1),
        he(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (l = Ve(r, t.pendingProps)),
        (l = Ve(r.type, l)),
        ea(e, t, r, l, n)
      );
    case 15:
      return hd(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        gl(e, t),
        (t.tag = 1),
        ke(r) ? ((e = !0), Ll(t)) : (e = !1),
        jn(t, n),
        Wc(t, r, l),
        Li(t, r, l, n),
        Oi(null, t, r, !0, e, n)
      );
    case 19:
      return wd(e, t, n);
    case 22:
      return gd(e, t, n);
  }
  throw Error(E(156, t.tag));
};
function zd(e, t) {
  return uc(e, t);
}
function Um(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function Ie(e, t, n, r) {
  return new Um(e, t, n, r);
}
function Ws(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function Bm(e) {
  if (typeof e == "function") return Ws(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === as)) return 11;
    if (e === cs) return 14;
  }
  return 2;
}
function zt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Ie(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function xl(e, t, n, r, l, o) {
  var i = 2;
  if (((r = e), typeof e == "function")) Ws(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case cn:
        return Zt(n.children, l, o, t);
      case us:
        (i = 8), (l |= 8);
        break;
      case ei:
        return (
          (e = Ie(12, n, t, l | 2)), (e.elementType = ei), (e.lanes = o), e
        );
      case ti:
        return (e = Ie(13, n, t, l)), (e.elementType = ti), (e.lanes = o), e;
      case ni:
        return (e = Ie(19, n, t, l)), (e.elementType = ni), (e.lanes = o), e;
      case Qa:
        return so(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Va:
              i = 10;
              break e;
            case Wa:
              i = 9;
              break e;
            case as:
              i = 11;
              break e;
            case cs:
              i = 14;
              break e;
            case St:
              (i = 16), (r = null);
              break e;
          }
        throw Error(E(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Ie(i, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = o), t
  );
}
function Zt(e, t, n, r) {
  return (e = Ie(7, e, r, t)), (e.lanes = n), e;
}
function so(e, t, n, r) {
  return (
    (e = Ie(22, e, r, t)),
    (e.elementType = Qa),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Qo(e, t, n) {
  return (e = Ie(6, e, null, t)), (e.lanes = n), e;
}
function Go(e, t, n) {
  return (
    (t = Ie(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Hm(e, t, n, r, l) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Co(0)),
    (this.expirationTimes = Co(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Co(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null);
}
function Qs(e, t, n, r, l, o, i, s, u) {
  return (
    (e = new Hm(e, t, n, s, u)),
    t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
    (o = Ie(3, null, null, t)),
    (e.current = o),
    (o.stateNode = e),
    (o.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Ts(o),
    e
  );
}
function Vm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: an,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Dd(e) {
  if (!e) return It;
  e = e._reactInternals;
  e: {
    if (ln(e) !== e || e.tag !== 1) throw Error(E(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ke(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(E(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ke(n)) return zc(e, n, t);
  }
  return t;
}
function Id(e, t, n, r, l, o, i, s, u) {
  return (
    (e = Qs(n, r, !0, e, l, o, i, s, u)),
    (e.context = Dd(null)),
    (n = e.current),
    (r = ge()),
    (l = Ft(n)),
    (o = ct(r, l)),
    (o.callback = t ?? null),
    Ot(n, o, l),
    (e.current.lanes = l),
    Mr(e, l, r),
    Ne(e, r),
    e
  );
}
function uo(e, t, n, r) {
  var l = t.current,
    o = ge(),
    i = Ft(l);
  return (
    (n = Dd(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = ct(o, i)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Ot(l, t, i)),
    e !== null && (Ye(e, l, i, o), pl(e, l, i)),
    i
  );
}
function Vl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function fa(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Gs(e, t) {
  fa(e, t), (e = e.alternate) && fa(e, t);
}
function Wm() {
  return null;
}
var Ad =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Ks(e) {
  this._internalRoot = e;
}
ao.prototype.render = Ks.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(E(409));
  uo(e, t, null, null);
};
ao.prototype.unmount = Ks.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    nn(function () {
      uo(null, e, null, null);
    }),
      (t[pt] = null);
  }
};
function ao(e) {
  this._internalRoot = e;
}
ao.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = hc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < kt.length && t !== 0 && t < kt[n].priority; n++);
    kt.splice(n, 0, e), n === 0 && vc(e);
  }
};
function Ys(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function co(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function pa() {}
function Qm(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function () {
        var c = Vl(i);
        o.call(c);
      };
    }
    var i = Id(t, r, e, 0, null, !1, !1, "", pa);
    return (
      (e._reactRootContainer = i),
      (e[pt] = i.current),
      kr(e.nodeType === 8 ? e.parentNode : e),
      nn(),
      i
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function () {
      var c = Vl(u);
      s.call(c);
    };
  }
  var u = Qs(e, 0, !1, null, null, !1, !1, "", pa);
  return (
    (e._reactRootContainer = u),
    (e[pt] = u.current),
    kr(e.nodeType === 8 ? e.parentNode : e),
    nn(function () {
      uo(t, u, n, r);
    }),
    u
  );
}
function fo(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function () {
        var u = Vl(i);
        s.call(u);
      };
    }
    uo(t, i, e, l);
  } else i = Qm(n, t, e, l, r);
  return Vl(i);
}
pc = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = nr(t.pendingLanes);
        n !== 0 &&
          (ps(t, n | 1), Ne(t, Z()), !(z & 6) && ((zn = Z() + 500), Bt()));
      }
      break;
    case 13:
      nn(function () {
        var r = mt(e, 1);
        if (r !== null) {
          var l = ge();
          Ye(r, e, 1, l);
        }
      }),
        Gs(e, 1);
  }
};
ms = function (e) {
  if (e.tag === 13) {
    var t = mt(e, 134217728);
    if (t !== null) {
      var n = ge();
      Ye(t, e, 134217728, n);
    }
    Gs(e, 134217728);
  }
};
mc = function (e) {
  if (e.tag === 13) {
    var t = Ft(e),
      n = mt(e, t);
    if (n !== null) {
      var r = ge();
      Ye(n, e, t, r);
    }
    Gs(e, t);
  }
};
hc = function () {
  return A;
};
gc = function (e, t) {
  var n = A;
  try {
    return (A = e), t();
  } finally {
    A = n;
  }
};
fi = function (e, t, n) {
  switch (t) {
    case "input":
      if ((oi(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = to(r);
            if (!l) throw Error(E(90));
            Ka(r), oi(r, l);
          }
        }
      }
      break;
    case "textarea":
      Xa(e, n);
      break;
    case "select":
      (t = n.value), t != null && Sn(e, !!n.multiple, t, !1);
  }
};
nc = Bs;
rc = nn;
var Gm = { usingClientEntryPoint: !1, Events: [zr, mn, to, ec, tc, Bs] },
  Zn = {
    findFiberByHostInstance: Qt,
    bundleType: 0,
    version: "18.2.0",
    rendererPackageName: "react-dom",
  },
  Km = {
    bundleType: Zn.bundleType,
    version: Zn.version,
    rendererPackageName: Zn.rendererPackageName,
    rendererConfig: Zn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: vt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = ic(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: Zn.findFiberByHostInstance || Wm,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.2.0-next-9e3b772b8-20220608",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ll = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ll.isDisabled && ll.supportsFiber)
    try {
      (Jl = ll.inject(Km)), (tt = ll);
    } catch {}
}
$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gm;
$e.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ys(t)) throw Error(E(200));
  return Vm(e, t, null, n);
};
$e.createRoot = function (e, t) {
  if (!Ys(e)) throw Error(E(299));
  var n = !1,
    r = "",
    l = Ad;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = Qs(e, 1, !1, null, null, n, !1, r, l)),
    (e[pt] = t.current),
    kr(e.nodeType === 8 ? e.parentNode : e),
    new Ks(t)
  );
};
$e.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(E(188))
      : ((e = Object.keys(e).join(",")), Error(E(268, e)));
  return (e = ic(t)), (e = e === null ? null : e.stateNode), e;
};
$e.flushSync = function (e) {
  return nn(e);
};
$e.hydrate = function (e, t, n) {
  if (!co(t)) throw Error(E(200));
  return fo(null, e, t, !0, n);
};
$e.hydrateRoot = function (e, t, n) {
  if (!Ys(e)) throw Error(E(405));
  var r = (n != null && n.hydratedSources) || null,
    l = !1,
    o = "",
    i = Ad;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    (t = Id(t, null, e, 1, n ?? null, l, !1, o, i)),
    (e[pt] = t.current),
    kr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l);
  return new ao(t);
};
$e.render = function (e, t, n) {
  if (!co(t)) throw Error(E(200));
  return fo(null, e, t, !1, n);
};
$e.unmountComponentAtNode = function (e) {
  if (!co(e)) throw Error(E(40));
  return e._reactRootContainer
    ? (nn(function () {
        fo(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[pt] = null);
        });
      }),
      !0)
    : !1;
};
$e.unstable_batchedUpdates = Bs;
$e.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!co(n)) throw Error(E(200));
  if (e == null || e._reactInternals === void 0) throw Error(E(38));
  return fo(e, t, n, !1, r);
};
$e.version = "18.2.0-next-9e3b772b8-20220608";
function Ud() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ud);
    } catch (e) {
      console.error(e);
    }
}
Ud(), (Ia.exports = $e);
var Bd = Ia.exports,
  ma = Bd;
(bo.createRoot = ma.createRoot), (bo.hydrateRoot = ma.hydrateRoot);
function Ym() {
  return a.jsx("div", {
    className: "bg-white",
    children: a.jsxs("div", {
      className: "relative isolate px-6 pt-14 lg:px-8",
      children: [
        a.jsx("div", {
          className:
            "absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80",
          "aria-hidden": "true",
          children: a.jsx("div", {
            className:
              "relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3AB6FF] to-[#8C52FF] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]",
            style: {
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            },
          }),
        }),
        a.jsx("div", {
          className: "mx-auto max-w-2xl py-20 sm:py-20 lg:py-44",
          children: a.jsxs("div", {
            className: "text-center ",
            children: [
              a.jsx("h1", {
                className:
                  "text-4xl max-sm:text-[1.72rem] font-normal tracking-tight text-gray-900 sm:text-6xl",
                children: "Enhance Your Online Presence today",
              }),
              a.jsx("p", {
                className:
                  "mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]",
                children:
                  "Welcome to iserviceweb, your trusted partner in web services. We specialize in creating, maintaining, and optimizing websites to help businesses thrive in the digital world. Our commitment to excellence and client-centric approach sets us apart.",
              }),
              a.jsxs("div", {
                className: "mt-10 flex items-center justify-center gap-x-6",
                children: [
                  a.jsx("a", {
                    href: "/",
                    className:
                      "rounded-md bg-[#00b1f9] px-3.5 py-2.5 text-sm max-sm:text-[1rem] font-semibold text-white shadow-sm hover:bg-[#00b2f9f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00b2f9f0]",
                    children: "Get started",
                  }),
                  a.jsxs("a", {
                    href: "/",
                    className: "text-sm font-semibold leading-6 text-gray-900",
                    children: [
                      "Learn more ",
                      a.jsx("span", { "aria-hidden": "true", children: "→" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        a.jsx("div", {
          className:
            "absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-2xl sm:top-[calc(100%-30rem)]",
          "aria-hidden": "true",
          children: a.jsx("div", {
            className:
              "relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#3AB6FF] to-[#8C52FF] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]",
            style: {
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            },
          }),
        }),
      ],
    }),
  });
}
function Xm({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      fillRule: "evenodd",
      d: "M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z",
      clipRule: "evenodd",
    })
  );
}
const Zm = p.forwardRef(Xm),
  Jm = Zm;
function bm({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      fillRule: "evenodd",
      d: "M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z",
      clipRule: "evenodd",
    })
  );
}
const qm = p.forwardRef(bm),
  e0 = qm;
function t0({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      d: "M4.632 3.533A2 2 0 016.577 2h6.846a2 2 0 011.945 1.533l1.976 8.234A3.489 3.489 0 0016 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234z",
    }),
    p.createElement("path", {
      fillRule: "evenodd",
      d: "M4 13a2 2 0 100 4h12a2 2 0 100-4H4zm11.24 2a.75.75 0 01.75-.75H16a.75.75 0 01.75.75v.01a.75.75 0 01-.75.75h-.01a.75.75 0 01-.75-.75V15zm-2.25-.75a.75.75 0 00-.75.75v.01c0 .414.336.75.75.75H13a.75.75 0 00.75-.75V15a.75.75 0 00-.75-.75h-.01z",
      clipRule: "evenodd",
    })
  );
}
const n0 = p.forwardRef(t0),
  r0 = n0;
function l0({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      fillRule: "evenodd",
      d: "M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z",
      clipRule: "evenodd",
    })
  );
}
const o0 = p.forwardRef(l0),
  i0 = o0,
  s0 = "/assets/ph_ui-8f1b2567.png",
  u0 = [
    {
      name: "Website Updates.",
      description:
        " Keep your website fresh and functional. We ensure it's always up-to-date and responsive.",
      icon: Jm,
    },
    {
      name: "Domain & Email.",
      description:
        "Professional domain names and emails. We connect domains and set up business emails seamlessly.",
      icon: e0,
    },
    {
      name: "Website Creation.",
      description:
        "Unlock your online potential. We create custom websites with user-friendly designs.",
      icon: r0,
    },
  ];
function a0() {
  return a.jsx("div", {
    className: "overflow-hidden bg-white py-20 sm:py-20",
    children: a.jsx("div", {
      className: "mx-auto max-w-7xl px-6 lg:px-8",
      children: a.jsxs("div", {
        className:
          "mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2",
        children: [
          a.jsx("div", {
            className: "lg:pr-8 lg:pt-4",
            children: a.jsxs("div", {
              className: "lg:max-w-lg ",
              children: [
                a.jsx("h2", {
                  className:
                    "text-base font-semibold leading-7 text-[#00b1f9] font-[montserrat]",
                  children: "work smarter",
                }),
                a.jsx("p", {
                  className:
                    "mt-2 text-3xl max-sm:text-[1.72rem] font-normal tracking-tight text-gray-900 sm:text-4xl",
                  children: "Stay Ahead with Modern Web Solutions",
                }),
                a.jsxs("p", {
                  className:
                    "mt-6 text-lg leading-8 max-sm:text-[1rem] text-gray-600 font-[montserrat]",
                  children: [
                    "Are your websites up to date? Our experts ensure design integrity, responsiveness, and flawless functionality. Keep your online presence fresh and engaging.",
                    " ",
                    a.jsxs("a", {
                      href: "/",
                      className:
                        "text-sm font-semibold leading-6 text-gray-900",
                      children: [
                        "Learn more ",
                        a.jsx("span", { "aria-hidden": "true", children: "→" }),
                      ],
                    }),
                  ],
                }),
                a.jsx("dl", {
                  className:
                    "mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none",
                  children: u0.map((e) =>
                    a.jsxs(
                      "div",
                      {
                        className: "relative pl-9",
                        children: [
                          a.jsxs("dt", {
                            className: "inline font-semibold text-gray-900",
                            children: [
                              a.jsx(e.icon, {
                                className:
                                  "absolute left-1 top-1 h-5 w-5 text-[#00b1f9]",
                                "aria-hidden": "true",
                              }),
                              e.name,
                            ],
                          }),
                          " ",
                          a.jsx("dd", {
                            className: "inline font-[montserrat]",
                            children: e.description,
                          }),
                        ],
                      },
                      e.name
                    )
                  ),
                }),
              ],
            }),
          }),
          a.jsx("img", {
            src: s0,
            alt: "Product screenshot",
            className:
              "w-[48rem] max-sm:w-[36rem] max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-[57rem] md:-ml-4 lg:-ml-0",
            width: 2432,
            height: 1442,
          }),
        ],
      }),
    }),
  });
}
const Wl = "/assets/isw_icon-432a9aa2.png";
function c0({ quote: e, author: t, role: n, imageSrc: r }) {
  return a.jsxs("figure", {
    className: "mt-10",
    children: [
      a.jsx("blockquote", {
        className:
          "text-center text-xl max-sm:text-[1rem] font-semibold leading-8 text-gray-900 sm:text-2xl sm:leading-9 font-[montserrat]",
        children: a.jsx("p", { children: e }),
      }),
      a.jsxs("figcaption", {
        className: "mt-10",
        children: [
          a.jsx("img", {
            className: "mx-auto h-10 w-10 rounded-full",
            src: r,
            alt: t,
          }),
          a.jsxs("div", {
            className:
              "mt-3 flex flex-wrap items-center justify-center space-x-2 text-base",
            children: [
              a.jsx("div", {
                className: "font-semibold text-gray-900",
                children: t,
              }),
              a.jsx("svg", {
                viewBox: "0 0 2 2",
                width: 3,
                height: 3,
                "aria-hidden": "true",
                className: "fill-gray-900",
                children: a.jsx("circle", { cx: 1, cy: 1, r: 1 }),
              }),
              a.jsx("div", { className: "text-gray-600", children: n }),
            ],
          }),
        ],
      }),
    ],
  });
}
function d0() {
  const e = [
    {
      quote:
        "'I just love my website updates, Thank you for simplifying my website.'",
      author: "Artie ",
      role: "CEO of Fixitartie",
      imageSrc:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      quote: "'Exceptional developer with loads of talent, Thank you!'",
      author: "John ",
      role: "Senior Engineer",
      imageSrc: "https://example.com/second-image.jpg",
    },
  ];
  return a.jsxs("section", {
    className:
      "relative isolate overflow-hidden bg-white px-6 py-20 sm:py-20 lg:px-8",
    children: [
      a.jsxs("div", {
        className: "lg:max-w-auto text-center",
        children: [
          a.jsx("p", {
            className:
              "mt-2 text-3xl max-sm:text-[1.72rem] text-center font-normal tracking-tight text-gray-900 sm:text-4xl",
            children: "What Our Clients Say",
          }),
          a.jsx("p", {
            className:
              "mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]",
            children:
              "Join the list of satisfied clients who have experienced exceptional results with us.",
          }),
        ],
      }),
      a.jsx("div", {
        className:
          "mx-auto sm:w-[sm] md:w-[2xl] lg:max-w-4xl flex flex-wrap justify-center",
        children: e.map((t, n) =>
          a.jsx(
            c0,
            { quote: t.quote, author: t.author, role: t.role, imageSrc: Wl },
            n
          )
        ),
      }),
    ],
  });
}
var f0 = Object.defineProperty,
  p0 = (e, t, n) =>
    t in e
      ? f0(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  Ko = (e, t, n) => (p0(e, typeof t != "symbol" ? t + "" : t, n), n);
let m0 = class {
    constructor() {
      Ko(this, "current", this.detect()),
        Ko(this, "handoffState", "pending"),
        Ko(this, "currentId", 0);
    }
    set(t) {
      this.current !== t &&
        ((this.handoffState = "pending"),
        (this.currentId = 0),
        (this.current = t));
    }
    reset() {
      this.set(this.detect());
    }
    nextId() {
      return ++this.currentId;
    }
    get isServer() {
      return this.current === "server";
    }
    get isClient() {
      return this.current === "client";
    }
    detect() {
      return typeof window > "u" || typeof document > "u" ? "server" : "client";
    }
    handoff() {
      this.handoffState === "pending" && (this.handoffState = "complete");
    }
    get isHandoffComplete() {
      return this.handoffState === "complete";
    }
  },
  dt = new m0(),
  je = (e, t) => {
    dt.isServer ? p.useEffect(e, t) : p.useLayoutEffect(e, t);
  };
function Ir(e) {
  let t = p.useRef(e);
  return (
    je(() => {
      t.current = e;
    }, [e]),
    t
  );
}
function po(e) {
  typeof queueMicrotask == "function"
    ? queueMicrotask(e)
    : Promise.resolve()
        .then(e)
        .catch((t) =>
          setTimeout(() => {
            throw t;
          })
        );
}
function mo() {
  let e = [],
    t = {
      addEventListener(n, r, l, o) {
        return (
          n.addEventListener(r, l, o),
          t.add(() => n.removeEventListener(r, l, o))
        );
      },
      requestAnimationFrame(...n) {
        let r = requestAnimationFrame(...n);
        return t.add(() => cancelAnimationFrame(r));
      },
      nextFrame(...n) {
        return t.requestAnimationFrame(() => t.requestAnimationFrame(...n));
      },
      setTimeout(...n) {
        let r = setTimeout(...n);
        return t.add(() => clearTimeout(r));
      },
      microTask(...n) {
        let r = { current: !0 };
        return (
          po(() => {
            r.current && n[0]();
          }),
          t.add(() => {
            r.current = !1;
          })
        );
      },
      style(n, r, l) {
        let o = n.style.getPropertyValue(r);
        return (
          Object.assign(n.style, { [r]: l }),
          this.add(() => {
            Object.assign(n.style, { [r]: o });
          })
        );
      },
      group(n) {
        let r = mo();
        return n(r), this.add(() => r.dispose());
      },
      add(n) {
        return (
          e.push(n),
          () => {
            let r = e.indexOf(n);
            if (r >= 0) for (let l of e.splice(r, 1)) l();
          }
        );
      },
      dispose() {
        for (let n of e.splice(0)) n();
      },
    };
  return t;
}
function Xs() {
  let [e] = p.useState(mo);
  return p.useEffect(() => () => e.dispose(), [e]), e;
}
let I = function (e) {
  let t = Ir(e);
  return O.useCallback((...n) => t.current(...n), [t]);
};
function h0() {
  let e = typeof document > "u";
  return "useSyncExternalStore" in Rn
    ? ((t) => t.useSyncExternalStore)(Rn)(
        () => () => {},
        () => !1,
        () => !e
      )
    : !1;
}
function ho() {
  let e = h0(),
    [t, n] = p.useState(dt.isHandoffComplete);
  return (
    t && dt.isHandoffComplete === !1 && n(!1),
    p.useEffect(() => {
      t !== !0 && n(!0);
    }, [t]),
    p.useEffect(() => dt.handoff(), []),
    e ? !1 : t
  );
}
var ha;
let rt =
  (ha = O.useId) != null
    ? ha
    : function () {
        let e = ho(),
          [t, n] = O.useState(e ? () => dt.nextId() : null);
        return (
          je(() => {
            t === null && n(dt.nextId());
          }, [t]),
          t != null ? "" + t : void 0
        );
      };
function gt(e, t, ...n) {
  if (e in t) {
    let l = t[e];
    return typeof l == "function" ? l(...n) : l;
  }
  let r = new Error(
    `Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(
      t
    )
      .map((l) => `"${l}"`)
      .join(", ")}.`
  );
  throw (Error.captureStackTrace && Error.captureStackTrace(r, gt), r);
}
function go(e) {
  return dt.isServer
    ? null
    : e instanceof Node
    ? e.ownerDocument
    : e != null && e.hasOwnProperty("current") && e.current instanceof Node
    ? e.current.ownerDocument
    : document;
}
let Qi = [
  "[contentEditable=true]",
  "[tabindex]",
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "iframe",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
]
  .map((e) => `${e}:not([tabindex='-1'])`)
  .join(",");
var Ge = ((e) => (
    (e[(e.First = 1)] = "First"),
    (e[(e.Previous = 2)] = "Previous"),
    (e[(e.Next = 4)] = "Next"),
    (e[(e.Last = 8)] = "Last"),
    (e[(e.WrapAround = 16)] = "WrapAround"),
    (e[(e.NoScroll = 32)] = "NoScroll"),
    e
  ))(Ge || {}),
  Ql = ((e) => (
    (e[(e.Error = 0)] = "Error"),
    (e[(e.Overflow = 1)] = "Overflow"),
    (e[(e.Success = 2)] = "Success"),
    (e[(e.Underflow = 3)] = "Underflow"),
    e
  ))(Ql || {}),
  g0 = ((e) => (
    (e[(e.Previous = -1)] = "Previous"), (e[(e.Next = 1)] = "Next"), e
  ))(g0 || {});
function v0(e = document.body) {
  return e == null
    ? []
    : Array.from(e.querySelectorAll(Qi)).sort((t, n) =>
        Math.sign(
          (t.tabIndex || Number.MAX_SAFE_INTEGER) -
            (n.tabIndex || Number.MAX_SAFE_INTEGER)
        )
      );
}
var Hd = ((e) => (
  (e[(e.Strict = 0)] = "Strict"), (e[(e.Loose = 1)] = "Loose"), e
))(Hd || {});
function y0(e, t = 0) {
  var n;
  return e === ((n = go(e)) == null ? void 0 : n.body)
    ? !1
    : gt(t, {
        0() {
          return e.matches(Qi);
        },
        1() {
          let r = e;
          for (; r !== null; ) {
            if (r.matches(Qi)) return !0;
            r = r.parentElement;
          }
          return !1;
        },
      });
}
var x0 = ((e) => (
  (e[(e.Keyboard = 0)] = "Keyboard"), (e[(e.Mouse = 1)] = "Mouse"), e
))(x0 || {});
typeof window < "u" &&
  typeof document < "u" &&
  (document.addEventListener(
    "keydown",
    (e) => {
      e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        (document.documentElement.dataset.headlessuiFocusVisible = "");
    },
    !0
  ),
  document.addEventListener(
    "click",
    (e) => {
      e.detail === 1
        ? delete document.documentElement.dataset.headlessuiFocusVisible
        : e.detail === 0 &&
          (document.documentElement.dataset.headlessuiFocusVisible = "");
    },
    !0
  ));
function Jt(e) {
  e == null || e.focus({ preventScroll: !0 });
}
let w0 = ["textarea", "input"].join(",");
function S0(e) {
  var t, n;
  return (n =
    (t = e == null ? void 0 : e.matches) == null ? void 0 : t.call(e, w0)) !=
    null
    ? n
    : !1;
}
function Vd(e, t = (n) => n) {
  return e.slice().sort((n, r) => {
    let l = t(n),
      o = t(r);
    if (l === null || o === null) return 0;
    let i = l.compareDocumentPosition(o);
    return i & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : i & Node.DOCUMENT_POSITION_PRECEDING
      ? 1
      : 0;
  });
}
function Pn(
  e,
  t,
  { sorted: n = !0, relativeTo: r = null, skipElements: l = [] } = {}
) {
  let o = Array.isArray(e)
      ? e.length > 0
        ? e[0].ownerDocument
        : document
      : e.ownerDocument,
    i = Array.isArray(e) ? (n ? Vd(e) : e) : v0(e);
  l.length > 0 && i.length > 1 && (i = i.filter((x) => !l.includes(x))),
    (r = r ?? o.activeElement);
  let s = (() => {
      if (t & 5) return 1;
      if (t & 10) return -1;
      throw new Error(
        "Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last"
      );
    })(),
    u = (() => {
      if (t & 1) return 0;
      if (t & 2) return Math.max(0, i.indexOf(r)) - 1;
      if (t & 4) return Math.max(0, i.indexOf(r)) + 1;
      if (t & 8) return i.length - 1;
      throw new Error(
        "Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last"
      );
    })(),
    c = t & 32 ? { preventScroll: !0 } : {},
    m = 0,
    h = i.length,
    v;
  do {
    if (m >= h || m + h <= 0) return 0;
    let x = u + m;
    if (t & 16) x = (x + h) % h;
    else {
      if (x < 0) return 3;
      if (x >= h) return 1;
    }
    (v = i[x]), v == null || v.focus(c), (m += s);
  } while (v !== o.activeElement);
  return t & 6 && S0(v) && v.select(), 2;
}
function ol(e, t, n) {
  let r = Ir(t);
  p.useEffect(() => {
    function l(o) {
      r.current(o);
    }
    return (
      document.addEventListener(e, l, n),
      () => document.removeEventListener(e, l, n)
    );
  }, [e, n]);
}
function Wd(e, t, n) {
  let r = Ir(t);
  p.useEffect(() => {
    function l(o) {
      r.current(o);
    }
    return (
      window.addEventListener(e, l, n),
      () => window.removeEventListener(e, l, n)
    );
  }, [e, n]);
}
function E0(e, t, n = !0) {
  let r = p.useRef(!1);
  p.useEffect(() => {
    requestAnimationFrame(() => {
      r.current = n;
    });
  }, [n]);
  function l(i, s) {
    if (!r.current || i.defaultPrevented) return;
    let u = s(i);
    if (u === null || !u.getRootNode().contains(u) || !u.isConnected) return;
    let c = (function m(h) {
      return typeof h == "function"
        ? m(h())
        : Array.isArray(h) || h instanceof Set
        ? h
        : [h];
    })(e);
    for (let m of c) {
      if (m === null) continue;
      let h = m instanceof HTMLElement ? m : m.current;
      if (
        (h != null && h.contains(u)) ||
        (i.composed && i.composedPath().includes(h))
      )
        return;
    }
    return !y0(u, Hd.Loose) && u.tabIndex !== -1 && i.preventDefault(), t(i, u);
  }
  let o = p.useRef(null);
  ol(
    "pointerdown",
    (i) => {
      var s, u;
      r.current &&
        (o.current =
          ((u = (s = i.composedPath) == null ? void 0 : s.call(i)) == null
            ? void 0
            : u[0]) || i.target);
    },
    !0
  ),
    ol(
      "mousedown",
      (i) => {
        var s, u;
        r.current &&
          (o.current =
            ((u = (s = i.composedPath) == null ? void 0 : s.call(i)) == null
              ? void 0
              : u[0]) || i.target);
      },
      !0
    ),
    ol(
      "click",
      (i) => {
        o.current && (l(i, () => o.current), (o.current = null));
      },
      !0
    ),
    ol(
      "touchend",
      (i) => l(i, () => (i.target instanceof HTMLElement ? i.target : null)),
      !0
    ),
    Wd(
      "blur",
      (i) =>
        l(i, () =>
          window.document.activeElement instanceof HTMLIFrameElement
            ? window.document.activeElement
            : null
        ),
      !0
    );
}
function ga(e) {
  var t;
  if (e.type) return e.type;
  let n = (t = e.as) != null ? t : "button";
  if (typeof n == "string" && n.toLowerCase() === "button") return "button";
}
function k0(e, t) {
  let [n, r] = p.useState(() => ga(e));
  return (
    je(() => {
      r(ga(e));
    }, [e.type, e.as]),
    je(() => {
      n ||
        (t.current &&
          t.current instanceof HTMLButtonElement &&
          !t.current.hasAttribute("type") &&
          r("button"));
    }, [n, t]),
    n
  );
}
let Qd = Symbol();
function N0(e, t = !0) {
  return Object.assign(e, { [Qd]: t });
}
function Me(...e) {
  let t = p.useRef(e);
  p.useEffect(() => {
    t.current = e;
  }, [e]);
  let n = I((r) => {
    for (let l of t.current)
      l != null && (typeof l == "function" ? l(r) : (l.current = r));
  });
  return e.every((r) => r == null || (r == null ? void 0 : r[Qd])) ? void 0 : n;
}
function j0({ container: e, accept: t, walk: n, enabled: r = !0 }) {
  let l = p.useRef(t),
    o = p.useRef(n);
  p.useEffect(() => {
    (l.current = t), (o.current = n);
  }, [t, n]),
    je(() => {
      if (!e || !r) return;
      let i = go(e);
      if (!i) return;
      let s = l.current,
        u = o.current,
        c = Object.assign((h) => s(h), { acceptNode: s }),
        m = i.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, c, !1);
      for (; m.nextNode(); ) u(m.currentNode);
    }, [e, r, l, o]);
}
function va(...e) {
  return Array.from(
    new Set(e.flatMap((t) => (typeof t == "string" ? t.split(" ") : [])))
  )
    .filter(Boolean)
    .join(" ");
}
var Gi = ((e) => (
    (e[(e.None = 0)] = "None"),
    (e[(e.RenderStrategy = 1)] = "RenderStrategy"),
    (e[(e.Static = 2)] = "Static"),
    e
  ))(Gi || {}),
  C0 = ((e) => (
    (e[(e.Unmount = 0)] = "Unmount"), (e[(e.Hidden = 1)] = "Hidden"), e
  ))(C0 || {});
function xe({
  ourProps: e,
  theirProps: t,
  slot: n,
  defaultTag: r,
  features: l,
  visible: o = !0,
  name: i,
}) {
  let s = Gd(t, e);
  if (o) return il(s, n, r, i);
  let u = l ?? 0;
  if (u & 2) {
    let { static: c = !1, ...m } = s;
    if (c) return il(m, n, r, i);
  }
  if (u & 1) {
    let { unmount: c = !0, ...m } = s;
    return gt(c ? 0 : 1, {
      0() {
        return null;
      },
      1() {
        return il({ ...m, hidden: !0, style: { display: "none" } }, n, r, i);
      },
    });
  }
  return il(s, n, r, i);
}
function il(e, t = {}, n, r) {
  let {
      as: l = n,
      children: o,
      refName: i = "ref",
      ...s
    } = Yo(e, ["unmount", "static"]),
    u = e.ref !== void 0 ? { [i]: e.ref } : {},
    c = typeof o == "function" ? o(t) : o;
  "className" in s &&
    s.className &&
    typeof s.className == "function" &&
    (s.className = s.className(t));
  let m = {};
  if (t) {
    let h = !1,
      v = [];
    for (let [x, w] of Object.entries(t))
      typeof w == "boolean" && (h = !0), w === !0 && v.push(x);
    h && (m["data-headlessui-state"] = v.join(" "));
  }
  if (l === p.Fragment && Object.keys(Gl(s)).length > 0) {
    if (!p.isValidElement(c) || (Array.isArray(c) && c.length > 1))
      throw new Error(
        [
          'Passing props on "Fragment"!',
          "",
          `The current component <${r} /> is rendering a "Fragment".`,
          "However we need to passthrough the following props:",
          Object.keys(s).map((w) => `  - ${w}`).join(`
`),
          "",
          "You can apply a few solutions:",
          [
            'Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',
            "Render a single element as the child so that we can forward the props onto that element.",
          ].map((w) => `  - ${w}`).join(`
`),
        ].join(`
`)
      );
    let h = c.props,
      v =
        typeof (h == null ? void 0 : h.className) == "function"
          ? (...w) => va(h == null ? void 0 : h.className(...w), s.className)
          : va(h == null ? void 0 : h.className, s.className),
      x = v ? { className: v } : {};
    return p.cloneElement(
      c,
      Object.assign(
        {},
        Gd(c.props, Gl(Yo(s, ["ref"]))),
        m,
        u,
        P0(c.ref, u.ref),
        x
      )
    );
  }
  return p.createElement(
    l,
    Object.assign(
      {},
      Yo(s, ["ref"]),
      l !== p.Fragment && u,
      l !== p.Fragment && m
    ),
    c
  );
}
function P0(...e) {
  return {
    ref: e.every((t) => t == null)
      ? void 0
      : (t) => {
          for (let n of e)
            n != null && (typeof n == "function" ? n(t) : (n.current = t));
        },
  };
}
function Gd(...e) {
  if (e.length === 0) return {};
  if (e.length === 1) return e[0];
  let t = {},
    n = {};
  for (let r of e)
    for (let l in r)
      l.startsWith("on") && typeof r[l] == "function"
        ? (n[l] != null || (n[l] = []), n[l].push(r[l]))
        : (t[l] = r[l]);
  if (t.disabled || t["aria-disabled"])
    return Object.assign(
      t,
      Object.fromEntries(Object.keys(n).map((r) => [r, void 0]))
    );
  for (let r in n)
    Object.assign(t, {
      [r](l, ...o) {
        let i = n[r];
        for (let s of i) {
          if (
            (l instanceof Event ||
              (l == null ? void 0 : l.nativeEvent) instanceof Event) &&
            l.defaultPrevented
          )
            return;
          s(l, ...o);
        }
      },
    });
  return t;
}
function Pe(e) {
  var t;
  return Object.assign(p.forwardRef(e), {
    displayName: (t = e.displayName) != null ? t : e.name,
  });
}
function Gl(e) {
  let t = Object.assign({}, e);
  for (let n in t) t[n] === void 0 && delete t[n];
  return t;
}
function Yo(e, t = []) {
  let n = Object.assign({}, e);
  for (let r of t) r in n && delete n[r];
  return n;
}
function Kl(e) {
  let t = e.parentElement,
    n = null;
  for (; t && !(t instanceof HTMLFieldSetElement); )
    t instanceof HTMLLegendElement && (n = t), (t = t.parentElement);
  let r = (t == null ? void 0 : t.getAttribute("disabled")) === "";
  return r && T0(n) ? !1 : r;
}
function T0(e) {
  if (!e) return !1;
  let t = e.previousElementSibling;
  for (; t !== null; ) {
    if (t instanceof HTMLLegendElement) return !1;
    t = t.previousElementSibling;
  }
  return !0;
}
function Kd(e = {}, t = null, n = []) {
  for (let [r, l] of Object.entries(e)) Xd(n, Yd(t, r), l);
  return n;
}
function Yd(e, t) {
  return e ? e + "[" + t + "]" : t;
}
function Xd(e, t, n) {
  if (Array.isArray(n))
    for (let [r, l] of n.entries()) Xd(e, Yd(t, r.toString()), l);
  else
    n instanceof Date
      ? e.push([t, n.toISOString()])
      : typeof n == "boolean"
      ? e.push([t, n ? "1" : "0"])
      : typeof n == "string"
      ? e.push([t, n])
      : typeof n == "number"
      ? e.push([t, `${n}`])
      : n == null
      ? e.push([t, ""])
      : Kd(n, t, e);
}
function Zd(e) {
  var t, n;
  let r = (t = e == null ? void 0 : e.form) != null ? t : e.closest("form");
  if (r) {
    for (let l of r.elements)
      if (
        l !== e &&
        ((l.tagName === "INPUT" && l.type === "submit") ||
          (l.tagName === "BUTTON" && l.type === "submit") ||
          (l.nodeName === "INPUT" && l.type === "image"))
      ) {
        l.click();
        return;
      }
    (n = r.requestSubmit) == null || n.call(r);
  }
}
let R0 = "div";
var Dn = ((e) => (
  (e[(e.None = 1)] = "None"),
  (e[(e.Focusable = 2)] = "Focusable"),
  (e[(e.Hidden = 4)] = "Hidden"),
  e
))(Dn || {});
function L0(e, t) {
  let { features: n = 1, ...r } = e,
    l = {
      ref: t,
      "aria-hidden": (n & 2) === 2 ? !0 : void 0,
      style: {
        position: "fixed",
        top: 1,
        left: 1,
        width: 1,
        height: 0,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        borderWidth: "0",
        ...((n & 4) === 4 && (n & 2) !== 2 && { display: "none" }),
      },
    };
  return xe({
    ourProps: l,
    theirProps: r,
    slot: {},
    defaultTag: R0,
    name: "Hidden",
  });
}
let $r = Pe(L0),
  Jd = p.createContext(null);
Jd.displayName = "OpenClosedContext";
var lr = ((e) => (
  (e[(e.Open = 1)] = "Open"),
  (e[(e.Closed = 2)] = "Closed"),
  (e[(e.Closing = 4)] = "Closing"),
  (e[(e.Opening = 8)] = "Opening"),
  e
))(lr || {});
function _0() {
  return p.useContext(Jd);
}
var qe = ((e) => (
  (e.Space = " "),
  (e.Enter = "Enter"),
  (e.Escape = "Escape"),
  (e.Backspace = "Backspace"),
  (e.Delete = "Delete"),
  (e.ArrowLeft = "ArrowLeft"),
  (e.ArrowUp = "ArrowUp"),
  (e.ArrowRight = "ArrowRight"),
  (e.ArrowDown = "ArrowDown"),
  (e.Home = "Home"),
  (e.End = "End"),
  (e.PageUp = "PageUp"),
  (e.PageDown = "PageDown"),
  (e.Tab = "Tab"),
  e
))(qe || {});
function bd(e, t, n) {
  let [r, l] = p.useState(n),
    o = e !== void 0,
    i = p.useRef(o),
    s = p.useRef(!1),
    u = p.useRef(!1);
  return (
    o && !i.current && !s.current
      ? ((s.current = !0),
        (i.current = o),
        console.error(
          "A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen."
        ))
      : !o &&
        i.current &&
        !u.current &&
        ((u.current = !0),
        (i.current = o),
        console.error(
          "A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen."
        )),
    [o ? e : r, I((c) => (o || l(c), t == null ? void 0 : t(c)))]
  );
}
function Zs(e, t) {
  let n = p.useRef([]),
    r = I(e);
  p.useEffect(() => {
    let l = [...n.current];
    for (let [o, i] of t.entries())
      if (n.current[o] !== i) {
        let s = r(t, l);
        return (n.current = t), s;
      }
  }, [r, ...t]);
}
function $0() {
  return (
    /iPhone/gi.test(window.navigator.platform) ||
    (/Mac/gi.test(window.navigator.platform) &&
      window.navigator.maxTouchPoints > 0)
  );
}
function Ar(...e) {
  return p.useMemo(() => go(...e), [...e]);
}
var or = ((e) => (
  (e[(e.Forwards = 0)] = "Forwards"), (e[(e.Backwards = 1)] = "Backwards"), e
))(or || {});
function O0() {
  let e = p.useRef(0);
  return (
    Wd(
      "keydown",
      (t) => {
        t.key === "Tab" && (e.current = t.shiftKey ? 1 : 0);
      },
      !0
    ),
    e
  );
}
function Js() {
  let e = p.useRef(!1);
  return (
    je(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      []
    ),
    e
  );
}
function qd(e, t, n, r) {
  let l = Ir(n);
  p.useEffect(() => {
    e = e ?? window;
    function o(i) {
      l.current(i);
    }
    return e.addEventListener(t, o, r), () => e.removeEventListener(t, o, r);
  }, [e, t, r]);
}
function M0(e) {
  function t() {
    document.readyState !== "loading" &&
      (e(), document.removeEventListener("DOMContentLoaded", t));
  }
  typeof window < "u" &&
    typeof document < "u" &&
    (document.addEventListener("DOMContentLoaded", t), t());
}
function ef(e) {
  let t = I(e),
    n = p.useRef(!1);
  p.useEffect(
    () => (
      (n.current = !1),
      () => {
        (n.current = !0),
          po(() => {
            n.current && t();
          });
      }
    ),
    [t]
  );
}
function tf(e) {
  if (!e) return new Set();
  if (typeof e == "function") return new Set(e());
  let t = new Set();
  for (let n of e.current) n.current instanceof HTMLElement && t.add(n.current);
  return t;
}
let F0 = "div";
var nf = ((e) => (
  (e[(e.None = 1)] = "None"),
  (e[(e.InitialFocus = 2)] = "InitialFocus"),
  (e[(e.TabLock = 4)] = "TabLock"),
  (e[(e.FocusLock = 8)] = "FocusLock"),
  (e[(e.RestoreFocus = 16)] = "RestoreFocus"),
  (e[(e.All = 30)] = "All"),
  e
))(nf || {});
function z0(e, t) {
  let n = p.useRef(null),
    r = Me(n, t),
    { initialFocus: l, containers: o, features: i = 30, ...s } = e;
  ho() || (i = 1);
  let u = Ar(n);
  A0({ ownerDocument: u }, !!(i & 16));
  let c = U0({ ownerDocument: u, container: n, initialFocus: l }, !!(i & 2));
  B0(
    { ownerDocument: u, container: n, containers: o, previousActiveElement: c },
    !!(i & 8)
  );
  let m = O0(),
    h = I((y) => {
      let L = n.current;
      L &&
        ((f) => f())(() => {
          gt(m.current, {
            [or.Forwards]: () => {
              Pn(L, Ge.First, { skipElements: [y.relatedTarget] });
            },
            [or.Backwards]: () => {
              Pn(L, Ge.Last, { skipElements: [y.relatedTarget] });
            },
          });
        });
    }),
    v = Xs(),
    x = p.useRef(!1),
    w = {
      ref: r,
      onKeyDown(y) {
        y.key == "Tab" &&
          ((x.current = !0),
          v.requestAnimationFrame(() => {
            x.current = !1;
          }));
      },
      onBlur(y) {
        let L = tf(o);
        n.current instanceof HTMLElement && L.add(n.current);
        let f = y.relatedTarget;
        f instanceof HTMLElement &&
          f.dataset.headlessuiFocusGuard !== "true" &&
          (rf(L, f) ||
            (x.current
              ? Pn(
                  n.current,
                  gt(m.current, {
                    [or.Forwards]: () => Ge.Next,
                    [or.Backwards]: () => Ge.Previous,
                  }) | Ge.WrapAround,
                  { relativeTo: y.target }
                )
              : y.target instanceof HTMLElement && Jt(y.target)));
      },
    };
  return O.createElement(
    O.Fragment,
    null,
    !!(i & 4) &&
      O.createElement($r, {
        as: "button",
        type: "button",
        "data-headlessui-focus-guard": !0,
        onFocus: h,
        features: Dn.Focusable,
      }),
    xe({ ourProps: w, theirProps: s, defaultTag: F0, name: "FocusTrap" }),
    !!(i & 4) &&
      O.createElement($r, {
        as: "button",
        type: "button",
        "data-headlessui-focus-guard": !0,
        onFocus: h,
        features: Dn.Focusable,
      })
  );
}
let D0 = Pe(z0),
  Jn = Object.assign(D0, { features: nf }),
  jt = [];
M0(() => {
  function e(t) {
    t.target instanceof HTMLElement &&
      t.target !== document.body &&
      jt[0] !== t.target &&
      (jt.unshift(t.target),
      (jt = jt.filter((n) => n != null && n.isConnected)),
      jt.splice(10));
  }
  window.addEventListener("click", e, { capture: !0 }),
    window.addEventListener("mousedown", e, { capture: !0 }),
    window.addEventListener("focus", e, { capture: !0 }),
    document.body.addEventListener("click", e, { capture: !0 }),
    document.body.addEventListener("mousedown", e, { capture: !0 }),
    document.body.addEventListener("focus", e, { capture: !0 });
});
function I0(e = !0) {
  let t = p.useRef(jt.slice());
  return (
    Zs(
      ([n], [r]) => {
        r === !0 &&
          n === !1 &&
          po(() => {
            t.current.splice(0);
          }),
          r === !1 && n === !0 && (t.current = jt.slice());
      },
      [e, jt, t]
    ),
    I(() => {
      var n;
      return (n = t.current.find((r) => r != null && r.isConnected)) != null
        ? n
        : null;
    })
  );
}
function A0({ ownerDocument: e }, t) {
  let n = I0(t);
  Zs(() => {
    t ||
      ((e == null ? void 0 : e.activeElement) ===
        (e == null ? void 0 : e.body) &&
        Jt(n()));
  }, [t]),
    ef(() => {
      t && Jt(n());
    });
}
function U0({ ownerDocument: e, container: t, initialFocus: n }, r) {
  let l = p.useRef(null),
    o = Js();
  return (
    Zs(() => {
      if (!r) return;
      let i = t.current;
      i &&
        po(() => {
          if (!o.current) return;
          let s = e == null ? void 0 : e.activeElement;
          if (n != null && n.current) {
            if ((n == null ? void 0 : n.current) === s) {
              l.current = s;
              return;
            }
          } else if (i.contains(s)) {
            l.current = s;
            return;
          }
          n != null && n.current
            ? Jt(n.current)
            : Pn(i, Ge.First) === Ql.Error &&
              console.warn(
                "There are no focusable elements inside the <FocusTrap />"
              ),
            (l.current = e == null ? void 0 : e.activeElement);
        });
    }, [r]),
    l
  );
}
function B0(
  { ownerDocument: e, container: t, containers: n, previousActiveElement: r },
  l
) {
  let o = Js();
  qd(
    e == null ? void 0 : e.defaultView,
    "focus",
    (i) => {
      if (!l || !o.current) return;
      let s = tf(n);
      t.current instanceof HTMLElement && s.add(t.current);
      let u = r.current;
      if (!u) return;
      let c = i.target;
      c && c instanceof HTMLElement
        ? rf(s, c)
          ? ((r.current = c), Jt(c))
          : (i.preventDefault(), i.stopPropagation(), Jt(u))
        : Jt(r.current);
    },
    !0
  );
}
function rf(e, t) {
  for (let n of e) if (n.contains(t)) return !0;
  return !1;
}
let lf = p.createContext(!1);
function H0() {
  return p.useContext(lf);
}
function Ki(e) {
  return O.createElement(lf.Provider, { value: e.force }, e.children);
}
function V0(e) {
  let t = H0(),
    n = p.useContext(of),
    r = Ar(e),
    [l, o] = p.useState(() => {
      if ((!t && n !== null) || dt.isServer) return null;
      let i = r == null ? void 0 : r.getElementById("headlessui-portal-root");
      if (i) return i;
      if (r === null) return null;
      let s = r.createElement("div");
      return (
        s.setAttribute("id", "headlessui-portal-root"), r.body.appendChild(s)
      );
    });
  return (
    p.useEffect(() => {
      l !== null &&
        ((r != null && r.body.contains(l)) ||
          r == null ||
          r.body.appendChild(l));
    }, [l, r]),
    p.useEffect(() => {
      t || (n !== null && o(n.current));
    }, [n, o, t]),
    l
  );
}
let W0 = p.Fragment;
function Q0(e, t) {
  let n = e,
    r = p.useRef(null),
    l = Me(
      N0((m) => {
        r.current = m;
      }),
      t
    ),
    o = Ar(r),
    i = V0(r),
    [s] = p.useState(() => {
      var m;
      return dt.isServer
        ? null
        : (m = o == null ? void 0 : o.createElement("div")) != null
        ? m
        : null;
    }),
    u = p.useContext(Yi),
    c = ho();
  return (
    je(() => {
      !i ||
        !s ||
        i.contains(s) ||
        (s.setAttribute("data-headlessui-portal", ""), i.appendChild(s));
    }, [i, s]),
    je(() => {
      if (s && u) return u.register(s);
    }, [u, s]),
    ef(() => {
      var m;
      !i ||
        !s ||
        (s instanceof Node && i.contains(s) && i.removeChild(s),
        i.childNodes.length <= 0 &&
          ((m = i.parentElement) == null || m.removeChild(i)));
    }),
    c
      ? !i || !s
        ? null
        : Bd.createPortal(
            xe({
              ourProps: { ref: l },
              theirProps: n,
              defaultTag: W0,
              name: "Portal",
            }),
            s
          )
      : null
  );
}
let G0 = p.Fragment,
  of = p.createContext(null);
function K0(e, t) {
  let { target: n, ...r } = e,
    l = { ref: Me(t) };
  return O.createElement(
    of.Provider,
    { value: n },
    xe({ ourProps: l, theirProps: r, defaultTag: G0, name: "Popover.Group" })
  );
}
let Yi = p.createContext(null);
function Y0() {
  let e = p.useContext(Yi),
    t = p.useRef([]),
    n = I((o) => (t.current.push(o), e && e.register(o), () => r(o))),
    r = I((o) => {
      let i = t.current.indexOf(o);
      i !== -1 && t.current.splice(i, 1), e && e.unregister(o);
    }),
    l = p.useMemo(
      () => ({ register: n, unregister: r, portals: t }),
      [n, r, t]
    );
  return [
    t,
    p.useMemo(
      () =>
        function ({ children: o }) {
          return O.createElement(Yi.Provider, { value: l }, o);
        },
      [l]
    ),
  ];
}
let X0 = Pe(Q0),
  Z0 = Pe(K0),
  Xi = Object.assign(X0, { Group: Z0 }),
  sf = p.createContext(null);
function uf() {
  let e = p.useContext(sf);
  if (e === null) {
    let t = new Error(
      "You used a <Description /> component, but it is not inside a relevant parent."
    );
    throw (Error.captureStackTrace && Error.captureStackTrace(t, uf), t);
  }
  return e;
}
function vo() {
  let [e, t] = p.useState([]);
  return [
    e.length > 0 ? e.join(" ") : void 0,
    p.useMemo(
      () =>
        function (n) {
          let r = I(
              (o) => (
                t((i) => [...i, o]),
                () =>
                  t((i) => {
                    let s = i.slice(),
                      u = s.indexOf(o);
                    return u !== -1 && s.splice(u, 1), s;
                  })
              )
            ),
            l = p.useMemo(
              () => ({
                register: r,
                slot: n.slot,
                name: n.name,
                props: n.props,
              }),
              [r, n.slot, n.name, n.props]
            );
          return O.createElement(sf.Provider, { value: l }, n.children);
        },
      [t]
    ),
  ];
}
let J0 = "p";
function b0(e, t) {
  let n = rt(),
    { id: r = `headlessui-description-${n}`, ...l } = e,
    o = uf(),
    i = Me(t);
  je(() => o.register(r), [r, o.register]);
  let s = { ref: i, ...o.props, id: r };
  return xe({
    ourProps: s,
    theirProps: l,
    slot: o.slot || {},
    defaultTag: J0,
    name: o.name || "Description",
  });
}
let q0 = Pe(b0),
  bs = Object.assign(q0, {}),
  qs = p.createContext(() => {});
qs.displayName = "StackContext";
var Zi = ((e) => ((e[(e.Add = 0)] = "Add"), (e[(e.Remove = 1)] = "Remove"), e))(
  Zi || {}
);
function eh() {
  return p.useContext(qs);
}
function th({ children: e, onUpdate: t, type: n, element: r, enabled: l }) {
  let o = eh(),
    i = I((...s) => {
      t == null || t(...s), o(...s);
    });
  return (
    je(() => {
      let s = l === void 0 || l === !0;
      return (
        s && i(0, n, r),
        () => {
          s && i(1, n, r);
        }
      );
    }, [i, n, r, l]),
    O.createElement(qs.Provider, { value: i }, e)
  );
}
function nh(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
const rh = typeof Object.is == "function" ? Object.is : nh,
  { useState: lh, useEffect: oh, useLayoutEffect: ih, useDebugValue: sh } = Rn;
function uh(e, t, n) {
  const r = t(),
    [{ inst: l }, o] = lh({ inst: { value: r, getSnapshot: t } });
  return (
    ih(() => {
      (l.value = r), (l.getSnapshot = t), Xo(l) && o({ inst: l });
    }, [e, r, t]),
    oh(
      () => (
        Xo(l) && o({ inst: l }),
        e(() => {
          Xo(l) && o({ inst: l });
        })
      ),
      [e]
    ),
    sh(r),
    r
  );
}
function Xo(e) {
  const t = e.getSnapshot,
    n = e.value;
  try {
    const r = t();
    return !rh(n, r);
  } catch {
    return !0;
  }
}
function ah(e, t, n) {
  return t();
}
const ch =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  dh = !ch,
  fh = dh ? ah : uh,
  ph = "useSyncExternalStore" in Rn ? ((e) => e.useSyncExternalStore)(Rn) : fh;
function mh(e) {
  return ph(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function hh(e, t) {
  let n = e(),
    r = new Set();
  return {
    getSnapshot() {
      return n;
    },
    subscribe(l) {
      return r.add(l), () => r.delete(l);
    },
    dispatch(l, ...o) {
      let i = t[l].call(n, ...o);
      i && ((n = i), r.forEach((s) => s()));
    },
  };
}
function gh() {
  let e;
  return {
    before({ doc: t }) {
      var n;
      let r = t.documentElement;
      e = ((n = t.defaultView) != null ? n : window).innerWidth - r.clientWidth;
    },
    after({ doc: t, d: n }) {
      let r = t.documentElement,
        l = r.clientWidth - r.offsetWidth,
        o = e - l;
      n.style(r, "paddingRight", `${o}px`);
    },
  };
}
function vh() {
  if (!$0()) return {};
  let e;
  return {
    before() {
      e = window.pageYOffset;
    },
    after({ doc: t, d: n, meta: r }) {
      function l(o) {
        return r.containers.flatMap((i) => i()).some((i) => i.contains(o));
      }
      n.microTask(() => {
        if (
          window.getComputedStyle(t.documentElement).scrollBehavior !== "auto"
        ) {
          let i = mo();
          i.style(t.documentElement, "scroll-behavior", "auto"),
            n.add(() => n.microTask(() => i.dispose()));
        }
        n.style(t.body, "marginTop", `-${e}px`), window.scrollTo(0, 0);
        let o = null;
        n.addEventListener(
          t,
          "click",
          (i) => {
            if (i.target instanceof HTMLElement)
              try {
                let s = i.target.closest("a");
                if (!s) return;
                let { hash: u } = new URL(s.href),
                  c = t.querySelector(u);
                c && !l(c) && (o = c);
              } catch {}
          },
          !0
        ),
          n.addEventListener(
            t,
            "touchmove",
            (i) => {
              i.target instanceof HTMLElement &&
                !l(i.target) &&
                i.preventDefault();
            },
            { passive: !1 }
          ),
          n.add(() => {
            window.scrollTo(0, window.pageYOffset + e),
              o &&
                o.isConnected &&
                (o.scrollIntoView({ block: "nearest" }), (o = null));
          });
      });
    },
  };
}
function yh() {
  return {
    before({ doc: e, d: t }) {
      t.style(e.documentElement, "overflow", "hidden");
    },
  };
}
function xh(e) {
  let t = {};
  for (let n of e) Object.assign(t, n(t));
  return t;
}
let Yt = hh(() => new Map(), {
  PUSH(e, t) {
    var n;
    let r =
      (n = this.get(e)) != null
        ? n
        : { doc: e, count: 0, d: mo(), meta: new Set() };
    return r.count++, r.meta.add(t), this.set(e, r), this;
  },
  POP(e, t) {
    let n = this.get(e);
    return n && (n.count--, n.meta.delete(t)), this;
  },
  SCROLL_PREVENT({ doc: e, d: t, meta: n }) {
    let r = { doc: e, d: t, meta: xh(n) },
      l = [vh(), gh(), yh()];
    l.forEach(({ before: o }) => (o == null ? void 0 : o(r))),
      l.forEach(({ after: o }) => (o == null ? void 0 : o(r)));
  },
  SCROLL_ALLOW({ d: e }) {
    e.dispose();
  },
  TEARDOWN({ doc: e }) {
    this.delete(e);
  },
});
Yt.subscribe(() => {
  let e = Yt.getSnapshot(),
    t = new Map();
  for (let [n] of e) t.set(n, n.documentElement.style.overflow);
  for (let n of e.values()) {
    let r = t.get(n.doc) === "hidden",
      l = n.count !== 0;
    ((l && !r) || (!l && r)) &&
      Yt.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n),
      n.count === 0 && Yt.dispatch("TEARDOWN", n);
  }
});
function wh(e, t, n) {
  let r = mh(Yt),
    l = e ? r.get(e) : void 0,
    o = l ? l.count > 0 : !1;
  return (
    je(() => {
      if (!(!e || !t))
        return Yt.dispatch("PUSH", e, n), () => Yt.dispatch("POP", e, n);
    }, [t, e]),
    o
  );
}
let Zo = new Map(),
  bn = new Map();
function ya(e, t = !0) {
  je(() => {
    var n;
    if (!t) return;
    let r = typeof e == "function" ? e() : e.current;
    if (!r) return;
    function l() {
      var i;
      if (!r) return;
      let s = (i = bn.get(r)) != null ? i : 1;
      if ((s === 1 ? bn.delete(r) : bn.set(r, s - 1), s !== 1)) return;
      let u = Zo.get(r);
      u &&
        (u["aria-hidden"] === null
          ? r.removeAttribute("aria-hidden")
          : r.setAttribute("aria-hidden", u["aria-hidden"]),
        (r.inert = u.inert),
        Zo.delete(r));
    }
    let o = (n = bn.get(r)) != null ? n : 0;
    return (
      bn.set(r, o + 1),
      o !== 0 ||
        (Zo.set(r, {
          "aria-hidden": r.getAttribute("aria-hidden"),
          inert: r.inert,
        }),
        r.setAttribute("aria-hidden", "true"),
        (r.inert = !0)),
      l
    );
  }, [e, t]);
}
function Sh({
  defaultContainers: e = [],
  portals: t,
  mainTreeNodeRef: n,
} = {}) {
  var r;
  let l = p.useRef((r = n == null ? void 0 : n.current) != null ? r : null),
    o = Ar(l),
    i = I(() => {
      var s;
      let u = [];
      for (let c of e)
        c !== null &&
          (c instanceof HTMLElement
            ? u.push(c)
            : "current" in c &&
              c.current instanceof HTMLElement &&
              u.push(c.current));
      if (t != null && t.current) for (let c of t.current) u.push(c);
      for (let c of (s =
        o == null ? void 0 : o.querySelectorAll("html > *, body > *")) != null
        ? s
        : [])
        c !== document.body &&
          c !== document.head &&
          c instanceof HTMLElement &&
          c.id !== "headlessui-portal-root" &&
          (c.contains(l.current) || u.some((m) => c.contains(m)) || u.push(c));
      return u;
    });
  return {
    resolveContainers: i,
    contains: I((s) => i().some((u) => u.contains(s))),
    mainTreeNodeRef: l,
    MainTreeNode: p.useMemo(
      () =>
        function () {
          return n != null
            ? null
            : O.createElement($r, { features: Dn.Hidden, ref: l });
        },
      [l, n]
    ),
  };
}
var Eh = ((e) => (
    (e[(e.Open = 0)] = "Open"), (e[(e.Closed = 1)] = "Closed"), e
  ))(Eh || {}),
  kh = ((e) => ((e[(e.SetTitleId = 0)] = "SetTitleId"), e))(kh || {});
let Nh = {
    0(e, t) {
      return e.titleId === t.id ? e : { ...e, titleId: t.id };
    },
  },
  Yl = p.createContext(null);
Yl.displayName = "DialogContext";
function Ur(e) {
  let t = p.useContext(Yl);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <Dialog /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(n, Ur), n);
  }
  return t;
}
function jh(e, t, n = () => [document.body]) {
  wh(e, t, (r) => {
    var l;
    return { containers: [...((l = r.containers) != null ? l : []), n] };
  });
}
function Ch(e, t) {
  return gt(t.type, Nh, e, t);
}
let Ph = "div",
  Th = Gi.RenderStrategy | Gi.Static;
function Rh(e, t) {
  var n;
  let r = rt(),
    {
      id: l = `headlessui-dialog-${r}`,
      open: o,
      onClose: i,
      initialFocus: s,
      __demoMode: u = !1,
      ...c
    } = e,
    [m, h] = p.useState(0),
    v = _0();
  o === void 0 && v !== null && (o = (v & lr.Open) === lr.Open);
  let x = p.useRef(null),
    w = Me(x, t),
    y = Ar(x),
    L = e.hasOwnProperty("open") || v !== null,
    f = e.hasOwnProperty("onClose");
  if (!L && !f)
    throw new Error(
      "You have to provide an `open` and an `onClose` prop to the `Dialog` component."
    );
  if (!L)
    throw new Error(
      "You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop."
    );
  if (!f)
    throw new Error(
      "You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop."
    );
  if (typeof o != "boolean")
    throw new Error(
      `You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${o}`
    );
  if (typeof i != "function")
    throw new Error(
      `You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${i}`
    );
  let d = o ? 0 : 1,
    [g, S] = p.useReducer(Ch, {
      titleId: null,
      descriptionId: null,
      panelRef: p.createRef(),
    }),
    k = I(() => i(!1)),
    C = I((oe) => S({ type: 0, id: oe })),
    N = ho() ? (u ? !1 : d === 0) : !1,
    P = m > 1,
    D = p.useContext(Yl) !== null,
    [$, le] = Y0(),
    {
      resolveContainers: te,
      mainTreeNodeRef: pe,
      MainTreeNode: on,
    } = Sh({
      portals: $,
      defaultContainers: [(n = g.panelRef.current) != null ? n : x.current],
    }),
    Bn = P ? "parent" : "leaf",
    yt = v !== null ? (v & lr.Closing) === lr.Closing : !1,
    Ze = (() => (D || yt ? !1 : N))(),
    T = p.useCallback(() => {
      var oe, ot;
      return (ot = Array.from(
        (oe = y == null ? void 0 : y.querySelectorAll("body > *")) != null
          ? oe
          : []
      ).find((Fe) =>
        Fe.id === "headlessui-portal-root"
          ? !1
          : Fe.contains(pe.current) && Fe instanceof HTMLElement
      )) != null
        ? ot
        : null;
    }, [pe]);
  ya(T, Ze);
  let j = (() => (P ? !0 : N))(),
    _ = p.useCallback(() => {
      var oe, ot;
      return (ot = Array.from(
        (oe =
          y == null
            ? void 0
            : y.querySelectorAll("[data-headlessui-portal]")) != null
          ? oe
          : []
      ).find((Fe) => Fe.contains(pe.current) && Fe instanceof HTMLElement)) !=
        null
        ? ot
        : null;
    }, [pe]);
  ya(_, j);
  let M = (() => !(!N || P))();
  E0(te, k, M);
  let U = (() => !(P || d !== 0))();
  qd(y == null ? void 0 : y.defaultView, "keydown", (oe) => {
    U &&
      (oe.defaultPrevented ||
        (oe.key === qe.Escape &&
          (oe.preventDefault(), oe.stopPropagation(), k())));
  });
  let Y = (() => !(yt || d !== 0 || D))();
  jh(y, Y, te),
    p.useEffect(() => {
      if (d !== 0 || !x.current) return;
      let oe = new ResizeObserver((ot) => {
        for (let Fe of ot) {
          let Br = Fe.target.getBoundingClientRect();
          Br.x === 0 && Br.y === 0 && Br.width === 0 && Br.height === 0 && k();
        }
      });
      return oe.observe(x.current), () => oe.disconnect();
    }, [d, x, k]);
  let [me, Hn] = vo(),
    lt = p.useMemo(
      () => [{ dialogState: d, close: k, setTitleId: C }, g],
      [d, g, k, C]
    ),
    Ht = p.useMemo(() => ({ open: d === 0 }), [d]),
    Sf = {
      ref: w,
      id: l,
      role: "dialog",
      "aria-modal": d === 0 ? !0 : void 0,
      "aria-labelledby": g.titleId,
      "aria-describedby": me,
    };
  return O.createElement(
    th,
    {
      type: "Dialog",
      enabled: d === 0,
      element: x,
      onUpdate: I((oe, ot) => {
        ot === "Dialog" &&
          gt(oe, {
            [Zi.Add]: () => h((Fe) => Fe + 1),
            [Zi.Remove]: () => h((Fe) => Fe - 1),
          });
      }),
    },
    O.createElement(
      Ki,
      { force: !0 },
      O.createElement(
        Xi,
        null,
        O.createElement(
          Yl.Provider,
          { value: lt },
          O.createElement(
            Xi.Group,
            { target: x },
            O.createElement(
              Ki,
              { force: !1 },
              O.createElement(
                Hn,
                { slot: Ht, name: "Dialog.Description" },
                O.createElement(
                  Jn,
                  {
                    initialFocus: s,
                    containers: te,
                    features: N
                      ? gt(Bn, {
                          parent: Jn.features.RestoreFocus,
                          leaf: Jn.features.All & ~Jn.features.FocusLock,
                        })
                      : Jn.features.None,
                  },
                  O.createElement(
                    le,
                    null,
                    xe({
                      ourProps: Sf,
                      theirProps: c,
                      slot: Ht,
                      defaultTag: Ph,
                      features: Th,
                      visible: d === 0,
                      name: "Dialog",
                    })
                  )
                )
              )
            )
          )
        )
      )
    ),
    O.createElement(on, null)
  );
}
let Lh = "div";
function _h(e, t) {
  let n = rt(),
    { id: r = `headlessui-dialog-overlay-${n}`, ...l } = e,
    [{ dialogState: o, close: i }] = Ur("Dialog.Overlay"),
    s = Me(t),
    u = I((m) => {
      if (m.target === m.currentTarget) {
        if (Kl(m.currentTarget)) return m.preventDefault();
        m.preventDefault(), m.stopPropagation(), i();
      }
    }),
    c = p.useMemo(() => ({ open: o === 0 }), [o]);
  return xe({
    ourProps: { ref: s, id: r, "aria-hidden": !0, onClick: u },
    theirProps: l,
    slot: c,
    defaultTag: Lh,
    name: "Dialog.Overlay",
  });
}
let $h = "div";
function Oh(e, t) {
  let n = rt(),
    { id: r = `headlessui-dialog-backdrop-${n}`, ...l } = e,
    [{ dialogState: o }, i] = Ur("Dialog.Backdrop"),
    s = Me(t);
  p.useEffect(() => {
    if (i.panelRef.current === null)
      throw new Error(
        "A <Dialog.Backdrop /> component is being used, but a <Dialog.Panel /> component is missing."
      );
  }, [i.panelRef]);
  let u = p.useMemo(() => ({ open: o === 0 }), [o]);
  return O.createElement(
    Ki,
    { force: !0 },
    O.createElement(
      Xi,
      null,
      xe({
        ourProps: { ref: s, id: r, "aria-hidden": !0 },
        theirProps: l,
        slot: u,
        defaultTag: $h,
        name: "Dialog.Backdrop",
      })
    )
  );
}
let Mh = "div";
function Fh(e, t) {
  let n = rt(),
    { id: r = `headlessui-dialog-panel-${n}`, ...l } = e,
    [{ dialogState: o }, i] = Ur("Dialog.Panel"),
    s = Me(t, i.panelRef),
    u = p.useMemo(() => ({ open: o === 0 }), [o]),
    c = I((m) => {
      m.stopPropagation();
    });
  return xe({
    ourProps: { ref: s, id: r, onClick: c },
    theirProps: l,
    slot: u,
    defaultTag: Mh,
    name: "Dialog.Panel",
  });
}
let zh = "h2";
function Dh(e, t) {
  let n = rt(),
    { id: r = `headlessui-dialog-title-${n}`, ...l } = e,
    [{ dialogState: o, setTitleId: i }] = Ur("Dialog.Title"),
    s = Me(t);
  p.useEffect(() => (i(r), () => i(null)), [r, i]);
  let u = p.useMemo(() => ({ open: o === 0 }), [o]);
  return xe({
    ourProps: { ref: s, id: r },
    theirProps: l,
    slot: u,
    defaultTag: zh,
    name: "Dialog.Title",
  });
}
let Ih = Pe(Rh),
  Ah = Pe(Oh),
  Uh = Pe(Fh),
  Bh = Pe(_h),
  Hh = Pe(Dh),
  xa = Object.assign(Ih, {
    Backdrop: Ah,
    Panel: Uh,
    Overlay: Bh,
    Title: Hh,
    Description: bs,
  });
function Vh(e = 0) {
  let [t, n] = p.useState(e),
    r = Js(),
    l = p.useCallback(
      (u) => {
        r.current && n((c) => c | u);
      },
      [t, r]
    ),
    o = p.useCallback((u) => !!(t & u), [t]),
    i = p.useCallback(
      (u) => {
        r.current && n((c) => c & ~u);
      },
      [n, r]
    ),
    s = p.useCallback(
      (u) => {
        r.current && n((c) => c ^ u);
      },
      [n]
    );
  return { flags: t, addFlag: l, hasFlag: o, removeFlag: i, toggleFlag: s };
}
let af = p.createContext(null);
function cf() {
  let e = p.useContext(af);
  if (e === null) {
    let t = new Error(
      "You used a <Label /> component, but it is not inside a relevant parent."
    );
    throw (Error.captureStackTrace && Error.captureStackTrace(t, cf), t);
  }
  return e;
}
function eu() {
  let [e, t] = p.useState([]);
  return [
    e.length > 0 ? e.join(" ") : void 0,
    p.useMemo(
      () =>
        function (n) {
          let r = I(
              (o) => (
                t((i) => [...i, o]),
                () =>
                  t((i) => {
                    let s = i.slice(),
                      u = s.indexOf(o);
                    return u !== -1 && s.splice(u, 1), s;
                  })
              )
            ),
            l = p.useMemo(
              () => ({
                register: r,
                slot: n.slot,
                name: n.name,
                props: n.props,
              }),
              [r, n.slot, n.name, n.props]
            );
          return O.createElement(af.Provider, { value: l }, n.children);
        },
      [t]
    ),
  ];
}
let Wh = "label";
function Qh(e, t) {
  let n = rt(),
    { id: r = `headlessui-label-${n}`, passive: l = !1, ...o } = e,
    i = cf(),
    s = Me(t);
  je(() => i.register(r), [r, i.register]);
  let u = { ref: s, ...i.props, id: r };
  return (
    l &&
      ("onClick" in u && (delete u.htmlFor, delete u.onClick),
      "onClick" in o && delete o.onClick),
    xe({
      ourProps: u,
      theirProps: o,
      slot: i.slot || {},
      defaultTag: Wh,
      name: i.name || "Label",
    })
  );
}
let Gh = Pe(Qh),
  df = Object.assign(Gh, {});
var Kh = ((e) => (
  (e[(e.RegisterOption = 0)] = "RegisterOption"),
  (e[(e.UnregisterOption = 1)] = "UnregisterOption"),
  e
))(Kh || {});
let Yh = {
    0(e, t) {
      let n = [
        ...e.options,
        { id: t.id, element: t.element, propsRef: t.propsRef },
      ];
      return { ...e, options: Vd(n, (r) => r.element.current) };
    },
    1(e, t) {
      let n = e.options.slice(),
        r = e.options.findIndex((l) => l.id === t.id);
      return r === -1 ? e : (n.splice(r, 1), { ...e, options: n });
    },
  },
  tu = p.createContext(null);
tu.displayName = "RadioGroupDataContext";
function ff(e) {
  let t = p.useContext(tu);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <RadioGroup /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(n, ff), n);
  }
  return t;
}
let nu = p.createContext(null);
nu.displayName = "RadioGroupActionsContext";
function pf(e) {
  let t = p.useContext(nu);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <RadioGroup /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(n, pf), n);
  }
  return t;
}
function Xh(e, t) {
  return gt(t.type, Yh, e, t);
}
let Zh = "div";
function Jh(e, t) {
  let n = rt(),
    {
      id: r = `headlessui-radiogroup-${n}`,
      value: l,
      defaultValue: o,
      form: i,
      name: s,
      onChange: u,
      by: c = (j, _) => j === _,
      disabled: m = !1,
      ...h
    } = e,
    v = I(
      typeof c == "string"
        ? (j, _) => {
            let M = c;
            return (j == null ? void 0 : j[M]) === (_ == null ? void 0 : _[M]);
          }
        : c
    ),
    [x, w] = p.useReducer(Xh, { options: [] }),
    y = x.options,
    [L, f] = eu(),
    [d, g] = vo(),
    S = p.useRef(null),
    k = Me(S, t),
    [C, N] = bd(l, u, o),
    P = p.useMemo(() => y.find((j) => !j.propsRef.current.disabled), [y]),
    D = p.useMemo(() => y.some((j) => v(j.propsRef.current.value, C)), [y, C]),
    $ = I((j) => {
      var _;
      if (m || v(j, C)) return !1;
      let M =
        (_ = y.find((U) => v(U.propsRef.current.value, j))) == null
          ? void 0
          : _.propsRef.current;
      return M != null && M.disabled ? !1 : (N == null || N(j), !0);
    });
  j0({
    container: S.current,
    accept(j) {
      return j.getAttribute("role") === "radio"
        ? NodeFilter.FILTER_REJECT
        : j.hasAttribute("role")
        ? NodeFilter.FILTER_SKIP
        : NodeFilter.FILTER_ACCEPT;
    },
    walk(j) {
      j.setAttribute("role", "none");
    },
  });
  let le = I((j) => {
      let _ = S.current;
      if (!_) return;
      let M = go(_),
        U = y
          .filter((Y) => Y.propsRef.current.disabled === !1)
          .map((Y) => Y.element.current);
      switch (j.key) {
        case qe.Enter:
          Zd(j.currentTarget);
          break;
        case qe.ArrowLeft:
        case qe.ArrowUp:
          if (
            (j.preventDefault(),
            j.stopPropagation(),
            Pn(U, Ge.Previous | Ge.WrapAround) === Ql.Success)
          ) {
            let Y = y.find(
              (me) =>
                me.element.current === (M == null ? void 0 : M.activeElement)
            );
            Y && $(Y.propsRef.current.value);
          }
          break;
        case qe.ArrowRight:
        case qe.ArrowDown:
          if (
            (j.preventDefault(),
            j.stopPropagation(),
            Pn(U, Ge.Next | Ge.WrapAround) === Ql.Success)
          ) {
            let Y = y.find(
              (me) =>
                me.element.current === (M == null ? void 0 : M.activeElement)
            );
            Y && $(Y.propsRef.current.value);
          }
          break;
        case qe.Space:
          {
            j.preventDefault(), j.stopPropagation();
            let Y = y.find(
              (me) =>
                me.element.current === (M == null ? void 0 : M.activeElement)
            );
            Y && $(Y.propsRef.current.value);
          }
          break;
      }
    }),
    te = I((j) => (w({ type: 0, ...j }), () => w({ type: 1, id: j.id }))),
    pe = p.useMemo(
      () => ({
        value: C,
        firstOption: P,
        containsCheckedOption: D,
        disabled: m,
        compare: v,
        ...x,
      }),
      [C, P, D, m, v, x]
    ),
    on = p.useMemo(() => ({ registerOption: te, change: $ }), [te, $]),
    Bn = {
      ref: k,
      id: r,
      role: "radiogroup",
      "aria-labelledby": L,
      "aria-describedby": d,
      onKeyDown: le,
    },
    yt = p.useMemo(() => ({ value: C }), [C]),
    Ze = p.useRef(null),
    T = Xs();
  return (
    p.useEffect(() => {
      Ze.current &&
        o !== void 0 &&
        T.addEventListener(Ze.current, "reset", () => {
          $(o);
        });
    }, [Ze, $]),
    O.createElement(
      g,
      { name: "RadioGroup.Description" },
      O.createElement(
        f,
        { name: "RadioGroup.Label" },
        O.createElement(
          nu.Provider,
          { value: on },
          O.createElement(
            tu.Provider,
            { value: pe },
            s != null &&
              C != null &&
              Kd({ [s]: C }).map(([j, _], M) =>
                O.createElement($r, {
                  features: Dn.Hidden,
                  ref:
                    M === 0
                      ? (U) => {
                          var Y;
                          Ze.current =
                            (Y = U == null ? void 0 : U.closest("form")) != null
                              ? Y
                              : null;
                        }
                      : void 0,
                  ...Gl({
                    key: j,
                    as: "input",
                    type: "radio",
                    checked: _ != null,
                    hidden: !0,
                    readOnly: !0,
                    form: i,
                    name: j,
                    value: _,
                  }),
                })
              ),
            xe({
              ourProps: Bn,
              theirProps: h,
              slot: yt,
              defaultTag: Zh,
              name: "RadioGroup",
            })
          )
        )
      )
    )
  );
}
var bh = ((e) => (
  (e[(e.Empty = 1)] = "Empty"), (e[(e.Active = 2)] = "Active"), e
))(bh || {});
let qh = "div";
function e1(e, t) {
  var n;
  let r = rt(),
    {
      id: l = `headlessui-radiogroup-option-${r}`,
      value: o,
      disabled: i = !1,
      ...s
    } = e,
    u = p.useRef(null),
    c = Me(u, t),
    [m, h] = eu(),
    [v, x] = vo(),
    { addFlag: w, removeFlag: y, hasFlag: L } = Vh(1),
    f = Ir({ value: o, disabled: i }),
    d = ff("RadioGroup.Option"),
    g = pf("RadioGroup.Option");
  je(() => g.registerOption({ id: l, element: u, propsRef: f }), [l, g, u, e]);
  let S = I((te) => {
      var pe;
      if (Kl(te.currentTarget)) return te.preventDefault();
      g.change(o) && (w(2), (pe = u.current) == null || pe.focus());
    }),
    k = I((te) => {
      if (Kl(te.currentTarget)) return te.preventDefault();
      w(2);
    }),
    C = I(() => y(2)),
    N = ((n = d.firstOption) == null ? void 0 : n.id) === l,
    P = d.disabled || i,
    D = d.compare(d.value, o),
    $ = {
      ref: c,
      id: l,
      role: "radio",
      "aria-checked": D ? "true" : "false",
      "aria-labelledby": m,
      "aria-describedby": v,
      "aria-disabled": P ? !0 : void 0,
      tabIndex: (() =>
        P ? -1 : D || (!d.containsCheckedOption && N) ? 0 : -1)(),
      onClick: P ? void 0 : S,
      onFocus: P ? void 0 : k,
      onBlur: P ? void 0 : C,
    },
    le = p.useMemo(
      () => ({ checked: D, disabled: P, active: L(2) }),
      [D, P, L]
    );
  return O.createElement(
    x,
    { name: "RadioGroup.Description" },
    O.createElement(
      h,
      { name: "RadioGroup.Label" },
      xe({
        ourProps: $,
        theirProps: s,
        slot: le,
        defaultTag: qh,
        name: "RadioGroup.Option",
      })
    )
  );
}
let t1 = Pe(Jh),
  n1 = Pe(e1),
  wt = Object.assign(t1, { Option: n1, Label: df, Description: bs }),
  ru = p.createContext(null);
ru.displayName = "GroupContext";
let r1 = p.Fragment;
function l1(e) {
  var t;
  let [n, r] = p.useState(null),
    [l, o] = eu(),
    [i, s] = vo(),
    u = p.useMemo(
      () => ({ switch: n, setSwitch: r, labelledby: l, describedby: i }),
      [n, r, l, i]
    ),
    c = {},
    m = e;
  return O.createElement(
    s,
    { name: "Switch.Description" },
    O.createElement(
      o,
      {
        name: "Switch.Label",
        props: {
          htmlFor: (t = u.switch) == null ? void 0 : t.id,
          onClick(h) {
            n &&
              (h.currentTarget.tagName === "LABEL" && h.preventDefault(),
              n.click(),
              n.focus({ preventScroll: !0 }));
          },
        },
      },
      O.createElement(
        ru.Provider,
        { value: u },
        xe({ ourProps: c, theirProps: m, defaultTag: r1, name: "Switch.Group" })
      )
    )
  );
}
let o1 = "button";
function i1(e, t) {
  let n = rt(),
    {
      id: r = `headlessui-switch-${n}`,
      checked: l,
      defaultChecked: o = !1,
      onChange: i,
      name: s,
      value: u,
      form: c,
      ...m
    } = e,
    h = p.useContext(ru),
    v = p.useRef(null),
    x = Me(v, t, h === null ? null : h.setSwitch),
    [w, y] = bd(l, i, o),
    L = I(() => (y == null ? void 0 : y(!w))),
    f = I((N) => {
      if (Kl(N.currentTarget)) return N.preventDefault();
      N.preventDefault(), L();
    }),
    d = I((N) => {
      N.key === qe.Space
        ? (N.preventDefault(), L())
        : N.key === qe.Enter && Zd(N.currentTarget);
    }),
    g = I((N) => N.preventDefault()),
    S = p.useMemo(() => ({ checked: w }), [w]),
    k = {
      id: r,
      ref: x,
      role: "switch",
      type: k0(e, v),
      tabIndex: 0,
      "aria-checked": w,
      "aria-labelledby": h == null ? void 0 : h.labelledby,
      "aria-describedby": h == null ? void 0 : h.describedby,
      onClick: f,
      onKeyUp: d,
      onKeyPress: g,
    },
    C = Xs();
  return (
    p.useEffect(() => {
      var N;
      let P = (N = v.current) == null ? void 0 : N.closest("form");
      P &&
        o !== void 0 &&
        C.addEventListener(P, "reset", () => {
          y(o);
        });
    }, [v, y]),
    O.createElement(
      O.Fragment,
      null,
      s != null &&
        w &&
        O.createElement($r, {
          features: Dn.Hidden,
          ...Gl({
            as: "input",
            type: "checkbox",
            hidden: !0,
            readOnly: !0,
            form: c,
            checked: w,
            name: s,
            value: u,
          }),
        }),
      xe({
        ourProps: k,
        theirProps: m,
        slot: S,
        defaultTag: o1,
        name: "Switch",
      })
    )
  );
}
let s1 = Pe(i1),
  u1 = l1,
  Jo = Object.assign(s1, { Group: u1, Label: df, Description: bs });
function wa(...e) {
  return e.filter(Boolean).join(" ");
}
function a1() {
  const [e, t] = p.useState(!1);
  return a.jsxs("div", {
    className: "isolate bg-white px-6 py-20 sm:py-20 lg:px-8",
    children: [
      a.jsx("div", {
        className:
          "absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]",
        "aria-hidden": "true",
        children: a.jsx("div", {
          className:
            "relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]",
          style: {
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          },
        }),
      }),
      a.jsxs("div", {
        className: "mx-auto max-w-2xl text-center",
        children: [
          a.jsx("h2", {
            className:
              "text-3xl max-sm:text-[1.72rem] font-normal tracking-tight text-gray-900 sm:text-4xl",
            children: "Get in Touch",
          }),
          a.jsx("p", {
            className:
              "mt-2 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]",
            children:
              "Do you have any questions or need assistance? Feel free to reach out to us. Whether you're looking for website updates, help with domain setup, or expert consultation, we are here to support you in achieving your online goals. Your success is our top priority.",
          }),
        ],
      }),
      a.jsxs("form", {
        action: "#",
        method: "POST",
        className: "mx-auto mt-16 max-w-xl sm:mt-20 ",
        children: [
          a.jsxs("div", {
            className: "grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 ",
            children: [
              a.jsxs("div", {
                children: [
                  a.jsx("label", {
                    htmlFor: "first-name",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "First name",
                  }),
                  a.jsx("div", {
                    className: "mt-2.5 shadow-md",
                    children: a.jsx("input", {
                      type: "text",
                      name: "first-name",
                      id: "first-name",
                      autoComplete: "given-name",
                      className:
                        "block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                    }),
                  }),
                ],
              }),
              a.jsxs("div", {
                children: [
                  a.jsx("label", {
                    htmlFor: "last-name",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "Last name",
                  }),
                  a.jsx("div", {
                    className: "mt-2.5 shadow-md",
                    children: a.jsx("input", {
                      type: "text",
                      name: "last-name",
                      id: "last-name",
                      autoComplete: "family-name",
                      className:
                        "block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                    }),
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "sm:col-span-2",
                children: [
                  a.jsx("label", {
                    htmlFor: "company",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "Company",
                  }),
                  a.jsx("div", {
                    className: "mt-2.5 shadow-md",
                    children: a.jsx("input", {
                      type: "text",
                      name: "company",
                      id: "company",
                      autoComplete: "organization",
                      className:
                        "block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                    }),
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "sm:col-span-2",
                children: [
                  a.jsx("label", {
                    htmlFor: "email",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "Email",
                  }),
                  a.jsx("div", {
                    className: "mt-2.5 shadow-md",
                    children: a.jsx("input", {
                      type: "email",
                      name: "email",
                      id: "email",
                      autoComplete: "email",
                      className:
                        "block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                    }),
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "sm:col-span-2",
                children: [
                  a.jsx("label", {
                    htmlFor: "phone-number",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "Phone number",
                  }),
                  a.jsxs("div", {
                    className: "relative mt-2.5 shadow-md",
                    children: [
                      a.jsxs("div", {
                        className:
                          "absolute inset-y-0 left-0 flex items-center",
                        children: [
                          a.jsx("label", {
                            htmlFor: "country",
                            className: "sr-only",
                            children: "Country",
                          }),
                          a.jsxs("select", {
                            id: "country",
                            name: "country",
                            className:
                              "h-full rounded-md border-0 bg-transparent bg-none py-0 pl-4 pr-9 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm",
                            children: [
                              a.jsx("option", { children: "US" }),
                              a.jsx("option", { children: "CA" }),
                              a.jsx("option", { children: "EU" }),
                            ],
                          }),
                        ],
                      }),
                      a.jsx("input", {
                        type: "tel",
                        name: "phone-number",
                        id: "phone-number",
                        autoComplete: "tel",
                        className:
                          "block w-full rounded-md border-0 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                      }),
                    ],
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "sm:col-span-2 shadow-md",
                children: [
                  a.jsx("label", {
                    htmlFor: "message",
                    className:
                      "block text-sm font-semibold leading-6 text-gray-900",
                    children: "Message",
                  }),
                  a.jsx("div", {
                    className: "mt-2.5",
                    children: a.jsx("textarea", {
                      name: "message",
                      id: "message",
                      rows: 4,
                      className:
                        "block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6",
                      defaultValue: "",
                    }),
                  }),
                ],
              }),
              a.jsxs(Jo.Group, {
                as: "div",
                className: "flex gap-x-4 sm:col-span-2",
                children: [
                  a.jsx("div", {
                    className: "flex h-6 items-center",
                    children: a.jsxs(Jo, {
                      checked: e,
                      onChange: t,
                      className: wa(
                        e ? "bg-[#00b1f9]" : "bg-gray-200",
                        "flex w-8 flex-none cursor-pointer rounded-full p-px ring-1 ring-inset ring-gray-900/5 transition-colors duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      ),
                      children: [
                        a.jsx("span", {
                          className: "sr-only",
                          children: "Agree to policies",
                        }),
                        a.jsx("span", {
                          "aria-hidden": "true",
                          className: wa(
                            e ? "translate-x-3.5" : "translate-x-0",
                            "h-4 w-4 transform rounded-full bg-white shadow-sm ring-1 ring-gray-900/5 transition duration-200 ease-in-out"
                          ),
                        }),
                      ],
                    }),
                  }),
                  a.jsxs(Jo.Label, {
                    className:
                      "text-sm leading-6 text-gray-600 font-[montserrat]",
                    children: [
                      "By selecting this, you agree to our",
                      " ",
                      a.jsx("a", {
                        href: "#",
                        className: "font-semibold text-[#00b1f9]",
                        children: "privacy policy",
                      }),
                      ".",
                    ],
                  }),
                ],
              }),
            ],
          }),
          a.jsx("div", {
            className: "mt-10",
            children: a.jsx("button", {
              type: "submit",
              className:
                "block w-full rounded-md bg-[#00b1f9] px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
              children: "Let's talk",
            }),
          }),
        ],
      }),
    ],
  });
}
function c1() {
  return a.jsxs("div", {
    className: "",
    children: [a.jsx(Ym, {}), a.jsx(a0, {}), a.jsx(d0, {}), a.jsx(a1, {})],
  });
}
function d1() {
  return a.jsx("div", { className: "text-2xl text-red-500" });
}
const J = {
    name: "Basic Tee 6-Pack",
    price: "$192",
    href: "#",
    breadcrumbs: [
      { id: 1, name: "Men", href: "#" },
      { id: 2, name: "Clothing", href: "#" },
    ],
    images: [
      {
        src: "https://tailwindui.com/img/ecommerce-images/product-page-02-secondary-product-shot.jpg",
        alt: "Two each of gray, white, and black shirts laying flat.",
      },
      {
        src: "https://tailwindui.com/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg",
        alt: "Model wearing plain black basic tee.",
      },
      {
        src: "https://tailwindui.com/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg",
        alt: "Model wearing plain gray basic tee.",
      },
      {
        src: "https://tailwindui.com/img/ecommerce-images/product-page-02-featured-product-shot.jpg",
        alt: "Model wearing plain white basic tee.",
      },
    ],
    colors: [
      { name: "White", class: "bg-white", selectedClass: "ring-gray-400" },
      { name: "Gray", class: "bg-gray-200", selectedClass: "ring-gray-400" },
      { name: "Black", class: "bg-gray-900", selectedClass: "ring-gray-900" },
    ],
    sizes: [
      { name: "XXS", inStock: !1 },
      { name: "XS", inStock: !0 },
      { name: "S", inStock: !0 },
      { name: "M", inStock: !0 },
      { name: "L", inStock: !0 },
      { name: "XL", inStock: !0 },
      { name: "2XL", inStock: !0 },
      { name: "3XL", inStock: !0 },
    ],
    description:
      'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.',
    highlights: [
      "Hand cut and sewn locally",
      "Dyed with our proprietary colors",
      "Pre-washed & pre-shrunk",
      "Ultra-soft 100% cotton",
    ],
    details:
      'The 6-Pack includes two black, two white, and two heather gray Basic Tees. Sign up for our subscription service and be the first to get new, exciting colors, like our upcoming "Charcoal Gray" limited release.',
  },
  sl = { href: "#", average: 4, totalCount: 117 };
function qn(...e) {
  return e.filter(Boolean).join(" ");
}
function f1() {
  const [e, t] = p.useState(J.colors[0]),
    [n, r] = p.useState(J.sizes[2]);
  return a.jsx("div", {
    className: "bg-white",
    children: a.jsxs("div", {
      className: "pt-6",
      children: [
        a.jsx("nav", {
          "aria-label": "Breadcrumb",
          children: a.jsxs("ol", {
            role: "list",
            className:
              "mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8",
            children: [
              J.breadcrumbs.map((l) =>
                a.jsx(
                  "li",
                  {
                    children: a.jsxs("div", {
                      className: "flex items-center",
                      children: [
                        a.jsx("a", {
                          href: l.href,
                          className: "mr-2 text-sm font-medium text-gray-900",
                          children: l.name,
                        }),
                        a.jsx("svg", {
                          width: 16,
                          height: 20,
                          viewBox: "0 0 16 20",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          className: "h-5 w-4 text-gray-300",
                          children: a.jsx("path", {
                            d: "M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z",
                          }),
                        }),
                      ],
                    }),
                  },
                  l.id
                )
              ),
              a.jsx("li", {
                className: "text-sm",
                children: a.jsx("a", {
                  href: J.href,
                  "aria-current": "page",
                  className: "font-medium text-gray-500 hover:text-gray-600",
                  children: J.name,
                }),
              }),
            ],
          }),
        }),
        a.jsxs("div", {
          className:
            "mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-x-8 lg:px-8",
          children: [
            a.jsx("div", {
              className:
                "aspect-h-4 aspect-w-3 hidden overflow-hidden rounded-lg lg:block",
              children: a.jsx("img", {
                src: J.images[0].src,
                alt: J.images[0].alt,
                className: "h-full w-full object-cover object-center",
              }),
            }),
            a.jsxs("div", {
              className: "hidden lg:grid lg:grid-cols-1 lg:gap-y-8",
              children: [
                a.jsx("div", {
                  className: "aspect-h-2 aspect-w-3 overflow-hidden rounded-lg",
                  children: a.jsx("img", {
                    src: J.images[1].src,
                    alt: J.images[1].alt,
                    className: "h-full w-full object-cover object-center",
                  }),
                }),
                a.jsx("div", {
                  className: "aspect-h-2 aspect-w-3 overflow-hidden rounded-lg",
                  children: a.jsx("img", {
                    src: J.images[2].src,
                    alt: J.images[2].alt,
                    className: "h-full w-full object-cover object-center",
                  }),
                }),
              ],
            }),
            a.jsx("div", {
              className:
                "aspect-h-5 aspect-w-4 lg:aspect-h-4 lg:aspect-w-3 sm:overflow-hidden sm:rounded-lg",
              children: a.jsx("img", {
                src: J.images[3].src,
                alt: J.images[3].alt,
                className: "h-full w-full object-cover object-center",
              }),
            }),
          ],
        }),
        a.jsxs("div", {
          className:
            "mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto,auto,1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16",
          children: [
            a.jsx("div", {
              className: "lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8",
              children: a.jsx("h1", {
                className:
                  "text-2xl font-normal tracking-tight text-gray-900 sm:text-3xl",
                children: J.name,
              }),
            }),
            a.jsxs("div", {
              className: "mt-4 lg:row-span-3 lg:mt-0",
              children: [
                a.jsx("h2", {
                  className: "sr-only",
                  children: "Product information",
                }),
                a.jsx("p", {
                  className: "text-3xl tracking-tight text-gray-900",
                  children: J.price,
                }),
                a.jsxs("div", {
                  className: "mt-6",
                  children: [
                    a.jsx("h3", { className: "sr-only", children: "Reviews" }),
                    a.jsxs("div", {
                      className: "flex items-center",
                      children: [
                        a.jsx("div", {
                          className: "flex items-center",
                          children: [0, 1, 2, 3, 4].map((l) =>
                            a.jsx(
                              i0,
                              {
                                className: qn(
                                  sl.average > l
                                    ? "text-gray-900"
                                    : "text-gray-200",
                                  "h-5 w-5 flex-shrink-0"
                                ),
                                "aria-hidden": "true",
                              },
                              l
                            )
                          ),
                        }),
                        a.jsxs("p", {
                          className: "sr-only",
                          children: [sl.average, " out of 5 stars"],
                        }),
                        a.jsxs("a", {
                          href: sl.href,
                          className:
                            "ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500",
                          children: [sl.totalCount, " reviews"],
                        }),
                      ],
                    }),
                  ],
                }),
                a.jsxs("form", {
                  className: "mt-10",
                  children: [
                    a.jsxs("div", {
                      children: [
                        a.jsx("h3", {
                          className: "text-sm font-medium text-gray-900",
                          children: "Color",
                        }),
                        a.jsxs(wt, {
                          value: e,
                          onChange: t,
                          className: "mt-4",
                          children: [
                            a.jsx(wt.Label, {
                              className: "sr-only",
                              children: "Choose a color",
                            }),
                            a.jsx("div", {
                              className: "flex items-center space-x-3",
                              children: J.colors.map((l) =>
                                a.jsxs(
                                  wt.Option,
                                  {
                                    value: l,
                                    className: ({ active: o, checked: i }) =>
                                      qn(
                                        l.selectedClass,
                                        o && i ? "ring ring-offset-1" : "",
                                        !o && i ? "ring-2" : "",
                                        "relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none"
                                      ),
                                    children: [
                                      a.jsx(wt.Label, {
                                        as: "span",
                                        className: "sr-only",
                                        children: l.name,
                                      }),
                                      a.jsx("span", {
                                        "aria-hidden": "true",
                                        className: qn(
                                          l.class,
                                          "h-8 w-8 rounded-full border border-black border-opacity-10"
                                        ),
                                      }),
                                    ],
                                  },
                                  l.name
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    a.jsxs("div", {
                      className: "mt-10",
                      children: [
                        a.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            a.jsx("h3", {
                              className: "text-sm font-medium text-gray-900",
                              children: "Size",
                            }),
                            a.jsx("a", {
                              href: "#",
                              className:
                                "text-sm font-medium text-indigo-600 hover:text-indigo-500",
                              children: "Size guide",
                            }),
                          ],
                        }),
                        a.jsxs(wt, {
                          value: n,
                          onChange: r,
                          className: "mt-4",
                          children: [
                            a.jsx(wt.Label, {
                              className: "sr-only",
                              children: "Choose a size",
                            }),
                            a.jsx("div", {
                              className:
                                "grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4",
                              children: J.sizes.map((l) =>
                                a.jsx(
                                  wt.Option,
                                  {
                                    value: l,
                                    disabled: !l.inStock,
                                    className: ({ active: o }) =>
                                      qn(
                                        l.inStock
                                          ? "cursor-pointer bg-white text-gray-900 shadow-sm"
                                          : "cursor-not-allowed bg-gray-50 text-gray-200",
                                        o ? "ring-2 ring-indigo-500" : "",
                                        "group relative flex items-center justify-center rounded-md border py-3 px-4 text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 sm:py-6"
                                      ),
                                    children: ({ active: o, checked: i }) =>
                                      a.jsxs(a.Fragment, {
                                        children: [
                                          a.jsx(wt.Label, {
                                            as: "span",
                                            children: l.name,
                                          }),
                                          l.inStock
                                            ? a.jsx("span", {
                                                className: qn(
                                                  o ? "border" : "border-2",
                                                  i
                                                    ? "border-indigo-500"
                                                    : "border-transparent",
                                                  "pointer-events-none absolute -inset-px rounded-md"
                                                ),
                                                "aria-hidden": "true",
                                              })
                                            : a.jsx("span", {
                                                "aria-hidden": "true",
                                                className:
                                                  "pointer-events-none absolute -inset-px rounded-md border-2 border-gray-200",
                                                children: a.jsx("svg", {
                                                  className:
                                                    "absolute inset-0 h-full w-full stroke-2 text-gray-200",
                                                  viewBox: "0 0 100 100",
                                                  preserveAspectRatio: "none",
                                                  stroke: "currentColor",
                                                  children: a.jsx("line", {
                                                    x1: 0,
                                                    y1: 100,
                                                    x2: 100,
                                                    y2: 0,
                                                    vectorEffect:
                                                      "non-scaling-stroke",
                                                  }),
                                                }),
                                              }),
                                        ],
                                      }),
                                  },
                                  l.name
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    a.jsx("button", {
                      type: "submit",
                      className:
                        "mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                      children: "Add to bag",
                    }),
                  ],
                }),
              ],
            }),
            a.jsxs("div", {
              className:
                "py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6",
              children: [
                a.jsxs("div", {
                  children: [
                    a.jsx("h3", {
                      className: "sr-only",
                      children: "Description",
                    }),
                    a.jsx("div", {
                      className: "space-y-6",
                      children: a.jsx("p", {
                        className: "text-base text-gray-900",
                        children: J.description,
                      }),
                    }),
                  ],
                }),
                a.jsxs("div", {
                  className: "mt-10",
                  children: [
                    a.jsx("h3", {
                      className: "text-sm font-medium text-gray-900",
                      children: "Highlights",
                    }),
                    a.jsx("div", {
                      className: "mt-4",
                      children: a.jsx("ul", {
                        role: "list",
                        className: "list-disc space-y-2 pl-4 text-sm",
                        children: J.highlights.map((l) =>
                          a.jsx(
                            "li",
                            {
                              className: "text-gray-400",
                              children: a.jsx("span", {
                                className: "text-gray-600",
                                children: l,
                              }),
                            },
                            l
                          )
                        ),
                      }),
                    }),
                  ],
                }),
                a.jsxs("div", {
                  className: "mt-10",
                  children: [
                    a.jsx("h2", {
                      className: "text-sm font-medium text-gray-900",
                      children: "Details",
                    }),
                    a.jsx("div", {
                      className: "mt-4 space-y-6",
                      children: a.jsx("p", {
                        className: "text-sm text-gray-600",
                        children: J.details,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const p1 = [
    { name: "Open roles", href: "#" },
    { name: "Internship program", href: "#" },
    { name: "Our values", href: "#" },
    { name: "Meet our leadership", href: "#" },
  ],
  m1 = [
    { name: "Offices worldwide", value: "12" },
    { name: "Full-time colleagues", value: "300+" },
    { name: "Hours per week", value: "40" },
    { name: "Paid time off", value: "Unlimited" },
  ];
function h1() {
  return a.jsxs("div", {
    className: "relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32",
    children: [
      a.jsx("img", {
        src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply",
        alt: "",
        className:
          "absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center",
      }),
      a.jsx("div", {
        className:
          "hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl",
        "aria-hidden": "true",
        children: a.jsx("div", {
          className:
            "aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20",
          style: {
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          },
        }),
      }),
      a.jsx("div", {
        className:
          "absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu",
        "aria-hidden": "true",
        children: a.jsx("div", {
          className:
            "aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20",
          style: {
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          },
        }),
      }),
      a.jsxs("div", {
        className: "mx-auto max-w-7xl px-6 lg:px-8",
        children: [
          a.jsxs("div", {
            className: "mx-auto max-w-2xl lg:mx-0",
            children: [
              a.jsx("h2", {
                className:
                  "text-4xl font-normal tracking-tight text-white sm:text-6xl",
                children: "Our Services",
              }),
              a.jsx("p", {
                className: "mt-6 text-lg leading-8 text-gray-300",
                children:
                  "Provide a brief introduction to your services. Explain how your services can benefit potential clients.",
              }),
            ],
          }),
          a.jsxs("div", {
            className: "mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none",
            children: [
              a.jsx("div", {
                className:
                  "grid grid-cols-1 gap-x-8 gap-y-6 text-base font-semibold leading-7 text-white sm:grid-cols-2 md:flex lg:gap-x-10",
                children: p1.map((e) =>
                  a.jsxs(
                    "a",
                    {
                      href: e.href,
                      children: [
                        e.name,
                        " ",
                        a.jsx("span", { "aria-hidden": "true", children: "→" }),
                      ],
                    },
                    e.name
                  )
                ),
              }),
              a.jsx("dl", {
                className:
                  "mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4",
                children: m1.map((e) =>
                  a.jsxs(
                    "div",
                    {
                      className: "flex flex-col-reverse",
                      children: [
                        a.jsx("dt", {
                          className: "text-base leading-7 text-gray-300",
                          children: e.name,
                        }),
                        a.jsx("dd", {
                          className:
                            "text-2xl font-normal leading-9 tracking-tight text-white",
                          children: e.value,
                        }),
                      ],
                    },
                    e.name
                  )
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function g1() {
  return a.jsxs("div", { children: [a.jsx(h1, {}), a.jsx(f1, {})] });
}
function v1() {
  return a.jsx("div", { className: "text-2xl text-red-500" });
}
function y1() {
  return a.jsx("div", { className: "text-2xl text-red-500" });
}
/**
 * @remix-run/router v1.8.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Xl() {
  return (
    (Xl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Xl.apply(this, arguments)
  );
}
var Tt;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(Tt || (Tt = {}));
const Sa = "popstate";
function x1(e) {
  e === void 0 && (e = {});
  function t(r, l) {
    let { pathname: o, search: i, hash: s } = r.location;
    return Ji(
      "",
      { pathname: o, search: i, hash: s },
      (l.state && l.state.usr) || null,
      (l.state && l.state.key) || "default"
    );
  }
  function n(r, l) {
    return typeof l == "string" ? l : mf(l);
  }
  return S1(t, n, null, e);
}
function Ce(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function lu(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function w1() {
  return Math.random().toString(36).substr(2, 8);
}
function Ea(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function Ji(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    Xl(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? yo(t) : t,
      { state: n, key: (t && t.key) || r || w1() }
    )
  );
}
function mf(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function yo(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function S1(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: l = document.defaultView, v5Compat: o = !1 } = r,
    i = l.history,
    s = Tt.Pop,
    u = null,
    c = m();
  c == null && ((c = 0), i.replaceState(Xl({}, i.state, { idx: c }), ""));
  function m() {
    return (i.state || { idx: null }).idx;
  }
  function h() {
    s = Tt.Pop;
    let L = m(),
      f = L == null ? null : L - c;
    (c = L), u && u({ action: s, location: y.location, delta: f });
  }
  function v(L, f) {
    s = Tt.Push;
    let d = Ji(y.location, L, f);
    n && n(d, L), (c = m() + 1);
    let g = Ea(d, c),
      S = y.createHref(d);
    try {
      i.pushState(g, "", S);
    } catch (k) {
      if (k instanceof DOMException && k.name === "DataCloneError") throw k;
      l.location.assign(S);
    }
    o && u && u({ action: s, location: y.location, delta: 1 });
  }
  function x(L, f) {
    s = Tt.Replace;
    let d = Ji(y.location, L, f);
    n && n(d, L), (c = m());
    let g = Ea(d, c),
      S = y.createHref(d);
    i.replaceState(g, "", S),
      o && u && u({ action: s, location: y.location, delta: 0 });
  }
  function w(L) {
    let f = l.location.origin !== "null" ? l.location.origin : l.location.href,
      d = typeof L == "string" ? L : mf(L);
    return (
      Ce(
        f,
        "No window.location.(origin|href) available to create URL for href: " +
          d
      ),
      new URL(d, f)
    );
  }
  let y = {
    get action() {
      return s;
    },
    get location() {
      return e(l, i);
    },
    listen(L) {
      if (u) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(Sa, h),
        (u = L),
        () => {
          l.removeEventListener(Sa, h), (u = null);
        }
      );
    },
    createHref(L) {
      return t(l, L);
    },
    createURL: w,
    encodeLocation(L) {
      let f = w(L);
      return { pathname: f.pathname, search: f.search, hash: f.hash };
    },
    push: v,
    replace: x,
    go(L) {
      return i.go(L);
    },
  };
  return y;
}
var ka;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(ka || (ka = {}));
function E1(e, t, n) {
  n === void 0 && (n = "/");
  let r = typeof t == "string" ? yo(t) : t,
    l = vf(r.pathname || "/", n);
  if (l == null) return null;
  let o = hf(e);
  k1(o);
  let i = null;
  for (let s = 0; i == null && s < o.length; ++s) i = $1(o[s], F1(l));
  return i;
}
function hf(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let l = (o, i, s) => {
    let u = {
      relativePath: s === void 0 ? o.path || "" : s,
      caseSensitive: o.caseSensitive === !0,
      childrenIndex: i,
      route: o,
    };
    u.relativePath.startsWith("/") &&
      (Ce(
        u.relativePath.startsWith(r),
        'Absolute route path "' +
          u.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (u.relativePath = u.relativePath.slice(r.length)));
    let c = Tn([r, u.relativePath]),
      m = n.concat(u);
    o.children &&
      o.children.length > 0 &&
      (Ce(
        o.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".')
      ),
      hf(o.children, t, m, c)),
      !(o.path == null && !o.index) &&
        t.push({ path: c, score: L1(c, o.index), routesMeta: m });
  };
  return (
    e.forEach((o, i) => {
      var s;
      if (o.path === "" || !((s = o.path) != null && s.includes("?"))) l(o, i);
      else for (let u of gf(o.path)) l(o, i, u);
    }),
    t
  );
}
function gf(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    l = n.endsWith("?"),
    o = n.replace(/\?$/, "");
  if (r.length === 0) return l ? [o, ""] : [o];
  let i = gf(r.join("/")),
    s = [];
  return (
    s.push(...i.map((u) => (u === "" ? o : [o, u].join("/")))),
    l && s.push(...i),
    s.map((u) => (e.startsWith("/") && u === "" ? "/" : u))
  );
}
function k1(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : _1(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const N1 = /^:\w+$/,
  j1 = 3,
  C1 = 2,
  P1 = 1,
  T1 = 10,
  R1 = -2,
  Na = (e) => e === "*";
function L1(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Na) && (r += R1),
    t && (r += C1),
    n
      .filter((l) => !Na(l))
      .reduce((l, o) => l + (N1.test(o) ? j1 : o === "" ? P1 : T1), r)
  );
}
function _1(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function $1(e, t) {
  let { routesMeta: n } = e,
    r = {},
    l = "/",
    o = [];
  for (let i = 0; i < n.length; ++i) {
    let s = n[i],
      u = i === n.length - 1,
      c = l === "/" ? t : t.slice(l.length) || "/",
      m = O1(
        { path: s.relativePath, caseSensitive: s.caseSensitive, end: u },
        c
      );
    if (!m) return null;
    Object.assign(r, m.params);
    let h = s.route;
    o.push({
      params: r,
      pathname: Tn([l, m.pathname]),
      pathnameBase: D1(Tn([l, m.pathnameBase])),
      route: h,
    }),
      m.pathnameBase !== "/" && (l = Tn([l, m.pathnameBase]));
  }
  return o;
}
function O1(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = M1(e.path, e.caseSensitive, e.end),
    l = t.match(n);
  if (!l) return null;
  let o = l[0],
    i = o.replace(/(.)\/+$/, "$1"),
    s = l.slice(1);
  return {
    params: r.reduce((c, m, h) => {
      if (m === "*") {
        let v = s[h] || "";
        i = o.slice(0, o.length - v.length).replace(/(.)\/+$/, "$1");
      }
      return (c[m] = z1(s[h] || "", m)), c;
    }, {}),
    pathname: o,
    pathnameBase: i,
    pattern: e,
  };
}
function M1(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    lu(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    l =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^$?{}|()[\]]/g, "\\$&")
        .replace(/\/:(\w+)/g, (i, s) => (r.push(s), "/([^\\/]+)"));
  return (
    e.endsWith("*")
      ? (r.push("*"),
        (l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (l += "\\/*$")
      : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, t ? void 0 : "i"), r]
  );
}
function F1(e) {
  try {
    return decodeURI(e);
  } catch (t) {
    return (
      lu(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function z1(e, t) {
  try {
    return decodeURIComponent(e);
  } catch (n) {
    return (
      lu(
        !1,
        'The value for the URL param "' +
          t +
          '" will not be decoded because' +
          (' the string "' +
            e +
            '" is a malformed URL segment. This is probably') +
          (" due to a bad percent encoding (" + n + ").")
      ),
      e
    );
  }
}
function vf(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
const Tn = (e) => e.join("/").replace(/\/\/+/g, "/"),
  D1 = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function I1(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const yf = ["post", "put", "patch", "delete"];
new Set(yf);
const A1 = ["get", ...yf];
new Set(A1);
/**
 * React Router v6.15.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function bi() {
  return (
    (bi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    bi.apply(this, arguments)
  );
}
const U1 = p.createContext(null),
  B1 = p.createContext(null),
  xf = p.createContext(null),
  xo = p.createContext(null),
  wo = p.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  wf = p.createContext(null);
function ou() {
  return p.useContext(xo) != null;
}
function H1() {
  return ou() || Ce(!1), p.useContext(xo).location;
}
function V1(e, t) {
  return W1(e, t);
}
function W1(e, t, n) {
  ou() || Ce(!1);
  let { navigator: r } = p.useContext(xf),
    { matches: l } = p.useContext(wo),
    o = l[l.length - 1],
    i = o ? o.params : {};
  o && o.pathname;
  let s = o ? o.pathnameBase : "/";
  o && o.route;
  let u = H1(),
    c;
  if (t) {
    var m;
    let y = typeof t == "string" ? yo(t) : t;
    s === "/" || ((m = y.pathname) != null && m.startsWith(s)) || Ce(!1),
      (c = y);
  } else c = u;
  let h = c.pathname || "/",
    v = s === "/" ? h : h.slice(s.length) || "/",
    x = E1(e, { pathname: v }),
    w = X1(
      x &&
        x.map((y) =>
          Object.assign({}, y, {
            params: Object.assign({}, i, y.params),
            pathname: Tn([
              s,
              r.encodeLocation
                ? r.encodeLocation(y.pathname).pathname
                : y.pathname,
            ]),
            pathnameBase:
              y.pathnameBase === "/"
                ? s
                : Tn([
                    s,
                    r.encodeLocation
                      ? r.encodeLocation(y.pathnameBase).pathname
                      : y.pathnameBase,
                  ]),
          })
        ),
      l,
      n
    );
  return t && w
    ? p.createElement(
        xo.Provider,
        {
          value: {
            location: bi(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              c
            ),
            navigationType: Tt.Pop,
          },
        },
        w
      )
    : w;
}
function Q1() {
  let e = q1(),
    t = I1(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    l = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" },
    o = null;
  return p.createElement(
    p.Fragment,
    null,
    p.createElement("h2", null, "Unexpected Application Error!"),
    p.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? p.createElement("pre", { style: l }, n) : null,
    o
  );
}
const G1 = p.createElement(Q1, null);
class K1 extends p.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error || n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error
      ? p.createElement(
          wo.Provider,
          { value: this.props.routeContext },
          p.createElement(wf.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function Y1(e) {
  let { routeContext: t, match: n, children: r } = e,
    l = p.useContext(U1);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = n.route.id),
    p.createElement(wo.Provider, { value: t }, r)
  );
}
function X1(e, t, n) {
  var r;
  if ((t === void 0 && (t = []), n === void 0 && (n = null), e == null)) {
    var l;
    if ((l = n) != null && l.errors) e = n.matches;
    else return null;
  }
  let o = e,
    i = (r = n) == null ? void 0 : r.errors;
  if (i != null) {
    let s = o.findIndex(
      (u) => u.route.id && (i == null ? void 0 : i[u.route.id])
    );
    s >= 0 || Ce(!1), (o = o.slice(0, Math.min(o.length, s + 1)));
  }
  return o.reduceRight((s, u, c) => {
    let m = u.route.id ? (i == null ? void 0 : i[u.route.id]) : null,
      h = null;
    n && (h = u.route.errorElement || G1);
    let v = t.concat(o.slice(0, c + 1)),
      x = () => {
        let w;
        return (
          m
            ? (w = h)
            : u.route.Component
            ? (w = p.createElement(u.route.Component, null))
            : u.route.element
            ? (w = u.route.element)
            : (w = s),
          p.createElement(Y1, {
            match: u,
            routeContext: { outlet: s, matches: v, isDataRoute: n != null },
            children: w,
          })
        );
      };
    return n && (u.route.ErrorBoundary || u.route.errorElement || c === 0)
      ? p.createElement(K1, {
          location: n.location,
          revalidation: n.revalidation,
          component: h,
          error: m,
          children: x(),
          routeContext: { outlet: null, matches: v, isDataRoute: !0 },
        })
      : x();
  }, null);
}
var qi = (function (e) {
  return (
    (e.UseBlocker = "useBlocker"),
    (e.UseLoaderData = "useLoaderData"),
    (e.UseActionData = "useActionData"),
    (e.UseRouteError = "useRouteError"),
    (e.UseNavigation = "useNavigation"),
    (e.UseRouteLoaderData = "useRouteLoaderData"),
    (e.UseMatches = "useMatches"),
    (e.UseRevalidator = "useRevalidator"),
    (e.UseNavigateStable = "useNavigate"),
    (e.UseRouteId = "useRouteId"),
    e
  );
})(qi || {});
function Z1(e) {
  let t = p.useContext(B1);
  return t || Ce(!1), t;
}
function J1(e) {
  let t = p.useContext(wo);
  return t || Ce(!1), t;
}
function b1(e) {
  let t = J1(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || Ce(!1), n.route.id;
}
function q1() {
  var e;
  let t = p.useContext(wf),
    n = Z1(qi.UseRouteError),
    r = b1(qi.UseRouteError);
  return t || ((e = n.errors) == null ? void 0 : e[r]);
}
function un(e) {
  Ce(!1);
}
function eg(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: l = Tt.Pop,
    navigator: o,
    static: i = !1,
  } = e;
  ou() && Ce(!1);
  let s = t.replace(/^\/*/, "/"),
    u = p.useMemo(() => ({ basename: s, navigator: o, static: i }), [s, o, i]);
  typeof r == "string" && (r = yo(r));
  let {
      pathname: c = "/",
      search: m = "",
      hash: h = "",
      state: v = null,
      key: x = "default",
    } = r,
    w = p.useMemo(() => {
      let y = vf(c, s);
      return y == null
        ? null
        : {
            location: { pathname: y, search: m, hash: h, state: v, key: x },
            navigationType: l,
          };
    }, [s, c, m, h, v, x, l]);
  return w == null
    ? null
    : p.createElement(
        xf.Provider,
        { value: u },
        p.createElement(xo.Provider, { children: n, value: w })
      );
}
function tg(e) {
  let { children: t, location: n } = e;
  return V1(es(t), n);
}
new Promise(() => {});
function es(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    p.Children.forEach(e, (r, l) => {
      if (!p.isValidElement(r)) return;
      let o = [...t, l];
      if (r.type === p.Fragment) {
        n.push.apply(n, es(r.props.children, o));
        return;
      }
      r.type !== un && Ce(!1), !r.props.index || !r.props.children || Ce(!1);
      let i = {
        id: r.props.id || o.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (i.children = es(r.props.children, o)), n.push(i);
    }),
    n
  );
}
/**
 * React Router DOM v6.15.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ const ng = "startTransition",
  ja = Rn[ng];
function rg(e) {
  let { basename: t, children: n, future: r, window: l } = e,
    o = p.useRef();
  o.current == null && (o.current = x1({ window: l, v5Compat: !0 }));
  let i = o.current,
    [s, u] = p.useState({ action: i.action, location: i.location }),
    { v7_startTransition: c } = r || {},
    m = p.useCallback(
      (h) => {
        c && ja ? ja(() => u(h)) : u(h);
      },
      [u, c]
    );
  return (
    p.useLayoutEffect(() => i.listen(m), [i, m]),
    p.createElement(eg, {
      basename: t,
      children: n,
      location: s.location,
      navigationType: s.action,
      navigator: i,
    })
  );
}
var Ca;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher");
})(Ca || (Ca = {}));
var Pa;
(function (e) {
  (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Pa || (Pa = {}));
function lg() {
  return a.jsx("footer", {
    className: "bg-white dark:bg-gray-900",
    children: a.jsxs("div", {
      className: "mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8",
      children: [
        a.jsxs("div", {
          className: "md:flex md:justify-between",
          children: [
            a.jsx("div", {
              className: "mb-6 md:mb-0",
              children: a.jsxs("a", {
                href: "/",
                className: "flex items-center",
                children: [
                  a.jsx("img", {
                    src: Wl,
                    className: "h-16 mr-3",
                    alt: "iserviceweb Logo",
                  }),
                  a.jsx("span", {
                    className:
                      "self-center text-2xl max-sm:text-[1.2rem] font-semibold whitespace-nowrap dark:text-white",
                    children: "iserviceweb",
                  }),
                ],
              }),
            }),
            a.jsxs("div", {
              className:
                "grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3 font-[montserrat] max-sm:text-[.879rem]",
              children: [
                a.jsxs("div", {
                  children: [
                    a.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Company",
                    }),
                    a.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Home",
                          }),
                        }),
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "About",
                          }),
                        }),
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Services",
                          }),
                        }),
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Blog",
                          }),
                        }),
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Pricing",
                          }),
                        }),
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Portfolio",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                a.jsxs("div", {
                  children: [
                    a.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Contact",
                    }),
                    a.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Phone",
                          }),
                        }),
                        a.jsx("li", {
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Email",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                a.jsxs("div", {
                  children: [
                    a.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Legal",
                    }),
                    a.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        a.jsx("li", {
                          className: "mb-4",
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Privacy Policy",
                          }),
                        }),
                        a.jsx("li", {
                          children: a.jsx("a", {
                            href: "/",
                            className: "hover:underline",
                            children: "Terms & Conditions",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        a.jsx("hr", {
          className:
            "my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8",
        }),
        a.jsxs("div", {
          className:
            "sm:flex sm:items-center sm:justify-between font-[montserrat]",
          children: [
            a.jsxs("span", {
              className:
                "text-sm text-gray-500 sm:text-center dark:text-gray-400",
              children: [
                "© 2023",
                " ",
                a.jsx("a", {
                  href: "/",
                  className: "hover:underline",
                  children: "iserviceweb™",
                }),
                ". All Rights Reserved.",
              ],
            }),
            a.jsxs("div", {
              className: "flex mt-4 space-x-5 sm:justify-center sm:mt-0",
              children: [
                a.jsxs("a", {
                  href: "#",
                  className:
                    "text-gray-500 hover:text-gray-900 dark:hover:text-white",
                  children: [
                    a.jsx("svg", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "currentColor",
                      viewBox: "0 0 8 19",
                      children: a.jsx("path", {
                        fillRule: "evenodd",
                        d: "M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z",
                        clipRule: "evenodd",
                      }),
                    }),
                    a.jsx("span", {
                      className: "sr-only",
                      children: "Facebook page",
                    }),
                  ],
                }),
                a.jsxs("a", {
                  href: "#",
                  className:
                    "text-gray-500 hover:text-gray-900 dark:hover:text-white",
                  children: [
                    a.jsx("svg", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "currentColor",
                      viewBox: "0 0 21 16",
                      children: a.jsx("path", {
                        d: "M16.942 1.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.585 11.585 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3A17.392 17.392 0 0 0 .182 13.218a15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.63 10.63 0 0 1-1.706-.83c.143-.106.283-.217.418-.33a11.664 11.664 0 0 0 10.118 0c.137.113.277.224.418.33-.544.328-1.116.606-1.71.832a12.52 12.52 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM6.678 10.813a1.941 1.941 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z",
                      }),
                    }),
                    a.jsx("span", {
                      className: "sr-only",
                      children: "Discord community",
                    }),
                  ],
                }),
                a.jsxs("a", {
                  href: "#",
                  className:
                    "text-gray-500 hover:text-gray-900 dark:hover:text-white",
                  children: [
                    a.jsx("svg", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "currentColor",
                      viewBox: "0 0 20 17",
                      children: a.jsx("path", {
                        fillRule: "evenodd",
                        d: "M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892ZM6.678 10.813a1.941 1.941 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z",
                      }),
                    }),
                    a.jsx("span", {
                      className: "sr-only",
                      children: "Twitter page",
                    }),
                  ],
                }),
                a.jsxs("a", {
                  href: "#",
                  className:
                    "text-gray-500 hover:text-gray-900 dark:hover:text-white",
                  children: [
                    a.jsx("svg", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "currentColor",
                      viewBox: "0 0 20 20",
                      children: a.jsx("path", {
                        fillRule: "evenodd",
                        d: "M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z",
                        clipRule: "evenodd",
                      }),
                    }),
                    a.jsx("span", {
                      className: "sr-only",
                      children: "GitHub account",
                    }),
                  ],
                }),
                a.jsxs("a", {
                  href: "#",
                  className:
                    "text-gray-500 hover:text-gray-900 dark:hover:text-white",
                  children: [
                    a.jsx("svg", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "currentColor",
                      viewBox: "0 0 20 20",
                      children: a.jsx("path", {
                        fillRule: "evenodd",
                        d: "M10 0a10 10 0 1 0 10 10A10.009 10.009 0 0 0 10 0Zm6.613 4.614a8.523 8.523 0 0 1 1.93 5.32 20.094 20.094 0 0 0-5.949-.274c-.059-.149-.122-.292-.184-.441a23.879 23.879 0 0 0-.566-1.239 11.41 11.41 0 0 0 4.769-3.366ZM8 1.707a8.821 8.821 0 0 1 2-.238 8.5 8.5 0 0 1 5.664 2.152 9.608 9.608 0 0 1-4.476 3.087A45.758 45.758 0 0 0 8 1.707ZM1.642 8.262a8.57 8.57 0 0 1 4.73-5.981A53.998 53.998 0 0 1 9.54 7.222a32.078 32.078 0 0 1-7.9 1.04h.002Zm2.01 7.46a8.51 8.51 0 0 1-2.2-5.707v-.262a31.64 31.64 0 0 0 8.777-1.219c.243.477.477.964.692 1.449-.114.032-.227.067-.336.1a13.569 13.569 0 0 0-6.942 5.636l.009.003ZM10 18.556a8.508 8.508 0 0 1-5.243-1.8 11.717 11.717 0 0 1 6.7-5.332.509.509 0 0 1 .055-.02 35.65 35.65 0 0 1 1.819 6.476 8.476 8.476 0 0 1-3.331.676Zm4.772-1.462A37.232 37.232 0 0 0 13.113 11a12.513 12.513 0 0 1 5.321.364 8.56 8.56 0 0 1-3.66 5.73h-.002Z",
                        clipRule: "evenodd",
                      }),
                    }),
                    a.jsx("span", {
                      className: "sr-only",
                      children: "Dribbble account",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function og({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
        strokeWidth: 1.5,
        stroke: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5",
    })
  );
}
const ig = p.forwardRef(og),
  sg = ig;
function ug({ title: e, titleId: t, ...n }, r) {
  return p.createElement(
    "svg",
    Object.assign(
      {
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
        strokeWidth: 1.5,
        stroke: "currentColor",
        "aria-hidden": "true",
        ref: r,
        "aria-labelledby": t,
      },
      n
    ),
    e ? p.createElement("title", { id: t }, e) : null,
    p.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M6 18L18 6M6 6l12 12",
    })
  );
}
const ag = p.forwardRef(ug),
  cg = ag;
function dg() {
  const [e, t] = p.useState(!1),
    n = [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "About Us", href: "/" },
      { name: "Contact", href: "/" },
      { name: "Request Service", href: "/" },
      { name: "Testimonials", href: "/" },
      { name: "Blogs", href: "/" },
      { name: "FAQ", href: "/" },
      { name: "Privacy Policy", href: "/" },
    ];
  return a.jsx("div", {
    className: "bg-white ",
    children: a.jsxs("header", {
      className: "absolute inset-x-0 top-0 z-50",
      children: [
        a.jsxs("div", {
          className: "flex lg:flex-1 justify-center bg-[#00b2f9a0]",
          children: [
            a.jsx("span", { className: "sr-only", children: "company logo" }),
            a.jsx("a", {
              href: "/",
              className: "-m-1.5 p-1.5",
              children: a.jsx("img", {
                className: "h-[3rem] w-auto",
                src: Wl,
                alt: "iserviceweb logo",
              }),
            }),
            a.jsx("h1", {
              className:
                "p-2 max-sm:text-xl text-2xl text-center font-normal text-[#030303]",
              children: "iserviceweb",
            }),
          ],
        }),
        a.jsxs("nav", {
          className: "flex items-center justify-between p-6 lg:px-8",
          "aria-label": "Global",
          children: [
            a.jsx("div", { className: "flex lg:flex-1" }),
            a.jsx("div", {
              className: "flex lg:hidden",
              children: a.jsxs("button", {
                type: "button",
                className:
                  "-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700",
                onClick: () => t(!0),
                children: [
                  a.jsx("span", {
                    className: "sr-only",
                    children: "Open main menu",
                  }),
                  a.jsx(sg, { className: "h-6 w-6", "aria-hidden": "true" }),
                ],
              }),
            }),
            a.jsx("div", {
              className: "hidden lg:flex lg:gap-x-12 font-[montserrat]",
              children: n.map((r) =>
                a.jsx(
                  "a",
                  {
                    href: r.href,
                    className: "text-sm font-semibold leading-6 text-gray-900",
                    children: r.name,
                  },
                  r.name
                )
              ),
            }),
            a.jsx("div", {
              className: "hidden lg:flex lg:flex-1 lg:justify-end",
            }),
          ],
        }),
        a.jsxs(xa, {
          as: "div",
          className: "lg:hidden",
          open: e,
          onClose: t,
          children: [
            a.jsx("div", { className: "fixed inset-0 z-50" }),
            a.jsxs(xa.Panel, {
              className:
                "fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10",
              children: [
                a.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    a.jsx("a", {
                      href: "#",
                      className: "-m-1.5 p-1.5",
                      children: a.jsxs("div", {
                        className: "flex justify-between items-center ",
                        children: [
                          a.jsx("span", {
                            className: "sr-only",
                            children: "Your Company",
                          }),
                          a.jsx("img", {
                            className: "h-[3rem] w-auto",
                            src: Wl,
                            alt: "iserviceweb logo",
                          }),
                          a.jsx("span", {
                            className: "px-2",
                            children: "iserviceweb",
                          }),
                        ],
                      }),
                    }),
                    a.jsxs("button", {
                      type: "button",
                      className: "-m-2.5 rounded-md p-2.5 text-gray-700",
                      onClick: () => t(!1),
                      children: [
                        a.jsx("span", {
                          className: "sr-only",
                          children: "Close menu",
                        }),
                        a.jsx(cg, {
                          className: "h-6 w-6",
                          "aria-hidden": "true",
                        }),
                      ],
                    }),
                  ],
                }),
                a.jsx("div", {
                  className: "mt-6 flow-root",
                  children: a.jsxs("div", {
                    className: "-my-6 divide-y divide-gray-500/10",
                    children: [
                      a.jsx("div", {
                        className: "space-y-2 py-6 font-[montserrat]",
                        children: n.map((r) =>
                          a.jsx(
                            "a",
                            {
                              href: r.href,
                              className:
                                "-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50",
                              children: r.name,
                            },
                            r.name
                          )
                        ),
                      }),
                      a.jsx("div", { className: "py-6" }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function fg() {
  return a.jsxs("div", {
    children: [
      a.jsx(dg, {}),
      a.jsxs(tg, {
        children: [
          a.jsx(un, { exact: !0, path: "/", element: a.jsx(c1, {}) }),
          a.jsx(un, { path: "/services", element: a.jsx(g1, {}) }),
          a.jsx(un, { path: "/about", element: a.jsx(d1, {}) }),
          a.jsx(un, { path: "/technology", element: a.jsx(v1, {}) }),
          a.jsx(un, { path: "/Contact", element: a.jsx(y1, {}) }),
        ],
      }),
      a.jsx(lg, {}),
    ],
  });
}
bo.createRoot(document.getElementById("root")).render(
  a.jsx(rg, { children: a.jsx(fg, {}) })
);
