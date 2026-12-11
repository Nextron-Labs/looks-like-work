---
translated_from: 2026-12-11
title: Die neue Bankverbindung des Lieferanten
summary: Ein Lieferant, den Sie jeden Monat bezahlen, antwortet in einem echten E-Mail-Verlauf zu einer Rechnung. Die Bankverbindung habe sich geändert, Sie sollen die neue IBAN verwenden. Es gibt keinen Link und keinen Anhang.

situation: |
  Es ist Freitag, 11:10 Uhr, und der letzte Zahlungslauf vor den Feiertagen schließt um 12 Uhr. Lena von einem Verpackungslieferanten antwortet im E-Mail-Verlauf zu Rechnung 20481, die Sie letzte Woche bestätigt haben. Die Bankverbindung habe sich geändert, und Lena bittet Sie, die neue IBAN für diese und alle künftigen Zahlungen zu verwenden und kurz zu bestätigen, sobald die Zahlung eingeplant ist.

convincing:
  - Es ist eine Antwort in einem echten Gespräch, mit den richtigen Namen, Rechnungsnummern und dem bisherigen Verlauf.
  - Es gibt nichts zum Anklicken und keinen Anhang. Filter und Gewohnheiten, die nach Links suchen, finden also nichts.
  - Das Postfach kann das echte des Lieferanten sein, nur übernommen, oder eine ähnlich aussehende Adresse, die sich um einen Buchstaben unterscheidet.
  - Der Trubel zum Jahresende und Abwesenheiten über die Feiertage lassen „Bitte heute noch bestätigen“ vernünftig klingen.

request: Die Bankverbindung des Lieferanten ändern und die Rechnung auf das neue Konto zahlen.

impact: |
  Das Geld landet auf einem Konto, das die Kriminellen kontrollieren, und wird meist schnell weitergeleitet. Die Rechnung des Lieferanten ist trotzdem noch offen. Für 2025 verzeichnete das Internet Crime Complaint Center des FBI 24.768 Beschwerden wegen Business E-Mail Compromise (BEC) mit gemeldeten Schäden von rund 3,05 Mrd. US-Dollar, Platz zwei hinter Anlagebetrug.

do_now: Halten Sie die Zahlung an. Rufen Sie den Lieferanten unter der Nummer an, die schon in den Lieferantenstammdaten steht, und folgen Sie dem Prozess für Änderungen der Bankverbindung.
carry_on: Ist die Änderung echt, bestätigt der Lieferant sie am Telefon, und Ihr Prozess aktualisiert die Stammdaten. Ein Tag Verzögerung ist normal. Wehrt sich ein Lieferant gegen einen Rückruf, ist schon das ein Warnsignal.
if_you_acted: Rufen Sie sofort Ihre Bank an und bitten Sie darum, die Zahlung zurückzurufen. Informieren Sie dann die Finanzabteilung und die IT. Tempo zählt, denn Banken können Geld, das noch nicht weitergeleitet wurde, manchmal einfrieren.

tour:
  when: Freitag, 11:10 Uhr
  who: Finanzabteilung
  question: Der Zahlungslauf schließt um 12 Uhr. Was tun Sie?
  choices:
    - text: Die IBAN ändern. Es ist der echte Verlauf und Lenas übliche Adresse.
      why: Gerade der echte Verlauf macht den Angriff wirksam. Angreifer lesen das Postfach mit und antworten dann darin. Das Geld ginge auf ihr Konto.
    - text: Lena antworten und sie bitten, die neuen Daten zu bestätigen.
      why: Ist das Postfach übernommen, antwortet der Angreifer. Microsoft hat beobachtet, wie Angreifer Personen antworten, die ihre E-Mails hinterfragt haben. Nutzen Sie einen anderen Kanal.
    - text: Die Zahlung anhalten und den Lieferanten unter der Nummer aus den Stammdaten anrufen.
      why: Diese Nummer war schon hinterlegt, bevor der Angreifer auftauchte. Eine kurze Verzögerung ist der Preis für Gewissheit, und genau dafür gibt es Ihren Prozess für Änderungen der Bankverbindung.

handout_card:
  title: Lieferant mit neuer Bankverbindung
  who: Finanzen, Lohnabrechnung, alle mit Zahlungsfreigabe
  cue: eine Antwort in einem echten Rechnungsverlauf, oft ohne Link oder Anhang
  request: Bitte nutzen Sie ab dieser Zahlung unsere neue IBAN.
  response: Zahlung anhalten. Nummer aus den Lieferantenstammdaten anrufen.

illustration:
  caption: Nach Fällen von Business E-Mail Compromise, wie sie das Schweizer Bundesamt für Cybersicherheit und das FBI beschreiben. Namen, Rechnungsnummern und Bankverbindungen sind erfunden, die IBANs absichtlich ungültig.
  panels:
    - alt: "Eine E-Mail-Antwort von „Lena Hoffmann, Brightline Packaging“ im Verlauf „AW AW Rechnung 20481“: Die Bankverbindung habe sich geändert, dazu eine neue IBAN und die Bitte um Bestätigung vor den Feiertagen."
      legend:
        - Eine Antwort in einem echten, laufenden Rechnungsverlauf.
        - Neue Bankverbindung, ohne Link und ohne Anhang.
        - Eine Frist vor den Feiertagen.
    - alt: Die Lieferantenstammdaten von Brightline Packaging mit dem Bankkonto und der Telefonnummer, die schon vor der E-Mail hinterlegt war.
      legend:
        - Die bereits hinterlegte Telefonnummer. Rufen Sie diese an.

