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

## Interim archival identifier without credentials

Software Heritage archives public repositories without any login and issues a
permanent SWHID:

```powershell
# request a save (once), then read the latest visit
curl.exe -X POST "https://archive.softwareheritage.org/api/1/origin/save/git/url/https%3A%2F%2Fgithub.com%2Fbeici-dev%2Fbeici-dev.github.io%2F"
curl.exe "https://archive.softwareheritage.org/api/1/origin/https%3A%2F%2Fgithub.com%2Fbeici-dev%2Fbeici-dev.github.io/visit/latest/"
```

Record the `snapshot` field as `swh:1:snp:<hash>` in `README.md` and
`CITATION.cff`. It is not a DOI, but it is a permanent, resolvable archive of
the exact commit history and can be cited until Zenodo is available.

## If the GitHub integration is unavailable

1. Create the release archive:
   ```powershell
   git archive --format=zip --prefix=beici-dev.github.io-<version>/ -o beici-dev.github.io-<version>.zip HEAD
   ```
2. Ask the user to log in to Zenodo and upload the ZIP as a new version of the
   existing record (or as a new upload if none exists), copying the metadata
   from `.zenodo.json`.
3. Continue from step 6 above.
