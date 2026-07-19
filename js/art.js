/* PINKY · Textile art engine
   Every visual on the site is woven, not photographed:
   a two-tone silk ground + one of four heritage motifs,
   rendered as inline SVG so nothing ever fails to load. */

(function (global) {
  let uid = 0;

  const MOTIFS = {
    /* Phool: phulkari-style diamond flowers on a grid */
    phool(id) {
      return `
        <pattern id="m${id}" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#E9CF96" stroke-width="1" opacity=".5">
            <path d="M36 12 L54 36 L36 60 L18 36 Z"/>
            <path d="M36 22 L46 36 L36 50 L26 36 Z"/>
          </g>
          <circle cx="36" cy="36" r="2.2" fill="#E9CF96" opacity=".65"/>
          <circle cx="0" cy="0" r="1.4" fill="#E9CF96" opacity=".4"/>
          <circle cx="72" cy="0" r="1.4" fill="#E9CF96" opacity=".4"/>
          <circle cx="0" cy="72" r="1.4" fill="#E9CF96" opacity=".4"/>
          <circle cx="72" cy="72" r="1.4" fill="#E9CF96" opacity=".4"/>
        </pattern>`;
    },
    /* Jaal: zardozi lattice */
    jaal(id) {
      return `
        <pattern id="m${id}" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#E9CF96" stroke-width=".9" opacity=".45">
            <path d="M28 0 C40 14 40 42 28 56 C16 42 16 14 28 0 Z"/>
            <path d="M0 28 C14 16 42 16 56 28 C42 40 14 40 0 28 Z"/>
          </g>
          <circle cx="28" cy="28" r="1.8" fill="#E9CF96" opacity=".6"/>
        </pattern>`;
    },
    /* Paisley: ambi / boteh rows */
    paisley(id) {
      return `
        <pattern id="m${id}" width="64" height="84" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#E9CF96" stroke-width="1" opacity=".5">
            <path d="M32 14 C46 18 48 36 38 46 C30 54 20 50 20 40 C20 32 28 28 32 34"/>
            <path d="M32 56 C46 60 48 78 38 88 C30 96 20 92 20 82 C20 74 28 70 32 76" opacity=".6"/>
          </g>
          <circle cx="30" cy="38" r="1.6" fill="#E9CF96" opacity=".55"/>
        </pattern>`;
    },
    /* Bandhani: tie-dye dot clusters */
    bandhani(id) {
      return `
        <pattern id="m${id}" width="48" height="48" patternUnits="userSpaceOnUse">
          <g fill="#E9CF96">
            <circle cx="12" cy="12" r="2.4" opacity=".5"/>
            <circle cx="12" cy="12" r="5.5" fill="none" stroke="#E9CF96" stroke-width=".8" opacity=".3"/>
            <circle cx="36" cy="36" r="2.4" opacity=".5"/>
            <circle cx="36" cy="36" r="5.5" fill="none" stroke="#E9CF96" stroke-width=".8" opacity=".3"/>
            <circle cx="36" cy="12" r="1.3" opacity=".3"/>
            <circle cx="12" cy="36" r="1.3" opacity=".3"/>
          </g>
        </pattern>`;
    }
  };

  /* Build a woven-silk SVG panel.
     opts: silk [c1,c2], motif key, seed (varies sheen angle), label (a11y) */
  function weave(opts) {
    const id = ++uid;
    const [c1, c2] = opts.silk;
    const motif = MOTIFS[opts.motif] ? opts.motif : "phool";
    const angle = 20 + ((opts.seed || id) * 37) % 50;
    const label = opts.label ? `role="img" aria-label="${opts.label}"` : 'aria-hidden="true"';
    return `
    <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" ${label}
         style="position:absolute;inset:0;width:100%;height:100%">
      <defs>
        <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c1}"/>
          <stop offset="1" stop-color="${c2}"/>
        </linearGradient>
        <linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="0"
                        gradientTransform="rotate(${angle} .5 .5)">
          <stop offset=".38" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".5"  stop-color="#fff" stop-opacity=".10"/>
          <stop offset=".62" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="v${id}" cx=".5" cy=".42" r=".85">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1"   stop-color="#000" stop-opacity=".45"/>
        </radialGradient>
        ${MOTIFS[motif](id)}
      </defs>
      <rect width="600" height="800" fill="url(#g${id})"/>
      <rect width="600" height="800" fill="url(#m${id})"/>
      <rect width="600" height="800" fill="url(#s${id})"/>
      <rect width="600" height="800" fill="url(#v${id})"/>
      <rect x="14" y="14" width="572" height="772" fill="none"
            stroke="#E9CF96" stroke-opacity=".28" stroke-width="1"/>
    </svg>`;
  }

  /* Decorative mandala used in the hero */
  function mandala() {
    let rings = "";
    for (let i = 0; i < 24; i++) {
      const a = (i * 15 * Math.PI) / 180;
      const x = 300 + Math.cos(a) * 210;
      const y = 300 + Math.sin(a) * 210;
      rings += `<path d="M300 300 Q ${300 + Math.cos(a - 0.18) * 150} ${300 + Math.sin(a - 0.18) * 150} ${x} ${y}
                       Q ${300 + Math.cos(a + 0.18) * 150} ${300 + Math.sin(a + 0.18) * 150} 300 300 Z"
                 fill="none" stroke="#C9A15E" stroke-width=".8" opacity=".55"/>`;
    }
    return `
    <svg viewBox="0 0 600 600" aria-hidden="true">
      <g class="mandala-spin" style="transform-origin:300px 300px">
        <circle cx="300" cy="300" r="252" fill="none" stroke="#C9A15E" stroke-width=".7" opacity=".4"/>
        <circle cx="300" cy="300" r="238" fill="none" stroke="#C9A15E" stroke-width=".5" opacity=".3" stroke-dasharray="2 7"/>
        ${rings}
        <circle cx="300" cy="300" r="72" fill="none" stroke="#E9CF96" stroke-width=".8" opacity=".5"/>
        <path d="M300 240 L318 300 L300 360 L282 300 Z" fill="none" stroke="#E9CF96" stroke-width="1" opacity=".7"/>
      </g>
    </svg>`;
  }

  global.PinkyArt = { weave, mandala };
})(window);
