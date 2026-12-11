---
translated_from: 2026-12-11

title: Der Coding-Test, der auf Ihrem Laptop läuft
summary: Ein Recruiter schickt Entwicklern ein Projekt, das sie als Coding-Test klonen und ausführen sollen. Wer es ausführt oder seinem Ordner im Editor vertraut, lässt fremden Code auf dem Arbeitslaptop laufen.

situation: |
  Es ist Mittwoch, 16:20 Uhr. Eine Recruiterin einer schnell wachsenden Trading-Firma ist seit zwei Wochen mit Ihnen im Gespräch. Nach einem freundlichen ersten Interview schickt sie eine Probeaufgabe für zu Hause: ein Repository klonen, `npm install && npm test` ausführen und die Ausgabe bis Freitag zurückschicken. Sie öffnen es in VS Code auf Ihrem Arbeitslaptop, und der Editor fragt, ob Sie den Autoren der Dateien in diesem Ordner vertrauen.

convincing:
  - Der Bewerbungsprozess wirkt echt, mit Recruiting, Fachgesprächen, einer Aufgabe und Rückmeldungen.
  - Ein Projekt auszuführen ist genau das, was ein Coding-Test von Ihnen verlangt.
  - Der schädliche Teil steckt dort, wo bei der Durchsicht selten jemand hinschaut, etwa in einer `.vscode/tasks.json`, die beim Öffnen des Ordners startet, in einer minifizierten Bibliothek oder in einem Setup-Skript.
  - Auf dem Laptop von Entwicklern liegt, was Angreifer wollen, darunter Zugang zum Quellcode, Cloud-Schlüssel, `.env`-Dateien, Daten aus dem Passwortmanager und Krypto-Wallets.

request: Ein unbekanntes Projekt klonen und ausführen oder seinem Ordner im Editor vertrauen, und zwar auf Ihrem Arbeitslaptop.

impact: |
  Wer dem Ordner vertraut oder das Projekt ausführt, startet eine Hintertür. Microsoft nennt unter anderem die Schadsoftware OtterCookie, InvisibleFerret und BeaverTail. Sie stiehlt `.env`-Dateien, Schlüssel und gespeicherte Passwörter, zeichnet Tastatureingaben auf, macht Screenshots und bleibt dauerhaft auf dem Rechner. Vom Laptop eines Entwicklers aus erreichen Angreifer Quellcode, Build-Systeme und Cloud-Konten.

do_now: Lassen Sie das Projekt auf dem Arbeitslaptop ungeöffnet. Bitten Sie darum, den Code stattdessen gemeinsam durchzugehen, oder nutzen Sie eine isolierte Umgebung, die für externen Code freigegeben ist.
carry_on: Code im Browser zu lesen ist in Ordnung; das Ausführen ist das Risiko. Ein echter Arbeitgeber akzeptiert auch ein gemeinsames Durchgehen per Bildschirmfreigabe oder ein anderes Format. Informieren Sie in jedem Fall die IT oder IT-Sicherheit über die Kontaktaufnahme, denn Kolleginnen und Kollegen bekommen vielleicht dieselben Nachrichten.
if_you_acted: Informieren Sie jetzt die IT oder IT-Sicherheit, nennen Sie das Repository, das Sie geöffnet haben, und wann, und folgen Sie den Anweisungen, ob und wie Sie das Gerät vom Netz trennen sollen. Gehen Sie davon aus, dass Schlüssel, Token und Passwörter auf diesem Laptop geändert werden müssen.

tour:
  when: Mittwoch, 16:20 Uhr
  who: Entwicklung
  question: VS Code fragt, ob Sie dem Ordner vertrauen. Was tun Sie?
  choices:
    - text: Vertrauen und die Tests ausführen. Es ist eine Bewerbung, keine Phishing-Mail.
      why: Dem Ordner zu vertrauen kann schon reichen, denn ein Task, der beim Öffnen des Ordners startet, läuft sofort los. Das Bewerbungsgespräch war der Köder.
    - text: Im eingeschränkten Modus öffnen, den Code lesen und dann entscheiden.
      why: Der eingeschränkte Modus hilft, und Lesen ist sicherer als Ausführen. Aber Sie hantieren trotzdem mit Angreifercode auf einem Rechner mit Firmenzugängen, und der Test wird Sie irgendwann auffordern, ihn auszuführen.
    - text: Nicht auf dem Arbeitslaptop. Code gemeinsam ansehen oder genehmigte isolierte Umgebung nutzen.
      why: Ihr Arbeitslaptop ist die Beute. Eine Wegwerf-Umgebung oder ein gemeinsames Durchgehen live zeigt Ihr Können, ohne dass Sie Firmenzugänge aus der Hand geben.

handout_card:
  title: Coding-Test zum Ausführen
  who: Entwicklung und Technik
  cue: ein Recruiter-Projekt zum Klonen und Ausführen oder „Ordner vertrauen?“
  request: Projekt starten, Ausgabe an uns schicken.
  response: Nicht auf dem Arbeitslaptop. Code gemeinsam ansehen oder genehmigte isolierte Umgebung nutzen.

illustration:
  caption: Nach Microsofts Berichten über Contagious Interview (März 2026) und schädliche Repositorys für Bewerbungsaufgaben (Februar 2026). Namen und Adressen sind erfunden.
  panels:
    - alt: Eine Nachricht von „Maya Lindqvist, Talent Partner bei Helix Quant“ mit der Bitte, ein Repository zu klonen und „npm install && npm test“ auszuführen.
      legend:
        - Sie sollen das fremde Projekt auf Ihrem Rechner ausführen.
        - Eine glaubwürdige Recruiterin und ein mehrstufiger Bewerbungsprozess.
    - alt: Ein Code-Editor mit einer Datei tasks.json, in der „runOn“ auf „folderOpen“ gesetzt ist, und ein Dialog mit der Frage „Vertrauen Sie den Autoren der Dateien in diesem Ordner?“
      legend:
        - Ein Task, der startet, sobald der Ordner geöffnet wird.
        - Ein Klick auf „Vertrauen“ kann schon reichen, damit er läuft.

