---
date: "2026-12-08"
title: "vvvv gamma 8.0 release"
description: Release notes
categories: "vvvv gamma Releases"
author: joreg
thumb: vvvv80-thumb.png
---

![](vvvv8-blog.jpg)
<small>Artwork by [Juan Hurlé](https://vvvv.org/people/juanhurle)</small>
 
Here is to introduce **vvvv gamma 8.0**, ready for visual live-coding at scale powered by "Boygrouping", much simplified dependency management, Rive integration and some more...

{{< box >}}
__[Download vvvv gamma 8.1](https://vvvv.org/#Download)__  

- [Full Change Log](https://thegraybook.vvvv.org/changelog/8.x.html)
- [Get started](https://thegraybook.vvvv.org/reference/getting-started/overview.html)  
- [Buy a license](https://store.vvvv.org)

__Bugfix releases__
- 8.1 on December 18, 2026

{{< /box >}}

So let's unwrap this release and let us give you an overview of what's new:

## Distributed Rendering

![](<Gallery A – Data Pavilion_07.png>)  
<small>[Dataland](https://dataland.art/) by [Refik Anadol Studio](http://refikanadolstudio.com): 42 PCs powering 84 4k projectors for a seamless ouput.</small>

With this release we're bringing vvvv gamma back up to speed when it comes to developing applications for large-scale, interactive "immersive" spaces. 

vvvv's very own distributed rendering system dubbed "Boygrouping" makes it a breeze to live-code an application that runs distributed over any number of PCs. Develop on the main PC, and see changes applied live, on the big screen, without the need for any kind of deployment. Saves time, nerves and leaves a lot of space for play-testing with real user-input on-site. On top: No cumbersome setup required to get started.

Read all about [Boygrouping](https://thegraybook.vvvv.org/reference/hde/boygrouping.html) in vvvv's docs.

## Package Management

We've modularized vvvv to the max: The base download is now <40 MB with only a 100 MB footprint when installed on disk! Any pack of nodes you're missing in the initial installation can now be conveniently added at the click of a button. 

This includes the convenience that when opening patches on a new PC for the first time, vvvv will now automatically download any required packs in the right version! 

The newly introduced Package Manager allows you to browse for available packs (including bare .NET NuGets) and choose to reference specific versions if required or simply update to the latest available version of a pack.

![](packman.png)  
<small>Packman: Any reference at the click of a button!</small>

Read all about [Packman](https://thegraybook.vvvv.org/reference/hde/packman.html) in vvvv's docs.

## Extensions

The other type of packs you can install in vvvv are plugins that extend the functionality of the editor. They can now also be installed at the click of a button. Find them in a tab in the Settings:

![](extensions.png)  
<small>Extensions: Pimp your vvvv!</small>

For some more details, see [Extensions](https://thegraybook.vvvv.org/reference/hde/extensions.html) in vvvv's docs.

## Quality of patching
We also took a moment to look at a bunch of long awaited features to reduce clicks while patching and to improve patch readability. Here's what we came up with:

### Linking into Pingroups
Nodes like a Cons, + or Group take any number of inputs. So far you'd have to manually (Ctrl +/-) expand a pingroup before being able to connect a new link to it. Finally this can be done entirely intuitively. And removing a pin? Note the middle-click:

<video controls autoplay loop>
    <source src="pingroupinsert.mp4" type="video/mp4">
    Your browser does not support the video tag.  
</video>

### Moving Links
You can now take links at their start or end and move them around. Specifically interesting if you have multiple connections to rewire. If an output has multiple links and you only want to move some, select them before grabbing. For more details, see the documentation on [Links](https://thegraybook.vvvv.org/reference/language/links.html#moving-links).

<video width=50% controls autoplay loop>
    <source src="links.mp4" type="video/mp4">
    Your browser does not support the video tag.  
</video>

### Handling Regions
There is now much improved support for patching with regions. Inserting regions in an existing link, adding a region with a link at hand and surrounding nodes with a region were not much fun. Until now:

<video controls autoplay loop>
    <source src="regionux.mp4" type="video/mp4">
    Your browser does not support the video tag.  
</video>

### Viewing Constants
Constant values are often hidden in a nodes input pins and can only be inspected when hovering. Placing an IOBox only to see a value often feels too bold. With this new feature, input pins can be configured to display a minimal read-only rendering of their current value. 

<video width=50% controls autoplay loop>
    <source src="valueinpatch.mp4" type="video/mp4">
    Your browser does not support the video tag.  
</video>

### Choice Providers
String inputs can now come with a list of options to choose from. If a right press on a string input opens a pulldown like the following, it does have a choice provider attached. You can now select an option from the list or still type your own string. For developers, here is how you can [create choice providers](https://thegraybook.vvvv.org/reference/extending/writing-nodes.html#choice-providers).

<video width=50% controls autoplay loop>
    <source src="pinvalue.mp4" type="video/mp4">
    Your browser does not support the video tag.  
</video>

## Rive
With the premium integration of [Rive](http://rive.app) you have access to an entirely new way of creating content and then seamlessly integrating it in your patches. 

[![](rive-logo.png)](http://rive.app)

Consider it a new 2d/3d render engine at your disposal. Bi-directional data-binding allows you to read data from Rive files and probably even more relevant, write data into rives ViewModels. 

![](rive.png)

See it in action in two recent vvvvTv episodes: [Introduction to Rive](https://www.youtube.com/live/onLMADROe7o), [Data-Binding with Rive](https://www.youtube.com/live/XCJIkjQkIus) or try it yourself using the [VL.Rive](https://www.nuget.org/packages/VL.Rive/) pack.

## Orbbec depth cameras

With this release we extend the support for depth cameras by [Orbbec](https://www.orbbec.com/) to nearly their whole fleet (except Lidars!). 

![](orbbec.png)

The revamped pack is now based on their latest SDK (2.0) and fully implements support for color, IR, depth, pointcloud and IMU data for a wide range of devices. 

## Motion Capture
We've had a bit of a focus on supporting different motion capture solutions lately. Controlling skinned meshes aka "Avateering" with motion capture data is just a few clicks by now. So any motion capture solution can now be quite easily adapted. Here are the most recent packs, check out their help patches to learn more:

<table style="width:100%; border-style: none; border-spacing:20px; border-collapse:separate">
<tr>
<td width="30%" style="border-style: none;">
<a href="https://www.movin3d.com">
<img src="movin.svg">
</a>
</td>

<td width="30%" style="border-style: none;">
<a href="https://www.optitrack.com">
<img src="optitrack.avif">
</a>
</td>

<td width="30%" style="border-style: none;">
<a href="https://www.captury.com">
<img src="captury.png">
</a>
</td>
</tr>
<tr>
<td style="border-style: none;"><a href="https://www.nuget.org/packages/VL.MOVIN">VL.MOVIN</a></td>
<td style="border-style: none;"><a href="https://www.nuget.org/packages/VL.IO.OptiTrack">VL.OptiTrack</a></td>
<td style="border-style: none;"><a href="https://www.nuget.org/packages/VL.Captury">VL.Captury</a></td>
</tr>
</table>

## Stereoscopic Rendering
Agreed, this one is a bit special interest as it requires rather unique hardware. But nevertheless this new feature opens up a whole new category of projects that can now be realized with vvvv. Think [Deep Space](https://ars.electronica.art/solutions/de/deepspace/)- or [CAVE](https://en.wikipedia.org/wiki/Cave_automatic_virtual_environment)-like interactive setups that require active stereoscopic rendering. Comlexity of setup: Close to zero:

See the helppatch: "HowTo Stereoscopic Rendering" that comes with VL.Stride to get started.

## Update to .NET10 and C# 14
![](dotnet-logo.png)

vvvv is based on the [.NET](https://en.wikipedia.org/wiki/.NET) platform which in turn gets regular updates. With this release of vvvv we switch to the current long-term support release of .NET that is .NET 10. A .NET update generally means everything under the hood is running faster, more stable and with a smaller memory footprint. If this applies to your specific patches, is something only you can test. 

But also, a .NET update always means support for new C# language features, like language version C# 14 this time.

If you want to learn more, here is the official [What's new in .NET 10](
https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/overview) article.

## Exporting Applications

With this release come 2 updates to vvvv's killer feature of application export:
- By default, an export is now "self contained", ie. it contains the .NET runtime which consequently does not have to be installed anymore manually on target PCs
- There is a new nerdy option to use the experimental "Satori" Garbage Collector that in many scenarios will improve performance and memory usage.

## Updated Libraries

vvvv is a rather modular environment, which makes stable releases like this actually a bit less exciting. A lot of updates to individual libraries don't have to wait for a major release and instead can be used as they are ready. To give you an idea, here a listing of updates to individual packs (apart from the above and core packs) we've pushed since the 7.0 release:

<table style="width:100%; border-style: none;">
<tr>
<td style="border-style: none;">
<a href="https://www.nuget.org/packages/VL.Audio">VL.Audio</a><br>
<a href="https://www.nuget.org/packages/VL.Audio.VST">VL.Audio.VST</a><br>
<a href="https://www.nuget.org/packages/VL.CEF">VL.CEF</a><br>
<a href="https://www.nuget.org/packages/VL.Devices.IDS">VL.Devices.IDS</a><br>
<a href="https://www.nuget.org/packages/VL.Devices.RealSense">VL.Devices.RealSense</a><br>
<a href="https://www.nuget.org/packages/VL.Devices.ZED">VL.Devices.ZED</a>
</td>
<td style="border-style: none;">
<a href="https://www.nuget.org/packages/VL.IO.ArtNet">VL.IO.ArtNet</a><br>
<a href="https://www.nuget.org/packages/VL.IO.OSC">VL.IO.OSC</a><br>
<a href="https://www.nuget.org/packages/VL.IO.MQTT">VL.IO.MQTT</a><br>
<a href="https://www.nuget.org/packages/VL.IO.TUIO">VL.IO.TUIO</a><br>
<a href="https://www.nuget.org/packages/VL.IO.WebServer">VL.IO.WebServer</a><br>
</td>
<td style="border-style: none;">
<a href="https://www.nuget.org/packages/VL.Augmenta">VL.Augmenta</a><br>
<a href="https://www.nuget.org/packages/VL.DollarsMoCap">VL.DollarsMoCap</a><br>
<a href="https://www.nuget.org/packages/VL.MediaPipe">VL.MediaPipe</a><br>
<a href="https://www.nuget.org/packages/VL.ScreenRecorder">VL.ScreenRecorder</a><br>
<a href="https://www.nuget.org/packages/VL.Video">VL.Video</a>
</td>
</table>

## Community efforts

And the above is only what we've been working on! But the [vvvv community](https://vvvv.org/community/) didn't sleep as well. The big focus on [extendability](https://thegraybook.vvvv.org/reference/extending/overview.html) we have with vvvv, starts to pay off and we're happy to see countless [new and updated packs](https://vvvv.org/packs/?c=All) every month. Following is a list of profile pages on nuget.org by all individuals and groups that have published libraries for use with vvvv since the vvvv gamma 7.0 release. In no particular order:

[red_os](https://www.nuget.org/profiles/red_os) - [murxylink](https://www.nuget.org/profiles/murxylink) - [wirmachenbunt](https://www.nuget.org/profiles/wirmachenbunt) - [anamirbast](https://www.nuget.org/profiles/anamirbast) - [microdee](https://www.nuget.org/profiles/microdee) - [bj-rn](https://www.nuget.org/profiles/bj-rn) - [antokhio](https://www.nuget.org/packages/VL.FFmpeg) - [sebescudie](https://www.nuget.org/packages/VL.Prometheus) - [sebl](https://www.nuget.org/profiles/sebl) - [tebjan](https://www.nuget.org/packages/VL.Nvidia.PathTracing) - [reaktant](https://www.nuget.org/profiles/reaktant) - [cnissidis](https://www.nuget.org/profiles/cnisidis) - [phlegma](https://www.nuget.org/profiles/phlegma) - [vultrakley](https://www.nuget.org/profiles/vultraklej) - [AristidesGarcia](https://www.nuget.org/profiles/AristidesGarcia) - [vincent.now](https://www.nuget.org/profiles/vincent.now) - [polysan](https://www.nuget.org/profiles/polysan) - [mhusinsky](https://www.nuget.org/profiles/mhusinsky) - [Bildwerk](https://www.nuget.org/profiles/Bildwerk)

These contributions are extremely valuable and we bow before every single one of you! Often those contributions are also demonstrated at a [vvvv meetup](https://www.youtube.com/watch?v=Npr0K63bKZc&list=PL2KeRstDQVRQUgSEa604MaS3HtA8UgPUt) that are expertly run by [The NODE Institute](https://thenodeinstitute.org/) in collaboration with [chk](https://vvvv.org/people/chk) and [ravazquez](https://vvvv.org/people/ravazquez).

## Licensing

As y'all know, vvvv has the best licensing model in the world:
- Free for non-commercial use without any restrictions
- Commercial use paid per company size (Indy, SME/Freelance, Big Fish)
- Free updates for one year since purchase
- 20% discount if you extend your license for another year
- Monthly licenses

We trust you to make sure your commercial use is covered by a license. To check, [view your vvvv gamma licenses](https://store.vvvv.org/licenses). Requires to be logged in!

## What next
After the release is before the release. Now that you take 8.0 already for granted, obviously you're most interested in what's next. So here's what's cooking in branches currently, waiting to be polished and merged back. In no particular order:

- A new file-format thats more compact and human, git and LLM friendly
- Export VL.Skia to macOS, Linux
- vvvv on macOS, Linux
- More support for lasers and lights
- Update to Stride >= 4.4

For a permalink on the topic, follow our [roadmap](https://thegraybook.vvvv.org/roadmap/planned.html).

---

If you want to see some of the new features introduced in hands-on videos, please subscribe to our [tv channel](https://www.youtube.com/@vvvvTv42), where vvvvTv Season 3 has just started to air...

We wish you a very productivvvve time ahead! And if you have anything to say about this release, please meet us in the [forum](https://forum.vvvv.org/) or [chat](https://matrix.to/#/#vvvv:matrix.org), we're always curious to hear your thoughts.

Good patch,  
your devvvvs!
