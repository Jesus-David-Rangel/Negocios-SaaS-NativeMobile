  // src/ui/kit.tsx
  var import_react_dom = __toESM(require_react_dom());

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var import_react29 = __toESM(require_react(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var toKebabCase = (value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ? value : (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();

  // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function toLucideIconData(iconName, iconNode, aliases = []) {
    if (iconNode == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: toKebabCase(iconName),
      size: 24,
      node: iconNode,
      ...aliases.length > 0 ? { aliases } : {}
    };
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var toCamelCase = (string) => {
    let out = "", upperNext = !1;
    for (let ch of string) {
      if (ch === "-" || ch === "_" || ch <= " ") {
        upperNext = out.length > 0;
        continue;
      }
      out.length === 0 ? out += ch.toLowerCase() : out += upperNext ? ch.toUpperCase() : ch, upperNext = !1;
    }
    return out;
  };

  // node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
  var toPascalCase = (string) => {
    let camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var import_react28 = __toESM(require_react(), 1);

  // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var mergeClasses = (...classes) => {
    let tokens = /* @__PURE__ */ new Set();
    for (let cls of classes)
      if (typeof cls == "string")
        for (let token of cls.split(/\s+/))
          token && tokens.add(token);
    return [...tokens].join(" ");
  };

  // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
  function isDefined(value) {
    return value != null;
  }
  function buildLucideIconNode(icon, params = {}) {
    let attributeNames = params.attributeNames ?? {}, getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName, viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes.width, viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes.height, aliasClassNames = icon.aliases?.filter((alias) => typeof alias == "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [], iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames], classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [], className = params.includeDefaultClasses === !1 ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName), calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
    if (params.absoluteStrokeWidth) {
      let scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes.width) / Number(params.size ?? params.width ?? defaultAttributes.width);
      Number.isFinite(scaled) && (calculatedStrokeWidth = scaled);
    }
    return [
      "svg",
      {
        ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => (attrs[getAttributeName(attrName)] = value, attrs), {}),
        ..."color" in params && params.color && {
          [getAttributeName("stroke")]: params.color
        },
        ..."size" in params && isDefined(params.size) && {
          [getAttributeName("width")]: params.size,
          [getAttributeName("height")]: params.size
        },
        ..."width" in params && isDefined(params.width) && {
          [getAttributeName("width")]: params.width
        },
        ..."height" in params && isDefined(params.height) && {
          [getAttributeName("height")]: params.height
        },
        [getAttributeName("stroke-width")]: calculatedStrokeWidth,
        ...className && {
          [getAttributeName("class")]: className
        },
        [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
        ...params.hasA11yProp === !1 ? {
          [getAttributeName("aria-hidden")]: "true"
        } : {},
        ..."attributes" in params && params.attributes
      },
      icon.node.map((child) => {
        let [name, attrs, children] = child, nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
        return children ? [name, nextAttrs, children] : [name, nextAttrs];
      })
    ];
  }

  // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function buildLucideIconForReact(icon, params = {}) {
    return buildLucideIconNode(icon, {
      ...params,
      attributeNames: {
        ...params.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect"
      }
    });
  }

  // node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
  var hasA11yProp = (props) => {
    if (props == null || typeof props != "object")
      return !1;
    for (let prop in props)
      if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null)
        return !0;
    return !1;
  };

  // node_modules/lucide-react/dist/esm/context.mjs
  var import_react27 = __toESM(require_react(), 1), LucideContext = (0, import_react27.createContext)({});
  var useLucideContext = () => (0, import_react27.useContext)(LucideContext);

  // node_modules/lucide-react/dist/esm/Icon.mjs
  var Icon = (0, import_react28.forwardRef)(
    ({
      color: color2,
      size,
      width,
      height,
      strokeWidth,
      absoluteStrokeWidth,
      nonScalingStroke,
      className = "",
      children,
      iconNode = [],
      icon = {
        node: iconNode,
        aliases: [],
        size: 24
      },
      ...rest
    }, ref) => {
      let {
        size: contextSize = 24,
        strokeWidth: contextStrokeWidth = 2,
        absoluteStrokeWidth: contextAbsoluteStrokeWidth = !1,
        nonScalingStroke: contextNonScalingStroke = !1,
        color: contextColor = "currentColor",
        className: contextClass = ""
      } = useLucideContext() ?? {}, hasAccessibleProp = hasA11yProp(rest), [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
        color: color2 ?? contextColor,
        width: width ?? size ?? contextSize,
        height: height ?? size ?? contextSize,
        strokeWidth: strokeWidth ?? contextStrokeWidth,
        absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
        nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
        className: mergeClasses(contextClass, className),
        hasA11yProp: hasAccessibleProp,
        attributes: rest
      });
      return (0, import_react28.createElement)(
        name,
        {
          ref,
          ...svgAttributes
        },
        [
          ...builtIconNode.map(([tag, attrs]) => (0, import_react28.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
    let iconData = typeof iconDataOrName == "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName, Component3 = (0, import_react29.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react29.createElement)(Icon, {
        ref,
        icon: iconData,
        className,
        ...props
      })
    );
    return iconData.name && (Component3.displayName = toPascalCase(iconData.name)), Component3;
  }

  // node_modules/lucide-react/dist/esm/icons/arrow-down-left.mjs
  var __iconData = {
    name: "arrow-down-left",
    size: 24,
    node: [
      ["path", { d: "M17 7 7 17", key: "15tmo1" }],
      ["path", { d: "M17 17H7V7", key: "1org7z" }]
    ]
  };
  __iconData.node;
  var ArrowDownLeft = createLucideIcon(__iconData);

  // node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
  var __iconData2 = {
    name: "arrow-up-right",
    size: 24,
    node: [
      ["path", { d: "M7 7h10v10", key: "1tivn9" }],
      ["path", { d: "M7 17 17 7", key: "1vkiza" }]
    ]
  };
  __iconData2.node;
  var ArrowUpRight = createLucideIcon(__iconData2);

  // node_modules/lucide-react/dist/esm/icons/banknote.mjs
  var __iconData3 = {
    name: "banknote",
    size: 24,
    node: [
      ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
      ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
    ]
  };
  __iconData3.node;
  var Banknote = createLucideIcon(__iconData3);

  // node_modules/lucide-react/dist/esm/icons/calendar-days.mjs
  var __iconData4 = {
    name: "calendar-days",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M8 13h.01", key: "1sbv64" }],
      ["path", { d: "M12 13h.01", key: "y0uutt" }],
      ["path", { d: "M16 13h.01", key: "wip0gl" }],
      ["path", { d: "M8 17h.01", key: "p3bg7i" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }],
      ["path", { d: "M16 17h.01", key: "ql8jdd" }]
    ]
  };
  __iconData4.node;
  var CalendarDays = createLucideIcon(__iconData4);

  // node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData5 = {
    name: "car",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
          key: "5owen"
        }
      ],
      ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
      ["path", { d: "M9 17h6", key: "r8uit2" }],
      ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
    ]
  };
  __iconData5.node;
  var Car = createLucideIcon(__iconData5);

  // node_modules/lucide-react/dist/esm/icons/chart-column-big.mjs
  var __iconData6 = {
    name: "chart-column-big",
    size: 24,
    node: [
      ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
      ["rect", { x: "15", y: "5", width: "4", height: "12", rx: "1", key: "q8uenq" }],
      ["rect", { x: "7", y: "8", width: "4", height: "9", rx: "1", key: "sr5ea" }]
    ],
    aliases: ["bar-chart-big"]
  };
  __iconData6.node;
  var ChartColumnBig = createLucideIcon(__iconData6);

  // node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData7 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData7.node;
  var Check = createLucideIcon(__iconData7);

  // node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData8 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData8.node;
  var ChevronDown = createLucideIcon(__iconData8);

  // node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
  var __iconData9 = {
    name: "chevron-left",
    size: 24,
    node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
  };
  __iconData9.node;
  var ChevronLeft = createLucideIcon(__iconData9);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData10 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData10.node;
  var ChevronRight = createLucideIcon(__iconData10);

  // node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData11 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData11.node;
  var CircleExclamationPoint = createLucideIcon(__iconData11);

  // node_modules/lucide-react/dist/esm/icons/cloud-off.mjs
  var __iconData12 = {
    name: "cloud-off",
    size: 24,
    node: [
      [
        "path",
        { d: "M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057", key: "1uxyv8" }
      ],
      ["path", { d: "M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78", key: "99tcn7" }],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData12.node;
  var CloudOff = createLucideIcon(__iconData12);

  // node_modules/lucide-react/dist/esm/icons/cloud.mjs
  var __iconData13 = {
    name: "cloud",
    size: 24,
    node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]]
  };
  __iconData13.node;
  var Cloud = createLucideIcon(__iconData13);

  // node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData14 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData14.node;
  var Coins = createLucideIcon(__iconData14);

  // node_modules/lucide-react/dist/esm/icons/copy.mjs
  var __iconData15 = {
    name: "copy",
    size: 24,
    node: [
      ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
      ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
    ]
  };
  __iconData15.node;
  var Copy = createLucideIcon(__iconData15);

  // node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData16 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData16.node;
  var CreditCard = createLucideIcon(__iconData16);

  // node_modules/lucide-react/dist/esm/icons/delete.mjs
  var __iconData17 = {
    name: "delete",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
          key: "1yo7s0"
        }
      ],
      ["path", { d: "m12 9 6 6", key: "anjzzh" }],
      ["path", { d: "m18 9-6 6", key: "1fp51s" }]
    ]
  };
  __iconData17.node;
  var Delete = createLucideIcon(__iconData17);

  // node_modules/lucide-react/dist/esm/icons/download.mjs
  var __iconData18 = {
    name: "download",
    size: 24,
    node: [
      ["path", { d: "M12 15V3", key: "m9g1x1" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
      ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
    ]
  };
  __iconData18.node;
  var Download = createLucideIcon(__iconData18);

  // node_modules/lucide-react/dist/esm/icons/eye-off.mjs
  var __iconData19 = {
    name: "eye-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
          key: "sschsj"
        }
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a"
        }
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData19.node;
  var EyeOff = createLucideIcon(__iconData19);

  // node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData20 = {
    name: "eye",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
          key: "1nclc0"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
    ]
  };
  __iconData20.node;
  var Eye = createLucideIcon(__iconData20);

  // node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData21 = {
    name: "file-text",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6"
        }
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["path", { d: "M10 9H8", key: "b1mrlr" }],
      ["path", { d: "M16 13H8", key: "t4e002" }],
      ["path", { d: "M16 17H8", key: "z1uh3a" }]
    ]
  };
  __iconData21.node;
  var FileText = createLucideIcon(__iconData21);

  // node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData22 = {
    name: "graduation-cap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
          key: "j76jl0"
        }
      ],
      ["path", { d: "M22 10v6", key: "1lu8f3" }],
      ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
    ]
  };
  __iconData22.node;
  var GraduationCap = createLucideIcon(__iconData22);

  // node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData23 = {
    name: "house",
    size: 24,
    node: [
      ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
      [
        "path",
        {
          d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
          key: "r6nss1"
        }
      ]
    ],
    aliases: ["home"]
  };
  __iconData23.node;
  var House = createLucideIcon(__iconData23);

  // node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData24 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData24.node;
  var Info = createLucideIcon(__iconData24);

  // node_modules/lucide-react/dist/esm/icons/landmark.mjs
  var __iconData25 = {
    name: "landmark",
    size: 24,
    node: [
      ["path", { d: "M10 18v-7", key: "wt116b" }],
      [
        "path",
        {
          d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
          key: "yxxwt6"
        }
      ],
      ["path", { d: "M14 18v-7", key: "vav6t3" }],
      ["path", { d: "M18 18v-7", key: "aexdmj" }],
      ["path", { d: "M3 22h18", key: "8prr45" }],
      ["path", { d: "M6 18v-7", key: "1ivflk" }]
    ]
  };
  __iconData25.node;
  var Landmark = createLucideIcon(__iconData25);

  // node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData26 = {
    name: "layers",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo"
        }
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc"
        }
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6"
        }
      ]
    ],
    aliases: ["layers-3"]
  };
  __iconData26.node;
  var Layers = createLucideIcon(__iconData26);

  // node_modules/lucide-react/dist/esm/icons/list-filter.mjs
  var __iconData27 = {
    name: "list-filter",
    size: 24,
    node: [
      ["path", { d: "M2 5h20", key: "1fs1ex" }],
      ["path", { d: "M6 12h12", key: "8npq4p" }],
      ["path", { d: "M9 19h6", key: "456am0" }]
    ]
  };
  __iconData27.node;
  var ListFilter = createLucideIcon(__iconData27);

  // node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData28 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData28.node;
  var LoaderCircle = createLucideIcon(__iconData28);

  // node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData29 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData29.node;
  var Lock = createLucideIcon(__iconData29);

  // node_modules/lucide-react/dist/esm/icons/minus.mjs
  var __iconData30 = {
    name: "minus",
    size: 24,
    node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
  };
  __iconData30.node;
  var Minus = createLucideIcon(__iconData30);

  // node_modules/lucide-react/dist/esm/icons/notebook-pen.mjs
  var __iconData31 = {
    name: "notebook-pen",
    size: 24,
    node: [
      [
        "path",
        { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4", key: "re6nr2" }
      ],
      ["path", { d: "M2 6h4", key: "aawbzj" }],
      ["path", { d: "M2 10h4", key: "l0bgd4" }],
      ["path", { d: "M2 14h4", key: "1gsvsf" }],
      ["path", { d: "M2 18h4", key: "1bu2t1" }],
      [
        "path",
        {
          d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
          key: "pqwjuv"
        }
      ]
    ]
  };
  __iconData31.node;
  var NotebookPen = createLucideIcon(__iconData31);

  // node_modules/lucide-react/dist/esm/icons/package.mjs
  var __iconData32 = {
    name: "package",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
          key: "1a0edw"
        }
      ],
      ["path", { d: "M12 22V12", key: "d0xqtd" }],
      ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
      ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
    ]
  };
  __iconData32.node;
  var Package = createLucideIcon(__iconData32);

  // node_modules/lucide-react/dist/esm/icons/palette.mjs
  var __iconData33 = {
    name: "palette",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
          key: "e79jfc"
        }
      ],
      ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
      ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
      ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
      ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
    ]
  };
  __iconData33.node;
  var Palette = createLucideIcon(__iconData33);

  // node_modules/lucide-react/dist/esm/icons/pencil.mjs
  var __iconData34 = {
    name: "pencil",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
          key: "1a8usu"
        }
      ],
      ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
    ]
  };
  __iconData34.node;
  var Pencil = createLucideIcon(__iconData34);

  // node_modules/lucide-react/dist/esm/icons/person-cycling.mjs
  var __iconData35 = {
    name: "person-cycling",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17",
          key: "v1bs9e"
        }
      ],
      ["circle", { cx: "16", cy: "5", r: "1", fill: "currentColor", key: "1muppj" }],
      ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
      ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }]
    ],
    aliases: ["bike"]
  };
  __iconData35.node;
  var PersonCycling = createLucideIcon(__iconData35);

  // node_modules/lucide-react/dist/esm/icons/plus.mjs
  var __iconData36 = {
    name: "plus",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "M12 5v14", key: "s699le" }]
    ]
  };
  __iconData36.node;
  var Plus = createLucideIcon(__iconData36);

  // node_modules/lucide-react/dist/esm/icons/receipt-text.mjs
  var __iconData37 = {
    name: "receipt-text",
    size: 24,
    node: [
      ["path", { d: "M13 16H8", key: "wsln4y" }],
      ["path", { d: "M14 8H8", key: "1l3xfs" }],
      ["path", { d: "M16 12H8", key: "1fr5h0" }],
      [
        "path",
        {
          d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
          key: "ycz6yz"
        }
      ]
    ]
  };
  __iconData37.node;
  var ReceiptText = createLucideIcon(__iconData37);

  // node_modules/lucide-react/dist/esm/icons/receipt.mjs
  var __iconData38 = {
    name: "receipt",
    size: 24,
    node: [
      ["path", { d: "M12 17V7", key: "pyj7ub" }],
      ["path", { d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8", key: "1elt7d" }],
      [
        "path",
        {
          d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
          key: "ycz6yz"
        }
      ]
    ]
  };
  __iconData38.node;
  var Receipt = createLucideIcon(__iconData38);

  // node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
  var __iconData39 = {
    name: "rotate-ccw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
    ]
  };
  __iconData39.node;
  var RotateCcw = createLucideIcon(__iconData39);

  // node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData40 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData40.node;
  var Search = createLucideIcon(__iconData40);

  // node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData41 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData41.node;
  var Smartphone = createLucideIcon(__iconData41);

  // node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData42 = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr"
        }
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
    ],
    aliases: ["stars"]
  };
  __iconData42.node;
  var Sparkles = createLucideIcon(__iconData42);

  // node_modules/lucide-react/dist/esm/icons/store.mjs
  var __iconData43 = {
    name: "store",
    size: 24,
    node: [
      ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
      [
        "path",
        {
          d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
          key: "o0xfot"
        }
      ],
      ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
    ]
  };
  __iconData43.node;
  var Store = createLucideIcon(__iconData43);

  // node_modules/lucide-react/dist/esm/icons/tag.mjs
  var __iconData44 = {
    name: "tag",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
          key: "vktsd0"
        }
      ],
      ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
    ]
  };
  __iconData44.node;
  var Tag = createLucideIcon(__iconData44);

  // node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData45 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData45.node;
  var Target = createLucideIcon(__iconData45);

  // node_modules/lucide-react/dist/esm/icons/timer.mjs
  var __iconData46 = {
    name: "timer",
    size: 24,
    node: [
      ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
      ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
      ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
    ]
  };
  __iconData46.node;
  var Timer = createLucideIcon(__iconData46);

  // node_modules/lucide-react/dist/esm/icons/trash.mjs
  var __iconData47 = {
    name: "trash",
    size: 24,
    node: [
      ["path", { d: "M10 11v6", key: "nco0om" }],
      ["path", { d: "M14 11v6", key: "outv1u" }],
      ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
      ["path", { d: "M3 6h18", key: "d0wm0j" }],
      ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
    ],
    aliases: ["trash-2"]
  };
  __iconData47.node;
  var Trash = createLucideIcon(__iconData47);

  // node_modules/lucide-react/dist/esm/icons/truck.mjs
  var __iconData48 = {
    name: "truck",
    size: 24,
    node: [
      ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
      ["path", { d: "M15 18H9", key: "1lyqi6" }],
      [
        "path",
        {
          d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
          key: "lysw3i"
        }
      ],
      ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
      ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
    ]
  };
  __iconData48.node;
  var Truck = createLucideIcon(__iconData48);

  // node_modules/lucide-react/dist/esm/icons/upload.mjs
  var __iconData49 = {
    name: "upload",
    size: 24,
    node: [
      ["path", { d: "M12 3v12", key: "1x0j5s" }],
      ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
    ]
  };
  __iconData49.node;
  var Upload = createLucideIcon(__iconData49);

  // node_modules/lucide-react/dist/esm/icons/user-plus.mjs
  var __iconData50 = {
    name: "user-plus",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
      ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
      ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
    ]
  };
  __iconData50.node;
  var UserPlus = createLucideIcon(__iconData50);

  // node_modules/lucide-react/dist/esm/icons/user-round.mjs
  var __iconData51 = {
    name: "user-round",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
      ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
    ],
    aliases: ["user-2"]
  };
  __iconData51.node;
  var UserRound = createLucideIcon(__iconData51);

  // node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData52 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData52.node;
  var Users = createLucideIcon(__iconData52);

  // node_modules/lucide-react/dist/esm/icons/vibrate.mjs
  var __iconData53 = {
    name: "vibrate",
    size: 24,
    node: [
      ["path", { d: "m2 8 2 2-2 2 2 2-2 2", key: "sv1b1" }],
      ["path", { d: "m22 8-2 2 2 2-2 2 2 2", key: "101i4y" }],
      ["rect", { x: "8", y: "5", width: "8", height: "14", rx: "2", key: "nafn43" }]
    ]
  };
  __iconData53.node;
  var Vibrate = createLucideIcon(__iconData53);

  // node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData54 = {
    name: "volume-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw"
        }
      ],
      ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
    ]
  };
  __iconData54.node;
  var Volume2 = createLucideIcon(__iconData54);

  // node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData55 = {
    name: "wallet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
          key: "18etb6"
        }
      ],
      ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
    ]
  };
  __iconData55.node;
  var Wallet = createLucideIcon(__iconData55);

  // node_modules/lucide-react/dist/esm/icons/waves-horizontal.mjs
  var __iconData56 = {
    name: "waves-horizontal",
    size: 24,
    node: [
      ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
      ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
      ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
    ],
    aliases: ["waves"]
  };
  __iconData56.node;
  var WavesHorizontal = createLucideIcon(__iconData56);

  // node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData57 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData57.node;
  var X = createLucideIcon(__iconData57);

  // node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData58 = {
    name: "zap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
          key: "1ozidm"
        }
      ]
    ]
  };
  __iconData58.node;
  var Zap = createLucideIcon(__iconData58);

