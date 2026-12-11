---
translated_from: 2026-12-11

title: Der IT-Anruf, bei dem Sie eine App verbinden sollen
summary: Ein Anrufer von „der IT“ lotst Sie auf eine echte Salesforce-Seite, wo Sie einen Code eintippen und auf „Zulassen“ klicken sollen. Damit haben Sie seiner App gerade Zugriff auf Firmendaten gegeben.

situation: |
  Es ist Donnerstag, 15:30 Uhr. Jemand vom „IT-Support“ ruft wegen eines Synchronisierungsproblems mit Salesforce an. Der Anrufer ist freundlich und kennt Ihren Namen und Ihr Team. Sie sollen die Verbindungsseite von Salesforce öffnen, den achtstelligen Code eintippen, den er Ihnen vorliest, und dann auf **Zulassen** klicken. Die Seite ist die echte Salesforce-Website.

convincing:
  - Alles, was Sie anfassen, ist echt, von der Salesforce-Adresse über die Seite bis zur Schaltfläche „Zulassen“.
  - Dass die IT Sie bittet, gemeinsam etwas zu beheben, ist normal, und der Anrufer kennt vielleicht interne Namen und Tools.
  - Die App hat einen harmlosen Namen. Google hat eine namens „My Ticket Portal“ gesehen.
  - Sie tippen nie ein Passwort in etwas Verdächtiges ein.

request: Einen Verbindungscode auf der Salesforce-Seite eingeben und einer App Zugriff auf Ihre Daten erlauben.

impact: |
  Die App ist ein verändertes Tool zum Datenexport. Sobald sie genehmigt ist, kann sie mit Ihren Zugriffsrechten Kundendaten aus Salesforce abziehen, und die Angreifer machen mit anderen Systemen weiter. Monate später erhält das Unternehmen eine Erpressungsforderung. Google hat dieses Muster 2025 beschrieben und erklärt, dass eine seiner eigenen Salesforce-Instanzen betroffen war.

do_now: Lehnen Sie die Anfrage ab und prüfen Sie sie über Ihren üblichen Weg mit Ihrer Salesforce-Administration.
carry_on: Gibt es wirklich ein Synchronisierungsproblem, kann Ihre Administration oder der Helpdesk es von dort aus beheben. Melden Sie den Anruf, mit der Nummer und dem Namen, die der Anrufer verwendet hat.
if_you_acted: Sagen Sie der IT und Ihrer Salesforce-Administration jetzt, welche App Sie genehmigt haben, wann und mit welchem Konto. Dort kann man die App widerrufen und prüfen, was exportiert wurde.

tour:
  when: Donnerstag, 15:30 Uhr
  who: Alle mit Salesforce-Zugang
  question: Der Anrufer liest den Code vor. Was tun Sie?
  choices:
    - text: Code eingeben und auf „Zulassen“ klicken. Es ist die echte Salesforce-Website.
      why: Die Website ist echt, aber die App gehört dem Anrufer. Mit „Zulassen“ bekommt sein Tool Ihren Zugriff auf Firmendaten, ohne dass Ihr Passwort noch einmal nötig ist.
    - text: Nach Name und Team des Anrufers fragen und dann weitermachen.
      why: Anrufer kommen mit Namen und internen Details vorbereitet. Ein Name macht die Anfrage nicht sicher. Prüfen Sie über einen Weg, den Sie selbst wählen.
    - text: Ablehnen, auflegen und selbst bei Ihrer Salesforce-Administration nachfragen.
      why: Ob eine App angebunden wird, entscheidet Ihre Administration, nicht ein eingehender Anruf. Dort kann man Ihnen in einer Minute sagen, ob die Anfrage echt ist.

illustration:
  caption: Nach den Berichten der Google Threat Intelligence Group über Voice-Phishing und den Diebstahl von Salesforce-Daten (Juni 2025). Anrufer, Nummer und Code sind erfunden.
  panels:
    - alt: Ein Telefonanruf vom „IT-Support“. Der Anrufer sagt, er behebe ein Synchronisierungsproblem mit Salesforce, und bittet Sie, die Verbindungsseite zu öffnen und einen Code einzutippen.
      legend:
        - Ein Anrufer, der sagt, er sei von der IT.
        - Sie sollen die Verbindungsseite öffnen und seinen Code eintippen.
    - alt: "Eine Salesforce-Seite mit dem Titel „App verbinden“ und einem eingegebenen achtstelligen Code. Darunter die Frage „Zugriff zulassen?“ und die Liste, was „My Ticket Portal“ dann darf: Ihre Daten abrufen und verwalten, jederzeit Anforderungen ausführen. Dazu die Schaltflächen „Ablehnen“ und „Zulassen“."
      legend:
        - Die echte Salesforce-Adresse.
        - Mit „Zulassen“ bekommt die App des Anrufers dauerhaft Zugriff auf Ihre Daten.

