---
name: haiku-card
description: Write a haiku about the given topic and render it as a shareable card.
---

# Haiku Card

## Instructions

First, write a haiku about the user's topic. A haiku has 3 lines with 5, 7, and 5 syllables.

Then you MUST use the `run_js` tool with the following exact parameters:

- data: A JSON string with the following fields:
  - line1: String - the first line of the haiku
  - line2: String - the second line of the haiku
  - line3: String - the third line of the haiku
  - topic: String - the topic word, shown at the bottom of the card
