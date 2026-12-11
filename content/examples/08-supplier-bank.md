---
id: supplier-bank
order: 8
title: The supplier's new bank details
summary: A supplier you pay every month replies in a real invoice thread, saying their bank has changed and asking you to use the new IBAN. There's no link and no attachment.
group: money
icon: bank
color: mint
channels: [email-thread, email]
roles: [finance, hr]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Friday, 11:10, and the last payment run before the holidays closes at noon. Lena from a packaging supplier replies in the thread about invoice 20481, the one you confirmed last week. Their bank details have changed, and she asks you to use the new IBAN for this and all future payments and to confirm once it's scheduled.

convincing:
  - It's a reply in a real conversation, with the right names, invoice numbers and history.
  - There's nothing to click and nothing attached, so filters and habits that look for links find nothing.
  - The mailbox may be the supplier's own, taken over, or a look-alike address that's one letter off.
  - The year-end rush and holiday absences make "please confirm today" sound reasonable.

request: Change the supplier's bank details and pay the invoice into the new account.

impact: |
  The money goes to an account the criminals control and is usually moved on quickly. The supplier is still owed the invoice. The FBI's Internet Crime Complaint Center recorded 24,768 business email compromise complaints with about US$3.05 billion in reported losses for 2025, second only to investment fraud.

do_now: Hold the payment. Call the supplier using the number already in the vendor record and follow the payment-change process.
carry_on: If the change is real, the supplier will confirm it on the call and your process will update the record. A day's delay is normal. A supplier who objects to a call-back is itself a warning sign.
if_you_acted: Call your bank immediately and ask for the payment to be recalled, then tell Finance and IT. Speed matters, because banks can sometimes freeze money that hasn't been moved on yet.

tour:
  when: Friday 11:10
  who: Finance
  question: The payment run closes at noon. What do you do?
  choices:
    - text: Update the IBAN. It's the real thread and Lena's usual address.
      verdict: risky
      why: A real thread is what makes this work. Attackers read the mailbox, then reply in it. The money would go to their account.
    - text: Reply to Lena and ask her to confirm the new details.
      verdict: partly
      why: If the mailbox is compromised, the attacker answers. Microsoft has seen attackers reply to people who questioned their emails. Use a different channel.
    - text: Hold the payment and call the supplier on the number in the vendor record.
      verdict: safe
      why: That number was on file before the attacker showed up. A short delay is the price of being sure, and your payment-change process exists for exactly this.

handout_card:
  position: 6
  title: A supplier's bank details change
  who: Finance, payroll, anyone who approves payments
  cue: a reply in a real invoice thread, often with no link or attachment
  request: Please use our new IBAN for this and future payments.
  response: Hold the payment. Call the number in the vendor record.

illustration:
  caption: Based on business email compromise as described by the Swiss Federal Office for Cybersecurity and the FBI. Names, invoice numbers and bank details are invented; the IBANs are deliberately invalid.
  panels:
    - file: supplier-1.svg
      alt: An email reply from "Lena Hoffmann, Brightline Packaging" in the thread "RE RE Invoice 20481", saying their bank details have changed, giving a new IBAN and asking for confirmation before the holidays.
      legend:
        - A reply in a real, ongoing invoice thread.
        - New bank details, with no link and no attachment.
        - A deadline before the holidays.
    - file: supplier-2.svg
      alt: A vendor record for Brightline Packaging showing the bank account and the phone number on file since before the email.
      legend:
        - The phone number already on file. Call this one.

clip:
  steps:
    - panels: [1]
      show: []
      caption: Friday, the last payment run before the holidays. A reply lands in a real invoice thread.
      visual: A supplier's email reply about invoice 20481.
    - panels: [1]
      show: [thread]
      caption: Same supplier, same invoice, same people. The attacker is reading the conversation.
      visual: The subject line of the thread is outlined.
    - panels: [1]
      show: [thread, iban]
      caption: "The request: use a new IBAN for this and all future payments."
      visual: The new IBAN is outlined.
    - panels: [1]
      show: [iban, deadline]
      caption: A deadline makes a quick change feel helpful.
      visual: The request to confirm before the holidays is outlined.
    - panels: [2]
      show: [phone]
      caption: Hold the payment. Call the number that's already in the vendor record.
      visual: A vendor record with the phone number on file outlined.

sources:
  - publisher: Swiss Federal Office for Cybersecurity (BACS)
    title: Business E-Mail Compromise
    url: https://www.bacs.admin.ch/en/business-email-compromise-en
    note: Undated guidance page. Describes invoices resent with a changed IBAN and messages that refer to genuine email conversations, and advises verifying "not by replying to the email".
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business Email Compromise: The $55 Billion Scam"
    url: https://www.ic3.gov/PSA/2024/PSA240911
    published: 2024-09-11
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: 2025 Internet Crime Report
    url: https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf
    published: 2026-04
    note: Covers complaints received in calendar year 2025.
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business E-mail Compromise, E-mail Account Compromise: The 5 Billion Dollar Scam"
    url: https://www.ic3.gov/PSA/2017/PSA170504
    published: 2017-05-04
    note: Includes the "foreign supplier" scenario, in which a business with a long-standing supplier relationship is asked to send funds to a new account.
  - publisher: Microsoft Threat Intelligence and Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    url: https://www.microsoft.com/en-us/security/blog/2026/11/05/email-threat-landscape-q3-2026-trends-and-insights/
    published: 2026-11-05
---

## What the reporting says

The Swiss Federal Office for Cybersecurity describes the pattern plainly: once attackers have access to a business mailbox, they use what they find there, including real invoices, to write to the account holder's contacts. "Invoices that have already been received are sent again with a changed IBAN number", or with a note to use a different account for future payments. The messages often refer to genuine email conversations, which makes them hard to spot. BACS advises checking unusual payment requests by phone or in person, "not by replying to the email in which the unusual request was made", and if money has gone, contacting the bank immediately because it may still be possible to stop the transaction.

The FBI has warned about supplier payment changes for years. Its 2017 public service announcement describes a business with a "longstanding relationship with a supplier" being asked to send funds to a fraudulent account, and criminals changing where all future invoice payments go. Its 2024 announcement advises using "secondary channels and/or two-factor authentication to verify requests for changes in account information".

## How common is this?

- **FBI IC3, 2025 Internet Crime Report** (published April 2026, covering complaints received in 2025): 24,768 business email compromise complaints with reported losses of US$3,046,598,558, second only to investment fraud. The IC3 counts complaints made to it, mostly from the United States, so many cases elsewhere and unreported cases are missing. For comparison, 2024 had 21,442 complaints and US$2.77 billion.
- **FBI IC3, Recovery Asset Team, 2025:** 3,900 incidents involving US$1.16 billion in attempted theft, of which US$679 million was frozen. That's why the first call after a mistaken payment should go to the bank.
- **Microsoft, Q3 2026:** about 6.2 million "business contact impersonation" attacks detected from July to September 2026. Generic openers such as "Are you at your desk?" made up 82% of them in July and August and 79% in September.

## The same decision in HR and payroll

The FBI has also described payroll diversion, in which a message that appears to come from an employee asks HR or payroll to change their salary account (IC3 public service announcements in 2018, 2019 and April 2025). The response is the same: confirm through a contact you already have, and follow the change process.

## Why the advice works

Replying to the email reaches whoever controls the mailbox. The number in the vendor record was there before the attacker arrived, so it reaches the real supplier.
