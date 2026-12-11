---
id: crm-app
order: 7
title: The IT call that asks you to connect an app
summary: A caller from "IT" walks you to a genuine Salesforce page to type in a code and click Allow. You've just given their app access to company data.
group: access
icon: app
color: olive
channels: [phone]
roles: [crm-users, customer-facing, sales]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Thursday, 15:30. Someone from "IT Support" calls about a sync problem with Salesforce. They're friendly and know your name and team. They ask you to open the Salesforce connect page, type in the eight-digit code they read out, then click **Allow**. The page is the real Salesforce site.

convincing:
  - Everything you touch is genuine, from the Salesforce address to the page and the Allow button.
  - IT asking you to fix something together is normal, and the caller may know internal names and tools.
  - The app has a harmless name. Google saw one called "My Ticket Portal".
  - You never type a password into anything suspicious.

request: Enter a connection code on Salesforce's page and allow an app access to your data.

impact: |
  The app is a modified data-export tool. Once approved, it can pull customer records out of Salesforce using your access, and the attackers move on to other systems. Months later, the company receives an extortion demand. Google reported this pattern in 2025 and said one of its own Salesforce instances was affected.

do_now: Decline the request and verify it with your Salesforce administrator through your usual channel.
carry_on: If there really is a sync problem, your administrator or the help desk can fix it from their side. Report the call, with the number and name the caller used.
if_you_acted: Tell IT and your Salesforce administrator now which app you approved, when, and from which account. They can revoke the app and check what was exported.

tour:
  when: Thursday 15:30
  who: Anyone with Salesforce access
  question: The caller is reading out the code. What do you do?
  choices:
    - text: Type the code and click Allow. It's the real Salesforce site.
      verdict: risky
      why: The site is real, but the app is theirs. Allowing it gives their tool your access to company data, without needing your password again.
    - text: Ask for the caller's name and team, then go ahead.
      verdict: partly
      why: Callers come prepared with names and internal details. A name doesn't make the request safe. Check through a channel you choose.
    - text: Decline, hang up and check with your Salesforce administrator yourself.
      verdict: safe
      why: Connecting an app is your administrator's decision, not something to do on an incoming call. They can tell you in a minute whether it's real.

illustration:
  caption: Based on Google Threat Intelligence Group's reporting on voice phishing and Salesforce data theft (June 2025). The caller, number and code are invented.
  panels:
    - file: crm-app-1.svg
      alt: A phone call from "IT Support" with the caller saying they're fixing a Salesforce sync problem and asking you to open the connect page and type in a code.
      legend:
        - A caller who says they're from IT.
        - The request is to open the connect page and type in their code.
    - file: crm-app-2.svg
      alt: A Salesforce page titled "Connect an app" with an eight-digit code entered, then "Allow access? My Ticket Portal will be able to access and manage your data and perform requests at any time", with Deny and Allow buttons.
      legend:
        - The genuine Salesforce address.
        - Choosing "Allow" gives their app ongoing access to your data.

clip:
  steps:
    - panels: [1]
      zoom: [10, 40, 300, 330]
      show: [caller]
      caption: A call from "IT Support" about a Salesforce sync problem.
      visual: An incoming phone call from IT Support.
    - panels: [1]
      zoom: [10, 40, 300, 330]
      show: [ask]
      caption: They ask you to open the connect page and type in a code they read out.
      visual: The caller's request is outlined.
    - panels: [2]
      show: [genuine]
      caption: The page is genuine Salesforce. Nothing looks wrong.
      visual: The Salesforce connect page with the address bar outlined.
    - panels: [2]
      show: [genuine, access]
      caption: The code and "Allow" connect *their* app to your account.
      visual: The Allow access section is outlined.
    - panels: [1, 2]
      show: [ask, access]
      caption: Their tool can now export customer data with your access. Extortion often follows.
      visual: The call and the page side by side.

sources:
  - publisher: Google Threat Intelligence Group
    title: "The Cost of a Call: From Voice Phishing to Data Extortion"
    url: https://cloud.google.com/blog/topics/threat-intelligence/voice-phishing-data-extortion
    published: 2025-06-04
    updated: 2025-08-08
    note: A caller posing as IT support guides the employee to approve a modified Data Loader app; data theft and later extortion.
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    url: https://cloud.google.com/blog/topics/threat-intelligence/unc6040-proactive-hardening-recommendations
    published: 2025-09-30
    updated: 2025-11-21
    note: Help-desk verification and Salesforce settings for administrators.
  - publisher: Salesforce
    title: Protect Your Salesforce Environment from Social Engineering Threats
    url: https://www.salesforce.com/blog/protect-against-social-engineering/
    published: 2025-03-12
    updated: 2025-03-14
---

## What the reporting says

Google Threat Intelligence Group (GTIG) reported in June 2025 that a group it tracks as UNC6040 called employees while posing as IT support. The caller guided the employee to Salesforce's connected-app setup page and had them enter a connection code. This approved a modified version of Salesforce's Data Loader, in some cases named "My Ticket Portal". The callers also used a phishing page imitating the company's sign-in provider and asked for passwords and MFA codes. Targets were often employees in English-speaking branches of multinational companies.

Data was exported soon after. In one case the attacker got about 10% of the data before being detected. Months later a different group, which GTIG tracks as UNC6240 and which claimed to be "ShinyHunters", demanded payment in bitcoin within 72 hours. In an August 2025 update GTIG said one of Google's own Salesforce instances had been affected in June 2025. GTIG said no Salesforce vulnerability was involved in any case it observed. The attackers relied entirely on the employee's approval.

Not to be confused with: the theft of OAuth tokens from the Salesloft Drift integration in August 2025, which also hit Salesforce data but needed no employee action.

## For Salesforce administrators

Mandiant's recommendations include denying connected apps by default through API Access Control, removing the "API Enabled" permission from profiles that don't need it, restricting who can manage connected apps, and enforcing login IP ranges on every request. For the help desk, Mandiant recommends verifying callers, calling back on the number on file, and, for calls claiming to be from a vendor, hanging up and contacting the vendor's account manager.

## Why the advice works

Connecting a new app to a business system is an administrator's job. Turning the request back to the administrator, through a channel you choose, removes the caller from the process.
