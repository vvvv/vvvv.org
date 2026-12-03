---
date: "2026-12-03"
title: "vvvvhat happened in November 2026"
description: "Last month in review"
categories: Monthly Reviews
author: joreg
---

Okokok,

The past couple of weeks were a bit overwhelming. Too many things happening in the little world of vvvv alone. This wrapup to the rescue...

It started with 🍿 [not just another meetup](https://www.youtube.com/watch?v=oela-hW2TWY). Give it a watch, it is full of goodies. To mention only one not to miss: [Polysan](../../../people/Polysan) gave us a wild ride through his new rendering engine dubbed [VL.Polynesia](https://www.nuget.org/packages/VL.Polynesia)...

In total we saw a whopping 16 new packs coming in and 27 updates (see below). It will take a while to digest these all, but a lot of promising stuff. 

Some drops from our side:
- vvvvTv Season 3 has started:  
  🍿vvvvTv S03E01 [Introduction to Public Channels](https://www.youtube.com/live/Lh1y8ezMsJM)  
  🍿vvvvTv S03E02 [Storing and recalling Presets for Public Channels](https://www.youtube.com/live/o15sx0Tso10)  
  🍿vvvvTv S03E03 [Connecting Public Channels to the world](https://www.youtube.com/live/af_2P9gVbSE)  
- [Introducing Rive - Interactive Vector Graphics & UI](https://vvvv.org/blog/2026/introducing-rive-interactive-vector-graphics-ui/)  
  🍿vvvvTv S03E04 [Using Rive in vvvv](https://youtu.be/onLMADROe7o)  
  🍿vvvvTv S03E05 [Data Binding with Rive](https://youtu.be/XCJIkjQkIus)  
- [MOVIN - Markerless Motion Capture Solution](https://vvvv.org/blog/2026/introducing-support-for-markerless-motion-capture-by-movin/)
- [Orbbec - Support for nearly all of their cameras](https://vvvv.org/blog/2026/update-support-for-more-orbbec-depth-cameras/)
- [Support for TUIO 2.0](https://vvvv.org/blog/2026/update-adding-support-for-tuio-2.0/) 

Further, we're finalizing the vvvv gamma 8.0 release and in parallel have embarked ([among other things](https://thegraybook.vvvv.org/roadmap/planned.html)) on upcomming app export supporting VL.Skia on other platforms. To this, we've been beaten, as apparently you can [get a preview of this today](https://thegraybook.vvvv.org/roadmap/planned.html).

## Nodevember26

Props go to [CeeYaa](../../../people/CeeYaa) who completed this years [Nodevember](https://graphics.social/@Nodevember) with 30 entries! His pattern: Prompt a patch, export to run on SteamOS and show that this also runs on a Steam Deck. For some live demos, see [CeeYaa on Mastodon](https://techhub.social/@CeeYaa).

![](image.png)

## Learning

December and January continue the winter season of vvvv courses hosted by [The NODE Institute](https://thenodeinstitute.org/):

- December 8 and 15: [Pixels in Space: Projection Mapping & Immersive Setups](https://thenodeinstitute.org/courses/pixels-in-space-projection-mapping-immersive-setups-in-vvvv?utm_source=vvvv&utm_medium=blog)
- January 12, 19, 26: [Let’s Build an App Together: Development Patterns for Real Projects](https://thenodeinstitute.org/courses/lets-build-an-app-together-development-patterns-for-real-projects-in-vvvv)

[lavalse](../../../people/lavalse) created 2 fantastic video tutorials supporting his new GIS packs:  
🍿 [Maps are Made Of Tiles: XYZ and TileCache](https://youtu.be/KuTiiBaWXqw)  
🍿 [VL.Mapsui Getting Started](https://youtu.be/hYSj8Lm0Y6M)  

## Contributions

Many thanks to those of you who help complete vvvv with countless additions! For an overview of all libraries available for vvvv [start here](https://vvvv.org/packs/).

We got 16 new ones:

- [VL.Polynesia](https://www.nuget.org/packages/VL.Polynesia) ➡️ [WIP Forum Post](https://forum.vvvv.org/t/vl-polynesia-dx12-hybrid-rendering-engine-for-vvvv-pre-release/25295/)
- [VL.Polynesia.Stride](https://www.nuget.org/packages/VL.Polynesia.Stride)
- [VL.Rive](https://www.nuget.org/packages/VL.Rive)
- [VL.MOVIN](https://www.nuget.org/packages/VL.MOVIN)
- [VL.Qt](https://www.nuget.org/packages/VL.Qt) ➡️ [WIP Forum Post](https://forum.vvvv.org/t/vl-qt/25319/)
- [VL.Qt.Audio](https://www.nuget.org/packages/VL.Qt.Audio)
- [VL.Qt.Stride](https://www.nuget.org/packages/VL.Qt.Stride)
- [VL.Audio.BeatTracking](https://www.nuget.org/packages/VL.Audio.BeatTracking) ➡️ [Forum Post](https://forum.vvvv.org/t/updated-beat-trackers-using-beatnet-and-btrack/25302/)
- [VL.Audio.BTrack](https://www.nuget.org/packages/VL.Audio.BTrack)
- [VL.Audio.BeatNet](https://www.nuget.org/packages/VL.Audio.BeatNet)
- [VL.Globe](https://www.nuget.org/packages/VL.Globe)
- [VL.Proj](https://www.nuget.org/packages/VL.Proj)
- [VL.Video.VirtualCamera](https://www.nuget.org/packages/VL.Video.VirtualCamera)
- [VL.Project](https://www.nuget.org/packages/VL.Project)
- [VL.ImGui.CrossPlatform](https://www.nuget.org/packages/VL.ImGui.CrossPlatform) ➡️ [WIP Forum Post](https://forum.vvvv.org/t/vl-imgui-crossplatform/25324/)
- [VL.Skia.Renderer.CrossPlatform](https://www.nuget.org/packages/VL.Skia.Renderer.CrossPlatform) ➡️ [WIP Forum Post](https://forum.vvvv.org/t/vl-skia-renderer-crossplatform-a-skia-renderer-for-windows-macos-and-linux/25323/)
  
We got updates to the following:
- [VL.Audio.VST](https://www.nuget.org/packages/VL.Audio.VST)
- [VL.Stride.SDFToMesh](https://www.nuget.org/packages/VL.Stride.SDFToMesh)
- [VL.Stride.DX12Bridge](https://www.nuget.org/packages/VL.Stride.DX12Bridge)
- [VL.Nvidia.Streamline](https://www.nuget.org/packages/VL.Nvidia.Streamline)
- [VL.Nvidia.PathTracing](https://www.nuget.org/packages/VL.Nvidia.PathTracing)
- [VL.Kairos](https://www.nuget.org/packages/VL.Kairos)
- [VL.Kairos.Runtime](https://www.nuget.org/packages/VL.Kairos.Runtime)
- [VL.AlchemX](https://www.nuget.org/packages/VL.AlchemX)
- [VL.LayerX](https://www.nuget.org/packages/VL.LayerX)
- [VL.Touchy](https://www.nuget.org/packages/VL.Touchy)
- [VL.DollarsMoCap](https://www.nuget.org/packages/VL.DollarsMoCap)
- [VL.IO.WebServer](https://www.nuget.org/packages/VL.IO.WebServer)
- [VL.IO.MQTT](https://www.nuget.org/packages/VL.IO.MQTT)
- [VL.IO.OSC](https://www.nuget.org/packages/VL.IO.OSC)
- [VL.IO.TUIO](https://www.nuget.org/packages/VL.IO.TUIO)
- [VL.IO.Midi](https://www.nuget.org/packages/VL.IO.Midi)
- [VL.MediaPipe](https://www.nuget.org/packages/VL.MediaPipe)
- [VL.Bunraku](https://www.nuget.org/packages/VL.Bunraku)
- [VL.NetTopologySuite](https://www.nuget.org/packages/VL.NetTopologySuite)
- [VL.NetTopologySuite.GeoJSON](https://www.nuget.org/packages/VL.NetTopologySuite.GeoJSON)
- [VL.Mapsui](https://www.nuget.org/packages/VL.Mapsui)
- [VL.Avalonia](https://www.nuget.org/packages/VL.Avalonia)
- [VL.Avalonia.Custom](https://www.nuget.org/packages/VL.Avalonia.Custom)
- [VL.Avalonia.Skia](https://www.nuget.org/packages/VL.Avalonia.Skia)
- [VL.Avalonia.Stride](https://www.nuget.org/packages/VL.Avalonia.Stride)
- [VL.Devices.ZED](https://www.nuget.org/packages/VL.Devices.ZED)
- [VL.Devices.Orbbec](https://www.nuget.org/packages/VL.Devices.Orbbec)
 
Plus two PRs:
- [Added single instance per app region](https://github.com/vvvv/VL.StandardLibs/pull/726)
- [Added IfAssigned Region](https://github.com/vvvv/VL.StandardLibs/pull/727)
  
Plus a couple of interesting threads in the forums WIP section:
- [VL.WebRenderer](https://forum.vvvv.org/t/vl-webrenderer/25311/)
- [VL.NodeBrowserPlus](https://forum.vvvv.org/t/vl-nodebrowserplus/25314/)
- [VL.CSnakes (import a Python script to vvvv)](https://forum.vvvv.org/t/vl-csnakes-import-a-python-script-to-vvvv/24519/)
## Gallery

{{< vimeo 1073139404 >}}

[ Save Land – United for Land ](https://www.bildwerk.tv/projekte/save-land-united-for-land) by [BILDWERK](https://www.bildwerk.tv).

## Jobs

- Always keep an eye on the [vvvv job board](https://discourse.vvvv.org/c/jobs)
- There maybe some more on [The Interactive & Immersive Job Board](https://jobs.interactiveimmersive.io/jobs/)
- If you need a vvvv specialist or are one yourself, check out this listing of [vvvv specialists available for hire](https://vvvv.org/forhire/)

That was it for November.
