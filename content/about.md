This guide helps people outside IT recognize phishing that looks like ordinary work: a shared file, a meeting link, a coding test, a call from "IT", a supplier's new bank details. Each example starts from a situation you'd recognize, explains why it's convincing, and gives one thing to do when you're in a hurry, plus a safe way to finish what you were doing.

## How the examples were chosen

We started with what's common. Microsoft's report on email threats from July to September 2026 sets the baseline for email, and the other reports below fill in calls, texts and payments. Then we kept a few targeted cases, such as the recruiter's coding test, the deepfake video call and the connected CRM app, because each one teaches a decision the common cases don't.

Examples are grouped by the **decision** you face, not by the technology: before you sign in or enter a code, before you run or install something, before you let someone in, and before money moves. How the attack **arrives** (email, Teams, phone, text) and **who it's most often aimed at** are tagged separately, because the same decision turns up in different places.

Every example links to the original reporting, with its publication date and the date we last reviewed the entry. Where we adapted a case, we say so. For example, the meeting-update scenario moves a case reported by the Swiss Federal Office for Cybersecurity, in which a supposed buyer sent a replacement meeting link, into a sales setting. We found no primary report of that exact sales situation, and the decision the employee faces is the same.

## What's common right now

Each figure below says who measured it, what they counted, and when. These numbers count different things, so they can't be added together or compared directly.

- **Email phishing volume (Microsoft, published 5 November 2026).** Microsoft Defender detected about 7.3 billion email phishing threats from July to September 2026. In 94–96% of attacks that carried a link or file, the goal was a phishing site or a fake sign-in page. In September, 3.1 million attacks put a "human check" (CAPTCHA) in front of the fake page, and Microsoft counted about 141,000 malicious Teams call attempts over the quarter. These are detections. They don't show how many messages were opened or how many accounts were taken over.
- **"Human check" pages (Microsoft Digital Defense Report, October 2025).** In notifications sent by Microsoft's Defender Experts service from July 2024 to June 2025, ClickFix (fake checks that tell you to paste a command) was the most common way attackers first got in, at 47%, ahead of phishing at 35%.
- **Business email compromise losses (FBI IC3, published April 2026).** In 2025 the FBI's Internet Crime Complaint Center received 24,768 business email compromise complaints, with reported losses of about US$3.05 billion, up from 21,442 complaints and US$2.77 billion in 2024. Its Recovery Asset Team handled about 3,900 incidents in 2025 involving about US$1.16 billion and froze about US$679 million. Reporting quickly matters.
- **Gift cards in business email compromise (APWG, published 7 December 2026).** In attacks observed by Fortra, an APWG data contributor, from July to September 2026, gift cards were requested in 55% of business email compromise cases and wire transfers in 16%. APWG counted 1,241,471 unique phishing websites in the same quarter.
- **Delivery texts (US FTC, published 14 April 2025).** Fake package-delivery problems were the most reported text scam of 2024, based on FTC staff hand-coding a random sample of 1,000 text-fraud reports. Reported losses to all text scams in 2024 were US$470 million.
- **How many organizations are hit (UK government, published 30 April 2026).** In the UK Cyber Security Breaches Survey 2025/2026, 43% of businesses reported a breach or attack in the previous 12 months. Phishing was by far the most common type: 38% of all businesses, or 88% of those that reported one.
- **Breaches involving people (Verizon DBIR, published 19 May 2026).** In breaches in Verizon's 2026 dataset, which covers roughly November 2024 to October 2025, a person was involved (by being tricked, making a mistake or misusing access) in 62%. Social engineering was the main pattern in 16%.

## About the pictures and clips

Every screen in this guide is an **original reconstruction**, drawn to show the idea, not a screenshot of a real attack. Names, companies, addresses, phone numbers, codes and QR codes are invented and don't work. Domains end in `.example`, which can never be registered. Commands are written in a safe form that won't run if pasted. Real product names such as Microsoft Teams, Zoom or Salesforce are used only to describe what employees see. This guide isn't affiliated with those companies, and their logos are left out on purpose.

The tour never asks you to type a password, a code or anything else. Sign-in and approval screens are always pictures.

The short clips are made from the same pictures. They're silent, the captions are part of the picture, and each one has a text version underneath.

## Keeping it current

Each example shows the date it was last reviewed. Links were last checked on 11 December 2026. This edition is for 2027. If something here is out of date, or you've seen a version of these attacks worth adding, tell the team that maintains this guide.

## Using it in your own organization

The guide is open source under the MIT license, and its fonts (Atkinson Hyperlegible Next and Mono) are under the SIL Open Font License. To use it elsewhere, fork the repository, set your reporting contact in `config.yaml`, and rebuild. The README explains how, and how to add or update an example.
