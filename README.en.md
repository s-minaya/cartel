# Get your AIs ready

[Versión en español](README.md)

A website that lets anyone set up Claude, ChatGPT and Gemini to reply to reviews, announce something new and make posters, without knowing about technology and without writing a single instruction. I built it for the attendees of an artificial intelligence workshop for local shops and entrepreneurs.

**[s-minaya.github.io/cartel](https://s-minaya.github.io/cartel/)** (in Spanish)

## The problem

In December 2026 I ran a free, hands-on artificial intelligence workshop at Punto Vuela Cúllar Vega (Granada, Spain), spread over three days. The attendees were entrepreneurs, shop owners, associations and clubs, almost all of them with very little confidence using technology.

On day two everyone started setting up their tools in the room, but there wasn't time for all of it: the rest had to be done at home, on their own. And that was the hard part:

- Writing good instructions for an AI is hard if you've never done it.
- Each tool keeps them in a different place and under a different name (project, skill), and some buttons only appear when you hover over them.
- With nobody beside you, one button you can't find is enough to make you give up.

## The solution

A website that works like a teacher sitting next to you: the website on the left, the AI on the right.

1. **Your business.** Twelve questions, one per screen, each with an example. They work for a business, an association or a service someone offers on their own.
2. **The instructions.** From your answers, the website writes the text for each task. You just press "Copy" and paste it.
3. **Step by step.** One action per screen, with a screenshot and a circle where you have to click. Then "Your screen should look like this" and, if you see something else, help for that step.
4. **Day to day.** How to use it, how to change the instructions, and a cheat sheet to print.

After that, using it is always the same: you open the project, say what you need in your own words (or paste the review), and the AI asks you for whatever is missing, one thing at a time.

| | Reviews | Announcements | Posters |
|---|---|---|---|
| Claude (projects) | ✓ | ✓ | |
| ChatGPT (projects) | ✓ | ✓ | ✓ |
| Gemini (skills) | ✓ | ✓ | ✓ |

Claude for writing; Gemini for posters, because they come out better and it allows more free images; ChatGPT has all three, in case the free uses of the others run out.

## Decisions

- **Tested before teaching it.** Every text was tested on free accounts of all three tools with a made-up business, and if it failed, it was changed. For example, ChatGPT redrew the logo instead of using it; what worked was doing it in two steps: the poster with a gap and, on top, the original file untouched.
- **The AI asks, not you.** The instructions tell it to ask only for what changes each time, one thing at a time and with an example, and never to make up prices. That way nobody needs to know how to write a prompt.
- **One answer, not three.** At this level, choosing between several options is harder than asking for a change.
- **A line on what to check** at the end of every answer, before publishing.
- **The tools' real names** (project, skill, instructions), so people recognise them on screen.
- **It saves itself, in your browser.** If you close it, you carry on where you left off, and nothing leaves your computer.
- **No pictures from the internet** on posters, because of copyright.

## How it's built

- HTML, CSS and JavaScript, with no frameworks or dependencies.
- The texts people paste are written and approved in a separate document, and a script copies them into the website: what was tested and what the website copies are always the same.
- 50 screenshots; on each step, a circle placed by coordinates marks where to click.
- The cheat sheet is built from the day-to-day screens themselves, so it always says the same as the website.
- An automated Puppeteer test goes through the whole website: the texts that get copied, saving and resetting.
- The scripts aren't in this repository. Published with GitHub Pages.

## Running it locally

Download the repository and double-click `index.html`.

---

Made by **Sofía Minaya**, with lots of ☕ · [LinkedIn](https://www.linkedin.com/in/sofia-minaya/)
