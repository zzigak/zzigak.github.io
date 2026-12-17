# Publication entry references and local presets

Reviewed live pages, rendered screenshots, HTML structure, and computed CSS on
17 December 2026. Measurements below are from a 1440 px desktop viewport.
Sophie appeared twice in the request, so there are four distinct references.

A “row” here means a content block, not a guaranteed physical line. Long titles
and author lists wrap. Font metrics, available column width, and thumbnail size
change how many lines are visible. None of the four sites puts a border or card
background around every publication entry. Borders, where present, frame images
or small resource buttons.

## What the reference pages do

| Reference | Text blocks, in order | Type and emphasis | Image treatment | Spacing and color |
| --- | --- | --- | --- | --- |
| [Minchen Li](https://www.cs.cmu.edu/~minchenl/) | Title → authors → venue and resource buttons together. Three blocks, with wrapping as needed. | Helvetica Neue/Helvetica. Title 18 px, bold 700 inside an h4. Authors and venue 14 px / 20 px line height; own name 700; venue italic. Resource buttons 12 px / 18 px. | About 263 px frame at this viewport, in a quarter-width Bootstrap column. Natural image ratio, 4 px white padding, 1 px #ddd frame, 4 px corners. No surrounding row card. | 30 px between image and text columns. Title has 10 px above/below; author paragraph 10 px below; trailing paragraph and break add breathing room. Text #333, resources #337ab7 on #efefef buttons. |
| [Sophie L. Wang](https://www.sophielwang.com/research) | Title → authors → italic venue and bracketed resources together. Three blocks. | Warnock Pro font stack, visibly serif in the rendered page. Title 16 px / 22 px, weight 600; authors 14 px / 20 px, own name 600; venue 14 px italic. Resource links use a 14 px monospace font. | 160 px image column; natural aspect ratio, contain, maximum 112 px high. No border, background, shadow, or rounded frame. Image column disappears at 767 px and below. | 24 px image/text gap, 28 px between entries. Authors begin 2 px below the title; metadata has a small gap. Black text, teal #0d9488 bracketed links with dotted underlines. |
| [Alexei Efros](https://people.eecs.berkeley.edu/~efros/) | Linked title → authors → venue; occasional extra resource or note lines. Usually three main blocks. | Helvetica, 16 px, tight normal line height. Title 700 and blue. Authors 400, linked coauthors blue, own name plain. Venue often italic, but formatting varies across entries. | Large rectangular teasers, commonly 120–130 px high. Widths vary; the first is 250 × 120 px. No CSS frame or rounded corners; some image files contain their own decoration. | A two-column HTML table, with 15 px cellspacing. Large image column and a generous space before text. Black text and strong #0000c8 blue links. No row divider. |
| [Owen Oertell](https://owenoertell.com/) | Title → authors → italic venue and bracketed resources → short abstract. Four blocks, often 6–8 visible lines with wrapping. | System sans. Title 16 px / 22 px, weight 500. Authors and metadata 14 px / 20 px, weight 400. Own name is not bold. Abstract 14 px / 22.75 px. Long author lists may use an abbreviated presentation. | 140 px wide, natural aspect ratio, contain. Image has a 1 px #e5e7eb border and 6 px corners. Image aligns with the top of the text. No full-row card. | 20 px image/text gap, 24 px between entries. Small 2–4 px text gaps. Title black, authors/venue/abstract #737373, resource links #a3a3a3. |

These are observations of the pages, not claims about the authors' intentions.
Their design consequences are different: Minchen gives the teaser and resource
buttons more visual presence; Sophie combines compact metadata with clear type
hierarchy; Efros makes project titles and images prominent; Owen gives readers
more explanation before they open a project.

## Presets on this homepage

Open **Appearance → Advanced customization**. Click a named preset button to apply it immediately. The active preset is
visibly selected. Square · muted text is the published default, and all choices are stored in the
existing `ziga-appearance` browser preference. Use the reference link beneath a
preset to open the corresponding source page.

- **Current:** original 100 × 100 cropped thumbnails, 24 px gap, 20 px medium title,
  muted 16 px author/venue text, bold underlined own name, separate blue resource
  row. Four text blocks. This mode uses the original rules unchanged.
- **Hybrid:** the current 20 px medium titles, muted author text, bold underlined
  own name, and blue links, combined with a 140 px uncropped image column and
  venue/resources on one wrapping row. No teaser frame or summary. Mobile uses
  88 px previews and an 18 px title.
- **Minchen · framed:** 210 px image column with a padded frame, 18 px bold titles,
  14 px body, bold own name, italic venue and small resource buttons on the same
  wrapping row. Natural image content is shown in full. Columns stack on phones.
- **Sophie · serif:** 160 px image column, 16 px serif titles, 14 px authors,
  bold own name, italic venue and bracketed monospace links in this site’s theme accent. 28 px row gaps;
  no image frame. Images hide below 768 px. Georgia is a locally available serif
  substitute; no licensed font from the reference is copied or requested.
- **Efros · large teasers:** 250 px image column, teasers up to 130 px high,
  16 px compact text, bold blue title and linked author names, regular own name.
  All of this site's existing resource links remain on a line below the venue.
  No image frame. Mobile image column reduces to 100 px instead of preserving
  the reference's wide table.
- **Owen · with summaries:** 140 px image column, thin frame and 6 px corners,
  16 px medium titles, 14 px muted metadata, regular own name, bracketed links,
  and a short project summary. All existing authors remain visible. Mobile images
  reduce to 88 px. Summaries are short adaptations of project descriptions, not
  copied abstracts.

The preset styles apply only to publications. The original highlighted paper's
#fcf9e1 fill, #e3d7ba 2 px border, square corners, padding, and shadow remain the
same. Its interior typography follows the selected preset. Dark mode remains
black and uses lighter text/accent colors outside the highlighted box. The
portrait cloth, its material/backend, photo choices, and hidden Peef switch are
unchanged. Switching publication presets does not reset or recreate the cloth.

The current site retains each original publication title, author list, venue,
resource link, and project media source across all six modes. Image sizes are
adapted to this site's existing sidebar and 905 px publication column; these
presets do not reproduce the entire reference site's page layout.

## Recommendation

Start with **Hybrid** to retain the existing visual identity while combining
venue and resources and showing uncropped project previews. Try **Sophie** for a concise list with stronger separation between title,
authors, and resources. It fits the existing sidebar and gives every image its
full aspect ratio. Try **Owen** if the priority is making the projects legible to
readers who do not already know the work; the extra summary adds reading time
and page height. Minchen is useful for larger visual previews and clear resource
buttons. Efros offers the strongest blue-title emphasis.

Implementation: `publication-styles.css`, the controls and metadata wrappers in
`index.html`, and the `publications` preference in `js/appearance.js`. Set
`DEFAULT_APPEARANCE.publicationPreset` to change the author default later; existing
visitors can still have a saved override.

The dropdown and arrow buttons were replaced with direct preset buttons after a
report of unresponsive controls. The changed appearance script and publication
stylesheet use content-hashed local query strings, preventing an older cached
asset from being reused after a normal reload. The exact stale-page failure was
not reproduced in a fresh browser context; browser checks exercise actual clicks
and assert computed layout and active-button changes.

## Independent controls

Appearance now keeps a starting preset plus eleven independent overrides. “Preset”
on a control follows the starting style. Overrides stay when switching presets,
and are saved together in `ziga-appearance.publicationOptions`. “Reset adjustments”
clears overrides while keeping the selected preset.

| Control | Choices |
| --- | --- |
| Image shape | Preset, square crop, wide 16:9 crop, natural uncropped ratio |
| Typography | Preset, current font/sizes/spacing, Sophie font/sizes/spacing |
| Resource links | Preset, current blue, current font with brackets, Sophie theme-colored bracketed monospace/dotted underline, quiet brackets, small buttons |
| Link underline | Preset, none, solid, dotted |
| Venue | Preset, regular, italic |
| Text color | Preset, dark text with colored links, one color including links |
| Image size | Preset, original 100/72 px, previous larger 140/100 px, large 200/140 px (desktop/phone) |
| Image border | Preset, none, thin, padded |
| Space between entries | Preset, compact 16 px, normal 24 px, airy 36 px |
| Venue and resources | Preset, same wrapping row, separate rows |
| Own-name emphasis | Preset, plain, bold, underline, both |

Image size is directly below image shape. The first seven controls are shown
directly; border, spacing, metadata and author emphasis are under “Borders,
spacing, and emphasis”. Explicit image choices also show images in the Sophie
preset on phones, where its default otherwise hides them. Typography changes affect
publication font family, sizes, weights, line heights, text margins, and entry spacing; the monospace type in Sophie resource links belongs to that
link style and can be mixed with the current body font.

“Try your mix” selects Hybrid with current-size square images, the current typography, bracketed current-font links,
an italic venue, and one color. In light mode, dark-text and one-color options
use true black. In dark mode they use white; the yellow highlighted entry keeps
black text for contrast. Dark text leaves the selected resource accent intact;
one color makes those links black/white too. Borders, highlight fill, highlight
shadow and padding, portrait cloth, and publication content remain unchanged.

The override stylesheet is `publication-options.css`. The appearance script and
changed stylesheets retain content-hashed local URLs to prevent stale assets.

Sophie resource links use the bracketed monospace/dotted-underline treatment with
this site's theme accent, including when Sophie is the starting preset. The
reference's teal color is not imported. “Current” typography restores the
original 20 px / 24 px medium title, 16 px authors and metadata, 12 px title
margin, and 24 px desktop entry gaps; “Sophie” uses 16 px / 22 px titles and
14 px / 20 px metadata. Separate spacing/emphasis controls can still override
those choices. Current image size is explicitly 100 px on desktop and 72 px on
phones, matching the original square thumbnails.

Image size is now beside shape rather than hidden in the extra controls. The
visible labels show the actual desktop/phone pixel values. Mobile no longer
caps Previous and Large at the same size. The size and aspect controls work
independently for square, wide and natural images and preserve the saved choice.

“Current + [ ]” is the middle resource-link style: the current site's sans font,
16 px type and 24 px line height, with square brackets and the theme accent.
“Link underline” independently offers Preset, None, Solid and Dotted. None also
removes an existing first-link underline and stays unadorned on hover. All link
looks and underline choices retain their original destinations and persist.

## Saved styles and published default

Square · muted text is the author default. The hats portrait and light theme are
the default appearance. Existing visitor choices remain stored per browser.
The main Appearance menu keeps four saved publication styles plus Original:

| Style | Image | Typography and resources | Color |
| --- | --- | --- | --- |
| Square · muted text | 100px square, 72px on phones | Hybrid, Current typography, Current + [ ], preset underline, italic venue | Muted author/venue text, theme-colored links |
| Square · dark text | Same square sizes | Same | Primary black/white text, theme-colored links |
| Wide · muted text | 200px wide, 140px on phones | Same | Muted author/venue text, theme-colored links |
| Wide · dark text | Same wide sizes | Same | Primary black/white text, theme-colored links |
| Original | Original layout and type hierarchy | No custom overrides | Original theme hierarchy |

All earlier presets and mix-and-match controls remain under Advanced
customization. A saved style clears stale overrides so it restores the captured
combination exactly. Theme and portrait choices stay independent.

Dedicated square/wide images now replace generic crops for Librarian and
MPMWorlds; 4DCodeBench uses its bunny artwork for wide entries. The original
publication layout remains available with the updated project figures.

## Local-only author controls

The published page contains no Appearance menu, saved-style buttons, or Advanced
customizer, and it ignores old browser appearance preferences. The chosen Square
muted layout is represented directly by index.html's root attributes. On a
localhost preview, js/local-preview.js loads dev/appearance-panel.html and the
existing appearance controller. Square dark and all other saved configurations
remain available there and in source control.
