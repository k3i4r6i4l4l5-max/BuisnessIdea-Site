const field = {
  slots: { root: "af-field", base: "af-well" },
  defaultVariants: { size: "lg" as const },
};
export default defineAppConfig({
  ui: {
    colors: { primary: "emerald", neutral: "neutral" },
    button: {
      slots: { base: "af-btn", leadingIcon: "af-icon" },
      variants: {
        variant: {
          solid: "af-primary",
          soft: "af-soft",
          outline: "af-outline",
          ghost: "af-ghost",
        },
      },
      defaultVariants: { size: "lg" },
    },
    card: {
      slots: { root: "af-card", header: "af-head", body: "af-body" },
      variants: {
        variant: {
          outline: { root: "af-base" },
          subtle: { root: "af-subtle" },
          solid: { root: "af-paper", title: "text-default" },
        },
      },
    },
    input: field,
    textarea: field,
    select: {
      slots: {
        base: "af-well",
        content: "af-popup af-dropdown",
        item: "af-option",
      },
      defaultVariants: { size: "lg" },
    },
    formField: { slots: { root: "af-form", label: "af-label" } },
    switch: {
      slots: { base: "af-track", thumb: "af-thumb", label: "af-label" },
      defaultVariants: { size: "xl" },
    },
    checkbox: {
      slots: { base: "af-tick", label: "af-label" },
      defaultVariants: { size: "lg" },
    },
    radioGroup: {
      slots: { base: "af-tick", label: "af-label" },
      defaultVariants: { size: "lg" },
    },
    progress: {
      slots: { base: "af-progress", indicator: "af-meter" },
      defaultVariants: { size: "xl" },
    },
    slider: {
      slots: { track: "af-progress", range: "af-meter", thumb: "af-knob" },
    },
    badge: {
      slots: { base: "af-badge" },
      defaultVariants: { variant: "soft" },
    },
    tabs: {
      slots: { list: "af-tabs", indicator: "af-tab", trigger: "af-trigger" },
    },
    modal: { slots: { content: "af-popup af-dialog", overlay: "af-overlay" } },
    popover: { slots: { content: "af-popup af-dropdown" } },
    tooltip: { slots: { content: "af-popup af-dropdown" } },
    dropdownMenu: {
      slots: { content: "af-popup af-dropdown", item: "af-option" },
    },
    slideover: {
      slots: { content: "af-popup af-drawer", overlay: "af-overlay" },
    },
    toast: { slots: { root: "af-popup af-toast" } },
    accordion: {
      slots: {
        root: "af-faq",
        item: "af-fold",
        trigger: "af-question",
        content: "af-answer",
        trailingIcon: "af-chevron",
      },
    },
    alert: { slots: { root: "af-alert" } },
    table: { slots: { th: "af-label", td: "af-cell" } },
  },
});
