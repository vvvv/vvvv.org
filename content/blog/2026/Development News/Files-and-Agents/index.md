---
categories: "Development News"
author: "gregsn"
date: "2026-12-24"
title: "Preview: Files and Agents"
slug: "files-and-agents"
description: "One language, two representations and a few creatures"
thumb: "octopus.webp"
---

Dear patchers,

Here's a preview of what we're working on – and you can already try it.

## A New File Format

Yes, vvvv ___is___ about visual programming. 
You'd think it's ___not___ about how it is stored on disk.

But it turns out that sometimes you are confronted with situations where you'd wish for a more readable document format – a text-based representation of your patches.
And while XML and JSON are text-based, they're not what you'd call human-readable.

Textual readability is of value in situations where you are handling bigger projects in a team.
Teamwork these days can also mean the human-in-the-loop interaction with LLMs. So yes, we wanted to make it less cumbersome for an agent to make sense of patches and work together with you.

![Main application](app.png)

<details>
<summary style="margin-bottom: 0.75em;"><h3 style="display: inline;">More about the format</h3></summary>

### Approach and design goals

With the new file format these creatures would be able to make sense of patches just by looking at the files on disk – even in situations where vvvv isn't running! 

While our whole love is ___touchable___ programs, we didn't shy away from asking: can we make the text-based version readable in a way like textual programming languages and are there even aspects where the text-based version adds some more insight?

### A language with two representations

While searching for the right words for that language we found parts that are descriptive in nature, others are meant to be read like in an imperative language, where a line's position also tells us something about _when_ nodes get called.

The goal was to combine the best of two worlds: a textual language that is tailored to our visual language and exactly on par with its feature set. In the end, that gives us **one** language with **two** representations.


<details>
<summary style="margin-bottom: 0.75em;"><h5 style="display: inline;">Accumulators as an example</h5></summary>

Surprisingly, in some cases several elements in a patch can come down to a single one in the text.

You see one identifier being declared: `acc1`. It is read and written back inside an `If` inside a `ForEach` loop.

<div style="display: flex; gap: 1em;">
  <img src="acc1script.png" alt="Accumulator script" style="width: 300px; height: auto;">
  <img src="bcps.png" alt="Border control points" style="width: 40px; height: auto;">
</div>

The text-based representation doesn't mention those four border control points, just one variable `acc1`. You modify it deep inside and read it back outside. This is a very different form of expression, which is more natural for text. And still it's the same thing: a direct representation of all those control points and the links in between.

The layout block contains all the missing information that is needed for the visual representation.
Here you see where nodes are placed and how the original border control points get materialized while referring to `acc1`, declared up there in the semantic part. Most links are not mentioned here, as they can already be inferred from the code.

<div style="display: flex; gap: 1em;">
  <img src="acc1layout.png" alt="Accumulator layout" style="width: 300px; height: auto;">
  <img src="bcps.png" alt="Border control points" style="width: 40px; height: auto;">
</div>
</details>


But can we store all the information of a VL document in a _lossless_ way and make it succinct and human-readable at the same time?

<details>
<summary style="margin-bottom: 0.75em;"><h5 style="display: inline;">Information</h5></summary>

We looked at all the VL documents in the standard libraries and found a new representation for all of them, but instead of only accepting a new lossless 1:1 representation, we also allowed:

- an acceptable or even desirable loss of outdated or bloated information (repair)
- a representation that even adds information (making things stick)

In practice, this means:

- **Execution order**. Statements run from top to bottom, as in any imperative textual language. Up to now it was inferred. The visual representation still has a more descriptive feel to it. But pinning the order in the script gives us more stability
- **Code is organized per moment / instance operation.** VL patches stored which elements were assigned to an operation and inferred the rest of the graph. Now that inferred result is what gets stored, matching what you see: the color of a subgraph. We lose the information of how it came to be, which makes nodes stick to their "color".
- **Node browser choices are no longer stored.** The node browser has several ways to find a node, and those choices used to be written to file. We now only store which node you ended up with, not how you searched for it.

</details>

Let's zoom out again.

Regarding bytes, we lost about 80%. Expect the files to be much smaller.

![File size comparison](filesize.png)

</details>

## Patching with Creatures 
The main goal is to keep you in the loop.
 * show changes that thing did while you were away 
 * give it insight into what you changed
 * let it open documents, steer which of those programs run
 * let it take snapshots of patches and renderers, let it interact with them
 
and tons more to come. 

But mainly, it should cooperate with you.

### Layouting

We have the option to let an agent focus on what the patch does and let vvvv manage the layouting work and we put tons of work into that auto-layout and will keep doing so.

But there is also a way for the agent to take over and do the layouting manually if you want to. It should suffice to tell it to lay out or clean up or refine the layout or tell it to completely do it manually. Only then will it move nodes and think about layouting itself.

Of course functionality is not added for agents only.
New commands will show up e.g. in the context menu. 
Try selecting nodes and refine their positioning or just move them where you need them and the agent should pick up on it.

New settings will show up to guide and monitor the layouting process.

### VVVV for the command line
There's A LOT of work in progress regarding a command line tool that the agent can call. 
This again gets tools added and refined on a daily basis.

We'll shed some light on that in a separate blog post. Give us some time for this big one.

### Test it
Use this prompt with your coding agent to try it:

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5em; margin-bottom: 1.5em;">
  <span id="prompt" class="alert-secondary" style="padding: 0.4em 0.8em; border-radius: 4px;">Let's use vvvv via https://vvvv.org/cli/ to build an octopus</span>
  <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText(document.getElementById('prompt').textContent).then(() => { this.textContent = 'Copied'; setTimeout(() => this.textContent = 'Copy', 1500); })">Copy</button>
</div>

<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 0.5em; margin-bottom: 1.5em;">
  <img src="octopus.webp" alt="Pink octopus" style="width: 100px; height: auto;">
  <a href="https://matrix.to/#/#vvvv-agentic:matrix.org">Join us in the chat</a>
</div>


### What to make of it and what's next

This is a preview.

Please always save your files as normal vl docs, as we might still change the grammar of vls. Don't use it in production. We still need to review our merge tool, decide on the file extension, details of the grammar, refine the bot-human communication details just to name a few.

We'll have an _extended_ preview phase where we work on how to turn this into a stable release and how to design the transition phase for you.

Happy patching everyone,
have good rest of the year, see you 2027!