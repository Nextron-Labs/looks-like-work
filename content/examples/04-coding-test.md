---
id: coding-test
order: 4
title: The take-home test that runs on your laptop
summary: A recruiter sends a developer a project to clone and run as a coding assessment. Running it, or trusting its folder in the editor, runs their code on your work laptop.
group: run
icon: code
color: amber
channels: [linkedin, email, code-repo]
roles: [engineering]
in_tour: true
reviewed: 2026-12-11

situation: |
  It's Wednesday, 16:20. A recruiter from a fast-growing trading firm has been talking to you for two weeks. After a friendly first interview, they send a take-home assessment: clone a repository, run `npm install && npm test`, and send the output by Friday. You open it in VS Code on your work laptop, and the editor asks whether you trust the authors of the files in this folder.

convincing:
  - The hiring process feels real, with a recruiter, technical conversations, an assignment and follow-ups.
  - Running a project is exactly what a coding test asks you to do.
  - The harmful part hides where reviewers rarely look, such as a `.vscode/tasks.json` set to run when the folder opens, a minified library, or a setup script.
  - A developer's laptop holds what attackers want, including source code access, cloud keys, `.env` files, password manager data and crypto wallets.

request: Clone an unknown project and run it, or trust its folder in your editor, on your work laptop.

impact: |
  Trusting the folder or running the project starts a backdoor. Microsoft names OtterCookie, InvisibleFerret and BeaverTail among the malware used. It steals `.env` files, keys and saved passwords, logs keystrokes, takes screenshots and stays on the machine. From a developer's laptop, attackers can reach source code, build systems and cloud accounts.

do_now: Leave the project unopened on the work laptop. Ask the recruiter for a walkthrough, or use an isolated environment approved for external code.
carry_on: Reading code in the browser is fine; running it is the risk. A genuine employer will accept a screen-shared walkthrough or another format. Tell IT or security about the approach either way, because colleagues may be getting the same messages.
if_you_acted: Tell IT or security now, with the repository you opened and when, and follow their instructions about disconnecting. Assume that keys, tokens and passwords on that laptop need to be changed.

tour:
  when: Wednesday 16:20
  who: Engineering
  question: VS Code is asking whether to trust the folder. What do you do?
  choices:
    - text: Trust it and run the tests. It's a job application, not a phishing email.
      verdict: risky
      why: Trusting the folder can be enough, because a task set to run on folder open starts straight away. The job conversation was the lure.
    - text: Open it in Restricted Mode, read the code, then decide.
      verdict: partly
      why: Restricted Mode helps, and reading is safer than running. But you're still handling attacker code on a machine with company access, and the test will eventually ask you to run it.
    - text: Keep it off the work laptop. Ask for a walkthrough, or use an approved isolated environment.
      verdict: safe
      why: Your work laptop is the prize. A disposable environment or a live walkthrough lets you show your skills without handing over company access.

handout_card:
  position: 3
  title: A coding test to run
  who: Developers and engineers
  cue: a recruiter's project to clone and run, or a "trust this folder?" prompt
  request: Run the project and send us the output.
  response: Keep it off your work laptop. Ask for a walkthrough or use an approved isolated setup.

illustration:
  caption: Based on Microsoft's reporting on Contagious Interview (March 2026) and malicious assessment repositories (February 2026). Names and addresses are invented.
  panels:
    - file: coding-test-1.svg
      alt: A message from "Maya Lindqvist, Talent Partner at Helix Quant" asking to clone a repository and run "npm install && npm test".
      legend:
        - The request is to run their project on your machine.
        - A believable recruiter and a multi-stage hiring process.
    - file: coding-test-2.svg
      alt: A code editor showing a tasks.json file with "runOn" set to "folderOpen", and a dialog asking "Do you trust the authors of the files in this folder?"
      legend:
        - A task set to run as soon as the folder opens.
        - One click on "trust" can be enough to run it.

