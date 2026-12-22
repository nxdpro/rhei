<p align="center"><a href="https://nxdpro.github.io/rhei/"><img src="app/logo.svg" width="210" alt="Rhei"></a></p>

<h1 align="center">Type arrows, get a living diagram</h1>

<p align="center"><a href="https://nxdpro.github.io/rhei/"><b>Open the playground</b></a> &nbsp;·&nbsp; <a href="#put-one-in-your-readme">Put one in your README</a> &nbsp;·&nbsp; <a href="#what-you-can-type">What you can type</a> &nbsp;·&nbsp; <a href="#more-ways-to-use-it">Command line and AI</a></p>

[![Checkout, step by step: a customer buys, the API saves the order, charges the card and tells the email and warehouse services](examples/checkout.svg)](https://nxdpro.github.io/rhei/#z=NcyxCsIwEMbxPU9x4Gp1zyDU4tDJSAXnozmaoiXhLhHc-iD6cn0SSUrX_-_u20HjqH_6FJVqkkQ_EUN1gs75oCFiEFjm7zl9lvmncsxYm1aDuXZ3OHq2xKJq02YwXuLAJBoE3wTREZSDzbvIYyANvUMeVu-RrVo7VNt2wNFuP7dEifS6cyhQSqbLhONrDw9kcj4J_QE)

This is one SVG file of 35 KB with no script in it. Here is everything that was typed to make it:

```
# Checkout

Customer -> Shop: taps “Buy”
Shop -> API: POST /orders
API -> Postgres: save the order
API -> Stripe: charge the card
Stripe --> API: paid
API -> Queue: order.paid
Queue -> Email, Warehouse
```

Icons, layout, colours and motion come by themselves. Press the picture to open it in the playground and change a line.

![The playground: arrows are typed on the left and the diagram moves on the right](app/demo.gif)

## Put one in your README

1. Open the [playground](https://nxdpro.github.io/rhei/) and type your arrows. There is nothing to install and no account, and what you type stays in your browser.
2. Press **Save**, then **For my README**. You get the picture, and the line to paste is copied.
3. Upload the picture to your repository and paste the line into your README.

The picture carries the text it was made from. Drop it back into the playground to go on with it.

Most slides, chats and social posts do not play an SVG. Save a **GIF** for those, or a **PNG** of any single moment.

## What you can type

| You type | You get |
| --- | --- |
| `Customer -> Shop` | An arrow. The words choose the icons. |
| `Shop -> Bank: charge the card` | What moves goes after a colon. |
| `Bank --> Shop: approved` | A dashed arrow, for what comes back. |
| `Shop -> Email, Warehouse` | Several arrows that leave together. |
| `Order -> Packing -> Truck` | One line, several steps. |
| `Phone <-> Server: live chat` | An arrow both ways. |
| `Launch: every Friday` | A note under the name of a box. |
| `[rocket] Launch -> Team` | An icon of your choice. A name can also start with an emoji. |
| `"Berlin, Mitte" -> Paris` | Quotes around a name with a comma, a colon or an arrow in it. |
| `# Checkout` | The title. |
| `// later` | A comment. |

A line with `@` changes something about the whole picture:

| Setting | Values |
| --- | --- |
| `@theme` | `auto`, `cyclades`, `aegean`, `attic`, `olive`, `marble`, `obsidian` |
| `@play` | `story` goes step by step, `flow` moves everything at once, `off` stands still |
| `@direction` | `auto`, `right`, `down` |
| `@speed` | `slow`, `normal`, `fast` |
| `@numbers` | `auto`, `on`, `off` |
| `@icons` | `on`, `off` |

Rhei reads **Mermaid** too. Paste a flowchart, a sequence or a state diagram into the playground, or give a `.mmd` file to the command line.

## Six looks

| Cyclades | Aegean |
| --- | --- |
| ![Cyclades: white, blue and pink](examples/looks/cyclades.svg) | ![Aegean: deep blue and pink](examples/looks/aegean.svg) |
| **Attic** | **Olive** |
| ![Attic: terracotta, black and cream](examples/looks/attic.svg) | ![Olive: pale green and rust](examples/looks/olive.svg) |
| **Marble** | **Obsidian** |
| ![Marble: white, grey and black](examples/looks/marble.svg) | ![Obsidian: near black and white](examples/looks/obsidian.svg) |

Without a `@theme` line the picture is Cyclades for readers with a light screen and Aegean for readers with a dark one.

## More pictures

[![How a chatbot answers from your documents, in seven steps](examples/chatbot.svg)](https://nxdpro.github.io/rhei/#z=RY9BTsMwEEX3PsWXWEIkpO6yKBSBxCLdFnXpxJPGauwxHrtVdjkIvVxOgkJDu37v_5n_gE8-Q6PpdKo5QXs5UxS0kR0GzhGGm-zIJ1GvqSNH4N6eSKk9ZxRrbEIoMY0_X51OsII5EqnN3iBwb5vhZRovahPCLH-4moyx_iAlUo4eNsH6xPDZ1RRF3YVZ31GTOOL9rURrvYFYZ3sdEfSBRN0oiv8_VqhJ0sKXm1W1LfGdSZJlj8cFVtX2HruOvgaKNfac_yatnmH0IE_wfCsQaDmSmcbLLw)

[![From commit to production: tests, lint and build run together, then approval, staging and production](examples/production.svg)](https://nxdpro.github.io/rhei/#z=ZY49CsMwDEZ3nULQNb1Ah_5R2g4ZCu0FnFg4AtsStpzzF1PI0u3xvjd8O7wXSThLSmxoglrEt9lYMpxtoUQoU2XPLgPcaKUoSgX3R3ywPdt0wMCG2uoCP9GnD1WrA46cbcBr4-jhX_XwolpkdfEEG3X9Nhc4h46v7c4X)

[![Services behind a gateway, with all arrows flowing at once](examples/services.svg)](https://nxdpro.github.io/rhei/#z=PczBDsIgDIDhe5-iD4CvYDY9ePCgcfEBmq0DsgoEapa9vQGnF9r8X0qnjl-MxJYpQJeENpwlrgDPwhkPR7yQ8kob7LOm_q3O4JmUJFqDtzxxLlBr1QdPvsCuNQxMeXQG77GozVzge1DplwxeaV4I2lvh5EV8sAYH51NqWx9INvVjgR3b35p9YvhbayGus9DCHw)

Their texts are in [examples](examples).

## More ways to use it

### Command line and CI

With Node 18 or newer:

```sh
npx github:nxdpro/rhei docs/*.rhei
```

This writes an SVG next to each text. `--check` only looks for mistakes and fails when it finds one, `--help` shows the rest.

### On a web page

```html
<pre class="rhei">
Customer -> Shop: buys
</pre>
<script src="https://nxdpro.github.io/rhei/rhei.js" data-run></script>
```

### From JavaScript

The whole engine is one file, [rhei.js](rhei.js). It has no dependencies and runs in the browser and in Node.

```js
const Rhei = require('./rhei.js');

const svg = Rhei.svg('Customer -> Shop: buys', { theme: 'attic' });
```

### With an AI assistant

In Claude Code:

```
/plugin install rhei --marketplace nxdpro/rhei
```

Then ask for a diagram of anything in your project. For any other assistant, the playground has [instructions to paste](https://nxdpro.github.io/rhei/#ai).

## Good to know

- Nothing is loaded from anywhere: no web fonts, no images, no scripts. The picture works wherever an image works.
- Readers who asked their device for less motion see a picture that stands still.
- Every picture has a title and a description in words for screen readers.
- A picture holds up to 200 boxes and 400 arrows. It reads best with fewer than 12 boxes.
- Mermaid draws many more kinds of diagrams. Rhei does one thing: boxes and arrows that tell a story, as a file that moves.

## Working on it

There is nothing to build. Open `index.html` in a browser for the playground, run `npm test` for the tests, and `npm run examples` to draw the pictures of this page again. Bug reports and ideas are welcome in the [issues](https://github.com/nxdpro/rhei/issues).

## License

[MIT](LICENSE). The icons are from [Lucide](https://lucide.dev) and the playground is set in [Commissioner](https://github.com/kosbarts/Commissioner); their licenses are in [THIRD-PARTY.md](THIRD-PARTY.md).

*Rhei* is Greek for “it flows”, as in τὰ πάντα ῥεῖ, everything flows.
