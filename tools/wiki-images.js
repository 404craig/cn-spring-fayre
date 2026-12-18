// Placeholder plant photos: the lead image of each plant's English Wikipedia article.
// Writes site/data/images.js (image term -> {src, credit, license, page, title}). No search API needed.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'site/data/catalogue.js'), 'utf8'), ctx);
const W = ctx.window, terms = new Set();
Object.values(W.PRODUCTS).forEach(p => terms.add(p[6]));
W.TROLLEYS.forEach(t => terms.add(t[8]));
W.SECTIONS.forEach(([, rows]) => rows.forEach(r => terms.add(r[10])));
// Image term -> Wikipedia article whose lead photo stands in for it.
const MAP = {
  "Helleborus niger flower": "Helleborus niger", "Viburnum flowers pink": "Viburnum × bodnantense", "Skimmia japonica Rubella": "Skimmia japonica",
  "Choisya ternata flowers": "Choisya ternata", "Nandina domestica": "Nandina", "Camellia japonica flower": "Camellia japonica", "Pieris japonica": "Pieris japonica",
  "Sarcococca confusa": "Sarcococca", "Stipa tenuissima": "Nassella tenuissima", "Trachelospermum jasminoides": "Trachelospermum jasminoides",
  "Clematis armandii": "Clematis armandii", "Verbena bonariensis": "Verbena bonariensis", "Festuca glauca": "Festuca glauca", "Geranium Rozanne": "Geranium wallichianum",
  "Cordyline australis pink": "Cordyline australis", "Salvia nemorosa Caradonna": "Salvia nemorosa", "Erigeron karvinskianus": "Erigeron karvinskianus",
  "Acer palmatum red leaves": "Acer palmatum", "Geranium pink flowers garden": "Geranium × oxonianum", "Heuchera lime": "Heuchera micrantha", "Viburnum tinus": "Viburnum tinus",
  "Narcissus Tete-a-tete": "Narcissus 'Tête-à-tête'", "Allium Purple Sensation": "Allium hollandicum", "Allium giganteum": "Allium giganteum", "Geum orange flower": "Geum coccineum",
  "Hydrangea arborescens Annabelle": "Hydrangea arborescens", "Lavandula angustifolia Hidcote": "File:Lavandula angustifolia Hidcote 2zz.jpg", "Alchemilla mollis": "Alchemilla mollis",
  "Lupinus garden flowers": "Lupinus polyphyllus", "Echinacea purpurea": "Echinacea purpurea", "Euonymus fortunei Emerald Gold": "Euonymus fortunei",
  "Photinia Red Robin": "Photinia × fraseri", "Choisya ternata": "Choisya ternata", "Pittosporum Tom Thumb": "Pittosporum tenuifolium", "Pittosporum tenuifolium Tom Thumb": "Pittosporum tenuifolium",
  "Erysimum Bowles Mauve": "Erysimum cheiri", "Nepeta Six Hills Giant": "Nepeta × faassenii", "Achillea millefolium": "Achillea millefolium",
  "Digitalis purpurea": "Digitalis purpurea", "Primula vulgaris": "Primula", "Geranium sanguineum": "Geranium sanguineum", "Hyacinthoides non-scripta": "Hyacinthoides non-scripta",
  "Anemone Honorine Jobert": "Anemone × hybrida", "Dryopteris erythrosora": "Dryopteris erythrosora", "Astrantia major": "Astrantia major", "Brunnera Jack Frost": "Brunnera macrophylla",
  "Hosta Halcyon": "Hosta", "Agapanthus blue flowers": "Agapanthus praecox", "Crocosmia Emily McKenzie": "Crocosmia × crocosmiiflora", "Rudbeckia fulgida Goldsturm": "Rudbeckia fulgida",
  "Geranium Johnson's Blue": "Geranium himalayense", "Lamprocapnos spectabilis": "Lamprocapnos", "Carex oshimensis Evergold": "Carex oshimensis", "Hylotelephium Herbstfreude": "Hylotelephium spectabile",
  "Delphinium blue flowers": "Delphinium elatum", "Cornus sanguinea Midwinter Fire": "Cornus sanguinea", "Geranium hardy cranesbill flowers": "Geranium pratense", "Heuchera foliage": "Heuchera micrantha",
  "Lupinus polyphyllus garden": "Lupinus polyphyllus", "Achillea garden colours": "Achillea", "Echinacea cultivars": "Echinacea", "Penstemon flowers": "Penstemon", "Tiarella foam flower": "Tiarella cordifolia",
  "Paeonia lactiflora flower": "Paeonia lactiflora", "Pericallis Senetti": "Pericallis × hybrida", "hanging basket flowers": "Hanging basket", "strawberry plant fruit": "Garden strawberry",
  "alpine plants rock garden flowers": "Rock garden", "Aubrieta": "Aubrieta deltoidea", "Saxifraga arendsii": "Saxifraga", "Lithodora diffusa": "Glandora diffusa",
  "Primula vulgaris hybrid colours": "Primula × polyantha", "Lathyrus odoratus": "Sweet pea", "Tropaeolum majus": "Tropaeolum majus", "Cyclamen persicum": "Cyclamen persicum",
  "Jasminum officinale": "Jasminum", "Ceanothus blue flowers": "Ceanothus thyrsiflorus", "Hedera helix variegated": "Hedera helix", "Wisteria white flowers": "Wisteria floribunda",
  "Juniperus squamata Blue Star": "Juniperus squamata", "Chamaecyparis pisifera": "Chamaecyparis pisifera", "Cupressus macrocarpa Goldcrest": "Cupressus",
  "Taxus baccata hedge": "Taxus baccata", "Rhubarb plant": "Rhubarb", "Vaccinium corymbosum fruit": "Vaccinium corymbosum", "Ficus carica fruit tree": "Fig",
  "Carex oshimensis Everillo": "Carex oshimensis", "Dryopteris filix-mas": "Dryopteris filix-mas", "Fargesia bamboo": "Fargesia", "Calluna vulgaris garden heather": "Calluna",
  "Erica carnea": "Erica carnea", "Erica heather flowers": "Erica cinerea", "herbs in pots": "Herb", "Lavandula angustifolia": "File:Lavandula angustifolia Hidcote 2zz.jpg",
  "Rosemary flowers": "Rosemary", "Thymus citriodorus": "Thymus citriodorus", "Acanthus mollis flower": "Acanthus mollis", "Allium Globemaster": "Allium cristophii",
  "Brunnera macrophylla": "Brunnera macrophylla", "Paeonia suffruticosa": "Paeonia × suffruticosa", "Aster garden flowers": "Symphyotrichum novi-belgii",
  "Azalea japonica red": "Rhododendron simsii", "Rhododendron red flowers": "Rhododendron", "Rhododendron dwarf flowering": "Rhododendron impeditum", "patio rose flowers": "Floribunda (rose)",
  "ground cover rose": "Rosa wichuraiana", "climbing rose": "Climbing rose", "Pittosporum tenuifolium": "Pittosporum tenuifolium", "Hydrangea macrophylla": "Hydrangea macrophylla",
  "Andromeda polifolia": "Andromeda polifolia", "Buxus ball topiary": "Buxus", "Buxus pyramid topiary": "Buxus sempervirens", "Ilex crenata": "Ilex crenata",
  "Laurus nobilis topiary": "Laurus nobilis", "Acer palmatum": "Acer palmatum", "Acer palmatum Orange Dream": "Acer palmatum", "Eucalyptus gunnii": "Eucalyptus gunnii",
  "Betula utilis jacquemontii": "Betula utilis", "Monstera houseplant": "Monstera deliciosa", "Ficus benjamina": "Ficus elastica", "Haworthia": "Haworthiopsis attenuata",
  "Schefflera arboricola": "Heptapleurum arboricola"
};
const UA = { headers: { 'User-Agent': 'catalogue-mockup/1.0 (static demo site)' } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(host, params) {
  for (let a = 0; a < 6; a++) {
    const r = await fetch(`https://${host}/w/api.php?` + new URLSearchParams(Object.assign({ format: 'json', formatversion: '2' }, params)), UA);
    const t = await r.text();
    if (t.startsWith('{')) { const j = JSON.parse(t); if (!j.error) return j; }
    await sleep(5000 * (a + 1));
  }
  throw new Error('API unavailable');
}
const strip = s => (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
(async () => {
  const missing = [...terms].filter(t => !MAP[t]); if (missing.length) console.log('No mapping for:', missing);
  const titles = [...new Set([...terms].map(t => MAP[t]).filter(v => v && !v.startsWith('File:')))];
  const lead = {}; // wiki title -> file name
  for (let i = 0; i < titles.length; i += 40) {
    const j = await api('en.wikipedia.org', { action: 'query', redirects: '1', prop: 'pageimages', piprop: 'name|original', titles: titles.slice(i, i + 40).join('|') });
    const alias = {}; (j.query.normalized || []).concat(j.query.redirects || []).forEach(n => alias[n.to] = (alias[n.from] || []).concat(n.from, ...(alias[n.from] ? [] : [])));
    for (const p of j.query.pages) {
      if (!p.pageimage) continue;
      const names = [p.title]; (j.query.normalized || []).forEach(n => { if (n.to === p.title) names.push(n.from); });
      (j.query.redirects || []).forEach(rd => { if (rd.to === p.title) { names.push(rd.from); (j.query.normalized || []).forEach(n => { if (n.to === rd.from) names.push(n.from); }); } });
      names.forEach(n => lead[n] = p.pageimage);
    }
    await sleep(1000);
  }
  Object.values(MAP).filter(v => v.startsWith('File:')).forEach(v => lead[v] = v.slice(5));
  const files = [...new Set(Object.values(lead))], info = {};
  for (let i = 0; i < files.length; i += 40) {
    const j = await api('commons.wikimedia.org', { action: 'query', prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '900', titles: files.slice(i, i + 40).map(f => 'File:' + f).join('|') });
    for (const p of j.query.pages) {
      const ii = p.imageinfo && p.imageinfo[0]; if (!ii) continue; const m = ii.extmetadata || {};
      info[p.title.replace(/^File:/, '').replace(/ /g, '_')] = { src: ii.thumburl || ii.url, credit: strip(m.Artist && m.Artist.value), license: strip(m.LicenseShortName && m.LicenseShortName.value), page: ii.descriptionurl, title: p.title };
    }
    await sleep(1000);
  }
  const out = {}; let ok = 0;
  for (const t of terms) {
    const f = lead[MAP[t]]; const v = f && info[f.replace(/ /g, '_')];
    out[t] = v || null; if (v) ok++; else console.log('NONE', t, '->', MAP[t], f || '(no lead image)');
  }
  fs.writeFileSync(path.join(root, 'site/data/images.js'), '// Generated by tools/wiki-images.js – placeholder photos (lead images of Wikipedia articles, hosted on Wikimedia Commons).\nwindow.IMAGES = ' + JSON.stringify(out, null, 1) + ';\n');
  console.log(`found ${ok} of ${terms.size}`);
})();
