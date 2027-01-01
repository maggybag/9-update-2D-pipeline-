import React, { useMemo, useState } from 'react';
import { X, Download, Grid3X3, Layers, Eye } from 'lucide-react';
import { CAST_LIST, CastId, CastMeta, OutfitMeta } from '../showcase/wardrobeMap';
import { MEASURED_REFS } from './measuredData';
import { buildCharacterSvg } from './svgOutfits';

type CompareMode = 'side' | 'overlay' | 'svg';
type ZoomKey = 'full' | 'head' | 'torso' | 'shoes';

const LAYER_DEFS = [
  { id: 'layer-back-hair', label: 'Back Hair' },
  { id: 'layer-legs', label: 'Legs & Socks' },
  { id: 'layer-shoes', label: 'Shoes' },
  { id: 'layer-torso', label: 'Neck & Midriff' },
  { id: 'layer-clothes-bottom', label: 'Bottoms / Skirt' },
  { id: 'layer-arms', label: 'Arms & Original Hands' },
  { id: 'layer-clothes-top', label: 'Top / Outer Layer' },
  { id: 'layer-face', label: 'Face' },
  { id: 'layer-front-hair', label: 'Front Hair' },
  { id: 'layer-accessories', label: 'Accessories / Glasses' },
];

const ZOOMS: Record<ZoomKey, { vb: string; label: string; aspect: string }> = {
  full: { vb: '0 0 300 728', label: 'Full', aspect: '300 / 728' },
  head: { vb: '35 28 230 230', label: 'Head', aspect: '1 / 1' },
  torso: { vb: '30 218 240 264', label: 'Torso', aspect: '240 / 264' },
  shoes: { vb: '55 595 190 133', label: 'Shoes', aspect: '190 / 133' },
};

function buildCoordGridMarkup(vb: string): string {
  let out = `<svg viewBox="${vb}" class="pointer-events-none absolute inset-0 w-full h-full">`;
  for (let x = 0; x <= 300; x += 20) {
    const major = x % 50 === 0;
    out += `<line x1="${x}" y1="0" x2="${x}" y2="728" stroke="${major ? 'rgba(200,0,70,0.45)' : 'rgba(0,115,255,0.22)'}" stroke-width="${major ? 1 : 0.5}" />`;
  }
  for (let y = 0; y <= 728; y += 20) {
    const major = y % 50 === 0;
    out += `<line x1="0" y1="${y}" x2="300" y2="${y}" stroke="${major ? 'rgba(200,0,70,0.45)' : 'rgba(0,115,255,0.22)'}" stroke-width="${major ? 1 : 0.5}" />`;
  }
  for (let x = 0; x <= 300; x += 50) {
    out += `<text x="${x + 2}" y="11" font-size="8" font-weight="700" fill="rgba(180,0,55,0.92)">${x}</text>`;
  }
  for (let y = 50; y <= 700; y += 50) {
    out += `<text x="2" y="${y - 2}" font-size="8" font-weight="700" fill="rgba(180,0,55,0.92)">${y}</text>`;
  }
  out += '</svg>';
  return out;
}

