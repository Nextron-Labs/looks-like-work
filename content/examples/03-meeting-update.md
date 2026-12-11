---
id: meeting-update
order: 3
title: The sales call that needs an update first
summary: A prospective buyer sends a new meeting link minutes before the call. The page says your Zoom app must be updated before you can join.
group: run
icon: video
color: violet
channels: [email, calendar, website, video-call]
roles: [sales, executives, customer-facing]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's 10:58. A prospective customer is waiting on Zoom. You've worked for weeks to get this buyer on a call. Two minutes before the start they send a replacement link, because theirs "isn't working". The page says your Zoom app is out of date and offers an update, with a countdown to the meeting.

convincing:
  - It comes out of a real conversation with a buyer you want to impress, at the moment you're least likely to stop.
  - The update window can be part of the web page, complete with an imitation browser window.
  - In one case the Swiss authorities described, the downloaded file carried a valid digital signature.
  - Variants claim your audio is broken and offer a "fix", sometimes during a call with a pre-recorded video of someone you know.

request: Download and run an "update" from the meeting page before joining.

impact: |
  The download installs remote-access software or malware instead of an update. Attackers can then watch your screen, take saved passwords and customer data, and use your laptop to reach the company network. In a case Arctic Wolf investigated, the whole sequence took under five minutes and the attacker kept access for 66 days.

do_now: Close the page, open Zoom yourself and ask the customer for the meeting ID.
carry_on: If you need an update, use your company's software portal or contact IT. The customer can wait two minutes.
if_you_acted: Tell IT straight away that you ran an update from a meeting page, with the time and the laptop you used. Leave the laptop switched on and follow their instructions.

tour:
  when: Tuesday 10:58
  who: Sales
  question: The buyer is waiting. What do you do?
  choices:
    - text: Click Update now. It only takes a moment, and it's for Zoom.
      verdict: risky
      why: The update comes from the page, not from Zoom. Updates arrive through the app itself or your company's software portal, never from a meeting link.
    - text: Join from your phone instead and install the update there.
      verdict: partly
      why: Better than your laptop, but it's still an unknown installer, and your phone holds your mail and your authenticator. Join from an app you already have.
    - text: Close the page, open Zoom yourself and ask for the meeting ID.
      verdict: safe
      why: You still make the call, two minutes later. A genuine buyer won't mind, and an attacker has nothing to work with.

handout_card:
  position: 2
  title: A meeting link needs an update
  who: Sales, executives, anyone who meets externally
  cue: a meeting page that says your app is out of date
  request: Install this update to join the call.
  response: Close it. Join from the installed app with the meeting ID.

illustration:
  caption: Based on cases reported by the Swiss Federal Office for Cybersecurity (June 2026) and Arctic Wolf (April 2026), moved into a sales setting. Names and addresses are invented.
  panels:
    - file: meeting-update-1.svg
      alt: An email from "Jordan Reyes, Head of Procurement, Northwind Logistics" saying their Zoom link doesn't work, with a replacement link for the 11:00 call.
      legend:
        - A replacement link, sent minutes before the call.
    - file: meeting-update-2.svg
      alt: A browser page showing "Launching meeting" and a window titled "Update required" saying "Your Zoom client is out of date", with a countdown and an Update now button.
      legend:
        - The update window is part of the web page. Zoom isn't involved.
        - A countdown to stop you from thinking.

clip:
  steps:
    - panels: [1]
      show: []
      caption: 10:58. A buyer you've chased for weeks sends a replacement link for the 11:00 call.
      visual: An email with a new meeting link.
    - panels: [1]
      show: [link]
      caption: The new link opens a page you've never seen before.
      visual: The link is outlined in red.
    - panels: [2]
      show: []
      caption: The page says your Zoom app is out of date.
      visual: A meeting page with an "Update required" window.
    - panels: [2]
      show: [popup, timer]
      caption: The update window and the countdown are part of the page. Zoom isn't involved.
      visual: The update window and the countdown are outlined.
    - panels: [2]
      show: [popup]
      caption: The download is remote-access software or malware, sometimes with a valid signature.
      visual: The update window stays outlined.

sources:
  - publisher: Swiss Federal Office for Cybersecurity (BACS)
    title: "Week 26: When updates become traps – Malware spreads through fake Zoom invitations"
    url: https://www.bacs.admin.ch/en/26w26-en
    published: 2026-06-30
    note: Two cases. A person advertising a property was contacted by a supposed interested party who sent a replacement link; separately, an invitation reached a work inbox. Both led to a fake update, one with a valid signature.
  - publisher: Arctic Wolf
    title: BlueNoroff Uses ClickFix, Fileless PowerShell, and AI-Generated Fake Zoom Meetings to Target Web3 Sector
    url: https://arcticwolf.com/resources/blog/bluenoroff-uses-clickfix-fileless-powershell-and-ai-generated-zoom-meetings-to-target-web3-sector/
    published: 2026-04-27
    note: A business contact's calendar invitation, a look-alike Zoom link, broken audio and an "Update Now" prompt seconds after joining.
  - publisher: US Department of Justice
    title: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency
    url: https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency
    published: 2026-11-12
    note: The "FaceStealer" scheme. Invitations from hijacked accounts of people the target knows, a pre-recorded video, and a "fix" for audio problems.
---

## How we built this scenario

The Swiss Federal Office for Cybersecurity (BACS, formerly the NCSC) described two cases in its weekly review of 30 June 2026. In the first, a person advertising a property was contacted by a supposed interested party who suggested a Zoom call, then sent a replacement link when the original "didn't work". The link opened a copy of the Zoom site where a pop-up "called for an urgent update". The pop-up was a fake browser window built into the page, with an imitation address bar. In the second case a meeting invitation arrived in a work inbox, and the "update" file carried a valid digital signature. BACS advises joining meetings from the app you already have and getting updates only through the installed app or the official website.

We moved the first case into a sales setting because the employee's decision is the same: a contact you want to please, a last-minute link, and a demand to install something.

## Related cases

- **Arctic Wolf (April 2026):** a North American company received a calendar invitation from someone posing as the head of legal at a consulting firm. The meeting link was switched to a look-alike Zoom domain. The audio "failed", and eight seconds after joining, a "Zoom SDK deprecated" overlay offered *Update Now*. The sequence completed in under five minutes and the attacker kept access for 66 days. Arctic Wolf's analysis of the attacker's hosting found more than 80 look-alike Zoom and Teams domains registered between late 2025 and March 2026.
- **US Department of Justice and FBI (November 2026):** in the "FaceStealer" scheme, invitations came from hijacked accounts of people the target knew, a pre-recorded video played during the call, and the target was told they couldn't be heard and offered a "fix" that installed malware. The FBI put the theft at more than US$400 million over 18 months, mostly from cryptocurrency and Web3 targets.

## Why the advice works

Joining from the app you already have takes the attacker's page out of the picture entirely. Updates come from the app or your company's software portal, so a meeting page never needs to offer one. The two-minute delay is real but small, and a genuine buyer will wait.
