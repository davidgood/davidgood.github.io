+++
title = "I'm Going to Blog This Time. For Real."
description = "I barely wrote a word on my old Hugo site. After tinkering with Astro, I've moved to Zola. That should fix it."
date = 2026-12-30
aliases = ["posts/typography/"]
[taxonomies]
tags = ["Zola", "Hugo", "Astro", "Blogging", "Writing", "Communication", "Carnegie Mellon"]
+++

A hundred years ago, give or take a few, I decided I was going to start a blog.

I picked Hugo, found a theme, configured everything, spent an unreasonable amount of time tweaking things that absolutely nobody else would notice, and got the site up and running.

Then I proceeded to do approximately nothing with it.

Naturally, I've identified the problem.

It was Hugo.

<!-- more -->

## A completely rational solution

Obviously, the reason I wasn't writing was that I had chosen the wrong static site generator. It certainly couldn't have been a lack of time, discipline, or my tendency to become distracted by shiny new technical problems.

So I started looking at alternatives.

I spent some time tinkering with Astro. It's an impressive piece of software, and I can absolutely see myself using it for other projects. But for what I wanted to accomplish here, it felt like overkill.

I don't need a particularly sophisticated website. I don't need a frontend framework. I don't need a component library. I don't need seventeen different ways to render a page.

I just want somewhere to put my thoughts.

## Enter Zola

[Zola](https://www.getzola.org/) is a static site generator written in Rust.

Which, admittedly, immediately earned it a few points.

It's a single executable. It handles Markdown, syntax highlighting, templates, RSS feeds, and pretty much everything else I need out of the box.

I found a wonderfully minimal theme called [Austere](https://www.getzola.org/themes/austere/), made a few adjustments, and called it a day.

And by *a few adjustments*, I mean I did all of the following.

- Self-hosted the fonts.
- Added subresource integrity.
- Tweaked the typography.
- Changed the color scheme.
- Reworked the header and footer.
- Redesigned the projects page.
- Spent time eliminating approximately 1.8 pixels of white space around my avatar.
- [Wrote an entire article about those 1.8 pixels.](@/posts/css-avatar-cropping.md)

I'm beginning to suspect Hugo wasn't the problem.

## Apparently, writing requires practice

There's another, slightly more serious reason I'm doing this.

I'd like to become a better writer.

During my time at Carnegie Mellon, I took a course called *Communications for Software Leaders*, taught by Nick Frollini. It was one of those courses whose value becomes increasingly apparent as you progress through your career.

Unfortunately, writing is very much a use-it-or-lose-it skill.

I've spent a considerable portion of my professional life writing code and bossing around software engineers. As a result, my command of the English language has occasionally regressed to something resembling that of a moderately articulate caveman.

> Code broken.\
> Why code broken?\
> Who change code?\
> Oh. Me. \
> Put code back.

While this is a remarkably efficient form of communication during a production incident, it does leave something to be desired in other settings.

Writing here gives me an excuse to practice organizing my thoughts, explaining technical concepts, and constructing complete sentences without relying on a whiteboard, hand gestures, or the phrase *"you know what I mean."*

Nick would be proud.

Maybe.

Or maybe he wouldn't care. He already got paid.

## What am I going to write about?

Whatever happens to be occupying my brain at the time.

Software engineering, computer science, teaching, Linux, Rust, C#, Kubernetes, self-hosting, and the occasional inexplicably complicated solution to a remarkably simple problem.

There will probably be tutorials. There will almost certainly be opinions. There may even be things that are useful to other people.

At the very least, it'll give me somewhere to document how I solved problems that I will inevitably encounter again six months from now, having completely forgotten the solution.

## Anyway, I'm going to blog now.

I've got a new static site generator, a domain name, a theme I like, and precisely zero remaining technical excuses.

I'm going to write regularly.

I'm going to keep this site updated.

I'm going to resist the temptation to rebuild the entire thing in a different technology stack before publishing another article.

For real this time.
