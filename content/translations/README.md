# Translations

English is the source. Each language has a folder here (`de`, `fr`, `es`)
with the same file names as the English content. A translation holds **only
text**; everything else (ids, channels, roles, links, dates, clip timing)
comes from the English file. Anything left out falls back to English, so a
half-finished translation still builds.

| English source | Translation | What it is |
|---|---|---|
| `content/site.yaml` | `<lang>/site.yaml` | Kit-wide text: landing page, rule, groups, tags, report steps, handout |
| `content/ui.yaml` | `<lang>/ui.yaml` | Buttons, labels and headings used by the page templates |
| `content/examples/NN-id.md` | `<lang>/examples/NN-id.md` | One file per example: text fields in the front matter, research notes below it |
| `content/about.md` | `<lang>/about.md` | The About page, translated in full |
| `content/email.md` | `<lang>/email.md` | The email to send with the handout |
| (drawn in `src/illustrations/`) | `<lang>/illustrations.yaml` | Text inside the reconstructed screens |

Check a language at any time:

```bash
npm run translations -- de
```

Add `-v` to list every field that is still in English.

## Rules for the YAML files

- Keep the same keys and the same nesting as the English file. Lists are
  matched **by position**, so keep every list item in the same order, and the
  same number of items.
- Leave out fields that are not text: `id`, `order`, `group`, `channels`,
  `roles`, `in_tour`, `reviewed`, `verdict`, `position`, `icon`, `file`,
  `panels` (in clip steps), `show`, `zoom`, `seconds`, `url`, `published`,
  `updated`, `tour_minutes`. The check reports them if they are there.
- In a list of objects where only some fields are text (for example
  `tour.choices`, with `text`, `verdict` and `why`), write each item with
  just its text fields:

  ```yaml
  choices:
    - text: …
      why: …
  ```

- Each example translation starts with `translated_from:`, the English
  file's `reviewed` date the translation matches. When the English entry is
  updated and its `reviewed` date moves on, the check flags the translation
  as out of date.
- Keep `{{placeholders}}` exactly as they are (`{{report}}`,
  `{{report_urgent}}`, `{{tour_url}}`, `{{org}}`). They are filled in from
  `config.yaml` with text that is itself translated in `ui.yaml`. Phrase the
  sentence so a bare name or contact fits, for example with a colon.
- `{name}` placeholders in `ui.yaml` are filled in by the templates
  (`{n}`, `{total}`, `{date}`, `{minutes}`). Keep them.
- `==Marked words==` get the yellow highlighter. Keep one marked phrase
  where the English has one.
- Keep Markdown as it is: `**bold**`, `*italic*`, `` `code` ``, links,
  headings, lists.
- Quote YAML values that start with a quotation mark, or contain `: `
  or ` #`. If unsure, run the check: it reports invalid YAML.

## Length limits

Some text has fixed space. Keep it about as long as the English:

- `clip.steps[].caption`: at most about 10% longer than the English; it is
  burned into the video in two lines at most. `npm run clips` stops with an
  error if a caption doesn't fit.
- `handout_card.*`, `rule.text`, `handout.*`, `report.acted_title` and
  `report.not_sure`: the handout must stay on one A4 page. Aim for no more
  than 10 to 15% longer than the English. `npm run handout` reports an
  overflow.
- `illustrations.yaml`: the screens have fixed widths. Keep each line about
  as long as the English line, and keep the same number of lines.
- `tour.choices[].text`: one or two lines on a phone.

## Style

The English is plain and direct, written for people outside IT. Keep that:
short sentences, everyday words, one concrete action. Don't add warnings,
exclamation marks or jargon that the English doesn't have. Translate the
meaning, not word by word.

- **German:** formal *Sie*, but plain and friendly, not bureaucratic. Use
  German typographic quotes „…“ and ‚…‘. Avoid noun chains where a verb
  works.
- **French:** *vous*. French typography: a no-break space (U+00A0) before
  `:` and inside « … », a narrow no-break space (U+202F) before `;`, `!`
  and `?`. Use « … » for quotes.
