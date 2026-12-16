(function () {
  const API = 'https://ecowitt-proxy.morelle-618.workers.dev/';
  const $ = id => document.getElementById(id);

  const num = n => (n && n.value !== undefined && n.value !== '' ? parseFloat(n.value) : null);
  const unitOf = n => (n && n.unit) || '';
  const conv = (n, fn) => {
    const v = num(n);
    return v === null || isNaN(v) ? null : fn(v, unitOf(n));
  };

  const toC = (v, u) => (u.indexOf('F') > -1 || u.indexOf('℉') > -1 ? (v - 32) * 5 / 9 : v);
  const toKn = (v, u) => {
    u = u.toLowerCase();
    if (u.indexOf('mph') > -1) return v * 0.868976;
    if (u.indexOf('m/s') > -1) return v * 1.943844;
    if (u.indexOf('km') > -1) return v * 0.539957;
    return v;
  };
  const toHpa = (v, u) => {
    u = u.toLowerCase();
    if (u.indexOf('inhg') > -1) return v * 33.8639;
    if (u.indexOf('mmhg') > -1) return v * 1.33322;
    return v;
  };
  const toMm = (v, u) => (/^in/i.test(u) ? v * 25.4 : v);
  const same = v => v;

  const DIRS = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  const dirName = deg => DIRS[Math.round(deg / 22.5) % 16];

  const BEAUFORT = [
    [1, 'Calm'], [4, 'Light air'], [7, 'Light breeze'], [11, 'Gentle breeze'],
    [17, 'Moderate breeze'], [22, 'Fresh breeze'], [28, 'Strong breeze'],
    [34, 'Near gale'], [41, 'Gale'], [48, 'Strong gale'], [56, 'Storm'],
    [64, 'Violent storm'], [Infinity, 'Hurricane force']
  ];
  const beaufort = kn => {
    for (let i = 0; i < BEAUFORT.length; i++) {
      if (kn < BEAUFORT[i][0]) return { force: i, label: BEAUFORT[i][1] };
    }
  };

  const TILES = [
    { label: 'Air temperature', get: d => conv(d.outdoor && d.outdoor.temperature, toC), fmt: v => v.toFixed(1) + ' °C' },
    { label: 'Feels like', get: d => conv(d.outdoor && d.outdoor.feels_like, toC), fmt: v => v.toFixed(1) + ' °C' },
    { label: 'Humidity', get: d => conv(d.outdoor && d.outdoor.humidity, same), fmt: v => Math.round(v) + ' %' },
    { label: 'Pressure', get: d => conv(d.pressure && d.pressure.relative, toHpa), fmt: v => Math.round(v) + ' hPa' },
    { label: 'UV index', get: d => conv(d.solar_and_uvi && d.solar_and_uvi.uvi, same), fmt: v => v.toFixed(1) },
    { label: 'Rain today', get: d => conv((d.rainfall_piezo && d.rainfall_piezo.daily) || (d.rainfall && d.rainfall.daily), toMm), fmt: v => v.toFixed(1) + ' mm' }
  ];

  function renderLive(json) {
    const d = json && json.data;
    if (!d) throw new Error('No data');

    $('wx-tiles').innerHTML = TILES.map(t => {
      const v = t.get(d);
      if (v === null) return '';
      return '<div class="wx-tile"><p class="wx-label">' + t.label +
             '</p><p class="wx-value">' + t.fmt(v) + '</p></div>';
    }).join('');

    const speed = conv(d.wind && d.wind.wind_speed, toKn);
    const gust = conv(d.wind && d.wind.wind_gust, toKn);
    const dir = conv(d.wind && d.wind.wind_direction, same);

    if (speed !== null) {
      $('wx-wind').hidden = false;
      $('wx-wind-main').textContent = speed.toFixed(1) + ' kn';
      const parts = [];
      if (gust !== null) parts.push('Gusts ' + gust.toFixed(1) + ' kn');
      if (dir !== null) parts.push('From ' + dirName(dir) + ' (' + Math.round(dir) + '°)');
      $('wx-wind-sub').textContent = parts.join(' · ');
      const b = beaufort(speed);
      $('wx-beaufort').textContent = 'Beaufort ' + b.force + ' · ' + b.label;
      if (dir !== null) $('wx-needle').setAttribute('transform', 'rotate(' + ((dir + 180) % 360) + ')');
    }

    const t = d.outdoor && d.outdoor.temperature && parseInt(d.outdoor.temperature.time, 10);
    const status = $('wx-status');
    if (t) {
      const mins = Math.round((Date.now() / 1000 - t) / 60);
      status.textContent = mins > 15
        ? 'Last reading ' + mins + ' minutes ago. Data may be delayed.'
        : 'Updated ' + (mins < 1 ? 'less than a minute' : mins + ' min') + ' ago. Refreshes automatically.';
    } else {
      status.textContent = 'Live data. Refreshes automatically.';
    }
  }

  function series(h, group, key, fn) {
    const node = h && h.data && h.data[group] && h.data[group][key];
    if (!node || !node.list) return null;
    const u = unitOf(node);
    const pts = Object.keys(node.list).map(k => {
      const ts = /^\d+$/.test(k) ? parseInt(k, 10) * 1000 : Date.parse(k.replace(' ', 'T'));
      return [ts, fn(parseFloat(node.list[k]), u)];
    }).filter(p => !isNaN(p[0]) && !isNaN(p[1])).sort((a, b) => a[0] - b[0]);
    return pts.length > 1 ? pts : null;
  }

  function spark(id, pts, unit, digits) {
    const el = $(id);
    if (!pts) { el.closest('.wx-chart').hidden = true; return; }
    const W = 600, H = 130, P = 8;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    let y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    if (y0 === y1) { y0 -= 1; y1 += 1; }
    const X = x => P + (x - x0) / (x1 - x0) * (W - 2 * P);
    const Y = y => H - P - (y - y0) / (y1 - y0) * (H - 2 * P);
    const line = pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ');
    const time = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    el.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="wx-spark" role="img" aria-label="24-hour chart">' +
      '<polyline points="' + line + '" fill="none" stroke="currentColor" stroke-width="2"></polyline></svg>' +
      '<p class="wx-sub">Min ' + Math.min.apply(null, ys).toFixed(digits) + ' ' + unit +
      ' · Max ' + Math.max.apply(null, ys).toFixed(digits) + ' ' + unit +
      ' · ' + time(x0) + '–' + time(x1) + '</p>';
    el.closest('.wx-chart').hidden = false;
  }

  function renderHistory(h) {
    spark('wx-chart-temp', series(h, 'outdoor', 'temperature', toC), '°C', 1);
    spark('wx-chart-wind', series(h, 'wind', 'wind_speed', toKn), 'kn', 1);
    spark('wx-chart-pressure', series(h, 'pressure', 'relative', toHpa), 'hPa', 0);
  }

  const debug = /[?&]debug/.test(location.search);
  function dump(label, json) {
    if (!debug) return;
    const pre = $('wx-debug');
    pre.hidden = false;
    pre.textContent += label + '\n' + JSON.stringify(json, null, 2) + '\n\n';
  }

  async function load(path, render, label) {
    try {
      const res = await fetch(API + path);
      const json = await res.json();
      dump(label, json);
      render(json);
    } catch (e) {
      if (label === 'live') $('wx-status').textContent = 'Live data is temporarily unavailable. Use the Ecowitt link below.';
    }
  }

  load('/live', renderLive, 'live');
  load('/history', renderHistory, 'history');
  setInterval(() => load('/live', renderLive, 'live'), 60000);
  setInterval(() => load('/history', renderHistory, 'history'), 600000);
})();
