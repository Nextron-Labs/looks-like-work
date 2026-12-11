---
translated_from: 2026-12-11

title: Der Anruf vom Helpdesk nach der Spam-Flut
summary: Ihr Posteingang füllt sich plötzlich mit Registrierungs-E-Mails. Dann ruft „die IT“ über Teams an und bietet an, das Problem zu beheben, wenn Sie ihr die Steuerung Ihres Computers überlassen.

situation: |
  Es ist Donnerstag, 09:05 Uhr. Innerhalb von zwanzig Minuten sind Hunderte Newsletter-Bestätigungen in Ihrem Posteingang gelandet. Dann kommt ein Teams-Anruf von „IT-Helpdesk“. Man hat das Problem bemerkt und kann es sofort beheben, wenn Sie die Remotehilfe öffnen, den Code eingeben, den man Ihnen nennt, und erlauben, dass man Ihren Bildschirm sieht.

convincing:
  - Der Spam ist echt, deshalb wirkt ein Anruf dazu wie guter Service, nicht wie ein unerwarteter Werbeanruf.
  - Der Anrufer weiß, was los ist, weil er es selbst verursacht hat. Die Flut ist die Vorbereitung.
  - Teams-Anrufe von außerhalb des Unternehmens können Namen wie „Helpdesk“ oder „IT-Support“ tragen; die Kennzeichnung „Extern“ ist klein und leicht zu übersehen.
  - Die Remotehilfe ist ein echtes Microsoft-Tool, das auf den meisten Windows-Laptops schon vorhanden ist.

request: Die Remotehilfe (oder ein anderes Fernzugriffstool) starten, den Code eingeben, den der Anrufer Ihnen nennt, und ihm erlauben, Ihren Bildschirm zu sehen und zu steuern.

impact: |
  Der Anrufer bekommt Ihren Bildschirm und Ihre Tastatur. Microsoft hat beobachtet, dass darauf die Installation von Fernzugriffstools folgte, Passwörter abgegriffen wurden und sich 2024 die Ransomware Black Basta im ganzen Unternehmen ausbreitete. In einem Fall, den Microsoft im März 2026 beschrieb, lehnten zwei Mitarbeitende die Anrufe ab, und eine dritte Person nahm an. Ein einziges Annehmen genügte.

do_now: Lehnen Sie den Fernzugriff ab. Wenden Sie sich über das Unternehmensverzeichnis an den Helpdesk und berichten Sie vom Spam und vom Anruf.
carry_on: Der echte Helpdesk kann sich um die Spam-Flut kümmern, meist ohne Ihren Computer anzufassen. Falls er jemals Fernzugriff braucht, erklärt er Ihnen, wie er sich ausweist.
if_you_acted: Beenden Sie die Sitzung und rufen Sie jetzt den Helpdesk über das Unternehmensverzeichnis an. Sagen Sie, was der Anrufer gesehen oder getan hat und ob Sie Passwörter eingegeben haben, während er verbunden war. Lassen Sie den Computer eingeschaltet, sofern die IT nichts anderes sagt.

tour:
  when: Donnerstag, 09:05 Uhr
  who: Alle
  question: Der Anrufer hat Ihnen einen Code genannt. Was tun Sie?
  choices:
    - text: Den Code eingeben. Der Spam ist echt, und man bietet an, ihn zu beseitigen.
      why: Die Flut war die Vorbereitung, der Anruf ist der Angriff. Mit dem Code und „Zulassen“ hat der Anrufer Ihren Bildschirm, und die Steuerung ist nur noch einen Klick entfernt.
    - text: Einen Beweis verlangen, dass es die IT ist, etwa Ihre Personalnummer.
      why: Solche Details haben Angreifer oft. Verhandeln Sie nicht in einem Anruf, den Sie nicht selbst begonnen haben. Legen Sie auf und wenden Sie sich selbst an den Helpdesk.
    - text: Ablehnen, dann den Helpdesk über das Unternehmensverzeichnis kontaktieren und beides melden.
      why: Sie bekommen echte Hilfe beim Spam, und die IT erfährt von einem Angriff, der wahrscheinlich auch Ihren Kolleginnen und Kollegen gilt.

handout_card:
  title: Die IT ruft wegen Spam an
  who: Alle
  cue: plötzlich eine Spam-Flut, dann Anruf oder Teams-Chat von „der IT“
  request: Remotehilfe öffnen und diesen Code eingeben.
  response: Ablehnen. Den Helpdesk selbst über das Unternehmensverzeichnis kontaktieren.

illustration:
  caption: Nach Microsofts Berichten über den Missbrauch der Remotehilfe (Mai 2024) und gefälschte IT-Support-Anrufe in Teams (März und September 2026). Namen und Codes sind erfunden.
  panels:
    - alt: Ein Posteingang mit 347 ungelesenen Nachrichten, alles Bestätigungen von Newsletter-Anmeldungen verschiedener Absender innerhalb weniger Minuten.
      legend:
        - Hunderte Registrierungs-E-Mails in wenigen Minuten. Die Flut ist die Vorbereitung.
    - alt: Ein Teams-Anruf von „IT-Helpdesk“, gekennzeichnet als „Extern“, mit einer Chatnachricht, die Sie auffordert, die Remotehilfe zu öffnen und einen Code einzugeben, den man Ihnen nennt.
      legend:
        - Der Anruf kommt von außerhalb Ihres Unternehmens.
        - Sie sollen die Remotehilfe öffnen und den Code des Anrufers eingeben.
    - alt: Die Remotehilfe fragt nach dem Sicherheitscode des Helfers und dann, ob der Helfer Ihren Bildschirm sehen darf.
      legend:
        - Der Code verbindet den Anrufer mit Ihrem Computer.
        - Mit „Zulassen“ teilen Sie Ihren Bildschirm, und zur Steuerung fehlt nur noch ein Klick.

