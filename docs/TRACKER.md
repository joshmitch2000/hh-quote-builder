# HH Packages — Tracker

> Owner key: 🤖 Claude · 👤 Josh · 👨‍🎤 Brother (client)
> Status: ⬜ todo · 🟨 in progress · ✅ done · ⛔ blocked (on a question)
> Last updated: 2026-12-16 · v2.0.0 live

---

## 0. Where things stand

- **Plugin** v1.2.6 live + staging. Works, but ~200 lines exist only to drive Elementor's multi-step form from outside.
- **Staging** (`staging.himandhermusic.com`, Hostinger, LiteSpeed): WP 7.2, PHP 8.3, Elementor 4.4.3. `blog_public=0` ✅.
- **Page**: Elementor page 12625. Filters shortcode sits outside a 3-step Form widget. Actions: save to DB, 2 emails, redirect (no webhook)
- **Prototype** changes are mostly *removals*. They make the page simpler, which makes the code simpler too.

---

## 1. Audit findings (code)

### Bugs
| # | Issue | Where | Fix |
|---|---|---|---|
| B1 | "indicitave" typo (×2) | Elementor form HTML | Prototype #5 |
| B2 | Quantity add-on ticked with no qty → silently left out of total + summary | `store.js` total/summary | Default qty to `1` on tick |
| B3 | `addon.max` null → qty dropdown has no options | `inject.js` / `data.php` | Default max (e.g. 4) |
| B4 | Client email uses `[field id="wedding_planning"]` | `client.mjml` | Remove with prototype #3 |
| B5 | ACF fallback path skips the `static` memo; packages missing coverage/style dropped silently | `data.php` | Minor tidy |

