---
translated_from: 2026-12-11

title: Das Verkaufsgespräch, das erst ein Update braucht
summary: Ein potenzieller Kunde schickt Minuten vor dem Termin einen neuen Meeting-Link. Die Seite sagt, Ihre Zoom-App müsse aktualisiert werden, bevor Sie teilnehmen können.

situation: |
  Es ist 10:58 Uhr. Ein potenzieller Kunde wartet auf Zoom. Sie haben wochenlang darauf hingearbeitet, diesen Käufer ins Gespräch zu bekommen. Zwei Minuten vor Beginn kommt ein Ersatzlink, weil der ursprüngliche „nicht funktioniert“. Die Seite meldet, Ihre Zoom-App sei veraltet, und bietet ein Update an, mit einem Countdown bis zum Meeting.

convincing:
  - Es entsteht aus einem echten Gespräch mit einem Kunden, den Sie beeindrucken wollen, genau in dem Moment, in dem Sie am wenigsten innehalten.
  - Das Update-Fenster kann Teil der Webseite sein, samt nachgeahmtem Browserfenster.
  - In einem Fall, den die Schweizer Behörden beschrieben, trug die heruntergeladene Datei eine gültige digitale Signatur.
  - Varianten behaupten, Ihr Ton funktioniere nicht, und bieten eine „Lösung“ an, manchmal während eines Anrufs mit einem vorab aufgezeichneten Video von jemandem, den Sie kennen.

request: Ein „Update“ von der Meeting-Seite herunterladen und ausführen, bevor Sie beitreten.

impact: |
  Der Download installiert statt eines Updates Fernzugriffssoftware oder Schadsoftware. Angreifer können dann Ihren Bildschirm beobachten, gespeicherte Passwörter und Kundendaten abgreifen und über Ihren Laptop ins Firmennetz gelangen. In einem Fall, den Arctic Wolf untersuchte, dauerte der ganze Ablauf keine fünf Minuten, und der Angreifer behielt 66 Tage lang Zugriff.

do_now: Schließen Sie die Seite, öffnen Sie Zoom selbst und fragen Sie den Kunden nach der Meeting-ID.
carry_on: Wenn Sie ein Update brauchen, nutzen Sie das Softwareportal Ihres Unternehmens oder wenden Sie sich an die IT. Der Kunde kann zwei Minuten warten.
if_you_acted: Informieren Sie sofort die IT, dass Sie ein Update von einer Meeting-Seite ausgeführt haben, mit der Uhrzeit und dem Laptop, den Sie benutzt haben. Lassen Sie den Laptop eingeschaltet und folgen Sie den Anweisungen der IT.

tour:
  when: Dienstag, 10:58 Uhr
  who: Vertrieb
  question: Der Kunde wartet. Was tun Sie?
  choices:
    - text: Auf „Jetzt updaten“ klicken. Dauert nur kurz, und es ist ja für Zoom.
      why: Das Update kommt von der Seite, nicht von Zoom. Updates kommen über die App selbst oder das Softwareportal Ihres Unternehmens, nie über einen Meeting-Link.
    - text: Stattdessen per Smartphone beitreten und das Update dort installieren.
      why: Besser als auf dem Laptop, aber es bleibt ein unbekanntes Installationsprogramm, und auf Ihrem Smartphone sind Ihre E-Mails und Ihre Authenticator-App. Treten Sie über eine App bei, die Sie schon haben.
    - text: Die Seite schließen, Zoom selbst öffnen und nach der Meeting-ID fragen.
      why: Das Gespräch findet trotzdem statt, zwei Minuten später. Ein echter Kunde hat nichts dagegen, und ein Angreifer hat nichts in der Hand.

handout_card:
  title: Meeting-Link verlangt ein Update
  who: Vertrieb, Führungskräfte, alle mit externen Meetings
  cue: eine Meeting-Seite, laut der Ihre App veraltet ist
  request: Update installieren, um teilzunehmen.
  response: Schließen. Mit der Meeting-ID in der installierten App beitreten.

illustration:
  caption: Nach Fällen, die das Schweizer Bundesamt für Cybersicherheit (Juni 2026) und Arctic Wolf (April 2026) beschrieben haben, übertragen auf eine Vertriebssituation. Namen und Adressen sind erfunden.
  panels:
    - alt: Eine E-Mail von „Jordan Reyes, Leitung Einkauf, Northwind Logistics“, laut der der eigene Zoom-Link nicht funktioniert, mit einem Ersatzlink für das Gespräch um 11:00 Uhr.
      legend:
        - Ein Ersatzlink, Minuten vor dem Gespräch geschickt.
    - alt: Eine Browserseite mit „Meeting wird gestartet“ und einem Fenster „Update erforderlich“, das meldet „Ihr Zoom-Client ist veraltet“, mit einem Countdown und einer Schaltfläche „Jetzt updaten“.
      legend:
        - Das Update-Fenster ist Teil der Webseite. Zoom ist gar nicht beteiligt.
        - Ein Countdown, damit Sie nicht nachdenken.

