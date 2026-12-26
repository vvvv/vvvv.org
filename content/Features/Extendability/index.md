---
title: Extendability
weight: 7
seoTitle: "Extendable Visual Programming: Custom C# Nodes, .NET & NuGet Packs | vvvv"
seoHeadline: "Extendability: Custom C# Nodes, .NET Libraries & Editor Extensions"
description: "Extend vvvv with reusable visual packs, pure C# or F# nodes without wrapper boilerplate, any NuGet/.NET library, and custom HDE editor extensions."
lead: "Keep your setup lean and extend vvvv whenever you need—from reusable visual node packs to pure C#/F# libraries and custom editor tools."
ogImage: "img/og-features-extendability.png"
ogImageAlt: "vvvv Extendability with C#, .NET & NuGet (Polytopes 2025 / ExperiensS x 665.99)"
packCategories:
  - name: "Bindings"
    url: "/packs/?c=Bindings"
    description: "Protocol bindings and bi-directional bridges for Public Channels"
  - name: "Machine Learning"
    url: "/packs/?c=Machine%20Learning"
    description: "ONNX inference, AI models, and neural network integrations in .NET"
  - name: "Computer Vision"
    url: "/packs/?c=Computer%20Vision"
    description: "OpenCV image processing, tracking, calibration, and camera pipelines"
showcase:
  - "43_Museumofchange"
  - "39_City in the Cloud"
  - "56_bruell-Kuwait-ExpoOsaka"
faq:
  - question: "Do I need proprietary boilerplate code to write custom nodes?"
    answer: "No. Standard [C#](https://thegraybook.vvvv.org/reference/extending/writing-nodes.html) or F# methods are exposed directly as nodes in VL with no plugin-wrapping boilerplate, making custom nodes fast to write and maintain."
  - question: "How do I share custom node libraries across projects or teams?"
    answer: "You can group visual patches or C#/F# code into [reusable packs](https://thegraybook.vvvv.org/reference/extending/creating.html) and publish them on [nuget.org](https://www.nuget.org/), making them installable in one click via vvvv's [built-in package manager](https://thegraybook.vvvv.org/reference/hde/packman.html)."
  - question: "Can I extend the vvvv editor itself?"
    answer: "Yes. [Editor extensions](https://thegraybook.vvvv.org/reference/extending/editor-extensions.html) let you add custom windows, inspectors, and workflow tools directly to the vvvv HDE. Browse existing ones on the [Extensions page](/extensions/)."
---
vvvv is not a monolithic software. Its core is rather slim with many [optional packs](https://vvvv.org/packs) to augment its functionality. 

<div class="logos justified">
    <a href="https://thegraybook.vvvv.org/reference/extending/writing-nodes.html" target="_blank" title="Writing nodes using C#"><img src="/features/extendability/logos/csharp.png" alt="C#"/></a>
    <a href="https://thegraybook.vvvv.org/reference/extending/using-net-libraries.html" target="_blank" title="Using .NET Libraries"><img src="/features/extendability/logos/dotnet.png" alt=".NET"/></a>
    <a href="https://www.nuget.org/packages?q=tag%3Avl&prerel=true" target="_blank" title="Nuget"><img src="/features/extendability/logos/nuget.png" alt="Nuget"/></a>
</div>

If you're still missing a feature, here are your options:
- [Get in touch](mailto:devvvvs@vvvv.org), we offer custom feature development, support and consulting
- Help yourself by writing a custom node or an editor extension: 

### Custom nodes

The simplest way to create custom, reusable nodes is wrapping a group of nodes away in a new node. Do this for a bunch of nodes and create your own [reusable pack of nodes](https://thegraybook.vvvv.org/reference/extending/creating.html) which you can [publish](https://thegraybook.vvvv.org/reference/extending/publishing.html) on [nuget.org](http://nuget.org).  

Alternatively custom nodes can be written in [pure C#](https://thegraybook.vvvv.org/reference/extending/writing-nodes.html) or F#. No proprietary plugin-wrapping boilerplate code is needed. Any method written in code is available as node in VL, meaning simple nodes really just take a few lines of code.

If you know how to write code, [extending vvvv](https://thegraybook.vvvv.org/reference/extending/overview.html) with your own nodes is trivial.

<!--more-->

### Editor Extensions

Editor extensions allow you to extend the vvvv editor with your own tools. For a listing of available extensions, see [Extensions](https://vvvv.org/extensions). To create your own, see [Editor Extensions](https://thegraybook.vvvv.org/reference/extending/editor-extensions.html) in [The Gray Book](https://thegraybook.vvvv.org/).