import * as l from "react";
import Re, { useLayoutEffect as Pi, useState as gt, useEffect as Ai, useMemo as Zt } from "react";
import { ChevronDownIcon as kn, CheckIcon as _i, ChevronUpIcon as Oi, Sun as Ti, Moon as Ni, ChevronLeft as ki, ChevronRight as Ii, User as ji, Star as Di, Utensils as Mi, PartyPopper as Li, Music as $i, CalendarCheck as Fi, Briefcase as Wi } from "lucide-react";
import * as Dt from "react-dom";
import Vi from "react-dom";
var ur = { exports: {} }, ft = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kr;
function Bi() {
  if (Kr) return ft;
  Kr = 1;
  var e = Re, t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, i = { key: !0, ref: !0, __self: !0, __source: !0 };
  function a(s, c, u) {
    var p, d = {}, h = null, g = null;
    u !== void 0 && (h = "" + u), c.key !== void 0 && (h = "" + c.key), c.ref !== void 0 && (g = c.ref);
    for (p in c) n.call(c, p) && !i.hasOwnProperty(p) && (d[p] = c[p]);
    if (s && s.defaultProps) for (p in c = s.defaultProps, c) d[p] === void 0 && (d[p] = c[p]);
    return { $$typeof: t, type: s, key: h, ref: g, props: d, _owner: o.current };
  }
  return ft.Fragment = r, ft.jsx = a, ft.jsxs = a, ft;
}
var pt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xr;
function zi() {
  return Xr || (Xr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = Re, t = Symbol.for("react.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), p = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), g = Symbol.for("react.offscreen"), x = Symbol.iterator, f = "@@iterator";
    function y(m) {
      if (m === null || typeof m != "object")
        return null;
      var C = x && m[x] || m[f];
      return typeof C == "function" ? C : null;
    }
    var w = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function v(m) {
      {
        for (var C = arguments.length, _ = new Array(C > 1 ? C - 1 : 0), D = 1; D < C; D++)
          _[D - 1] = arguments[D];
        S("error", m, _);
      }
    }
    function S(m, C, _) {
      {
        var D = w.ReactDebugCurrentFrame, Q = D.getStackAddendum();
        Q !== "" && (C += "%s", _ = _.concat([Q]));
        var ee = _.map(function(J) {
          return String(J);
        });
        ee.unshift("Warning: " + C), Function.prototype.apply.call(console[m], console, ee);
      }
    }
    var E = !1, R = !1, A = !1, P = !1, L = !1, H;
    H = Symbol.for("react.module.reference");
    function V(m) {
      return !!(typeof m == "string" || typeof m == "function" || m === n || m === i || L || m === o || m === u || m === p || P || m === g || E || R || A || typeof m == "object" && m !== null && (m.$$typeof === h || m.$$typeof === d || m.$$typeof === a || m.$$typeof === s || m.$$typeof === c || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      m.$$typeof === H || m.getModuleId !== void 0));
    }
    function F(m, C, _) {
      var D = m.displayName;
      if (D)
        return D;
      var Q = C.displayName || C.name || "";
      return Q !== "" ? _ + "(" + Q + ")" : _;
    }
    function T(m) {
      return m.displayName || "Context";
    }
    function W(m) {
      if (m == null)
        return null;
      if (typeof m.tag == "number" && v("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof m == "function")
        return m.displayName || m.name || null;
      if (typeof m == "string")
        return m;
      switch (m) {
        case n:
          return "Fragment";
        case r:
          return "Portal";
        case i:
          return "Profiler";
        case o:
          return "StrictMode";
        case u:
          return "Suspense";
        case p:
          return "SuspenseList";
      }
      if (typeof m == "object")
        switch (m.$$typeof) {
          case s:
            var C = m;
            return T(C) + ".Consumer";
          case a:
            var _ = m;
            return T(_._context) + ".Provider";
          case c:
            return F(m, m.render, "ForwardRef");
          case d:
            var D = m.displayName || null;
            return D !== null ? D : W(m.type) || "Memo";
          case h: {
            var Q = m, ee = Q._payload, J = Q._init;
            try {
              return W(J(ee));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var j = Object.assign, Z = 0, M, G, I, X, oe, te, O;
    function ie() {
    }
    ie.__reactDisabledLog = !0;
    function k() {
      {
        if (Z === 0) {
          M = console.log, G = console.info, I = console.warn, X = console.error, oe = console.group, te = console.groupCollapsed, O = console.groupEnd;
          var m = {
            configurable: !0,
            enumerable: !0,
            value: ie,
            writable: !0
          };
          Object.defineProperties(console, {
            info: m,
            log: m,
            warn: m,
            error: m,
            group: m,
            groupCollapsed: m,
            groupEnd: m
          });
        }
        Z++;
      }
    }
    function K() {
      {
        if (Z--, Z === 0) {
          var m = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: j({}, m, {
              value: M
            }),
            info: j({}, m, {
              value: G
            }),
            warn: j({}, m, {
              value: I
            }),
            error: j({}, m, {
              value: X
            }),
            group: j({}, m, {
              value: oe
            }),
            groupCollapsed: j({}, m, {
              value: te
            }),
            groupEnd: j({}, m, {
              value: O
            })
          });
        }
        Z < 0 && v("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var le = w.ReactCurrentDispatcher, N;
    function B(m, C, _) {
      {
        if (N === void 0)
          try {
            throw Error();
          } catch (Q) {
            var D = Q.stack.trim().match(/\n( *(at )?)/);
            N = D && D[1] || "";
          }
        return `
` + N + m;
      }
    }
    var re = !1, $;
    {
      var U = typeof WeakMap == "function" ? WeakMap : Map;
      $ = new U();
    }
    function Y(m, C) {
      if (!m || re)
        return "";
      {
        var _ = $.get(m);
        if (_ !== void 0)
          return _;
      }
      var D;
      re = !0;
      var Q = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var ee;
      ee = le.current, le.current = null, k();
      try {
        if (C) {
          var J = function() {
            throw Error();
          };
          if (Object.defineProperty(J.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(J, []);
            } catch (ve) {
              D = ve;
            }
            Reflect.construct(m, [], J);
          } else {
            try {
              J.call();
            } catch (ve) {
              D = ve;
            }
            m.call(J.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ve) {
            D = ve;
          }
          m();
        }
      } catch (ve) {
        if (ve && D && typeof ve.stack == "string") {
          for (var q = ve.stack.split(`
`), ge = D.stack.split(`
`), ae = q.length - 1, ce = ge.length - 1; ae >= 1 && ce >= 0 && q[ae] !== ge[ce]; )
            ce--;
          for (; ae >= 1 && ce >= 0; ae--, ce--)
            if (q[ae] !== ge[ce]) {
              if (ae !== 1 || ce !== 1)
                do
                  if (ae--, ce--, ce < 0 || q[ae] !== ge[ce]) {
                    var Se = `
` + q[ae].replace(" at new ", " at ");
                    return m.displayName && Se.includes("<anonymous>") && (Se = Se.replace("<anonymous>", m.displayName)), typeof m == "function" && $.set(m, Se), Se;
                  }
                while (ae >= 1 && ce >= 0);
              break;
            }
        }
      } finally {
        re = !1, le.current = ee, K(), Error.prepareStackTrace = Q;
      }
      var Qe = m ? m.displayName || m.name : "", Ge = Qe ? B(Qe) : "";
      return typeof m == "function" && $.set(m, Ge), Ge;
    }
    function de(m, C, _) {
      return Y(m, !1);
    }
    function se(m) {
      var C = m.prototype;
      return !!(C && C.isReactComponent);
    }
    function he(m, C, _) {
      if (m == null)
        return "";
      if (typeof m == "function")
        return Y(m, se(m));
      if (typeof m == "string")
        return B(m);
      switch (m) {
        case u:
          return B("Suspense");
        case p:
          return B("SuspenseList");
      }
      if (typeof m == "object")
        switch (m.$$typeof) {
          case c:
            return de(m.render);
          case d:
            return he(m.type, C, _);
          case h: {
            var D = m, Q = D._payload, ee = D._init;
            try {
              return he(ee(Q), C, _);
            } catch {
            }
          }
        }
      return "";
    }
    var fe = Object.prototype.hasOwnProperty, Ee = {}, $e = w.ReactDebugCurrentFrame;
    function ye(m) {
      if (m) {
        var C = m._owner, _ = he(m.type, m._source, C ? C.type : null);
        $e.setExtraStackFrame(_);
      } else
        $e.setExtraStackFrame(null);
    }
    function Ze(m, C, _, D, Q) {
      {
        var ee = Function.call.bind(fe);
        for (var J in m)
          if (ee(m, J)) {
            var q = void 0;
            try {
              if (typeof m[J] != "function") {
                var ge = Error((D || "React class") + ": " + _ + " type `" + J + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof m[J] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw ge.name = "Invariant Violation", ge;
              }
              q = m[J](C, J, D, _, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (ae) {
              q = ae;
            }
            q && !(q instanceof Error) && (ye(Q), v("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", D || "React class", _, J, typeof q), ye(null)), q instanceof Error && !(q.message in Ee) && (Ee[q.message] = !0, ye(Q), v("Failed %s type: %s", _, q.message), ye(null));
          }
      }
    }
    var Ht = Array.isArray;
    function dt(m) {
      return Ht(m);
    }
    function Ut(m) {
      {
        var C = typeof Symbol == "function" && Symbol.toStringTag, _ = C && m[Symbol.toStringTag] || m.constructor.name || "Object";
        return _;
      }
    }
    function Yt(m) {
      try {
        return Mr(m), !1;
      } catch {
        return !0;
      }
    }
    function Mr(m) {
      return "" + m;
    }
    function Lr(m) {
      if (Yt(m))
        return v("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ut(m)), Mr(m);
    }
    var $r = w.ReactCurrentOwner, li = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, Fr, Wr;
    function ci(m) {
      if (fe.call(m, "ref")) {
        var C = Object.getOwnPropertyDescriptor(m, "ref").get;
        if (C && C.isReactWarning)
          return !1;
      }
      return m.ref !== void 0;
    }
    function ui(m) {
      if (fe.call(m, "key")) {
        var C = Object.getOwnPropertyDescriptor(m, "key").get;
        if (C && C.isReactWarning)
          return !1;
      }
      return m.key !== void 0;
    }
    function di(m, C) {
      typeof m.ref == "string" && $r.current;
    }
    function fi(m, C) {
      {
        var _ = function() {
          Fr || (Fr = !0, v("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        _.isReactWarning = !0, Object.defineProperty(m, "key", {
          get: _,
          configurable: !0
        });
      }
    }
    function pi(m, C) {
      {
        var _ = function() {
          Wr || (Wr = !0, v("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        _.isReactWarning = !0, Object.defineProperty(m, "ref", {
          get: _,
          configurable: !0
        });
      }
    }
    var mi = function(m, C, _, D, Q, ee, J) {
      var q = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: m,
        key: C,
        ref: _,
        props: J,
        // Record the component responsible for creating this element.
        _owner: ee
      };
      return q._store = {}, Object.defineProperty(q._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(q, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: D
      }), Object.defineProperty(q, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: Q
      }), Object.freeze && (Object.freeze(q.props), Object.freeze(q)), q;
    };
    function hi(m, C, _, D, Q) {
      {
        var ee, J = {}, q = null, ge = null;
        _ !== void 0 && (Lr(_), q = "" + _), ui(C) && (Lr(C.key), q = "" + C.key), ci(C) && (ge = C.ref, di(C, Q));
        for (ee in C)
          fe.call(C, ee) && !li.hasOwnProperty(ee) && (J[ee] = C[ee]);
        if (m && m.defaultProps) {
          var ae = m.defaultProps;
          for (ee in ae)
            J[ee] === void 0 && (J[ee] = ae[ee]);
        }
        if (q || ge) {
          var ce = typeof m == "function" ? m.displayName || m.name || "Unknown" : m;
          q && fi(J, ce), ge && pi(J, ce);
        }
        return mi(m, q, ge, Q, D, $r.current, J);
      }
    }
    var Gt = w.ReactCurrentOwner, Vr = w.ReactDebugCurrentFrame;
    function Je(m) {
      if (m) {
        var C = m._owner, _ = he(m.type, m._source, C ? C.type : null);
        Vr.setExtraStackFrame(_);
      } else
        Vr.setExtraStackFrame(null);
    }
    var Kt;
    Kt = !1;
    function Xt(m) {
      return typeof m == "object" && m !== null && m.$$typeof === t;
    }
    function Br() {
      {
        if (Gt.current) {
          var m = W(Gt.current.type);
          if (m)
            return `

Check the render method of \`` + m + "`.";
        }
        return "";
      }
    }
    function gi(m) {
      return "";
    }
    var zr = {};
    function vi(m) {
      {
        var C = Br();
        if (!C) {
          var _ = typeof m == "string" ? m : m.displayName || m.name;
          _ && (C = `

Check the top-level render call using <` + _ + ">.");
        }
        return C;
      }
    }
    function Hr(m, C) {
      {
        if (!m._store || m._store.validated || m.key != null)
          return;
        m._store.validated = !0;
        var _ = vi(C);
        if (zr[_])
          return;
        zr[_] = !0;
        var D = "";
        m && m._owner && m._owner !== Gt.current && (D = " It was passed a child from " + W(m._owner.type) + "."), Je(m), v('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', _, D), Je(null);
      }
    }
    function Ur(m, C) {
      {
        if (typeof m != "object")
          return;
        if (dt(m))
          for (var _ = 0; _ < m.length; _++) {
            var D = m[_];
            Xt(D) && Hr(D, C);
          }
        else if (Xt(m))
          m._store && (m._store.validated = !0);
        else if (m) {
          var Q = y(m);
          if (typeof Q == "function" && Q !== m.entries)
            for (var ee = Q.call(m), J; !(J = ee.next()).done; )
              Xt(J.value) && Hr(J.value, C);
        }
      }
    }
    function yi(m) {
      {
        var C = m.type;
        if (C == null || typeof C == "string")
          return;
        var _;
        if (typeof C == "function")
          _ = C.propTypes;
        else if (typeof C == "object" && (C.$$typeof === c || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        C.$$typeof === d))
          _ = C.propTypes;
        else
          return;
        if (_) {
          var D = W(C);
          Ze(_, m.props, "prop", D, m);
        } else if (C.PropTypes !== void 0 && !Kt) {
          Kt = !0;
          var Q = W(C);
          v("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", Q || "Unknown");
        }
        typeof C.getDefaultProps == "function" && !C.getDefaultProps.isReactClassApproved && v("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function bi(m) {
      {
        for (var C = Object.keys(m.props), _ = 0; _ < C.length; _++) {
          var D = C[_];
          if (D !== "children" && D !== "key") {
            Je(m), v("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", D), Je(null);
            break;
          }
        }
        m.ref !== null && (Je(m), v("Invalid attribute `ref` supplied to `React.Fragment`."), Je(null));
      }
    }
    var Yr = {};
    function Gr(m, C, _, D, Q, ee) {
      {
        var J = V(m);
        if (!J) {
          var q = "";
          (m === void 0 || typeof m == "object" && m !== null && Object.keys(m).length === 0) && (q += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var ge = gi();
          ge ? q += ge : q += Br();
          var ae;
          m === null ? ae = "null" : dt(m) ? ae = "array" : m !== void 0 && m.$$typeof === t ? (ae = "<" + (W(m.type) || "Unknown") + " />", q = " Did you accidentally export a JSX literal instead of a component?") : ae = typeof m, v("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", ae, q);
        }
        var ce = hi(m, C, _, Q, ee);
        if (ce == null)
          return ce;
        if (J) {
          var Se = C.children;
          if (Se !== void 0)
            if (D)
              if (dt(Se)) {
                for (var Qe = 0; Qe < Se.length; Qe++)
                  Ur(Se[Qe], m);
                Object.freeze && Object.freeze(Se);
              } else
                v("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Ur(Se, m);
        }
        if (fe.call(C, "key")) {
          var Ge = W(m), ve = Object.keys(C).filter(function(Ri) {
            return Ri !== "key";
          }), qt = ve.length > 0 ? "{key: someKey, " + ve.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Yr[Ge + qt]) {
            var Ci = ve.length > 0 ? "{" + ve.join(": ..., ") + ": ...}" : "{}";
            v(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, qt, Ge, Ci, Ge), Yr[Ge + qt] = !0;
          }
        }
        return m === n ? bi(ce) : yi(ce), ce;
      }
    }
    function xi(m, C, _) {
      return Gr(m, C, _, !0);
    }
    function wi(m, C, _) {
      return Gr(m, C, _, !1);
    }
    var Si = wi, Ei = xi;
    pt.Fragment = n, pt.jsx = Si, pt.jsxs = Ei;
  }()), pt;
}
process.env.NODE_ENV === "production" ? ur.exports = Bi() : ur.exports = zi();
var b = ur.exports;
function qr(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Ie(...e) {
  return (t) => {
    let r = !1;
    const n = e.map((o) => {
      const i = qr(o, t);
      return !r && typeof i == "function" && (r = !0), i;
    });
    if (r)
      return () => {
        for (let o = 0; o < n.length; o++) {
          const i = n[o];
          typeof i == "function" ? i() : qr(e[o], null);
        }
      };
  };
}
function pe(...e) {
  return l.useCallback(Ie(...e), e);
}
var Hi = Symbol.for("react.lazy"), Ot = l[" use ".trim().toString()];
function Ui(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
function In(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Hi && "_payload" in e && Ui(e._payload);
}
// @__NO_SIDE_EFFECTS__
function jn(e) {
  const t = /* @__PURE__ */ Gi(e), r = l.forwardRef((n, o) => {
    let { children: i, ...a } = n;
    In(i) && typeof Ot == "function" && (i = Ot(i._payload));
    const s = l.Children.toArray(i), c = s.find(Xi);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
var Yi = /* @__PURE__ */ jn("Slot");
// @__NO_SIDE_EFFECTS__
function Gi(e) {
  const t = l.forwardRef((r, n) => {
    let { children: o, ...i } = r;
    if (In(o) && typeof Ot == "function" && (o = Ot(o._payload)), l.isValidElement(o)) {
      const a = Zi(o), s = qi(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Ki = Symbol("radix.slottable");
function Xi(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Ki;
}
function qi(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Zi(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
function Dn(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Dn(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Mn() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Dn(e)) && (n && (n += " "), n += t);
  return n;
}
const Zr = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Jr = Mn, Ji = (e, t) => (r) => {
  var n;
  if ((t == null ? void 0 : t.variants) == null) return Jr(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: o, defaultVariants: i } = t, a = Object.keys(o).map((u) => {
    const p = r == null ? void 0 : r[u], d = i == null ? void 0 : i[u];
    if (p === null) return null;
    const h = Zr(p) || Zr(d);
    return o[u][h];
  }), s = r && Object.entries(r).reduce((u, p) => {
    let [d, h] = p;
    return h === void 0 || (u[d] = h), u;
  }, {}), c = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, p) => {
    let { class: d, className: h, ...g } = p;
    return Object.entries(g).every((x) => {
      let [f, y] = x;
      return Array.isArray(y) ? y.includes({
        ...i,
        ...s
      }[f]) : {
        ...i,
        ...s
      }[f] === y;
    }) ? [
      ...u,
      d,
      h
    ] : u;
  }, []);
  return Jr(e, a, c, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
}, Er = "-", Qi = (e) => {
  const t = ts(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (a) => {
      const s = a.split(Er);
      return s[0] === "" && s.length !== 1 && s.shift(), Ln(s, t) || es(a);
    },
    getConflictingClassGroupIds: (a, s) => {
      const c = r[a] || [];
      return s && n[a] ? [...c, ...n[a]] : c;
    }
  };
}, Ln = (e, t) => {
  var a;
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), o = n ? Ln(e.slice(1), n) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const i = e.join(Er);
  return (a = t.validators.find(({
    validator: s
  }) => s(i))) == null ? void 0 : a.classGroupId;
}, Qr = /^\[(.+)\]$/, es = (e) => {
  if (Qr.test(e)) {
    const t = Qr.exec(e)[1], r = t == null ? void 0 : t.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, ts = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return ns(Object.entries(e.classGroups), r).forEach(([i, a]) => {
    dr(a, n, i, t);
  }), n;
}, dr = (e, t, r, n) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const i = o === "" ? t : en(t, o);
      i.classGroupId = r;
      return;
    }
    if (typeof o == "function") {
      if (rs(o)) {
        dr(o(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: r
      });
      return;
    }
    Object.entries(o).forEach(([i, a]) => {
      dr(a, en(t, i), r, n);
    });
  });
}, en = (e, t) => {
  let r = e;
  return t.split(Er).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, rs = (e) => e.isThemeGetter, ns = (e, t) => t ? e.map(([r, n]) => {
  const o = n.map((i) => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([a, s]) => [t + a, s])) : i);
  return [r, o];
}) : e, os = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const o = (i, a) => {
    r.set(i, a), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(i) {
      let a = r.get(i);
      if (a !== void 0)
        return a;
      if ((a = n.get(i)) !== void 0)
        return o(i, a), a;
    },
    set(i, a) {
      r.has(i) ? r.set(i, a) : o(i, a);
    }
  };
}, $n = "!", is = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, o = t[0], i = t.length, a = (s) => {
    const c = [];
    let u = 0, p = 0, d;
    for (let y = 0; y < s.length; y++) {
      let w = s[y];
      if (u === 0) {
        if (w === o && (n || s.slice(y, y + i) === t)) {
          c.push(s.slice(p, y)), p = y + i;
          continue;
        }
        if (w === "/") {
          d = y;
          continue;
        }
      }
      w === "[" ? u++ : w === "]" && u--;
    }
    const h = c.length === 0 ? s : s.substring(p), g = h.startsWith($n), x = g ? h.substring(1) : h, f = d && d > p ? d - p : void 0;
    return {
      modifiers: c,
      hasImportantModifier: g,
      baseClassName: x,
      maybePostfixModifierPosition: f
    };
  };
  return r ? (s) => r({
    className: s,
    parseClassName: a
  }) : a;
}, ss = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, as = (e) => ({
  cache: os(e.cacheSize),
  parseClassName: is(e),
  ...Qi(e)
}), ls = /\s+/, cs = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: o
  } = t, i = [], a = e.trim().split(ls);
  let s = "";
  for (let c = a.length - 1; c >= 0; c -= 1) {
    const u = a[c], {
      modifiers: p,
      hasImportantModifier: d,
      baseClassName: h,
      maybePostfixModifierPosition: g
    } = r(u);
    let x = !!g, f = n(x ? h.substring(0, g) : h);
    if (!f) {
      if (!x) {
        s = u + (s.length > 0 ? " " + s : s);
        continue;
      }
      if (f = n(h), !f) {
        s = u + (s.length > 0 ? " " + s : s);
        continue;
      }
      x = !1;
    }
    const y = ss(p).join(":"), w = d ? y + $n : y, v = w + f;
    if (i.includes(v))
      continue;
    i.push(v);
    const S = o(f, x);
    for (let E = 0; E < S.length; ++E) {
      const R = S[E];
      i.push(w + R);
    }
    s = u + (s.length > 0 ? " " + s : s);
  }
  return s;
};
function us() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Fn(t)) && (n && (n += " "), n += r);
  return n;
}
const Fn = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = Fn(e[n])) && (r && (r += " "), r += t);
  return r;
};
function ds(e, ...t) {
  let r, n, o, i = a;
  function a(c) {
    const u = t.reduce((p, d) => d(p), e());
    return r = as(u), n = r.cache.get, o = r.cache.set, i = s, s(c);
  }
  function s(c) {
    const u = n(c);
    if (u)
      return u;
    const p = cs(c, r);
    return o(c, p), p;
  }
  return function() {
    return i(us.apply(null, arguments));
  };
}
const ne = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Wn = /^\[(?:([a-z-]+):)?(.+)\]$/i, fs = /^\d+\/\d+$/, ps = /* @__PURE__ */ new Set(["px", "full", "screen"]), ms = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, hs = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, gs = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/, vs = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ys = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, De = (e) => nt(e) || ps.has(e) || fs.test(e), Fe = (e) => at(e, "length", Ps), nt = (e) => !!e && !Number.isNaN(Number(e)), Jt = (e) => at(e, "number", nt), mt = (e) => !!e && Number.isInteger(Number(e)), bs = (e) => e.endsWith("%") && nt(e.slice(0, -1)), z = (e) => Wn.test(e), We = (e) => ms.test(e), xs = /* @__PURE__ */ new Set(["length", "size", "percentage"]), ws = (e) => at(e, xs, Vn), Ss = (e) => at(e, "position", Vn), Es = /* @__PURE__ */ new Set(["image", "url"]), Cs = (e) => at(e, Es, _s), Rs = (e) => at(e, "", As), ht = () => !0, at = (e, t, r) => {
  const n = Wn.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, Ps = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  hs.test(e) && !gs.test(e)
), Vn = () => !1, As = (e) => vs.test(e), _s = (e) => ys.test(e), Os = () => {
  const e = ne("colors"), t = ne("spacing"), r = ne("blur"), n = ne("brightness"), o = ne("borderColor"), i = ne("borderRadius"), a = ne("borderSpacing"), s = ne("borderWidth"), c = ne("contrast"), u = ne("grayscale"), p = ne("hueRotate"), d = ne("invert"), h = ne("gap"), g = ne("gradientColorStops"), x = ne("gradientColorStopPositions"), f = ne("inset"), y = ne("margin"), w = ne("opacity"), v = ne("padding"), S = ne("saturate"), E = ne("scale"), R = ne("sepia"), A = ne("skew"), P = ne("space"), L = ne("translate"), H = () => ["auto", "contain", "none"], V = () => ["auto", "hidden", "clip", "visible", "scroll"], F = () => ["auto", z, t], T = () => [z, t], W = () => ["", De, Fe], j = () => ["auto", nt, z], Z = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], M = () => ["solid", "dashed", "dotted", "double", "none"], G = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], X = () => ["", "0", z], oe = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], te = () => [nt, z];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ht],
      spacing: [De, Fe],
      blur: ["none", "", We, z],
      brightness: te(),
      borderColor: [e],
      borderRadius: ["none", "", "full", We, z],
      borderSpacing: T(),
      borderWidth: W(),
      contrast: te(),
      grayscale: X(),
      hueRotate: te(),
      invert: X(),
      gap: T(),
      gradientColorStops: [e],
      gradientColorStopPositions: [bs, Fe],
      inset: F(),
      margin: F(),
      opacity: te(),
      padding: T(),
      saturate: te(),
      scale: te(),
      sepia: X(),
      skew: te(),
      space: T(),
      translate: T()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", z]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [We]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": oe()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": oe()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...Z(), z]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: V()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": V()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": V()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: H()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": H()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": H()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [f]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [f]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [f]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [f]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [f]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [f]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [f]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [f]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [f]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", mt, z]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: F()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", z]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: X()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: X()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", mt, z]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ht]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", mt, z]
        }, z]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": j()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": j()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ht]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [mt, z]
        }, z]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": j()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": j()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", z]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", z]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [h]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [h]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [h]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...I()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...I(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [...I(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [v]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [v]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [v]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [v]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [v]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [v]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [v]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [v]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [v]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [y]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [y]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [y]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [y]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [y]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [y]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [y]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [y]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [y]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [P]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [P]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", z, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [z, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [z, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [We]
        }, We]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [z, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [z, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [z, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [z, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", We, Fe]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Jt]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ht]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", z]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", nt, Jt]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", De, z]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", z]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", z]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [w]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [w]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...M(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", De, Fe]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", De, z]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: T()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", z]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", z]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [w]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...Z(), Ss]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", ws]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Cs]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [x]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [x]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [x]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [g]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [g]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [g]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [i]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [i]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [i]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [i]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [i]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [i]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [i]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [i]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [i]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [i]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [i]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [i]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [i]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [i]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [i]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [s]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [s]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [s]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [s]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [s]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [s]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [s]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [s]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [s]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [w]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...M(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [s]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [s]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [w]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: M()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [o]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [o]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [o]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [o]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [o]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [o]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [o]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [o]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [o]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [o]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...M()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [De, z]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [De, Fe]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: W()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [w]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [De, Fe]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", We, Rs]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ht]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [w]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...G(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": G()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [r]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [n]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [c]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", We, z]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [u]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [p]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [d]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [S]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [R]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [r]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [n]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [c]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [u]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [p]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [d]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [w]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [S]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [R]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [a]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [a]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [a]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", z]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: te()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", z]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: te()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", z]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [E]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [E]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [E]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [mt, z]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [L]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [L]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [A]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [A]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", z]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", z]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": T()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": T()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": T()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": T()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": T()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": T()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": T()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": T()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": T()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": T()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": T()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": T()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": T()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": T()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": T()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": T()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": T()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": T()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", z]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [De, Fe, Jt]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, Ts = /* @__PURE__ */ ds(Os);
