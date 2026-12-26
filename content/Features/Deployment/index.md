---
title: Deployment
weight: 8
seoTitle: "Export Standalone Windows Apps & Commercial Deployment | vvvv"
seoHeadline: "Standalone App Export & Production Deployment"
description: "Export vvvv projects as standalone Windows desktop or console apps (plus Linux and macOS console apps), automate builds via CLI, ship on Steam or Microsoft Store, or run live on premise."
lead: "Ship your projects as standalone apps, automate builds in CI/CD, distribute via Steam or Microsoft Store, or run live editable vvvv instances on premise."
ogImage: "img/og-features-deployment.png"
ogImageAlt: "vvvv Standalone App Deployment (We Live in an Ocean of Air / Marshmallow Laser Feast)"
showcase:
  - "51_Zukunft-der-Energie"
  - "33_HOUSE OF SILHOUETTE"
  - "31_Nexus"
faq:
  - question: "Does vvvv run on macOS or Linux?"
    answer: "The vvvv editor does not have a native macOS version, though on Apple silicon Macs you can run the Windows Arm build via Parallels (see [Running vvvv on a Mac](https://thegraybook.vvvv.org/reference/best-practice/vvvv-on-mac.html)). For deployment, vvvv 7.x and later support exporting standalone **Windows** desktop and console apps as well as **Linux and macOS** console apps."
  - question: "What is the difference between exporting an app and using a Device License?"
    answer: "[Exporting](https://thegraybook.vvvv.org/reference/hde/exporting.html) produces a standalone app you can distribute to clients or stores like Steam and Microsoft Store, and is included with a commercial **Developer License**. Running vvvv itself on the target PC keeps the patch live-editable on premise and requires a **Device License** per running instance."
  - question: "Can vvvv app builds be automated without opening the editor?"
    answer: "Yes. vvvv includes a [commandline compiler](https://thegraybook.vvvv.org/reference/hde/exporting.html#the-commandline-compiler) so you can automate exports as part of your CI/CD build pipeline."
---
For deployment, vvvv offers full flexibility. Whether you prefer to ship your code as an app or rather have vvvv itself running on premise, it is up to you to decide. 

![We Live in an Ocean of Air](OceanOfAir-MLF-2.png "Marshmallow Laser Feast")

### Export
The first option is to [export the program](https://thegraybook.vvvv.org/reference/hde/exporting.html) to run it as normal app (*). It can be wrapped in an installer and handed to clients who don't have to know anything about vvvv in order to run it. 

Like this, apps created with vvvv can also be shared via online stores like:

<div class="logos">
    <a href="https://store.steampowered.com/" target="_blank" title="Steam Store"><img class="mr-2" src="/features/deployment/logos/steam-store.png" alt="Steam Store"/>Steam Store</a>
    <a href="https://apps.microsoft.com/home" target="_blank" title="Microsoft Store"><img class="mr-2" src="/features/deployment/logos/ms-store.png" alt="Microsoft Store"/>Microsoft Store</a>
</div>

<!--more-->

There is also a [commandline compiler](https://thegraybook.vvvv.org/reference/hde/exporting.html#the-commandline-compiler) that allows for automating builds without having to open vvvv. 

This form of deployment is included with any commercial [Developer License](https://store.vvvv.org/). 

<small>
(*) As of vvvv 7.x the following exports are supported:<br>
- Windows: Desktop and Console apps<br>
- Linux, MacOS: Console apps<br>
</small>

### Device License

The alternative to an export is simply running vvvv on the target PC. Like this, a program stays fully inspectable and editable while running. 

This form of deployment requires a [Device License](https://store.vvvv.org/) per instance of vvvv running.