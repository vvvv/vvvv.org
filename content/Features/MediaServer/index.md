---
title: Media Server
weight: 3
seoTitle: "Custom Real-Time Media Server Software (Video, 3D, DMX & Lasers) | vvvv"
seoHeadline: "Custom Real-Time Media Server Software"
description: "Build custom Windows media servers with vvvv: high-performance video and DDS playback, Stride 3D and Skia 2D graphics, TextureFX shaders, VST3 audio, DMX/laser control, and custom ImGui UIs."
lead: "Design and export tailored real-time media servers combining video playback, 3D/2D graphics, audio, DMX lighting, lasers, and your own custom operator UI."
ogImage: "img/og-features-mediaserver.png"
ogImageAlt: "vvvv Custom Real-Time Media Servers (Elbphilharmonie / Schnelle Bunte Bilder)"
packCategories:
  - name: "Video"
    url: "/packs/?c=Video"
    description: "GPU-accelerated HAP, FFmpeg, and Media Foundation playback, capture cards, and NDI"
  - name: "UI"
    url: "/packs/?c=UI"
    description: "Custom operator interfaces with Dear ImGui, Avalonia UI, Elementa, and RCP"
  - name: "Audio"
    url: "/packs/?c=Audio"
    description: "Multichannel audio playback, synthesis, analysis, and VST3 plugin hosting"
showcase:
  - "30_Dinosauria Museum"
  - "41_RAS Akbank"
  - "37_LivingArchitectureGehry"
deepDive:
  - heading: "When a Custom Media Server Beats Off-the-Shelf Systems"
    body: "Combine GPU-accelerated video playback (**HAP**, **.dds** image sequences, Microsoft Media Foundation, **FFmpeg**) with live generative Stride 3D, [TextureFX](https://thegraybook.vvvv.org/reference/libraries/3d/texturefx.html) shaders, real-time sensor triggers, and **Spout** / **NDI** I/O in one unified pipeline tailored exactly to your show."
  - heading: "Custom Operator Dashboards & Standalone Delivery"
    body: "Design custom operator control surfaces with **Dear ImGui**, **Avalonia UI**, or **RCP** Web UIs wired to [Public Channels](https://thegraybook.vvvv.org/reference/hde/the_channelbrowser.html), then [export your media server](https://thegraybook.vvvv.org/reference/hde/exporting.html) as a standalone Windows application."
faq:
  - question: "Why build a custom media server with vvvv instead of buying one off the shelf?"
    answer: "Off-the-shelf media servers excel at fixed timeline workflows, whereas vvvv lets you tailor playback logic, interactive sensor input, shader effects, plugin architectures, and custom control UIs to exact project requirements—and export the result as a [standalone Windows application](https://thegraybook.vvvv.org/reference/hde/exporting.html)."
  - question: "Can vvvv share video textures with other engines or media servers?"
    answer: "Yes. vvvv supports real-time texture and parameter sharing (such as **Spout** and **NDI**) so you can route content between vvvv and other engines or media servers in either direction."
  - question: "Can I ship my custom media server with its own user interface?"
    answer: "Yes. You can build bi-directional operator UIs with **Dear ImGui** or other packages in the [UI section](/packs/?c=UI) of the packs browser, and export your media server as a standalone Windows app for easy [deployment](/features/deployment/)."
---

When off-the-shelf media servers don't suit your needs, create your own with vvvv. All the components typically needed (video, audio, realtime graphics, lights, lasers) are there for you to customize and tailor to your specific use case. Combine with your own idea of a UI and finally export your media server as a windows app for easy [deployment](/features/deployment/).

![Elbphilharmonie](sbb_mediaserver.png "Schnelle Bunte Bilder")

### Audio, Video, Lights and Lasers

- [Image sequence playback](https://thegraybook.vvvv.org/reference/best-practice/video-synchronization.html) (.dds files for best performance/quality)
- [Video playback](https://thegraybook.vvvv.org/reference/best-practice/video-playback.html) based on Microsoft Media Foundation <!-- or VLC -->
- [Projection Mapping](/features/largescale/#projection-mapping) support via multiple thirdparty integrations
- Shader based image effects ([TextureFX](https://thegraybook.vvvv.org/reference/libraries/3d/texturefx.html))
- Multichannel audio engine with [VST3](https://en.wikipedia.org/wiki/Virtual_Studio_Technology) audio plugin integration 
- Support for [protocols to control stage lights](https://vvvv.org/packs/?c=Devices#Lighting)
- Support for [Lasers](https://vvvv.org/packs/?c=Devices#Lasers) plus a set of nodes to generate paths with blanking
  
<!--more-->

### Realtime Graphics

- [Stride](https://stride3d.net/) based ([3D](https://thegraybook.vvvv.org/reference/libraries/graphics-3d.html), stereoscopic, [VR](https://thegraybook.vvvv.org/reference/libraries/3d/virtual-reality.html)) rendering engine 
- [Skia](https://skia.org/) based 2d rendering engine 
- [Rive](https://rive.app/) integration including bi-directional data-binding
- [CEF](https://www.nuget.org/packages/VL.CEF) for rendering web content

### Integrations

When it comes to running content of other engines or media servers through vvvv or the other way round, running vvvv content through other media servers or engines, there are no limits. It always comes down to parameter and texture sharing (think [Spout](https://spout.zeal.co/)) and can be realized in many ways. If you need a hand with this, we'd be happy to help, please [get in touch](mailto:devvvvs@vvvv.org).

### Plugin Architecture

When building a large modular media server, at some point you'll want it to support a custom idea of plugins. Check out this [demo app with plugins](https://github.com/vvvv/AppWithPluginsDemo/) to learn how to set this up.

### User Interfaces

- [Dear ImGui](https://github.com/ocornut/imgui) for building custom bi-directional UIs
- [Various other solutions](http://vvvv.org/packs/?c=UI)

![Custom UI for the m-control Media Server](mbox_mediaserver3.png "m box")
