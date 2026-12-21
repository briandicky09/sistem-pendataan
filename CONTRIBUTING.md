# Contributing to sistem-pendataan

Thank you for contributing to **sistem-pendataan**.

## Checks Before Submitting a PR

1. Check JavaScript syntax across `assets/js/*.js`:
   ```bash
   find . -type f -name '*.js' -not -path './.git/*' -print0 | xargs -0 -n1 node --check
   ```
2. Verify all internal HTML page links and asset references resolve to existing files.

## Guidelines

- Keep pull requests focused on a single feature or bug fix.
- Verify all pages (`index.html`, `data-dosen.html`, `data-mahasiswa.html`, `input-dosen.html`, `input-mahasiswa.html`, `documentation.html`, `live-preview.html`) after edits.
