# Looks Like Work: A Field Guide to Modern Phishing

A field guide to phishing disguised as everyday work, with documented examples, a printable one-pager, and a 10-minute interactive tour for employees.

Created by **Florian Roth** ([@cyb3rops](https://x.com/cyb3rops)). A [Nextron Labs](https://github.com/Nextron-Labs) project.

It's written for sales, engineering, finance and everyone else outside IT. Each example starts from a situation people recognize (a shared file, a buyer's meeting link, a recruiter's coding test, a supplier's new bank details), names the exact request, and gives one thing to do when you're in a hurry, plus a safe way to finish the task.

**2027 edition.** Published in December 2026 as a heads-up before Christmas, for use throughout 2027. Every example shows when it was last reviewed. The sources were last checked on 11 December 2026.

## What's in the kit

| Output | Where | What it is |
|---|---|---|
| **Interactive tour** | `dist/<lang>/tour/` | Nine situations, about a minute each. Each stop shows the screen, pauses at the decision, offers three choices, then explains what happens and the safe way to carry on. Progress bar, Back and Next, a silent captioned clip with a text version, and a recap with reporting instructions. Works on phones, with a keyboard and without sound. |
| **Field guide** | `dist/<lang>/examples/` | All 13 examples, with what makes each one convincing, what could happen, what to do if you already acted, annotated illustrations, research notes, and the original reports with publication dates. They can be filtered by channel and role. |
| **One-page handout** | `handout/` | For each language: `looks-like-work-handout-<lang>.pdf` (A4, one page), `looks-like-work-email-<lang>.png` (single column for an email body), `looks-like-work-handout-<lang>.png` (the A4 page as an image) and `looks-like-work-handout-<lang>.html`, a standalone copy with fonts embedded. It works on paper with no link to the tour. |
| **Report page** | `dist/<lang>/report/` | Where to report, what to tell IT if someone already approved access, installed something or sent money, and what to keep. |
| **Email to send it out** | `content/email.md` | A pre-Christmas announcement to copy, in each language (see [Send it out](#send-it-out-a-pre-christmas-email)). |

Everything comes in **English, German, French and Spanish**. `dist/index.html` sends visitors to the language their browser asks for, and every page has a language menu. One set of content in `content/` feeds all of it. Change an example once and the tour, the field guide, the handout and the clips all follow.

Each example has its own **symbol and colour**, used on its card, its page, its tour stop, its clip and its handout card, so people recognize it again. Four symbols stand for the four decisions the guide is built on: signing in, running something, letting someone in and moving money.

The site is static HTML with no sign-in, cookies, analytics or third-party requests. It runs on GitHub Pages, any internal web server or a file share, and works without JavaScript. Without JavaScript the tour shows every stop on one page, with each answer behind a disclosure, and the start page lists the languages instead of choosing one.

## Quick start

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm ci
```

```bash
npm run preview
```

Then open <http://localhost:8080>. It forwards you to your browser's language; <http://localhost:8080/#choose> shows the language list. The finished site is in `dist/`.

## Make it yours

Fork the repository and edit **`config.yaml`**. It's the only file most organizations need to change:

```yaml
organization: "Acme"
report:
  team: "IT Security"
  email: "security@acme.example"
  phone: "+1 555 0100"          # for urgent cases: approved access, installed something, sent money
  chat: "Teams: IT Security Help"
  url: "https://intranet.acme.example/report-phishing"
  button: "Use the Report button in Outlook"
tour_url: "https://security.acme.example/looks-like-work/"
languages: [en, de, fr, es]     # which languages to build; the first is the default
```

Every field is optional. Until at least one way to report is filled in, the site and the handout tell employees to contact **IT or security through the company directory**. The tour address is printed on the handout as plain text, with deliberately no QR code. Point it at the folder that holds `dist/`; visitors are sent on to their language. Without a `tour_url`, the handout tells people to ask IT or security for the link.

The contact details are used as you write them in every language. A team name such as "IT Security" stays as it is on the German, French and Spanish pages, so pick a name your colleagues in every country recognize, or build a copy of the kit per country.

To drop a language, remove it from `languages`. Visitors whose browser asks for none of the listed languages get the first one; set `default_language` to choose another.

Then rebuild:

```bash
npm run handout
```

```bash
npm run build
```

The PDFs and PNGs contain your contact details, so they need `npm run handout` after every change to `config.yaml`. The GitHub Pages workflow runs it for you.

## Publish

**GitHub Pages.** The workflow in `.github/workflows/pages.yml` renders the handouts, builds the site, runs the checks and publishes `dist/`. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. Each push to `main` publishes again.

**Internal web server.** Run `npm run build` and copy the contents of `dist/` to any folder on any web server. All links are relative, so it works in a subfolder. No server-side code, rewrites or sign-in are needed. Serve `.mp4` files as `video/mp4`, which most servers do already. If your server can show a custom error page, use `dist/404.html`.

**File share or intranet attachment.** `dist/` also works when opened straight from disk.

The pages send a strict Content Security Policy (everything from the site itself, no inline scripts) and no referrer.

## Send it out: a pre-Christmas email

A short announcement to copy is in `content/email.md`, and in German, French and Spanish in `content/translations/de/email.md`, `fr/email.md` and `es/email.md`. Fill in the [bracketed] parts and paste the email image for that language (`handout/looks-like-work-email-<lang>.png`) into the body where marked, with the alt text given there. Many mail clients hide images until the reader allows them, so the email text carries the key message on its own.

For a mixed audience, send one email per language, or put your main language first and link the other handouts (the handout page of the site links all of them).

## Languages and translations

English is the source. A translation in `content/translations/<lang>/` holds only text, in the same shape as the English files, and is laid over the English when the kit is built:

| English | Translation | What it holds |
|---|---|---|
| `content/site.yaml` | `site.yaml` | Name, tagline, start page, rule, decisions, tour, reporting, handout text |
| `content/ui.yaml` | `ui.yaml` | Buttons, headings and labels of the site, handout and clips |
| `content/examples/NN-id.md` | `examples/NN-id.md` | Each example's text and research notes |
| `content/about.md`, `content/email.md` | `about.md`, `email.md` | About page, announcement email |
| text in the drawn screens | `illustrations.yaml` | Every string in the pictures, English on the left |

Anything a translation leaves out falls back to English, so a half-finished translation still builds. Ids, dates, links, symbols and colours always come from the English file.

```bash
npm run translations
```

This lists, per language, what is still untranslated, what doesn't match the English structure, and which examples were translated from an older English text. Each translated example records the English `reviewed` date it was made from in `translated_from`; when you update and re-review an English example, `npm run check` points out the translations that need the same update. `npm run translations -- de -v` shows the details for one language.

`content/translations/README.md` is the guide for translators: style per language (German *Sie*, French *vous*, Spanish *tú*), product names as they appear in each language's Microsoft and Google interfaces, length limits for the handout and clip captions, and a glossary.

**The German, French and Spanish texts were machine-translated and checked for fit and consistency, not by native speakers.** Have a native speaker in each country read them before you send them out, ideally someone who also knows the security terms.

To add a language, add it to `LANGUAGES` in `scripts/lib/i18n.mjs`, run `node scripts/lib/illustration-stub.mjs <lang>` to get an `illustrations.yaml` to fill in, translate the files above, and add the language to `languages` in `config.yaml`. The bundled fonts cover Latin scripts.

## Regenerate the handout

```bash
npm run handout
```

This renders the handout in every language with a Chromium-based browser. It uses an installed Google Chrome or Microsoft Edge, or the browser at `CHROME_PATH`. If you have neither, `npx playwright-core install chromium` downloads one. If ffmpeg is installed, the PNGs are also reduced to a 128-colour palette, which halves the email image with no visible change. `npm run handout -- --lang de` renders one language.

If long contact details or a long translation push the A4 page over, the layout is scaled down a little, never below 90%. The script stops with an error if the content still doesn't fit, and checks that each PDF has exactly one page.

What's on the handout:

- **Cards:** every example with a `handout_card` block (4 to 7 of them, ordered by `position`), with the example's symbol and colour
- **Title, intro, rule, seasonal tip and footer:** `content/site.yaml` (`handout`, `rule`)
- **Labels and the "already acted" steps:** `content/ui.yaml` (`handout`)
- **Report box:** `config.yaml` and `content/site.yaml` (`report`)
- **Layout and styles:** `src/handout/template.mjs` and `src/looks/friendly.handout.css`

`handout/looks-like-work-handout-<lang>.html` is a standalone copy of the A4 page that opens in any browser and prints to the same layout. Use it for quick one-off edits. For lasting changes, edit `content/` and regenerate.

## Regenerate the clips

```bash
npm run clips
```

Each tour stop has a short clip per language in `media/clips/<lang>/`, made from the same illustrations: 1280×720, H.264, no audio, with captions burned into the picture. The text version under each clip is generated from the same steps. Rendering needs the browser described above and [ffmpeg](https://ffmpeg.org). Only clips whose content changed are rendered again. Use `npm run clips -- --force` to render all of them, `npm run clips -- clickfix` to render one example in every language, or add `--lang de` for one language. The script stops if a caption doesn't fit its band. The finished clips are committed, so the site builds without ffmpeg.

## Add or update an example

Each example is one Markdown file in `content/examples/`, named `NN-id.md`. The YAML front matter holds the structured parts and the Markdown below it holds the longer research notes. The easiest start is to copy an existing file. `01-shared-file.md` has every optional block.

```yaml
id: shared-file                 # used in URLs; letters, digits and hyphens
order: 1                        # position in lists and in the tour
title: The shared file that asks you to sign in
summary: One or two sentences for the example cards.
group: sign-in                  # sign-in | run | access | money (see content/site.yaml)
icon: file                      # its symbol, from src/icons.mjs (see below)
color: blue                     # its colour, from src/palette.mjs (see below)
channels: [file-share, email]   # how it arrives; labels in content/site.yaml
roles: [everyone]               # who it's most often aimed at
in_tour: true                   # include it as a tour stop
reviewed: 2026-12-11            # when someone last checked the entry against its sources

situation: The scene, told from the employee's side.
convincing: [Why it works, one point per line]
request: The exact thing the employee is asked to do.
impact: What happens if they do it.
do_now: The one thing to do when in a hurry.
carry_on: How to finish the original task safely.
if_you_acted: What to tell IT, and what IT will need.

tour:                           # required when in_tour is true
  when: Monday 08:52
  who: Everyone
  question: The document is waiting. What do you do?
  choices:                      # 2 to 4, at least one "safe"
    - text: A plausible choice.
      verdict: risky            # safe | partly | risky
      why: What happens, in one or two sentences.

handout_card:                   # optional: puts the example on the handout
  position: 1
  title: A shared file asks you to sign in
  who: Everyone
  cue: what the employee sees
  request: The request, in quotes on the handout.
  response: The one action.

illustration:
  caption: What it's based on, and that names are invented.
  panels:
    - file: shared-file-1.svg   # drawn in src/illustrations/panels.mjs
      alt: Full description for screen readers.
      legend:                   # one line per numbered mark, in number order
        - What mark 1 points at.

clip:                           # optional: one clip per tour stop
  steps:
    - panels: [1]               # one or more panels side by side
      show: [sender]            # annotation groups to show in this step
      caption: The burned-in caption. *Stars* highlight words.
      visual: What's on screen, for the text version.
      # zoom: [x, y, width, height]   optional crop of a single panel
      # seconds: 5                    optional; otherwise based on caption length

sources:
  - publisher: Microsoft Threat Intelligence
    title: The report's title
    url: https://…
    published: 2026-01-21       # YYYY-MM-DD, or YYYY-MM if only the month is known
    updated: 2026-02-01         # optional
    note: Optional one-line note on what the source shows.
```

Text fields accept Markdown and these placeholders, filled in from `config.yaml`: `{{report}}`, `{{report_short}}`, `{{report_urgent}}`, `{{team}}`, `{{org}}`, `{{Org}}` and `{{tour_url}}`.

After changing an English example, update its translations and their `translated_from` dates (see [Languages and translations](#languages-and-translations)). A new example appears in English in every language until it is translated.

### Symbols and colours

`icon` is one of: `file`, `calendar-code`, `video`, `code`, `checkbox`, `headset`, `app`, `bank`, `parcel`, `face`, `gift`, `receipt`, `phone-code`, and the four decision symbols `key`, `terminal`, `door`, `coins`. They are drawn in `src/icons.mjs` on a 24×24 grid with one stroke width; add your own there.

`color` is one of: `blue`, `teal`, `violet`, `pink`, `amber`, `coral`, `mint`, `olive`. Each has a strong and a soft shade in `src/palette.mjs`, chosen so text in the strong shade keeps at least 4.5:1 contrast on white and on the soft shade. Give examples that appear next to each other different colours; the six handout cards should all differ.

### Illustrations

The pictures are drawn in code, in `src/illustrations/panels.mjs`, so their text can be translated (`content/translations/<lang>/illustrations.yaml`). They're original reconstructions, never screenshots of real attacks, so they can be published and adapted freely. To use a picture of your own instead, see `content/illustrations/README.md`. The rules:

- Use invented names. Use `.example` domains, which can never be registered, and codes and numbers that don't work.
- Don't use real logos. Name products in text only where employees would see the name.
- Write commands in a form that won't run if pasted. For example, use `[.]` in domains.
- Keep the small "Reconstruction · not a real screen" line on every panel.
- Put each numbered mark in a group, `<g data-anno="name">`, holding a red outline and a numbered badge. The site shows every mark; a clip step shows only those named in its `show` list. Add one `legend` line per mark, in number order.
- Desktop panels are 520 units wide and phone panels 320×600.

### Check before publishing

```bash
npm run check
```

This checks, in every language, required fields, alt text, that each legend matches the numbered marks in its picture, that clip steps only show marks that exist, that review dates aren't in the future or more than a year old, that translations aren't older than their English text, that the clips and handouts aren't older than the content, and that every link inside `dist/` works. `npm run check -- --links` also requests every source URL. Some publishers refuse automated requests, so treat failures there as a list to open in a browser.

`npm run all` renders the clips and the handouts, builds the site and runs the checks.

## Evidence and updates

The examples were chosen and ordered using recent reporting. Each frequency claim on the site says who measured it, what they counted and when. The figures and their sources are summarized on the About page (`content/about.md`). When you review an example, check its sources, update the text, and set `reviewed` to the date. A review each quarter, when Microsoft, APWG and others publish new figures, keeps the kit current.

## Project layout

```
config.yaml                 your organization's settings and languages
content/
  site.yaml                 shared text: landing page, rule, decisions, tour, reporting, handout
  ui.yaml                   interface text: buttons, headings, labels
  about.md                  method and prevalence figures (About page)
  email.md                  the announcement email
  examples/NN-id.md         one file per example
  illustrations/            your own pictures, if you replace a drawn one
  translations/<lang>/      German, French and Spanish text (see its README.md)
src/
  site.css                  site styles
  looks/friendly.*          the look: colours, fonts and shapes for the site and handout
  palette.mjs               the example colours
  credit.mjs                the author credit shown on every page
  icons.mjs                 the symbols
  illustrations/            the drawn screens
  assets/                   favicon and the small scripts (tour, filters, language chooser)
  handout/template.mjs      handout layout
  clip.css                  clip frame layout
scripts/
  build.mjs                 builds dist/
  handout.mjs               renders handout/
  clips.mjs                 renders media/clips/
  check.mjs                 content and link checks
  translations.mjs          translation status
  serve.mjs                 local preview server
handout/                    generated handout files, per language (committed)
media/clips/<lang>/         generated clips and posters (committed)
dist/                       generated website (not committed)
```

## License

Created by Florian Roth ([@cyb3rops](https://x.com/cyb3rops)) as a Nextron Labs project. The code and content are released under the [MIT License](LICENSE), copyright Nextron Labs. The site credits the author in its footer and on the About page (`src/credit.mjs`); please keep that credit when you adapt the kit. The fonts, Nunito by Vernon Adams and Atkinson Hyperlegible Next and Mono by the Braille Institute, are under the SIL Open Font License, which is copied into `dist/assets/fonts/` when the site is built.

Company and product names appear only to describe what employees see. This guide isn't affiliated with or endorsed by those companies.