### Quality / simplification
| # | Finding | Recommendation |
|---|---|---|
| Q1 | **`nav.js` (204 lines) drives Elementor's multi-step form**: clicks native next/prev buttons, skips empty step 2, guards step 1, watches classes with a MutationObserver, hides filters outside step 1 | **Make the Elementor form single-step** (details only + hidden fields). Alpine owns steps 1–2 (`x-show`). Elementor still does validation/email/webhooks/redirect. Removes nearly all of `nav.js`. |
| Q2 | `inject.js` template literals + `initTree` + editor-preview MutationObserver exist because markup lives *inside* the Form widget | Once steps 1–2 sit **outside** the form, render them in PHP from one `[hh_quote_builder]` shortcode (templates in `templates/*.php`). No injection or observer. Much easier for Claude/brother to edit. |
| Q3 | Late-payload MutationObserver in `store.js` (editor preview) | Ship data with `wp_add_inline_script(..., 'before')`. It's then available at `alpine:init` everywhere, so the observer goes. |
| Q4 | "Cards rebuild" effect works around stale `x-for` | Probably a symptom of separate `initTree` roots plus the coverage setter. Goes away with Q2. Verify, then delete. |
| Q5 | Style snapping duplicated (coverage setter **and** effect #1) | Prototype drops coverage selection. Coverage becomes derived, so delete both. |
| Q6 | Version sync done 3 ways (header read, `npm run version`, CI regex on constant) | Header is the source. CI bumps the header only, and the constant fallback goes. |
| Q7 | Release ships `package.json` + `email-templates/` (unused at runtime) | Ship only `hh-quote-builder.php`, `includes/`, `templates/`, `assets/` |
| Q8 | Docs drift (Fluent Snippets, WP Rocket, "select-only qty UI") + `docs/legacy/`, handoff doc | Merge into one `ARCHITECTURE.md`. Delete legacy (git history keeps it). |
| Q9 | Prices are ACF **Text** fields parsed by regex | Optional: switch to Number fields |
| Q10 | E2E tests hit **live** only and use coverage | Add `BASE_URL` (default staging). Rewrite for the new flow. |

**Proposed shape after refactor:** `store.js` (~80 lines) + `bridge.js` (unchanged) + a small `steps.js` (show/hide the form container + scroll). Alpine markup in PHP templates. The Form widget only does details plus hidden fields.

---

## 2. Prototype → staging changes

| # | Change | Where it happens |
|---|---|---|
| P1 | Remove coverage row. One style row. Coverage label on each card | Plugin (store, template, CSS) |
| P2 | Add-ons note → collapsible "Optional add-ons and quotes" | Plugin template (or Elementor widget) |
| P3 | Remove full-day acoustic packages (One $1,600 / Two $2,400) | ACF: set 2 `package` posts to draft |
| P4 | Remove wedding coordination Yes/No + "Wedding planning and coordination" section | Elementor form + page, `client.mjml` |
| P5 | Required terms checkbox → small print "indicative estimate" (+ typo) | Elementor form |
| P6 | Restyle: pill style group, card tag/price/coverage, add-ons list, summary box, form card | Elementor widget Custom CSS (where it lives now) |
| P7 | Hidden `selected_coverage` still filled (derived from package) so emails don't change | `bridge.js` |

---

## 3. Task list

### Phase A: Setup & safety
- ✅ 👤 Staging is a fresh copy of live
- ✅ 🤖 Work on branch `v2`. CI builds `release-v2`. Staging WP Pusher → `release-v2`. `main`/`release` stay frozen so the **old live site is never touched**
- ⬜ 👤 Add GitHub secret `WP_PUSHER_WEBHOOK_URL_STAGING` (staging → WP Pusher → plugin → Push-to-Deploy URL) for auto deploys. Until then I trigger updates through MCP
- ✅ 🤖 Add `BASE_URL` to Playwright, defaulting to staging

### Phase B: Code cleanup + refactor (branch `v2`)
- ✅ 🤖 Q6–Q8 tidy (CI, release contents, docs → `AGENTS.md` + this file)
- ✅ 🤖 Data via `wp_add_inline_script` (Q3)
- ✅ 🤖 `[hh_quote_builder]` shortcode + PHP templates for steps 1–2 (Q2)
- ✅ 🤖 Simplify store for style-only filtering (Q5, P1, P7)
- ✅ 🤖 Replace `nav.js` with Alpine steps (Q1). Fix B2, B3
- ✅ 🤖 E2E rewritten for the new flow + original class names. 4/4 pass on staging (2026-12-16)

### Phase C: Staging content changes (via MCP; writes need your approval in Novamira)
- ✅ 🤖 Draft the 2 full-day acoustic packages (P3)
- ✅ 🤖 Rename style "Acoustic/strings only" → "Acoustic/strings" (ACF choice label; slug unchanged)
- ✅ 🤖 Elementor: single-step form, remove coordination + terms, add small print (P4, P5, B1)
- ✅ 🤖 Elementor: swap filters/cards for `[hh_quote_builder]`, add-ons note → accordion, remove coordination section
- ✅ 🤖 Restyle to prototype in widget Custom CSS (P6), using Elementor global colours
- ✅ 🤖 Restore original class names + CSS (styling regression). Shared vars/step-button CSS moved to the 875px container (6318cf3)
- ✅ 🤖 Update `client.mjml` / `customer.mjml` + rebuild HTML (B4)
- ✅ 🤖 Wedding planning row removed from the client email action
- ✅ 👤 Fix FluentSMTP error
- ✅ 👤 Test-submit: both emails arrive
- ✅ 🤖 Emails: blank line before package name (`white-space: pre-line` + newline) + broken customer mailto (`&quot;` in shortcode). Fixed in MJML, build, and both form email actions

### Phase D: Site cleanup (staging = future live)
- ✅ 👤 Old Auswide admins removed, posts reassigned to `himandher`
- ✅ 🤖 Index WP MySQL For Speed: keys reverted, deleted with mu-plugin + options
- ⬜ 🤖 WPMU DEV plugins:
  - ✅ Branda removed (👤). Comments disabled via mu-plugin `disable-comments.php`
  - ℹ️ Keep Smush (in use)
  - ⏸ Beehive Analytics: waiting on Q7
  - ℹ️ Keep SmartCrawl Pro for now (in use)
- ✅ 🤖 Removed unused: User Role Editor (+ empty roles `css_js_designer`, `siteowner`), Essential Addons lite+pro
- ✅ 🤖 Post order checked: Simple Custom Post Order is used (drag order for packages + add-ons; quote builder sorts by `menu_order`). Category Order and Taxonomy Terms Order: nothing shows categories in order
- ✅ 🤖 Removed Category Order and Taxonomy Terms Order + leftover `cpto_options` (from the old Post Types Order plugin)
- ℹ️ Keep: ManageWP Worker (you use it), Simple Custom CSS & JS (site CSS/JS lives there)
- ✅ 👤 Themes: TT5 deleted, Ipsum kept as fallback
- ⬜ 🤖 LiteSpeed: add `bundle.js` + `alpinejs` to JS excludes (belt and braces)
- ✅ 🤖 jQuery console error: Simple Custom CSS & JS snippet 4167 "isotope-docs" drafted
- ✅ 🤖 DB: 23,895 orphaned postmeta backed up (`u8c_zbak_orphan_postmeta`) + deleted. Dead blank install `wp_*` (19 tables) renamed `zbak_wp_*`
- ✅ 👤 Spam posts deleted (≈30 casino posts in trash, 2023–24: likely an old hack). Home - Copy trashed
- ✅ 🤖 Leftovers deleted: child-theme backups + `isotope-docs.min.js`, snippet 4167 + 7 orphan snippet files, `et-safe-mode` mu-plugin (Divi), Popup Maker popups/themes, trashed WPCode snippets, test blocks, malware-scan results, 53 old revisions (kept last 5 per page)
- ⬜ 👤 Run a fresh malware scan (Hostinger) before go-live
- ⏸ 👨‍🎤 Draft pages (Links - Copy, Browse By, 2 landing pages, Privacy Policy) + published Sample Page: waiting on client
- ⬜ 👤 After a few days with no issues: drop `zbak_wp_*` + `u8c_zbak_orphan_postmeta`, and the `.bak-2026-12-16` files (child theme `functions.php`, snippet `2370.js`)
- ✅ 🤖 Perf: child theme no longer loads isotope (unused; the home artist filter is plain jQuery in Custom Js snippet 2370). Slick loads only on artist posts, in the footer. Snippet 2370's `slick('refresh')` guarded. Backups: `functions.php.bak-2026-12-16`, `custom-css-js/2370.js.bak-2026-12-16`

### Phase E: Go live (DNS cutover: staging becomes live) — 2026-12-16
- ✅ 👤 Approve staging
- ✅ 👤 Merge `v2` → `main` (PR #1). ⚠️ This auto-deployed v2 to the old host and broke its packages page until DNS moved. Rollback branch `release-v1` (v1.2.6) made
- ✅ 👤 Hostinger: domain → himandhermusic.com, DNS pointed
- ✅ 👤 `WP_PUSHER_WEBHOOK_URL` secret → new site. Elementor CSS regenerated, LiteSpeed purged
- ✅ 🤖 E2E against live: 4/4 pass
- ⬜ 👤 Settings → Reading: untick "Discourage search engines" (live still sends `noindex, nofollow`)
- ⬜ 👤 WP Pusher on live: branch `release-v2` → `release`, Save, Update plugin
- ⬜ 👤 Reconnect Novamira MCP at himandhermusic.com (the staging connector no longer answers)
- ⬜ 🤖 Then: check `siteurl`/`home`, SmartCrawl sitemap, FluentSMTP, Clarity/GA/Pixel domains
- ⬜ 🤖 Delete branches `v2`, `release-v2` (after the WP Pusher switch); `release-v1` after ~a week with no DNS rollback

### Phase F: Brother self-editing (see §5)
- ⬜ 👤 Pick an option
- ⬜ 🤖 Write `EDITING.md`: what's in ACF vs Elementor vs code, plus the do-not-break rules
- ⬜ 👤 Set up his access

---

## 4. Open questions

| # | Question | For |
|---|---|---|
| 7 | Meta Pixel + Site Kit: still used? Is GA running through Beehive, Site Kit or both? | 👨‍🎤 |

### Answered
| # | Answer |
|---|---|
| 1 | ✅ Single-step form + Alpine steps |
| 2 | Old live is retired. Staging becomes live via domain + DNS change |
| 3 | ✅ Rename to "Acoustic/strings" |
| 4 | Keep ACF max values |
| 5 | Keep SmartCrawl for now |
| 6 | ManageWP is yours. Keep Worker |
| 8 | Keep CSS in Elementor widgets |
| 9 | Keep the shared admin for now (later: personal accounts) |
| 10 | Test emails → your inbox (fix FluentSMTP first) |
| 11 | Zip releases: no. Brother likely GitHub collaborator + Claude Code (👤 deciding) |

---

## 5. Brother editing — options

| Option | What he does | Pros | Cons |
|---|---|---|---|
| **A. Content in WP (already possible)** | Prices, features, add-ons in ACF. Copy/layout in Elementor | No setup | Doesn't cover logic/styles in code |
| **B. Claude + Novamira on staging** | Connects Claude to staging (Novamira already installed) and asks for content/Elementor changes | No GitHub. Approvals in WP | Can't safely edit plugin code (WP Pusher overwrites it) |
| **C. Claude Code on the web + repo** ⭐ | Added as a GitHub collaborator, but only works through claude.ai/code. Claude makes the branch + PR, you merge, CI deploys to staging | Real code changes, reviewed, versioned. He never touches git | GitHub account needed (one-time) |
| D. Move logic into WP settings | Options page for rules | — | Over-engineered for 12 packages |

**Recommendation:** A + B for content, C for code. Plus a two-stage deploy: `main` → staging automatically, and a GitHub Release (or `live` tag) → live. His PRs then land on staging first.
