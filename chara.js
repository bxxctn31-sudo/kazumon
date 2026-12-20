// カズモン（オリジナル）の 絵。CH.name(opts) → SVG文字列（viewBox 0 0 200 200）
const CH = (() => {
  const OL = '#4A3020';
  const g = (inner) => `<g stroke="${OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const eyes = (x1, x2, y, s = 1, angry = false) => `
    <ellipse cx="${x1}" cy="${y}" rx="${8 * s}" ry="${11 * s}" fill="#2B1B10"/><ellipse cx="${x2}" cy="${y}" rx="${8 * s}" ry="${11 * s}" fill="#2B1B10"/>
    <circle cx="${x1 + 2.5 * s}" cy="${y - 4 * s}" r="${3.2 * s}" fill="#fff"/><circle cx="${x2 + 2.5 * s}" cy="${y - 4 * s}" r="${3.2 * s}" fill="#fff"/>
    ${angry ? `<path d="M${x1 - 12} ${y - 18} L${x1 + 8} ${y - 11} M${x2 + 12} ${y - 18} L${x2 - 8} ${y - 11}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>` : ''}`;
  const cheeks = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="10" ry="6" fill="#FF8FA3" opacity=".75"/><ellipse cx="${x2}" cy="${y}" rx="10" ry="6" fill="#FF8FA3" opacity=".75"/>`;
  const mouth = (x, y) => `<path d="M${x - 8} ${y} q4 6 8 0 q4 6 8 0" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
  const plus = (x, y, r, fill) => `<path d="M${x - r * .35} ${y - r} h${r * .7} v${r * .65} h${r * .65} v${r * .7} h${-r * .65} v${r * .65} h${-r * .7} v${-r * .65} h${-r * .65} v${-r * .7} h${r * .65} z" fill="${fill}"/>`;
  const hat = (k) => k === 'cap' ? g(`<path d="M58 62 Q100 18 142 62 Z" fill="#E53935"/><path d="M130 58 Q160 60 168 70 L134 66 Z" fill="#E53935"/><circle cx="100" cy="30" r="6" fill="#fff"/>`)
    : k === 'crown' ? g(`<path d="M68 52 L74 20 L90 40 L100 14 L110 40 L126 20 L132 52 Z" fill="#FFD54F"/><circle cx="100" cy="36" r="5" fill="#E53935" stroke-width="3"/>`)
    : k === 'glasses' ? `<g stroke="${OL}" stroke-width="4" fill="rgba(255,255,255,.25)"><circle cx="78" cy="100" r="16"/><circle cx="122" cy="100" r="16"/><path d="M94 100 h12" /></g>` : '';

  // カズタイプ：プラッチ（たし算の しるしの 耳）
  function placchi(o = {}) {
    const c = o.color || '#FF7A45', d = '#E85A28';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<path d="M140 166 Q178 160 176 128" fill="none" stroke-width="9"/><path d="M140 166 Q178 160 176 128" fill="none" stroke="${c}" stroke-width="3"/>`)}
      ${g(plus(176, 122, 14, '#FFD54F'))}
      ${g(`<ellipse cx="78" cy="186" rx="15" ry="9" fill="${d}"/><ellipse cx="122" cy="186" rx="15" ry="9" fill="${d}"/>
        <ellipse cx="100" cy="150" rx="46" ry="38" fill="${c}"/>
        <ellipse cx="56" cy="148" rx="11" ry="15" fill="${c}"/><ellipse cx="144" cy="148" rx="11" ry="15" fill="${c}"/>`)}
      <ellipse cx="100" cy="160" rx="27" ry="22" fill="#FFF1E0"/>${plus(100, 160, 9, '#FFB385')}
      ${g(plus(58, 42, 18, c) + plus(142, 42, 18, c) + `<ellipse cx="100" cy="98" rx="62" ry="52" fill="${c}"/>`)}
      ${plus(58, 42, 8, '#FFD54F')}${plus(142, 42, 8, '#FFD54F')}
      ${eyes(78, 122, 98)}${cheeks(60, 140, 118)}${mouth(100, 116)}${hat(o.hat)}</svg>`;
  }
  // カズタイプ 進化：プラッチオ
  function placchio(o = {}) {
    const c = '#F4511E', d = '#C43C12';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<path d="M40 120 Q20 170 60 190 L140 190 Q180 170 160 120 Z" fill="#3949AB"/>`)}
      ${g(`<ellipse cx="78" cy="188" rx="16" ry="9" fill="${d}"/><ellipse cx="122" cy="188" rx="16" ry="9" fill="${d}"/>
        <path d="M58 140 Q100 110 142 140 L136 182 Q100 192 64 182 Z" fill="${c}"/>
        <ellipse cx="50" cy="146" rx="12" ry="18" fill="${c}"/><ellipse cx="150" cy="146" rx="12" ry="18" fill="${c}"/>`)}
      <path d="M78 150 h44 v30 h-44 z" fill="#FFF1E0"/>${plus(100, 165, 10, '#FF8A50')}
      ${g(plus(48, 34, 24, c) + plus(152, 34, 24, c) + `<ellipse cx="100" cy="92" rx="60" ry="50" fill="${c}"/>`)}
      ${plus(48, 34, 11, '#FFD54F')}${plus(152, 34, 11, '#FFD54F')}
      ${eyes(78, 122, 92, 1.05)}<path d="M64 76 L90 82 M136 76 L110 82" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>${cheeks(60, 140, 112)}
      <path d="M90 112 q10 9 20 0" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  }
  // カタチタイプ：カクリン（三角の 体・分度器の かんむり）
  function kakurin(o = {}) {
    const c = o.color || '#4CC26A';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<path d="M82 40 A20 20 0 0 1 118 40 Z" fill="#FFD54F"/><path d="M100 40 L100 26" />`)}
      ${g(`<ellipse cx="72" cy="186" rx="15" ry="9" fill="#2E9E4F"/><ellipse cx="128" cy="186" rx="15" ry="9" fill="#2E9E4F"/>
        <path d="M100 38 Q108 38 112 46 L178 168 Q182 182 166 182 L34 182 Q18 182 22 168 L88 46 Q92 38 100 38 Z" fill="${c}"/>
        <path d="M44 132 L22 150 L50 150 Z" fill="${c}"/><path d="M156 132 L178 150 L150 150 Z" fill="${c}"/>`)}
      <path d="M100 120 L136 176 L64 176 Z" fill="#E6F8E0" stroke="#BFE5B3" stroke-width="3" stroke-linejoin="round"/>
      <rect x="92" y="150" width="16" height="16" fill="none" stroke="#7CCB8A" stroke-width="3"/>
      ${eyes(84, 116, 104, .95)}${cheeks(70, 130, 122)}${mouth(100, 118)}${hat(o.hat)}</svg>`;
  }
  // ハカリタイプ：トケッタ（目ざまし時計の 耳・ものさしの しっぽ）
  function toketta(o = {}) {
    const c = o.color || '#46A6EE';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<rect x="132" y="138" width="54" height="16" rx="3" fill="#FFE082" transform="rotate(-24 132 146)"/>`)}
      <g stroke="${OL}" stroke-width="3" transform="rotate(-24 132 146)"><path d="M142 138 v7 M152 138 v5 M162 138 v7 M172 138 v5 M182 138 v7"/></g>
      ${g(`<circle cx="56" cy="52" r="18" fill="#FFD54F"/><circle cx="144" cy="52" r="18" fill="#FFD54F"/>
        <ellipse cx="78" cy="188" rx="15" ry="9" fill="#2C86CF"/><ellipse cx="122" cy="188" rx="15" ry="9" fill="#2C86CF"/>
        <ellipse cx="100" cy="122" rx="66" ry="64" fill="${c}"/>
        <ellipse cx="38" cy="136" rx="11" ry="15" fill="${c}"/><ellipse cx="162" cy="136" rx="11" ry="15" fill="${c}"/>`)}
      <circle cx="100" cy="152" r="26" fill="#fff" stroke="${OL}" stroke-width="4"/>
      <g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M100 129 v5 M100 170 v5 M77 152 h5 M118 152 h5"/><path d="M100 152 L100 138 M100 152 L111 158" stroke-width="4"/></g>
      ${eyes(78, 122, 96)}${cheeks(58, 142, 114)}${mouth(100, 112)}${hat(o.hat)}</svg>`;
  }
  // グラフタイプ：グラフィ（ぼうグラフの とさか）
  function graphy(o = {}) {
    const c = o.color || '#9C6ADE';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<rect x="70" y="30" width="16" height="30" rx="3" fill="#FF8A65"/><rect x="92" y="12" width="16" height="48" rx="3" fill="#FFD54F"/><rect x="114" y="38" width="16" height="22" rx="3" fill="#4DD0E1"/>`)}
      ${g(`<path d="M44 112 Q10 96 18 70 Q40 84 56 98 Z" fill="#D7C2F5"/><path d="M156 112 Q190 96 182 70 Q160 84 144 98 Z" fill="#D7C2F5"/>
        <ellipse cx="80" cy="186" rx="14" ry="9" fill="#7A48BF"/><ellipse cx="120" cy="186" rx="14" ry="9" fill="#7A48BF"/>
        <ellipse cx="100" cy="122" rx="60" ry="64" fill="${c}"/>`)}
      <path d="M72 168 L86 150 L100 160 L118 138 L130 146" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      ${eyes(80, 120, 108)}${cheeks(62, 138, 126)}${mouth(100, 124)}${hat(o.hat)}</svg>`;
  }
  // ボス：ブンスウドン（分数の せなかの いた）
  function bunsudon(o = {}) {
    const c = '#C2477A';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${g(`<path d="M150 150 Q194 150 192 108 Q178 134 150 132 Z" fill="${c}"/>
        <path d="M52 52 L64 20 L80 46 Z M84 40 L100 6 L116 40 Z M120 46 L136 20 L148 52 Z" fill="#FFD54F"/>
        <ellipse cx="66" cy="188" rx="20" ry="10" fill="#9A2F5C"/><ellipse cx="134" cy="188" rx="20" ry="10" fill="#9A2F5C"/>
        <ellipse cx="100" cy="122" rx="78" ry="68" fill="${c}"/>
        <path d="M28 134 L14 150 L36 152 Z M172 134 L186 150 L164 152 Z" fill="#fff"/>`)}
      <rect x="70" y="138" width="60" height="44" rx="12" fill="#FFE9F1" stroke="${OL}" stroke-width="4"/>
      <text x="100" y="156" text-anchor="middle" font-size="18" font-weight="800" fill="${OL}" font-family="Hiragino Maru Gothic ProN">3</text>
      <path d="M86 161 h28" stroke="${OL}" stroke-width="3"/>
      <text x="100" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="${OL}" font-family="Hiragino Maru Gothic ProN">4</text>
      ${eyes(72, 128, 98, 1.1, true)}
      <path d="M80 122 L88 116 L96 122 L104 116 L112 122 L120 116" fill="none" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M86 118 l4 8 l4 -8 M106 118 l4 8 l4 -8" fill="#fff"/></svg>`;
  }
  const shadow = id => `<svg viewBox="0 0 200 200"><g style="filter:brightness(0) opacity(.18)">${(CH[id]() || '').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`;
  return { placchi, placchio, kakurin, toketta, graphy, bunsudon, shadow };
})();
