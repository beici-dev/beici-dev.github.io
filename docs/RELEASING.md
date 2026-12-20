# Releasing and archiving

Each released version of the site is archived on Zenodo and gets a DOI. The
concept DOI identifies the project; the version DOI identifies one release.

## One-time setup

1. Log in to Zenodo, open **Settings → GitHub**, and enable
   `beici-dev/beici-dev.github.io`. Zenodo then archives every GitHub Release
   of this repository automatically.
2. Check that `.zenodo.json` is present and correct before the first release;
   Zenodo reads it for title, creators, license and keywords.

## Release checklist

1. **Bump the version** in `package.json` (and keep `CITATION.cff` in sync).
2. **Update `CHANGELOG.md`** with a dated entry.
3. **Build and check** locally:
   ```powershell
   npm ci
   npm run build
   ```
4. **Commit** the version bump and changelog.
5. **Tag and release**:
   ```powershell
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push origin main --tags
   gh release create vX.Y.Z --title vX.Y.Z --notes-file CHANGELOG.md
   ```
6. **Wait for Zenodo** to archive the release, then copy the two DOIs:
   - version DOI (this release),
   - concept DOI (all versions).
7. **Fill the DOI back in**:
   - `CITATION.cff` (`doi:`, `date-released:`) and `README.md`;
   - the site footer or About page, as a DOI badge linking to
     `https://doi.org/<version DOI>`;
   - commit and push.
8. **Verify**: the Zenodo record is Public and Open Access, the creator is
   `beici-dev`, the license is MIT, and the DOI resolves.

## If the GitHub integration is unavailable

1. Create the release archive:
   ```powershell
   git archive --format=zip --prefix=beici-dev.github.io-<version>/ -o beici-dev.github.io-<version>.zip HEAD
   ```
2. Ask the user to log in to Zenodo and upload the ZIP as a new version of the
   existing record (or as a new upload if none exists), copying the metadata
   from `.zenodo.json`.
3. Continue from step 6 above.
