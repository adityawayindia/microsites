# Know Your Doctor QR card

The standalone example is in `Testing/testing-norma-2`. The hosted example is
in `Testing/testing-norma-2-param`. Each uses a supplied QR image.

For new sites follow [the shared implementation](../AGENTS.md#a2b-adaptive-qr-card),
[the hosted field contract](../parameterization.md#5c-profile-quick-action-rail)
and [the QR checks](../verification.md#adaptive-qr-card). Use the same rail on
Home and Myth Busters. Leave the legal pages unchanged.

Load the stylesheet after the site's theme in the page head.

```html
<link rel="stylesheet" href="./styles/profile-qr.css?v=kyd-motion-8">
```

Load the card script once at the end of the body after `script/profile-share.js`.

```html
<script src="./script/profile-qr.js?v=kyd-motion-9"></script>
```

For parameterized pages use `{{path}}/` in place of `./`. The module adds the
QR button after `[data-side-rail] [data-profile-share]` and creates one dialog.
The desktop rail and mobile strip use **Share / QR / Call / WhatsApp**.
When the QR URL is missing, keep **Share / Call / WhatsApp**. Keep
`[data-profile-share-status]` for profile-link copy feedback. The card
has its own PNG share and download actions.

The portrait invitation appears once per page load, then reappears on hover
or keyboard focus. It respects reduced motion. Clicking the invitation or the
rail icon opens the same card.

## Social image sizes

Select **Share** or **Download** to view the five illustrated formats inside
the card. Choose a format to complete that action. Back or Escape returns to
the QR without exporting. Only the chosen PNG is generated. It excludes the
dialog controls. Both actions use the same slide and fade unless the visitor
prefers reduced motion.

| Size | Pixels | Suggested use |
| --- | --- | --- |
| Square | 1080 x 1080 | Chats and feeds |
| Portrait | 1080 x 1350 | Portrait feed posts |
| Story / Status | 1080 x 1920 | Stories and WhatsApp Status |
| Pin | 1080 x 1620 | Pinterest |
| Wide | 1200 x 628 | Landscape posts |

Story leaves extra room above and below the content for app controls.
Wide puts the QR beside the doctor's details. Check the destination app's
crop before posting. If file sharing is unavailable, use Download and
attach the PNG.

## Opening index.html directly

For `file://` previews, the browser can block canvas export of local images.
The standalone card loads `script/profile-qr-local.js` for Share and Download.
After replacing `assets/qr code.webp` or `assets/doctor-portrait.jpg`, run
`node Testing/build-qr-preview.cjs` from the repository root to refresh both
embedded copies. HTTP and HTTPS pages use the original images directly.

## Doctor details

- Set `data-qrcode="./assets/qr%20code.webp"` on the standalone rail and
  `data-qrcode="{{qrcode}}"` on the hosted rail. The parameter supplies the
  doctor's full PNG image URL. A missing value hides the QR button. Cross-origin
  QR images require CORS for export. The slug is used in the PNG filename.
- Keep the header's `.avatar img`, `.brand-name` and `.brand-role` elements.
  For a cross-origin portrait, the image host must allow the microsite origin
  to read it through CORS. A blocked image prevents an incomplete PNG export.
- The English labels are built in. For translated sites, include the
  `home.show_qr`, `home.close_qr` and `home.qr_*` entries from the example
  locale in the site's translation catalogs.

## Colours and typography

The module uses the site's `--brand`, `--brand-dark`, `--brand-light`,
`--brand-2`, `--brand-2-light`, `--accent`, `--accent-light`, button,
background, text and font variables. Optional `--hero-glow-start` and
`--hero-glow-end` values reuse the hero's highlights. The module resolves the
palette on each opening and preserves the supplied QR image on white.

Check the flip, keyboard dismissal and download on a narrow phone and in
landscape. Scan the exported card and verify the URL against the rendered slug.
