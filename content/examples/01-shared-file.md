---
id: shared-file
order: 1
title: The shared file that asks you to sign in
summary: A partner you know shares a document. The notification is genuine, but opening it leads to a second sign-in page.
group: sign-in
icon: file
color: blue
channels: [file-share, email]
roles: [everyone]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Monday, 08:52. Dana, your contact at a consulting partner you've worked with for years, has shared a file called "Q4 rebate statement 2026". The notification comes from Dana's real address. You click **Open**, see a preview, and then a page asks you to sign in again to view the document.

convincing:
  - The notification is genuine. It comes from a real partner's account that attackers have taken over, so the name, signature and history all check out.
  - The file name fits the season. Microsoft has seen names such as "Audit Report 2024" and "Forms related to Tax submission".
  - The sign-in page looks like the one you use every day, and it can pass your MFA approval straight through to the attacker.

request: Enter your work password, and approve the sign-in, on a page you reached from a shared file.

impact: |
  The page sits between you and the real service. It passes your password and MFA approval along and keeps the signed-in session for the attacker. They can read your mail, add rules that hide replies, and send the same "shared file" to everyone you work with. In one campaign Microsoft described in January 2026, attackers sent more than 600 follow-up phishing emails from a single compromised mailbox and answered people who asked whether it was genuine.

do_now: Don't sign in. Ask Dana in a separate conversation whether they shared it.
carry_on: If the file is real, ask Dana to share it with your company account and open it from your own OneDrive, SharePoint or Teams. Report the notification either way.
if_you_acted: Tell IT that you entered your password on a page reached from a shared file, and when. They need to sign out all your sessions and check for new mail rules, because changing the password alone doesn't end a stolen session.

tour:
  when: Monday 08:52
  who: Everyone
  question: The document is waiting. What do you do?
  choices:
    - text: Sign in. The share came from Dana's real address, so it must be fine.
      verdict: risky
      why: Dana's account is real, but it may not be Dana using it. Attackers take over a partner's mailbox because its messages are trusted, and the sign-in page passes your password and approval straight to them.
    - text: Check that the padlock and the address look right, then sign in.
      verdict: partly
      why: Worth a look, but it won't settle it. These pages use valid certificates and believable addresses. The real question is whether Dana shared the file, and only Dana can answer that.
    - text: Close the page and ask Dana in a new message or a call whether they sent it.
      verdict: safe
      why: A separate conversation is the one channel the attacker doesn't control. If the file is real, Dana can share it properly in a minute.

handout_card:
  position: 1
  title: A shared file asks you to sign in
  who: Everyone
  cue: a share notification from someone you know, then a sign-in page
  request: Sign in to view the document.
  response: Don't sign in. Check with the sender in a separate chat or call.

illustration:
  caption: Based on the file-sharing campaigns Microsoft described in October 2024 and January 2026. Names, addresses and the file are invented.
  panels:
    - file: shared-file-1.svg
      alt: A mail window showing "Dana Weber shared a file with you", with a PDF called "Q4 rebate statement 2026" and an Open button.
      legend:
        - A real contact's account. The notification is genuine, but the attacker is using the account.
        - Open leads to a preview, then on to another page.
    - file: shared-file-2.svg
      alt: A browser page at alderfinch-docs.example titled "Secure document. Sign in to view", asking for email and password.
      legend:
        - A second sign-in, after you already opened the share.
        - Not your company's usual sign-in address.

clip:
  steps:
    - panels: [1]
      show: []
      caption: Monday morning. A partner you know shares a file.
      visual: A mail notification saying Dana Weber shared "Q4 rebate statement 2026".
    - panels: [1]
      show: [sender]
      caption: The notification is genuine. It comes from Dana's real account, which attackers have taken over.
      visual: The sender line is outlined in red.
    - panels: [2]
      show: []
      caption: Open it, and a page asks you to *sign in again* to see the document.
      visual: A sign-in page titled "Secure document. Sign in to view".
    - panels: [2]
      show: [again, url]
      caption: Whatever you enter here, password and approval, goes to the attacker.
      visual: The sign-in form and the address bar are outlined.
    - panels: [1, 2]
      show: [sender, again]
      caption: Only Dana can say whether Dana shared it. Ask in a separate chat or call.
      visual: Both screens side by side.

sources:
  - publisher: Microsoft Threat Intelligence
    title: File hosting services misused for identity phishing
    url: https://www.microsoft.com/en-us/security/blog/2024/10/08/file-hosting-services-misused-for-identity-phishing/
    published: 2024-10-08
    note: Compromised accounts at trusted vendors share files through OneDrive, SharePoint and Dropbox; the file leads to an adversary-in-the-middle sign-in page.
  - publisher: Microsoft Defender Security Research Team
    title: Resurgence of a multi-stage AiTM phishing and BEC campaign abusing SharePoint
    url: https://www.microsoft.com/en-us/security/blog/2026/01/21/multistage-aitm-phishing-bec-campaign-abusing-sharepoint/
    published: 2026-01-21
    note: Energy-sector campaign; more than 600 follow-up emails from one mailbox; sessions had to be revoked, not just passwords reset.
  - publisher: Microsoft Threat Intelligence and Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    url: https://www.microsoft.com/en-us/security/blog/2026/11/05/email-threat-landscape-q3-2026-trends-and-insights/
    published: 2026-11-05
    note: Prevalence figures for July to September 2026.
---

## What the reporting says

Microsoft reported in October 2024 that, since mid-April 2024, attackers had increasingly used **compromised accounts at trusted vendors** to share files through OneDrive, SharePoint and Dropbox. Because the share comes from a real account, the notification email is the service's own. For SharePoint and OneDrive it shows the vendor user's address. Some recipients first had to enter their email address and a one-time code before a view-only preview opened, with a link onward to an adversary-in-the-middle (AiTM) page. Microsoft described the campaigns as "generic and opportunistic".

In January 2026 Microsoft described a similar campaign against energy-sector organizations, using a SharePoint share with a proposal or NDA theme. After stealing a session, the attackers created an inbox rule that deleted incoming mail, sent more than 600 follow-up phishing emails to the victim's contacts, and replied to recipients who questioned the message. Microsoft stressed that a password reset alone was not enough: sessions had to be revoked and attacker MFA changes removed.

## How common is this?

Microsoft's Q3 2026 email threat report (published 5 November 2026) counted about **7.3 billion email-based phishing threats** detected from July to September 2026. Of the attacks that carried a payload, about **94–96% led to a phishing site or a fake sign-in page** rather than to malware. These are detections in Microsoft's own telemetry; the report notes that the figures don't show whether messages were opened or accounts compromised. DocuSign was the most impersonated business service in September 2026, at 29% of that month's spoofed-sender messages, which is a reminder that e-signature requests work the same way as file shares.

## Variations that need the same decision

- An e-signature request, a voicemail, a "secure message" portal or an HR document instead of a file share.
- A QR code inside a PDF that leads to the same kind of sign-in page. Microsoft found PDFs carried 78% of QR-code attacks in July and August 2026, and 61% in September.
- A share from a colleague inside your own company whose account has been taken over.

## Why the advice works

Checking the address and padlock sometimes helps, but attackers use valid certificates and, in some campaigns, genuine hosting services. Confirming with the sender through a channel you choose answers the question that matters: did they share it? If they did, they can share it to your company account, where you never need a second sign-in.
