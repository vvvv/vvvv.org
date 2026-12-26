---
title: Interactive
weight: 2
seoTitle: "Interactive Installation Software: LiDAR, Motion Capture & Multi-Touch | vvvv"
seoHeadline: "Interactive Installation & Sensor Tracking Software"
description: "Build interactive museum exhibits, crowd-tracked spaces, and multi-touch walls with LiDAR, depth cameras, OptiTrack and Captury motion capture, TUIO, Rive, and real-time graphics in vvvv."
lead: "Connect crowd tracking, LiDARs, depth cameras, motion capture, and multi-touch hardware directly to real-time 2D/3D visuals for exhibitions and public spaces."
ogImage: "img/og-features-interactive.png"
ogImageAlt: "vvvv Interactive Installations & Sensor Tracking (We Live in an Ocean of Air / Marshmallow Laser Feast)"
packCategories:
  - name: "Depth Cameras"
    url: "/packs/?c=Devices#Depth%20Cameras"
    description: "Intel RealSense, Orbbec, Kinect, and depth-sensor tracking"
  - name: "LiDARs"
    url: "/packs/?c=Devices#Lidars"
    description: "2D and 3D LiDAR tracking for interactive floors, walls, and crowds"
  - name: "Motion Capture"
    url: "/packs/?c=Motion%20Capture"
    description: "Full-body skeletal, pose, and hand tracking (OptiTrack, Captury, MediaPipe, Nuitrack)"
showcase:
  - "54_bildwerk-SaveLand"
  - "49_WMB-ExpoOsaka-GermanPavolion"
  - "40_3e8 Moving Places"
deepDive:
  - heading: "Interactive Floors, Walls & Museum Exhibits"
    body: "Pair industrial LiDAR sensors (**SICK**, **Slamtec RPLidar**) and depth cameras (**Intel RealSense**, **Azure Kinect**, **Orbbec Astra**) with **TUIO** and object tracking to drive responsive floors, walls, and tangible museum tables at exhibition scale."
  - heading: "Body, Skeleton & Gesture Tracking"
    body: "Feed studio-grade motion capture (**OptiTrack**, **Captury**) or camera-based body and hand tracking (**Nuitrack**, **MediaPipe**) straight into real-time 2D and 3D visuals—without restarting your patch when calibrating on site."
faq:
  - question: "Which depth cameras and LiDAR sensors work with vvvv?"
    answer: "For large-space crowd tracking, vvvv integrates with **Augmenta** and **BlueIOT**. For custom sensor setups, a wide range of depth cameras and LiDARs are supported via packages in the [Devices section](/packs/?c=Devices#Depth%20Cameras) of the packs browser."
  - question: "How do I build multi-touch walls, floors, or tabletop exhibits in vvvv?"
    answer: "vvvv supports **TUIO** for tangible and multi-touch surfaces, **TrackObjects** for assigning stable unique IDs to tracked points over time, **Rive** for interactive vector UI with bi-directional data binding, and **CEF** for rendering web content."
  - question: "Does vvvv support full-body motion capture?"
    answer: "Yes. Professional skeletal motion capture is integrated via **OptiTrack** and **Captury**, alongside lower-cost tracking options listed under [Motion Capture](/packs/?c=Motion%20Capture) in the packs browser."
---
Interactivity is a wide topic and often involves external systems, sensors or protocols. vvvv brings them all together and connects them to realtime output.

![We Live in an Ocean of Air](OceanOfAir-MLF.png "Marshmallow Laser Feast")

### Crowd Tracking
	
For capturing interaction with crowds, vvvv supports the following tracking systems which give you positional data (and more) per visitor in large spaces:
- [Augmenta](https://augmenta.tech/) 
- [BlueIOT](https://www.blueiot.com/)
  
Further, a range of depth sensors and lidars is supported that allow you to create custom solutions, see the [Devices section](/packs/?c=Devices#Depth%20Cameras) in the packs browser for all options.

<!--more-->

###	Motion Capture

Full-body, professional skeletal motion capture is supported via: 
- [OptiTrack](https://optitrack.com/)
- [Captury](https://captury.com/)

Further, a range of lower-cost options are available, see the [Motion Capture](/packs/?c=Motion%20Capture) section of the packs browser.

### Multi Touch

Be it for [tabletop solutions](https://www.interactive-scape.com/), walls or floors using [Lidars](https://vvvv.org/packs/?c=Devices#Lidars), vvvv has all it takes to build touch solutions at any scale:
- [TUIO](http://tuio.org) - The standard protocol for talking to tangible multi touch surfaces
- [TrackObjects](https://www.nuget.org/packages/VL.TrackObjects) - To follow and identify objects over time and assigns them a stable and unique ID
- [Rive](https://rive.app/) integration including bi-directional data-binding
- [CEF](https://www.nuget.org/packages/VL.CEF) for rendering web content

![Moving Places](3e8-interactive.png "3e8")
