/* Loads self-contained portfolio sections. Missing/disabled modules fail quietly. */
(function () {
  "use strict";

  var modules = [
    "assets/js/portfolio-modules/production-stories.js",
    "assets/js/portfolio-modules/recruiter-assistant.js",
    "assets/js/portfolio-modules/engineering-notebook.js"
  ];

  function loadModule(src) {
    return new Promise(function (resolve) {
      var script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = function () {
        console.warn("Portfolio module unavailable:", src);
        resolve();
      };
      document.body.appendChild(script);
    });
  }

  modules.reduce(function (chain, src) {
    return chain.then(function () { return loadModule(src); });
  }, Promise.resolve());
})();
