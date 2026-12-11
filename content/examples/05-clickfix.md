---
id: clickfix
order: 5
title: The "verify you're human" box that wants a command
summary: A familiar-looking human check asks you to press Windows + R, paste and press Enter. That runs a command the page copied for you.
group: run
icon: checkbox
color: pink
channels: [website, search-ad, email]
roles: [everyone]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Wednesday, 12:30. You're registering for an industry conference in January. Before the form loads, a "Verify you are human" box appears. You tick it, and it shows three steps: press Windows + R, press Ctrl + V, press Enter.

convincing:
  - Human checks are everywhere, so one more doesn't stand out.
  - The site may be genuine but compromised, or reached through an ad, a search result or an email.
  - The steps are only key presses. It doesn't feel like installing anything.
  - After pasting, the visible text is a harmless line such as "I am not a robot". The command itself sits before it, out of view.

request: Open the Run box (or Terminal), paste what the page copied to your clipboard, and press Enter.

impact: |
  You run the attacker's command yourself, which gets around many protections. Microsoft has seen it install password stealers such as Lumma Stealer and remote-access tools. On a Mac, the same trick asks you to paste into Terminal, then asks for your password, and installs a stealer.

do_now: Close the page. A human check has no reason to ask you to run a command on your computer.
carry_on: Register from the organizer's site in a fresh tab, or ask them for another way to sign up. If a site you need keeps showing this, tell IT so they can check and block it.
if_you_acted: Tell IT immediately that you ran a command from a web page, and when. Don't type passwords on that computer until IT has checked it.

tour:
  when: Wednesday 12:30
  who: Everyone
  question: The steps are on screen. What do you do?
  choices:
    - text: Follow the three steps. It's only a check.
      verdict: risky
      why: The page put a command on your clipboard. Windows + R opens the Run box, Ctrl + V pastes the command, and Enter runs it. You'd be installing the attacker's software yourself.
    - text: Do the first two steps to see what gets pasted, then decide.
      verdict: partly
      why: Then the command is one key press from running. If you're curious, send IT the page address instead of staging the attack yourself.
    - text: Close the page. Human checks never ask you to run anything.
      verdict: safe
      why: Real checks happen inside the page. Find the registration another way, and tell IT if a site you need shows this.

handout_card:
  position: 4
  title: A human check wants key presses
  who: Everyone
  cue: a "verify you are human" box with keyboard steps
  request: Press Windows + R, then Ctrl + V, then Enter.
  response: Close the page. A human check never needs you to run anything.

illustration:
  caption: Based on the ClickFix technique Microsoft analyzed in August 2025. The site, the ID and the command are invented, and the command is deliberately broken so it can't run.
  panels:
    - file: clickfix-1.svg
      alt: A conference registration page covered by a box titled "Verify you are human" with three steps, press Windows + R, press Ctrl + V, press Enter.
      legend:
        - Three key presses that open the Run box, paste a command and run it.
    - file: clickfix-2.svg
      alt: The Windows Run box after pasting, showing only "I am not a robot, Verification ID 4182". A note reveals the hidden command before it.
      legend:
        - What you see after pasting is a harmless-looking line.
        - What's actually there is a command that downloads and runs software (broken on purpose here).

clip:
  steps:
    - panels: [1]
      show: []
      caption: A "Verify you are human" box appears on a site you were using.
      visual: A registration page with a human-check box.
    - panels: [1]
      show: [steps]
      caption: "It gives three steps: Windows + R, Ctrl + V, Enter."
      visual: The three steps are outlined.
    - panels: [2]
      show: [visible]
      caption: Windows + R opens the Run box. Ctrl + V pastes text the page copied for you.
      visual: The Run box showing "I am not a robot".
    - panels: [2]
      show: [visible, hidden]
      caption: Out of view sits a command that downloads and runs the attacker's software.
      visual: A note reveals the hidden command.
    - panels: [1]
      show: [steps]
      caption: Enter would run it. A real human check never needs your keyboard outside the page.
      visual: Back to the human-check box.

sources:
  - publisher: Microsoft Threat Intelligence and Microsoft Defender Experts
    title: "Think before you Click(Fix): Analyzing the ClickFix social engineering technique"
    url: https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/
    published: 2025-08-21
    note: Fake CAPTCHA and error pages, delivery through email, ads and compromised sites, and payloads including Lumma Stealer.
  - publisher: Microsoft
    title: Microsoft Digital Defense Report 2025
    url: https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Microsoft-Digital-Defense-Report-2025.pdf
    published: 2025-10
    note: Section "The rise of ClickFix".
  - publisher: Microsoft Threat Intelligence
    title: "From open lures to cloaked gates: How a macOS ClickFix campaign learned to hide"
    url: https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/
    published: 2026-08-05
    note: The macOS version, pasting a command into Terminal.
  - publisher: Microsoft Threat Intelligence
    title: New ClickFix variant "CrashFix" deploying Python Remote Access Trojan
    url: https://www.microsoft.com/en-us/security/blog/2026/02/05/clickfix-variant-crashfix-deploying-python-rat-trojan/
    published: 2026-02-05
  - publisher: mr.d0x (security researcher)
    title: FileFix – A ClickFix Alternative
    url: https://mrd0x.com/filefix-clickfix-alternative/
    published: 2025-06-23
    note: The File Explorer address-bar variant.
---

## What the reporting says

Microsoft's August 2025 analysis describes fake CAPTCHA, reCAPTCHA and Cloudflare Turnstile boxes, "Verification ID" text, error pages with a "How to fix" button, and fake Discord verification pages. Clicking copies a command to the clipboard in the background. The visitor is then told to paste and run it in the Windows Run dialog, Windows Terminal or PowerShell. Microsoft first saw the technique in phishing email from March 2024; since then it has arrived through malicious ads on free movie sites, compromised legitimate websites, and pages impersonating well-known brands. Payloads include Lumma Stealer, which Microsoft calls the most prolific, as well as XWorm, AsyncRAT, NetSupport and, on macOS, Atomic macOS Stealer. Ready-made "ClickFix builders" have been sold to criminals for US$200 to 1,500 a month.

## How common is this?

- In the **Microsoft Digital Defense Report 2025**, a chart of initial access methods seen in Microsoft Defender Experts notifications puts **ClickFix at 47%**, ahead of phishing at 35%. The report covers July 2024 to June 2025. It counts what Microsoft's managed detection service was notified about, not all attacks everywhere.
- Microsoft's August 2025 post describes campaigns "targeting thousands of enterprise and end-user devices globally every day".
- Microsoft's Q3 2026 email report counted **3.1 million CAPTCHA-gated email attacks in September 2026**, where a fake human check sits in front of a phishing page. That's a related use of the same familiar box.

## Variations that need the same decision

- **FileFix:** a fake "shared file" page tells you to copy a "file path", open File Explorer, click the address bar and paste it.
- **macOS:** a fake download page with a copy button tells you to paste a command into Terminal, then asks for your Mac password. Microsoft notes that macOS 26.4 and later can show a "Possible malware, Paste blocked" warning in Terminal.
- **CrashFix:** an ad for a browser extension leads to a fake extension that crashes the browser, then shows a "fix" to run.
- **Fake interview sites** for developers show an "error" and ask the candidate to paste a fix (see [the take-home test](../coding-test/index.html)).

## For IT teams

Microsoft suggests disabling the Run dialog through policy where people don't need it, turning on Windows Terminal's multi-line paste warning, and using PowerShell logging, SmartScreen and network protection.
