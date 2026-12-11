---
translated_from: 2026-12-11

title: Der Meeting-Code, der Sie anmeldet
summary: Eine Teams-Einladung enthält einen Code, den Sie auf einer echten Microsoft-Seite eingeben sollen. Die Seite ist echt, und der Code meldet den Absender mit Ihrem Konto an.

situation: |
  Es ist Montag, 09:40 Uhr. Eine bekannte Expertin, mit der Sie auf WhatsApp schreiben, schickt eine Teams-Einladung zur Vorbereitung einer Podiumsdiskussion. Um teilzunehmen, heißt es darin, sollen Sie microsoft.com/devicelogin aufrufen und den Meeting-Code eingeben. Die Seite ist echt und gehört Microsoft. Nachdem Sie den Code eingegeben haben, fragt sie, ob Sie versuchen, sich auf einem anderen Gerät bei einer App anzumelden. Sie wollten nur an einem Meeting teilnehmen.

convincing:
  - Die Seite gehört Microsoft selbst und liegt unter microsoft.com, also besteht sie jede Adressprüfung.
  - Sie tippen nie ein Passwort ein. Es fühlt sich an, als würden Sie einem Anruf beitreten, nicht als würden Sie sich anmelden.
  - Der Absender hat vielleicht vorher tagelang Vertrauen aufgebaut und sich als bekannte Person aus Ihrem Fachgebiet ausgegeben.
  - Neuere Phishing-Kits erzeugen den Code erst, wenn Sie klicken, sodass er noch gültig ist, wenn Sie ihn eingeben.

request: Einen zugeschickten Code auf Microsofts Seite für die Geräteanmeldung eingeben und die Anmeldung bestätigen.

impact: |
  Der Code verknüpft Ihr Konto mit einer Anmeldung, die der Angreifer gestartet hat. Er erhält Token, die weiter funktionieren, nachdem Sie die Seite geschlossen haben, ohne Ihr Passwort und ohne weitere MFA-Abfrage. Microsoft hat beobachtet, wie Angreifer damit Postfächer nach Wörtern wie „password“ und „admin“ durchsuchen, E-Mails kopieren und denselben Köder vom Konto des Opfers an Kolleginnen und Kollegen schicken.

do_now: Brechen Sie ab. Öffnen Sie Teams selbst. Geben Sie einen Gerätecode nur für eine Einrichtung ein, die Sie selbst gestartet haben.
carry_on: Wenn das Meeting echt ist, bitten Sie die einladende Person um einen normalen Teams-Link, oder rufen Sie sie unter einer Nummer an, die Sie schon haben. Melden Sie die Einladung.
if_you_acted: Informieren Sie jetzt die IT, dass Sie einen Gerätecode aus einer Einladung eingegeben haben, und wann. Die IT muss Ihre Sitzungen widerrufen; eine Passwortänderung beendet sie nicht.

tour:
  when: Montag, 09:40 Uhr
  who: Alle
  question: Die echte Microsoft-Seite will eine Bestätigung. Was tun Sie?
  choices:
    - text: Auf „Weiter“ klicken. Die Adresse ist microsoft.com, also ist das sicher.
      why: Die Seite ist echt, und genau das ist der Trick. Mit „Weiter“ wird die Sitzung des Angreifers mit Ihrem Konto angemeldet, ganz ohne Passwort.
    - text: Auf „Weiter“ klicken, aber gleich danach das Passwort ändern.
      why: Der Angreifer erhält Token, nicht Ihr Passwort. Eine Passwortänderung hält ihn nicht auf; die IT muss die Sitzungen widerrufen. Besser gar nicht erst weitermachen.
    - text: Abbrechen und über die Teams-App beitreten oder um einen normalen Link bitten.
      why: Für ein Meeting braucht man nie einen Gerätecode. Abbrechen kostet nichts, und wer wirklich einlädt, kann einen normalen Link schicken.

illustration:
  caption: Nach dem Gerätecode-Phishing, das Microsoft im Februar 2025, im April 2026 und im September 2026 beschrieben hat. Die Namen und der Code sind erfunden.
  panels:
    - alt: Eine E-Mail-Einladung von „Prof. Elena Marsh“ zu einem Teams-Anruf, mit dem Meeting-Code KX7P-4QWD und der Anweisung, ihn unter microsoft.com/devicelogin einzugeben.
      legend:
        - Der „Meeting-Code“ ist ein Anmeldecode für ein Gerät.
        - Ein prominenter Kontakt, der vorher im Chat Vertrauen aufgebaut hat.
    - alt: Die Seite für die Geräteanmeldung unter microsoft.com/devicelogin mit eingegebenem Code und der Frage „Melden Sie sich auf einem anderen Gerät bei einer App an?“, mit den Schaltflächen „Abbrechen“ und „Weiter“.
      legend:
        - Die echte Microsoft-Adresse, also bestehen Adressprüfungen.
        - Auf der Seite geht es darum, eine App oder ein Gerät anzumelden, nicht um ein Meeting.

