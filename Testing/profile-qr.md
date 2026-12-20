# Know Your Doctor QR card

Use the same three files in each standalone microsite and its `-param` counterpart.
Copy them from `Testing/testing-norma-2`, keeping the folder names below.

Load the stylesheet after the site's theme in the page head.

```html
<link rel="stylesheet" href="./styles/profile-qr.css?v=invite-1">
```

Load both scripts in order at the end of the body, after the profile rail.

```html
<script src="./script/uqr.min.js"></script>
<script src="./script/profile-qr.js?v=invite-1"></script>
```

For parameterized pages use `{{path}}/` in place of `./`. The module adds the
QR button after `[data-side-rail] [data-profile-share]` and creates one dialog.
It works independently of `profile-share.js`. The existing rail should include
`[data-profile-share-status]` for feedback.

The portrait invitation appears once per page load, then reappears on hover
or keyboard focus. It respects reduced motion. Clicking the invitation or the
rail icon opens the same card.

## Doctor details

- Supply the public slug in `<body data-slug="{{slug}}">`. The QR opens
  `https://digidr.app/{{slug}}`. A missing or unresolved slug blocks generation.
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
palette on each opening and darkens bright QR ink for readability on white.

Check the flip, keyboard dismissal and download on a narrow phone and in
landscape. Scan the exported card and verify the URL against the rendered slug.
