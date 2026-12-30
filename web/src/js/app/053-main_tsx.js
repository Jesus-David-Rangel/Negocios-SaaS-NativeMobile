  // src/main.tsx
  var import_jsx_runtime24 = __toESM(require_jsx_runtime()), start = (state) => (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(App, { restored: state ?? {} })), hot = window.claude?.hot;
  hot?.ready ? hot.ready(start) : start(hot?.data);
})();
