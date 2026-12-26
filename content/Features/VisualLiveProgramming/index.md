---
title: Visual Live-Programming
weight: 5
seoTitle: "Visual Live-Programming Environment for .NET & C# | vvvv"
seoHeadline: "Visual Live-Programming for .NET (Node-Based IDE)"
description: "Patch visually with state hot-reload in vvvv's statically typed visual language VL — featuring loops, async/multithreading, OOP, functional and reactive patterns, and full .NET library access."
lead: "Create real-time applications visually in VL with live state hot-reload, static typing, full multithreading, and seamless access to the entire .NET ecosystem."
faq:
  - question: "What is State Hot-Reload in vvvv?"
    answer: "Whether you patch visually in VL or write parts of your app in C#, [live compilation](https://thegraybook.vvvv.org/reference/language/compilation.html) runs in the background and updates your running program immediately without restarting or losing application state."
  - question: "How does VL compare to text-based programming languages?"
    answer: "VL is a statically typed, general-purpose visual language that supports loops, conditionals, generics, delegates, async/multithreading, and object-oriented, functional, and reactive design patterns—while still letting you reference any .NET library or write C# whenever you prefer."
  - question: "Can I use existing .NET and NuGet libraries in visual patches?"
    answer: "Yes. VL can reference any [.NET library](https://thegraybook.vvvv.org/reference/extending/using-net-libraries.html) directly, and hundreds of ready-made VL wrappers and toolkits are available through the [built-in package manager](https://thegraybook.vvvv.org/reference/hde/packman.html) and the [packs browser](/packs/)."
---

vvvv is a visual-first (node-based) live-programming environment. While it is possible to develop parts of your applications also using traditional text coding, this is mostly a preference but hardly ever a necessity. 

{{< vimeo "478105897" 400 >}}

### One mode: Runtime


No matter if you "patch" visually or you write parts of your code in C#, any change you make is live. Compilation is happening in the background and you don't have to wait for your program to restart, think: [**State Hot-Reload**](https://thegraybook.vvvv.org/reference/language/compilation.html). This allows for [rapid prototyping](/features/rapidprototyping/) and is extremely beneficial for creating and debugging realtime interactive applications.

<!--more-->

### The Visual Language

[VL](https://thegraybook.vvvv.org/reference/language/language.html) is what we call the visual language in vvvv. Its main features are:
- Code regions like [**loops**](https://thegraybook.vvvv.org/reference/language/loops.html) and [**conditionals**](https://thegraybook.vvvv.org/reference/language/conditions.html)
- Allows you to apply **design patterns** known from **object oriented**,  **functional** and [**reactive**](https://thegraybook.vvvv.org/reference/libraries/reactive.html) programming 
- Parts of your programs can run **async** or on **different threads**
- Programming features like [**generics**](https://thegraybook.vvvv.org/reference/language/generics.html) and [**delegates**](https://thegraybook.vvvv.org/reference/language/delegates.html) give you full flexibility 
- Statically typed
- No limit in datatypes. Besides the primitive built-in types you create your own datatypes as needed.
- You can reference [**any .NET library**](https://thegraybook.vvvv.org/reference/extending/using-net-libraries.html) 
