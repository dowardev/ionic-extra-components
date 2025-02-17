(function(){"use strict";try{if(typeof document<"u"){var r=document.createElement("style");r.appendChild(document.createTextNode('.btn-refresh-normal[data-v-69245865]{width:50px;transition:all .4s ease}.btn-refresh-expanded[data-v-69245865]{width:150px;transition:all .4s ease}.fade-refresh-enter-active[data-v-69245865],.fade-refresh-leave-active[data-v-69245865]{transition:opacity .3s ease}.fade-refresh-enter[data-v-69245865],.fade-refresh-leave-to[data-v-69245865]{opacity:0}.no-shadow[data-v-69245865]{--box-shadow: none}.card[data-v-ba9cc772]{--border-with: 1.5px;--border-radius: 4px}@property --angle{syntax: "<angle>"; initial-value: 0deg; inherits: false;}@keyframes rotate-ba9cc772{to{--angle: 360deg}}.border-animated[data-v-ba9cc772]{border:var(--border-with) solid transparent;border-radius:var(--ion-border-radius, var(--border-radius));background:linear-gradient(var(--background),var(--background)) padding-box,conic-gradient(from var(--angle),color-mix(in srgb,var(--ion-color-current) 20%,white) 0%,color-mix(in srgb,var(--ion-color-current) 40%,white) 20%,color-mix(in srgb,var(--ion-color-current) 60%,white) 40%,color-mix(in srgb,var(--ion-color-current) 80%,white) 60%,var(--ion-color-current) 80%,color-mix(in srgb,var(--ion-color-current) 20%,white) 95%) border-box;animation:2.5s rotate-ba9cc772 linear infinite}.border-solid[data-v-ba9cc772]{border:var(--border-with) solid var(--ion-color-current);border-radius:var(--ion-border-radius, var(--border-radius))}ion-card[data-v-ba9cc772]{border:var(--border-with) solid transparent;border-radius:var(--border-radius)}.completed[data-v-4c3e4633]{text-decoration:line-through}')),document.head.appendChild(r)}}catch(a){console.error("vite-plugin-css-injected-by-js",a)}})();
import { defineComponent as P, reactive as te, watch as M, createBlock as B, openBlock as i, unref as y, normalizeClass as D, withCtx as l, createElementBlock as d, createCommentVNode as f, createVNode as o, renderSlot as V, Transition as oe, ref as b, onMounted as Q, resolveComponent as g, normalizeStyle as q, createElementVNode as I, nextTick as ne, withDirectives as le, vShow as ae, Fragment as A, withKeys as U, toDisplayString as K, renderList as W, createTextVNode as X } from "vue";
import { IonButton as ie, IonCard as se, IonCardHeader as ue, IonCardTitle as de, IonCardSubtitle as re, IonCardContent as ce, createAnimation as J, isPlatform as Y, IonCheckbox as pe } from "@ionic/vue";
const fe = { key: 0 }, ve = /* @__PURE__ */ P({
  __name: "LoadButton",
  props: {
    status: { type: Boolean, default: !1 },
    color: { default: "primary" },
    mode: { default: "" },
    disabled: { type: Boolean, default: !1 },
    fill: { default: "solid" },
    shadow: { type: Boolean, default: !0 }
  },
  setup(C, { expose: _ }) {
    const s = C;
    _({ updateConfig: u });
    const e = te({
      status: s.status,
      fill: s.fill,
      color: s.color,
      mode: s.mode,
      disabled: s.disabled,
      shadow: s.shadow
    });
    M(
      () => s.status,
      (t) => {
        e.status = t;
      }
    ), M(
      () => s.fill,
      (t) => {
        e.fill = t;
      }
    ), M(
      () => s.color,
      (t) => {
        e.color = t;
      }
    ), M(
      () => s.shadow,
      (t) => {
        e.shadow = t;
      }
    );
    function u(t) {
      const { status: n, fill: c, color: m, designMode: a, disabled: S } = t;
      n !== void 0 && (e.status = n), c !== void 0 && (e.fill = c), m !== void 0 && (e.color = m), a !== void 0 && (e.mode = a), S !== void 0 && (e.disabled = S);
    }
    return (t, n) => (i(), B(y(ie), {
      mode: s.mode,
      class: D([
        e.status ? "btn-refresh-expanded" : "btn-refresh-normal",
        e.shadow == !1 ? "no-shadow" : ""
      ]),
      disabled: e.disabled,
      fill: e.fill,
      color: e.color,
      "ripple-effect": !1,
      style: { "--ripple-color": "transparent" }
    }, {
      default: l(() => [
        t.$slots["icon-start"] ? (i(), d("div", {
          key: 0,
          slot: "start",
          class: D({ "ion-padding-end": e.status })
        }, [
          V(t.$slots, "icon-start", {}, void 0, !0)
        ], 2)) : f("", !0),
        o(oe, { name: "fade-refresh" }, {
          default: l(() => [
            e.status ? (i(), d("span", fe, [
              V(t.$slots, "message", {}, void 0, !0)
            ])) : f("", !0)
          ]),
          _: 3
        }),
        t.$slots["icon-end"] ? (i(), d("div", {
          key: 1,
          slot: "end",
          class: D({ "ion-padding-start": e.status })
        }, [
          V(t.$slots, "icon-end", {}, void 0, !0)
        ], 2)) : f("", !0)
      ]),
      _: 3
    }, 8, ["mode", "class", "disabled", "fill", "color"]));
  }
}), G = (C, _) => {
  const s = C.__vccOpts || C;
  for (const [e, u] of _)
    s[e] = u;
  return s;
}, Ke = /* @__PURE__ */ G(ve, [["__scopeId", "data-v-69245865"]]), _e = { style: { display: "flex" } }, me = { style: { display: "flex", "align-items": "center" } }, Ne = /* @__PURE__ */ P({
  __name: "CardAlert",
  props: {
    color: {
      type: String,
      default: "primary"
    },
    border: {
      type: Boolean,
      default: !1
    },
    background: {
      type: Boolean,
      default: !1
    }
  },
  setup(C) {
    const _ = C, s = b(""), e = b(""), u = b("transparent");
    Q(() => {
      t(_.color, _.border);
    }), M(
      () => _,
      (n) => {
        t(n.color, n.border);
      },
      { deep: !0 }
    );
    function t(n, c) {
      s.value = getComputedStyle(document.documentElement).getPropertyValue(
        `--ion-color-${n}`
      ), e.value = getComputedStyle(
        document.documentElement
      ).getPropertyValue(`--ion-color-${n}-shade`), c ? u.value = e.value : u.value = "transparent";
    }
    return (n, c) => {
      const m = g("ion-col"), a = g("ion-row");
      return i(), B(y(se), {
        style: q({ border: "1px solid " + u.value }),
        color: _.background ? _.color : ""
      }, {
        default: l(() => [
          o(a, { class: "ion-padding-start" }, {
            default: l(() => [
              o(m, null, {
                default: l(() => [
                  I("div", _e, [
                    I("div", me, [
                      n.$slots.icon ? (i(), d("div", {
                        key: 0,
                        style: q([{ "border-radius": "50%", display: "flex", "justify-content": "center", width: "52px", height: "50px", "align-items": "center" }, {
                          "background-color": _.background ? "white" : s.value,
                          border: _.background ? "" : "1px solid" + s.value,
                          color: _.background ? s.value : "white"
                        }]),
                        class: "ion-padding"
                      }, [
                        V(n.$slots, "icon")
                      ], 4)) : f("", !0)
                    ]),
                    I("div", null, [
                      o(y(ue), null, {
                        default: l(() => [
                          o(y(de), null, {
                            default: l(() => [
                              V(n.$slots, "title")
                            ]),
                            _: 3
                          }),
                          n.$slots["sub-title"] ? (i(), B(y(re), { key: 0 }, {
                            default: l(() => [
                              V(n.$slots, "sub-title")
                            ]),
                            _: 3
                          })) : f("", !0)
                        ]),
                        _: 3
                      })
                    ])
                  ])
                ]),
                _: 3
              })
            ]),
            _: 3
          }),
          n.$slots.content ? (i(), B(a, { key: 0 }, {
            default: l(() => [
              o(m, { size: "11" }, {
                default: l(() => [
                  o(y(ce), null, {
                    default: l(() => [
                      I("div", null, [
                        V(n.$slots, "content")
                      ])
                    ]),
                    _: 3
                  })
                ]),
                _: 3
              })
            ]),
            _: 3
          })) : f("", !0)
        ]),
        _: 3
      }, 8, ["style", "color"]);
    };
  }
}), he = /* @__PURE__ */ P({
  __name: "CardOptionsExpand",
  props: {
    expanded: { type: Boolean, default: !1 },
    border: { default: () => ({
      active: !1,
      type: "solid",
      color: "primary"
    }) }
  },
  emits: ["expanded-change"],
  setup(C, { emit: _ }) {
    const s = C, e = _, u = b(null), t = b(!1);
    let n, c;
    Q(() => {
      if (u.value) {
        const a = u.value;
        n = J().addElement(a).duration(200).beforeStyles({
          height: `${a.offsetHeight}px`,
          display: "block"
        }).afterStyles({
          height: "auto",
          display: "block"
        }), c = J().addElement(a).duration(300).beforeStyles({
          height: "auto",
          display: "block"
        }).afterStyles({
          display: "block"
        });
      }
    }), M(
      () => s.expanded,
      (a) => {
        console.log(a), a !== t.value && m();
      },
      { immediate: !0 }
    ), M(
      () => s.border.color,
      (a) => {
        u.value && u.value.style.setProperty(
          "--ion-color-current",
          `var(--ion-color-${a})`
        );
      },
      { immediate: !0 }
    );
    async function m() {
      if (t.value) {
        if (u.value) {
          const a = u.value.offsetHeight;
          c.keyframes([
            { offset: 0, height: `${a}px` },
            { offset: 1, height: "55px" }
          ]);
        }
        c == null || c.stop(), t.value = !1, await (c == null ? void 0 : c.play());
      } else {
        if (u.value) {
          t.value = !0, await ne();
          const a = u.value.scrollHeight;
          t.value = !1, n.keyframes([
            { offset: 0, height: "55px" },
            { offset: 1, height: `${a}px` }
          ]);
        }
        n == null || n.stop(), t.value = !0, await (n == null ? void 0 : n.play());
      }
      e("expanded-change", t.value);
    }
    return (a, S) => {
      const T = g("ion-card");
      return i(), B(T, {
        ref_key: "cardRef",
        ref: u,
        class: D(["card", {
          "border-animated": a.border.active && a.border.type === "animated",
          "border-solid": a.border.active && a.border.type === "solid"
        }]),
        style: q({
          margin: "0px",
          "--ion-color-current": `var(--ion-color-${s.border.color})`
        })
      }, {
        default: l(() => [
          V(a.$slots, "header", {}, void 0, !0),
          le(I("div", null, [
            V(a.$slots, "content", {}, void 0, !0)
          ], 512), [
            [ae, t.value]
          ])
        ]),
        _: 3
      }, 8, ["style", "class"]);
    };
  }
}), Fe = /* @__PURE__ */ G(he, [["__scopeId", "data-v-ba9cc772"]]), N = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><path stroke-linecap='round' stroke-linejoin='round' d='M368 368L144 144M368 144L144 368' class='ionicon-fill-none ionicon-stroke-width'/></svg>", Z = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><path d='M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/><path d='M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z'/></svg>", ee = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><path d='M380.93 57.37A32 32 0 00358.3 48H94.22A46.21 46.21 0 0048 94.22v323.56A46.21 46.21 0 0094.22 464h323.56A46.36 46.36 0 00464 417.78V153.7a32 32 0 00-9.37-22.63zM256 416a64 64 0 1164-64 63.92 63.92 0 01-64 64zm48-224H112a16 16 0 01-16-16v-64a16 16 0 0116-16h192a16 16 0 0116 16v64a16 16 0 01-16 16z' stroke-linecap='round' stroke-linejoin='round' class='ionicon-fill-none ionicon-stroke-width'/></svg>", ge = { key: 0 }, ye = { key: 0 }, be = { key: 1 }, ke = ["src"], $e = { key: 1 }, Ce = { key: 2 }, we = { key: 0 }, xe = { key: 1 }, Ee = ["src"], Ie = { key: 1 }, Re = /* @__PURE__ */ P({
  __name: "ListComponent",
  props: {
    input: { default: () => ({
      placeholder: "Inserte texto",
      mode: Y("ios") ? "ios" : "md"
    }) },
    button: { default: () => ({
      text: "Agregar",
      icon: {
        path: "",
        position: "start",
        type: "icon"
      },
      fill: "solid",
      color: "primary"
    }) },
    elements: { default: () => [] }
  },
  emits: ["change"],
  setup(C, { expose: _, emit: s }) {
    const e = C, u = s;
    _({ getElements: R }), M(
      () => e.elements,
      (x) => {
        t.value = x || [];
      }
    );
    const t = b(e.elements || []), n = b(""), c = b(-1), m = b(-1), a = b("");
    function S(x) {
      t.value.push(x), n.value = "", u("change", [t.value]);
    }
    function T(x) {
      t.value.splice(x, 1), u("change", [t.value]);
    }
    function F(x) {
      const { elementIndex: h, value: v } = x;
      t.value[h] = v, u("change", [t.value]);
    }
    function R() {
      return [t.value];
    }
    return (x, h) => {
      const v = g("ion-input"), r = g("ion-col"), $ = g("ion-icon"), z = g("ion-button"), L = g("ion-row"), H = g("ion-label"), j = g("ion-item");
      return i(), d(A, null, [
        o(L, null, {
          default: l(() => [
            o(r, { size: "10" }, {
              default: l(() => [
                o(v, {
                  fill: "solid",
                  mode: e.input.mode,
                  placeholder: e.input.placeholder,
                  value: n.value,
                  onKeyup: h[0] || (h[0] = U((w) => S(w.target.value), ["enter"])),
                  onIonInput: h[1] || (h[1] = (w) => n.value = w.target.value)
                }, null, 8, ["mode", "placeholder", "value"])
              ]),
              _: 1
            }),
            o(r, {
              size: "2",
              style: { display: "flex", "align-items": "center" }
            }, {
              default: l(() => [
                o(z, {
                  disabled: n.value == "",
                  fill: e.button.fill,
                  color: e.button.color,
                  onClick: h[2] || (h[2] = (w) => S(n.value))
                }, {
                  default: l(() => {
                    var w, k;
                    return [
                      ((w = e.button.icon) == null ? void 0 : w.position) == "start" ? (i(), d("span", ge, [
                        e.button.icon.type == "icon" ? (i(), d("div", ye, [
                          o($, {
                            slot: e.button.text != "" ? "icon-only" : "",
                            icon: e.button.icon.path
                          }, null, 8, ["slot", "icon"])
                        ])) : f("", !0),
                        e.button.icon.type == "image" ? (i(), d("div", be, [
                          I("img", {
                            src: e.button.icon.path,
                            alt: ""
                          }, null, 8, ke)
                        ])) : f("", !0)
                      ])) : f("", !0),
                      e.button.text ? (i(), d("span", $e, K(e.button.text), 1)) : f("", !0),
                      ((k = e.button.icon) == null ? void 0 : k.position) == "end" ? (i(), d("span", Ce, [
                        e.button.icon.type == "icon" ? (i(), d("div", we, [
                          o($, {
                            slot: e.button.text != "" ? "icon-only" : "",
                            icon: e.button.icon.path
                          }, null, 8, ["slot", "icon"])
                        ])) : f("", !0),
                        e.button.icon.type == "image" ? (i(), d("div", xe, [
                          I("img", {
                            src: e.button.icon.path,
                            alt: ""
                          }, null, 8, Ee)
                        ])) : f("", !0)
                      ])) : f("", !0)
                    ];
                  }),
                  _: 1
                }, 8, ["disabled", "fill", "color"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        o(L, null, {
          default: l(() => [
            o(r, null, {
              default: l(() => [
                (i(!0), d(A, null, W(t.value, (w, k) => (i(), d("div", { key: k }, [
                  m.value != k ? (i(), B(j, {
                    key: 0,
                    onMouseover: (p) => c.value = k,
                    onMouseleave: h[3] || (h[3] = (p) => c.value = -1)
                  }, {
                    default: l(() => [
                      o(H, null, {
                        default: l(() => [
                          X(K(w), 1)
                        ]),
                        _: 2
                      }, 1024),
                      I("div", null, [
                        c.value == k ? (i(), B(z, {
                          key: 0,
                          slot: "end",
                          fill: "clear",
                          onClick: (p) => {
                            m.value = k, a.value = w;
                          }
                        }, {
                          default: l(() => [
                            o($, { icon: y(Z) }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : f("", !0),
                        c.value == k ? (i(), B(z, {
                          key: 1,
                          slot: "end",
                          fill: "clear",
                          onClick: (p) => T(k)
                        }, {
                          default: l(() => [
                            o($, {
                              color: "danger",
                              icon: y(N)
                            }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : f("", !0)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["onMouseover"])) : (i(), d("div", Ie, [
                    o(j, null, {
                      default: l(() => [
                        o(v, {
                          fill: "clear",
                          "label-placement": "floating",
                          label: "Editar elemento",
                          value: a.value,
                          onIonInput: h[4] || (h[4] = (p) => a.value = p.target.value)
                        }, null, 8, ["value"]),
                        o(z, {
                          slot: "end",
                          fill: "clear",
                          disabled: a.value == "",
                          onClick: (p) => {
                            F({ elementIndex: k, value: a.value }), m.value = -1;
                          }
                        }, {
                          default: l(() => [
                            o($, { icon: y(ee) }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["disabled", "onClick"]),
                        o(z, {
                          slot: "end",
                          fill: "clear",
                          onClick: h[5] || (h[5] = (p) => m.value = -1)
                        }, {
                          default: l(() => [
                            o($, { icon: y(N) }, null, 8, ["icon"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 2
                    }, 1024)
                  ]))
                ]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ], 64);
    };
  }
}), Be = { key: 0 }, Me = { key: 0 }, Se = { key: 1 }, ze = ["src"], Le = { key: 1 }, Oe = { key: 2 }, Ve = { key: 0 }, He = { key: 1 }, Te = ["src"], je = { key: 1 }, De = /* @__PURE__ */ P({
  __name: "TODOComponent",
  props: {
    input: { default: () => ({
      placeholder: "Inserte texto",
      mode: Y("ios") ? "ios" : "md"
    }) },
    button: { default: () => ({
      text: "Agregar",
      icon: {
        path: "",
        position: "start",
        type: "icon"
      },
      fill: "solid",
      color: "primary"
    }) },
    elements: { default: () => [] }
  },
  emits: ["change"],
  setup(C, { expose: _, emit: s }) {
    var h;
    const e = C, u = s;
    _({ getElements: R });
    const t = b(
      ((h = e.elements) == null ? void 0 : h.map((v, r) => ({
        ...v,
        originalIndex: r
      }))) || []
    ), n = b(""), c = b(-1), m = b(-1), a = b("");
    M(
      () => e.elements,
      (v) => {
        t.value = (v == null ? void 0 : v.map((r, $) => ({
          ...r,
          originalIndex: $
        }))) || [], x();
      },
      { immediate: !0 }
    ), M(
      t,
      (v) => {
        x(), u("change", [v]);
      },
      { deep: !0 }
    );
    function S(v) {
      t.value.push({
        checked: !1,
        value: v,
        originalIndex: t.value.length
      }), n.value = "", u("change", [t.value]);
    }
    function T(v) {
      t.value.splice(v, 1), u("change", [t.value]);
    }
    function F(v) {
      const { elementIndex: r, value: $ } = v;
      t.value[r].value = $, u("change", [t.value]);
    }
    function R() {
      return [t.value];
    }
    function x() {
      t.value.sort((v, r) => v.checked === r.checked ? v.originalIndex - r.originalIndex : v.checked ? 1 : -1);
    }
    return (v, r) => {
      const $ = g("ion-input"), z = g("ion-col"), L = g("ion-icon"), H = g("ion-button"), j = g("ion-row"), w = g("ion-label"), k = g("ion-item");
      return i(), d(A, null, [
        o(j, null, {
          default: l(() => [
            o(z, { size: "10" }, {
              default: l(() => [
                o($, {
                  fill: "solid",
                  mode: e.input.mode,
                  placeholder: e.input.placeholder,
                  value: n.value,
                  onKeyup: r[0] || (r[0] = U((p) => S(p.target.value), ["enter"])),
                  onIonInput: r[1] || (r[1] = (p) => n.value = p.target.value)
                }, null, 8, ["mode", "placeholder", "value"])
              ]),
              _: 1
            }),
            o(z, {
              size: "2",
              style: { display: "flex", "align-items": "center" }
            }, {
              default: l(() => [
                o(H, {
                  disabled: n.value == "",
                  fill: e.button.fill,
                  color: e.button.color,
                  onClick: r[2] || (r[2] = (p) => S(n.value))
                }, {
                  default: l(() => {
                    var p, E;
                    return [
                      ((p = e.button.icon) == null ? void 0 : p.position) == "start" ? (i(), d("span", Be, [
                        e.button.icon.type == "icon" ? (i(), d("div", Me, [
                          o(L, {
                            slot: e.button.text != "" ? "icon-only" : "",
                            icon: e.button.icon.path
                          }, null, 8, ["slot", "icon"])
                        ])) : f("", !0),
                        e.button.icon.type == "image" ? (i(), d("div", Se, [
                          I("img", {
                            src: e.button.icon.path,
                            alt: ""
                          }, null, 8, ze)
                        ])) : f("", !0)
                      ])) : f("", !0),
                      e.button.text ? (i(), d("span", Le, K(e.button.text), 1)) : f("", !0),
                      ((E = e.button.icon) == null ? void 0 : E.position) == "end" ? (i(), d("span", Oe, [
                        e.button.icon.type == "icon" ? (i(), d("div", Ve, [
                          o(L, {
                            slot: e.button.text != "" ? "icon-only" : "",
                            icon: e.button.icon.path
                          }, null, 8, ["slot", "icon"])
                        ])) : f("", !0),
                        e.button.icon.type == "image" ? (i(), d("div", He, [
                          I("img", {
                            src: e.button.icon.path,
                            alt: ""
                          }, null, 8, Te)
                        ])) : f("", !0)
                      ])) : f("", !0)
                    ];
                  }),
                  _: 1
                }, 8, ["disabled", "fill", "color"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        o(j, null, {
          default: l(() => [
            o(z, null, {
              default: l(() => [
                (i(!0), d(A, null, W(t.value, (p, E) => (i(), d("div", { key: E }, [
                  m.value != E ? (i(), B(k, {
                    key: 0,
                    button: "",
                    onMouseover: (O) => c.value = E,
                    onMouseleave: r[3] || (r[3] = (O) => c.value = -1),
                    onClick: (O) => {
                      p.checked = !p.checked, u("change", [t.value]);
                    }
                  }, {
                    default: l(() => [
                      o(y(pe), {
                        slot: "start",
                        checked: p.checked,
                        onIonChange: (O) => p.checked = !p.checked
                      }, null, 8, ["checked", "onIonChange"]),
                      o(w, {
                        class: D({ completed: p.checked })
                      }, {
                        default: l(() => [
                          X(K(p.value), 1)
                        ]),
                        _: 2
                      }, 1032, ["class"]),
                      I("div", null, [
                        c.value == E ? (i(), B(H, {
                          key: 0,
                          slot: "end",
                          fill: "clear",
                          onClick: (O) => {
                            m.value = E, a.value = p.value;
                          }
                        }, {
                          default: l(() => [
                            o(L, { icon: y(Z) }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : f("", !0),
                        c.value == E ? (i(), B(H, {
                          key: 1,
                          slot: "end",
                          fill: "clear",
                          onClick: (O) => T(E)
                        }, {
                          default: l(() => [
                            o(L, {
                              color: "danger",
                              icon: y(N)
                            }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : f("", !0)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["onMouseover", "onClick"])) : (i(), d("div", je, [
                    o(k, null, {
                      default: l(() => [
                        o($, {
                          fill: "clear",
                          "label-placement": "floating",
                          label: "Editar elemento",
                          value: a.value,
                          onIonInput: r[4] || (r[4] = (O) => a.value = O.target.value)
                        }, null, 8, ["value"]),
                        o(H, {
                          slot: "end",
                          fill: "clear",
                          disabled: a.value == "",
                          onClick: (O) => {
                            F({ elementIndex: E, value: a.value }), m.value = -1;
                          }
                        }, {
                          default: l(() => [
                            o(L, { icon: y(ee) }, null, 8, ["icon"])
                          ]),
                          _: 2
                        }, 1032, ["disabled", "onClick"]),
                        o(H, {
                          slot: "end",
                          fill: "clear",
                          onClick: r[5] || (r[5] = (O) => m.value = -1)
                        }, {
                          default: l(() => [
                            o(L, { icon: y(N) }, null, 8, ["icon"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 2
                    }, 1024)
                  ]))
                ]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ], 64);
    };
  }
}), qe = /* @__PURE__ */ G(De, [["__scopeId", "data-v-4c3e4633"]]);
export {
  Ne as CardAlert,
  Fe as CardOptionsExpand,
  Re as ListComponent,
  Ke as LoadButton,
  qe as TODOComponent
};
