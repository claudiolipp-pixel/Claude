# AIRBALL — airball.at

Index-style one-pager built to AIRBALL Brand Guide V1.0. Court Cream surface,
numbered sections, oversized Big Shoulders titles, mono meta, yellow reserved
for the waitlist block, the ticker and hover highlights.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run typecheck
```

## Changing content — start here

**`src/content/site.ts` holds every piece of copy, in English and German.**
Change a string there and it changes on the site. No component edits needed for:

- headlines, body copy, section numbers and meta labels
- the ticker phrases
- waitlist heading, button, notes and success message
- footer links and location

Media works the same way: drop a new file into `public/media/` and point the
`src` in `site.ts` at it. Keep the paths, swap the files.

| What | Where |
| --- | --- |
| All text (EN + DE) | `src/content/site.ts` |
| Photos and video | `public/media/` |
| Logo mark | `public/brand/` |
| Colors and type scale | `tailwind.config.ts` |
| Waitlist backend hookup | `src/lib/waitlist.ts` |
| Page titles, descriptions, sitemap | `src/content/seo.ts` |

### Brand rules the copy has to keep

- Headlines never end with a period.
- AIRBALL = the brand, AIRBALLER = the product, AIRBALLERS = the people.
- Yellow stays rare: roughly 70% cream or black surface, 20% type, 10% yellow.
  It is only allowed to fill a surface on the waitlist block and the ticker.

## Language

English is the brand language; German is a deliberate switch in the nav, not an
override. A visitor whose browser prefers German lands on German once, then
their choice is remembered in `localStorage`.

## Motion

`gsap` + `ScrollTrigger` + `Observer` drive the animation, `lenis` drives the
scroll. The two are wired together in `src/hooks/useSmoothScroll.ts` — Lenis
runs off the GSAP ticker and feeds `ScrollTrigger.update`, which is what keeps
scroll-linked motion glued to the content.

What moves:

| Element | Behaviour |
| --- | --- |
| Nav | Gains its surface past 40px; hides scrolling down, returns scrolling up |
| Intro line | Mask reveal on load |
| Section titles, numbers, meta | Mask reveal on scroll enter, staggered |
| Body copy and spec rows | Short rise + fade, staggered |
| Media frames | Scroll-linked parallax inside a 16:10 frame, scale on hover |
| Cursor | Yellow label chip follows the pointer over media (pointer devices only) |
| Ticker | Infinite marquee; speed and skew react to scroll velocity, direction follows scroll |

Every animation is registered inside a `gsap.matchMedia` block keyed to
`prefers-reduced-motion: no-preference`, so switching reduced motion on leaves
all content in its resting, visible state rather than mid-animation.

## Waitlist

Sign-ups are appended to a Google Sheet by an Apps Script web app. Nothing but
a URL lives in the front end, so there are no credentials in the bundle.

**One-time setup**

1. Open the Sheet → **Extensions → Apps Script**.
2. Replace the placeholder file with the contents of
   `scripts/waitlist-sheet.gs` and save.
3. **Deploy → New deployment → Web app**, then set:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**

   "Anyone" is what lets a visitor's browser reach it. The script only ever
   appends a row — it cannot read the Sheet back out.
4. Copy the deployment URL (it ends in `/exec`) into `.env.production` as
   `VITE_WAITLIST_ENDPOINT`.
5. Open that URL in a browser. `{"ok":true,"service":"airball-waitlist"}`
   confirms it is live.

Re-deploy after editing the script — **Deploy → Manage deployments → Edit →
Version: New version**. Saving alone does not update the live web app.

`.env.production` is tracked, so `npm run build` picks the endpoint up
everywhere — including Cloudflare's CI. No dashboard build variable needed.
It holds nothing secret: Vite bakes the value into the shipped bundle, so it
is public the moment the site loads, and the script can only append rows, never
read the Sheet back out. Genuine secrets belong in `.env`, which stays ignored.

`npm run dev` deliberately leaves the variable unset, so submitting the form
locally logs to the console instead of writing junk rows into the live Sheet.

Columns are written on first use: timestamp, first name, last name, email,
language, source, medium, campaign, referrer. The last four are attribution,
see "Measurement" below. If the Sheet already has rows from before those
columns existed, the script widens the header row in place on the next signup,
so nothing has to be migrated by hand.

The form also carries a honeypot field, hidden off-screen and out of the tab
order; anything that fills it is accepted and silently dropped. Text values are
escaped before they are written, so a signup starting with `=` lands as text
rather than as a live spreadsheet formula.

## Card video

Card 01 plays `public/media/airballer.mp4`, with `airballer.webm` offered first
and `airballer-poster.jpg` as the still before playback. All three are the same
54-second montage in 9:16 portrait, 608×1080, no sound: MP4 about 8.7 MB, WebM
about 5.1 MB. The Loader's landing tile plays the same MP4.

The current master was shot in portrait (720×1280), so it only needs scaling:

```bash
VF="scale=608:1080:flags=lanczos,hqdn3d=1:1:4:4"
# MP4: two-pass at -b:v 1300k -maxrate 2200k; WebM: two-pass at -b:v 750k
```

with the passes, flags and poster step as in the block below.

A landscape master needs reframing. A fixed centre crop to portrait loses the
play whenever it happens near an edge, so the crop follows the action instead:
`scripts/reframe-card-video.py` holds one keyframe per half second or so,
interpolates them per frame, smooths within each shot but never across a cut,
and writes an ffmpeg `sendcmd` file that moves the crop window.

```bash
python3 scripts/reframe-card-video.py          # writes crop.cmd
VF="sendcmd=f=crop.cmd,crop=608:1080:656:0,hqdn3d=1.5:1.5:6:6"
ffmpeg -i master.mov -vf "$VF" -c:v libx264 -profile:v high -preset slower \
  -b:v 1900k -pass 1 -an -f null /dev/null
