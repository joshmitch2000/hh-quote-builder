# Agent Guidelines: HH Quote Builder

WordPress plugin for the wedding music quote builder on `/wedding-music-packages/` (Him & Her Music). Alpine.js handles package selection; an Elementor Pro Form collects details and sends the emails. Deployed by WP Pusher from a CI-built release branch.

When reporting to me, be extremely concise and sacrifice grammar for the sake of concision.

## How it fits together

| Piece | Where | Edited by |
|---|---|---|
| Packages, prices, features, add-ons | `package` + `add-on` posts (ACF) in WP Admin | Client |
| Page copy, FAQ, form fields, email actions, quote-builder CSS | Elementor (page 12625). CSS = the widgets' Custom CSS | Client |
| Data payload | `includes/data.php` → `window.HHQB_DATA` (`includes/assets.php`) | Code |
| Markup | `templates/filters.php` (`[hh_quote_builder part="filters"]`) and `templates/steps.php` (`[hh_quote_builder part="steps"]`: cards, add-ons, summary) | Code |
| State/logic | `src/store.js` (`$store.quote`) | Code |
| Show/hide Elementor elements per step, scroll, form "Go back" button | `src/steps.js` | Code |
| Copy quote into the form's hidden fields | `src/bridge.js` | Code |

Flow: `packages` → `addons` (skipped if the package has none) → `details` (the Elementor form).

## Rules (don't break)

- Both `[hh_quote_builder]` parts sit in Elementor **Shortcode** widgets **outside** the Form widget. Elementor strips Alpine attributes from Form HTML fields. Page layout: note + filters widget (class `hhqb-step-packages`) in the full-width container; steps widget + Form widget (class `hhqb-step-details`) in the 875px container.
- Any Elementor element can use `hhqb-step-packages|addons|details` to show only on those steps.
- **Styling lives in Elementor widget Custom CSS and keeps the original class names** (`package-card`, `filter-tab`, `addon-row`, `#selection-summary`…). Don't rename classes or rewrite that CSS; add rules only for new elements. Shared variables and the step-button styles sit on the 875px container's Custom CSS (used by both the steps widget and the Form).
- The Form must keep Hidden fields with IDs `selected_coverage`, `selected_style`, `package_name`, `base_price`, `estimated_total`, `selected_addons_summary`. The emails use them. No HTML in their values: Elementor strips it.
- Script order: `alpinejs` depends on `hh-quote-bundle` (both deferred), so the store registers before Alpine starts.
- The Elementor editor preview has `?elementor-preview=` in its URL (`src/env.js`). There every step shows, with an example package, for styling.
- Email templates: edit `email-templates/*.mjml`, run `npm run build:emails`, paste the compiled `.html` into the form's email actions. Never paste MJML. `customer.mjml` must keep the indicative-estimate disclaimer. Keep `[field]` shortcodes on the same line as their `<td>`: `.table-value` uses `white-space: pre-line`, so a newline shows as a blank line.

## Commands

- `npm run build`: bundle `src/` → `assets/js/bundle.js` (gitignored; CI builds it)
- `npm run check`: syntax check `src/*.js`
- `npm run version`: copy `package.json` version into the plugin header
- `npx playwright test`: E2E against staging (`BASE_URL=…` for another site). **Only run when asked.**

## Deploy

CI (`.github/workflows/deploy.yml`) builds on push and force-pushes a release branch: `main` → `release`, `v2` → `release-v2`. WP Pusher installs that branch on the site. Bump `package.json` `version` for each release.

Until go-live: work on `v2`. `main`/`release` feed the old live host and must not change. See `docs/TRACKER.md`.
