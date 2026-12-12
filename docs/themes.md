# Runtime themes

Open **Settings → Interface** and choose a theme. Selection applies immediately; no page reload or reconnection is required.

| Theme | Appearance |
| --- | --- |
| Retro | Original green CRT styling and tactile controls |
| Flight | Default green/orange technical interface |
| Evangelion Original | Amber command plates, vector seven-segment readouts, calibrated scales, mitred controls and bilingual instrument legends |
| Evangelion Modern | Matte charcoal panels, neutral type, vector readouts and calibrated scales with quieter graphic framing |

The Evangelion variants draw visual inspiration from [Evangelion UI by ff.bio](https://www.ff.bio/ui/evangelion). They use Retrograde's existing Svelte components; no React runtime or component library is added.

## Preferences and compatibility

`appearance.theme` is a per-printer preference in the existing Moonraker settings document. It follows the same synchronization, local caching and conflict-resolution rules as fonts, layouts and cameras. Both single-printer and workspace exports include it. Theme selection does not change printer commands, panel order, camera scanlines, or heading-font overrides.

Exports made before runtime themes have no `appearance.theme`; they continue using the build default. The previously exported `global.theme` field was build metadata, never an operative runtime selection, and is not migrated into printer preferences. This prevents old metadata from unexpectedly changing the appearance.

`APP_THEME` remains supported for deployment defaults. Accepted values are `retro`, `flight`, `eva-original` and `eva-modern`; the default is `flight`. A saved per-printer choice takes precedence. **Reset theme** selects the build default while preserving the other appearance preferences.

## Extending themes

Register a stable ID in `src/lib/themes.js`, add a `:root[data-theme=…]` token set and scoped presentation rules, and import the stylesheet in `App.svelte`. All registered themes ship together. Theme IDs are validated on imports and remote database reads. Use semantic colour tokens for sensor lines and states; keep cosmetic decoration separate from actual status. Honour user font overrides, keyboard focus, reduced motion and camera suspension.

Validation uses a local Moonraker simulator, automated persistence/import tests, and Chrome desktop and phone layouts. No live printer operations are needed to switch or test a theme.

## Instrument graphics

The two Evangelion themes render time estimates, temperatures, positions and speed/flow values with vector seven-segment digits. The same underlying values remain available as accessible text. Heater scales use the configured maximum temperature; the white triangle marks the current target, and unknown calibration suppresses the scale. Speed/flow meters use the existing gauge ranges and warning thresholds. These graphics are readouts, not extra controls. Numeric target entry and sliders retain their existing behaviour.

Panel subtitles repeat the section names in Japanese as decorative legends. Camera brackets are static framing, with no connection to the stream lifecycle. No simulated traces or invented status values are added.
