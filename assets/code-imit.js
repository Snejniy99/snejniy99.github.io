document.addEventListener("DOMContentLoaded", function () {
    if (typeof hljs === "undefined") return;
    hljs.registerAliases("ts", { languageName: "typescript" });
    hljs.registerAliases("ejs", { languageName: "xml" });
    hljs.registerAliases("html", { languageName: "xml" });
    hljs.registerAliases("env", { languageName: "bash" });
    hljs.highlightAll();
});
