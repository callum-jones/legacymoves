# Blog guide

How blog posts are made for legacymoves.com.

Each post is a single text file in the `posts/` folder. Running `python3 build.py` turns every file into a finished page (`blog-<name>.html`) and adds a card for it on the blog page (`blog.html`). You never build or edit a post page by hand.

```
posts/the-third-system.md   →   blog-the-third-system.html   +   a card on blog.html
```

---

## 1. Add a new post

1. **Make the file.** Duplicate `posts/_template.md` and rename the copy.
   - The file name becomes the web address, so use lowercase words joined by hyphens: `a-year-of-ignition.md` becomes `legacymoves.com/blog-a-year-of-ignition.html`.
   - Don't start the name with `_`. Files starting with `_` are ignored (that's how the template stays off the site).
2. **Fill in the header.** This is the block between the two `---` lines at the top (see section 2).
3. **Paste the copy** below the second `---` (see section 3 for formatting).
4. **Add any images** to `assets/images/blog/` (see section 4).
5. **Build:** in the site folder, run
   ```
   python3 build.py
   ```
   You should see `generated blog-<name>.html` and `updated blog listing`.
6. **Check it.** Open `blog.html` and the new post in the browser. Look at the card, the page and the side box.
7. **Publish:** commit and push. Netlify deploys it.

## 2. The header

```
---
title: The third system: listening beneath the noise
date: 2026-11-20
excerpt: Beneath the fast and the slow mind sits a deeper knowing. Why so many successful people lose touch with it.
image: assets/images/blog/the-third-system.jpg
link: https://www.example.com/original-article
source: The Example Times
---
```

| Field | Required | What it does |
|---|---|---|
| `title` | Yes | Page heading, card heading, browser tab and share title. |
| `date` | Yes | Written as `YYYY-MM-DD`. Shown under the title. Posts are listed newest first. |
| `excerpt` | Yes | 1–2 sentences. Shown on the card (trimmed to three lines) and used as the description when the post is shared or appears in Google. |
| `image` | No | The main image: card, top of the post, and the share image. Without one, the card shows the dark Legacy Moves tile and shares use the photo of Sara. |
| `link` | No | The original article, if it was published elsewhere. Adds "Read the full article →" to the side box. |
| `source` | No | The publication's name. Shown as "Originally published by …". Only used with `link`. |

Leave an optional field empty (`image:` with nothing after it) or delete the line.

Posts without a `link` show "Keep reading → All articles" in the side box instead. Every post gets the X, LinkedIn and email share buttons.

## 3. Formatting the copy

Write plain text. **Leave a blank line between paragraphs**; that's what separates them.

| You type | You get |
|---|---|
| `**words**` | **bold** |
| `*words*` | *italic* |
| `[link text](https://example.com)` | a link (links to other sites open in a new tab) |
| `## A subheading` | a subheading |
| `- item` on each line | a bulleted list |
| `> quote text` | a pulled-out quote with a teal line |
| `> -- Name, Role` as the quote's last line | the quote's attribution, under the quote |
| `![description](assets/images/blog/photo.jpg "Caption")` | an image in the copy, with an optional caption |

A quote with attribution:

```
> Your legacy is not what remains after you are gone.
> -- Sara Milne Rowe
```

Each of these (subheading, list, quote, image) needs a blank line before and after it, like a paragraph.

## 4. Images

**Main image (`image:` in the header)**
- Landscape, **1200 × 800 px** (3:2). Other sizes work but get cropped to this shape on the card.
- JPG, ideally under 300 KB.

**Images inside the copy**
- Any landscape size works; they're shown full width of the text column and keep their own shape. 1600 px wide is plenty.
- Put each on its own line:
  ```
  ![Sara speaking at the Fellowship dinner](assets/images/blog/fellowship-dinner.jpg "The Fellowship dinner, October 2026")
  ```
  The text in `[ ]` describes the image for screen readers. The text in `" "` is an optional caption shown under it. Leave it out (`![description](path)`) for no caption.

**Naming:** lowercase with hyphens, no spaces, e.g. `the-third-system.jpg`. Keep all blog images in `assets/images/blog/`.

## 5. Edit or remove a post

- **Edit:** change the `.md` file, run `python3 build.py`, publish.
- **Remove:** delete the `.md` file, run `python3 build.py`. The page and its card are removed. Delete its images too if nothing else uses them.
- **Rename:** rename the `.md` file and build. Note that this changes the post's web address, so old links to it will stop working.

Never edit `blog-*.html` files directly. They carry a note saying so, and the next build overwrites them.

## 6. If the build complains

The build stops with an `error:` line naming the file and the problem:

| Message | Fix |
|---|---|
| `missing '---' header block` | The file must start with `---`, the fields, then another `---`. |
| `'title' is required` (or `date`, `excerpt`) | Fill in that field. |
| `date must look like 2026-03-12` | Use year-month-day with hyphens. |
| `exists and wasn't generated by build.py` | The file name clashes with a hand-made page. Rename the `.md` file. |

## 7. What to ask Juliet for

For each article:

1. **Title**
2. **Date** it was published
3. **Excerpt:** one or two sentences summarising it
4. **Copy:** plain text in an email or doc is fine. Ask her to mark subheadings, quotes (with who said them) and any links.
5. **Link and publication name**, if the article appeared on another site
6. **Main image** (optional, recommended): landscape, 1200 × 800 px or larger
7. **Any images for the copy** (optional): where each goes, plus a short description and caption

**Articles from other sites:** ask for a short summary (2–3 paragraphs) plus the link, not the whole article. Republishing a full article needs the publisher's permission, and Google treats a copied article as a duplicate of the original. If a whole piece has been cleared for republishing, it can be set up to credit the original for search engines; that needs a small addition to the build.

---

## One-time setup notes

- **Netlify:** set the build command to `python3 build.py`. Pushing a new `.md` file is then enough; Netlify builds the pages on deploy. (Running the build locally first is still the best way to check a post.)
- **Site address:** share links, share images and search-engine addresses use `SITE_URL` at the top of `build.py` (currently `https://legacymoves.com`). Change it there if the domain changes, then build.
- **At launch:** `robots.txt` and the `noindex` tags currently hide the site from search engines and from the LinkedIn/X preview bots, so shared links won't show previews until those are switched over.
