# Film controls sit in the corner, over a film that never dims

Date: 2026-12-28 · Status: active

## Decided

- `FilmPlayer` never dims the film. The buttons carry their own dark ground.
- Pause and sound sit in the bottom left corner, full screen in the bottom right, 44 px each.
- Full screen shows the whole film with the same controls. An iPhone cannot do that for a page element, so it opens the film in its own player.
- They show while the pointer moves over the film, and hide 2 seconds after it stops. They stay while the pointer is on a button, on keyboard focus, and when the film is stopped.
- They do not show while the film loads. If the browser refuses autoplay, they do.
- This holds for both films, Varv and Transcript.

## Why

The owner clicks a project card in the middle of the screen, so the pointer lands on the film, and the first impression of the page was a dimmed video. The film was also dimmed while it loaded, wherever the pointer was.

## Rejected

- Full screen in the top right corner: players keep it in the bottom right, so that is where people look.
- Large buttons in the middle: they cover the film, and need the dimming to stand out.
