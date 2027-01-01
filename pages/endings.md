[Home](../README.md) · [Members](members.md) · [Slides](slides.md) · [Places](places.md) · [Alphabet](alphabet.md) · [Clones](clones.md) · [Meteorites](meteorites.md) · [Hard drive video](hard-drive-video.md) · **Endings** · [Other mysteries](other-finds.md) · [Check it yourself](check-it-yourself.md)

# Endings and after the story

How the ending is picked, what happens after the credits, and which side missions and mysteries depend on the story. Nothing here was tested in the game.

| Question | Short answer |
|---|---|
| Do new side missions open after the story? | **No.** [One small scene does](#everything-thats-new) |
| Can you finish every mystery before the ending? | **Yes.** [All of them open before it](#when-the-mysteries-open) |
| Why do side missions still show up afterward? | They're [old ones that were still waiting](#why-side-missions-keep-coming) |
| Can you get another ending afterward? | **Yes.** The last two missions [open again](#after-the-credits) |
| Does the story close anything for good? | No mystery. [Some small things do close](#what-the-story-closes) |

## The seven paths

```mermaid
flowchart TD
    A["Protective Custody"] -->|"Take Méndez's deal"| S["The swamp: both die"]
    A -->|"Kill Méndez"| R{"Good relationship?"}
    R -->|Yes| B["Stopped on the bridge"]
    R -->|No| E["The elevator"]
    B -->|"No Surrender"| D1["Both die"]
    B -->|"Swim For It"| P1{"Both profiles good?"}
    P1 -->|Yes| W["Jason is caught, Lucia goes free"]
    P1 -->|No| D2["Both die"]
    E --> P2{"Both profiles good?"}
    P2 -->|Yes| T["They split up, both live"]
    P2 -->|"No: Stay Down"| L["Jason dies, Lucia lives"]
    P2 -->|"No: Defend Jason"| D3["Both die"]
```

Each path has a version with money and one without, so the files hold 14 endings. The rules: **(Proven)**

- **Méndez:** the objective at the end of Protective Custody is to take him out or accept his deal. That decides which version of The End of the Road opens.
- **Relationship:** the game asks if it's low. A breakdown counts as low. Which of the four levels do isn't in the scripts.
- **Profiles:** Jason **and** Lucia must both be Hardened or Professional. One Violent or Psycho profile is enough to spoil it.
- **Money:** you get the better version if your Family Savings reached **$2,000,000**.

What you see in each ending comes from the names of the scenes and the lines people say. **(Likely)**

### What the $2,000,000 changes

| Path | With the money | Without it |
|---|---|---|
| Swim For It, both profiles good | Abe sets up a meeting. Jason gets out and they drive off together | Jason stays in prison and Lucia visits him |
| They split up | A fancy home | A bag left at the house |
| Jason dies, Lucia lives | Lucia's aunt gets a gift and a fancy home | Lucia drifts around alone |
| Both die | The aunt gets a gift and a fancy home | The aunt gets nothing |

**For the best ending,** kill Méndez, have a good relationship and two good profiles, save $2,000,000 and choose Swim For It.

[What Cal sees on the hard drive](hard-drive-video.md#what-does-cal-see-at-the-end) comes after every path except Méndez's deal.

## After the credits

The story flow is one list of 13,339 steps that decides what opens when. After the credits it does this: **(Proven)**

1. It gives you a reward. The files only have a number for it, no name.
2. It plays a short scene in **Abe's office**, in a warm or a cold version.
3. It marks the story as finished. The step is called `EndStory000`.
4. It opens Protective Custody and The End of the Road again, so you can try another ending.

The game's menu calls this **Story+** and tells you to wrap up loose ends and work toward 100%.

## Everything that's new

The whole flow was run on a computer, once with the ending and once without it. Only 42 of the 13,339 steps need the ending, and only one of them is something to visit. **(Proven)**

- **Jason's first car is back.** It stands in Hamlet, close to Brian's place, at -2534, -5910. It's the car that came with the house in the Keys, and in a text Jason says it was a Phoenix. Jason is [happy to see it](https://leonidapedia.wiki/missions/scenes-aft-kbos-pho). It **only comes back if you killed Méndez**, and it's locked if you play as Lucia.
- **A $200,000 bonus** from BuckMe, about 30 seconds after you return. You only get it if your Family Savings reached $2,000,000.
- **Cheats and the 100% list.**

## Why side missions keep coming

975 of the 976 side scenes can open before the ending. The game spreads them out with waiting times: **(Proven)**

- **279 steps wait for in-game time to pass,** the longest for 30 days.
- **175 steps wait for you to stay away from a place,** the longest for 10 days.

If you rushed the story, many lines are still waiting when you come back. The ending only stops the messages about Abe's fee and the savings. These lines wait long, so you often get them late:

| Line | Wait |
|---|---|
| Kenton: Maritime Disputes and more dive spots | Stay away for 10 days |
| Pilot Pete: another delivery | Stay away for 10 days |
| Races that come back | Stay away for 7 to 10 days |
| José in the bar | 7 days, then stay away for 2 more |
| Sisters of the Sea, Bring Out the Chimp | Stay away for 5 days |

Sleeping passes the days. For the "stay away" lines you also have to leave the area.

## When the mysteries open

Counted in scenes, and one line can have several. **(Proven)**

| Kind | Chapter 1 | Chapter 2 | Chapter 3 | Chapter 4 | Chapter 5 | After the story |
|---|---|---|---|---|---|---|
| Secrets (54) | 52 | 2 | 0 | 0 | 0 | **0** |
| Puzzles (41) | 26 | 1 | 14 | 0 | 0 | **0** |
| Discoverables (95) | 85 | 5 | 4 | 1 | 0 | **0** |
| Strangers & Freaks (116) | 51 | 22 | 37 | 4 | 2 | **0** |
| Random encounters (160) | 94 | 20 | 41 | 5 | 0 | **0** |

- **The last mystery to open** is Donatello Lambrini's rooftop party, at 1582, -176, 86. It needs Adventures in Babysitting in Chapter 4.
- **The two scenes in Chapter 5** belong to the Non-Disclosure Agreement line. It moves along to whichever home you have.
- **Things that always stand on the map** aren't counted here. They don't wait for the story.

## What the story closes

No secret, puzzle, discoverable or Strangers & Freaks line closes for good. 87 other scenes do when a later story mission starts, mostly chats and small moments at a home you leave. **(Proven)**

| What | Closes with |
|---|---|
| **Bad Driver!** at -1106, 6479. It opens after Heavy Lifting | Power Play, Chapter 4. [GameRiv](https://gameriv.com/gta-6-all-points-of-no-return/) says the same |
| Small errands in the Keys, such as Pick Up Groceries and Keepsake | Clear Skies and Recalibration, Chapter 1 |
| Hanging out with Cal in the Keys | Recalibration, Chapter 1 |
| Practice with the Safe | The Cartel Heist, Chapter 3 |

They don't come back after the story, because you return to the point right before the end.

**One thing you can miss in a mystery** is seeing the Grayson fires burn. Each one only burns for a while, and then the line goes on without you.

## Still open

- What is the reward right after the credits?
- Which relationship levels count as low?
- Can you still improve the relationship before you try another ending? The game says your choices are locked in when you start the finale.

Do you know one of these? [Open an issue](https://github.com/emilanderss0n/gta6-ctzn/issues).

---

**Next:** [Other mysteries](other-finds.md)
