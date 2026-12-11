Dieser Leitfaden hilft Menschen außerhalb der IT, Phishing zu erkennen, das wie normale Arbeit aussieht: eine geteilte Datei, ein Meeting-Link, ein Programmiertest, ein Anruf von der „IT“, die neue Bankverbindung eines Lieferanten. Jedes Beispiel beginnt mit einer Situation, die Sie kennen, erklärt, warum sie überzeugend wirkt, und nennt eine Sache, die Sie tun können, wenn es eilt, dazu einen sicheren Weg, Ihre Aufgabe zu Ende zu bringen.

## Wie die Beispiele ausgewählt wurden

Wir haben mit dem begonnen, was häufig ist. Microsofts Bericht über E-Mail-Bedrohungen von Juli bis September 2026 bildet die Grundlage für E-Mail, die anderen Berichte unten ergänzen Anrufe, SMS und Zahlungen. Dann haben wir einige gezielte Fälle aufgenommen, etwa den Programmiertest der Recruiterin, den Deepfake-Videoanruf und die verbundene CRM-App, weil jeder davon eine Entscheidung lehrt, die die häufigen Fälle nicht abdecken.

Die Beispiele sind nach der **Entscheidung** gruppiert, vor der Sie stehen, nicht nach der Technik: bevor Sie sich anmelden oder einen Code eingeben, bevor Sie etwas ausführen oder installieren, bevor Sie jemandem Zugang geben und bevor Geld fließt. Wie der Angriff **ankommt** (E-Mail, Teams, Telefon, SMS) und **auf wen er am häufigsten zielt**, ist getrennt markiert, weil dieselbe Entscheidung an verschiedenen Stellen auftaucht.

Jedes Beispiel verlinkt auf die ursprünglichen Berichte, mit deren Veröffentlichungsdatum und dem Datum, an dem wir den Eintrag zuletzt geprüft haben. Wo wir einen Fall angepasst haben, sagen wir das. So verlegt etwa das Szenario mit dem geänderten Meeting-Link einen Fall, den das Schweizer Bundesamt für Cybersicherheit beschrieben hat, in den Vertrieb: Dort schickte ein angeblicher Einkäufer einen Ersatzlink für ein Meeting. Für genau diese Situation im Vertrieb haben wir keinen Primärbericht gefunden, und die Entscheidung, vor der die Beschäftigten stehen, ist dieselbe. Zitate aus englischsprachigen Quellen haben wir ins Deutsche übersetzt.

## Was gerade häufig ist

Bei jeder Zahl unten steht, wer sie gemessen hat, was gezählt wurde und wann. Diese Zahlen zählen Verschiedenes, deshalb lassen sie sich weder addieren noch direkt vergleichen.