ffmpeg -i master.mov -vf "$VF" -c:v libx264 -profile:v high -preset slower \
  -b:v 1900k -maxrate 3000k -bufsize 6000k -pass 2 \
  -pix_fmt yuv420p -movflags +faststart -an public/media/airballer.mp4
ffmpeg -i master.mov -vf "$VF" -c:v libvpx-vp9 -b:v 950k -minrate 475k \
  -maxrate 1400k -row-mt 1 -speed 4 -pass 1 -an -f null /dev/null
ffmpeg -i master.mov -vf "$VF" -c:v libvpx-vp9 -b:v 950k -minrate 475k \
  -maxrate 1400k -row-mt 1 -speed 1 -pass 2 \
  -pix_fmt yuv420p -an public/media/airballer.webm
ffmpeg -i public/media/airballer.mp4 -frames:v 1 -q:v 3 \
  public/media/airballer-poster.jpg
```

Two-pass at a fixed bitrate, because this footage is grainy and a quality
target (`-crf`) lets the file balloon; the light `hqdn3d` takes the edge off the
grain. The MP4 comes out at about 4.8 MB and the WebM at about 2.4 MB.

`-movflags +faststart` is not optional: without it the browser has to download
the whole file before the first frame appears. `-an` drops the sound; the card
plays muted anyway.

A new master needs new keyframes. Make a contact sheet every half second with
a ten-column grid, note where the play is, and edit the list at the top of the
script:

```bash
ffmpeg -i master.mov -vf "fps=2,scale=360:202,drawgrid=w=36:h=202:t=1:c=red,\
drawtext=text='%{pts\:flt}':x=4:y=4:fontsize=18:fontcolor=yellow" sheet%02d.png
```

## Shop withdrawal function

Since 19 June 2026 the shop needs an online way to withdraw from a purchase.
It lives in the Shopify theme: a "Vertrag hier widerrufen" link in the footer
of every shop page opens `/pages/widerruf` (template `page.withdrawal`), a
short form with the button "Widerruf hier bestätigen".

Each withdrawal travels two ways at once. Shopify's contact form always sends
it to the shop inbox. `scripts/withdrawal-sheet.gs` additionally logs it in a
Google Sheet and emails the customer the acknowledgement the law requires.
That second route only runs once the script is deployed:

1. Create a Google Sheet, e.g. "AIRBALL Widerrufe" → **Extensions → Apps
   Script**, paste `scripts/withdrawal-sheet.gs`, save.
2. **Deploy → New deployment → Web app**, Execute as **Me**, access
   **Anyone**. Allow the email permission Google asks for.
3. Paste the web app URL into the theme editor: page template
   *withdrawal* → section *Widerruf* → *Adresse des Widerrufs-Skripts*
   (or into `templates/page.withdrawal.json` as `endpoint`).

Until then the page tells the customer that the confirmation follows by
email, and it has to be sent by hand.

## Legal pages

`/imprint` and `/privacy` are real URLs. There is no router: the Worker serves
`index.html` for any unmatched path, `App.tsx` reads `location.pathname`, and
`legalKeyForPath` decides whether to render the site or a legal document. Links
between them are plain `<a>`, so the browser does an ordinary page load.

Both texts live in `src/content/legal.ts`, in German and English, and both are
**provisional and say so on the page**. The privacy notice describes what the
site actually does — waitlist to a Google Sheet, Cloudflare logs, cookie-free
visitor statistics, one localStorage key, no cookies, self-hosted fonts. If any
of that changes, that file has to change with it.

The test for whether a consent banner becomes necessary is simple: does it
write to or read from the visitor's device? Everything in place today stays on
the right side of that line. A tracking pixel, an embedded map or a YouTube
embed would not.

The imprint is missing the company registration details on purpose; they are
listed on the page as outstanding. Austrian law (ECG §5, MedienG §25) requires
them once the company exists.

## Measurement

Deliberately cookie-free, which is why there is no consent banner. Nothing is
written to or read from the visitor's device except `airball.lang`, and that is
the visitor's own language choice. Two pieces, doing different jobs:

**How many people come** — Cloudflare Web Analytics. Dashboard → Analytics &
Logs → Web Analytics → add `airball.at`, then paste the site token into
`VITE_CF_BEACON_TOKEN` in `.env.production`. Empty token, no beacon, nothing
measured. It gives visits, referrers, countries, browsers and Core Web Vitals.
It cannot do custom events, so it can never tell you that someone signed up.

**Where each signup came from** — captured by `src/lib/attribution.ts` and
written into the Sheet as `Source`, `Medium`, `Campaign` and `Referrer`. It
reads the `utm_*` parameters, and falls back to recognising the referring host,
so an untagged Instagram bio link still lands as `instagram` rather than
`direct`. It travels with the form submission, so ad blockers and the Instagram
in-app browser cannot break it.

It lives in memory for one page load only. A visitor who detours to `/privacy`
and comes back counts as `direct` from then on — the price of storing nothing.

### Tagging links

Short links carry the tags, so nothing long has to be pasted anywhere. They
are defined in `SHORT_LINKS` in `src/lib/attribution.ts`; each one serves the
normal home page and only changes what gets written to the Sheet.

| Link | Lands in the Sheet as | Use it for |
| --- | --- | --- |
| `airball.at/ig` | instagram / bio | the link in the Instagram profile |
| `airball.at/igs` | instagram / story | story link stickers |
| `airball.at/igp` | instagram / post | a link named in a post or caption |
| `airball.at/li` | linkedin / profile | the LinkedIn company page |
| `airball.at/lip` | linkedin / post | a LinkedIn post |
| `airball.at/qr` | print / qr | QR codes on posters and at events |
| `airball.at/card` | print / card | business cards and flyers |
| `airball.at/mail` | email / signature | email signatures |

The print ones matter most. Paper carries no referrer, so without a tagged link
a scanned QR code is indistinguishable from someone typing the domain.

For anything not in that table, write the parameters out:

```
https://airball.at/?utm_source=podcast&utm_medium=interview&utm_campaign=launch
```

`utm_source` is the channel, `utm_medium` is the placement, `utm_campaign` is
the push. Keep the values lowercase and reuse the same spelling every time:
`Instagram`, `instagram` and `IG` become three separate rows in the Sheet and
have to be added back together by hand.

Precedence is most-explicit-wins: an explicit `utm_source` beats the short link
it sits on, and both beat the referring site.

Adding a short link is one line in `SHORT_LINKS`. Any path that is not listed
renders the normal page, so a typo costs the tag, never the visit.

### Conversion rate

There is no single dashboard for it, by design. Signups per day come from the
Sheet, visits per day from Cloudflare Web Analytics:

```
signups (Sheet, filtered by Source) ÷ visits (Cloudflare) = conversion rate
```

Per channel, filter the Sheet by `Source` and compare against the matching
referrer in Cloudflare.

### If a pixel is ever added

Meta, Google Ads and GA4 all store identifiers on the device. Adding any of
them means a consent banner with a genuine reject option, Consent Mode v2 for
EEA traffic, a rewritten privacy notice, and consent records. It also means
measuring only the visitors who accept. Worth it once real ad spend depends on
it; not before.

## Security

`public/_headers` is read by Cloudflare at deploy time and sets HSTS, CSP,
`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and
`Permissions-Policy`. `public/.well-known/security.txt` is the RFC 9116 contact
file; its `Expires` date has to stay in the future.