function Ne(...e) {
  return Ts(Mn(e));
}
const Ns = Ji(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function xt({
  className: e,
  variant: t,
  size: r,
  asChild: n = !1,
  ...o
}) {
  const i = n ? Yi : "button";
  return /* @__PURE__ */ b.jsx(
    i,
    {
      "data-slot": "button",
      className: Ne(Ns({ variant: t, size: r, className: e })),
      ...o
    }
  );
}
function ks(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a);
    s.displayName = i + "Context";
    const c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, Is(o, ...t)];
}
function Is(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
function Be(e) {
  const t = l.useRef(e);
  return l.useEffect(() => {
    t.current = e;
  }), l.useMemo(() => (...r) => {
    var n;
    return (n = t.current) == null ? void 0 : n.call(t, ...r);
  }, []);
}
var me = globalThis != null && globalThis.document ? l.useLayoutEffect : () => {
}, js = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Cr = js.reduce((e, t) => {
  const r = /* @__PURE__ */ jn(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), fr = { exports: {} }, Qt = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tn;
function Ds() {
  if (tn) return Qt;
  tn = 1;
  var e = Re;
  function t(d, h) {
    return d === h && (d !== 0 || 1 / d === 1 / h) || d !== d && h !== h;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useState, o = e.useEffect, i = e.useLayoutEffect, a = e.useDebugValue;
  function s(d, h) {
    var g = h(), x = n({ inst: { value: g, getSnapshot: h } }), f = x[0].inst, y = x[1];
    return i(
      function() {
        f.value = g, f.getSnapshot = h, c(f) && y({ inst: f });
      },
      [d, g, h]
    ), o(
      function() {
        return c(f) && y({ inst: f }), d(function() {
          c(f) && y({ inst: f });
        });
      },
      [d]
    ), a(g), g;
  }
  function c(d) {
    var h = d.getSnapshot;
    d = d.value;
    try {
      var g = h();
      return !r(d, g);
    } catch {
      return !0;
    }
  }
  function u(d, h) {
    return h();
  }
  var p = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? u : s;
  return Qt.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : p, Qt;
}
var er = {};
/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rn;
function Ms() {
  return rn || (rn = 1, process.env.NODE_ENV !== "production" && function() {
    function e(g, x) {
      return g === x && (g !== 0 || 1 / g === 1 / x) || g !== g && x !== x;
    }
    function t(g, x) {
      p || o.startTransition === void 0 || (p = !0, console.error(
        "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
      ));
      var f = x();
      if (!d) {
        var y = x();
        i(f, y) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), d = !0);
      }
      y = a({
        inst: { value: f, getSnapshot: x }
      });
      var w = y[0].inst, v = y[1];
      return c(
        function() {
          w.value = f, w.getSnapshot = x, r(w) && v({ inst: w });
        },
        [g, f, x]
      ), s(
        function() {
          return r(w) && v({ inst: w }), g(function() {
            r(w) && v({ inst: w });
          });
        },
        [g]
      ), u(f), f;
    }
    function r(g) {
      var x = g.getSnapshot;
      g = g.value;
      try {
        var f = x();
        return !i(g, f);
      } catch {
        return !0;
      }
    }
    function n(g, x) {
      return x();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var o = Re, i = typeof Object.is == "function" ? Object.is : e, a = o.useState, s = o.useEffect, c = o.useLayoutEffect, u = o.useDebugValue, p = !1, d = !1, h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? n : t;
    er.useSyncExternalStore = o.useSyncExternalStore !== void 0 ? o.useSyncExternalStore : h, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), er;
}
process.env.NODE_ENV === "production" ? fr.exports = Ds() : fr.exports = Ms();
var Ls = fr.exports;
function $s() {
  return Ls.useSyncExternalStore(
    Fs,
    () => !0,
    () => !1
  );
}
function Fs() {
  return () => {
  };
}
var Rr = "Avatar", [Ws] = ks(Rr), [Vs, Bn] = Ws(Rr), zn = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, ...n } = e, [o, i] = l.useState("idle");
    return /* @__PURE__ */ b.jsx(
      Vs,
      {
        scope: r,
        imageLoadingStatus: o,
        onImageLoadingStatusChange: i,
        children: /* @__PURE__ */ b.jsx(Cr.span, { ...n, ref: t })
      }
    );
  }
);
zn.displayName = Rr;
var Hn = "AvatarImage", Un = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, src: n, onLoadingStatusChange: o = () => {
    }, ...i } = e, a = Bn(Hn, r), s = Bs(n, i), c = Be((u) => {
      o(u), a.onImageLoadingStatusChange(u);
    });
    return me(() => {
      s !== "idle" && c(s);
    }, [s, c]), s === "loaded" ? /* @__PURE__ */ b.jsx(Cr.img, { ...i, ref: t, src: n }) : null;
  }
);
Un.displayName = Hn;
var Yn = "AvatarFallback", Gn = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: r, delayMs: n, ...o } = e, i = Bn(Yn, r), [a, s] = l.useState(n === void 0);
    return l.useEffect(() => {
      if (n !== void 0) {
        const c = window.setTimeout(() => s(!0), n);
        return () => window.clearTimeout(c);
      }
    }, [n]), a && i.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ b.jsx(Cr.span, { ...o, ref: t }) : null;
  }
);
Gn.displayName = Yn;
function nn(e, t) {
  return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function Bs(e, { referrerPolicy: t, crossOrigin: r }) {
  const n = $s(), o = l.useRef(null), i = n ? (o.current || (o.current = new window.Image()), o.current) : null, [a, s] = l.useState(
    () => nn(i, e)
  );
  return me(() => {
    s(nn(i, e));
  }, [i, e]), me(() => {
    const c = (d) => () => {
      s(d);
    };
    if (!i) return;
    const u = c("loaded"), p = c("error");
    return i.addEventListener("load", u), i.addEventListener("error", p), t && (i.referrerPolicy = t), typeof r == "string" && (i.crossOrigin = r), () => {
      i.removeEventListener("load", u), i.removeEventListener("error", p);
    };
  }, [i, r, t]), a;
}
var zs = zn, Hs = Un, Us = Gn;
function Ys({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    zs,
    {
      "data-slot": "avatar",
      className: Ne(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        e
      ),
      ...t
    }
  );
}
function Gs({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Hs,
    {
      "data-slot": "avatar-image",
      className: Ne("aspect-square size-full", e),
      ...t
    }
  );
}
function Ks({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Us,
    {
      "data-slot": "avatar-fallback",
      className: Ne(
        "bg-muted flex size-full items-center justify-center rounded-full",
        e
      ),
      ...t
    }
  );
}
function on(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
function ue(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(o) {
    if (e == null || e(o), r === !1 || !o.defaultPrevented)
      return t == null ? void 0 : t(o);
  };
}
function Xs(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, qs(o, ...t)];
}
function qs(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  const t = /* @__PURE__ */ Zs(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Qs);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = ta(o), s = ea(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Js = Symbol("radix.slottable");
function Qs(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Js;
}
function ea(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function ta(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
function ra(e) {
  const t = e + "CollectionProvider", [r, n] = Xs(t), [o, i] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), a = (f) => {
    const { scope: y, children: w } = f, v = Re.useRef(null), S = Re.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ b.jsx(o, { scope: y, itemMap: S, collectionRef: v, children: w });
  };
  a.displayName = t;
  const s = e + "CollectionSlot", c = /* @__PURE__ */ sn(s), u = Re.forwardRef(
    (f, y) => {
      const { scope: w, children: v } = f, S = i(s, w), E = pe(y, S.collectionRef);
      return /* @__PURE__ */ b.jsx(c, { ref: E, children: v });
    }
  );
  u.displayName = s;
  const p = e + "CollectionItemSlot", d = "data-radix-collection-item", h = /* @__PURE__ */ sn(p), g = Re.forwardRef(
    (f, y) => {
      const { scope: w, children: v, ...S } = f, E = Re.useRef(null), R = pe(y, E), A = i(p, w);
      return Re.useEffect(() => (A.itemMap.set(E, { ref: E, ...S }), () => void A.itemMap.delete(E))), /* @__PURE__ */ b.jsx(h, { [d]: "", ref: R, children: v });
    }
  );
  g.displayName = p;
  function x(f) {
    const y = i(e + "CollectionConsumer", f);
    return Re.useCallback(() => {
      const v = y.collectionRef.current;
      if (!v) return [];
      const S = Array.from(v.querySelectorAll(`[${d}]`));
      return Array.from(y.itemMap.values()).sort(
        (A, P) => S.indexOf(A.ref.current) - S.indexOf(P.ref.current)
      );
    }, [y.collectionRef, y.itemMap]);
  }
  return [
    { Provider: a, Slot: u, ItemSlot: g },
    x,
    n
  ];
}
function na(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, oa(o, ...t)];
}
function oa(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
var ia = l.createContext(void 0);
function sa(e) {
  const t = l.useContext(ia);
  return e || t || "ltr";
}
// @__NO_SIDE_EFFECTS__
function aa(e) {
  const t = /* @__PURE__ */ la(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(ua);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function la(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = fa(o), s = da(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var ca = Symbol("radix.slottable");
function ua(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ca;
}
function da(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function fa(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var pa = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Kn = pa.reduce((e, t) => {
  const r = /* @__PURE__ */ aa(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {});
function ma(e, t) {
  e && Dt.flushSync(() => e.dispatchEvent(t));
}
function ha(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Be(e);
  l.useEffect(() => {
    const n = (o) => {
      o.key === "Escape" && r(o);
    };
    return t.addEventListener("keydown", n, { capture: !0 }), () => t.removeEventListener("keydown", n, { capture: !0 });
  }, [r, t]);
}
var ga = "DismissableLayer", pr = "dismissableLayer.update", va = "dismissableLayer.pointerDownOutside", ya = "dismissableLayer.focusOutside", an, Xn = l.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), qn = l.forwardRef(
  (e, t) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: n,
      onPointerDownOutside: o,
      onFocusOutside: i,
      onInteractOutside: a,
      onDismiss: s,
      ...c
    } = e, u = l.useContext(Xn), [p, d] = l.useState(null), h = (p == null ? void 0 : p.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, g] = l.useState({}), x = pe(t, (P) => d(P)), f = Array.from(u.layers), [y] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), w = f.indexOf(y), v = p ? f.indexOf(p) : -1, S = u.layersWithOutsidePointerEventsDisabled.size > 0, E = v >= w, R = wa((P) => {
      const L = P.target, H = [...u.branches].some((V) => V.contains(L));
      !E || H || (o == null || o(P), a == null || a(P), P.defaultPrevented || s == null || s());
    }, h), A = Sa((P) => {
      const L = P.target;
      [...u.branches].some((V) => V.contains(L)) || (i == null || i(P), a == null || a(P), P.defaultPrevented || s == null || s());
    }, h);
    return ha((P) => {
      v === u.layers.size - 1 && (n == null || n(P), !P.defaultPrevented && s && (P.preventDefault(), s()));
    }, h), l.useEffect(() => {
      if (p)
        return r && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (an = h.body.style.pointerEvents, h.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(p)), u.layers.add(p), ln(), () => {
          r && u.layersWithOutsidePointerEventsDisabled.size === 1 && (h.body.style.pointerEvents = an);
        };
    }, [p, h, r, u]), l.useEffect(() => () => {
      p && (u.layers.delete(p), u.layersWithOutsidePointerEventsDisabled.delete(p), ln());
    }, [p, u]), l.useEffect(() => {
      const P = () => g({});
      return document.addEventListener(pr, P), () => document.removeEventListener(pr, P);
    }, []), /* @__PURE__ */ b.jsx(
      Kn.div,
      {
        ...c,
        ref: x,
        style: {
          pointerEvents: S ? E ? "auto" : "none" : void 0,
          ...e.style
        },
        onFocusCapture: ue(e.onFocusCapture, A.onFocusCapture),
        onBlurCapture: ue(e.onBlurCapture, A.onBlurCapture),
        onPointerDownCapture: ue(
          e.onPointerDownCapture,
          R.onPointerDownCapture
        )
      }
    );
  }
);
qn.displayName = ga;
var ba = "DismissableLayerBranch", xa = l.forwardRef((e, t) => {
  const r = l.useContext(Xn), n = l.useRef(null), o = pe(t, n);
  return l.useEffect(() => {
    const i = n.current;
    if (i)
      return r.branches.add(i), () => {
        r.branches.delete(i);
      };
  }, [r.branches]), /* @__PURE__ */ b.jsx(Kn.div, { ...e, ref: o });
});
xa.displayName = ba;
function wa(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Be(e), n = l.useRef(!1), o = l.useRef(() => {
  });
  return l.useEffect(() => {
    const i = (s) => {
      if (s.target && !n.current) {
        let c = function() {
          Zn(
            va,
            r,
            u,
            { discrete: !0 }
          );
        };
        const u = { originalEvent: s };
        s.pointerType === "touch" ? (t.removeEventListener("click", o.current), o.current = c, t.addEventListener("click", o.current, { once: !0 })) : c();
      } else
        t.removeEventListener("click", o.current);
      n.current = !1;
    }, a = window.setTimeout(() => {
      t.addEventListener("pointerdown", i);
    }, 0);
    return () => {
      window.clearTimeout(a), t.removeEventListener("pointerdown", i), t.removeEventListener("click", o.current);
    };
  }, [t, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => n.current = !0
  };
}
function Sa(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Be(e), n = l.useRef(!1);
  return l.useEffect(() => {
    const o = (i) => {
      i.target && !n.current && Zn(ya, r, { originalEvent: i }, {
        discrete: !1
      });
    };
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, r]), {
    onFocusCapture: () => n.current = !0,
    onBlurCapture: () => n.current = !1
  };
}
function ln() {
  const e = new CustomEvent(pr);
  document.dispatchEvent(e);
}
function Zn(e, t, r, { discrete: n }) {
  const o = r.originalEvent.target, i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && o.addEventListener(e, t, { once: !0 }), n ? ma(o, i) : o.dispatchEvent(i);
}
var tr = 0;
function Ea() {
  l.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", e[0] ?? cn()), document.body.insertAdjacentElement("beforeend", e[1] ?? cn()), tr++, () => {
      tr === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((t) => t.remove()), tr--;
    };
  }, []);
}
function cn() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
// @__NO_SIDE_EFFECTS__
function Ca(e) {
  const t = /* @__PURE__ */ Ra(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Aa);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Ra(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Oa(o), s = _a(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Pa = Symbol("radix.slottable");
function Aa(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Pa;
}
function _a(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Oa(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Ta = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Na = Ta.reduce((e, t) => {
  const r = /* @__PURE__ */ Ca(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), rr = "focusScope.autoFocusOnMount", nr = "focusScope.autoFocusOnUnmount", un = { bubbles: !1, cancelable: !0 }, ka = "FocusScope", Jn = l.forwardRef((e, t) => {
  const {
    loop: r = !1,
    trapped: n = !1,
    onMountAutoFocus: o,
    onUnmountAutoFocus: i,
    ...a
  } = e, [s, c] = l.useState(null), u = Be(o), p = Be(i), d = l.useRef(null), h = pe(t, (f) => c(f)), g = l.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  l.useEffect(() => {
    if (n) {
      let f = function(S) {
        if (g.paused || !s) return;
        const E = S.target;
        s.contains(E) ? d.current = E : Ve(d.current, { select: !0 });
      }, y = function(S) {
        if (g.paused || !s) return;
        const E = S.relatedTarget;
        E !== null && (s.contains(E) || Ve(d.current, { select: !0 }));
      }, w = function(S) {
        if (document.activeElement === document.body)
          for (const R of S)
            R.removedNodes.length > 0 && Ve(s);
      };
      document.addEventListener("focusin", f), document.addEventListener("focusout", y);
      const v = new MutationObserver(w);
      return s && v.observe(s, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", f), document.removeEventListener("focusout", y), v.disconnect();
      };
    }
  }, [n, s, g.paused]), l.useEffect(() => {
    if (s) {
      fn.add(g);
      const f = document.activeElement;
      if (!s.contains(f)) {
        const w = new CustomEvent(rr, un);
        s.addEventListener(rr, u), s.dispatchEvent(w), w.defaultPrevented || (Ia($a(Qn(s)), { select: !0 }), document.activeElement === f && Ve(s));
      }
      return () => {
        s.removeEventListener(rr, u), setTimeout(() => {
          const w = new CustomEvent(nr, un);
          s.addEventListener(nr, p), s.dispatchEvent(w), w.defaultPrevented || Ve(f ?? document.body, { select: !0 }), s.removeEventListener(nr, p), fn.remove(g);
        }, 0);
      };
    }
  }, [s, u, p, g]);
  const x = l.useCallback(
    (f) => {
      if (!r && !n || g.paused) return;
      const y = f.key === "Tab" && !f.altKey && !f.ctrlKey && !f.metaKey, w = document.activeElement;
      if (y && w) {
        const v = f.currentTarget, [S, E] = ja(v);
        S && E ? !f.shiftKey && w === E ? (f.preventDefault(), r && Ve(S, { select: !0 })) : f.shiftKey && w === S && (f.preventDefault(), r && Ve(E, { select: !0 })) : w === v && f.preventDefault();
      }
    },
    [r, n, g.paused]
  );
  return /* @__PURE__ */ b.jsx(Na.div, { tabIndex: -1, ...a, ref: h, onKeyDown: x });
});
Jn.displayName = ka;
function Ia(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const n of e)
    if (Ve(n, { select: t }), document.activeElement !== r) return;
}
function ja(e) {
  const t = Qn(e), r = dn(t, e), n = dn(t.reverse(), e);
  return [r, n];
}
function Qn(e) {
  const t = [], r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) => {
      const o = n.tagName === "INPUT" && n.type === "hidden";
      return n.disabled || n.hidden || o ? NodeFilter.FILTER_SKIP : n.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) t.push(r.currentNode);
  return t;
}
function dn(e, t) {
  for (const r of e)
    if (!Da(r, { upTo: t })) return r;
}
function Da(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Ma(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ve(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== r && Ma(e) && t && e.select();
  }
}
var fn = La();
function La() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = pn(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = pn(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
function pn(e, t) {
  const r = [...e], n = r.indexOf(t);
  return n !== -1 && r.splice(n, 1), r;
}
function $a(e) {
  return e.filter((t) => t.tagName !== "A");
}
var Fa = l[" useId ".trim().toString()] || (() => {
}), Wa = 0;
function Pr(e) {
  const [t, r] = l.useState(Fa());
  return me(() => {
    r((n) => n ?? String(Wa++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
const Va = ["top", "right", "bottom", "left"], ze = Math.min, be = Math.max, Tt = Math.round, wt = Math.floor, Te = (e) => ({
  x: e,
  y: e
}), Ba = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, za = {
  start: "end",
  end: "start"
};
function mr(e, t, r) {
  return be(e, ze(t, r));
}
function Me(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Le(e) {
  return e.split("-")[0];
}
function lt(e) {
  return e.split("-")[1];
}
function Ar(e) {
  return e === "x" ? "y" : "x";
}
function _r(e) {
  return e === "y" ? "height" : "width";
}
const Ha = /* @__PURE__ */ new Set(["top", "bottom"]);
function Oe(e) {
  return Ha.has(Le(e)) ? "y" : "x";
}
function Or(e) {
  return Ar(Oe(e));
}
function Ua(e, t, r) {
  r === void 0 && (r = !1);
  const n = lt(e), o = Or(e), i = _r(o);
  let a = o === "x" ? n === (r ? "end" : "start") ? "right" : "left" : n === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = Nt(a)), [a, Nt(a)];
}
function Ya(e) {
  const t = Nt(e);
  return [hr(e), t, hr(t)];
}
function hr(e) {
  return e.replace(/start|end/g, (t) => za[t]);
}
const mn = ["left", "right"], hn = ["right", "left"], Ga = ["top", "bottom"], Ka = ["bottom", "top"];
function Xa(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? hn : mn : t ? mn : hn;
    case "left":
    case "right":
      return t ? Ga : Ka;
    default:
      return [];
  }
}
function qa(e, t, r, n) {
  const o = lt(e);
  let i = Xa(Le(e), r === "start", n);
  return o && (i = i.map((a) => a + "-" + o), t && (i = i.concat(i.map(hr)))), i;
}
function Nt(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Ba[t]);
}
function Za(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function eo(e) {
  return typeof e != "number" ? Za(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function kt(e) {
  const {
    x: t,
    y: r,
    width: n,
    height: o
  } = e;
  return {
    width: n,
    height: o,
    top: r,
    left: t,
    right: t + n,
    bottom: r + o,
    x: t,
    y: r
  };
}
function gn(e, t, r) {
  let {
    reference: n,
    floating: o
  } = e;
  const i = Oe(t), a = Or(t), s = _r(a), c = Le(t), u = i === "y", p = n.x + n.width / 2 - o.width / 2, d = n.y + n.height / 2 - o.height / 2, h = n[s] / 2 - o[s] / 2;
  let g;
  switch (c) {
    case "top":
      g = {
        x: p,
        y: n.y - o.height
      };
      break;
    case "bottom":
      g = {
        x: p,
        y: n.y + n.height
      };
      break;
    case "right":
      g = {
        x: n.x + n.width,
        y: d
      };
      break;
    case "left":
      g = {
        x: n.x - o.width,
        y: d
      };
      break;
    default:
      g = {
        x: n.x,
        y: n.y
      };
  }
  switch (lt(t)) {
    case "start":
      g[a] -= h * (r && u ? -1 : 1);
      break;
    case "end":
      g[a] += h * (r && u ? -1 : 1);
      break;
  }
  return g;
}
async function Ja(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
    x: n,
    y: o,
    platform: i,
    rects: a,
    elements: s,
    strategy: c
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: p = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: g = 0
  } = Me(t, e), x = eo(g), y = s[h ? d === "floating" ? "reference" : "floating" : d], w = kt(await i.getClippingRect({
    element: (r = await (i.isElement == null ? void 0 : i.isElement(y))) == null || r ? y : y.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: u,
    rootBoundary: p,
    strategy: c
  })), v = d === "floating" ? {
    x: n,
    y: o,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), E = await (i.isElement == null ? void 0 : i.isElement(S)) ? await (i.getScale == null ? void 0 : i.getScale(S)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, R = kt(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: v,
    offsetParent: S,
    strategy: c
  }) : v);
  return {
    top: (w.top - R.top + x.top) / E.y,
    bottom: (R.bottom - w.bottom + x.bottom) / E.y,
    left: (w.left - R.left + x.left) / E.x,
    right: (R.right - w.right + x.right) / E.x
  };
}
const Qa = async (e, t, r) => {
  const {
    placement: n = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: a
  } = r, s = i.filter(Boolean), c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: p,
    y: d
  } = gn(u, n, c), h = n, g = {}, x = 0;
  for (let y = 0; y < s.length; y++) {
    var f;
    const {
      name: w,
      fn: v
    } = s[y], {
      x: S,
      y: E,
      data: R,
      reset: A
    } = await v({
      x: p,
      y: d,
      initialPlacement: n,
      placement: h,
      strategy: o,
      middlewareData: g,
      rects: u,
      platform: {
        ...a,
        detectOverflow: (f = a.detectOverflow) != null ? f : Ja
      },
      elements: {
        reference: e,
        floating: t
      }
    });
    p = S ?? p, d = E ?? d, g = {
      ...g,
      [w]: {
        ...g[w],
        ...R
      }
    }, A && x <= 50 && (x++, typeof A == "object" && (A.placement && (h = A.placement), A.rects && (u = A.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : A.rects), {
      x: p,
      y: d
    } = gn(u, h, c)), y = -1);
  }
  return {
    x: p,
    y: d,
    placement: h,
    strategy: o,
    middlewareData: g
  };
}, el = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: r,
      y: n,
      placement: o,
      rects: i,
      platform: a,
      elements: s,
      middlewareData: c
    } = t, {
      element: u,
      padding: p = 0
    } = Me(e, t) || {};
    if (u == null)
      return {};
    const d = eo(p), h = {
      x: r,
      y: n
    }, g = Or(o), x = _r(g), f = await a.getDimensions(u), y = g === "y", w = y ? "top" : "left", v = y ? "bottom" : "right", S = y ? "clientHeight" : "clientWidth", E = i.reference[x] + i.reference[g] - h[g] - i.floating[x], R = h[g] - i.reference[g], A = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u));
    let P = A ? A[S] : 0;
    (!P || !await (a.isElement == null ? void 0 : a.isElement(A))) && (P = s.floating[S] || i.floating[x]);
    const L = E / 2 - R / 2, H = P / 2 - f[x] / 2 - 1, V = ze(d[w], H), F = ze(d[v], H), T = V, W = P - f[x] - F, j = P / 2 - f[x] / 2 + L, Z = mr(T, j, W), M = !c.arrow && lt(o) != null && j !== Z && i.reference[x] / 2 - (j < T ? V : F) - f[x] / 2 < 0, G = M ? j < T ? j - T : j - W : 0;
    return {
      [g]: h[g] + G,
      data: {
        [g]: Z,
        centerOffset: j - Z - G,
        ...M && {
          alignmentOffset: G
        }
      },
      reset: M
    };
  }
}), tl = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var r, n;
      const {
        placement: o,
        middlewareData: i,
        rects: a,
        initialPlacement: s,
        platform: c,
        elements: u
      } = t, {
        mainAxis: p = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: x = "none",
        flipAlignment: f = !0,
        ...y
      } = Me(e, t);
      if ((r = i.arrow) != null && r.alignmentOffset)
        return {};
      const w = Le(o), v = Oe(s), S = Le(s) === s, E = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), R = h || (S || !f ? [Nt(s)] : Ya(s)), A = x !== "none";
      !h && A && R.push(...qa(s, f, x, E));
      const P = [s, ...R], L = await c.detectOverflow(t, y), H = [];
      let V = ((n = i.flip) == null ? void 0 : n.overflows) || [];
      if (p && H.push(L[w]), d) {
        const j = Ua(o, a, E);
        H.push(L[j[0]], L[j[1]]);
      }
      if (V = [...V, {
        placement: o,
        overflows: H
      }], !H.every((j) => j <= 0)) {
        var F, T;
        const j = (((F = i.flip) == null ? void 0 : F.index) || 0) + 1, Z = P[j];
        if (Z && (!(d === "alignment" ? v !== Oe(Z) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        V.every((I) => Oe(I.placement) === v ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: j,
              overflows: V
            },
            reset: {
              placement: Z
            }
          };
        let M = (T = V.filter((G) => G.overflows[0] <= 0).sort((G, I) => G.overflows[1] - I.overflows[1])[0]) == null ? void 0 : T.placement;
        if (!M)
          switch (g) {
            case "bestFit": {
              var W;
              const G = (W = V.filter((I) => {
                if (A) {
                  const X = Oe(I.placement);
                  return X === v || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  X === "y";
                }
                return !0;
              }).map((I) => [I.placement, I.overflows.filter((X) => X > 0).reduce((X, oe) => X + oe, 0)]).sort((I, X) => I[1] - X[1])[0]) == null ? void 0 : W[0];
              G && (M = G);
              break;
            }
            case "initialPlacement":
              M = s;
              break;
          }
        if (o !== M)
          return {
            reset: {
              placement: M
            }
          };
      }
      return {};
    }
  };
};
function vn(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function yn(e) {
  return Va.some((t) => e[t] >= 0);
}
const rl = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: r,
        platform: n
      } = t, {
        strategy: o = "referenceHidden",
        ...i
      } = Me(e, t);
      switch (o) {
        case "referenceHidden": {
          const a = await n.detectOverflow(t, {
            ...i,
            elementContext: "reference"
          }), s = vn(a, r.reference);
          return {
            data: {
              referenceHiddenOffsets: s,
              referenceHidden: yn(s)
            }
          };
        }
        case "escaped": {
          const a = await n.detectOverflow(t, {
            ...i,
            altBoundary: !0
          }), s = vn(a, r.floating);
          return {
            data: {
              escapedOffsets: s,
              escaped: yn(s)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, to = /* @__PURE__ */ new Set(["left", "top"]);
async function nl(e, t) {
  const {
    placement: r,
    platform: n,
    elements: o
  } = e, i = await (n.isRTL == null ? void 0 : n.isRTL(o.floating)), a = Le(r), s = lt(r), c = Oe(r) === "y", u = to.has(a) ? -1 : 1, p = i && c ? -1 : 1, d = Me(t, e);
  let {
    mainAxis: h,
    crossAxis: g,
    alignmentAxis: x
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return s && typeof x == "number" && (g = s === "end" ? x * -1 : x), c ? {
    x: g * p,
    y: h * u
  } : {
    x: h * u,
    y: g * p
  };
}
const ol = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var r, n;
      const {
        x: o,
        y: i,
        placement: a,
        middlewareData: s
      } = t, c = await nl(t, e);
      return a === ((r = s.offset) == null ? void 0 : r.placement) && (n = s.arrow) != null && n.alignmentOffset ? {} : {
        x: o + c.x,
        y: i + c.y,
        data: {
          ...c,
          placement: a
        }
      };
    }
  };
}, il = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: r,
        y: n,
        placement: o,
        platform: i
      } = t, {
        mainAxis: a = !0,
        crossAxis: s = !1,
        limiter: c = {
          fn: (w) => {
            let {
              x: v,
              y: S
            } = w;
            return {
              x: v,
              y: S
            };
          }
        },
        ...u
      } = Me(e, t), p = {
        x: r,
        y: n
      }, d = await i.detectOverflow(t, u), h = Oe(Le(o)), g = Ar(h);
      let x = p[g], f = p[h];
      if (a) {
        const w = g === "y" ? "top" : "left", v = g === "y" ? "bottom" : "right", S = x + d[w], E = x - d[v];
        x = mr(S, x, E);
      }
      if (s) {
        const w = h === "y" ? "top" : "left", v = h === "y" ? "bottom" : "right", S = f + d[w], E = f - d[v];
        f = mr(S, f, E);
      }
      const y = c.fn({
        ...t,
        [g]: x,
        [h]: f
      });
      return {
        ...y,
        data: {
          x: y.x - r,
          y: y.y - n,
          enabled: {
            [g]: a,
            [h]: s
          }
        }
      };
    }
  };
}, sl = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        x: r,
        y: n,
        placement: o,
        rects: i,
        middlewareData: a
      } = t, {
        offset: s = 0,
        mainAxis: c = !0,
        crossAxis: u = !0
      } = Me(e, t), p = {
        x: r,
        y: n
      }, d = Oe(o), h = Ar(d);
      let g = p[h], x = p[d];
      const f = Me(s, t), y = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0
      } : {
        mainAxis: 0,
        crossAxis: 0,
        ...f
      };
      if (c) {
        const S = h === "y" ? "height" : "width", E = i.reference[h] - i.floating[S] + y.mainAxis, R = i.reference[h] + i.reference[S] - y.mainAxis;
        g < E ? g = E : g > R && (g = R);
      }
      if (u) {
        var w, v;
        const S = h === "y" ? "width" : "height", E = to.has(Le(o)), R = i.reference[d] - i.floating[S] + (E && ((w = a.offset) == null ? void 0 : w[d]) || 0) + (E ? 0 : y.crossAxis), A = i.reference[d] + i.reference[S] + (E ? 0 : ((v = a.offset) == null ? void 0 : v[d]) || 0) - (E ? y.crossAxis : 0);
        x < R ? x = R : x > A && (x = A);
      }
      return {
        [h]: g,
        [d]: x
      };
    }
  };
}, al = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      var r, n;
      const {
        placement: o,
        rects: i,
        platform: a,
        elements: s
      } = t, {
        apply: c = () => {
        },
        ...u
      } = Me(e, t), p = await a.detectOverflow(t, u), d = Le(o), h = lt(o), g = Oe(o) === "y", {
        width: x,
        height: f
      } = i.floating;
      let y, w;
      d === "top" || d === "bottom" ? (y = d, w = h === (await (a.isRTL == null ? void 0 : a.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (w = d, y = h === "end" ? "top" : "bottom");
      const v = f - p.top - p.bottom, S = x - p.left - p.right, E = ze(f - p[y], v), R = ze(x - p[w], S), A = !t.middlewareData.shift;
      let P = E, L = R;
      if ((r = t.middlewareData.shift) != null && r.enabled.x && (L = S), (n = t.middlewareData.shift) != null && n.enabled.y && (P = v), A && !h) {
        const V = be(p.left, 0), F = be(p.right, 0), T = be(p.top, 0), W = be(p.bottom, 0);
        g ? L = x - 2 * (V !== 0 || F !== 0 ? V + F : be(p.left, p.right)) : P = f - 2 * (T !== 0 || W !== 0 ? T + W : be(p.top, p.bottom));
      }
      await c({
        ...t,
        availableWidth: L,
        availableHeight: P
      });
      const H = await a.getDimensions(s.floating);
      return x !== H.width || f !== H.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Mt() {
  return typeof window < "u";
}
function ct(e) {
  return ro(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function xe(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function je(e) {
  var t;
  return (t = (ro(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ro(e) {
  return Mt() ? e instanceof Node || e instanceof xe(e).Node : !1;
}
function Pe(e) {
  return Mt() ? e instanceof Element || e instanceof xe(e).Element : !1;
}
function ke(e) {
  return Mt() ? e instanceof HTMLElement || e instanceof xe(e).HTMLElement : !1;
}
function bn(e) {
  return !Mt() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof xe(e).ShadowRoot;
}
const ll = /* @__PURE__ */ new Set(["inline", "contents"]);
function bt(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: n,
    display: o
  } = Ae(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + n + r) && !ll.has(o);
}
const cl = /* @__PURE__ */ new Set(["table", "td", "th"]);
function ul(e) {
  return cl.has(ct(e));
}
const dl = [":popover-open", ":modal"];
function Lt(e) {
  return dl.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
const fl = ["transform", "translate", "scale", "rotate", "perspective"], pl = ["transform", "translate", "scale", "rotate", "perspective", "filter"], ml = ["paint", "layout", "strict", "content"];
function Tr(e) {
  const t = Nr(), r = Pe(e) ? Ae(e) : e;
  return fl.some((n) => r[n] ? r[n] !== "none" : !1) || (r.containerType ? r.containerType !== "normal" : !1) || !t && (r.backdropFilter ? r.backdropFilter !== "none" : !1) || !t && (r.filter ? r.filter !== "none" : !1) || pl.some((n) => (r.willChange || "").includes(n)) || ml.some((n) => (r.contain || "").includes(n));
}
function hl(e) {
  let t = He(e);
  for (; ke(t) && !st(t); ) {
    if (Tr(t))
      return t;
    if (Lt(t))
      return null;
    t = He(t);
  }
  return null;
}
function Nr() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
const gl = /* @__PURE__ */ new Set(["html", "body", "#document"]);
function st(e) {
  return gl.has(ct(e));
}
function Ae(e) {
  return xe(e).getComputedStyle(e);
}
function $t(e) {
  return Pe(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function He(e) {
  if (ct(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    bn(e) && e.host || // Fallback.
    je(e)
  );
  return bn(t) ? t.host : t;
}
function no(e) {
  const t = He(e);
  return st(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : ke(t) && bt(t) ? t : no(t);
}
function yt(e, t, r) {
  var n;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const o = no(e), i = o === ((n = e.ownerDocument) == null ? void 0 : n.body), a = xe(o);
  if (i) {
    const s = gr(a);
    return t.concat(a, a.visualViewport || [], bt(o) ? o : [], s && r ? yt(s) : []);
  }
  return t.concat(o, yt(o, [], r));
}
function gr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function oo(e) {
  const t = Ae(e);
  let r = parseFloat(t.width) || 0, n = parseFloat(t.height) || 0;
  const o = ke(e), i = o ? e.offsetWidth : r, a = o ? e.offsetHeight : n, s = Tt(r) !== i || Tt(n) !== a;
  return s && (r = i, n = a), {
    width: r,
    height: n,
    $: s
  };
}
function kr(e) {
  return Pe(e) ? e : e.contextElement;
}
function ot(e) {
  const t = kr(e);
  if (!ke(t))
    return Te(1);
  const r = t.getBoundingClientRect(), {
    width: n,
    height: o,
    $: i
  } = oo(t);
  let a = (i ? Tt(r.width) : r.width) / n, s = (i ? Tt(r.height) : r.height) / o;
  return (!a || !Number.isFinite(a)) && (a = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: a,
    y: s
  };
}
const vl = /* @__PURE__ */ Te(0);
function io(e) {
  const t = xe(e);
  return !Nr() || !t.visualViewport ? vl : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function yl(e, t, r) {
  return t === void 0 && (t = !1), !r || t && r !== xe(e) ? !1 : t;
}
function Ke(e, t, r, n) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const o = e.getBoundingClientRect(), i = kr(e);
  let a = Te(1);
  t && (n ? Pe(n) && (a = ot(n)) : a = ot(e));
  const s = yl(i, r, n) ? io(i) : Te(0);
  let c = (o.left + s.x) / a.x, u = (o.top + s.y) / a.y, p = o.width / a.x, d = o.height / a.y;
  if (i) {
    const h = xe(i), g = n && Pe(n) ? xe(n) : n;
    let x = h, f = gr(x);
    for (; f && n && g !== x; ) {
      const y = ot(f), w = f.getBoundingClientRect(), v = Ae(f), S = w.left + (f.clientLeft + parseFloat(v.paddingLeft)) * y.x, E = w.top + (f.clientTop + parseFloat(v.paddingTop)) * y.y;
      c *= y.x, u *= y.y, p *= y.x, d *= y.y, c += S, u += E, x = xe(f), f = gr(x);
    }
  }
  return kt({
    width: p,
    height: d,
    x: c,
    y: u
  });
}
function Ft(e, t) {
  const r = $t(e).scrollLeft;
  return t ? t.left + r : Ke(je(e)).left + r;
}
function so(e, t) {
  const r = e.getBoundingClientRect(), n = r.left + t.scrollLeft - Ft(e, r), o = r.top + t.scrollTop;
  return {
    x: n,
    y: o
  };
}
function bl(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: n,
    strategy: o
  } = e;
  const i = o === "fixed", a = je(n), s = t ? Lt(t.floating) : !1;
  if (n === a || s && i)
    return r;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Te(1);
  const p = Te(0), d = ke(n);
  if ((d || !d && !i) && ((ct(n) !== "body" || bt(a)) && (c = $t(n)), ke(n))) {
    const g = Ke(n);
    u = ot(n), p.x = g.x + n.clientLeft, p.y = g.y + n.clientTop;
  }
  const h = a && !d && !i ? so(a, c) : Te(0);
  return {
    width: r.width * u.x,
    height: r.height * u.y,
    x: r.x * u.x - c.scrollLeft * u.x + p.x + h.x,
    y: r.y * u.y - c.scrollTop * u.y + p.y + h.y
  };
}
function xl(e) {
  return Array.from(e.getClientRects());
}
function wl(e) {
  const t = je(e), r = $t(e), n = e.ownerDocument.body, o = be(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth), i = be(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let a = -r.scrollLeft + Ft(e);
  const s = -r.scrollTop;
  return Ae(n).direction === "rtl" && (a += be(t.clientWidth, n.clientWidth) - o), {
    width: o,
    height: i,
    x: a,
    y: s
  };
}
const xn = 25;
function Sl(e, t) {
  const r = xe(e), n = je(e), o = r.visualViewport;
  let i = n.clientWidth, a = n.clientHeight, s = 0, c = 0;
  if (o) {
    i = o.width, a = o.height;
    const p = Nr();
    (!p || p && t === "fixed") && (s = o.offsetLeft, c = o.offsetTop);
  }
  const u = Ft(n);
  if (u <= 0) {
    const p = n.ownerDocument, d = p.body, h = getComputedStyle(d), g = p.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, x = Math.abs(n.clientWidth - d.clientWidth - g);
    x <= xn && (i -= x);
  } else u <= xn && (i += u);
  return {
    width: i,
    height: a,
    x: s,
    y: c
  };
}
const El = /* @__PURE__ */ new Set(["absolute", "fixed"]);
function Cl(e, t) {
  const r = Ke(e, !0, t === "fixed"), n = r.top + e.clientTop, o = r.left + e.clientLeft, i = ke(e) ? ot(e) : Te(1), a = e.clientWidth * i.x, s = e.clientHeight * i.y, c = o * i.x, u = n * i.y;
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function wn(e, t, r) {
  let n;
  if (t === "viewport")
    n = Sl(e, r);
  else if (t === "document")
    n = wl(je(e));
  else if (Pe(t))
    n = Cl(t, r);
  else {
    const o = io(e);
    n = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return kt(n);
}
function ao(e, t) {
  const r = He(e);
  return r === t || !Pe(r) || st(r) ? !1 : Ae(r).position === "fixed" || ao(r, t);
}
function Rl(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let n = yt(e, [], !1).filter((s) => Pe(s) && ct(s) !== "body"), o = null;
  const i = Ae(e).position === "fixed";
  let a = i ? He(e) : e;
  for (; Pe(a) && !st(a); ) {
    const s = Ae(a), c = Tr(a);
    !c && s.position === "fixed" && (o = null), (i ? !c && !o : !c && s.position === "static" && !!o && El.has(o.position) || bt(a) && !c && ao(e, a)) ? n = n.filter((p) => p !== a) : o = s, a = He(a);
  }
  return t.set(e, n), n;
}
function Pl(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: n,
    strategy: o
  } = e;
  const a = [...r === "clippingAncestors" ? Lt(t) ? [] : Rl(t, this._c) : [].concat(r), n], s = a[0], c = a.reduce((u, p) => {
    const d = wn(t, p, o);
    return u.top = be(d.top, u.top), u.right = ze(d.right, u.right), u.bottom = ze(d.bottom, u.bottom), u.left = be(d.left, u.left), u;
  }, wn(t, s, o));
  return {
    width: c.right - c.left,
    height: c.bottom - c.top,
    x: c.left,
    y: c.top
  };
}
function Al(e) {
  const {
    width: t,
    height: r
  } = oo(e);
  return {
    width: t,
    height: r
  };
}
function _l(e, t, r) {
  const n = ke(t), o = je(t), i = r === "fixed", a = Ke(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Te(0);
  function u() {
    c.x = Ft(o);
  }
  if (n || !n && !i)
    if ((ct(t) !== "body" || bt(o)) && (s = $t(t)), n) {
      const g = Ke(t, !0, i, t);
      c.x = g.x + t.clientLeft, c.y = g.y + t.clientTop;
    } else o && u();
  i && !n && o && u();
  const p = o && !n && !i ? so(o, s) : Te(0), d = a.left + s.scrollLeft - c.x - p.x, h = a.top + s.scrollTop - c.y - p.y;
  return {
    x: d,
    y: h,
    width: a.width,
    height: a.height
  };
}
function or(e) {
  return Ae(e).position === "static";
}
function Sn(e, t) {
  if (!ke(e) || Ae(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return je(e) === r && (r = r.ownerDocument.body), r;
}
function lo(e, t) {
  const r = xe(e);
  if (Lt(e))
    return r;
  if (!ke(e)) {
    let o = He(e);
    for (; o && !st(o); ) {
      if (Pe(o) && !or(o))
        return o;
      o = He(o);
    }
    return r;
  }
  let n = Sn(e, t);
  for (; n && ul(n) && or(n); )
    n = Sn(n, t);
  return n && st(n) && or(n) && !Tr(n) ? r : n || hl(e) || r;
}
const Ol = async function(e) {
  const t = this.getOffsetParent || lo, r = this.getDimensions, n = await r(e.floating);
  return {
    reference: _l(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: n.width,
      height: n.height
    }
  };
};
function Tl(e) {
  return Ae(e).direction === "rtl";
}
const Nl = {
  convertOffsetParentRelativeRectToViewportRelativeRect: bl,
  getDocumentElement: je,
  getClippingRect: Pl,
  getOffsetParent: lo,
  getElementRects: Ol,
  getClientRects: xl,
  getDimensions: Al,
  getScale: ot,
  isElement: Pe,
  isRTL: Tl
};
function co(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function kl(e, t) {
  let r = null, n;
  const o = je(e);
  function i() {
    var s;
    clearTimeout(n), (s = r) == null || s.disconnect(), r = null;
  }
  function a(s, c) {
    s === void 0 && (s = !1), c === void 0 && (c = 1), i();
    const u = e.getBoundingClientRect(), {
      left: p,
      top: d,
      width: h,
      height: g
    } = u;
    if (s || t(), !h || !g)
      return;
    const x = wt(d), f = wt(o.clientWidth - (p + h)), y = wt(o.clientHeight - (d + g)), w = wt(p), S = {
      rootMargin: -x + "px " + -f + "px " + -y + "px " + -w + "px",
      threshold: be(0, ze(1, c)) || 1
    };
    let E = !0;
    function R(A) {
      const P = A[0].intersectionRatio;
      if (P !== c) {
        if (!E)
          return a();
        P ? a(!1, P) : n = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      P === 1 && !co(u, e.getBoundingClientRect()) && a(), E = !1;
    }
    try {
      r = new IntersectionObserver(R, {
        ...S,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(R, S);
    }
    r.observe(e);
  }
  return a(!0), i;
}
function Il(e, t, r, n) {
  n === void 0 && (n = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = n, u = kr(e), p = o || i ? [...u ? yt(u) : [], ...yt(t)] : [];
  p.forEach((w) => {
    o && w.addEventListener("scroll", r, {
      passive: !0
    }), i && w.addEventListener("resize", r);
  });
  const d = u && s ? kl(u, r) : null;
  let h = -1, g = null;
  a && (g = new ResizeObserver((w) => {
    let [v] = w;
    v && v.target === u && g && (g.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var S;
      (S = g) == null || S.observe(t);
    })), r();
  }), u && !c && g.observe(u), g.observe(t));
  let x, f = c ? Ke(e) : null;
  c && y();
  function y() {
    const w = Ke(e);
    f && !co(f, w) && r(), f = w, x = requestAnimationFrame(y);
  }
  return r(), () => {
    var w;
    p.forEach((v) => {
      o && v.removeEventListener("scroll", r), i && v.removeEventListener("resize", r);
    }), d == null || d(), (w = g) == null || w.disconnect(), g = null, c && cancelAnimationFrame(x);
  };
}
const jl = ol, Dl = il, Ml = tl, Ll = al, $l = rl, En = el, Fl = sl, Wl = (e, t, r) => {
  const n = /* @__PURE__ */ new Map(), o = {
    platform: Nl,
    ...r
  }, i = {
    ...o.platform,
    _c: n
  };
  return Qa(e, t, {
    ...o,
    platform: i
  });
};
var Vl = typeof document < "u", Bl = function() {
}, Pt = Vl ? Pi : Bl;
function It(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let r, n, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (r = e.length, r !== t.length) return !1;
      for (n = r; n-- !== 0; )
        if (!It(e[n], t[n]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), r = o.length, r !== Object.keys(t).length)
      return !1;
    for (n = r; n-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[n]))
        return !1;
    for (n = r; n-- !== 0; ) {
      const i = o[n];
      if (!(i === "_owner" && e.$$typeof) && !It(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function uo(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Cn(e, t) {
  const r = uo(e);
  return Math.round(t * r) / r;
}
function ir(e) {
  const t = l.useRef(e);
  return Pt(() => {
    t.current = e;
  }), t;
}
function zl(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: r = "absolute",
    middleware: n = [],
    platform: o,
    elements: {
      reference: i,
      floating: a
    } = {},
    transform: s = !0,
    whileElementsMounted: c,
    open: u
  } = e, [p, d] = l.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, g] = l.useState(n);
  It(h, n) || g(n);
  const [x, f] = l.useState(null), [y, w] = l.useState(null), v = l.useCallback((I) => {
    I !== A.current && (A.current = I, f(I));
  }, []), S = l.useCallback((I) => {
    I !== P.current && (P.current = I, w(I));
  }, []), E = i || x, R = a || y, A = l.useRef(null), P = l.useRef(null), L = l.useRef(p), H = c != null, V = ir(c), F = ir(o), T = ir(u), W = l.useCallback(() => {
    if (!A.current || !P.current)
      return;
    const I = {
      placement: t,
      strategy: r,
      middleware: h
    };
    F.current && (I.platform = F.current), Wl(A.current, P.current, I).then((X) => {
      const oe = {
        ...X,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: T.current !== !1
      };
      j.current && !It(L.current, oe) && (L.current = oe, Dt.flushSync(() => {
        d(oe);
      }));
    });
  }, [h, t, r, F, T]);
  Pt(() => {
    u === !1 && L.current.isPositioned && (L.current.isPositioned = !1, d((I) => ({
      ...I,
      isPositioned: !1
    })));
  }, [u]);
  const j = l.useRef(!1);
  Pt(() => (j.current = !0, () => {
    j.current = !1;
  }), []), Pt(() => {
    if (E && (A.current = E), R && (P.current = R), E && R) {
      if (V.current)
        return V.current(E, R, W);
      W();
    }
  }, [E, R, W, V, H]);
  const Z = l.useMemo(() => ({
    reference: A,
    floating: P,
    setReference: v,
    setFloating: S
  }), [v, S]), M = l.useMemo(() => ({
    reference: E,
    floating: R
  }), [E, R]), G = l.useMemo(() => {
    const I = {
      position: r,
      left: 0,
      top: 0
    };
    if (!M.floating)
      return I;
    const X = Cn(M.floating, p.x), oe = Cn(M.floating, p.y);
    return s ? {
      ...I,
      transform: "translate(" + X + "px, " + oe + "px)",
      ...uo(M.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: X,
      top: oe
    };
  }, [r, s, M.floating, p.x, p.y]);
  return l.useMemo(() => ({
    ...p,
    update: W,
    refs: Z,
    elements: M,
    floatingStyles: G
  }), [p, W, Z, M, G]);
}
const Hl = (e) => {
  function t(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(r) {
      const {
        element: n,
        padding: o
      } = typeof e == "function" ? e(r) : e;
      return n && t(n) ? n.current != null ? En({
        element: n.current,
        padding: o
      }).fn(r) : {} : n ? En({
        element: n,
        padding: o
      }).fn(r) : {};
    }
  };
}, Ul = (e, t) => ({
  ...jl(e),
  options: [e, t]
}), Yl = (e, t) => ({
  ...Dl(e),
  options: [e, t]
}), Gl = (e, t) => ({
  ...Fl(e),
  options: [e, t]
}), Kl = (e, t) => ({
  ...Ml(e),
  options: [e, t]
}), Xl = (e, t) => ({
  ...Ll(e),
  options: [e, t]
}), ql = (e, t) => ({
  ...$l(e),
  options: [e, t]
}), Zl = (e, t) => ({
  ...Hl(e),
  options: [e, t]
});
// @__NO_SIDE_EFFECTS__
function Jl(e) {
  const t = /* @__PURE__ */ Ql(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(tc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Ql(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = nc(o), s = rc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var ec = Symbol("radix.slottable");
function tc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ec;
}
function rc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function nc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var oc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], ic = oc.reduce((e, t) => {
  const r = /* @__PURE__ */ Jl(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), sc = "Arrow", fo = l.forwardRef((e, t) => {
  const { children: r, width: n = 10, height: o = 5, ...i } = e;
  return /* @__PURE__ */ b.jsx(
    ic.svg,
    {
      ...i,
      ref: t,
      width: n,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? r : /* @__PURE__ */ b.jsx("polygon", { points: "0,0 30,0 15,10" })
    }
  );
});
fo.displayName = sc;
var ac = fo;
function lc(e, t = []) {
  let r = [];
  function n(i, a) {
    const s = l.createContext(a), c = r.length;
    r = [...r, a];
    const u = (d) => {
      var w;
      const { scope: h, children: g, ...x } = d, f = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || s, y = l.useMemo(() => x, Object.values(x));
      return /* @__PURE__ */ b.jsx(f.Provider, { value: y, children: g });
    };
    u.displayName = i + "Provider";
    function p(d, h) {
      var f;
      const g = ((f = h == null ? void 0 : h[e]) == null ? void 0 : f[c]) || s, x = l.useContext(g);
      if (x) return x;
      if (a !== void 0) return a;
      throw new Error(`\`${d}\` must be used within \`${i}\``);
    }
    return [u, p];
  }
  const o = () => {
    const i = r.map((a) => l.createContext(a));
    return function(s) {
      const c = (s == null ? void 0 : s[e]) || i;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...s, [e]: c } }),
        [s, c]
      );
    };
  };
  return o.scopeName = e, [n, cc(o, ...t)];
}
function cc(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(i) {
      const a = n.reduce((s, { useScope: c, scopeName: u }) => {
        const d = c(i)[`__scope${u}`];
        return { ...s, ...d };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    };
  };
  return r.scopeName = t.scopeName, r;
}
// @__NO_SIDE_EFFECTS__
function uc(e) {
  const t = /* @__PURE__ */ dc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(pc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function dc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = hc(o), s = mc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var fc = Symbol("radix.slottable");
function pc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === fc;
}
function mc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function hc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var gc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], po = gc.reduce((e, t) => {
  const r = /* @__PURE__ */ uc(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {});
function vc(e) {
  const [t, r] = l.useState(void 0);
  return me(() => {
    if (e) {
      r({ width: e.offsetWidth, height: e.offsetHeight });
      const n = new ResizeObserver((o) => {
        if (!Array.isArray(o) || !o.length)
          return;
        const i = o[0];
        let a, s;
        if ("borderBoxSize" in i) {
          const c = i.borderBoxSize, u = Array.isArray(c) ? c[0] : c;
          a = u.inlineSize, s = u.blockSize;
        } else
          a = e.offsetWidth, s = e.offsetHeight;
        r({ width: a, height: s });
      });
      return n.observe(e, { box: "border-box" }), () => n.unobserve(e);
    } else
      r(void 0);
  }, [e]), t;
}
var Ir = "Popper", [mo, ho] = lc(Ir), [yc, go] = mo(Ir), vo = (e) => {
  const { __scopePopper: t, children: r } = e, [n, o] = l.useState(null);
  return /* @__PURE__ */ b.jsx(yc, { scope: t, anchor: n, onAnchorChange: o, children: r });
};
vo.displayName = Ir;
var yo = "PopperAnchor", bo = l.forwardRef(
  (e, t) => {
    const { __scopePopper: r, virtualRef: n, ...o } = e, i = go(yo, r), a = l.useRef(null), s = pe(t, a), c = l.useRef(null);
    return l.useEffect(() => {
      const u = c.current;
      c.current = (n == null ? void 0 : n.current) || a.current, u !== c.current && i.onAnchorChange(c.current);
    }), n ? null : /* @__PURE__ */ b.jsx(po.div, { ...o, ref: s });
  }
);
bo.displayName = yo;
var jr = "PopperContent", [bc, xc] = mo(jr), xo = l.forwardRef(
  (e, t) => {
    var N, B, re, $, U, Y;
    const {
      __scopePopper: r,
      side: n = "bottom",
      sideOffset: o = 0,
      align: i = "center",
      alignOffset: a = 0,
      arrowPadding: s = 0,
      avoidCollisions: c = !0,
      collisionBoundary: u = [],
      collisionPadding: p = 0,
      sticky: d = "partial",
      hideWhenDetached: h = !1,
      updatePositionStrategy: g = "optimized",
      onPlaced: x,
      ...f
    } = e, y = go(jr, r), [w, v] = l.useState(null), S = pe(t, (de) => v(de)), [E, R] = l.useState(null), A = vc(E), P = (A == null ? void 0 : A.width) ?? 0, L = (A == null ? void 0 : A.height) ?? 0, H = n + (i !== "center" ? "-" + i : ""), V = typeof p == "number" ? p : { top: 0, right: 0, bottom: 0, left: 0, ...p }, F = Array.isArray(u) ? u : [u], T = F.length > 0, W = {
      padding: V,
      boundary: F.filter(Sc),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: T
    }, { refs: j, floatingStyles: Z, placement: M, isPositioned: G, middlewareData: I } = zl({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: H,
      whileElementsMounted: (...de) => Il(...de, {
        animationFrame: g === "always"
      }),
      elements: {
        reference: y.anchor
      },
      middleware: [
        Ul({ mainAxis: o + L, alignmentAxis: a }),
        c && Yl({
          mainAxis: !0,
          crossAxis: !1,
          limiter: d === "partial" ? Gl() : void 0,
          ...W
        }),
        c && Kl({ ...W }),
        Xl({
          ...W,
          apply: ({ elements: de, rects: se, availableWidth: he, availableHeight: fe }) => {
            const { width: Ee, height: $e } = se.reference, ye = de.floating.style;
            ye.setProperty("--radix-popper-available-width", `${he}px`), ye.setProperty("--radix-popper-available-height", `${fe}px`), ye.setProperty("--radix-popper-anchor-width", `${Ee}px`), ye.setProperty("--radix-popper-anchor-height", `${$e}px`);
          }
        }),
        E && Zl({ element: E, padding: s }),
        Ec({ arrowWidth: P, arrowHeight: L }),
        h && ql({ strategy: "referenceHidden", ...W })
      ]
    }), [X, oe] = Eo(M), te = Be(x);
    me(() => {
      G && (te == null || te());
    }, [G, te]);
    const O = (N = I.arrow) == null ? void 0 : N.x, ie = (B = I.arrow) == null ? void 0 : B.y, k = ((re = I.arrow) == null ? void 0 : re.centerOffset) !== 0, [K, le] = l.useState();
    return me(() => {
      w && le(window.getComputedStyle(w).zIndex);
    }, [w]), /* @__PURE__ */ b.jsx(
      "div",
      {
        ref: j.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Z,
          transform: G ? Z.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: K,
          "--radix-popper-transform-origin": [
            ($ = I.transformOrigin) == null ? void 0 : $.x,
            (U = I.transformOrigin) == null ? void 0 : U.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Y = I.hide) == null ? void 0 : Y.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: e.dir,
        children: /* @__PURE__ */ b.jsx(
          bc,
          {
            scope: r,
            placedSide: X,
            onArrowChange: R,
            arrowX: O,
            arrowY: ie,
            shouldHideArrow: k,
            children: /* @__PURE__ */ b.jsx(
              po.div,
              {
                "data-side": X,
                "data-align": oe,
                ...f,
                ref: S,
                style: {
                  ...f.style,
                  // if the PopperContent hasn't been placed yet (not all measurements done)
                  // we prevent animations so that users's animation don't kick in too early referring wrong sides
                  animation: G ? void 0 : "none"
                }
              }
            )
          }
        )
      }
    );
  }
);
xo.displayName = jr;
var wo = "PopperArrow", wc = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, So = l.forwardRef(function(t, r) {
  const { __scopePopper: n, ...o } = t, i = xc(wo, n), a = wc[i.placedSide];
  return (
    // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
    // doesn't report size as we'd expect on SVG elements.
    // it reports their bounding box which is effectively the largest path inside the SVG.
    /* @__PURE__ */ b.jsx(
      "span",
      {
        ref: i.onArrowChange,
        style: {
          position: "absolute",
          left: i.arrowX,
          top: i.arrowY,
          [a]: 0,
          transformOrigin: {
            top: "",
            right: "0 0",
            bottom: "center 0",
            left: "100% 0"
          }[i.placedSide],
          transform: {
            top: "translateY(100%)",
            right: "translateY(50%) rotate(90deg) translateX(-50%)",
            bottom: "rotate(180deg)",
            left: "translateY(50%) rotate(-90deg) translateX(50%)"
          }[i.placedSide],
          visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: /* @__PURE__ */ b.jsx(
          ac,
          {
            ...o,
            ref: r,
            style: {
              ...o.style,
              // ensures the element can be measured correctly (mostly for if SVG)
              display: "block"
            }
          }
        )
      }
    )
  );
});
So.displayName = wo;
function Sc(e) {
  return e !== null;
}
var Ec = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var y, w, v;
    const { placement: r, rects: n, middlewareData: o } = t, a = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0, s = a ? 0 : e.arrowWidth, c = a ? 0 : e.arrowHeight, [u, p] = Eo(r), d = { start: "0%", center: "50%", end: "100%" }[p], h = (((w = o.arrow) == null ? void 0 : w.x) ?? 0) + s / 2, g = (((v = o.arrow) == null ? void 0 : v.y) ?? 0) + c / 2;
    let x = "", f = "";
    return u === "bottom" ? (x = a ? d : `${h}px`, f = `${-c}px`) : u === "top" ? (x = a ? d : `${h}px`, f = `${n.floating.height + c}px`) : u === "right" ? (x = `${-c}px`, f = a ? d : `${g}px`) : u === "left" && (x = `${n.floating.width + c}px`, f = a ? d : `${g}px`), { data: { x, y: f } };
  }
});
function Eo(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
var Cc = vo, Rc = bo, Pc = xo, Ac = So;
// @__NO_SIDE_EFFECTS__
function _c(e) {
  const t = /* @__PURE__ */ Oc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Nc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Oc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Ic(o), s = kc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Tc = Symbol("radix.slottable");
function Nc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Tc;
}
function kc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Ic(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var jc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Dc = jc.reduce((e, t) => {
  const r = /* @__PURE__ */ _c(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Mc = "Portal", Co = l.forwardRef((e, t) => {
  var s;
  const { container: r, ...n } = e, [o, i] = l.useState(!1);
  me(() => i(!0), []);
  const a = r || o && ((s = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : s.body);
  return a ? Vi.createPortal(/* @__PURE__ */ b.jsx(Dc.div, { ...n, ref: t }), a) : null;
});
Co.displayName = Mc;
// @__NO_SIDE_EFFECTS__
function Ro(e) {
  const t = /* @__PURE__ */ Lc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(Fc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Lc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Vc(o), s = Wc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var $c = Symbol("radix.slottable");
function Fc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === $c;
}
function Wc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Vc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Bc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], we = Bc.reduce((e, t) => {
  const r = /* @__PURE__ */ Ro(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), zc = l[" useInsertionEffect ".trim().toString()] || me;
function Rn({
  prop: e,
  defaultProp: t,
  onChange: r = () => {
  },
  caller: n
}) {
  const [o, i, a] = Hc({
    defaultProp: t,
    onChange: r
  }), s = e !== void 0, c = s ? e : o;
  {
    const p = l.useRef(e !== void 0);
    l.useEffect(() => {
      const d = p.current;
      d !== s && console.warn(
        `${n} is changing from ${d ? "controlled" : "uncontrolled"} to ${s ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
      ), p.current = s;
    }, [s, n]);
  }
  const u = l.useCallback(
    (p) => {
      var d;
      if (s) {
        const h = Uc(p) ? p(e) : p;
        h !== e && ((d = a.current) == null || d.call(a, h));
      } else
        i(p);
    },
    [s, e, i, a]
  );
  return [c, u];
}
function Hc({
  defaultProp: e,
  onChange: t
}) {
  const [r, n] = l.useState(e), o = l.useRef(r), i = l.useRef(t);
  return zc(() => {
    i.current = t;
  }, [t]), l.useEffect(() => {
    var a;
    o.current !== r && ((a = i.current) == null || a.call(i, r), o.current = r);
  }, [r, o]), [r, n, i];
}
function Uc(e) {
  return typeof e == "function";
}
function Yc(e) {
  const t = l.useRef({ value: e, previous: e });
  return l.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
// @__NO_SIDE_EFFECTS__
function Gc(e) {
  const t = /* @__PURE__ */ Kc(e), r = l.forwardRef((n, o) => {
    const { children: i, ...a } = n, s = l.Children.toArray(i), c = s.find(qc);
    if (c) {
      const u = c.props.children, p = s.map((d) => d === c ? l.Children.count(u) > 1 ? l.Children.only(null) : l.isValidElement(u) ? u.props.children : null : d);
      return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: l.isValidElement(u) ? l.cloneElement(u, void 0, p) : null });
    }
    return /* @__PURE__ */ b.jsx(t, { ...a, ref: o, children: i });
  });
  return r.displayName = `${e}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function Kc(e) {
  const t = l.forwardRef((r, n) => {
    const { children: o, ...i } = r;
    if (l.isValidElement(o)) {
      const a = Jc(o), s = Zc(i, o.props);
      return o.type !== l.Fragment && (s.ref = n ? Ie(n, a) : a), l.cloneElement(o, s);
    }
    return l.Children.count(o) > 1 ? l.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var Xc = Symbol("radix.slottable");
function qc(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Xc;
}
function Zc(e, t) {
  const r = { ...t };
  for (const n in t) {
    const o = e[n], i = t[n];
    /^on[A-Z]/.test(n) ? o && i ? r[n] = (...s) => {
      const c = i(...s);
      return o(...s), c;
    } : o && (r[n] = o) : n === "style" ? r[n] = { ...o, ...i } : n === "className" && (r[n] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function Jc(e) {
  var n, o;
  let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
var Qc = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], eu = Qc.reduce((e, t) => {
  const r = /* @__PURE__ */ Gc(`Primitive.${t}`), n = l.forwardRef((o, i) => {
    const { asChild: a, ...s } = o, c = a ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(c, { ...s, ref: i });
  });
  return n.displayName = `Primitive.${t}`, { ...e, [t]: n };
}, {}), Po = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), tu = "VisuallyHidden", ru = l.forwardRef(
  (e, t) => /* @__PURE__ */ b.jsx(
    eu.span,
    {
      ...e,
      ref: t,
      style: { ...Po, ...e.style }
    }
  )
);
ru.displayName = tu;
var nu = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, et = /* @__PURE__ */ new WeakMap(), St = /* @__PURE__ */ new WeakMap(), Et = {}, sr = 0, Ao = function(e) {
  return e && (e.host || Ao(e.parentNode));
}, ou = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var n = Ao(r);
    return n && e.contains(n) ? n : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, iu = function(e, t, r, n) {
  var o = ou(t, Array.isArray(e) ? e : [e]);
  Et[r] || (Et[r] = /* @__PURE__ */ new WeakMap());
  var i = Et[r], a = [], s = /* @__PURE__ */ new Set(), c = new Set(o), u = function(d) {
    !d || s.has(d) || (s.add(d), u(d.parentNode));
  };
  o.forEach(u);
  var p = function(d) {
    !d || c.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (s.has(h))
        p(h);
      else
        try {
          var g = h.getAttribute(n), x = g !== null && g !== "false", f = (et.get(h) || 0) + 1, y = (i.get(h) || 0) + 1;
          et.set(h, f), i.set(h, y), a.push(h), f === 1 && x && St.set(h, !0), y === 1 && h.setAttribute(r, "true"), x || h.setAttribute(n, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", h, w);
        }
    });
  };
  return p(t), s.clear(), sr++, function() {
    a.forEach(function(d) {
      var h = et.get(d) - 1, g = i.get(d) - 1;
      et.set(d, h), i.set(d, g), h || (St.has(d) || d.removeAttribute(n), St.delete(d)), g || d.removeAttribute(r);
    }), sr--, sr || (et = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), St = /* @__PURE__ */ new WeakMap(), Et = {});
  };
}, su = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var n = Array.from(Array.isArray(e) ? e : [e]), o = nu(e);
  return o ? (n.push.apply(n, Array.from(o.querySelectorAll("[aria-live], script"))), iu(n, o, r, "aria-hidden")) : function() {
    return null;
  };
}, _e = function() {
  return _e = Object.assign || function(t) {
    for (var r, n = 1, o = arguments.length; n < o; n++) {
      r = arguments[n];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
    }
    return t;
  }, _e.apply(this, arguments);
};
function _o(e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
}
function au(e, t, r) {
  if (r || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return e.concat(i || Array.prototype.slice.call(t));
}
var At = "right-scroll-bar-position", _t = "width-before-scroll-bar", lu = "with-scroll-bars-hidden", cu = "--removed-body-scroll-bar-size";
function ar(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function uu(e, t) {
  var r = gt(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(n) {
          var o = r.value;
          o !== n && (r.value = n, r.callback(n, o));
        }
      }
    };
  })[0];
  return r.callback = t, r.facade;
}
var du = typeof window < "u" ? l.useLayoutEffect : l.useEffect, Pn = /* @__PURE__ */ new WeakMap();
function fu(e, t) {
  var r = uu(null, function(n) {
    return e.forEach(function(o) {
      return ar(o, n);
    });
  });
  return du(function() {
    var n = Pn.get(r);
    if (n) {
      var o = new Set(n), i = new Set(e), a = r.current;
      o.forEach(function(s) {
        i.has(s) || ar(s, null);
      }), i.forEach(function(s) {
        o.has(s) || ar(s, a);
      });
    }
    Pn.set(r, e);
  }, [e]), r;
}
function pu(e) {
  return e;
}
function mu(e, t) {
  t === void 0 && (t = pu);
  var r = [], n = !1, o = {
    read: function() {
      if (n)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : e;
    },
    useMedium: function(i) {
      var a = t(i, n);
      return r.push(a), function() {
        r = r.filter(function(s) {
          return s !== a;
        });
      };
    },
    assignSyncMedium: function(i) {
      for (n = !0; r.length; ) {
        var a = r;
        r = [], a.forEach(i);
      }
      r = {
        push: function(s) {
          return i(s);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(i) {
      n = !0;
      var a = [];
      if (r.length) {
        var s = r;
        r = [], s.forEach(i), a = r;
      }
      var c = function() {
        var p = a;
        a = [], p.forEach(i);
      }, u = function() {
        return Promise.resolve().then(c);
      };
      u(), r = {
        push: function(p) {
          a.push(p), u();
        },
        filter: function(p) {
          return a = a.filter(p), r;
        }
      };
    }
  };
  return o;
}
function hu(e) {
  e === void 0 && (e = {});
  var t = mu(null);
  return t.options = _e({ async: !0, ssr: !1 }, e), t;
}
var Oo = function(e) {
  var t = e.sideCar, r = _o(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var n = t.read();
  if (!n)
    throw new Error("Sidecar medium not found");
  return l.createElement(n, _e({}, r));
};
Oo.isSideCarExport = !0;
function gu(e, t) {
  return e.useMedium(t), Oo;
}
var To = hu(), lr = function() {
}, Wt = l.forwardRef(function(e, t) {
  var r = l.useRef(null), n = l.useState({
    onScrollCapture: lr,
    onWheelCapture: lr,
    onTouchMoveCapture: lr
  }), o = n[0], i = n[1], a = e.forwardProps, s = e.children, c = e.className, u = e.removeScrollBar, p = e.enabled, d = e.shards, h = e.sideCar, g = e.noRelative, x = e.noIsolation, f = e.inert, y = e.allowPinchZoom, w = e.as, v = w === void 0 ? "div" : w, S = e.gapMode, E = _o(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), R = h, A = fu([r, t]), P = _e(_e({}, E), o);
  return l.createElement(
    l.Fragment,
    null,
    p && l.createElement(R, { sideCar: To, removeScrollBar: u, shards: d, noRelative: g, noIsolation: x, inert: f, setCallbacks: i, allowPinchZoom: !!y, lockRef: r, gapMode: S }),
    a ? l.cloneElement(l.Children.only(s), _e(_e({}, P), { ref: A })) : l.createElement(v, _e({}, P, { className: c, ref: A }), s)
  );
});
Wt.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Wt.classNames = {
  fullWidth: _t,
  zeroRight: At
};
var vu = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function yu() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = vu();
  return t && e.setAttribute("nonce", t), e;
}
function bu(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function xu(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var wu = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = yu()) && (bu(t, r), xu(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Su = function() {
  var e = wu();
  return function(t, r) {
    l.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, No = function() {
  var e = Su(), t = function(r) {
    var n = r.styles, o = r.dynamic;
    return e(n, o), null;
  };
  return t;
}, Eu = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, cr = function(e) {
  return parseInt(e || "", 10) || 0;
}, Cu = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], n = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [cr(r), cr(n), cr(o)];
}, Ru = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Eu;
  var t = Cu(e), r = document.documentElement.clientWidth, n = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, n - r + t[2] - t[0])
  };
}, Pu = No(), it = "data-scroll-locked", Au = function(e, t, r, n) {
  var o = e.left, i = e.top, a = e.right, s = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(lu, ` {
   overflow: hidden `).concat(n, `;
   padding-right: `).concat(s, "px ").concat(n, `;
  }
  body[`).concat(it, `] {
    overflow: hidden `).concat(n, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(n, ";"),
    r === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(i, `px;
    padding-right: `).concat(a, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(s, "px ").concat(n, `;
    `),
    r === "padding" && "padding-right: ".concat(s, "px ").concat(n, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(At, ` {
    right: `).concat(s, "px ").concat(n, `;
  }
  
  .`).concat(_t, ` {
    margin-right: `).concat(s, "px ").concat(n, `;
  }
  
  .`).concat(At, " .").concat(At, ` {
    right: 0 `).concat(n, `;
  }
  
  .`).concat(_t, " .").concat(_t, ` {
    margin-right: 0 `).concat(n, `;
  }
  
  body[`).concat(it, `] {
    `).concat(cu, ": ").concat(s, `px;
  }
`);
}, An = function() {
  var e = parseInt(document.body.getAttribute(it) || "0", 10);
  return isFinite(e) ? e : 0;
}, _u = function() {
  l.useEffect(function() {
    return document.body.setAttribute(it, (An() + 1).toString()), function() {
      var e = An() - 1;
      e <= 0 ? document.body.removeAttribute(it) : document.body.setAttribute(it, e.toString());
    };
  }, []);
}, Ou = function(e) {
  var t = e.noRelative, r = e.noImportant, n = e.gapMode, o = n === void 0 ? "margin" : n;
  _u();
  var i = l.useMemo(function() {
    return Ru(o);
  }, [o]);
  return l.createElement(Pu, { styles: Au(i, !t, o, r ? "" : "!important") });
}, vr = !1;
if (typeof window < "u")
  try {
    var Ct = Object.defineProperty({}, "passive", {
      get: function() {
        return vr = !0, !0;
      }
    });
    window.addEventListener("test", Ct, Ct), window.removeEventListener("test", Ct, Ct);
  } catch {
    vr = !1;
  }
var tt = vr ? { passive: !1 } : !1, Tu = function(e) {
  return e.tagName === "TEXTAREA";
}, ko = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !Tu(e) && r[t] === "visible")
  );
}, Nu = function(e) {
  return ko(e, "overflowY");
}, ku = function(e) {
  return ko(e, "overflowX");
}, _n = function(e, t) {
  var r = t.ownerDocument, n = t;
  do {
    typeof ShadowRoot < "u" && n instanceof ShadowRoot && (n = n.host);
    var o = Io(e, n);
    if (o) {
      var i = jo(e, n), a = i[1], s = i[2];
      if (a > s)
        return !0;
    }
    n = n.parentNode;
  } while (n && n !== r.body);
  return !1;
}, Iu = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, n = e.clientHeight;
  return [
    t,
    r,
    n
  ];
}, ju = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, n = e.clientWidth;
  return [
    t,
    r,
    n
  ];
}, Io = function(e, t) {
  return e === "v" ? Nu(t) : ku(t);
}, jo = function(e, t) {
  return e === "v" ? Iu(t) : ju(t);
}, Du = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Mu = function(e, t, r, n, o) {
  var i = Du(e, window.getComputedStyle(t).direction), a = i * n, s = r.target, c = t.contains(s), u = !1, p = a > 0, d = 0, h = 0;
  do {
    if (!s)
      break;
    var g = jo(e, s), x = g[0], f = g[1], y = g[2], w = f - y - i * x;
    (x || w) && Io(e, s) && (d += w, h += x);
    var v = s.parentNode;
    s = v && v.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? v.host : v;
  } while (
    // portaled content
    !c && s !== document.body || // self content
    c && (t.contains(s) || t === s)
  );
  return (p && Math.abs(d) < 1 || !p && Math.abs(h) < 1) && (u = !0), u;
}, Rt = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, On = function(e) {
  return [e.deltaX, e.deltaY];
}, Tn = function(e) {
  return e && "current" in e ? e.current : e;
}, Lu = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, $u = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Fu = 0, rt = [];
function Wu(e) {
  var t = l.useRef([]), r = l.useRef([0, 0]), n = l.useRef(), o = l.useState(Fu++)[0], i = l.useState(No)[0], a = l.useRef(e);
  l.useEffect(function() {
    a.current = e;
  }, [e]), l.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var f = au([e.lockRef.current], (e.shards || []).map(Tn), !0).filter(Boolean);
      return f.forEach(function(y) {
        return y.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), f.forEach(function(y) {
          return y.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var s = l.useCallback(function(f, y) {
    if ("touches" in f && f.touches.length === 2 || f.type === "wheel" && f.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Rt(f), v = r.current, S = "deltaX" in f ? f.deltaX : v[0] - w[0], E = "deltaY" in f ? f.deltaY : v[1] - w[1], R, A = f.target, P = Math.abs(S) > Math.abs(E) ? "h" : "v";
    if ("touches" in f && P === "h" && A.type === "range")
      return !1;
    var L = window.getSelection(), H = L && L.anchorNode, V = H ? H === A || H.contains(A) : !1;
    if (V)
      return !1;
    var F = _n(P, A);
    if (!F)
      return !0;
    if (F ? R = P : (R = P === "v" ? "h" : "v", F = _n(P, A)), !F)
      return !1;
    if (!n.current && "changedTouches" in f && (S || E) && (n.current = R), !R)
      return !0;
    var T = n.current || R;
    return Mu(T, y, f, T === "h" ? S : E);
  }, []), c = l.useCallback(function(f) {
    var y = f;
    if (!(!rt.length || rt[rt.length - 1] !== i)) {
      var w = "deltaY" in y ? On(y) : Rt(y), v = t.current.filter(function(R) {
        return R.name === y.type && (R.target === y.target || y.target === R.shadowParent) && Lu(R.delta, w);
      })[0];
      if (v && v.should) {
        y.cancelable && y.preventDefault();
        return;
      }
      if (!v) {
        var S = (a.current.shards || []).map(Tn).filter(Boolean).filter(function(R) {
          return R.contains(y.target);
        }), E = S.length > 0 ? s(y, S[0]) : !a.current.noIsolation;
        E && y.cancelable && y.preventDefault();
      }
    }
  }, []), u = l.useCallback(function(f, y, w, v) {
    var S = { name: f, delta: y, target: w, should: v, shadowParent: Vu(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(E) {
        return E !== S;
      });
    }, 1);
  }, []), p = l.useCallback(function(f) {
    r.current = Rt(f), n.current = void 0;
  }, []), d = l.useCallback(function(f) {
    u(f.type, On(f), f.target, s(f, e.lockRef.current));
  }, []), h = l.useCallback(function(f) {
    u(f.type, Rt(f), f.target, s(f, e.lockRef.current));
  }, []);
  l.useEffect(function() {
    return rt.push(i), e.setCallbacks({
      onScrollCapture: d,
      onWheelCapture: d,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, tt), document.addEventListener("touchmove", c, tt), document.addEventListener("touchstart", p, tt), function() {
      rt = rt.filter(function(f) {
        return f !== i;
      }), document.removeEventListener("wheel", c, tt), document.removeEventListener("touchmove", c, tt), document.removeEventListener("touchstart", p, tt);
    };
  }, []);
  var g = e.removeScrollBar, x = e.inert;
  return l.createElement(
    l.Fragment,
    null,
    x ? l.createElement(i, { styles: $u(o) }) : null,
    g ? l.createElement(Ou, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Vu(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Bu = gu(To, Wu);
var Do = l.forwardRef(function(e, t) {
  return l.createElement(Wt, _e({}, e, { ref: t, sideCar: Bu }));
});
Do.classNames = Wt.classNames;
var zu = [" ", "Enter", "ArrowUp", "ArrowDown"], Hu = [" ", "Enter"], Xe = "Select", [Vt, Bt, Uu] = ra(Xe), [ut] = na(Xe, [
  Uu,
  ho
]), zt = ho(), [Yu, Ue] = ut(Xe), [Gu, Ku] = ut(Xe), Mo = (e) => {
  const {
    __scopeSelect: t,
    children: r,
    open: n,
    defaultOpen: o,
    onOpenChange: i,
    value: a,
    defaultValue: s,
    onValueChange: c,
    dir: u,
    name: p,
    autoComplete: d,
    disabled: h,
    required: g,
    form: x
  } = e, f = zt(t), [y, w] = l.useState(null), [v, S] = l.useState(null), [E, R] = l.useState(!1), A = sa(u), [P, L] = Rn({
    prop: n,
    defaultProp: o ?? !1,
    onChange: i,
    caller: Xe
  }), [H, V] = Rn({
    prop: a,
    defaultProp: s,
    onChange: c,
    caller: Xe
  }), F = l.useRef(null), T = y ? x || !!y.closest("form") : !0, [W, j] = l.useState(/* @__PURE__ */ new Set()), Z = Array.from(W).map((M) => M.props.value).join(";");
  return /* @__PURE__ */ b.jsx(Cc, { ...f, children: /* @__PURE__ */ b.jsxs(
    Yu,
    {
      required: g,
      scope: t,
      trigger: y,
      onTriggerChange: w,
      valueNode: v,
      onValueNodeChange: S,
      valueNodeHasChildren: E,
      onValueNodeHasChildrenChange: R,
      contentId: Pr(),
      value: H,
      onValueChange: V,
      open: P,
      onOpenChange: L,
      dir: A,
      triggerPointerDownPosRef: F,
      disabled: h,
      children: [
        /* @__PURE__ */ b.jsx(Vt.Provider, { scope: t, children: /* @__PURE__ */ b.jsx(
          Gu,
          {
            scope: e.__scopeSelect,
            onNativeOptionAdd: l.useCallback((M) => {
              j((G) => new Set(G).add(M));
            }, []),
            onNativeOptionRemove: l.useCallback((M) => {
              j((G) => {
                const I = new Set(G);
                return I.delete(M), I;
              });
            }, []),
            children: r
          }
        ) }),
        T ? /* @__PURE__ */ b.jsxs(
          oi,
          {
            "aria-hidden": !0,
            required: g,
            tabIndex: -1,
            name: p,
            autoComplete: d,
            value: H,
            onChange: (M) => V(M.target.value),
            disabled: h,
            form: x,
            children: [
              H === void 0 ? /* @__PURE__ */ b.jsx("option", { value: "" }) : null,
              Array.from(W)
            ]
          },
          Z
        ) : null
      ]
    }
  ) });
};
Mo.displayName = Xe;
var Lo = "SelectTrigger", $o = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, disabled: n = !1, ...o } = e, i = zt(r), a = Ue(Lo, r), s = a.disabled || n, c = pe(t, a.onTriggerChange), u = Bt(r), p = l.useRef("touch"), [d, h, g] = si((f) => {
      const y = u().filter((S) => !S.disabled), w = y.find((S) => S.value === a.value), v = ai(y, f, w);
      v !== void 0 && a.onValueChange(v.value);
    }), x = (f) => {
      s || (a.onOpenChange(!0), g()), f && (a.triggerPointerDownPosRef.current = {
        x: Math.round(f.pageX),
        y: Math.round(f.pageY)
      });
    };
    return /* @__PURE__ */ b.jsx(Rc, { asChild: !0, ...i, children: /* @__PURE__ */ b.jsx(
      we.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": a.contentId,
        "aria-expanded": a.open,
        "aria-required": a.required,
        "aria-autocomplete": "none",
        dir: a.dir,
        "data-state": a.open ? "open" : "closed",
        disabled: s,
        "data-disabled": s ? "" : void 0,
        "data-placeholder": ii(a.value) ? "" : void 0,
        ...o,
        ref: c,
        onClick: ue(o.onClick, (f) => {
          f.currentTarget.focus(), p.current !== "mouse" && x(f);
        }),
        onPointerDown: ue(o.onPointerDown, (f) => {
          p.current = f.pointerType;
          const y = f.target;
          y.hasPointerCapture(f.pointerId) && y.releasePointerCapture(f.pointerId), f.button === 0 && f.ctrlKey === !1 && f.pointerType === "mouse" && (x(f), f.preventDefault());
        }),
        onKeyDown: ue(o.onKeyDown, (f) => {
          const y = d.current !== "";
          !(f.ctrlKey || f.altKey || f.metaKey) && f.key.length === 1 && h(f.key), !(y && f.key === " ") && zu.includes(f.key) && (x(), f.preventDefault());
        })
      }
    ) });
  }
);
$o.displayName = Lo;
var Fo = "SelectValue", Wo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, className: n, style: o, children: i, placeholder: a = "", ...s } = e, c = Ue(Fo, r), { onValueNodeHasChildrenChange: u } = c, p = i !== void 0, d = pe(t, c.onValueNodeChange);
    return me(() => {
      u(p);
    }, [u, p]), /* @__PURE__ */ b.jsx(
      we.span,
      {
        ...s,
        ref: d,
        style: { pointerEvents: "none" },
        children: ii(c.value) ? /* @__PURE__ */ b.jsx(b.Fragment, { children: a }) : i
      }
    );
  }
);
Wo.displayName = Fo;
var Xu = "SelectIcon", Vo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, children: n, ...o } = e;
    return /* @__PURE__ */ b.jsx(we.span, { "aria-hidden": !0, ...o, ref: t, children: n || "▼" });
  }
);
Vo.displayName = Xu;
var qu = "SelectPortal", Bo = (e) => /* @__PURE__ */ b.jsx(Co, { asChild: !0, ...e });
Bo.displayName = qu;
var qe = "SelectContent", zo = l.forwardRef(
  (e, t) => {
    const r = Ue(qe, e.__scopeSelect), [n, o] = l.useState();
    if (me(() => {
      o(new DocumentFragment());
    }, []), !r.open) {
      const i = n;
      return i ? Dt.createPortal(
        /* @__PURE__ */ b.jsx(Ho, { scope: e.__scopeSelect, children: /* @__PURE__ */ b.jsx(Vt.Slot, { scope: e.__scopeSelect, children: /* @__PURE__ */ b.jsx("div", { children: e.children }) }) }),
        i
      ) : null;
    }
    return /* @__PURE__ */ b.jsx(Uo, { ...e, ref: t });
  }
);
zo.displayName = qe;
var Ce = 10, [Ho, Ye] = ut(qe), Zu = "SelectContentImpl", Ju = /* @__PURE__ */ Ro("SelectContent.RemoveScroll"), Uo = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: r,
      position: n = "item-aligned",
      onCloseAutoFocus: o,
      onEscapeKeyDown: i,
      onPointerDownOutside: a,
      //
      // PopperContent props
      side: s,
      sideOffset: c,
      align: u,
      alignOffset: p,
      arrowPadding: d,
      collisionBoundary: h,
      collisionPadding: g,
      sticky: x,
      hideWhenDetached: f,
      avoidCollisions: y,
      //
      ...w
    } = e, v = Ue(qe, r), [S, E] = l.useState(null), [R, A] = l.useState(null), P = pe(t, (N) => E(N)), [L, H] = l.useState(null), [V, F] = l.useState(
      null
    ), T = Bt(r), [W, j] = l.useState(!1), Z = l.useRef(!1);
    l.useEffect(() => {
      if (S) return su(S);
    }, [S]), Ea();
    const M = l.useCallback(
      (N) => {
        const [B, ...re] = T().map((Y) => Y.ref.current), [$] = re.slice(-1), U = document.activeElement;
        for (const Y of N)
          if (Y === U || (Y == null || Y.scrollIntoView({ block: "nearest" }), Y === B && R && (R.scrollTop = 0), Y === $ && R && (R.scrollTop = R.scrollHeight), Y == null || Y.focus(), document.activeElement !== U)) return;
      },
      [T, R]
    ), G = l.useCallback(
      () => M([L, S]),
      [M, L, S]
    );
    l.useEffect(() => {
      W && G();
    }, [W, G]);
    const { onOpenChange: I, triggerPointerDownPosRef: X } = v;
    l.useEffect(() => {
      if (S) {
        let N = { x: 0, y: 0 };
        const B = ($) => {
          var U, Y;
          N = {
            x: Math.abs(Math.round($.pageX) - (((U = X.current) == null ? void 0 : U.x) ?? 0)),
            y: Math.abs(Math.round($.pageY) - (((Y = X.current) == null ? void 0 : Y.y) ?? 0))
          };
        }, re = ($) => {
          N.x <= 10 && N.y <= 10 ? $.preventDefault() : S.contains($.target) || I(!1), document.removeEventListener("pointermove", B), X.current = null;
        };
        return X.current !== null && (document.addEventListener("pointermove", B), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", B), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [S, I, X]), l.useEffect(() => {
      const N = () => I(!1);
      return window.addEventListener("blur", N), window.addEventListener("resize", N), () => {
        window.removeEventListener("blur", N), window.removeEventListener("resize", N);
      };
    }, [I]);
    const [oe, te] = si((N) => {
      const B = T().filter((U) => !U.disabled), re = B.find((U) => U.ref.current === document.activeElement), $ = ai(B, N, re);
      $ && setTimeout(() => $.ref.current.focus());
    }), O = l.useCallback(
      (N, B, re) => {
        const $ = !Z.current && !re;
        (v.value !== void 0 && v.value === B || $) && (H(N), $ && (Z.current = !0));
      },
      [v.value]
    ), ie = l.useCallback(() => S == null ? void 0 : S.focus(), [S]), k = l.useCallback(
      (N, B, re) => {
        const $ = !Z.current && !re;
        (v.value !== void 0 && v.value === B || $) && F(N);
      },
      [v.value]
    ), K = n === "popper" ? yr : Yo, le = K === yr ? {
      side: s,
      sideOffset: c,
      align: u,
      alignOffset: p,
      arrowPadding: d,
      collisionBoundary: h,
      collisionPadding: g,
      sticky: x,
      hideWhenDetached: f,
      avoidCollisions: y
    } : {};
    return /* @__PURE__ */ b.jsx(
      Ho,
      {
        scope: r,
        content: S,
        viewport: R,
        onViewportChange: A,
        itemRefCallback: O,
        selectedItem: L,
        onItemLeave: ie,
        itemTextRefCallback: k,
        focusSelectedItem: G,
        selectedItemText: V,
        position: n,
        isPositioned: W,
        searchRef: oe,
        children: /* @__PURE__ */ b.jsx(Do, { as: Ju, allowPinchZoom: !0, children: /* @__PURE__ */ b.jsx(
          Jn,
          {
            asChild: !0,
            trapped: v.open,
            onMountAutoFocus: (N) => {
              N.preventDefault();
            },
            onUnmountAutoFocus: ue(o, (N) => {
              var B;
              (B = v.trigger) == null || B.focus({ preventScroll: !0 }), N.preventDefault();
            }),
            children: /* @__PURE__ */ b.jsx(
              qn,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: i,
                onPointerDownOutside: a,
                onFocusOutside: (N) => N.preventDefault(),
                onDismiss: () => v.onOpenChange(!1),
                children: /* @__PURE__ */ b.jsx(
                  K,
                  {
                    role: "listbox",
                    id: v.contentId,
                    "data-state": v.open ? "open" : "closed",
                    dir: v.dir,
                    onContextMenu: (N) => N.preventDefault(),
                    ...w,
                    ...le,
                    onPlaced: () => j(!0),
                    ref: P,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...w.style
                    },
                    onKeyDown: ue(w.onKeyDown, (N) => {
                      const B = N.ctrlKey || N.altKey || N.metaKey;
                      if (N.key === "Tab" && N.preventDefault(), !B && N.key.length === 1 && te(N.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(N.key)) {
                        let $ = T().filter((U) => !U.disabled).map((U) => U.ref.current);
                        if (["ArrowUp", "End"].includes(N.key) && ($ = $.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(N.key)) {
                          const U = N.target, Y = $.indexOf(U);
                          $ = $.slice(Y + 1);
                        }
                        setTimeout(() => M($)), N.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
Uo.displayName = Zu;
var Qu = "SelectItemAlignedPosition", Yo = l.forwardRef((e, t) => {
  const { __scopeSelect: r, onPlaced: n, ...o } = e, i = Ue(qe, r), a = Ye(qe, r), [s, c] = l.useState(null), [u, p] = l.useState(null), d = pe(t, (P) => p(P)), h = Bt(r), g = l.useRef(!1), x = l.useRef(!0), { viewport: f, selectedItem: y, selectedItemText: w, focusSelectedItem: v } = a, S = l.useCallback(() => {
    if (i.trigger && i.valueNode && s && u && f && y && w) {
      const P = i.trigger.getBoundingClientRect(), L = u.getBoundingClientRect(), H = i.valueNode.getBoundingClientRect(), V = w.getBoundingClientRect();
      if (i.dir !== "rtl") {
        const U = V.left - L.left, Y = H.left - U, de = P.left - Y, se = P.width + de, he = Math.max(se, L.width), fe = window.innerWidth - Ce, Ee = on(Y, [
          Ce,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Ce, fe - he)
        ]);
        s.style.minWidth = se + "px", s.style.left = Ee + "px";
      } else {
        const U = L.right - V.right, Y = window.innerWidth - H.right - U, de = window.innerWidth - P.right - Y, se = P.width + de, he = Math.max(se, L.width), fe = window.innerWidth - Ce, Ee = on(Y, [
          Ce,
          Math.max(Ce, fe - he)
        ]);
        s.style.minWidth = se + "px", s.style.right = Ee + "px";
      }
      const F = h(), T = window.innerHeight - Ce * 2, W = f.scrollHeight, j = window.getComputedStyle(u), Z = parseInt(j.borderTopWidth, 10), M = parseInt(j.paddingTop, 10), G = parseInt(j.borderBottomWidth, 10), I = parseInt(j.paddingBottom, 10), X = Z + M + W + I + G, oe = Math.min(y.offsetHeight * 5, X), te = window.getComputedStyle(f), O = parseInt(te.paddingTop, 10), ie = parseInt(te.paddingBottom, 10), k = P.top + P.height / 2 - Ce, K = T - k, le = y.offsetHeight / 2, N = y.offsetTop + le, B = Z + M + N, re = X - B;
      if (B <= k) {
        const U = F.length > 0 && y === F[F.length - 1].ref.current;
        s.style.bottom = "0px";
        const Y = u.clientHeight - f.offsetTop - f.offsetHeight, de = Math.max(
          K,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (U ? ie : 0) + Y + G
        ), se = B + de;
        s.style.height = se + "px";
      } else {
        const U = F.length > 0 && y === F[0].ref.current;
        s.style.top = "0px";
        const de = Math.max(
          k,
          Z + f.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (U ? O : 0) + le
        ) + re;
        s.style.height = de + "px", f.scrollTop = B - k + f.offsetTop;
      }
      s.style.margin = `${Ce}px 0`, s.style.minHeight = oe + "px", s.style.maxHeight = T + "px", n == null || n(), requestAnimationFrame(() => g.current = !0);
    }
  }, [
    h,
    i.trigger,
    i.valueNode,
    s,
    u,
    f,
    y,
    w,
    i.dir,
    n
  ]);
  me(() => S(), [S]);
  const [E, R] = l.useState();
  me(() => {
    u && R(window.getComputedStyle(u).zIndex);
  }, [u]);
  const A = l.useCallback(
    (P) => {
      P && x.current === !0 && (S(), v == null || v(), x.current = !1);
    },
    [S, v]
  );
  return /* @__PURE__ */ b.jsx(
    td,
    {
      scope: r,
      contentWrapper: s,
      shouldExpandOnScrollRef: g,
      onScrollButtonChange: A,
      children: /* @__PURE__ */ b.jsx(
        "div",
        {
          ref: c,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: E
          },
          children: /* @__PURE__ */ b.jsx(
            we.div,
            {
              ...o,
              ref: d,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...o.style
              }
            }
          )
        }
      )
    }
  );
});
Yo.displayName = Qu;
var ed = "SelectPopperPosition", yr = l.forwardRef((e, t) => {
  const {
    __scopeSelect: r,
    align: n = "start",
    collisionPadding: o = Ce,
    ...i
  } = e, a = zt(r);
  return /* @__PURE__ */ b.jsx(
    Pc,
    {
      ...a,
      ...i,
      ref: t,
      align: n,
      collisionPadding: o,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...i.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
yr.displayName = ed;
var [td, Dr] = ut(qe, {}), br = "SelectViewport", Go = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, nonce: n, ...o } = e, i = Ye(br, r), a = Dr(br, r), s = pe(t, i.onViewportChange), c = l.useRef(0);
    return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: n
        }
      ),
      /* @__PURE__ */ b.jsx(Vt.Slot, { scope: r, children: /* @__PURE__ */ b.jsx(
        we.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...o,
          ref: s,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...o.style
          },
          onScroll: ue(o.onScroll, (u) => {
            const p = u.currentTarget, { contentWrapper: d, shouldExpandOnScrollRef: h } = a;
            if (h != null && h.current && d) {
              const g = Math.abs(c.current - p.scrollTop);
              if (g > 0) {
                const x = window.innerHeight - Ce * 2, f = parseFloat(d.style.minHeight), y = parseFloat(d.style.height), w = Math.max(f, y);
                if (w < x) {
                  const v = w + g, S = Math.min(x, v), E = v - S;
                  d.style.height = S + "px", d.style.bottom === "0px" && (p.scrollTop = E > 0 ? E : 0, d.style.justifyContent = "flex-end");
                }
              }
            }
            c.current = p.scrollTop;
          })
        }
      ) })
    ] });
  }
);
Go.displayName = br;
var Ko = "SelectGroup", [rd, nd] = ut(Ko), od = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = Pr();
    return /* @__PURE__ */ b.jsx(rd, { scope: r, id: o, children: /* @__PURE__ */ b.jsx(we.div, { role: "group", "aria-labelledby": o, ...n, ref: t }) });
  }
);
od.displayName = Ko;
var Xo = "SelectLabel", id = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = nd(Xo, r);
    return /* @__PURE__ */ b.jsx(we.div, { id: o.id, ...n, ref: t });
  }
);
id.displayName = Xo;
var jt = "SelectItem", [sd, qo] = ut(jt), Zo = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: r,
      value: n,
      disabled: o = !1,
      textValue: i,
      ...a
    } = e, s = Ue(jt, r), c = Ye(jt, r), u = s.value === n, [p, d] = l.useState(i ?? ""), [h, g] = l.useState(!1), x = pe(
      t,
      (v) => {
        var S;
        return (S = c.itemRefCallback) == null ? void 0 : S.call(c, v, n, o);
      }
    ), f = Pr(), y = l.useRef("touch"), w = () => {
      o || (s.onValueChange(n), s.onOpenChange(!1));
    };
    if (n === "")
      throw new Error(
        "A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder."
      );
    return /* @__PURE__ */ b.jsx(
      sd,
      {
        scope: r,
        value: n,
        disabled: o,
        textId: f,
        isSelected: u,
        onItemTextChange: l.useCallback((v) => {
          d((S) => S || ((v == null ? void 0 : v.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ b.jsx(
          Vt.ItemSlot,
          {
            scope: r,
            value: n,
            disabled: o,
            textValue: p,
            children: /* @__PURE__ */ b.jsx(
              we.div,
              {
                role: "option",
                "aria-labelledby": f,
                "data-highlighted": h ? "" : void 0,
                "aria-selected": u && h,
                "data-state": u ? "checked" : "unchecked",
                "aria-disabled": o || void 0,
                "data-disabled": o ? "" : void 0,
                tabIndex: o ? void 0 : -1,
                ...a,
                ref: x,
                onFocus: ue(a.onFocus, () => g(!0)),
                onBlur: ue(a.onBlur, () => g(!1)),
                onClick: ue(a.onClick, () => {
                  y.current !== "mouse" && w();
                }),
                onPointerUp: ue(a.onPointerUp, () => {
                  y.current === "mouse" && w();
                }),
                onPointerDown: ue(a.onPointerDown, (v) => {
                  y.current = v.pointerType;
                }),
                onPointerMove: ue(a.onPointerMove, (v) => {
                  var S;
                  y.current = v.pointerType, o ? (S = c.onItemLeave) == null || S.call(c) : y.current === "mouse" && v.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: ue(a.onPointerLeave, (v) => {
                  var S;
                  v.currentTarget === document.activeElement && ((S = c.onItemLeave) == null || S.call(c));
                }),
                onKeyDown: ue(a.onKeyDown, (v) => {
                  var E;
                  ((E = c.searchRef) == null ? void 0 : E.current) !== "" && v.key === " " || (Hu.includes(v.key) && w(), v.key === " " && v.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }
);
Zo.displayName = jt;
var vt = "SelectItemText", Jo = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, className: n, style: o, ...i } = e, a = Ue(vt, r), s = Ye(vt, r), c = qo(vt, r), u = Ku(vt, r), [p, d] = l.useState(null), h = pe(
      t,
      (w) => d(w),
      c.onItemTextChange,
      (w) => {
        var v;
        return (v = s.itemTextRefCallback) == null ? void 0 : v.call(s, w, c.value, c.disabled);
      }
    ), g = p == null ? void 0 : p.textContent, x = l.useMemo(
      () => /* @__PURE__ */ b.jsx("option", { value: c.value, disabled: c.disabled, children: g }, c.value),
      [c.disabled, c.value, g]
    ), { onNativeOptionAdd: f, onNativeOptionRemove: y } = u;
    return me(() => (f(x), () => y(x)), [f, y, x]), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(we.span, { id: c.textId, ...i, ref: h }),
      c.isSelected && a.valueNode && !a.valueNodeHasChildren ? Dt.createPortal(i.children, a.valueNode) : null
    ] });
  }
);
Jo.displayName = vt;
var Qo = "SelectItemIndicator", ei = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return qo(Qo, r).isSelected ? /* @__PURE__ */ b.jsx(we.span, { "aria-hidden": !0, ...n, ref: t }) : null;
  }
);
ei.displayName = Qo;
var xr = "SelectScrollUpButton", ti = l.forwardRef((e, t) => {
  const r = Ye(xr, e.__scopeSelect), n = Dr(xr, e.__scopeSelect), [o, i] = l.useState(!1), a = pe(t, n.onScrollButtonChange);
  return me(() => {
    if (r.viewport && r.isPositioned) {
      let s = function() {
        const u = c.scrollTop > 0;
        i(u);
      };
      const c = r.viewport;
      return s(), c.addEventListener("scroll", s), () => c.removeEventListener("scroll", s);
    }
  }, [r.viewport, r.isPositioned]), o ? /* @__PURE__ */ b.jsx(
    ni,
    {
      ...e,
      ref: a,
      onAutoScroll: () => {
        const { viewport: s, selectedItem: c } = r;
        s && c && (s.scrollTop = s.scrollTop - c.offsetHeight);
      }
    }
  ) : null;
});
ti.displayName = xr;
var wr = "SelectScrollDownButton", ri = l.forwardRef((e, t) => {
  const r = Ye(wr, e.__scopeSelect), n = Dr(wr, e.__scopeSelect), [o, i] = l.useState(!1), a = pe(t, n.onScrollButtonChange);
  return me(() => {
    if (r.viewport && r.isPositioned) {
      let s = function() {
        const u = c.scrollHeight - c.clientHeight, p = Math.ceil(c.scrollTop) < u;
        i(p);
      };
      const c = r.viewport;
      return s(), c.addEventListener("scroll", s), () => c.removeEventListener("scroll", s);
    }
  }, [r.viewport, r.isPositioned]), o ? /* @__PURE__ */ b.jsx(
    ni,
    {
      ...e,
      ref: a,
      onAutoScroll: () => {
        const { viewport: s, selectedItem: c } = r;
        s && c && (s.scrollTop = s.scrollTop + c.offsetHeight);
      }
    }
  ) : null;
});
ri.displayName = wr;
var ni = l.forwardRef((e, t) => {
  const { __scopeSelect: r, onAutoScroll: n, ...o } = e, i = Ye("SelectScrollButton", r), a = l.useRef(null), s = Bt(r), c = l.useCallback(() => {
    a.current !== null && (window.clearInterval(a.current), a.current = null);
  }, []);
  return l.useEffect(() => () => c(), [c]), me(() => {
    var p;
    const u = s().find((d) => d.ref.current === document.activeElement);
    (p = u == null ? void 0 : u.ref.current) == null || p.scrollIntoView({ block: "nearest" });
  }, [s]), /* @__PURE__ */ b.jsx(
    we.div,
    {
      "aria-hidden": !0,
      ...o,
      ref: t,
      style: { flexShrink: 0, ...o.style },
      onPointerDown: ue(o.onPointerDown, () => {
        a.current === null && (a.current = window.setInterval(n, 50));
      }),
      onPointerMove: ue(o.onPointerMove, () => {
        var u;
        (u = i.onItemLeave) == null || u.call(i), a.current === null && (a.current = window.setInterval(n, 50));
      }),
      onPointerLeave: ue(o.onPointerLeave, () => {
        c();
      })
    }
  );
}), ad = "SelectSeparator", ld = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return /* @__PURE__ */ b.jsx(we.div, { "aria-hidden": !0, ...n, ref: t });
  }
);
ld.displayName = ad;
var Sr = "SelectArrow", cd = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: r, ...n } = e, o = zt(r), i = Ue(Sr, r), a = Ye(Sr, r);
    return i.open && a.position === "popper" ? /* @__PURE__ */ b.jsx(Ac, { ...o, ...n, ref: t }) : null;
  }
);
cd.displayName = Sr;
var ud = "SelectBubbleInput", oi = l.forwardRef(
  ({ __scopeSelect: e, value: t, ...r }, n) => {
    const o = l.useRef(null), i = pe(n, o), a = Yc(t);
    return l.useEffect(() => {
      const s = o.current;
      if (!s) return;
      const c = window.HTMLSelectElement.prototype, p = Object.getOwnPropertyDescriptor(
        c,
        "value"
      ).set;
      if (a !== t && p) {
        const d = new Event("change", { bubbles: !0 });
        p.call(s, t), s.dispatchEvent(d);
      }
    }, [a, t]), /* @__PURE__ */ b.jsx(
      we.select,
      {
        ...r,
        style: { ...Po, ...r.style },
        ref: i,
        defaultValue: t
      }
    );
  }
);
oi.displayName = ud;
function ii(e) {
  return e === "" || e === void 0;
}
function si(e) {
  const t = Be(e), r = l.useRef(""), n = l.useRef(0), o = l.useCallback(
    (a) => {
      const s = r.current + a;
      t(s), function c(u) {
        r.current = u, window.clearTimeout(n.current), u !== "" && (n.current = window.setTimeout(() => c(""), 1e3));
      }(s);
    },
    [t]
  ), i = l.useCallback(() => {
    r.current = "", window.clearTimeout(n.current);
  }, []);
  return l.useEffect(() => () => window.clearTimeout(n.current), []), [r, o, i];
}
function ai(e, t, r) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = r ? e.indexOf(r) : -1;
  let a = dd(e, Math.max(i, 0));
  o.length === 1 && (a = a.filter((u) => u !== r));
  const c = a.find(
    (u) => u.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== r ? c : void 0;
}
function dd(e, t) {
  return e.map((r, n) => e[(t + n) % e.length]);
}
var fd = Mo, pd = $o, md = Wo, hd = Vo, gd = Bo, vd = zo, yd = Go, bd = Zo, xd = Jo, wd = ei, Sd = ti, Ed = ri;
function Cd({
  ...e
}) {
  return /* @__PURE__ */ b.jsx(fd, { "data-slot": "select", ...e });
}
function Rd({
  ...e
}) {
  return /* @__PURE__ */ b.jsx(md, { "data-slot": "select-value", ...e });
}
function Pd({
  className: e,
  size: t = "default",
  children: r,
  ...n
}) {
  return /* @__PURE__ */ b.jsxs(
    pd,
    {
      "data-slot": "select-trigger",
      "data-size": t,
      className: Ne(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...n,
      children: [
        r,
        /* @__PURE__ */ b.jsx(hd, { asChild: !0, children: /* @__PURE__ */ b.jsx(kn, { className: "size-4 opacity-50" }) })
      ]
    }
  );
}
function Ad({
  className: e,
  children: t,
  position: r = "popper",
  ...n
}) {
  return /* @__PURE__ */ b.jsx(gd, { children: /* @__PURE__ */ b.jsxs(
    vd,
    {
      "data-slot": "select-content",
      className: Ne(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
        r === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        e
      ),
      position: r,
      ...n,
      children: [
        /* @__PURE__ */ b.jsx(Od, {}),
        /* @__PURE__ */ b.jsx(
          yd,
          {
            className: Ne(
              "p-1",
              r === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children: t
          }
        ),
        /* @__PURE__ */ b.jsx(Td, {})
      ]
    }
  ) });
}
function _d({
  className: e,
  children: t,
  ...r
}) {
  return /* @__PURE__ */ b.jsxs(
    bd,
    {
      "data-slot": "select-item",
      className: Ne(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        e
      ),
      ...r,
      children: [
        /* @__PURE__ */ b.jsx("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ b.jsx(wd, { children: /* @__PURE__ */ b.jsx(_i, { className: "size-4" }) }) }),
        /* @__PURE__ */ b.jsx(xd, { children: t })
      ]
    }
  );
}
function Od({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Sd,
    {
      "data-slot": "select-scroll-up-button",
      className: Ne(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...t,
      children: /* @__PURE__ */ b.jsx(Oi, { className: "size-4" })
    }
  );
}
function Td({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ b.jsx(
    Ed,
    {
      "data-slot": "select-scroll-down-button",
      className: Ne(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...t,
      children: /* @__PURE__ */ b.jsx(kn, { className: "size-4" })
    }
  );
}
const Nd = {
  pending: { bg: "#FEFCE8", border: "#EAB308", text: "#854D0E" },
  rejected: { bg: "#FEF2F2", border: "#EF4444", text: "#991B1B" },
  completed: { bg: "#F0FDF4", border: "#22C55E", text: "#166534" },
  success: { bg: "#F0FDF4", border: "#22C55E", text: "#166534" }
}, kd = {
  meeting: { boxColor: "bg-blue-500", icon: Wi },
  booking: { boxColor: "bg-emerald-500", icon: Fi },
  concert: { boxColor: "bg-purple-500", icon: $i },
  party: { boxColor: "bg-pink-500", icon: Li },
  food: { boxColor: "bg-amber-500", icon: Mi },
  show: { boxColor: "bg-rose-500", icon: Di },
  private: { boxColor: "bg-slate-500", icon: ji }
}, Nn = [
  "bg-pink-500",
  "bg-orange-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-emerald-500",
  "bg-rose-500"
], Md = ({
  events: e = [],
  initialDate: t = /* @__PURE__ */ new Date(),
  className: r = "",
  theme: n = "#3B82F6",
  type: o = "",
  mode: i = "light",
  showThemeToggle: a = !1,
  statusColors: s = {},
  onEventClick: c,
  onCellClick: u
}) => {
  const [p, d] = gt(t), [h, g] = gt(i), [x, f] = gt(() => (/* @__PURE__ */ new Date()).toISOString().split("T")[0]), [y, w] = gt([]);
  Ai(() => {
    g(i);
  }, [i]);
  const v = h === "dark", E = ((O) => {
    if (!O) return { className: "", style: {} };
    if (O.startsWith("#") || O.startsWith("rgb") || O.startsWith("hsl")) return { className: "", style: { backgroundColor: O } };
    const k = [
      "slate",
      "gray",
      "zinc",
      "neutral",
      "stone",
      "red",
      "orange",
      "amber",
      "yellow",
      "lime",
      "green",
      "emerald",
      "teal",
      "cyan",
      "sky",
      "blue",
      "indigo",
      "violet",
      "purple",
      "fuchsia",
      "pink",
      "rose"
    ], K = O.split("-");
    return K.length >= 2 && k.includes(K[0]) ? { className: `bg-${O}`, style: {} } : {
      className: O.startsWith("bg-") ? O : `bg-${O}`,
      style: {}
    };
  })(n), R = p.getFullYear(), A = p.getMonth(), P = new Date(R, A + 1, 0).getDate(), L = new Date(R, A, 1).getDay(), H = L === 0 ? 6 : L - 1, V = new Date(R, A, 0).getDate(), F = (O) => {
    const ie = O.getFullYear(), k = String(O.getMonth() + 1).padStart(2, "0"), K = String(O.getDate()).padStart(2, "0");
    return `${ie}-${k}-${K}`;
  }, T = Zt(() => {
    const O = [];
    for (let k = H - 1; k >= 0; k--) {
      const K = new Date(R, A - 1, V - k);
      O.push({ date: K, currentMonth: !1 });
    }
    for (let k = 1; k <= P; k++) {
      const K = new Date(R, A, k);
      O.push({ date: K, currentMonth: !0 });
    }
    const ie = O.length > 35 ? 42 - O.length : 35 - O.length;
    for (let k = 1; k <= ie; k++) {
      const K = new Date(R, A + 1, k);
      O.push({ date: K, currentMonth: !1 });
    }
    return O;
  }, [R, A, H, P, V]), W = () => {
    const O = /* @__PURE__ */ new Date();
    d(O), f(F(O));
  }, j = (O) => d(new Date(R, parseInt(O), 1)), Z = (O) => d(new Date(R + O, A, 1)), M = Zt(
    () => ({
      ...Nd,
      ...s
    }),
    [s]
  ), G = Zt(() => {
    const O = {};
    return T.forEach((k) => O[F(k.date)] = []), [...e].sort((k, K) => {
      if (k.startDate !== K.startDate)
        return k.startDate.localeCompare(K.startDate);
      const le = new Date(k.endDate).getTime() - new Date(k.startDate).getTime();
      return new Date(K.endDate).getTime() - new Date(K.startDate).getTime() - le;
    }).forEach((k) => {
      const K = [];
      let le = new Date(k.startDate);
      const N = new Date(k.endDate);
      for (; le <= N; ) {
        const $ = F(le);
        O[$] && K.push($), le.setDate(le.getDate() + 1);
      }
      if (K.length === 0) return;
      let B = 0, re = !1;
      for (; !re; )
        K.every(
          (U) => !O[U][B]
        ) ? re = !0 : B++;
      K.forEach(($) => {
        for (; O[$].length < B; ) O[$].push(null);
        let U = "mid";
        k.startDate === k.endDate ? U = "single" : $ === k.startDate ? U = "start" : $ === k.endDate && (U = "end"), O[$][B] = { event: k, pos: U };
      });
    }), O;
  }, [e, T]), I = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ], X = (O) => M[O || ""] || M.completed, oe = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], te = (O, ie) => {
    O.stopPropagation(), w(
      (k) => k.includes(ie) ? k.filter((K) => K !== ie) : [...k, ie]
    );
  };
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      className: `w-full select-none ${r} ${v ? "bg-black text-white" : "bg-white text-gray-900"} transition-colors duration-500 overflow-hidden rounded-2xl`,
      children: [
        /* @__PURE__ */ b.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between mb-8 px-4 md:px-6 gap-4 py-4", children: [
          /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-2 w-full sm:w-auto", children: [
            /* @__PURE__ */ b.jsxs(Cd, { value: A.toString(), onValueChange: j, children: [
              /* @__PURE__ */ b.jsx(
                Pd,
                {
                  className: `w-full sm:w-[180px] h-11 rounded-xl font-semibold shadow-sm focus:ring-0 ${v ? "bg-[#1A1C1E] border-[#2A2C2E] text-white" : "bg-white border-[#EEEFF2] text-gray-700"}`,
                  children: /* @__PURE__ */ b.jsx(Rd, {})
                }
              ),
              /* @__PURE__ */ b.jsx(
                Ad,
                {
                  className: `rounded-xl shadow-xl overflow-hidden ${v ? "bg-[#1A1C1E] border-[#2A2C2E] text-white" : "bg-white border-[#EEEFF2]"}`,
                  children: I.map((O, ie) => /* @__PURE__ */ b.jsx(
                    _d,
                    {
                      value: ie.toString(),
                      className: "font-medium",
                      children: O
                    },
                    O
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ b.jsx(
              xt,
              {
                variant: "outline",
                onClick: W,
                className: `h-11 px-6 rounded-xl font-semibold transition-all active:scale-95 shadow-sm ${v ? "bg-[#1A1C1E] border-[#2A2C2E] text-white hover:bg-[#2A2C2E]" : "bg-white border-[#EEEFF2] text-gray-600 hover:bg-gray-50"}`,
                children: "Today"
              }
            )
          ] }),
          /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-4", children: [
            a && /* @__PURE__ */ b.jsx(
              xt,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => g((O) => O === "light" ? "dark" : "light"),
                className: `h-11 w-11 rounded-xl transition-all ${v ? "bg-[#1A1C1E] border border-[#2A2C2E] text-white hover:bg-[#2A2C2E]" : "bg-gray-50 border border-[#EEEFF2] text-gray-600 hover:bg-gray-100"}`,
                children: v ? /* @__PURE__ */ b.jsx(Ti, { className: "h-5 w-5" }) : /* @__PURE__ */ b.jsx(Ni, { className: "h-5 w-5" })
              }
            ),
            /* @__PURE__ */ b.jsxs(
              "div",
              {
                className: `flex items-center gap-3 p-1.5 rounded-2xl border ${v ? "bg-[#1A1C1E] border-[#2A2C2E]" : "bg-gray-50/50 border-[#EEEFF2]"}`,
                children: [
                  /* @__PURE__ */ b.jsx(
                    xt,
                    {
                      variant: "ghost",
                      size: "icon",
                      onClick: () => Z(-1),
                      className: `h-8 w-8 rounded-lg transition-all ${v ? "text-gray-400 hover:bg-black hover:text-white" : "text-gray-400 hover:bg-white hover:text-gray-900 hover:shadow-sm"}`,
                      children: /* @__PURE__ */ b.jsx(ki, { className: "h-5 w-5" })
                    }
                  ),
                  /* @__PURE__ */ b.jsx("span", { className: "text-xl font-black tracking-tight min-w-[60px] text-center", children: R }),
                  /* @__PURE__ */ b.jsx(
                    xt,
                    {
                      variant: "ghost",
                      size: "icon",
                      onClick: () => Z(1),
                      className: `h-8 w-8 rounded-lg transition-all ${v ? "text-gray-400 hover:bg-black hover:text-white" : "text-gray-400 hover:bg-white hover:text-gray-900 hover:shadow-sm"}`,
                      children: /* @__PURE__ */ b.jsx(Ii, { className: "h-5 w-5" })
                    }
                  )
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ b.jsx("div", { className: `${v ? "bg-[#2A2C2E]" : "bg-[#EEEFF2]"} p-[1px]`, children: /* @__PURE__ */ b.jsxs("div", { className: "grid grid-cols-7 gap-[1px]", children: [
          oe.map((O) => /* @__PURE__ */ b.jsx(
            "div",
            {
              className: `py-4 md:py-6 text-center text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] ${v ? "bg-black text-gray-500 border-b border-[#1A1C1E]" : "bg-white text-gray-400 border-b border-[#EEEFF2]"}`,
              children: O
            },
            O
          )),
          T.map((O, ie) => {
            const k = F(O.date), K = G[k] || [], le = F(/* @__PURE__ */ new Date()) === k, N = x === k, B = y.includes(k), re = K.some((Y) => Y !== null), $ = B ? K : K.slice(0, 3), U = K.length > 3 ? K.length - 3 : 0;
            return /* @__PURE__ */ b.jsxs(
              "div",
              {
                className: `transition-all relative flex flex-col group ${B ? "min-h-[260px] z-30 shadow-2xl" : "h-[250px] w-full p-2 md:p-3"} ${O.currentMonth ? v ? "bg-black" : "bg-white shadow-none" : v ? "bg-black/40 opacity-20" : "bg-gray-50/30 opacity-40"} ${N ? "ring-2 ring-inset" : ""} ${N ? v ? "ring-white/20" : "ring-gray-200" : ""} cursor-pointer hover:shadow-inner ${v ? "border-[#1A1C1E]" : "border-[#EEEFF2]"}`,
                onClick: () => {
                  O.currentMonth && (f(k), u && u(k));
                },
                children: [
                  re && O.currentMonth && /* @__PURE__ */ b.jsx("div", { className: "md:hidden absolute top-2 right-2 z-30", children: /* @__PURE__ */ b.jsx("div", { className: "h-1.5 w-1.5 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]" }) }),
                  /* @__PURE__ */ b.jsx("div", { className: "flex justify-start mb-2 relative z-20", children: /* @__PURE__ */ b.jsx(
                    "span",
                    {
                      className: `text-xs md:text-sm font-black flex items-center justify-center transition-all duration-300 h-6 w-6 rounded-md ${N ? v ? "bg-white text-black" : "bg-black text-white" : v ? O.currentMonth ? "text-white" : "text-gray-700" : "text-gray-900"} ${le && !N ? "text-red-500 underline underline-offset-4 decoration-2" : ""}`,
                      children: O.date.getDate()
                    }
                  ) }),
                  /* @__PURE__ */ b.jsxs(
                    "div",
                    {
                      className: `hidden md:block space-y-1.5 w-full px-0 relative z-10 flex-1 ${B ? "pb-4" : ""}`,
                      children: [
                        $.map((Y, de) => {
                          if (!Y)
                            return /* @__PURE__ */ b.jsx(
                              "div",
                              {
                                className: "h-[38px] md:h-[44px]"
                              },
                              `empty-${de}`
                            );
                          const { event: se, pos: he } = Y;
                          X(se.status);
                          const fe = he === "start" || he === "single", Ee = he === "end" || he === "single", $e = he === "mid", ye = o || se.type, Ze = ye === "booking" || ye === "meeting", Ht = kd[ye || ""] || {
                            boxColor: Nn[de % Nn.length]
                          }, dt = Ze ? "bg-[#3A4452]" : E.className, Ut = Ze ? {} : E.style;
                          return /* @__PURE__ */ b.jsxs(
                            "div",
                            {
                              onClick: (Yt) => {
                                Yt.stopPropagation(), c && c(se);
                              },
                              className: `h-[38px] md:h-[44px] cursor-pointer relative flex items-center transition-all duration-200 group/item border-y ${v ? "border-[#2A2C2E]/20" : "border-white/10"} ${dt} ${fe ? "rounded-l-xl ml-0 border-l" : `-ml-[1px] border-l-0 ${$e ? "w-[calc(100%+2px)]" : "w-[calc(100%+1px)]"}`} ${Ee ? "rounded-r-xl mr-0 border-r" : `-mr-[1px] border-r-0 shadow-none ${$e ? "w-[calc(100%+2px)]" : "w-[calc(100%+1px)]"}`} ${fe && Ee ? "rounded-xl" : ""} ${$e ? "z-[5]" : fe ? "z-[6]" : "z-[4]"}`,
                              style: Ut,
                              children: [
                                fe && /* @__PURE__ */ b.jsx(
                                  "div",
                                  {
                                    className: `h-full aspect-square flex items-center justify-center shrink-0 rounded-l-xl overflow-hidden ${Ht.boxColor} shadow-lg shadow-black/20`,
                                    children: /* @__PURE__ */ b.jsx("span", { className: "text-[10px] md:text-sm font-black text-white", children: de + 1 })
                                  }
                                ),
                                /* @__PURE__ */ b.jsxs(
                                  "div",
                                  {
                                    className: `flex items-center gap-2 px-3 min-w-0 w-full overflow-hidden ${fe ? "" : "invisible"}`,
                                    children: [
                                      fe && Ze && se.avatar && /* @__PURE__ */ b.jsxs(Ys, { className: "h-6 w-6 shrink-0 ring-2 ring-white/10 ring-offset-2 ring-offset-transparent", children: [
                                        /* @__PURE__ */ b.jsx(Gs, { src: se.avatar }),
                                        /* @__PURE__ */ b.jsx(Ks, { className: "text-[10px] bg-white/10 text-white font-black", children: se.title.charAt(0) })
                                      ] }),
                                      /* @__PURE__ */ b.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                                        /* @__PURE__ */ b.jsx("span", { className: "text-[10px] md:text-xs font-black truncate tracking-tight text-white uppercase", children: se.title }),
                                        Ze && se.status && /* @__PURE__ */ b.jsx("div", { className: "h-1.5 w-1.5 rounded-full shrink-0 animate-pulse bg-emerald-400" })
                                      ] })
                                    ]
                                  }
                                )
                              ]
                            },
                            `${se.id}-${k}`
                          );
                        }),
                        !B && U > 0 && /* @__PURE__ */ b.jsx("div", { className: "px-1", children: /* @__PURE__ */ b.jsxs(
                          "button",
                          {
                            onClick: (Y) => te(Y, k),
                            className: `w-full h-10 md:h-12 flex items-center justify-center rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] transition-all shadow-lg ${v ? "bg-[#25282b] text-white border border-[#2A2C2E] hover:bg-white hover:text-black" : "bg-gray-900 text-white hover:bg-black shadow-gray-200"}`,
                            children: [
                              "+",
                              U,
                              " More"
                            ]
                          }
                        ) }),
                        B && /* @__PURE__ */ b.jsx(
                          "button",
                          {
                            onClick: (Y) => te(Y, k),
                            className: `w-full mt-4 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${v ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-gray-900"}`,
                            children: "Collapse"
                          }
                        )
                      ]
                    }
                  )
                ]
              },
              ie
            );
          })
        ] }) })
      ]
    }
  );
};
export {
  Md as EventCalendar
};