clip:
  steps:
    - panels: [1]
      show: [process]
      caption: A recruiter has interviewed you. Now they send a take-home test.
      visual: A recruiter's message with a repository link.
    - panels: [1]
      show: [run]
      caption: The test asks you to clone their project and *run it* on your machine.
      visual: The command "npm install && npm test" is outlined.
    - panels: [2]
      show: []
      caption: You open it in your editor. It asks whether you trust the authors.
      visual: A code editor with a trust dialog.
    - panels: [2]
      show: [task]
      caption: Inside is a task set to run as soon as the folder opens.
      visual: The line "runOn" "folderOpen" is outlined.
    - panels: [2]
      show: [task, trust]
      caption: Trust it, and their code runs on your work laptop, with your keys and your access.
      visual: The trust button is outlined.

sources:
  - publisher: Microsoft Defender Experts and Microsoft Defender Security Research Team
    title: "Contagious Interview: Malware delivered through fake developer job interviews"
    url: https://www.microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews/
    published: 2026-03-11
    note: Staged hiring process, repositories on GitHub, GitLab and Bitbucket, and a prompt to trust the repository author in VS Code. Active since at least December 2022.
  - publisher: Microsoft Security Blog
    title: Developer-targeting campaign using malicious Next.js repositories
    url: https://www.microsoft.com/en-us/security/blog/2026/02/24/c2-developer-targeting-campaign/
    published: 2026-02-24
    note: A recruiting-themed technical assessment; execution through tasks.json on folder open, npm run dev, or server start-up.
  - publisher: Jamf Threat Labs
    title: Threat Actors Expand Abuse of Microsoft Visual Studio Code
    url: https://www.jamf.com/blog/threat-actors-expand-abuse-of-visual-studio-code/
    published: 2026-01-20
    note: Trusting a repository makes VS Code run its tasks, which download a backdoor on macOS.
  - publisher: Visual Studio Code
    title: Release notes for version 1.109 (automatic tasks disabled by default)
    url: https://code.visualstudio.com/updates/v1_109
    published: 2026-02-04
---

## What the reporting says

Microsoft's March 2026 write-up describes a staged hiring process: a recruiter approach, technical discussions, an assignment, then follow-ups. The recruiters "pose as recruiters from cryptocurrency trading firms or AI-based solution providers". Developers are asked to clone and run a package or repository hosted on GitHub, GitLab or Bitbucket. In Visual Studio Code, victims are prompted to trust the repository's author. Once trusted, the editor runs the repository's task configuration, which fetches a backdoor. Microsoft has tracked the campaign since at least December 2022, against developers at enterprise solution providers and media and communications firms.

The malware Microsoft names includes OtterCookie (the most common), InvisibleFerret, BeaverTail and FlexibleFerret. It steals `.env` files, wallet seed phrases, password manager files and keys, logs keystrokes, takes screenshots and watches the clipboard. One variant uses a fake interview site with an "error" and asks the candidate to paste a command to fix it, which is the [ClickFix](../clickfix/index.html) pattern.

A separate Microsoft post from February 2026 shows the same lure with three triggers: a `.vscode/tasks.json` entry with `runOn: "folderOpen"`, a modified library that runs on `npm run dev`, and code that runs when the server starts. Jamf Threat Labs reported the same VS Code technique on macOS in January 2026.

## What has changed in the tools

VS Code 1.109 (February 2026) switched automatic tasks off by default. That narrows one route, but older versions, changed settings and the plain instruction to run `npm install` or the tests still execute the project's code. The safe default for employees is the same: external code doesn't run on the work laptop.

## For engineering leads

Microsoft's advice is to use a disposable, isolated environment for coding tests and not to use "a primary corporate workstation that has access to production credentials". Offer staff a sanctioned way to do this (a throwaway virtual machine or cloud workspace with no company credentials), and make it normal to decline running external code on work machines. Red flags Microsoft lists include short links, newly created repositories or accounts, and requests to trust unknown authors or disable security tools.
