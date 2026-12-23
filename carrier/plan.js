/* photo plan for the carrier-landing reel. S = shot starts:
   0, 9.208, 17.906, 21.855, 26.164, 30.264, 37.116, 41.379, 46.93, 51.866, 56.198 (end 60.414) */
window.CLIPS = [
  ['approach_8', 0, 4.6, [0.5, 0.5, 1.05], [0.5, 0.48, 1.35]],
  ['aerial_5', 4.6, 9.208, [0.38, 0.5, 1.0], [0.62, 0.5, 1.1]],
  ['aerial_8', 9.208, 13.5, [0.3, 0.5, 1.0], [0.7, 0.5, 1.0]],
  ['approach_9', 13.5, 17.906, [0.45, 0.45, 1.0], [0.5, 0.45, 1.2]],
  ['approach_6', 17.906, 21.855, [0.5, 0.5, 1.0], [0.52, 0.75, 1.9]],
  ['wires_0', 21.855, 26.164, [0.35, 0.5, 1.0], [0.6, 0.65, 1.15]],
  ['approach_1', 26.164, 30.264, [0.55, 0.45, 1.0], [0.55, 0.42, 1.3]],
  ['engine_7', 30.264, 33.7, [0.4, 0.5, 1.0], [0.6, 0.5, 1.12]],
  ['engine_6', 33.7, 37.116, [0.6, 0.5, 1.12], [0.4, 0.5, 1.0]],
  ['catch_2', 37.116, 41.379, [0.6, 0.5, 1.0], [0.45, 0.5, 1.25]],
  ['hook_1', 41.379, 46.93, [0.5, 0.5, 1.25], [0.5, 0.5, 1.0]],
  ['approach_2', 46.93, 51.866, [0.4, 0.5, 1.0], [0.6, 0.45, 1.15]],
  ['catch_3', 51.866, 56.198, [0.5, 0.5, 1.0], [0.5, 0.5, 1.3]],
  ['crew_3', 56.198, 99, [0.45, 0.5, 1.0], [0.55, 0.5, 1.1]],
];
window.LABELS = (t, sh, u, K) => {
  const { pill, big, c, W, H, seg, sm, lerp, FONT } = K;
  if (sh === 0) { pill('250 km/h', W / 2, 330, seg(u, 1.4, 1.9) * (1 - seg(u, 4.2, 4.6)), '#ffd23a', 78); pill('समुद्र में एक जहाज़', W / 2, 330, seg(u, 6.2, 6.7), '#9fe0ff', 64); }
  if (sh === 1) { pill('हवाई अड्डा: 2+ km रनवे', W / 2, 330, seg(u, 1.0, 1.5) * (1 - seg(u, 4.0, 4.3)), '#fff', 62);
    pill('यहाँ: सिर्फ़ ~100 मीटर', W / 2, 330, seg(u, 4.6, 5.1), '#ffd23a', 66);
    // bar comparison: 2 km vs 100 m to scale
    const a = seg(u, 1.2, 1.8); if (a > 0) { c.save(); c.globalAlpha = a; const x0 = 90, L = W - 180; c.fillStyle = 'rgba(10,16,26,0.75)'; c.beginPath(); c.roundRect(x0 - 30, 430, L + 60, 170, 30); c.fill();
      c.fillStyle = '#7f8a96'; c.fillRect(x0, 470, L * sm(seg(u, 1.4, 2.6)), 34); c.fillStyle = '#ffd23a'; c.fillRect(x0, 540, L * 0.05 * sm(seg(u, 4.6, 5.2)), 34);
      c.font = `700 30px ${FONT}`; c.fillStyle = '#fff'; c.textAlign = 'right'; c.fillText('2000 m', x0 + L, 462); c.textAlign = 'left'; if (u > 4.6) c.fillText('100 m', x0 + L * 0.05 + 16, 568); c.restore(); } }
  if (sh === 2) { pill('हुक', W / 2, 360, seg(u, 1.0, 1.5), '#ffd23a', 84); }
  if (sh === 3) { pill('3–4 स्टील के तार', W / 2, 360, seg(u, 0.8, 1.3), '#fff', 66); }
  if (sh === 4) { pill('🎯 निशाना: एक तार', W / 2, 360, seg(u, 0.8, 1.3), '#ffd23a', 66); }
  if (sh === 5) { pill('डेक के नीचे', W / 2, 300, seg(u, 0.6, 1.1), '#9fe0ff', 58); pill('अरेस्टिंग गियर मशीनें', W / 2, 410, seg(u, 1.2, 1.7), '#ffd23a', 66); }
  if (sh === 6) { const k = sm(seg(u, 1.6, 3.6)), v = Math.round(lerp(252, 0, k)); const a = seg(u, 0.6, 1.0); if (a > 0) {
      c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,16,26,0.8)'; c.beginPath(); c.roundRect(W / 2 - 300, 230, 600, 250, 40); c.fill(); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 150px ${FONT}`; c.fillStyle = v === 0 ? '#5dff8a' : '#fff'; c.fillText(String(v), W / 2, 335); c.font = `700 44px ${FONT}`; c.fillStyle = '#ffd23a'; c.fillText('km/h   •   ~2 सेकंड', W / 2, 438); c.restore(); } }
  if (sh === 7) { big('फुल थ्रॉटल!', W / 2, 380, seg(u, 2.8, 3.2), '#ff7a2a', 120); }
  if (sh === 8) { pill('तार छूटा?', W / 2, 330, seg(u, 0.5, 1.0), '#fff', 66); big('फिर से उड़ान!', W / 2, 470, seg(u, 2.6, 3.0), '#ffd23a', 110); }
  if (sh === 9) { big('कंट्रोल्ड क्रैश', W / 2, 400, seg(u, 1.6, 2.0), '#ff4a3a', 120); }
  if (sh === 10) { const a = seg(u, 0.2, 0.9); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(5,10,20,0.5)'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `900 120px ${FONT}`; c.fillStyle = '#fff'; c.fillText('KULMATION', W / 2, 860 - (1 - a) * 30); c.font = `700 50px ${FONT}`; c.fillStyle = '#ffd23a'; c.fillText('अनसुनी सच्ची कहानियाँ', W / 2, 960);
    const b = seg(u, 1.2, 1.7); c.globalAlpha = a * b; c.fillStyle = '#ff6a2a'; c.beginPath(); c.roundRect(W / 2 - 210, 1080, 420, 120, 60); c.fill(); c.fillStyle = '#fff'; c.font = `800 60px ${FONT}`; c.fillText('+ FOLLOW', W / 2, 1142); c.restore(); }
};
