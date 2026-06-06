// craco.config.js
module.exports = {
    webpack: {
      configure: (webpackConfig) => {
        // Loop through rules and disable source-map-loader for lucide-react
        webpackConfig.module.rules.forEach((rule) => {
          if (rule.oneOf) {
            rule.oneOf.forEach((one) => {
              if (one.use) {
                one.use.forEach((useEntry) => {
                  if (
                    useEntry.loader &&
                    useEntry.loader.includes("source-map-loader")
                  ) {
                    useEntry.exclude = [/node_modules\/lucide-react/];
                  }
                });
              }
            });
          }
        });
        return webpackConfig;
      },
    },
  };
  