// craco.config.js
const path = require("path");
require("dotenv").config();

// Check if we're in development/preview mode (not production build)
// Craco sets NODE_ENV=development for start, NODE_ENV=production for build
const isDevServer = process.env.NODE_ENV !== "production";

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true",
};

// Conditionally load health check modules only if enabled
let WebpackHealthPlugin;
let setupHealthEndpoints;
let healthPluginInstance;

if (config.enableHealthCheck) {
  WebpackHealthPlugin = require("./plugins/health-check/webpack-health-plugin");
  setupHealthEndpoints = require("./plugins/health-check/health-endpoints");
  healthPluginInstance = new WebpackHealthPlugin();
}

let webpackConfig = {
  eslint: {
    configure: {
      extends: ["plugin:react-hooks/recommended"],
      rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
      },
    },
  },
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig) => {

      // Add ignored patterns to reduce watched directories
        webpackConfig.watchOptions = {
          ...webpackConfig.watchOptions,
          ignored: [
            '**/node_modules/**',
            '**/.git/**',
            '**/build/**',
            '**/dist/**',
            '**/coverage/**',
            '**/public/**',
        ],
      };

      // Add health check plugin to webpack if enabled
      if (config.enableHealthCheck && healthPluginInstance) {
        webpackConfig.plugins.push(healthPluginInstance);
      }
      return webpackConfig;
    },
  },
};

// Wrap with visual edits first (automatically adds babel plugin, dev server, and overlay in dev mode)
// Temporarily disabled due to webpack-dev-server v5 compatibility issues
if (false && isDevServer) {
  try {
    const { withVisualEdits } = require("@emergentbase/visual-edits/craco");
    webpackConfig = withVisualEdits(webpackConfig);
    
    // After visual edits, wrap the devServer function to fix webpack-dev-server v5 compatibility
    const originalDevServer = webpackConfig.devServer;
    webpackConfig.devServer = (devServerConfig) => {
      // Call original devServer if it exists
      if (originalDevServer && typeof originalDevServer === 'function') {
        devServerConfig = originalDevServer(devServerConfig);
      }
      
      // Remove deprecated webpack-dev-server v4 properties for v5 compatibility
      delete devServerConfig.onBeforeSetupMiddleware;
      delete devServerConfig.onAfterSetupMiddleware;
      
      // Fix https property - in v5 it should be part of server config
      if (devServerConfig.https) {
        const httpsValue = devServerConfig.https;
        delete devServerConfig.https;
        if (!devServerConfig.server) {
          devServerConfig.server = httpsValue === true ? 'https' : { type: 'https', options: httpsValue };
        }
      }

      // Add health check endpoints if enabled
      if (config.enableHealthCheck && setupHealthEndpoints && healthPluginInstance) {
        const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

        devServerConfig.setupMiddlewares = (middlewares, devServer) => {
          // Call original setup if exists
          if (originalSetupMiddlewares) {
            middlewares = originalSetupMiddlewares(middlewares, devServer);
          }

          // Setup health endpoints
          setupHealthEndpoints(devServer, healthPluginInstance);

          return middlewares;
        };
      } else if (!devServerConfig.setupMiddlewares) {
        // Ensure setupMiddlewares exists even if health check is disabled
        devServerConfig.setupMiddlewares = (middlewares) => middlewares;
      }

      return devServerConfig;
    };
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND' && err.message.includes('@emergentbase/visual-edits/craco')) {
      console.warn(
        "[visual-edits] @emergentbase/visual-edits not installed — visual editing disabled."
      );
    } else {
      throw err;
    }
  }
} else {
  // If not using visual edits, set up devServer config
  webpackConfig.devServer = (devServerConfig) => {
    // Remove deprecated webpack-dev-server v4 properties for v5 compatibility
    // These are set by react-scripts 5.0.1 which was built for webpack-dev-server v4
    delete devServerConfig.onBeforeSetupMiddleware;
    delete devServerConfig.onAfterSetupMiddleware;
    
    // Fix https property - in v5 it should be part of server config
    if (devServerConfig.https) {
      const httpsValue = devServerConfig.https;
      delete devServerConfig.https;
      if (!devServerConfig.server) {
        devServerConfig.server = httpsValue === true ? 'https' : { type: 'https', options: httpsValue };
      }
    }
    
    if (config.enableHealthCheck && setupHealthEndpoints && healthPluginInstance) {
      const originalSetupMiddlewares = devServerConfig.setupMiddlewares;

      devServerConfig.setupMiddlewares = (middlewares, devServer) => {
        if (originalSetupMiddlewares) {
          middlewares = originalSetupMiddlewares(middlewares, devServer);
        }
        setupHealthEndpoints(devServer, healthPluginInstance);
        return middlewares;
      };
    }
    return devServerConfig;
  };
}

module.exports = webpackConfig;
