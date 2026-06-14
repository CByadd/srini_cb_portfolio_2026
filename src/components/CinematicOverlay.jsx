/**
 * CinematicOverlay — Atmospheric visual layer
 * 
 * Renders three fixed overlays:
 * 1. Film grain (animated noise texture)
 * 2. Cinematic vignette (radial edge darkening)
 * 3. Scan lines (subtle horizontal lines)
 * 
 * All layers are pointer-events-none and purely decorative.
 * Styles are defined in App.css.
 */
export default function CinematicOverlay() {
  return (
    <>
      {/* Scan lines — lowest layer */}
      <div className="scan-lines" aria-hidden="true" />

      {/* Cinematic vignette */}
      <div className="cinematic-vignette" aria-hidden="true" />

      {/* Film grain — top layer */}
      <div className="film-grain" aria-hidden="true" />
    </>
  )
}
