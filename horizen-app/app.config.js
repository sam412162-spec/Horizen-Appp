// Lets the web build be served from a sub-folder (e.g. GitHub Pages at
// /Horizen-Appp). Leave WEB_BASE_URL unset for normal use.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    ...(process.env.WEB_BASE_URL ? { baseUrl: process.env.WEB_BASE_URL } : {}),
  },
});
