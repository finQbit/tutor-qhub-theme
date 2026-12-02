// qhub_theme: Indigo fills the logo and footer slots of every MFE with its own widgets; they render Quantum Hub's
// instead. Indigo's other widgets in those slots (theme variant, user theme) stay.
Object.values(config.pluginSlots || {}).forEach((slot) => {
  slot.plugins.forEach((plugin) => {
    if (plugin.widget?.id === 'custom_logo') {
      plugin.widget.RenderWidget = QuantumHubLogo;
    }
    if (plugin.widget?.id === 'indigo_footer') {
      plugin.widget.RenderWidget = QuantumHubFooter;
    }
  });
});

// qhub_theme: Studio (the authoring MFE) renders its pages' footer in a slot of its own, where Indigo adds only its theme
// widgets: Open edX's footer there gives way to Quantum Hub's too.
const studioFooterSlot = config.pluginSlots?.['org.openedx.frontend.layout.studio_footer.v1'];
if (studioFooterSlot) {
  studioFooterSlot.plugins.unshift(
    { op: PLUGIN_OPERATIONS.Hide, widgetId: 'default_contents' },
    {
      op: PLUGIN_OPERATIONS.Insert,
      widget: { id: 'qhub_studio_footer', type: DIRECT_PLUGIN, priority: 1, RenderWidget: QuantumHubFooter },
    },
  );
}
