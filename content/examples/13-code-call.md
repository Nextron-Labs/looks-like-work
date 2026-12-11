---
id: code-call
order: 13
title: The IT call that asks for your code
summary: A caller from the "service desk" says they're moving you to new security settings and asks you to read out the code that just arrived.
group: sign-in
icon: phone-code
color: coral
channels: [phone, sms, teams]
roles: [everyone, it]
in_tour: false
reviewed: 2026-12-11

situation: |
  Your phone shows a text saying "Your sign-in code is 482913. Don't share it with anyone." Seconds later the "IT Service Desk" calls. They're moving everyone to new security settings and need you to read out the code so they can finish.

convincing:
  - The code really is from your company's sign-in system. The attacker triggered it with your password or a reset request.
  - The caller sounds like IT and uses the language of a real project.
  - Some versions send you to a page that looks like your company's own sign-in page instead.

request: Read out a one-time code, or approve a sign-in prompt you didn't start.

impact: |
  The code completes the attacker's sign-in or registers their phone as your second factor. Groups such as Scattered Spider have used this to get into companies and move on to data theft and ransomware.

do_now: Don't share the code. Hang up and call the service desk through the company directory.
carry_on: A real IT team never asks you to read out a code. If a security change is genuine, it will be announced and you'll do it yourself. Reject any sign-in prompt you didn't start.
if_you_acted: Call the service desk from the directory now. Say that you shared a code, when, and what the caller said. They can reset your sign-in and remove devices you didn't add.

illustration:
  caption: Based on the joint advisory on Scattered Spider (CISA, FBI and partners) and UK NCSC guidance from 2025. The number and code are invented.
  panels:
    - file: mfa-call-1.svg
      alt: A phone showing a text "Your sign-in code is 482913. Don't share it with anyone", and a call from "IT Service Desk" asking you to read the code out.
      legend:
        - A genuine code, triggered by the attacker.
        - The request is to read it out.

sources:
  - publisher: CISA, FBI and international partners
    title: Scattered Spider (AA23-320A)
    url: https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a
    published: 2023-11-16
    updated: 2025-07-29
  - publisher: UK National Cyber Security Centre
    title: Incidents impacting retailers – recommendations from the NCSC
    url: https://www.ncsc.gov.uk/blog-post/incidents-impacting-retailers
    published: 2025-05-04
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    url: https://cloud.google.com/blog/topics/threat-intelligence/unc6040-proactive-hardening-recommendations
    published: 2025-09-30
    updated: 2025-11-21
    note: Help-desk caller verification.
---

## What the reporting says

The joint advisory on Scattered Spider, first published by CISA and the FBI in November 2023 and revised in July 2025 with partners in Australia, Canada and the UK, describes the group posing "as company IT and/or helpdesk staff using phone calls or SMS messages" to get one-time codes, push employees into approving repeated MFA prompts, or move their phone number to a SIM the attackers control.

## The other side of the same call

The pattern also runs in reverse. Attackers call the **help desk**, pretending to be an employee who has lost their phone, and ask for a password reset or a new MFA device. After the 2025 attacks on UK retailers, the NCSC advised organizations to review how the help desk authenticates staff "before resetting passwords, especially those with escalated privileges". Mandiant recommends verifying every caller, for example with a video identity check, and calling back on the number on file.

**If you work on a help desk:** confirm identity through a separate, known channel before any reset, and treat urgency and seniority as reasons to slow down, not speed up.

## For IT teams

Phishing-resistant MFA (security keys or passkeys) means there's no code to read out. Until it is in place everywhere, tell staff plainly that IT will never ask for a code, and give the help desk a callback procedure that attackers can't talk their way past.