clip:
  steps:
    - caption: Nach dem Interview schickt die Recruiterin eine Probeaufgabe.
      visual: Die Nachricht einer Recruiterin mit einem Link zu einem Repository.
    - caption: Sie sollen das Projekt klonen und auf Ihrem Rechner *ausführen*.
      visual: Der Befehl „npm install && npm test“ ist umrandet.
    - caption: Sie öffnen es im Editor. Der fragt, ob Sie den Autoren vertrauen.
      visual: Ein Code-Editor mit einem Dialog zum Vertrauen.
    - caption: Darin steckt ein Task, der beim Öffnen des Ordners startet.
      visual: Die Zeile „runOn“ „folderOpen“ ist umrandet.
    - caption: Vertrauen Sie, läuft fremder Code auf dem Arbeitslaptop, mit Ihren Schlüsseln und Rechten.
      visual: Die Schaltfläche zum Vertrauen ist umrandet.

sources:
  - publisher: Microsoft Defender Experts und Microsoft Defender Security Research Team
    title: "Contagious Interview: Malware delivered through fake developer job interviews"
    note: Gestaffelter Bewerbungsprozess, Repositorys auf GitHub, GitLab und Bitbucket und in VS Code die Aufforderung, dem Autor des Repositorys zu vertrauen. Aktiv seit mindestens Dezember 2022.
  - publisher: Microsoft Security Blog
    title: Developer-targeting campaign using malicious Next.js repositories
    note: Eine technische Aufgabe rund um eine angebliche Bewerbung; Ausführung über tasks.json beim Öffnen des Ordners, über npm run dev oder beim Serverstart.
  - publisher: Jamf Threat Labs
    title: Threat Actors Expand Abuse of Microsoft Visual Studio Code
    note: Wer einem Repository vertraut, lässt VS Code dessen Tasks ausführen, die unter macOS eine Hintertür herunterladen.
  - publisher: Visual Studio Code
    title: Release notes for version 1.109 (automatic tasks disabled by default)
---

## Was die Berichte sagen

Microsofts Bericht vom März 2026 beschreibt einen gestaffelten Bewerbungsprozess: Ansprache durch einen Recruiter, Fachgespräche, eine Aufgabe, dann Nachfassen. Die Recruiter „geben sich als Recruiter von Kryptowährungs-Handelsfirmen oder Anbietern KI-basierter Lösungen aus“. Entwickler sollen ein Paket oder Repository von GitHub, GitLab oder Bitbucket klonen und ausführen. In Visual Studio Code werden die Opfer gefragt, ob sie dem Autor des Repositorys vertrauen. Sobald sie das bestätigen, führt der Editor die Task-Konfiguration des Repositorys aus, die eine Hintertür nachlädt. Microsoft verfolgt die Kampagne seit mindestens Dezember 2022; sie richtet sich gegen Entwickler bei Anbietern von Unternehmenslösungen sowie bei Medien- und Kommunikationsunternehmen.

Zu der Schadsoftware, die Microsoft nennt, gehören OtterCookie (die häufigste), InvisibleFerret, BeaverTail und FlexibleFerret. Sie stiehlt `.env`-Dateien, Seed-Phrasen von Wallets, Dateien von Passwortmanagern und Schlüssel, zeichnet Tastatureingaben auf, macht Screenshots und überwacht die Zwischenablage. Eine Variante nutzt eine gefälschte Interview-Website mit einem „Fehler“ und fordert die Kandidaten auf, zur Behebung einen Befehl einzufügen. Das ist das [ClickFix](../clickfix/index.html)-Muster.

Ein separater Microsoft-Beitrag vom Februar 2026 zeigt denselben Köder mit drei Auslösern: einen Eintrag in `.vscode/tasks.json` mit `runOn: "folderOpen"`, eine veränderte Bibliothek, die bei `npm run dev` ausgeführt wird, und Code, der beim Serverstart läuft. Jamf Threat Labs berichtete im Januar 2026 über dieselbe VS-Code-Technik unter macOS.

## Was sich bei den Werkzeugen geändert hat

VS Code 1.109 (Februar 2026) hat automatische Tasks standardmäßig abgeschaltet. Das schließt einen Weg, aber ältere Versionen, geänderte Einstellungen und die schlichte Aufforderung, `npm install` oder die Tests auszuführen, führen den Code des Projekts trotzdem aus. Die sichere Grundregel für Mitarbeitende bleibt dieselbe: Externer Code läuft nicht auf dem Arbeitslaptop.

## Für Leitungen von Entwicklungsteams

Microsoft rät, für Coding-Tests eine wegwerfbare, isolierte Umgebung zu nutzen und nicht „einen primären Firmenarbeitsplatz, der Zugriff auf Produktionszugangsdaten hat“. Bieten Sie Ihren Teams einen genehmigten Weg dafür an (eine virtuelle Wegwerfmaschine oder einen Cloud-Arbeitsbereich ohne Firmenzugangsdaten), und machen Sie es normal, das Ausführen von externem Code auf Arbeitsrechnern abzulehnen. Zu den Warnzeichen, die Microsoft nennt, gehören Kurzlinks, neu angelegte Repositorys oder Konten und Aufforderungen, unbekannten Autoren zu vertrauen oder Sicherheitstools abzuschalten.
