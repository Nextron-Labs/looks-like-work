---
id: parcel-fee
order: 9
title: The parcel that needs a small fee
summary: While you're expecting deliveries, a text says a parcel is held until you pay a small fee. A related version leaves a QR code to scan.
group: money
icon: parcel
color: blue
channels: [sms, qr, letter]
roles: [everyone]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Friday, 17:45. You've ordered presents, and something for the office party. A text says a parcel couldn't be delivered because a €1.99 redelivery fee is unpaid, and that if you don't pay within 24 hours it goes back. A few days later, a card on your doorstep asks you to scan a QR code to choose a new delivery time.

convincing:
  - In December, almost everyone is expecting a parcel.
  - The amount is so small it doesn't feel worth checking.
  - It arrives on your phone, where addresses are hard to inspect and you're often on the move.
  - A QR code hides the address completely until you've scanned it.

request: Pay a small fee, or scan a code, and enter card details or a password on the page that opens.

impact: |
  The fee is a way to collect your card number, your address and sometimes your bank's confirmation code. Fake delivery pages can also ask for email or work passwords, and on a work phone a stolen password can reach company mail.

do_now: Check the original order or open the carrier app yourself.
carry_on: The tracking number in the shop's order confirmation shows the real status. Report the text as junk on your phone, and don't reply to it.
if_you_acted: Call your card issuer to block the card. If you entered a password, change it, and tell IT if it was a work account or a work phone.

tour:
  when: Friday 17:45
  who: Everyone, on your phone
  question: It's only €1.99. What do you do?
  choices:
    - text: Pay it. It's less than a coffee, and the presents matter.
      verdict: risky
      why: The fee is the bait and your card details are the catch. The page collects your card number and may ask for your bank's confirmation code.
    - text: Reply STOP so they leave you alone.
      verdict: partly
      why: Replying tells the sender your number is in use. Report the text as junk instead, and check your order yourself.
    - text: Open the shop's order page or the carrier's app yourself and check.
      verdict: safe
      why: If something is really held, you'll see it there. It takes thirty seconds and costs nothing.

illustration:
  caption: Based on the US Federal Trade Commission's warnings about delivery texts and QR codes. The sender, address and QR code are invented, and the QR code does not work.
  panels:
    - file: parcel-1.svg
      alt: A text message from an unknown number saying a parcel couldn't be delivered, a €1.99 redelivery fee is unpaid, and it must be paid within 24 hours at a link.
      legend:
        - A small fee, too small to seem worth checking.
        - A deadline to stop you checking at all.
    - file: parcel-2.svg
      alt: A "Sorry we missed you" card with a QR code marked EXAMPLE and the text "Scan to choose a new delivery time".
      legend:
        - A QR code hides the address until you've scanned it. This one is a non-working example.

clip:
  steps:
    - panels: [1]
      zoom: [10, 50, 300, 340]
      show: []
      caption: December. You're expecting parcels, and a text says one is held.
      visual: A text message about an undelivered parcel.
    - panels: [1]
      zoom: [10, 50, 300, 340]
      show: [fee]
      caption: The fee is tiny. That's the point, because it doesn't feel worth checking.
      visual: The €1.99 fee is outlined.
    - panels: [1]
      zoom: [10, 50, 300, 340]
      show: [fee, deadline]
      caption: A deadline adds pressure. The page that opens wants your card details.
      visual: The 24-hour deadline is outlined.
    - panels: [2]
      zoom: [0, 40, 320, 330]
      show: [qr]
      caption: Another version leaves a card with a QR code. The address stays hidden until you scan.
      visual: A missed-delivery card with a QR code marked EXAMPLE.
    - panels: [1, 2]
      show: [fee, qr]
      caption: Either way, check the original order or open the carrier's app yourself.
      visual: The text and the card side by side.

sources:
  - publisher: US Federal Trade Commission
    title: Think that text message is from USPS? It could be a scam
    url: https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam
    published: 2025-04-23
  - publisher: US Federal Trade Commission
    title: "Data Spotlight: Top text scams of 2024"
    url: https://www.ftc.gov/news-events/data-visualizations/data-spotlight/2025/04/top-text-scams-2024
    published: 2025-04-14
  - publisher: US Federal Trade Commission
    title: Scammers hide harmful links in QR codes to steal your information
    url: https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information
    published: 2023-12-06
  - publisher: US Federal Trade Commission
    title: "Scam alert: QR code on an unexpected package"
    url: https://consumer.ftc.gov/consumer-alerts/2025/01/scam-alert-qr-code-unexpected-package
    published: 2025-01-23
  - publisher: Anti-Phishing Working Group (APWG)
    title: Phishing Activity Trends Report, 3rd Quarter 2026
    url: https://docs.apwg.org/reports/apwg_trends_report_q3_2026.pdf
    published: 2026-12-07
---

## What the reporting says

The FTC describes texts that claim to be from a postal service or courier about a missed delivery or unpaid postage, asking you to click and pay. Paying gives the scammer the money, your card number and your address. The FTC's advice is to check delivery information independently, through the retailer or the carrier, and to report the text as junk.

QR codes do the same job while hiding the address. The FTC has warned about QR codes in texts and emails claiming a failed delivery ("scan to reschedule"), and, in January 2025, about unexpected gift packages with a note asking the recipient to scan a code to find out who sent it. The page that opens collects card numbers and passwords, or installs malware on the phone.

## How common is this?

- **FTC Data Spotlight (April 2025):** fake package-delivery problems were the most reported text scam of 2024. The ranking comes from FTC staff hand-coding a random sample of 1,000 text-fraud reports from that year. Reported losses to text scams in 2024 were US$470 million, from reports to the FTC's Consumer Sentinel database.
- **APWG, Q3 2026 (published 7 December 2026):** 1,241,471 unique phishing websites were counted from July to September 2026. In data from one contributor (Crane Authentication), logistics and shipping was the second most targeted sector at 26.3%, behind software-as-a-service and webmail at 34.4%. APWG attributes the logistics share mainly to fake delivery texts.
- **Microsoft, Q3 2026:** about 12.1 million QR-code phishing attacks were detected in email from July to September 2026, down 67% from the second quarter. Most arrived inside PDF attachments.

## Why it's in a work guide

Many people read texts on the same phone they use for work email and sign-in approvals. A delivery scam that asks for "your email to confirm" can collect a work password, and one that installs malware can reach whatever the phone can reach.
