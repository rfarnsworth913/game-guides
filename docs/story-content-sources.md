# Story-guide content sources

Inventory: November 28, 2026. Read-only scan of all games' stored story guides: **30 domains, 1,512 URL references**. Counts include repeated URLs, group/header links, Markdown links and artwork attribution; they are not counts of distinct pages or tasks. No catalog records were changed.

## Content destinations

| Domain | System | Badge | References |
| --- | --- | --- | ---: |
| acecombat.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 46 |
| endfield.wiki.gg | Wiki (wiki.gg / MediaWiki) | Wiki | 28 |
| game8.co | Guides | Game8 | 320 |
| genshin-impact.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 676 |
| honkai-star-rail.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 12 |
| mangadex.org | Manga / comics | MangaDex | 1 |
| neoseeker.com | Guides / walkthroughs | Neoseeker | 41 |
| neverness-to-everness.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 24 |
| powerpyx.com | Guides / walkthroughs | PowerPyx | 3 |
| reddit.com | Community | Reddit | 4 |
| seiya-saiga.com | Guides / walkthroughs | Seiya-Saiga | 1 |
| wutheringwaves.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 64 |
| youtube.com | Video | YouTube | 196 |
| zenless-zone-zero.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 54 |

Some of these counts also include artwork attribution and notes. The following domains currently occur only in artwork source URLs or icon URLs:

| Domain | System | Badge if used as a content link | References |
| --- | --- | --- | ---: |
| genshin.hoyoverse.com | Official game website | HoYoverse | 2 |
| genshinresource.tumblr.com | Community blog | Tumblr | 2 |
| hoyolab.com | Community | HoYoLAB | 4 |
| ibb.co | Image hosting | ImgBB | 1 |
| nte.perfectworld.com | Official game website | Perfect World | 1 |
| ourplay.net | Gaming website | OurPlay | 1 |
| pixiewall.com | Artwork / wallpapers | PixieWall | 1 |
| pixiv.net | Artwork | Pixiv | 12 |
| playground.ru | Gaming website | PlayGround | 1 |
| rare-gallery.com | Artwork / wallpapers | Rare Gallery | 1 |
| static.wikia.nocookie.net | Wiki image hosting | Wikia Images | 6 |
| vsthemes.org | Artwork / themes | VSThemes | 1 |
| wall.alphacoders.com | Artwork / wallpapers | Alpha Coders | 3 |
| wiki.hoyolab.com | Wiki | Wiki | 1 |
| x.com | Social | X | 4 |
| zenless.hoyoverse.com | Official game website | HoYoverse | 1 |

## Shared display rules

All story-guide templates use the same source classifier and vector icons for ordinary content rows, including objectives inside routes. Linked group titles, main-quest headers, secondary headings, route titles and artwork attribution retain their existing presentation; source badges are not inserted into header links.

Badges retain the source name and expose the system/domain in their tooltip. Wiki sources share an open-book icon; guide sites use a document; videos use a play icon; manga uses panels; community/social sites use a message bubble; official sites use a shield; artwork sites use an image; unknown sites use a globe and their hostname. Every icon occupies the same **23 × 18 px badge**. The wiki book fills that space so its visible outline matches the YouTube badge; other inner glyphs use 16 × 16 px. Neutral icons use theme colors; YouTube and Bilibili retain their recognizable provider colors.

Known domains match only exact hosts or their subdomains. Lookalike hosts such as `youtube.com.unrelated.example` use the generic website badge. HTTP/HTTPS links are supported; non-web URLs and internal navigation do not create source badges. New unknown domains work immediately with the website fallback. Additional supported platforms include Bilibili, Vimeo, Twitch, Wikipedia, Miraheze, `.wiki` sites and IOP Wiki.

The source registry and icon paths live in `projects/lib/constants/story-link-sources.constants.ts`; `StoryLinkSource` lives in `projects/lib/types/story-link-source.type.ts`; classification lives in `projects/common/quests/story-link-source.ts`. The shared `StorySourceIcon` renders inline SVGs without downloading favicons or changing stored URLs. Thumbnails and row density are independent of the source badge and shared across templates; see [shared template presentation](story-navigation.md#shared-template-presentation-and-thumbnails).

To refresh the inventory against the configured database:

```powershell
npx tsx projects/middleware/scripts/audits/story-link-sources.ts
```

This script reads shared story content only and reports domains, systems, counts, game IDs and field names. It does not fetch remote pages, mutate the database or read account progress.