clip:
  steps:
    - caption: Plötzlich landen Hunderte Newsletter-Mails in Ihrem Posteingang.
      visual: Ein Posteingang mit 347 ungelesenen Newsletter-Bestätigungen.
    - caption: Die Flut ist Absicht. Sie bereitet vor, was als Nächstes kommt.
      visual: Der ganze Posteingang ist umrandet.
    - caption: Ein Teams-Anruf von „IT-Helpdesk“. Achten Sie auf „Extern“.
      visual: Ein eingehender Teams-Anruf, gekennzeichnet als „Extern“.
    - caption: Man hilft, sobald Sie die Remotehilfe öffnen und den Code eingeben.
      visual: Die Chatnachricht mit der Bitte, die Remotehilfe zu öffnen, ist umrandet.
    - caption: Code und „Zulassen“ geben den Bildschirm frei. Zur Steuerung fehlt ein Klick.
      visual: Die Remotehilfe, Codefeld und Schaltfläche „Zulassen“ sind umrandet.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Threat actors misusing Quick Assist in social engineering attacks leading to ransomware
    note: E-Mail-Bombing, dann ein Anruf oder eine Teams-Nachricht von einer falschen IT; Remotehilfe; Ransomware Black Basta.
  - publisher: Microsoft Security Blog
    title: "Help on the line: How a Microsoft Teams support call led to compromise"
    note: Zwei Mitarbeitende lehnten ab; eine dritte Person gewährte Zugriff über die Remotehilfe und gab Zugangsdaten in ein gefälschtes Formular ein.
  - publisher: Microsoft Security Blog
    title: "Impersonating IT support: how threat actors turn a remote session into enterprise-wide access"
  - publisher: Microsoft Threat Intelligence und Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Böswillige Anrufversuche über Teams, Juli bis September 2026.
  - publisher: Microsoft Learn
    title: Use Quick Assist to help users
    note: Das angegebene Datum ist die letzte Aktualisierung. Beschreibt den Sicherheitscode und die Abfragen zum Zulassen.
---

## Was die Berichte sagen

Microsoft berichtete im Mai 2024, dass eine Gruppe, die Microsoft als Storm-1811 verfolgt, zuerst die Postfächer von Menschen flutete, indem sie deren Adressen bei sehr vielen Newslettern und Diensten anmeldete. Dann rief jemand an, gab sich als IT-Support aus und bot an, das Problem zu beheben. Ab Ende Mai 2024 kam der Kontakt auch über Microsoft Teams, von Organisationen, die die Angreifer selbst angelegt hatten, mit Anzeigenamen wie „Help Desk“, „Help Desk IT“, „Help Desk Support“ und „IT Support“. Das Opfer drückte Strg + Windows + Q, um die Remotehilfe zu starten, gab den Sicherheitscode des Anrufers ein, erlaubte die Bildschirmfreigabe und genehmigte dann die Anfrage des Anrufers, die Steuerung zu übernehmen. Danach folgten unter anderem Fernzugriffstools und in mehreren Fällen die Ransomware Black Basta.

Microsofts Beiträge aus dem Jahr 2026 zeigen, dass das Muster weiterläuft. In einem Fall, der im November 2025 begann, scheiterten gefälschte IT-Anrufe über Teams zweimal, bevor eine dritte Person Zugriff gewährte und Zugangsdaten in ein gefälschtes Formular eintippte. Ein Beitrag vom September 2026 beschreibt externe Teams-Chats und -Anrufe mit Vorwänden wie „Spamfilter-Update“, bei denen Menschen über die Hinweise auf externe Organisationen und die Abfrage „Annehmen“/„Blockieren“ hinwegklickten, bevor sie die Remotehilfe öffneten.

## Wie häufig ist das?

- Microsofts E-Mail-Bedrohungsbericht für das dritte Quartal 2026 zählte zwischen Juli und September 2026 etwa **141.000 böswillige Anrufversuche über Teams**, erkannt in Microsofts eigener Telemetrie.
- Die Ausgabe für das zweite Quartal 2026 (veröffentlicht am 23. Juli 2026) meldete, dass die wöchentlichen Voice-Phishing-Versuche über Teams fast das Zehnfache des Niveaus von Mitte 2025 erreicht hatten.

## Für IT-Teams

Microsoft empfiehlt, zu begrenzen, welche externen Organisationen Mitarbeitende über Teams kontaktieren können, Testmandanten zu blockieren, die Remotehilfe zu entfernen, wo sie nicht gebraucht wird (oder sie durch ein verwaltetes Tool wie Remote Help aus Microsoft Intune zu ersetzen), und dem Helpdesk eine Möglichkeit zu geben, sich auszuweisen, die Mitarbeitende überprüfen können. Microsoft stellt außerdem klar, dass das Unternehmen nie unaufgefordert Kontakt aufnimmt, um Zugriff auf Ihr Gerät zu verlangen.
