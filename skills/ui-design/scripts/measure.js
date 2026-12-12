(scale = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 160], baseline = 4) => {
  const describe = el => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : '') + [...el.classList].slice(0, 2).map(c => `.${c}`).join('');
  const box = el => el.getBoundingClientRect();
  const style = el => getComputedStyle(el);
  const visible = new Set([...document.querySelectorAll('body *')].filter(el => {
    const { width, height } = box(el);
    const s = style(el);
    return width > 0 && height > 0 && s.visibility !== 'hidden' && +s.opacity > 0;
  }));
  const shown = elements => [...elements].filter(el => visible.has(el));
  const distinct = values => [...new Set(values)].sort();
  const round = v => Math.round(v * 2) / 2;

  const ink = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const channels = colour => {
    ink.clearRect(0, 0, 1, 1);
    ink.fillStyle = colour;
    ink.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ink.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];
  const luminance = rgb => rgb
    .map(v => v / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const backdrop = el => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const s = style(node);
      if (s.backgroundImage !== 'none') return null;
      const layer = channels(s.backgroundColor);
      if (layer[3] > 0) layers.push(layer);
      if (layer[3] === 1) break;
    }
    return layers.reduceRight((under, layer) => over(layer, under), [255, 255, 255]);
  };

  const texts = [...visible].filter(el => [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
  const lowContrast = texts.flatMap(el => {
    const s = style(el);
    const size = parseFloat(s.fontSize);
    const required = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5;
    const bg = backdrop(el);
    if (!bg) return [{ el: describe(el), ratio: 'over image: measure on screenshot', required }];
    const ratio = +contrast(over(channels(s.color), bg), bg).toFixed(2);
    return ratio < required ? [{ el: describe(el), ratio, required }] : [];
  });

  const interactive = [...visible].filter(el => el.matches(
    'a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), ' +
    '[role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=tab], [role=menuitem]'
  ));
  const smallTargets = interactive
    .map(el => ({ el: describe(el), width: round(box(el).width), height: round(box(el).height), inline: style(el).display === 'inline' }))
    .filter(t => t.width < 24 || t.height < 24);

  const offCentre = interactive.flatMap(el => {
    const children = shown(el.children);
    if (children.length !== 1) return [];
    const [outer, inner] = [box(el), box(children[0])];
    const dx = round(inner.x + inner.width / 2 - (outer.x + outer.width / 2));
    const dy = round(inner.y + inner.height / 2 - (outer.y + outer.height / 2));
    return Math.abs(dx) > 1 || Math.abs(dy) > 1 ? [{ el: describe(el), child: describe(children[0]), dx, dy }] : [];
  });

  const edges = r => ({ left: r.left, right: r.right, centerX: r.left + r.width / 2, top: r.top, bottom: r.bottom, centerY: r.top + r.height / 2 });
  const nearAlignments = [...new Set([...visible].map(el => el.parentElement))].flatMap(parent => {
    const siblings = shown(parent.children).map(c => [c, edges(box(c))]);
    return siblings.flatMap(([a, ea], i) => siblings.slice(i + 1).flatMap(([b, eb]) =>
      Object.keys(ea)
        .map(axis => ({ axis, delta: round(Math.abs(ea[axis] - eb[axis])) }))
        .filter(({ delta }) => delta > 0.5 && delta <= 3)
        .map(({ axis, delta }) => ({ a: describe(a), b: describe(b), axis, delta }))));
  });

  const spacingProps = ['marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'rowGap', 'columnGap'];
  const offScale = [...visible].flatMap(el => spacingProps
    .map(prop => ({ el: describe(el), prop, px: parseFloat(style(el)[prop]) }))
    .filter(({ px }) => Number.isFinite(px) && !scale.includes(Math.abs(round(px)))));

  const offRhythm = texts
    .map(el => ({ el: describe(el), lineHeight: parseFloat(style(el).lineHeight) }))
    .filter(({ lineHeight }) => Number.isFinite(lineHeight) && round(lineHeight) % baseline !== 0);

  const fields = [...document.querySelectorAll('label')]
    .map(label => [label, label.control])
    .filter(([label, control]) => control && visible.has(label) && visible.has(control))
    .sort(([a], [b]) => box(a).top - box(b).top);
  const formSpacing = fields.slice(0, -1).flatMap(([label, control], i) => {
    const labelGap = box(control).top - box(label).bottom;
    const fieldGap = box(fields[i + 1][0]).top - box(control).bottom;
    return fieldGap > 0 && labelGap > fieldGap / 3 ? [{ el: describe(label), labelGap: round(labelGap), fieldGap: round(fieldGap) }] : [];
  });

  const inventory = prop => distinct([...visible].map(el => style(el)[prop]));
  const textInventory = prop => distinct(texts.map(el => style(el)[prop]));
  const colours = distinct([...visible].flatMap(el => {
    const s = style(el);
    return [s.color, s.backgroundColor, parseFloat(s.borderTopWidth) > 0 && s.borderTopColor].filter(c => c && channels(c)[3] !== 0);
  }));

  return {
    violations: { lowContrast, smallTargets, offCentre, nearAlignments, offScale, offRhythm, formSpacing },
    inventory: {
      fontSizes: textInventory('fontSize'),
      fontWeights: textInventory('fontWeight'),
      fontFamilies: textInventory('fontFamily'),
      lineHeights: textInventory('lineHeight'),
      colours,
      radii: inventory('borderRadius').filter(r => r !== '0px'),
      shadows: inventory('boxShadow').filter(s => s !== 'none'),
    },
  };
}
