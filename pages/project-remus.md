[Home](../README.md) · [Members](members.md) · [Slides](slides.md) · [Places](places.md) · [Alphabet](alphabet.md) · [**Clones**](clones-and-meteorites.md) · [Hard drive video](hard-drive-video.md) · [Other mysteries](other-finds.md) · [Check it yourself](check-it-yourself.md)

# Project Remus: the bodies in the bunker

In the side mission The Final Flush, you flush Dr. Merle down a chamber under a sewage plant, then go in yourself and wake up at home. The files show what the game leaves behind: **your own body**.

## The bodies

They lie at the bottom of the bunker on the Frampton Islands, -1782, 8536, 6. The code is 3612. **(Proven)**

| Body | When it's there | Rockstar's name for it |
|---|---|---|
| [The double of CantCloneThis89](#the-stranger-is-cantclonethis89) | Always | `NoFlusherCorpse` |
| Dr. Merle | After you flush him | `DrMerleFlushed` |
| Jason | After Jason goes into the chamber | `JasonFlushed` |
| Lucia | After Lucia goes into the chamber | `LuciaFlushed` |

- **The mission adds your character's body** in the same step that sends you home. **(Proven)**
- It matches what you see in the game: [VGC](https://www.videogameschronicle.com/guide/gta-6-frampton-islands-bunker-code/) found one body before the mission and three after.

## The stranger is CantCloneThis89

![The stranger, Node's photo and CantCloneThis89](../images/stranger.jpg)

Guides call the first body an unknown bald man. He has the face of CantCloneThis89, the man who warns everyone about clones. The sewage plant knows him as [number 01079](clones-and-meteorites.md#number-01079).

- **Same man:** both use head number 194, the same eyebrows and the same briefs. All 58 pictures and models in the stranger's file are also in the other man's file. Dr. Merle, as a comparison, shares 44. **(Proven)**
- **Same names:** the stranger's clothes are called `NoFlusherCorpse`. The dead man in Node's house, 816, 438, 3, wears `NoFlusher`. **(Proven)**
- **There are two of him.** The body is in the bunker from the start of the game, while CantCloneThis89 is still writing to you. **(Likely)**
- **Node's photo** of a bald man in yellow liquid looks like the same person. It may even be taken in the bunker. **(Guess)**

**Which one is the original?** The files don't say. The bunker seems to hold the originals of Merle, Jason and Lucia, so the body is probably the real man. But he's bald, so he could also be a failed copy. **(Guess)**

Seven crowds in the game use head 194 too, so the face alone wouldn't prove it. The names, the clothes and the places do.

## The new Merle isn't human

After the mission you can meet Merle in the restroom at NINE1NINE. He doesn't know you, and he praises Andrew Node. ([Digital Nexus](https://digitalnexus.pl/en/gta-6/dr-merle-after-final-flush/))

The ritual in Capri, -6620, 506, 13, has a rule about him:

| What you put on the pentagram | What happens |
|---|---|
| A dead or knocked-out human | The ritual starts |
| An animal | It catches fire and explodes |
| **Dr. Merle, after the flush** | **The same as an animal** |

He's the only character with a rule like this. **(Proven)** I see only one reason for it: the man who walks around after the mission is a copy. **(Likely)**

Nobody has tested this yet, as far as I know. If you carry him there, please [tell me what happens](https://github.com/emilanderss0n/gta6-ctzn/issues).

## The sewage plant

It's on Gloriana Key, 462, -1248, 4.

![The PC screen in the plant](../images/project-remus-screen.jpg)

- **Project Remus** is the name on the PC screen. Remus was one of the twins Romulus and Remus. **(Proven)**
- **"Percent replacement: 11.21"** could be how many people have been replaced so far. **(Guess)**
- **Three sites:** Frampton and Bialke are online, Zephyr is offline. WAAT stands for "Water Analysis and Testing", the sign in the Frampton bunker. **(Likely)**

![The whiteboard in the plant](../images/sewage-plant-whiteboard.jpg)

- **The bunker code** 3612 is in the red circle. **(Proven)**
- **"Need to move waste dumpsite!"** and "be more vigilant with security!" are at the bottom right. **(Proven)**
- **"NODE UPDATE CALL 4PM"** is wiped out at the bottom left, but you can still read it. So the plant reports to Andrew Node, a [member of CTZN](members.md). **(Likely)**

![Two lab reports and a sticky note](../images/stool-samples.jpg)

- The reports are about "Male Faeces" with the numbers JD-112 and JD-127. The note says JD-97 was contaminated with edible glitter, again. **(Proven)**
- JD could be Jason Duval. It could also be John Doe, the usual American name for an unknown man. **(Guess)**

## Are you playing a clone?

| For | Against |
|---|---|
| Your character's body lies in the bunker | Jason and Lucia remember everything. Merle's copy remembers nothing |
| You wake up at home, and the game never says how | The ritual has no rule for Jason or Lucia |
| It clearly happened to Merle | Nothing in the game says it out loud |

My reading: yes, after this mission you probably play a copy. **(Guess)**

Lucia can text Merle "I'm not the only clone you know". That's a sarcastic answer after he calls her a clone, so it proves nothing.

## The old doubles: "That's my face!"

![The faces of old Jason and old Lucia](../images/old-doubles.jpg)

*The two faces from the game files, without hair and skin.*

An old version of the character you play can run up to your car, shout that you have their face and attack you. Players report it at the Eager Beaver gas station in Port Gellhorn. ([Leonida Hub](https://leonidahub.org/en/news/where-to-find-old-jason-and-lucia-in-gta-6-the-port-gellhorn-gas-station-how-to-trigger-it-and-what-you-get))

- **Rockstar calls them doppelgangers, not clones.** The event is named `ie_vrbow_doppelganger_male` and `ie_vrbow_doppelganger_female`. **(Proven)**
- **Their script never checks The Final Flush** or the list of bodies in the bunker. **(Proven)** I can't read every condition for when street events start, so there may be another one.
- **The gas station isn't in the event's data.** It has no fixed place, so they may show up elsewhere too. **(Likely)**

They fit the clone theme, but nothing ties them to Node or the plant. They're probably a wink at it, and weaker evidence than Merle. **(Guess)**

**You can help:** did you meet your double before you did The Final Flush? Then it doesn't come from the chamber. [Tell me here](https://github.com/emilanderss0n/gta6-ctzn/issues).

## Still open

- **Zephyr:** the Zephyr Islands, -7244, 5846, have a raw sewage dump right next to them, with pipes at -6955, 5500. It may be the dump they had to move. **(Guess)** A meteorite lies in one of the pipes. ([YouTube](https://www.youtube.com/shorts/NQhxYGmWKu8))
- **Bialke:** I found no place with that name on the map or in the game's text. There's no second bunker of this kind in this version either.
- **CantCloneThis89:** which of the two is the original?

---

**Next:** [Hard drive video](hard-drive-video.md)