- **Menge an E-Mail-Phishing (Microsoft, veröffentlicht am 5. November 2026).** Microsoft Defender erkannte von Juli bis September 2026 rund 7,3 Milliarden Phishing-Bedrohungen per E-Mail. Bei 94–96 Prozent der Angriffe mit Link oder Datei war das Ziel eine Phishing-Website oder eine gefälschte Anmeldeseite. Im September schalteten 3,1 Millionen Angriffe einen „Menschen-Check“ (CAPTCHA) vor die gefälschte Seite, und Microsoft zählte im Quartal rund 141.000 bösartige Anrufversuche über Teams. Das sind Erkennungen. Sie zeigen nicht, wie viele Nachrichten geöffnet oder wie viele Konten übernommen wurden.
- **Seiten mit „Menschen-Check“ (Microsoft Digital Defense Report, Oktober 2025).** In Benachrichtigungen des Microsoft-Dienstes Defender Experts von Juli 2024 bis Juni 2025 war ClickFix (gefälschte Prüfungen, die Sie auffordern, einen Befehl einzufügen) mit 47 Prozent der häufigste Weg, auf dem Angreifer zuerst eindrangen, vor Phishing mit 35 Prozent.
- **Schäden durch Business E-Mail Compromise (FBI IC3, veröffentlicht im April 2026).** 2025 gingen beim Internet Crime Complaint Center des FBI 24.768 Beschwerden wegen Business E-Mail Compromise ein, mit gemeldeten Schäden von rund 3,05 Mrd. US-Dollar. 2024 waren es 21.442 Beschwerden und 2,77 Mrd. US-Dollar. Das Recovery Asset Team des IC3 bearbeitete 2025 rund 3.900 Vorfälle mit zusammen rund 1,16 Mrd. US-Dollar und fror rund 679 Mio. US-Dollar ein. Schnelles Melden zählt.
- **Geschenkkarten bei Business E-Mail Compromise (APWG, veröffentlicht am 7. Dezember 2026).** Bei Angriffen, die Fortra, ein Datenlieferant der APWG, von Juli bis September 2026 beobachtete, wurden in 55 Prozent der Fälle von Business E-Mail Compromise Geschenkkarten verlangt und in 16 Prozent Überweisungen. Die APWG zählte im selben Quartal 1.241.471 verschiedene Phishing-Websites.
- **Zustell-SMS (US FTC, veröffentlicht am 14. April 2025).** Angebliche Probleme bei der Paketzustellung waren 2024 der am häufigsten gemeldete SMS-Betrug. Grundlage ist eine Zufallsstichprobe von 1.000 Meldungen zu SMS-Betrug, die Mitarbeitende der FTC von Hand ausgewertet haben. Die gemeldeten Schäden durch SMS-Betrug insgesamt lagen 2024 bei 470 Mio. US-Dollar.
- **Wie viele Organisationen betroffen sind (britische Regierung, veröffentlicht am 30. April 2026).** Im UK Cyber Security Breaches Survey 2025/2026 meldeten 43 Prozent der Unternehmen einen Sicherheitsvorfall oder Angriff in den vorangegangenen 12 Monaten. Phishing war mit Abstand die häufigste Art: 38 Prozent aller Unternehmen oder 88 Prozent derjenigen, die einen Vorfall meldeten.
- **Sicherheitsverletzungen mit menschlicher Beteiligung (Verizon DBIR, veröffentlicht am 19. Mai 2026).** Bei den Sicherheitsverletzungen im Datensatz von Verizon für 2026, der etwa November 2024 bis Oktober 2025 abdeckt, war in 62 Prozent ein Mensch beteiligt (durch Täuschung, einen Fehler oder missbrauchte Zugriffsrechte). Social Engineering war in 16 Prozent das Hauptmuster.

## Über die Bilder und Clips

Jeder Bildschirm in diesem Leitfaden ist eine **eigene Nachbildung**, gezeichnet, um die Idee zu zeigen, und kein Screenshot eines echten Angriffs. Namen, Firmen, Adressen, Telefonnummern, Codes und QR-Codes sind erfunden und funktionieren nicht. Domains enden auf `.example`, das sich nie registrieren lässt. Befehle sind in einer sicheren Form geschrieben, die beim Einfügen nicht ausgeführt wird. Echte Produktnamen wie Microsoft Teams, Zoom oder Salesforce stehen nur da, um zu beschreiben, was Beschäftigte sehen. Dieser Leitfaden steht in keiner Verbindung zu diesen Unternehmen, und ihre Logos sind bewusst weggelassen.

Die Tour verlangt nie, dass Sie ein Passwort, einen Code oder sonst etwas eintippen. Anmelde- und Freigabefenster sind immer Bilder.

Die kurzen Clips bestehen aus denselben Bildern. Sie sind ohne Ton, die Untertitel sind Teil des Bildes, und unter jedem Clip steht eine Textfassung.

## Auf dem aktuellen Stand bleiben

Jedes Beispiel zeigt das Datum der letzten Prüfung. Die Links wurden zuletzt am 11. Dezember 2026 geprüft. Diese Ausgabe ist für 2027. Wenn hier etwas veraltet ist oder Sie eine Variante dieser Angriffe gesehen haben, die hierher gehört, sagen Sie es dem Team, das diesen Leitfaden pflegt.

## Einsatz in Ihrer eigenen Organisation

Der Leitfaden ist Open Source unter der MIT-Lizenz, seine Schriften (Atkinson Hyperlegible Next und Mono) stehen unter der SIL Open Font License. Um ihn anderswo einzusetzen, forken Sie das Repository, tragen Ihren Meldekontakt in `config.yaml` ein und bauen ihn neu. Die README erklärt, wie das geht und wie Sie ein Beispiel hinzufügen oder aktualisieren.
