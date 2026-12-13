# The showcase page is dev only

Date: 2026-12-13 · Status: active

## Decided

One route shows every token and component live, in light and dark. It works in `npm run dev` and returns 404 in a production build. It is for looking. Rules and reasons stay in `DESIGN.md` and in this folder.

## Why

The repo is public and the site is a portfolio. A token page on the live site would be one more public page to keep polished, and it would show components that no page uses yet. In development it does its job: a quick look at what exists before building something new.

## Rejected

- A public `/designsystem` page: extra surface to maintain and to index.
- Storybook: a second build tool and a set of dependencies for a site with about 45 component files.
