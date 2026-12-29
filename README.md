# Athlite

Basketball courts in Lagos. For the Love of Sports.

## Adding photos
Create a folder called `photos` next to `index.html`. Use these exact names, all lowercase, ending in `.jpg` (not `.JPG`, `.jpeg` or `.heic`).

- General: hero.jpg, players.jpg, event.jpg, owners.jpg, partner.jpg
- Athlete stories: story-1.jpg, story-2.jpg, story-3.jpg
- Courts: american-cola.jpg, rowe-park.jpg, campos.jpg, unilag.jpg, ymca.jpg, abalti.jpg, 1004-estate.jpg, irep.jpg, sinari-daranijo.jpg, leisure-park.jpg, abesan.jpg, ejigbo.jpg, oworonshoki.jpg

Extra photos of a court are numbered, like american-cola-2.jpg, and listed in the Photos section of its page.

Aim for landscape photos, about 1600px wide and under 500KB. Only use photos you took or have permission to use.

## Files
- One .html file per page. `index.html` is the home page.
- `styles.css`: colours, fonts and layout for every page.
- `brand.css`: the brand guide look (colours, fonts, logo), used by the home page. Fonts are in `fonts`, logo files in `brand`.
- `script.js`: court search, filters, nearest first, and the forms.
- The menu and footer are repeated in each .html file, so change them in all files (find and replace).
- Forms save to a Google Sheet. The link that connects them is `FORM_URL` in `script.js`.
- To add a court: copy a court page, edit it, add a line to the list in `script.js`, and update the counts on `index.html` and the area buttons on `courts.html`.
