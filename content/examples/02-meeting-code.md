---
id: meeting-code
order: 2
title: The meeting code that signs you in
summary: A Teams invitation gives you a code to enter on a genuine Microsoft page. The page is real, and the code signs the sender in as you.
group: sign-in
icon: calendar-code
color: teal
channels: [email, teams, chat, calendar]
roles: [everyone, executives]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Monday, 09:40. A well-known expert you've been chatting with on WhatsApp sends a Teams invitation for a panel prep call. To join, it says, go to microsoft.com/devicelogin and enter the meeting code. The page is genuine Microsoft. After you enter the code, it asks whether you're trying to sign in to an app on another device. You only meant to join a meeting.

convincing:
  - The page is Microsoft's own, at microsoft.com, so every address check passes.
  - You never type a password. It feels like joining a call, not signing in.
  - The sender may have spent days building rapport first, posing as someone prominent in your field.
  - Newer phishing kits create the code only when you click, so it's still valid when you use it.

request: Enter a code you were sent on Microsoft's device sign-in page, and confirm the sign-in.

impact: |
  The code links your account to a sign-in the attacker started. They receive tokens that keep working after you close the page, without your password and without another MFA prompt. Microsoft has seen attackers use them to search mailboxes for words like "password" and "admin", copy email, and send the same lure from the victim's account to colleagues.

do_now: Cancel. Open Teams yourself. Only enter a device code for a setup you started.
carry_on: If the meeting is real, ask the organizer for a normal Teams link, or call them on a number you already have. Report the invitation.
if_you_acted: Tell IT now that you entered a device code from an invitation, and when. They need to revoke your sessions; changing your password won't end them.

tour:
  when: Monday 09:40
  who: Everyone
  question: The genuine Microsoft page wants you to confirm. What do you do?
  choices:
    - text: Continue. The address is microsoft.com, so it's safe.
      verdict: risky
      why: The page is genuine, and that's the trick. Continuing signs in the attacker's session as you, with no password needed.
    - text: Continue, but change your password straight afterwards.
      verdict: partly
      why: The attacker receives tokens, not your password. A password change won't stop them; IT has to revoke the sessions. Better not to continue at all.
    - text: Cancel, and join from the Teams app or ask the organizer for a normal link.
      verdict: safe
      why: Joining a meeting never needs a device code. Cancelling costs nothing, and a real organizer can send a regular link.

illustration:
  caption: Based on device-code phishing Microsoft described in February 2025, April 2026 and September 2026. The names and the code are invented.
  panels:
    - file: device-code-1.svg
      alt: An email invitation from "Prof. Elena Marsh" for a Teams call, with the meeting code KX7P-4QWD and an instruction to enter it at microsoft.com/devicelogin.
      legend:
        - The "meeting code" is a sign-in code for a device.
        - A prominent contact who built rapport over chat first.
    - file: device-code-2.svg
      alt: The device sign-in page at microsoft.com/devicelogin with the code entered, asking "Are you trying to sign in to an app on another device?" with Cancel and Continue buttons.
      legend:
        - The genuine Microsoft address, so address checks pass.
        - The page is about signing in an app or device, not joining a meeting.

clip:
  steps:
    - panels: [1]
      show: []
      caption: A contact you've been chatting with sends a Teams invitation with a meeting code.
      visual: An invitation email with the code KX7P-4QWD.
    - panels: [1]
      show: [code]
      caption: The *meeting code* is really a device sign-in code that the sender just created.
      visual: The code is outlined in red.
    - panels: [2]
      show: [genuine]
      caption: The page is genuine Microsoft. Every address check passes.
      visual: The microsoft.com/devicelogin page with the address bar outlined.
    - panels: [2]
      show: [device]
      caption: It asks if you're signing in to an app on another device. You only wanted to join a call.
      visual: The confirmation question is outlined.
    - panels: [1, 2]
      show: [code, device]
      caption: Continue, and the sender is signed in as you, with no password needed.
      visual: Both screens side by side.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Storm-2372 conducts device code phishing campaign
    url: https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/
    published: 2025-02-13
    updated: 2025-07-31
    note: Fake Teams meeting invitations carrying device codes, after rapport built on WhatsApp, Signal or Teams. Active since August 2024.
  - publisher: Microsoft Defender Security Research Team
    title: Inside an AI-enabled device code phishing campaign
    url: https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign/
    published: 2026-04-06
    note: Invoice, RFP, shared-document and voicemail lures; codes generated on click because they are valid for 15 minutes.
  - publisher: Microsoft Threat Intelligence
    title: "Unmasking EvilTokens: Getting to the root of device code phishing"
    url: https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/
    published: 2026-09-22
    note: A phishing-as-a-service kit that emerged in February 2026.
---

## What the reporting says

Microsoft first described this pattern in February 2025. The actor it tracked as Storm-2372 contacted people over WhatsApp, Signal or Microsoft Teams, "falsely posing as a prominent person relevant to the target", and then sent what looked like a Teams meeting invitation. The meeting ID was a device code the attacker had just generated. Victims typed it into the genuine Microsoft device sign-in page, which handed the attacker access and refresh tokens. The activity had run since August 2024 against government, NGOs, IT services, defense, telecommunications, health, higher education and energy organizations in Europe, North America, Africa and the Middle East.

In April 2026 Microsoft described a broader campaign using the same flow with everyday business lures: invoices, requests for proposals, shared documents, e-signature requests, voicemail and password expiry. A fake page showed a "Verify identity" button that created a fresh code and opened the real Microsoft page. Because a device code is valid for only 15 minutes, generating it on click kept it usable. Follow-on activity focused on finance, executive and administrative staff.

## How common is this?

In September 2026 Microsoft attributed this activity to a phishing-as-a-service kit called EvilTokens and said campaigns it "facilitated" compromised **more than 12,000 inboxes in over 10,000 organizations worldwide**. Microsoft did not state the period or how the figure was counted, so treat it as an order of magnitude rather than a rate.

## For IT teams

Microsoft recommends blocking the device code flow wherever possible, using Conditional Access authentication-flow controls, and revoking refresh tokens for affected users. Microsoft describes the flow as high-risk because it can be part of a phishing attack. Most employees never need it; the few who do (for example, for meeting-room devices or command-line tools) can be exempted.

## Why the advice works

The usual advice, "check the address", fails here because the address is genuine. The question to ask is the one this guide repeats: *did I start this sign-in?* Joining a meeting never requires a device code.
