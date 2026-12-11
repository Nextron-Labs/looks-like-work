---
id: helpdesk-call
order: 6
title: The help desk call after the spam flood
summary: Your inbox suddenly fills with sign-up emails. Then "IT" calls on Teams, offering to fix it if you let them take control of your computer.
group: access
icon: headset
color: coral
channels: [email, teams, phone]
roles: [everyone]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Thursday, 09:05. In twenty minutes, hundreds of newsletter confirmations have landed in your inbox. Then a Teams call comes in from "IT Help Desk". They've seen the problem and can fix it now if you open Quick Assist, enter the code they give you and allow them to see your screen.

convincing:
  - The spam is real, so a call about it feels like good service, not a cold call.
  - The caller knows what's happening because they caused it. The flood is the setup.
  - Teams calls from outside the company can use names like "Help Desk" or "IT Support"; the "External" label is small and easy to miss.
  - Quick Assist is a genuine Microsoft tool that's already on most Windows laptops.

request: Start Quick Assist (or another remote-access tool), enter the code the caller gives you, and allow them to see and control your screen.

impact: |
  The caller gets your screen and keyboard. Microsoft has seen this lead to remote-access tools being installed, passwords being captured, and in 2024 to Black Basta ransomware across the company. In a case Microsoft described in March 2026, two employees declined the calls and a third accepted. One acceptance was enough.

do_now: Decline remote access. Reach the help desk through the company directory and tell them about both the spam and the call.
carry_on: The real help desk can deal with the spam flood, usually without touching your computer. If they ever need remote access, they'll explain how they identify themselves.
if_you_acted: End the session and call the help desk from the directory now. Say what the caller saw or did, and whether you typed any passwords while they were connected. Leave the computer on unless IT tells you otherwise.

tour:
  when: Thursday 09:05
  who: Everyone
  question: The caller has read you a code. What do you do?
  choices:
    - text: Enter the code. The spam is real and they're offering to fix it.
      verdict: risky
      why: The flood was the setup and the call is the attack. With the code and "Allow", they have your screen, and control is one more click away.
    - text: Ask them to prove they're IT, for example by telling you your employee number.
      verdict: partly
      why: Attackers often have that kind of detail. Don't negotiate on a call you didn't start. Hang up and contact the help desk yourself.
    - text: Decline, then contact the help desk through the company directory and report both.
      verdict: safe
      why: You get real help with the spam, and IT learns about an attack that is probably aimed at your colleagues too.

handout_card:
  position: 5
  title: IT calls about your spam
  who: Everyone
  cue: a sudden flood of spam, then a call or Teams chat from "IT"
  request: Open Quick Assist and enter this code.
  response: Decline. Contact the help desk yourself through the company directory.

illustration:
  caption: Based on Microsoft's reporting on Quick Assist abuse (May 2024) and fake IT support calls on Teams (March and September 2026). Names and codes are invented.
  panels:
    - file: helpdesk-1.svg
      alt: A mail inbox with 347 unread messages, all newsletter sign-up confirmations from different senders within minutes.
      legend:
        - Hundreds of sign-up emails in minutes. The flood is the setup.
    - file: helpdesk-2.svg
      alt: A Teams call from "IT Help Desk" marked External, with a chat message asking you to open Quick Assist and enter a code they will give you.
      legend:
        - The call comes from outside your company.
        - The request is to open Quick Assist and enter their code.
    - file: helpdesk-3.svg
      alt: Quick Assist asking for a security code from the assistant, then asking whether to allow the helper to see your screen.
      legend:
        - The code connects the caller to your computer.
        - Choosing "Allow" shares your screen, and control is one more click.

clip:
  steps:
    - panels: [1]
      show: []
      caption: Your inbox suddenly fills with hundreds of sign-up emails.
      visual: An inbox showing 347 unread newsletter confirmations.
    - panels: [1]
      show: [flood]
      caption: The flood is deliberate. It's the setup for what comes next.
      visual: The whole inbox is outlined.
    - panels: [2]
      show: [external]
      caption: A Teams call from "IT Help Desk". Note the External label.
      visual: An incoming Teams call marked External.
    - panels: [2]
      show: [external, ask]
      caption: They offer to fix it if you open Quick Assist and enter their code.
      visual: The chat message asking for Quick Assist is outlined.
    - panels: [3]
      show: [code, allow]
      caption: The code and "Allow" hand over your screen. Control is one more click.
      visual: Quick Assist with the code field and Allow button outlined.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Threat actors misusing Quick Assist in social engineering attacks leading to ransomware
    url: https://www.microsoft.com/en-us/security/blog/2024/05/15/threat-actors-misusing-quick-assist-in-social-engineering-attacks-leading-to-ransomware/
    published: 2024-05-15
    note: Email bombing, then a call or Teams message from fake IT; Quick Assist; Black Basta ransomware.
  - publisher: Microsoft Security Blog
    title: "Help on the line: How a Microsoft Teams support call led to compromise"
    url: https://www.microsoft.com/en-us/security/blog/2026/03/16/help-on-the-line-how-a-microsoft-teams-support-call-led-to-compromise/
    published: 2026-03-16
    note: Two employees declined; a third granted Quick Assist access and entered credentials into a spoofed form.
  - publisher: Microsoft Security Blog
    title: "Impersonating IT support: how threat actors turn a remote session into enterprise-wide access"
    url: https://www.microsoft.com/en-us/security/blog/2026/09/02/impersonating-it-support-threat-actors-turn-remote-session-into-enterprise-wide-access/
    published: 2026-09-02
  - publisher: Microsoft Threat Intelligence and Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    url: https://www.microsoft.com/en-us/security/blog/2026/11/05/email-threat-landscape-q3-2026-trends-and-insights/
    published: 2026-11-05
    note: Malicious Teams call attempts, July to September 2026.
  - publisher: Microsoft Learn
    title: Use Quick Assist to help users
    url: https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist
    published: 2025-09-30
    note: Date shown is the last update. Describes the security code and the Allow prompts.
---

## What the reporting says

Microsoft reported in May 2024 that a group it tracks as Storm-1811 first flooded people's inboxes by signing their addresses up to large numbers of newsletters and services. Then someone called, posing as IT support, and offered to fix the problem. From late May 2024 the contact also came through Microsoft Teams, from attacker-created organizations with display names such as "Help Desk", "Help Desk IT", "Help Desk Support" and "IT Support". The victim pressed Ctrl + Windows + Q to start Quick Assist, entered the caller's security code, allowed screen sharing and then approved the caller's request for control. What followed included remote-access tools and, in several cases, Black Basta ransomware.

Microsoft's 2026 posts show the pattern continuing. In one engagement that began in November 2025, fake IT calls on Teams failed twice before a third employee granted access and typed credentials into a spoofed form. A September 2026 post describes external Teams chats and calls with pretexts such as "Spam Filter Update", where people clicked past the external-organization labels and the accept/block prompt before opening Quick Assist.

## How common is this?

- Microsoft's Q3 2026 email threat report counted about **141,000 malicious Teams call attempts** between July and September 2026, detected in Microsoft's own telemetry.
- The Q2 2026 edition (published 23 July 2026) said weekly Teams voice-phishing attempts had reached nearly ten times their mid-2025 level.

## For IT teams

Microsoft recommends limiting which external organizations can contact staff on Teams, blocking trial tenants, removing Quick Assist where it isn't needed (or replacing it with a managed tool such as Remote Help), and giving the help desk a way to identify itself that staff can check. Microsoft also states that it never makes unsolicited contact asking for access to your device.
