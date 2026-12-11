---
id: callback-invoice
order: 12
title: The invoice that wants you to call
summary: An email says a subscription has renewed and you've been charged. There's no link, only a number to call to cancel.
group: access
icon: receipt
color: amber
channels: [email, phone]
roles: [everyone, finance]
in_tour: false
reviewed: 2026-12-11

situation: |
  An email says your annual "Data Protection Pro" plan has renewed for €389.99. You've never heard of it. To cancel within 24 hours, it says, call billing. The friendly agent on the phone explains they need to connect to your computer to process the refund.

convincing:
  - With no link or attachment, it looks harmless and gets through filters.
  - A charge you don't recognize makes you want to act quickly.
  - You make the call yourself, so it feels as if you're in control.

request: Call the number, then install a remote-access tool or let the agent connect so they can "process a refund".

impact: |
  The "agent" takes over your computer, copies data quickly and then extorts the company. In May 2026 the FBI warned that the same group also sends fake IT staff to offices in person, if remote access fails, to plug in a storage device.

do_now: Don't call the number in the email. If you're worried about a charge, check your card statement or the vendor's website yourself.
carry_on: Company subscriptions go through Purchasing or IT, and they can confirm in minutes whether a renewal exists. Report the email.
if_you_acted: End the session and tell IT now which tool you installed and when. Leave the computer on and let IT check it.

illustration:
  caption: Based on FBI warnings about the Silent Ransom Group (May 2025 and May 2026). The company, order and number are invented.
  panels:
    - file: callback-1.svg
      alt: An email from "SecureBilling Services" saying "Your annual plan has renewed for €389.99", with no link, only "Call billing" and a phone number to cancel within 24 hours.
      legend:
        - An unexpected charge to make you act.
        - There's no link. The phone number is the trap.

sources:
  - publisher: FBI
    title: Silent Ransom Group Targeting Law Firms (Private Industry Notification 20250523-001)
    url: https://www.ic3.gov/CSA/2025/250523.pdf
    published: 2025-05-23
  - publisher: FBI
    title: Silent Ransom Group Impersonating IT Personnel through Social Engineering (FLASH-20260526-01)
    url: https://www.ic3.gov/CSA/2026/260526.pdf
    published: 2026-05-26
---

## What the reporting says

The FBI has described a group it calls the Silent Ransom Group (also known as Luna Moth) that has consistently targeted US law firms since spring 2023, along with insurance, finance and healthcare organizations. Historically, the group sent emails about small subscription charges; to cancel, the victim called the number, and the "agent" emailed a link to remote-access software. Once connected, the group copied data quickly and then demanded payment, sometimes calling employees and clients to add pressure.

In May 2026 the FBI reported that the group now also calls staff or emails them to call "IT", and if the remote session fails, sends a person to the office to plug in a storage device: "the threat actor tells the victim they need to image the device".

## For IT and office managers

The FBI recommends verifying visitors and taking a copy of their ID, setting a clear policy on how IT identifies itself to staff, using phishing-resistant MFA, and turning off remote access and external-drive installation on sensitive machines.

## Why it's in the guide

It teaches a decision the other examples don't: the dangerous step is *you* making the call. A number in an unexpected email is the attacker's number, however official it looks.
