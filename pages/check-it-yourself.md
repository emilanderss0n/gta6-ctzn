[Home](../README.md) · [Members](members.md) · [Slides](slides.md) · [Places](places.md) · [Alphabet](alphabet.md) · [Clones](clones.md) · [Meteorites](meteorites.md) · [Hard drive video](hard-drive-video.md) · [Endings](endings.md) · [Other mysteries](other-finds.md) · **Check it yourself**

# Check it yourself

You need your own copy of the game. Nothing here changes it.

## The easy way

Open [Plonk Explorer](https://github.com/bamzcode/plonk-explorer), go to the characters and look at the outfits of Gil Reynolds.

## With vicerpf

[vicerpf](https://github.com/0x000NULL/vicerpf) turns the outfit files into readable text. Put your own game folder in place of `GAME`:

```
vicerpf convert "GAME/packs.rpf/packs/base/data/character_kits_streamed.rpf/fa11175ea847539d.zkit" -o out
```

| Character | File |
|---|---|
| Gil Reynolds | `fa11175ea847539d.zkit` |
| Andrew Node | `479c8a2eaccfea5b.zkit` |
| Giorgio Gallo | `fc9a08357559795f.zkit` |
| Dante Fresh | `ff4643a0ddd8fa46.zkit` |
| Donatello Lambrini | `9fc8a0398122a316.zkit` |
| Camila Fuentes | `ebc26226a6ac6c9e.zkit` |
| The President | `8a44009e1f112be0.zkit` |

The file name is the name64 hash of the character, for example `vicerpf hash name64 cs_gil_reynolds`.

## What to look for in the text

| Value | Meaning |
|---|---|
| `0xE6F1F4E4` | The tag "masquerade". **Only these six files have it** |
| `0xAA25D3FE` | "facemask". Other characters have this too, for tactical masks |
| `0x2B932451` | The label `masksnovelty_fr1_048`, in Camila's file. It's only a label: the mask the file uses is `masksmasquerade_fr1_011` |
| `0x1B64B98F` | A robe. Black in these outfits, white for some others |
| `0xD0F9A71F` | A suit jacket. Red in these outfits |

All of these are joaat hashes of the lowercase word.

| Mask model | What it is |
|---|---|
| `masksmasquerade_mr1_011_fc_un_full` | The cult's mask, like on the slides. Used by the five men |
| `masksmasquerade_fr1_011_fc_un_full` | The same mask made for a woman. Used by Camila |
| `masksnovelty_mr1_048_fc_un_full` | A plain rabbit mask with an elastic band. Used by one unnamed man in `840523a8d5e06b7f.zkit` |
| `masksnovelty_fr1_048_fc_un_full` | The plain one made for a woman. No character uses it |

To see which character files use a mask, build the index once with `vicerpf refs "GAME" build`, which takes a few minutes. Then run:

```
vicerpf refs "GAME" masksmasquerade_mr1_011_fc_un_full
```

## Other files

| What | Where |
|---|---|
| The film on the projector | `pack/story000_restofworld/story000_restofworld.rpf/movies/cutscene_exclusive/puzzth_projector.bk2` |
| The hard drive video | `pack/story000/story000.rpf/movies/cutscene_exclusive/air_drone_ext_bnk1_01.bk2` to `03` |
| The President's office | `levels.rpf/levels/americas/interiors/instanced/int_off_interiors_metadata.rpf/int_off_3.ztyp`, and the models that start with `int_off_3b_president_office` |
| The screen at the end | `bil_pent_bnk_friend_files_01.bk2` to `04`, in the same folder |
| The cutscenes | `pack/story000/story000.rpf/anim/cinematic/animscene/` |
| The screens and phone photos | `data/ttdb/ui/ttdb_ui.ttpf` |
| The gas station | the model `nb_tpk_04_gas` |
| Kenton's shop | the models that start with `ky32b_cha1b` |
| The forest phones | `fh_shl_02_ec_forest_phone01`, `fh_shl_03_ec_forest_phone_02` and `fh_shl_03_ec_forest_phone_03` |
| The curse paintings | `ec_ghost_hotel_dtl` in the hotel and `int_abd_1_rt_decals` in Benson Rentals |
| The wrecks | the models that start with `sea_tr_05_bermuda` and `sea_tr_05_ec_bermuda_wreck` |
| The Leviathan's skull | `tr_mari_02_ec_giant_seacreature_skel01` |
| The crash at the retirement home | `ec_oldfolkshomemystery_04_rooftop` |
| The framed tower photo | `int_off_1_watchtower_mystry_frame` and `int_trl_2_gfa_watchtower_mystry_frame` |
| The bell of the phones | `audio.rpf/9ca9d83f6b873310.rpf/1c373cb58eff78a0` |

## Project Remus

The scripts are in `pack/story000/story000_script.rpf/6f50e302767e8a04.rpf/`. `vicerpf script` turns one into readable text.

| What | Where |
|---|---|
| The bunker's script | `91adbbd4a79baa2d.zscript` |
| The mission that adds the bodies | `4f39e934537044e7.zscript`. It saves them under the number `-956071421`: 1 is Merle, 2 is Jason, 4 is Lucia, 8 is the double of CantCloneThis89 |
| The ritual rule about Merle | `99d8d305ad6f32fc.zscript`, function `f_1cec7` |
| Where the bodies lie | `pack/story000/story000_script.rpf/0f31641f422ecb7c.rpf/3cd36a8bd03cfc13.zmt` |
| The body in the bunker | the outfit file `e5078fb0d002b206.zkit` |
| CantCloneThis89 | the outfit file `731e24246c145492.zkit`. `fc9305a984f0837f.zscript` puts him in Node's house |
| The head both share | `head_mr1_cau_194_m_full` |
| The old doubles | `18bd18d050f7a220.zscript`. Their outfits are `b4dd40f6eed09579.zkit` (Jason) and `fc355568aede03d3.zkit` (Lucia) |
| The PC screen | `data/ttdb/props/ttdb_props_2_3.ttpf/be43fa9187f5b5be` |
| The whiteboard and the lab reports | the model `vk01_sbs_3_gfa_basement_branding_01` |

| Value | Meaning |
|---|---|
| `0xFEEAC46A` | "noflushercorpse", the clothes of the body in the bunker |
| `0x68C195AD` | "noflusher", the clothes of the dead man in Node's house |
| `0x5EB03C5D` | "drmerleflushed" |
| `0x069F5891` | "jasonflushed" |
| `0xC51207FC` | "luciaflushed" |
| `0x7F984AAB` | "ie_vrbow_doppelganger_male" |
| `0xA26DA24A` | "ie_vrbow_doppelganger_female" |

## The endings and the story flow

The story flow is `pack/story000/story000.rpf/98b264c880a63667.rpf/a47ff4c987bc8103.zmt`. `vicerpf convert` turns it into text. Each step lists the steps that come after it, and the ones it switches off.

| Step | What it is |
|---|---|
| `4146721830` | Protective Custody. It has two exits: Méndez killed, or his deal taken |
| `2037980368` and `896105170` | The End of the Road after killing Méndez, and after his deal |
| `2431908121` and `1777458888` | The credits for each |
| `2560084118` | The return to Abe's office |
| `1997251617` | Jason's first car |

| Script | What it does |
|---|---|
| `6d030149752df07c.zscript` | The finale. The choices are in function `f_eb16` |
| `e1d6064c9f5ee05e.zscript` | The credits. It picks Cal's scene or the swamp |
| `ea93a06b749bc006.zscript` | The scene in Abe's office |
| `047e6e6147fa3186.zscript` | The reset. Look for `264258700`, which is "endstory000" |
| `ea3079210583def2.zscript` | Jason's first car |

| Value | Meaning |
|---|---|
| `_0x6FD083FFCF8D1155` | Criminal profile: 2 is Psycho, 4 Violent, 5 Hardened, 7 Professional |
| `_0xD91F18C8268DCF73` | The relationship is at Breakdown |
| `0x50356A07` | Family Savings reached $2,000,000 |
| `bil_pent_outro_001` to `016` | The endings. 13 and 14 don't exist |

Two rules help when you follow the steps. A step of type `0d6aac8c` waits for all the steps before it. One of type `c9ad8ffd` waits for as many as its field `0xCED85689` says.

## The ringing phones

`vicerpf convert` also turns the sound settings into text: `audio.rpf/224809cfb0444ed7.rpf/1f59393d72ae05bb`. Follow the `uses` lines from one item to the next:

| Item | What it is |
|---|---|
| `0x28FB5F1B`, `0x109FFF97`, `0xFE695B2A` | The three places the ring comes from. Position and size are four numbers from byte 40 |
| `0xA352A81A` | The group all three share |
| `0xA26FB14D` | The rule: distances at byte 60 and 64, hours in minutes at byte 68 and 70, pause at byte 76 |

---

**Back to:** [Home](../README.md)
