# How to post on the blog

Every file in this folder is one blog post. No code needed.

## Write a new post

1. Copy `example-post.md` and give the copy a short name with dashes, like `why-memory-matters.md`.
   The file name becomes the web address: `why-memory-matters.md` shows at `longstrider.com/blog/why-memory-matters`.
   Pick the name once. Changing it later breaks links people already shared.
2. Fill in the lines at the top, between the two `---` marks:
   - `title:` the headline
   - `date:` the day it goes out, as `2026-12-01` (year, month, day)
   - `author:` your name
   - `summary:` one or two sentences shown under the title on the blog page
   - `draft: true` while you are writing, `draft: false` when it is ready to be public
3. Write the post under the second `---`. Blank lines make paragraphs. `example-post.md` shows headings, bold, links, lists, quotes and pictures.
4. Save the file on the `main` branch. The site rebuilds and the post is live in about two minutes.

## Pictures

Put the picture in the `public/blog` folder, then show it in the post:

```
![What the picture shows](/blog/picture-name.jpg)
```

Keep pictures under 500 KB so the page stays fast.

## Order

Newest date first. Two posts on the same day sort by file name.

## Fix a typo

Edit the file and save. The site rebuilds on its own.

## Take a post down

Change `draft: false` to `draft: true` and save. The page is gone from the live site, and the file stays for later.

## Rules the rest of the site follows

- Plain US English, short sentences.
- No numbers or stats on the public site. Save them for the call.
- Never name a customer or say a customer is paying unless Matt has agreed in writing.
- Never name competitors.