clip:
  steps:
    - caption: Freitag, letzter Zahlungslauf vor den Feiertagen. Eine Antwort im echten Rechnungsverlauf.
      visual: Die E-Mail-Antwort eines Lieferanten zu Rechnung 20481.
    - caption: Gleicher Lieferant, gleiche Rechnung, gleiche Leute. Der Angreifer liest mit.
      visual: Die Betreffzeile des Verlaufs ist markiert.
    - caption: "Die Bitte: eine neue IBAN für diese und alle künftigen Zahlungen."
      visual: Die neue IBAN ist markiert.
    - caption: Mit der Frist wirkt schnelles Ändern hilfsbereit.
      visual: Die Bitte um Bestätigung vor den Feiertagen ist markiert.
    - caption: Halten Sie die Zahlung an. Rufen Sie die Nummer aus den Stammdaten an.
      visual: Lieferantenstammdaten, die hinterlegte Telefonnummer ist markiert.

sources:
  - publisher: Bundesamt für Cybersicherheit (BACS)
    title: Business E-Mail Compromise
    note: Undatierte Informationsseite. Beschreibt Rechnungen, die mit geänderter IBAN erneut verschickt werden, und Nachrichten, die sich auf echte E-Mail-Verläufe beziehen. Rät, Anfragen zu prüfen, „nicht durch eine Antwort auf die E-Mail“.
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business Email Compromise: The $55 Billion Scam"
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: 2025 Internet Crime Report
    note: Umfasst Beschwerden, die im Kalenderjahr 2025 eingingen.
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business E-mail Compromise, E-mail Account Compromise: The 5 Billion Dollar Scam"
    note: Enthält das Szenario „ausländischer Lieferant“, in dem ein Unternehmen mit langjähriger Lieferantenbeziehung Geld auf ein neues Konto überweisen soll.
  - publisher: Microsoft Threat Intelligence und Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
---

## Was die Berichte sagen

Das Schweizer Bundesamt für Cybersicherheit beschreibt das Muster klar: Sobald Angreifer Zugriff auf ein geschäftliches Postfach haben, nutzen sie, was sie dort finden, auch echte Rechnungen, um den Kontakten der Kontoinhaberin oder des Kontoinhabers zu schreiben. „Bereits erhaltene Rechnungen werden mit einer geänderten IBAN-Nummer erneut verschickt“, oder mit dem Hinweis, künftige Zahlungen auf ein anderes Konto zu leisten. Die Nachrichten beziehen sich oft auf echte E-Mail-Verläufe und sind deshalb schwer zu erkennen. Das BACS rät, ungewöhnliche Zahlungsaufforderungen telefonisch oder persönlich zu prüfen, „nicht durch eine Antwort auf die E-Mail, in der die ungewöhnliche Aufforderung gestellt wurde“. Ist bereits Geld abgeflossen, rät es, sofort die Bank zu kontaktieren, weil sich die Transaktion möglicherweise noch stoppen lässt.

Das FBI warnt seit Jahren vor geänderten Zahlungsdaten von Lieferanten. Seine öffentliche Warnmeldung von 2017 beschreibt ein Unternehmen mit einer „langjährigen Beziehung zu einem Lieferanten“, das Geld auf ein betrügerisches Konto überweisen soll, und Kriminelle, die das Ziel aller künftigen Rechnungszahlungen ändern. Die Warnmeldung von 2024 rät, „sekundäre Kanäle und/oder Zwei-Faktor-Authentifizierung zu nutzen, um Anfragen zur Änderung von Kontodaten zu überprüfen“.

## Wie häufig ist das?

- **FBI IC3, 2025 Internet Crime Report** (veröffentlicht im April 2026, für Beschwerden aus dem Jahr 2025): 24.768 Beschwerden wegen Business E-Mail Compromise mit gemeldeten Schäden von 3.046.598.558 US-Dollar, Platz zwei hinter Anlagebetrug. Das IC3 zählt Beschwerden, die bei ihm eingehen, überwiegend aus den USA. Viele Fälle anderswo und nicht gemeldete Fälle fehlen also. Zum Vergleich: 2024 waren es 21.442 Beschwerden und 2,77 Mrd. US-Dollar.
- **FBI IC3, Recovery Asset Team, 2025:** 3.900 Vorfälle, bei denen insgesamt 1,16 Mrd. US-Dollar gestohlen werden sollten. Davon wurden 679 Mio. US-Dollar eingefroren. Deshalb sollte der erste Anruf nach einer irrtümlichen Zahlung an die Bank gehen.
- **Microsoft, 3. Quartal 2026:** Von Juli bis September 2026 wurden rund 6,2 Millionen Angriffe erkannt, bei denen sich Absender als Geschäftskontakt ausgeben („business contact impersonation“). Allgemeine Einstiegsfragen wie „Sind Sie am Platz?“ machten im Juli und August 82 Prozent davon aus, im September 79 Prozent.

## Dieselbe Entscheidung in Personalabteilung und Lohnabrechnung

Das FBI hat auch die Umleitung von Gehaltszahlungen beschrieben: Eine Nachricht, die scheinbar von einer Mitarbeiterin oder einem Mitarbeiter stammt, bittet die Personalabteilung oder die Lohnabrechnung, das Gehaltskonto zu ändern (öffentliche Warnmeldungen des IC3 von 2018, 2019 und April 2025). Die Reaktion ist dieselbe: über einen Kontakt bestätigen, den Sie schon haben, und dem Änderungsprozess folgen.

## Warum der Rat funktioniert

Eine Antwort auf die E-Mail erreicht, wer gerade das Postfach kontrolliert. Die Nummer in den Lieferantenstammdaten war schon vor dem Angreifer da, deshalb erreicht sie den echten Lieferanten.
