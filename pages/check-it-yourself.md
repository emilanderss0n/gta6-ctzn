[Home](../README.md) · [Members](members.md) · [Slides](slides.md) · [Places](places.md) · [Alphabet](alphabet.md) · [Clones](clones-and-meteorites.md) · [Hard drive video](hard-drive-video.md) · [Other mysteries](other-finds.md) · **Check it yourself**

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
| `0x2B932451` | The model `masksnovelty_fr1_048`, in Camila's file |
| `0x1B64B98F` | A robe. Black in these outfits, white for some others |
| `0xD0F9A71F` | A suit jacket. Red in these outfits |

All of these are joaat hashes of the lowercase word.

| Mask model | What it is |
|---|---|
| `masksmasquerade_mr1_011_fc_un_full` | The long-eared mask with a strap, like on the slides |
| `masksnovelty_fr1_048_fc_un_full` | A simpler long-eared mask with an elastic band |

## Other files

| What | Where |
|---|---|
| The film on the projector | `pack/story000_restofworld/story000_restofworld.rpf/movies/cutscene_exclusive/puzzth_projector.bk2` |
| The hard drive video | `pack/story000/story000.rpf/movies/cutscene_exclusive/air_drone_ext_bnk1_01.bk2` to `03` |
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

## The ringing phones

`vicerpf convert` also turns the sound settings into text: `audio.rpf/224809cfb0444ed7.rpf/1f59393d72ae05bb`. Follow the `uses` lines from one item to the next:

| Item | What it is |
|---|---|
| `0x28FB5F1B`, `0x109FFF97`, `0xFE695B2A` | The three places the ring comes from. Position and size are four numbers from byte 40 |
| `0xA352A81A` | The group all three share |
| `0xA26FB14D` | The rule: distances at byte 60 and 64, hours in minutes at byte 68 and 70, pause at byte 76 |

---

**Back to:** [Home](../README.md)
