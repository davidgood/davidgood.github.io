+++
title = "How I Lost a White Border Without Losing My Eyes"
description = "A circular crop left a white fringe around my avatar. Here's how a little CSS and a 2.5% zoom fixed it without changing the PNG."
date = 2026-12-31
aliases = ["posts/responsive-images/"]
[taxonomies]
tags = ["CSS", "Web Development", "Zola"]
+++

While putting this site together, I decided to use my GitHub avatar on the homepage. Everything looked reasonably good until I switched to dark mode.

There it was. A thin, irritating white fringe around my otherwise magnificent avatar.

<!-- more -->

{{ <avatar_demo/> }}

I could have opened an image editor, selected every white pixel, and hit Delete.

Except there's a small problem. My avatar has white eyes.

And I happen to like having eyes.

## The problem

My avatar is a square PNG with a circular illustration on a white background. The original CSS was straightforward.

```css
.profile-pic {
    width: 8rem;
    height: 8rem;
    border-radius: 50%;
    object-fit: cover;
}
```

That gives me a perfect circle around the center of the image. Unfortunately, nobody told the person who drew the black outline exactly where that circle was going to be.

A sliver of white survived the crop. Barely noticeable in light mode. Absolutely infuriating in dark mode.

## The fix

The black outline is thick enough that I can afford to lose a little of it. All I need is a circular frame that stays put while I zoom in on the image behind it.

In my Zola homepage template, I moved the class from the image to a wrapper.

```html
<div class="profile-pic">
    <img src="/images/david-good.png" alt="David Good">
</div>
```

Then I split the CSS between the two elements.

```css
.profile-pic {
    width: 8rem;
    height: 8rem;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 1.5rem;
    box-shadow: 0 .25rem .75rem rgb(0 0 0 / 20%);
}

.profile-pic img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.025);
}
```

## Why 1.025?

At my site's default font size, the frame is 144 pixels across. Scaling the image by 1.025 makes it 147.6 pixels wide. Since the image scales from its center, the extra 3.6 pixels split evenly between the two sides.

**That's 1.8 pixels per side.** Apparently that's all it takes to annoy me.

The wrapper's `border-radius` sets the shape of the frame. The important bit is `overflow: hidden`. It clips everything that sticks out, including that thin white fringe. The shadow is there because, well, it looks nice.

If you try this with your own avatar, start at `scale(1)` and work your way up. Watch the edges of the illustration. Too much zoom and you'll start losing details you wanted to keep.

## The result

One PNG. A handful of CSS declarations. The slider above uses a little JavaScript so you can experiment, but the fix on the [homepage](@/_index.md) is entirely CSS.

And I still have both eyes.