function downloadStandaloneHtml(cast: CastMeta, outfit: OutfitMeta, svgMarkup: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>${cast.name} — ${outfit.label} (Step 2 SVG)</title>
<style>
  body { margin:0; font-family: system-ui, sans-serif; background:#F4F1ED; color:#2B1B23; display:flex; flex-direction:column; align-items:center; padding:24px; gap:16px; }
  .card { background:#fff; border:1px solid #E2DAD0; border-radius:14px; padding:20px; box-shadow:0 4px 16px rgba(43,27,35,0.06); display:flex; flex-direction:column; align-items:center; gap:12px; }
  .stage { width:340px; height:825px; background:#F0F0F0; border:1px solid #DDD5CC; border-radius:10px; overflow:hidden; }
  .stage svg { width:100%; height:100%; display:block; }
  .row { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; max-width:560px; }
  label { font-size:12px; background:#FAF8F5; border:1px solid #E2DAD0; padding:4px 8px; border-radius:6px; cursor:pointer; user-select:none; }
</style>
</head>
<body>
  <div class="card">
    <h2 style="margin:0;font-size:16px">${cast.name} — ${outfit.label}</h2>
    <p style="margin:0;font-size:12px;color:#6B5660">${outfit.dayTag} · 300×728 Layered SVG · Original 6 Calm Tricks Hands</p>
    <div class="stage">${svgMarkup}</div>
    <div class="row" id="toggles"></div>
  </div>
<script>
  const layers = ${JSON.stringify(LAYER_DEFS)};
  const box = document.getElementById('toggles');
  layers.forEach(l => {
    const lbl = document.createElement('label');
    lbl.innerHTML = '<input type="checkbox" checked /> ' + l.label;
    lbl.querySelector('input').addEventListener('change', e => {
      const el = document.getElementById(l.id);
      if (el) el.style.display = e.target.checked ? '' : 'none';
    });
    box.appendChild(lbl);
  });
</script>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${outfit.id}.html`;
  a.click();
}

function imgCropStyle(vb: string): React.CSSProperties {
  if (vb === '0 0 300 728') return { width: '100%', height: '100%', left: 0, top: 0 };
  const [vx, vy, vw, vh] = vb.split(' ').map(Number);
  return {
    width: `${(300 / vw) * 100}%`,
    height: `${(728 / vh) * 100}%`,
    left: `${(-vx / vw) * 100}%`,
    top: `${(-vy / vh) * 100}%`,
  };
}

interface Item {
  cast: CastMeta;
  outfit: OutfitMeta;
}

export default function Step2Gallery() {
  const [filterCast, setFilterCast] = useState<CastId | 'all'>('all');
  const [mode, setMode] = useState<CompareMode>('side');
  const [opacity, setOpacity] = useState(65);
  const [selected, setSelected] = useState<Item | null>(null);
  const [zoom, setZoom] = useState<ZoomKey>('full');
  const [showGrid, setShowGrid] = useState(false);
  const [hiddenLayers, setHiddenLayers] = useState<Record<string, boolean>>({});

  const allItems = useMemo<Item[]>(() => {
    const list: Item[] = [];
    for (const cast of CAST_LIST) {
      for (const outfit of cast.outfits) {
        list.push({ cast, outfit });
      }
    }
    return list;
  }, []);

  const visibleItems = useMemo(
    () => (filterCast === 'all' ? allItems : allItems.filter((i) => i.cast.id === filterCast)),
    [allItems, filterCast]
  );

  const selectedSvg = useMemo(() => {
    if (!selected) return '';
    let svg = buildCharacterSvg(selected.cast.id, selected.outfit.id, `modal_${selected.outfit.id}`);
    const vb = ZOOMS[zoom].vb;
    svg = svg.replace('viewBox="0 0 300 728"', `viewBox="${vb}"`);
    for (const [id, isHidden] of Object.entries(hiddenLayers)) {
      if (isHidden) {
        svg = svg.replace(`id="${id}"`, `id="${id}" style="display:none"`);
      }
    }
    return svg;
  }, [selected, zoom, hiddenLayers]);

  const toggleLayer = (id: string) =>
    setHiddenLayers((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-screen bg-[#F4F1ED] text-[#2B1B23] flex flex-col">
      {/* Top Toolbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E2DAD0] px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div>
          <h1 className="text-sm font-bold tracking-tight">
            Step 2 — All Cast Layered SVG Gallery (8 Characters · 38 Outfits)
          </h1>
          <p className="text-[11px] text-[#6B5660]">
            Original 6 Calm Tricks faces on Momo &amp; Tori · Redrawn faces on other cast · Original relaxed hands on ALL 8 characters
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-[#F3EEE8] border border-[#E0D7CC] p-0.5">
            {([
              ['side', 'Side by Side'],
              ['overlay', 'Overlay'],
              ['svg', 'SVG Only'],
            ] as const).map(([m, label]) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  mode === m ? 'bg-white text-[#2B1B23] shadow-xs' : 'text-[#5E4A53] hover:text-[#2B1B23]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'overlay' && (
            <label className="inline-flex items-center gap-2 text-xs text-[#5E4A53] bg-[#FAF8F5] border border-[#E0D7CC] rounded-lg px-2.5 py-1">
              <span>Opacity</span>
              <input
                type="range"
                min={0}
                max={100}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-20 accent-[#4B2435]"
              />
              <span className="font-semibold w-8 text-right">{opacity}%</span>
            </label>
          )}
        </div>
      </header>

      {/* Character Filter Bar */}
      <div className="bg-white/80 border-b border-[#E7E0D7] px-5 py-2 flex flex-wrap gap-1.5">
        <button
          onClick={() => setFilterCast('all')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-colors ${
            filterCast === 'all'
              ? 'bg-[#4B2435] text-white border-[#4B2435]'
              : 'bg-white text-[#524049] border-[#E0D7CC] hover:bg-[#FAF8F5]'
          }`}
        >
          All ({allItems.length})
        </button>
        {CAST_LIST.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterCast(c.id)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-colors ${
              filterCast === c.id
                ? 'bg-[#4B2435] text-white border-[#4B2435]'
                : 'bg-white text-[#524049] border-[#E0D7CC] hover:bg-[#FAF8F5]'
            }`}
          >
            {c.name.split(' (')[0]} ({c.outfits.length})
          </button>
        ))}
      </div>

      {/* Responsive Cards Grid */}
      <main className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-[1600px] w-full mx-auto">
        {visibleItems.map(({ cast, outfit }) => {
          const refInfo = MEASURED_REFS[outfit.id];
          const svgStr = buildCharacterSvg(cast.id, outfit.id, `card_${outfit.id}`);
          return (
            <div
              key={outfit.id}
              onClick={() => {
                setSelected({ cast, outfit });
                setZoom('full');
                setHiddenLayers({});
              }}
              className="group cursor-pointer bg-white border border-[#E2DAD0] rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#C7B4BE] transition-all flex flex-col"
            >
              {/* Visual Compare Area */}
              <div className="bg-[#F0F0F0] p-2 border-b border-[#EAE3DB]">
                {mode === 'side' ? (
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="relative aspect-[300/728] bg-[#F0F0F0] rounded-md overflow-hidden border border-[#DDD5CC]">
                      {refInfo && (
                        <img
                          src={refInfo.ref}
                          alt={`${cast.name} ${outfit.label} ref`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      )}
                      <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[9px] font-bold rounded bg-white/85 text-[#4B2435]">
                        REF
                      </span>
                    </div>
                    <div className="relative aspect-[300/728] bg-[#F0F0F0] rounded-md overflow-hidden border border-[#DDD5CC]">
                      <div
                        className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                        dangerouslySetInnerHTML={{ __html: svgStr }}
                      />
                      <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[9px] font-bold rounded bg-[#4B2435]/90 text-white">
                        SVG
                      </span>
                    </div>
                  </div>
                ) : mode === 'overlay' ? (
                  <div className="relative mx-auto w-[62%] aspect-[300/728] bg-[#F0F0F0] rounded-md overflow-hidden border border-[#DDD5CC]">
                    {refInfo && (
                      <img
                        src={refInfo.ref}
                        alt=""
                        className="absolute inset-0 w-full h-full object-contain"
                        loading="lazy"
                      />
                    )}
                    <div
                      className="absolute inset-0 w-full h-full [&>svg]:w-full [&>svg]:h-full"
                      style={{ opacity: opacity / 100 }}
                      dangerouslySetInnerHTML={{ __html: svgStr }}
                    />
                  </div>
                ) : (
                  <div className="relative mx-auto w-[62%] aspect-[300/728] bg-[#F0F0F0] rounded-md overflow-hidden border border-[#DDD5CC]">
                    <div
                      className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: svgStr }}
                    />
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="p-3 flex flex-col gap-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#7A5968]">
                    {cast.name.split(' (')[0]}
                  </span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F5F0EB] text-[#6B5660]">
                    {outfit.sheetSlot}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#2B1B23] leading-snug">{outfit.label}</div>
                <div className="text-[10.5px] text-[#7A6870] line-clamp-1">{outfit.dayTag}</div>
                <div className="mt-auto pt-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#4B2435]">
                    <Layers className="w-3 h-3" />
                    Inspect Layers
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#6B5660]">
                    <Eye className="w-3 h-3" />
                    Zoom
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Full Step 2 Layer Inspector Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#DDD4CA] shadow-2xl w-full max-w-[1060px] max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-3 border-b border-[#E7E0D7] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[#2B1B23]">
                  {selected.cast.name} — {selected.outfit.label}
                </h2>
                <p className="text-[11px] text-[#6B5660]">
                  {selected.outfit.dayTag} ·{' '}
                  {selected.cast.id === 'momo' || selected.cast.id === 'tori'
                    ? 'Original 6 Calm Tricks face & hands preserved'
                    : 'Reference-matched face + original 6 Calm Tricks hands'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg bg-[#F3EEE8] border border-[#E0D7CC] p-0.5">
                  {(Object.keys(ZOOMS) as ZoomKey[]).map((z) => (
                    <button
                      key={z}
                      onClick={() => setZoom(z)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                        zoom === z ? 'bg-white text-[#2B1B23] shadow-xs' : 'text-[#5E4A53]'
                      }`}
                    >
                      {ZOOMS[z].label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowGrid((g) => !g)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border ${
                    showGrid
                      ? 'bg-[#4B2435] text-white border-[#4B2435]'
                      : 'bg-white text-[#2B1B23] border-[#D9CFC4]'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                  Grid
                </button>
                <button
                  onClick={() =>
                    downloadStandaloneHtml(
                      selected.cast,
                      selected.outfit,
                      buildCharacterSvg(selected.cast.id, selected.outfit.id, `dl_${selected.outfit.id}`)
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#2B1B23] text-white hover:bg-[#3F2833]"
                >
                  <Download className="w-3.5 h-3.5" />
                  HTML
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg hover:bg-[#F3EEE8] text-[#5E4A53]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-auto p-5 grid grid-cols-1 md:grid-cols-[1fr_240px] gap-5">
              <div className="grid grid-cols-2 gap-4 items-start justify-items-center">
                {/* Reference Zoom Panel */}
                <div className="w-full max-w-[330px] flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5660]">
                    Reference Crop
                  </span>
                  <div
                    className="relative w-full bg-[#F0F0F0] rounded-xl border border-[#DDD5CC] overflow-hidden"
                    style={{ aspectRatio: ZOOMS[zoom].aspect }}
                  >
                    {MEASURED_REFS[selected.outfit.id] && (
                      <img
                        src={MEASURED_REFS[selected.outfit.id].ref}
                        alt=""
                        className="absolute max-w-none"
                        style={imgCropStyle(ZOOMS[zoom].vb)}
                      />
                    )}
                    {showGrid && (
                      <div dangerouslySetInnerHTML={{ __html: buildCoordGridMarkup(ZOOMS[zoom].vb) }} />
                    )}
                  </div>
                </div>

                {/* Live Layered SVG Zoom Panel */}
                <div className="w-full max-w-[330px] flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#4B2435]">
                    Layered SVG
                  </span>
                  <div
                    className="relative w-full bg-[#F0F0F0] rounded-xl border border-[#DDD5CC] overflow-hidden"
                    style={{ aspectRatio: ZOOMS[zoom].aspect }}
                  >
                    <div
                      className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: selectedSvg }}
                    />
                    {showGrid && (
                      <div dangerouslySetInnerHTML={{ __html: buildCoordGridMarkup(ZOOMS[zoom].vb) }} />
                    )}
                  </div>
                </div>
              </div>

              {/* Layer Toggle Sidebar */}
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#6B5660] mb-2">
                    Separated SVG Layers
                  </h3>
                  <div className="flex flex-col gap-1.5">
                    {LAYER_DEFS.map((l) => (
                      <label
                        key={l.id}
                        className="flex items-center gap-2 text-xs px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E7E0D7] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={!hiddenLayers[l.id]}
                          onChange={() => toggleLayer(l.id)}
                          className="accent-[#4B2435]"
                        />
                        <span>{l.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
