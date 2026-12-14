// PostCSS runs on src/styles/site.css after its @imports are inlined (by Vite).
// The legacy CSS: Tailwind (src/styles/tailwind.css) replaces it component by component.

// desktop-first breakpoints, in cascade order; any other @media stays where it is
const TIERS = ['(max-width: 991px)', '(max-width: 767px)', '(max-width: 479px)'];
const tierOf = (params) => TIERS.indexOf(params.replace(/^screen and /, ''));

/** Moves the breakpoint @media blocks behind all base rules, merged per breakpoint. */
const tieredMedia = () => ({
  postcssPlugin: 'tiered-media',
  Once(root, { AtRule, result }) {
    if (!result.opts.from?.endsWith('/site.css')) return;
    const tiers = TIERS.map(() => []);
    root.each((node) => {
      if (node.type !== 'atrule' || node.name !== 'media') return;
      const tier = tierOf(node.params);
      if (tier === -1) return;
      tiers[tier].push(...node.nodes);
      node.remove();
    });
    TIERS.forEach((params, i) => {
      if (tiers[i].length) root.append(new AtRule({ name: 'media', params: `screen and ${params}`, nodes: tiers[i] }));
    });
    // everything goes in the legacy cascade layer, below Tailwind's utilities (tailwind.css)
    const layer = new AtRule({ name: 'layer', params: 'legacy' });
    layer.append(root.nodes.filter((n) => !(n.type === 'atrule' && n.name === 'font-face')));
    root.append(layer);
  },
});
tieredMedia.postcss = true;

export default { plugins: [tieredMedia()] };
