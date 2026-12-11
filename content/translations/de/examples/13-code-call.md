---
translated_from: 2026-12-11
title: Der IT-Anruf, der Ihren Code will
summary: Jemand vom „Servicedesk“ ruft an, sagt, Sie würden auf neue Sicherheitseinstellungen umgestellt, und bittet Sie, den Code vorzulesen, der gerade angekommen ist.

situation: |
  Auf Ihrem Handy erscheint eine SMS: „Ihr Anmeldecode lautet 482913. Geben Sie ihn an niemanden weiter.“ Sekunden später ruft der „IT-Servicedesk“ an. Man stelle gerade alle auf neue Sicherheitseinstellungen um und brauche den Code, um das abzuschließen. Sie sollen ihn vorlesen.

convincing:
  - Der Code stammt wirklich vom Anmeldesystem Ihres Unternehmens. Der Angreifer hat ihn mit Ihrem Passwort oder einer Anfrage zum Zurücksetzen ausgelöst.
  - Die Person am Telefon klingt nach IT und benutzt die Sprache eines echten Projekts.
  - Manche Varianten schicken Sie stattdessen auf eine Seite, die wie die Anmeldeseite Ihres Unternehmens aussieht.

request: Einen Einmalcode vorlesen oder eine Anmeldeanfrage genehmigen, die Sie nicht selbst gestartet haben.

impact: |
  Der Code schließt die Anmeldung des Angreifers ab oder registriert sein Handy als Ihren zweiten Faktor. Gruppen wie Scattered Spider haben sich so Zugang zu Unternehmen verschafft und sind dann zu Datendiebstahl und Ransomware übergegangen.

do_now: Geben Sie den Code nicht weiter. Legen Sie auf und rufen Sie den Servicedesk über das Unternehmensverzeichnis an.
carry_on: Ein echtes IT-Team bittet Sie nie, einen Code vorzulesen. Ist eine Sicherheitsumstellung echt, wird sie angekündigt, und Sie führen sie selbst durch. Lehnen Sie jede Anmeldeanfrage ab, die Sie nicht selbst gestartet haben.
if_you_acted: Rufen Sie jetzt den Servicedesk über das Unternehmensverzeichnis an. Sagen Sie, dass Sie einen Code weitergegeben haben, wann das war und was die Person am Telefon gesagt hat. Dort kann man Ihre Anmeldung zurücksetzen und Geräte entfernen, die Sie nicht hinzugefügt haben.

illustration:
  caption: Nach der gemeinsamen Warnung zu Scattered Spider (CISA, FBI und Partner) und Empfehlungen des britischen NCSC aus dem Jahr 2025. Nummer und Code sind erfunden.
  panels:
    - alt: Ein Handy mit der SMS „Ihr Anmeldecode lautet 482913. Geben Sie ihn an niemanden weiter“ und einem Anruf vom „IT-Servicedesk“ mit der Bitte, den Code vorzulesen.
      legend:
        - Ein echter Code, ausgelöst vom Angreifer.
        - Verlangt wird, ihn vorzulesen.

sources:
  - publisher: CISA, FBI und internationale Partner
    title: Scattered Spider (AA23-320A)
  - publisher: UK National Cyber Security Centre
    title: Incidents impacting retailers – recommendations from the NCSC
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Überprüfung von Anrufern beim Helpdesk.
---

## Was die Berichte sagen

Die gemeinsame Warnung zu Scattered Spider, erstmals im November 2023 von CISA und FBI veröffentlicht und im Juli 2025 zusammen mit Partnern in Australien, Kanada und Großbritannien überarbeitet, beschreibt, wie sich die Gruppe „per Telefonanruf oder SMS als IT- und/oder Helpdesk-Personal des Unternehmens“ ausgibt. So kommt sie an Einmalcodes, drängt Beschäftigte dazu, wiederholte MFA-Anfragen zu genehmigen, oder lässt ihre Telefonnummer auf eine SIM-Karte übertragen, die die Angreifer kontrollieren.

## Die andere Seite desselben Anrufs

Das Muster funktioniert auch umgekehrt. Angreifer rufen beim **Helpdesk** an, geben sich als Beschäftigte aus, die ihr Handy verloren haben, und bitten darum, ein Passwort zurückzusetzen oder ein neues MFA-Gerät einzurichten. Nach den Angriffen auf britische Einzelhändler 2025 riet das NCSC Organisationen zu prüfen, wie der Helpdesk Beschäftigte authentifiziert, „bevor Passwörter zurückgesetzt werden, insbesondere solche mit erweiterten Berechtigungen“. Mandiant empfiehlt, jeden Anrufer zu überprüfen, etwa mit einer Identitätsprüfung per Video, und unter der hinterlegten Nummer zurückzurufen.

**Wenn Sie im Helpdesk arbeiten:** Bestätigen Sie vor jedem Zurücksetzen die Identität über einen separaten, bekannten Kanal, und nehmen Sie Zeitdruck und einen hohen Rang als Grund, langsamer zu werden, nicht schneller.

## Für IT-Teams

Mit Phishing-resistenter MFA (Sicherheitsschlüssel oder Passkeys) gibt es keinen Code, den man vorlesen könnte. Bis sie überall eingeführt ist, sagen Sie den Beschäftigten klar, dass die IT nie nach einem Code fragt, und geben Sie dem Helpdesk ein Rückrufverfahren, das Angreifer nicht durch Überreden umgehen können.