clip:
  steps:
    - caption: 10:58 Uhr. Ein seit Wochen umworbener Kunde schickt einen Ersatzlink für 11:00 Uhr.
      visual: Eine E-Mail mit einem neuen Meeting-Link.
    - caption: Der neue Link öffnet eine Seite, die Sie nicht kennen.
      visual: Der Link ist rot umrandet.
    - caption: Die Seite meldet, Ihre Zoom-App sei veraltet.
      visual: Eine Meeting-Seite mit einem Fenster „Update erforderlich“.
    - caption: Update-Fenster und Countdown sind Teil der Seite. Zoom ist gar nicht beteiligt.
      visual: Das Update-Fenster und der Countdown sind umrandet.
    - caption: Der Download ist Fernzugriffs- oder Schadsoftware, manchmal mit gültiger Signatur.
      visual: Das Update-Fenster bleibt umrandet.

sources:
  - publisher: Bundesamt für Cybersicherheit (BACS)
    title: "Week 26: When updates become traps – Malware spreads through fake Zoom invitations"
    note: Zwei Fälle. Eine Person, die eine Immobilie inseriert hatte, wurde von einem angeblichen Interessenten kontaktiert, der einen Ersatzlink schickte; unabhängig davon erreichte eine Einladung ein geschäftliches Postfach. Beide führten zu einem gefälschten Update, eines davon mit gültiger Signatur.
  - publisher: Arctic Wolf
    title: BlueNoroff Uses ClickFix, Fileless PowerShell, and AI-Generated Fake Zoom Meetings to Target Web3 Sector
    note: Die Kalendereinladung eines Geschäftskontakts, ein nachgeahmter Zoom-Link, gestörter Ton und Sekunden nach dem Beitritt die Aufforderung „Jetzt aktualisieren“.
  - publisher: US Department of Justice
    title: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency
    note: Die Masche „FaceStealer“. Einladungen von gekaperten Konten von Personen, die das Ziel kennt, ein vorab aufgezeichnetes Video und eine „Lösung“ für Tonprobleme.
---

## Wie wir dieses Szenario aufgebaut haben

Das Schweizer Bundesamt für Cybersicherheit (BACS, früher NCSC) beschrieb in seinem Wochenrückblick vom 30. Juni 2026 zwei Fälle. Im ersten wurde eine Person, die eine Immobilie inseriert hatte, von einem angeblichen Interessenten kontaktiert, der ein Zoom-Gespräch vorschlug und dann einen Ersatzlink schickte, als der ursprüngliche „nicht funktionierte“. Der Link öffnete eine Kopie der Zoom-Website, auf der ein Pop-up „ein dringendes Update verlangte“. Das Pop-up war ein gefälschtes Browserfenster, eingebaut in die Seite, mit einer nachgeahmten Adressleiste. Im zweiten Fall kam eine Meeting-Einladung in einem geschäftlichen Postfach an, und die „Update“-Datei trug eine gültige digitale Signatur. Das BACS rät, Meetings über die bereits installierte App beizutreten und Updates nur über die installierte App oder die offizielle Website zu beziehen.

Wir haben den ersten Fall in eine Vertriebssituation übertragen, weil die Entscheidung für Mitarbeitende dieselbe ist: ein Kontakt, dem Sie gefallen wollen, ein Link in letzter Minute und die Aufforderung, etwas zu installieren.

## Ähnliche Fälle

- **Arctic Wolf (April 2026):** Ein nordamerikanisches Unternehmen erhielt eine Kalendereinladung von jemandem, der sich als Leitung der Rechtsabteilung einer Beratungsfirma ausgab. Der Meeting-Link war gegen eine nachgeahmte Zoom-Domain ausgetauscht. Der Ton „fiel aus“, und acht Sekunden nach dem Beitritt bot eine Einblendung „Zoom SDK veraltet“ die Option *Jetzt aktualisieren* an. Der Ablauf war in weniger als fünf Minuten abgeschlossen, und der Angreifer behielt 66 Tage lang Zugriff. Bei der Analyse des Hostings des Angreifers fand Arctic Wolf mehr als 80 nachgeahmte Zoom- und Teams-Domains, registriert zwischen Ende 2025 und März 2026.
- **US-Justizministerium und FBI (November 2026):** Bei der Masche „FaceStealer“ kamen Einladungen von gekaperten Konten von Personen, die das Ziel kannte, während des Anrufs lief ein vorab aufgezeichnetes Video, und dem Ziel wurde gesagt, man könne es nicht hören. Angeboten wurde eine „Lösung“, die Schadsoftware installierte. Das FBI bezifferte den Diebstahl auf mehr als 400 Millionen US-Dollar in 18 Monaten, überwiegend bei Zielen aus dem Kryptowährungs- und Web3-Bereich.

## Warum der Rat funktioniert

Wer über die bereits installierte App beitritt, nimmt die Seite des Angreifers ganz aus dem Spiel. Updates kommen aus der App oder aus dem Softwareportal Ihres Unternehmens, eine Meeting-Seite muss also nie eines anbieten. Die zwei Minuten Verzögerung sind real, aber klein, und ein echter Kunde wartet.
