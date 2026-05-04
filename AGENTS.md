# AGENTS.md

## Cursor Cloud specific instructions

This repository is a minimal static HTML site containing a single privacy policy page (`index.html`) for the "سبح بحمد ربك" mobile app.

### Running the application

Serve the page with any static HTTP server from the workspace root:

```bash
python3 -m http.server 8080
```

The page is then accessible at `http://localhost:8080/`.

### Notes

- There are no build steps, linting tools, test frameworks, or package managers in this repo.
- The HTML references `styles.css` via a `<link>` tag but that file does not exist in the repo; the page still renders correctly due to inline `<style>` rules.
- No external services or databases are required.
