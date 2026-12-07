---
title: Building 100 microservices with AI
description: An experiment to design 100 microservices, generate them with AI, and run each one in its own Docker container on one machine.
pubDate: 2026-12-08
authors:
  - razvanmuntian
categories:
  - DevOps
featured: false
ogImage: ogimage.png
ogImageAlt: An experiment to design 100 microservices, generate them with AI, and run each one in its own Docker container on one machine.
draft: false
---

Is it a good idea to split an app into microservices? How small should one service be? How do the services talk to each other? Can one computer run 100 of them? I wanted answers to these questions, so I tried an experiment: design 100 microservices, generate them with AI, and run each one in its own Docker container.

Of course, this is overengineering. You do not need 100 services for a real app. But when you push an idea to the limit, the important parts become easy to see. In the video, I explain how to split an app into layers (web apps, edge, business logic, gateways, and databases), why each service must have its own dependencies, and what the real resource cost is when many containers run at the same time.

This is the full architecture diagram with all 100 microservices:

![Architecture diagram with 100 microservices](diagram.png)

I also show how to work with an AI agent on a big architecture. The result depends on what you give it. If your requirements are not clear, the AI assumes them for you. Start with a diagram and good documentation, and the code will be much better.

If you are curious about microservices, or you want to know how far you can go with AI-generated code, watch the video below.

## Watch the full video 👇

<div class="youtube-embed">
  <iframe width="560" height="315" src="https://www.youtube.com/embed/GMrWoIJRcgw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
