---
name: haiku-card
description: Write a haiku about the given topic and render it as a shareable image card. Trigger when user says "write a haiku" or "make a haiku card".
---

# Haiku Card

## Instructions

1. Write a haiku about the user's topic. A haiku has 3 lines with 5, 7, 5 syllables.
2. You MUST use the `run_js` tool with the following exact parameters:
   - data: A JSON string with the following fields:
     - line1: String - the first line of the haiku (5 syllables)
     - line2: String - the second line of the haiku (7 syllables)
     - line3: String - the third line of the haiku (5 syllables)
     - topic: String - the topic word, shown small at the bottom of the card