Two notes on the CSP:

- `style-src` needs `'unsafe-inline'` and cannot drop it. GSAP animates by
  writing `element.style` every frame, and inline style attributes fall under
  `style-src`.
- `connect-src` lists both `script.google.com` and
  `script.googleusercontent.com`, because Apps Script answers the waitlist POST
  with a redirect to the second one. Removing either breaks signups silently.

After changing `_headers`, verify before deploying — a broken CSP fails in the
browser, not in the build:

```bash
npm run build
node scripts/serve-with-headers.mjs   # serves dist/ applying _headers
```

### Still to be set in the Cloudflare dashboard

These cannot be done from the repo, because they act on requests before the
assets are reached:

| Setting | Where |
| --- | --- |
| **Always Use HTTPS** | SSL/TLS → Edge Certificates |
| **HSTS** (optional, `_headers` already sends it) | SSL/TLS → Edge Certificates |
| **Bot Fight Mode** | Security → Bots |
| **AI Labyrinth** | Security → Bots |

Always Use HTTPS matters most: HSTS only binds a browser that has already been
served over HTTPS once, so without the redirect a first visit over plain HTTP
is still unprotected.

## The shop

The shop lives in its own repository: **claudiolipp-pixel/airball-theme**, a
Shopify theme in this same design. It is separate because Shopify's GitHub
integration syncs a whole repository root, and because it deploys to a
different place than this one does.

`SHOP_LIVE` here is on its way out. Until the theme is live, `/shop` in this
app is the shop; after that, the button in the bar points at the Shopify
storefront and the React shop can be deleted.

The brand tokens in `tailwind.config.ts` are the source. `assets/theme.css` in
the theme repo carries a hand-copied duplicate of them. Changing a colour means
changing both.

## Before launch

- [ ] Deploy the waitlist script and set `VITE_WAITLIST_ENDPOINT` — until then
      the form collects nothing.
- [ ] Re-export the card video at full resolution. The current files are a
      608×1080 crop, because the export they were cut from had the portrait
      footage pillarboxed inside a 1920×1080 frame. See *Card video* below.
- [ ] Swap `public/brand/mark-a.jpg` for the SVG A-mark — it is a raster
      placeholder pulled out of the mockup and will look soft on retina.
- [ ] Add real `/imprint` and `/privacy` pages. Both are legally required in
      Austria; the footer links point at routes that do not exist yet.
- [ ] Compress the photos (they ship at full resolution today).
