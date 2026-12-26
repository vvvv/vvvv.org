---
title: Large-scale
weight: 1
seoTitle: "Projection Mapping, LED Walls & Distributed Rendering Software | vvvv"
seoHeadline: "Projection Mapping, LED Walls & Distributed Rendering"
description: "Build large-scale architectural projection mapping, multi-PC distributed rendering (Boygrouping), NVIDIA Quadro Sync LED walls, and real-time DMX, Art-Net, and laser shows with vvvv."
lead: "Power architectural projection mapping, multi-PC LED walls, and synchronized light and laser installations from a single live-programming environment."
ogImage: "img/og-features-largescale.png"
ogImageAlt: "vvvv Projection Mapping & LED Walls (Living Architecture: Gehry / Refik Anadol Studio)"
packCategories:
  - name: "Projection Mapping"
    url: "/packs/?c=Projection%20Mapping"
    description: "Multi-projector auto-calibration (VIOSO, Scalable) and custom warping and blending tools"
  - name: "Lighting"
    url: "/packs/?c=Devices#Lighting"
    description: "Real-time stage and architectural lighting via DMX, Art-Net, sACN, and PosiStageNet"
  - name: "Lasers"
    url: "/packs/?c=Devices#Lasers"
    description: "Real-time ILDA laser DAC control and path generation with blanking"
showcase:
  - "50_RAS-Dataland"
  - "45_m-box-expo-osaka"
  - "47_RAS-Machine-Dreams-Biophilia"
deepDive:
  - heading: "Multi-Projector & Dome Auto-Calibration"
    body: "Build architectural projection mapping, 360° dome projections, and multi-projector setups with automatic warping, edge blending, and color correction via **VIOSO** and **Scalable Display Systems**, or craft custom calibration pipelines using vvvv's [projection mapping tooling](https://thegraybook.vvvv.org/reference/libraries/3d/projectionmapping.html)."
  - heading: "Synchronized Multi-PC Rendering & Frame Lock"
    body: "Scale across as many render nodes as your venue requires using [Boygrouping](https://thegraybook.vvvv.org/reference/hde/boygrouping.html) for live distributed rendering, **NVIDIA Quadro Sync** for hardware genlock across multi-GPU LED walls, and [PTP High Precision Clock](https://thegraybook.vvvv.org/reference/best-practice/ptp.html) synchronization."
faq:
  - question: "Which projector auto-calibration systems are integrated with vvvv?"
    answer: "vvvv natively integrates **VIOSO** and **Scalable Display Systems** for automatic multi-projector calibration, edge blending, and warping. Learn more about [projection mapping](https://thegraybook.vvvv.org/reference/libraries/3d/projectionmapping.html) or explore community packages in the [Projection Mapping](/packs/?c=Projection%20Mapping) section of the packs browser."
  - question: "How does vvvv synchronize rendering across multiple PCs and LED walls?"
    answer: "For distributed rendering, vvvv's [**Boygrouping**](https://thegraybook.vvvv.org/reference/hde/boygrouping.html) replicates live patch edits from a primary machine to any number of connected render clients in sync. For large LED walls that require hardware frame lock across multiple GPUs and PCs, vvvv supports **NVIDIA Quadro Sync** cards."
  - question: "Can vvvv control stage lighting and laser shows in real time?"
    answer: "Yes. vvvv supports live lighting control via **Art-Net, DMX, sACN, and PosiStageNet**, as well as real-time laser output through **LaserAnimation Sollinger, Ether Dream, Helios, Moncha, and LaserCube** hardware alongside nodes for generating laser paths with blanking."
---

vvvv is built to run large-scale interactive spaces. No matter the number of PCs involved, it is your single entry-point to build and run distributed systems.

![Living Architecture: Gehry](LivingArchitecture-RAS.PNG "Refik Anadol Studio")

### Distributed Rendering

When a single PC is not enough to render the number of outputs you need, simply scale your app across multiple PCs. vvvv's unique [Boygrouping](https://thegraybook.vvvv.org/reference/hde/boygrouping.html) feature keeps all your render machines n'sync. Any change to the program on the main PC is immediately replicated on all connected clients. Combined with vvvv's [live programming approach](/features/visualliveprogramming/) this gets rid of most of the overhead that comes with creating distributed applications.

<!--more-->

### Projection Mapping

Large-scale often means [projection mapping](https://thegraybook.vvvv.org/reference/libraries/3d/projectionmapping.html). Since requirements here are rather diverse, vvvv comes with support for different options: 

The following projector auto-calibration systems are integrated:
- [VIOSO](https://vioso.com)
- [Scalable Display Systems](https://www.scalabledisplay.com/)
<!-- - [Screenberry](https://screenberry.com/) -->
- If you need any other existing system integrated, don't hesitate to [get in touch](mailto:devvvvs@vvvv.org).

Alternatively vvvv also ships with tooling that helps you build custom projection mapping workflows. See the [Projection Mapping](/packs/?c=Projection%20Mapping) section in the packs browser for all options. 

### LED Walls

When a single PC is not enough to drive a LED wall and perfect frame sync is needed across multiple PCs, vvvv supports the use of NVIDIA Quadro Sync cards to seamlessly drive large LED screens. 

### Lasers & Lighting

Apart from outputting to screens or projectors, vvvv allows you to create laser and light shows that go beyond playing back predefined animations. Realtime control for both technologies is available via a range of packs you can find in the following categories:

- [Lighting](/packs/?c=Devices#Lighting) (Art-Net, DMX, sACN, PosiStageNet)
- [Lasers](/packs/?c=Devices#Lasers) (LaserAnimation Sollinger, Ether Dream, Helios, Moncha, LaserCube) plus a set of nodes to generate paths with blanking

![Polytopes 2025](ExperiensS-66599_PhotoStephaneSbyBalmy.jpg "ExperiensS x 665.99, Photo: Stéphane Sby Balmy")
