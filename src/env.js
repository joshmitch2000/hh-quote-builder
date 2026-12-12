/**
 * True inside the Elementor editor's preview iframe. Its URL always carries
 * ?elementor-preview=<id>; window.elementor isn't there yet when this runs.
 */
export const isEditor = new URLSearchParams(location.search).has("elementor-preview");
