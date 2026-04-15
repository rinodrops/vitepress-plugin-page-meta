import type { DefineComponent } from 'vue'

/**
 * Displays published and revised dates for a VitePress document page.
 * Place in the `doc-before` layout slot; the component moves itself
 * immediately before the `h1` heading via a DOM operation.
 *
 * Frontmatter keys: `published` (string | date), `revised` (string | date | array)
 *
 * CSS custom properties:
 * - `--vp-page-meta-text-color`         text color (default: var(--vp-c-text-2))
 * - `--vp-page-meta-dates-font-size`    font size  (default: 0.85rem)
 * - `--vp-page-meta-dates-margin-top`   margin top (default: 0)
 * - `--vp-page-meta-dates-margin-bottom` margin bottom (default: 0.5rem)
 */
export declare const PageDates: DefineComponent<{}>

/**
 * Renders print and copy-link buttons for a VitePress document page.
 * Hidden automatically via `@media print`.
 *
 * @prop bordered - When true, shows a top border (default: true)
 *
 * CSS custom properties:
 * - `--vp-page-meta-text-color`            icon color     (default: var(--vp-c-text-2))
 * - `--vp-page-meta-share-gap`             gap between buttons (default: 0.5rem)
 * - `--vp-page-meta-share-padding-top`     padding top    (default: 1.5rem)
 * - `--vp-page-meta-share-margin-bottom`   margin bottom  (default: 1.5rem)
 * - `--vp-page-meta-share-border-top`      border top when `bordered` is true
 *                                          (default: 1px solid var(--vp-c-divider))
 */
export declare const ShareButtons: DefineComponent<{
  bordered?: boolean
}>