clip:
  steps:
    - caption: Ein Kontakt, mit dem Sie chatten, schickt eine Teams-Einladung mit Meeting-Code.
      visual: Eine Einladungs-E-Mail mit dem Code KX7P-4QWD.
    - caption: Der *Meeting-Code* ist ein Geräte-Anmeldecode, den der Absender gerade erzeugt hat.
      visual: Der Code ist rot umrandet.
    - caption: Die Seite ist echt von Microsoft. Jede Adressprüfung geht durch.
      visual: Die Seite microsoft.com/devicelogin, die Adressleiste ist umrandet.
    - caption: Sie fragt, ob Sie eine App auf einem anderen Gerät anmelden. Sie wollten nur ins Meeting.
      visual: Die Bestätigungsfrage ist umrandet.
    - caption: Mit „Weiter“ ist der Absender als Sie angemeldet, ganz ohne Passwort.
      visual: Beide Bildschirme nebeneinander.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Storm-2372 conducts device code phishing campaign
    note: Gefälschte Teams-Meeting-Einladungen mit Gerätecodes, nachdem über WhatsApp, Signal oder Teams Vertrauen aufgebaut wurde. Aktiv seit August 2024.
  - publisher: Microsoft Defender Security Research Team
    title: Inside an AI-enabled device code phishing campaign
    note: Köder mit Rechnungen, Ausschreibungen (RFP), geteilten Dokumenten und Sprachnachrichten; die Codes werden erst beim Klick erzeugt, weil sie 15 Minuten gültig sind.
  - publisher: Microsoft Threat Intelligence
    title: "Unmasking EvilTokens: Getting to the root of device code phishing"
    note: Ein Phishing-as-a-Service-Kit, das im Februar 2026 auftauchte.
---

## Was die Berichte sagen

Microsoft beschrieb dieses Muster erstmals im Februar 2025. Der Akteur, den Microsoft als Storm-2372 verfolgte, kontaktierte Menschen über WhatsApp, Signal oder Microsoft Teams, „gab sich fälschlich als prominente Person aus, die für das Ziel relevant ist“, und schickte dann etwas, das wie eine Einladung zu einem Teams-Meeting aussah. Die Meeting-ID war ein Gerätecode, den der Angreifer gerade erzeugt hatte. Die Opfer gaben ihn auf der echten Microsoft-Seite für die Geräteanmeldung ein, was dem Angreifer Access- und Refresh-Token verschaffte. Die Aktivität lief seit August 2024 und richtete sich gegen Organisationen aus Regierung und Verwaltung, NGOs, IT-Dienstleistung, Verteidigung, Telekommunikation, Gesundheitswesen, Hochschulbildung und Energie in Europa, Nordamerika, Afrika und dem Nahen Osten.

Im April 2026 beschrieb Microsoft eine breitere Kampagne, die denselben Ablauf mit alltäglichen geschäftlichen Ködern nutzte: Rechnungen, Ausschreibungen, geteilte Dokumente, Anfragen zur elektronischen Signatur, Sprachnachrichten und ablaufende Passwörter. Eine gefälschte Seite zeigte eine Schaltfläche „Identität bestätigen“, die einen neuen Code erzeugte und die echte Microsoft-Seite öffnete. Weil ein Gerätecode nur 15 Minuten gültig ist, blieb er durch die Erzeugung beim Klick verwendbar. Die anschließenden Aktivitäten konzentrierten sich auf Mitarbeitende in Finanzen, Geschäftsleitung und Verwaltung.

## Wie häufig ist das?

Im September 2026 ordnete Microsoft diese Aktivität einem Phishing-as-a-Service-Kit namens EvilTokens zu und erklärte, durch damit „ermöglichte“ Kampagnen seien **mehr als 12.000 Postfächer in über 10.000 Organisationen weltweit** kompromittiert worden. Microsoft nannte weder den Zeitraum noch die Zählweise. Verstehen Sie die Zahl deshalb als Größenordnung, nicht als Rate.

## Für IT-Teams

Microsoft empfiehlt, den Gerätecode-Flow wo immer möglich zu blockieren, im bedingten Zugriff (Conditional Access) die Steuerung von Authentifizierungsflows zu nutzen und die Refresh-Token betroffener Benutzer zu widerrufen. Microsoft bezeichnet den Flow als hochriskant, weil er Teil eines Phishing-Angriffs sein kann. Die meisten Mitarbeitenden brauchen ihn nie; die wenigen, die ihn brauchen (zum Beispiel für Geräte in Besprechungsräumen oder Kommandozeilen-Tools), können ausgenommen werden.

## Warum der Rat funktioniert

Der übliche Rat, „die Adresse prüfen“, versagt hier, weil die Adresse echt ist. Die Frage, die Sie sich stellen sollten, ist die, die dieser Leitfaden immer wiederholt: *Habe ich diese Anmeldung selbst gestartet?* Für die Teilnahme an einem Meeting braucht man nie einen Gerätecode.