- **Spanish:** *tú*, as is usual in Spanish workplace communication; neutral
  vocabulary that works in Spain and Latin America (for example *equipo* or
  *portátil* rather than *ordenador* or *computadora*). Use «…» or “…”
  consistently, and opening ¿ ¡.

Names of people, companies and products in the examples (Dana Weber,
`alderfinch.example`, invoice numbers, codes) stay as they are. Amounts,
numbers and dates follow the language's conventions (`3,05 Mrd. US-Dollar`,
`3,05 milliards de dollars`, `11 de diciembre de 2026`).

Where the English names a screen, button or setting in Windows, Microsoft 365
or another product, use the name people see in that language's version:

| English | German | French | Spanish |
|---|---|---|---|
| Quick Assist | Remotehilfe | Assistance rapide | Asistencia rápida |
| Run dialog (Windows + R) | Dialogfeld „Ausführen“ | boîte de dialogue Exécuter | cuadro de diálogo Ejecutar |
| Ctrl | Strg | Ctrl | Ctrl |
| Enter | Eingabe | Entrée | Intro |
| Allow / Deny | Zulassen / Ablehnen | Autoriser / Refuser | Permitir / Denegar |
| Sign in | Anmelden | Se connecter | Iniciar sesión |
| Trust the authors | Den Autoren vertrauen | Faire confiance aux auteurs | Confiar en los autores |

Quotes from English-language sources in the research notes are translated
and stay in quotation marks; the translated About page says so once.

## Glossary

Use these terms consistently. They also appear in the page templates.

| English | German | French | Spanish |
|---|---|---|---|
| Looks Like Work (title) | Sieht aus wie Arbeit | On dirait du travail | Parece trabajo |
| wordmark `Looks like ==work==` | `Sieht aus wie ==Arbeit==` | `On dirait du ==travail==` | `Parece ==trabajo==` |
| A field guide to modern phishing | Ein Praxisleitfaden zu modernem Phishing | Guide pratique du phishing moderne | Guía práctica del phishing actual |
| phishing | Phishing | phishing | phishing |
| example (an entry in the guide) | Beispiel | exemple | ejemplo |
| the 10-minute tour | die 10-Minuten-Tour | le parcours de 10 minutes | el recorrido de 10 minutos |
| stop (in the tour) | Station | étape | parada |
| recap | Zusammenfassung | récapitulatif | resumen |
| handout | Merkblatt | fiche mémo | hoja resumen |
| the two-minute rule | die Zwei-Minuten-Regel | la règle des deux minutes | la regla de los dos minutos |
| a route you already know | ein Weg, den Sie schon kennen | un moyen que vous connaissez déjà | una vía que ya conoces |
| report (verb) | melden | signaler | avisar |
| How to report | So melden Sie es | Comment signaler | Cómo avisar |
| IT or security | IT oder IT-Sicherheit | l’informatique ou la sécurité | el equipo de TI o de seguridad |
| company directory | Unternehmensverzeichnis | annuaire de l’entreprise | directorio de la empresa |
| Do this instead | Stattdessen | Faites plutôt ceci | Haz esto en su lugar |
| If you already did it | Wenn es schon passiert ist | Si c’est déjà fait | Si ya lo hiciste |
| Good call | Gute Entscheidung | Bon réflexe | Buena decisión |
| Better, but not quite | Besser, aber nicht ganz | Mieux, mais pas tout à fait | Mejor, pero no del todo |
| That's what the attacker wanted | Genau das wollte der Angreifer | C’est ce que voulait l’attaquant | Justo lo que quería el atacante |
| reconstruction (a drawn screen) | Nachbildung | reconstitution | recreación |
| sign in / sign-in page | anmelden / Anmeldeseite | se connecter / page de connexion | iniciar sesión / página de inicio de sesión |
| code (one-time, device) | Code | code | código |
| attacker | Angreifer | attaquant | atacante |
| help desk | Helpdesk | support informatique | soporte técnico |
| payment run | Zahlungslauf | campagne de paiement | remesa de pagos |
| supplier / vendor record | Lieferant / Lieferantenstammdaten | fournisseur / fiche fournisseur | proveedor / ficha del proveedor |
