---
title: "The dawn of personal software"
description: "How I built my ideal transit widget and how everyone else might soon build their ideal software"
date: "2026-12-23"
tag: "projects"
---

There's nothing quite like arriving at the station just as the train pulls in.

Conveniently, I'm a short walk from one in Seattle. Inconveniently, the arrivals sign is at the wrong end of that walk.

![Live train arrivals station sign](./train-arrivals.png)

Best I could do was open Google Maps, zoom in to my station, tap to see the upcoming arrivals, and time my own departure. So I dreamed of a better life, with a phone widget to mirror those arrivals signs.

Then earlier this month, my dream nearly came true! [Aaron Brethorst](https://github.com/aaronbrethorst), the main man behind [OneBusAway](https://play.google.com/store/apps/details?id=com.joulespersecond.seattlebusbot), released a simpler app, [OBA Pocket](https://play.google.com/store/apps/details?id=org.onebusaway.pocket), complete with a live widget!

But it can't show trains _and_ buses, and each widget can only show one preselected stop in one direction:

![One widget for each station](./oba-pocket-two-widgets.png)

Fortunately, [it's open-source](https://github.com/OneBusAway/pocket)! So I forked it and got to work (putting AI to work). I thought about what I wanted, started [OpenCode](https://opencode.ai/), and asked GPT-6.2-Sol to implement each change. Within minutes it was iterating, installing the app on my phone over Wi-Fi and checking its own progress.

I had it:

- Show multiple stops within a single widget
- Make it resizable
- Stop color coding based on whether the arrival is early or late
- Refresh on demand instead of every 15 minutes
- Support showing both the train and bus feeds
- Find the two nearest stations rather than just preselected ones
- Cache those nearest stations to make refreshing much faster

![Demo](./demo.gif)

This story isn't strictly new. Forking your own is practically synonymous with open-source. Yet I'd wanted this widget all year, and only now was it easy enough to . And to me, that's a glimpse of the future.

Sites like [lovable.dev](https://lovable.dev) and [bolt.new](https://bolt.new) have converged on a chat-based development UX for building your own apps. Soon I expect to see a UX for "I like this app, but...". It's certainly doable now for anything "single-player" and open-source.

The mobile UX seems tricky. Maybe new apps will come with a minimizable chat bubble overlay where you can customize the app you're using. Maybe Android would even build that into every app (once a competing operating system does 😅). Imagine opening your transit app and being able to ask, "Can you stop showing me buses that I'd have to run for?"

Or maybe personal AI agents like Muse might get good enough that they'd notice my Google Maps workflow then offer to build me this widget.

Either way, will all these custom apps and forks be shared and discovered? Or will the ideas be isolated? After all, I haven't opened a pull request for the transit widget.

Whatever it is, I'll know the era of personal software has really arrived once someone in my family, who insists they're "not a computer person", shows me an app they've tailored for themselves, and I think, "I like this app, but..."