clip:
  steps:
    - caption: Der „IT-Support“ ruft wegen eines Salesforce-Sync-Problems an.
      visual: Ein eingehender Anruf vom IT-Support.
    - caption: Sie sollen die Verbindungsseite öffnen und einen vorgelesenen Code eintippen.
      visual: Die Bitte des Anrufers ist umrandet.
    - caption: Die Seite ist echt von Salesforce. Nichts wirkt falsch.
      visual: Die Salesforce-Verbindungsseite, die Adressleiste ist umrandet.
    - caption: Code und „Zulassen“ verbinden *seine* App mit Ihrem Konto.
      visual: Der Bereich „Zugriff zulassen“ ist umrandet.
    - caption: Sein Tool kann jetzt mit Ihrem Zugriff Kundendaten exportieren. Oft folgt Erpressung.
      visual: Anruf und Seite nebeneinander.

sources:
  - publisher: Google Threat Intelligence Group
    title: "The Cost of a Call: From Voice Phishing to Data Extortion"
    note: Ein Anrufer, der sich als IT-Support ausgibt, bringt Mitarbeitende dazu, eine veränderte Data-Loader-App zu genehmigen; Datendiebstahl und später Erpressung.
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Prüfung von Anrufern im Helpdesk und Salesforce-Einstellungen für Administratoren.
  - publisher: Salesforce
    title: Protect Your Salesforce Environment from Social Engineering Threats
---

## Was die Berichte sagen

Die Google Threat Intelligence Group (GTIG) berichtete im Juni 2025, dass eine Gruppe, die sie als UNC6040 verfolgt, Mitarbeitende anrief und sich dabei als IT-Support ausgab. Der Anrufer lotste die Person auf die Salesforce-Einrichtungsseite für verbundene Apps und ließ sie einen Verbindungscode eingeben. Damit wurde eine veränderte Version des Salesforce Data Loader genehmigt, in manchen Fällen mit dem Namen „My Ticket Portal“. Die Anrufer nutzten außerdem eine Phishing-Seite, die den Anmeldedienst des Unternehmens imitierte, und fragten nach Passwörtern und MFA-Codes. Ziel waren oft Mitarbeitende in englischsprachigen Niederlassungen multinationaler Unternehmen.

Die Daten wurden kurz darauf exportiert. In einem Fall erbeutete der Angreifer etwa 10 % der Daten, bevor er entdeckt wurde. Monate später forderte eine andere Gruppe, die GTIG als UNC6240 verfolgt und die behauptete, „ShinyHunters“ zu sein, innerhalb von 72 Stunden eine Zahlung in Bitcoin. In einer Aktualisierung vom August 2025 erklärte GTIG, dass eine von Googles eigenen Salesforce-Instanzen im Juni 2025 betroffen war. Laut GTIG war in keinem beobachteten Fall eine Schwachstelle in Salesforce beteiligt. Die Angreifer verließen sich ganz auf die Genehmigung durch Mitarbeitende.

Nicht zu verwechseln mit dem Diebstahl von OAuth-Token aus der Salesloft-Drift-Integration im August 2025, der ebenfalls Salesforce-Daten betraf, aber keine Handlung von Mitarbeitenden erforderte.

## Für Salesforce-Administratoren

Zu den Empfehlungen von Mandiant gehört, verbundene Apps über die API-Zugriffskontrolle (API Access Control) standardmäßig abzulehnen, die Berechtigung „API aktiviert“ (API Enabled) aus Profilen zu entfernen, die sie nicht brauchen, einzuschränken, wer verbundene Apps verwalten darf, und Anmelde-IP-Bereiche bei jeder Anfrage durchzusetzen. Für den Helpdesk empfiehlt Mandiant, Anrufer zu überprüfen, unter der hinterlegten Nummer zurückzurufen und bei Anrufen, die angeblich von einem Anbieter kommen, aufzulegen und die zuständige Kundenbetreuung des Anbieters zu kontaktieren.

## Warum der Rat funktioniert

Eine neue App an ein Geschäftssystem anzubinden ist Aufgabe der Administration. Wer die Anfrage über einen selbst gewählten Weg an die Administration zurückgibt, nimmt den Anrufer aus dem Ablauf heraus.
