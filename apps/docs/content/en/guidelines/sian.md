<!-- translated-from: packages/ui/guidelines/sian.md sha1:56030b8eb3e6 -->
# Mockups

Screen mockups are made only with `@dokdo2013/hana-ui-sian`. A mockup made in a drawing tool, in hand-written HTML and CSS, or as a written description loses its look on the way to the implementation, and a screen that differs from the approved one still passes the tests. The rules in this document close both paths.

## Principles

1. **Same material**: a mockup lives in a `sian/` folder inside the repository and is drawn with the same Hana UI version, app parts, and app CSS as the real app. Mockup screens use only Hana UI components and the app's real parts.
2. **Same environment**: mockup shots, baselines, and CI comparisons all render in the same official Playwright container. The default combinations are light and dark, 1440 and 390 wide.
3. **Approval covers structure and finish**: an approved mockup is a promise to build the screen exactly as it looks, not just with the same structure. To build it differently, change the mockup and get it approved again.
4. **Approved images are locked**: `hana-sian approve` records image hashes and the approval quote (the approver's words, verbatim) in `approval.json`. CI checks with `verify` that the images have not changed and with `check` that the mockup source has not changed since approval.
5. **The implementation is compared to the approved images**: render the implementation with the same fixtures as the mockup and compare it with `expectSian`. A difference above 0.1% fails. Never overwrite the baseline with a fresh shot of the implementation.
6. **Fix missing data in the data**: if the real data lacks something the mockup shows (tables, charts, previews), do not shrink the screen; leave the data work instead.

## Not allowed

- HTML mockup files, `<style>`, `dangerouslySetInnerHTML`, `<iframe>`, or overriding Hana UI internal classes (`h-*`) in the mockup folder.
- Colour, typography, borders, shadows, custom properties, or `!important` in mockup CSS. Mockup CSS only does layout.
- Imitating a missing component inside a mockup. Stop as the [AI working rules](./AGENTS.md) say and add it to Hana UI first.
- Text that explains the screen inside a mockup. The board shows only screen numbers and names.

## Steps

1. `hana-sian init`, then put the same CSS and providers as the real app entry point in `main.tsx`.
2. `defineSian` in `sian/<slug>/<slug>.sian.tsx` (slug = folder name), with fixtures in the same folder.
3. `hana-sian lint` (zero violations), then `hana-sian shot` (work VM or CI), then review the board image.
4. Approval, then `hana-sian approve <slug> --quote "..."`, then commit.
5. Ship the implementation PR together with an `expectSian` comparison test.

## Related

- [Quality Bar](./quality-bar.md) condition 12
- Package description: `@dokdo2013/hana-ui-sian` README
