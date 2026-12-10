# Memeillion website

Everything the site needs is in this folder:

- `index.html`: the whole game
- `favicon.svg`: the little tab icon
- `daily/`: one file per day of new prompts, named by date, like `2026-12-11.json`

On a day with no file in `daily/`, the game picks 7 prompts from its built-in set, so it never breaks.

## Put it online for free (about 5 minutes)

Easiest way, with Netlify:

1. Unzip this folder.
2. Go to app.netlify.com/drop and make a free account.
3. Drag the whole unzipped `memeillion` folder onto the page.
4. You get a live link like `something-random.netlify.app`. In Site settings you can rename it to `memeillion.netlify.app` if the name is free.

Other free options: GitHub Pages and Cloudflare Pages work the same way.

## Use your own address (like memeillion.com)

1. Buy the name from a domain seller like Namecheap, Porkbun or Cloudflare. It's usually $10–15 a year. Check that the name is still available first.
2. In Netlify, open your site, go to Domain management, choose Add a domain, and follow the steps it shows.

## Adding new daily prompts

Add a file to `daily/` named with the date, for example `daily/2026-12-12.json`, then upload the folder again. Use the same format as the file that's already there. Each prompt needs exactly one answer with `0.1` as its percent: that one is the Memeillion.

## What's different from the Claude version

This version runs entirely in the player's browser, so:

- Rarity comes from built-in estimates, not live player counts.
- New answers typed by players aren't added to the game automatically.
- Each player's daily result is saved in their own browser.

Live stats would need a small online database, which can be added later.
