---
name: rhei
description: Draws animated diagrams from a few lines of text and saves each as one SVG file that moves inside a GitHub README, a docs page or a website. Use it when the user asks for a diagram, a flowchart, an architecture or data flow picture, or how something works step by step, when a README or design doc would be clearer with one, or when a Mermaid diagram should move or look better.
---

# Rhei: arrows in, living diagram out

## Steps

1. Write the diagram as text in a `.rhei` file, next to the document it belongs to.
2. Look for mistakes: `npx --yes github:nxdpro/rhei docs/checkout.rhei --check`
   It prints `file:line: what is wrong` and fails if there is anything.
3. Draw it: `npx --yes github:nxdpro/rhei docs/checkout.rhei`
   This writes `docs/checkout.svg`. Several files at once are fine.
4. Put it in the document, with words that say what it shows:
   `![Checkout: the shop charges the card, then tells the warehouse](docs/checkout.svg)`
5. Keep both files. When the diagram has to change, edit the `.rhei` file and draw again.

It needs Node 18 or newer and git. When this skill came with the Rhei plugin, the same program already lies two folders above this file, so `node <folder of this file>/../../cli.js docs/checkout.rhei` does the same without the network. If neither can run, give the user the text in a code block and tell them to paste it at https://nxdpro.github.io/rhei/ and press Save.

A Mermaid file (`.mmd`: flowchart, sequence or state diagram) can be drawn the same way, without rewriting it.

## What to write

```
# Title goes on the first line
From -> To: what moves
To --> From: what comes back
From -> One, Two, Three
A <-> B: both ways
A -> B -> C
Name: a short note under the box
[database] Name -> Other        an icon by name, only when the automatic one is wrong
"Name, with a comma" -> Other
// a comment

@theme attic      auto, cyclades, aegean, attic, olive, marble, obsidian
@direction down   auto, right, down
@play flow        story (step by step), flow (everything moves), off
@speed slow       slow, normal, fast
@numbers off      auto, on, off
@icons off        on, off
```

No other syntax exists. Explanations after a setting, as in the list above, are not part of the text.

## What makes a good one

- One arrow is one step. Write the arrows in the order things happen, because they light up in that order.
- Use the same name for the same thing every time. A different spelling makes a second box.
- Names of 1 to 3 words, words on an arrow under 6. Stay under 12 boxes, and split a larger story into two pictures.
- Say what moves, not that something moves: `order.paid`, not `sends event`.
- Use `-->` for answers, so that the way back looks different from the way there.
- Use `@play flow` for a map of a system where no order matters.
- Leave the theme on `auto` unless the user wants a look: it follows the reader's light or dark setting.

## Example

```
# Checkout

Customer -> Shop: taps "Buy"
Shop -> API: POST /orders
API -> Postgres: save the order
API -> Stripe: charge the card
Stripe --> API: paid
API -> Queue: order.paid
Queue -> Email, Warehouse
```
