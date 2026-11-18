# Project Instructions

## Project Structure
- This is a static Japanese-language website built with HTML and CSS; there is no package manager or build step.
- `index.html` is the home page. Additional pages live in their own directories, such as `company/index.html` and `recruit/index.html`.
- Shared styles are in `css/style.css`; page-specific styles should be scoped to that page where practical.
- Images and other static assets live in `images/`.

## Editing Guidelines
- Preserve the existing plain HTML/CSS approach and the site's Japanese content and visual conventions.
- Keep navigation and asset paths consistent with the existing root-relative URLs (for example, `/company` and `/css/style.css`).
- Reuse existing classes and shared styles before adding new ones. Avoid unrelated redesigns or dependencies.
- Keep changes focused on the requested page or behavior, and preserve accessibility basics such as semantic elements and descriptive image `alt` text.

## Verification
- There are no configured build, test, or lint commands. For HTML or CSS changes, inspect the affected page and shared stylesheet for consistency, and check relevant links and assets in a browser when available.
- Do not report a build or test as passing unless a corresponding command is introduced and run.