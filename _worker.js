export default {
  async fetch(request, env) {
    // Serve the original responsive website files without replacing the homepage
    // with a flattened image. This keeps the real HTML, navigation, links,
    // responsive layout and CSS cloud animations active.
    return env.ASSETS.fetch(request);
  }
};
