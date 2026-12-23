// Eseguire da fe/ng con Node.js 24. Il GeoJSON locale è facoltativo.
// node generate-province-context.mjs [limits_IT_municipalities.geojson]
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const source = 'https://raw.githubusercontent.com/guglielmo/geojson-italy/2026.2/geojson/limits_IT_municipalities.geojson';
const mapFile = resolve('src/app/song-map/province-map.data.ts');
const output = resolve('public/province-context.svg');
const padding = 10;
const width = 1000;

// Colori e spessori in unità del viewBox, condivisi da tutti i livelli di sfondo.
const borders = {
  municipalities: { color: '#383838', width: 1.15 },
  provinces: { color: '#505050', width: 1.7 },
  regions: { color: '#696969', width: 2.25 },
  viterbo: { color: '#aaa', width: 3 },
};

async function loadData(file) {
  if (file) return JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
  const response = await fetch(source, { signal: AbortSignal.timeout(120_000) });
  if (!response.ok) throw new Error(`Download GeoJSON fallito (HTTP ${response.status}).`);
  return response.json();
}

function rings({ geometry }) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  throw new Error(`Geometria non supportata: ${geometry.type}`);
}

function isForeground({ properties: town }) {
  const province = Number(town.prov_istat_code_num ?? town.prov_istat_code);
  return province === 56 || (province === 53 && town.name === 'Pitigliano');
}

// Replica la proiezione della mappa esistente usando soltanto i 61 comuni in primo piano.
function makeProjection(towns) {
  const points = towns.flatMap(rings).flat();
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const west = Math.min(...xs);
  const east = Math.max(...xs);
  const north = Math.max(...ys);
  const south = Math.min(...ys);
  const k = Math.cos((north + south) * Math.PI / 360);
  const scale = (width - 2 * padding) / ((east - west) * k);
  const height = Math.ceil((north - south) * scale + 2 * padding);
  const project = ([lng, lat]) => [
    Math.round((padding + (lng - west) * k * scale) * 10) / 10,
    Math.round((padding + (north - lat) * scale) * 10) / 10,
  ];
  return { height, project };
}

async function generate() {
  const { features } = await loadData(process.argv[2]);
  if (!Array.isArray(features)) throw new Error('Serve la raccolta GeoJSON dei comuni italiani.');
  const foreground = features.filter(isForeground);
  if (foreground.length !== 61 || !foreground.some(town => town.properties.name === 'Pitigliano')) {
    throw new Error('Dati incompleti: attesi i 60 comuni del Viterbese e Pitigliano.');
  }

  const { height, project } = makeProjection(foreground);
  const viewBox = `0 0 ${width} ${height}`;
  if (existsSync(mapFile)) {
    const currentMap = await readFile(mapFile, 'utf8');
    const currentBox = currentMap.match(/PROVINCE_VIEW_BOX\s*=\s*['"]([^'"]+)['"]/);
    if (!currentBox || currentBox[1] !== viewBox) {
      throw new Error(`viewBox diverso dalla mappa esistente. Calcolato: ${viewBox}. Nessun file scritto.`);
    }
  } else if (height !== 880) {
    throw new Error(`Proiezione inattesa: ${viewBox}. Verificare province-map.data.ts.`);
  }

  // La fascia di rispetto evita di tagliare i comuni lungo il bordo dello schermo.
  const inside = ([x, y]) =>
    Math.abs(x - width / 2) <= 2400 && Math.abs(y - height / 2) <= 1800;

  const land = [];
  const edges = new Map();

  for (const town of features) {
    const { geometry, properties } = town;
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    const province = Number(properties.prov_istat_code_num ?? properties.prov_istat_code);
    const region = Number(properties.reg_istat_code_num ?? properties.reg_istat_code);
    const foreground = isForeground(town);

    for (const polygon of polygons) {
      const outer = polygon[0].map(project);
      if (!outer.some(inside)) continue;
      if (!province || !region) throw new Error('Codici ISTAT di provincia o regione assenti.');

      // Un unico riempimento, senza fessure fra comuni né acqua nelle enclavi.
      const area = outer.slice(1).reduce((sum, [x, y], i) =>
        sum + outer[i][0] * y - x * outer[i][1], 0);
      if (area < 0) outer.reverse();
      land.push('M' + outer.slice(0, -1).map(p => p.join(' ')).join('L') + 'Z');

      for (const ring of polygon) {
        let a = project(ring[0]).join(' ');
        for (let i = 1; i < ring.length; i++) {
          const b = project(ring[i]).join(' ');
          if (a === b) continue;
          const key = a < b ? a + '/' + b : b + '/' + a;
          const edge = edges.get(key);
          if (!edge) {
            edges.set(key, { a, b, province, region, foreground, layer: null });
          } else if (edge.province === 56 || province === 56) {
            // Le divisioni interne restano affidate ai tracciati interattivi.
            edge.layer = edge.province === province ? 'hidden' : 'viterbo';
          } else if (edge.region !== region) {
            edge.layer = 'regions';
          } else if (edge.province !== province) {
            edge.layer = 'provinces';
          } else if (!edge.foreground && !foreground) {
            edge.layer = 'municipalities';
          } else {
            edge.layer = 'hidden';
          }
          a = b;
        }
      }
    }
  }

  const layers = { municipalities: [], provinces: [], regions: [], viterbo: [] };
  const last = {};
  for (const { a, b, layer, province } of edges.values()) {
    // Un segmento senza comune adiacente può essere costa, non una divisione interna.
    const id = layer ?? (province === 56 ? 'viterbo' : 'hidden');
    if (id === 'hidden') continue;
    layers[id].push((last[id] === a ? '' : 'M' + a) + 'L' + b);
    last[id] = b;
  }

  const paths = [];
  for (const [id, segments] of Object.entries(layers)) {
    if (!segments.length) throw new Error(`Livello mancante: ${id}. Controllare il GeoJSON.`);
    const line = borders[id];
    paths.push(`    <path id="${id}" fill="none" stroke="${line.color}" stroke-width="${line.width}" d="${segments.join('')}"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <!-- Confini comunali ISTAT, 1 gennaio 2026, elaborati da geojson-italy 2026.2.
       https://github.com/guglielmo/geojson-italy · https://creativecommons.org/licenses/by/4.0/ -->
  <g id="context" stroke-linecap="round" stroke-linejoin="round">
    <path id="land" fill="#000" fill-rule="nonzero" stroke="none" d="${land.join('')}"/>
${paths.join('\n')}
  </g>
</svg>\n`;

  await writeFile(output, svg, 'utf8');
  console.log(`Creato ${output} con 5 livelli. viewBox: ${viewBox}.`);
}

generate().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
