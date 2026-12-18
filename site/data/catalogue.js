// Craigmarloch Spring Fayre 2027 – mockup catalogue.
// Deals and prices are taken by hand from Cameron's first draft (prices are placeholders, out of date).
// Product tuple: [flowering, size, normalPrice, shelfPrice, trolleyPrice, rrp, imageSearch]
// Used by bundles (7 shelf / 35 trolley of each) and duos (10 / 50 of each).
window.PRODUCTS = {
  "Helleborus Pirouette": ["Jan-Apr", "3 LITRE", 7.75, 5.81, 5.23, 13.99, "Helleborus niger flower"],
  "Viburnum Lisarose": ["Nov-Apr", "4 LITRE", 11.57, 10.52, 9.47, 25.99, "Viburnum flowers pink"],
  "Skimmia Rubella": ["Apr-May", "15 CM", 6.53, 5.94, 5.35, 14.99, "Skimmia japonica Rubella"],
  "Choisya White Dazzler": ["May-Jun", "5 LITRE", 15.30, 13.01, 11.71, 31.99, "Choisya ternata flowers"],
  "Nandina Obsessed": ["", "2 LITRE", 6.89, 6.26, 5.63, 15.99, "Nandina domestica"],
  "Camellia Bonomiana": ["Feb-Apr", "3 LITRE", 17.06, 15.51, 13.96, 37.99, "Camellia japonica flower"],
  "Pieris Mountain Fire": ["Mar-May", "13 CM", 2.89, 2.63, 2.37, 6.99, "Pieris japonica"],
  "Sarcococca confusa": ["Dec-Mar", "2 LITRE", 5.56, 5.05, 4.55, 12.99, "Sarcococca confusa"],
  "Stipa Pony Tails": ["", "2 LITRE", 4.54, 4.13, 3.72, 9.99, "Stipa tenuissima"],
  "Trachelospermum Jasminoides": ["Jun-Aug", "3 LITRE", 11.51, 9.78, 8.80, 23.99, "Trachelospermum jasminoides"],
  "Clematis armandii": ["Mar-Apr", "3 LITRE", 14.47, 12.30, 11.07, 29.99, "Clematis armandii"],
  "Verbena bonariensis": ["Jun-Oct", "2 LITRE", 3.61, 3.28, 2.95, 7.99, "Verbena bonariensis"],
  "Festuca Intense Blue": ["", "10.5 CM", 1.94, 1.76, 1.58, 4.99, "Festuca glauca"],
  "Geranium Rozanne": ["May-Oct", "2 LITRE", 4.68, 4.25, 3.83, 10.99, "Geranium Rozanne"],
  "Cordyline Pink Passion": ["", "3 LITRE", 9.25, 7.14, 6.43, 17.99, "Cordyline australis pink"],
  "Salvia Caradonna": ["Jun-Sep", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Salvia nemorosa Caradonna"],
  "Erigeron karvinskianus": ["May-Oct", "2 LITRE", 3.33, 3.03, 2.73, 7.99, "Erigeron karvinskianus"],
  "Acer Beni-Maiko": ["", "3 LITRE", 13.94, 12.67, 11.40, 30.99, "Acer palmatum red leaves"],
  "Geranium Dreamland": ["May-Sep", "2 LITRE", 4.68, 4.25, 3.83, 10.99, "Geranium pink flowers garden"],
  "Heuchera Lime Marmalade": ["Jun-Aug", "3 LITRE", 5.75, 4.50, 4.05, 10.99, "Heuchera lime"],
  "Viburnum tinus": ["Nov-Apr", "3 LITRE", 7.38, 6.71, 6.04, 16.99, "Viburnum tinus"],
  "Narcissus Tete-a-tete": ["Feb-Apr", "9 CM", 1.20, 0.90, 0.81, 2.99, "Narcissus Tete-a-tete"],
  "Allium Purple Sensation": ["May-Jun", "2 LITRE", 3.53, 3.21, 2.89, 7.99, "Allium Purple Sensation"],
  "Allium Gladiator": ["May-Jun", "2 LITRE", 4.99, 4.54, 4.09, 10.99, "Allium giganteum"],
  "Geum Totally Tangerine": ["May-Aug", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Geum orange flower"],
  "Hydrangea Annabelle": ["Jul-Sep", "3 LITRE", 7.65, 6.08, 5.47, 14.99, "Hydrangea arborescens Annabelle"],
  "Lavandula Hidcote": ["Jun-Aug", "2 LITRE", 3.33, 3.03, 2.73, 6.99, "Lavandula angustifolia Hidcote"],
  "Alchemilla mollis": ["Jun-Aug", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Alchemilla mollis"],
  "Lupin": ["May-Jul", "9 CM", 1.21, 1.03, 0.93, 2.99, "Lupinus garden flowers"],
  "Echinacea purpurea": ["Jul-Sep", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Echinacea purpurea"],
  "Euonymus Emerald 'n' Gold": ["", "3 LITRE", 5.89, 4.80, 4.32, 11.99, "Euonymus fortunei Emerald Gold"],
  "Photinia Red Robin": ["", "3 LITRE", 6.73, 5.41, 4.87, 12.99, "Photinia Red Robin"],
  "Choisya ternata": ["May-Jun", "2 LITRE", 4.81, 4.37, 3.93, 10.99, "Choisya ternata"],
  "Pittosporum Tom Thumb": ["", "3 LITRE", 8.34, 6.59, 5.93, 15.99, "Pittosporum tenuifolium Tom Thumb"],
  "Erysimum Bowles Mauve": ["Feb-Oct", "2 LITRE", 3.95, 3.59, 3.23, 8.99, "Erysimum Bowles Mauve"],
  "Nepeta Six Hills Giant": ["May-Sep", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Nepeta Six Hills Giant"],
  "Achillea millefolium": ["Jun-Sep", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Achillea millefolium"],
  "Digitalis purpurea": ["Jun-Jul", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Digitalis purpurea"],
  "Primula vulgaris": ["Mar-May", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Primula vulgaris"],
  "Geranium sanguineum": ["May-Sep", "2 LITRE", 3.48, 3.16, 2.84, 7.99, "Geranium sanguineum"],
  "Hyacinthoides English Bluebells": ["Apr-May", "2 LITRE", 3.87, 3.52, 3.17, 8.99, "Hyacinthoides non-scripta"],
  "Anemone Honorine Jobert": ["Aug-Oct", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Anemone Honorine Jobert"],
  "Dryopteris Erythrosora": ["", "2 LITRE", 4.66, 4.24, 3.82, 10.99, "Dryopteris erythrosora"],
  "Astrantia Roma": ["Jun-Aug", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Astrantia major"],
  "Brunnera Jack Frost": ["Apr-May", "2 LITRE", 4.99, 4.54, 4.09, 10.99, "Brunnera Jack Frost"],
  "Hosta Halcyon": ["Jul-Aug", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Hosta Halcyon"],
  "Agapanthus Brilliant Blue": ["Jul-Sep", "3 LITRE", 6.75, 4.99, 4.49, 11.99, "Agapanthus blue flowers"],
  "Crocosmia Emily Mackenzie": ["Jul-Sep", "3 LITRE", 5.75, 4.15, 3.74, 9.99, "Crocosmia Emily McKenzie"],
  "Rudbeckia Goldsturm": ["Aug-Oct", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Rudbeckia fulgida Goldsturm"],
  "Geranium Johnson's Blue": ["May-Sep", "2 LITRE", 3.48, 3.16, 2.84, 7.99, "Geranium Johnson's Blue"],
  "Dicentra spectabilis": ["Apr-Jun", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Lamprocapnos spectabilis"],
  "Carex Evergold": ["", "13 CM", 3.42, 3.11, 2.80, 7.99, "Carex oshimensis Evergold"],
  "Sedum Herbstfreude": ["Aug-Oct", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Hylotelephium Herbstfreude"],
  "Delphinium Magic Fountains": ["Jun-Jul", "3 LITRE", 6.25, 4.50, 4.05, 10.99, "Delphinium blue flowers"],
  "Cornus Midwinter Fire": ["", "3 LITRE", 7.38, 6.71, 6.04, 16.99, "Cornus sanguinea Midwinter Fire"]
};

// Top sellers by month (page 8 of the draft). The first five of each month make that month's bundle.
window.TOP_SELLERS = [
  ["Helleborus Pirouette", "Viburnum Lisarose", "Skimmia Rubella", "Choisya White Dazzler", "Nandina Obsessed", "Trachelospermum Jasminoides"],
  ["Camellia Bonomiana", "Helleborus Pirouette", "Pieris Mountain Fire", "Skimmia Rubella", "Sarcococca confusa", "Cornus Midwinter Fire"],
  ["Stipa Pony Tails", "Trachelospermum Jasminoides", "Clematis armandii", "Verbena bonariensis", "Festuca Intense Blue", "Camellia Bonomiana"],
  ["Geranium Rozanne", "Stipa Pony Tails", "Cordyline Pink Passion", "Trachelospermum Jasminoides", "Salvia Caradonna", "Geranium Dreamland"],
  ["Geranium Rozanne", "Erigeron karvinskianus", "Stipa Pony Tails", "Salvia Caradonna", "Acer Beni-Maiko", "Festuca Intense Blue"],
  ["Erigeron karvinskianus", "Geranium Rozanne", "Stipa Pony Tails", "Cordyline Pink Passion", "Verbena bonariensis", "Geranium Dreamland"],
  ["Erigeron karvinskianus", "Geranium Rozanne", "Salvia Caradonna", "Geranium Dreamland", "Verbena bonariensis", "Stipa Pony Tails"],
  ["Erigeron karvinskianus", "Geranium Rozanne", "Trachelospermum Jasminoides", "Verbena bonariensis", "Stipa Pony Tails", "Clematis armandii"],
  ["Erigeron karvinskianus", "Geranium Rozanne", "Skimmia Rubella", "Trachelospermum Jasminoides", "Stipa Pony Tails", "Verbena bonariensis"],
  ["Geranium Rozanne", "Skimmia Rubella", "Stipa Pony Tails", "Heuchera Lime Marmalade", "Salvia Caradonna", "Allium Purple Sensation"],
  ["Skimmia Rubella", "Viburnum tinus", "Geranium Rozanne", "Sarcococca confusa", "Stipa Pony Tails", "Camellia Bonomiana"],
  ["Narcissus Tete-a-tete", "Allium Purple Sensation", "Skimmia Rubella", "Allium Gladiator", "Geranium Rozanne", "Sarcococca confusa"]
];

window.BUNDLES = [
  { code: "B001", title: "British Garden Favourites", blurb: "The plants every customer asks for by name. An easy, reliable feature bench.", items: ["Geranium Rozanne", "Geum Totally Tangerine", "Hydrangea Annabelle", "Verbena bonariensis", "Lavandula Hidcote"] },
  { code: "B002", title: "Cottage Garden", blurb: "Soft, romantic planting: ready-made marketing for a cottage garden display.", items: ["Hydrangea Annabelle", "Salvia Caradonna", "Geum Totally Tangerine", "Alchemilla mollis", "Lupin"] },
  { code: "B003", title: "Drought Tolerant", blurb: "Tough plants for dry, sunny spots and low-water gardening.", items: ["Echinacea purpurea", "Verbena bonariensis", "Erigeron karvinskianus", "Lavandula Hidcote", "Stipa Pony Tails"] },
  { code: "B004", title: "Evergreen", blurb: "Year-round structure that sells in every season.", items: ["Euonymus Emerald 'n' Gold", "Photinia Red Robin", "Choisya ternata", "Viburnum tinus", "Pittosporum Tom Thumb"] },
  { code: "B005", title: "Long Blooming", blurb: "Flowering for months, so it keeps on selling all season.", items: ["Geranium Rozanne", "Geum Totally Tangerine", "Erysimum Bowles Mauve", "Nepeta Six Hills Giant", "Erigeron karvinskianus"] },
  { code: "B006", title: "Native British Plants", blurb: "Wildlife-friendly natives for pollinator and wildflower displays.", items: ["Achillea millefolium", "Digitalis purpurea", "Primula vulgaris", "Geranium sanguineum", "Hyacinthoides English Bluebells"] },
  { code: "B007", title: "Shade Garden", blurb: "Answers the 'what grows in shade?' question in one bench.", items: ["Anemone Honorine Jobert", "Dryopteris Erythrosora", "Astrantia Roma", "Brunnera Jack Frost", "Hosta Halcyon"] }
];

window.DUOS = [
  { code: "D001", items: ["Agapanthus Brilliant Blue", "Crocosmia Emily Mackenzie"], blurb: "Blue and fiery orange for late-summer colour." },
  { code: "D002", items: ["Allium Purple Sensation", "Salvia Caradonna"], blurb: "Purple drumsticks over violet spires." },
  { code: "D003", items: ["Astrantia Roma", "Geranium Johnson's Blue"], blurb: "A classic pink and blue border pairing." },
  { code: "D004", items: ["Dicentra spectabilis", "Brunnera Jack Frost"], blurb: "Spring partners for part shade." },
  { code: "D005", items: ["Echinacea purpurea", "Rudbeckia Goldsturm"], blurb: "Prairie-style daisies that bees love." },
  { code: "D008", items: ["Geranium Rozanne", "Geum Totally Tangerine"], blurb: "Blue and tangerine, flowering for months." },
  { code: "D011", items: ["Heuchera Lime Marmalade", "Carex Evergold"], blurb: "Foliage colour for pots and containers." },
  { code: "D016", items: ["Lupin", "Delphinium Magic Fountains"], blurb: "Tall cottage-garden spires." },
  { code: "D019", items: ["Sedum Herbstfreude", "Festuca Intense Blue"], blurb: "Low-water texture and autumn colour." },
  { code: "D020", items: ["Skimmia Rubella", "Sarcococca confusa"], blurb: "Winter scent and colour by the door." }
];

// Mixed trolley deals: trolley only. [code, name, flowering, size, normal, trolleyQty, trolleyPrice, rrp, imageSearch, homeGrown]
window.TROLLEYS = [
  ["M013", "Hardy Geranium Mixed Trolley", "May-Sep", "3 LITRE", 5.65, "105", 4.15, 9.99, "Geranium hardy cranesbill flowers", true],
  ["M015", "Heuchera Mixed Trolley", "Jun-Aug", "3 LITRE", 5.75, "105", 4.50, 10.99, "Heuchera foliage", true],
  ["M018", "Lupin Mixed Trolley", "May-Jul", "3 LITRE", 5.65, "105", 4.15, 9.99, "Lupinus polyphyllus garden", true],
  ["M001", "Achillea Mixed Trolley", "Jun-Sep", "3 LITRE", 5.65, "105", 4.15, 9.99, "Achillea garden colours", true],
  ["M010", "Echinacea Mixed Trolley", "Jul-Sep", "3 LITRE", 5.65, "105", 4.15, 9.99, "Echinacea cultivars", true],
  ["M020", "Penstemon Mixed Trolley", "Jun-Oct", "3 LITRE", 5.65, "105", 4.15, 9.99, "Penstemon flowers", true],
  ["M029", "Tiarella Mixed Trolley", "Apr-Jun", "3 LITRE", 5.65, "105", 4.15, 9.99, "Tiarella foam flower", true],
  ["M021", "Peony Mixed Trolley", "May-Jun", "3 LITRE", 8.34, "105", 7.85, 18.99, "Paeonia lactiflora flower", false],
  ["M026", "Senetti Mixed Trolley", "Mar-Jun", "13 CM", 2.33, "36x8", 1.98, 4.99, "Pericallis Senetti", true],
  ["M005", "Basket Mixed Trolley", "May-Oct", "9 CM", 0.77, "32x18", 0.58, 1.99, "hanging basket flowers", true],
  ["M027", "Strawberries Mixed Trolley", "", "9 CM", 1.00, "32x18", 0.75, 1.99, "strawberry plant fruit", true]
];

// Plants by type, A–Z. [code, name, flowering, size, normal, shelfQty, shelfPrice, trolleyQty, trolleyPrice, rrp, imageSearch, homeGrown?]
// shelfQty null = trolley only.
window.SECTIONS = [
  ["Alpines", [
    ["S061", "Alpines Carry Six Pack – Mixed", "Apr-Jun", "6 PACK", 7.42, "14", 6.55, "70", 5.90, 15.99, "alpine plants rock garden flowers"],
    ["S058", "Aubrieta", "Apr-May", "9 CM", 1.27, "4x18", 1.12, "20x18", 1.01, 2.99, "Aubrieta"],
    ["S060", "Saxifraga", "Apr-May", "13 CM", 2.22, "4x8", 1.96, "20x8", 1.76, 4.99, "Saxifraga arendsii"],
    ["S576", "Lithodora Grace Ward", "May-Aug", "2 LITRE", 4.97, "10", 4.52, "30", 4.24, 10.99, "Lithodora diffusa"]
  ]],
  ["Bedding & Seasonal", [
    ["S001", "Primroses", "Feb-May", "10.5 CM", 0.90, "4x15", 0.68, "20x15", 0.61, 1.99, "Primula vulgaris hybrid colours", true],
    ["S002", "Narcissus Tete-a-tete Carry Six Pack", "Feb-Apr", "6 PACK", 4.50, "14", 3.38, "70", 3.04, 8.99, "Narcissus Tete-a-tete"],
    ["S007", "Sweet Peas", "Jun-Aug", "9 CM", 0.77, "4x18", 0.58, "20x18", 0.52, 1.99, "Lathyrus odoratus", true],
    ["S004", "Nasturtium Carry Six Pack", "Jun-Sep", "6 PACK", 3.50, "14", 2.63, "70", 2.37, 6.99, "Tropaeolum majus", true],
    ["S468", "Cyclamen", "Sep-Dec", "10.5 CM", 2.09, "1x10", 1.90, "4x10", 1.79, 4.99, "Cyclamen persicum", true]
  ]],
  ["Climbers & Wall Shrubs", [
    ["S759", "Jasminum officinale", "Jun-Sep", "3 LITRE", 6.89, "10", 5.86, "50", 5.27, 14.99, "Jasminum officinale"],
    ["S751", "Ceanothus Skylark Trellis", "May-Jun", "5 LITRE", 15.30, "6", 13.01, "30", 11.71, 31.99, "Ceanothus blue flowers"],
    ["S382", "Hedera White Variegated", "", "13 CM", 2.49, "1x8", 2.26, "5x8", 2.12, 5.99, "Hedera helix variegated"],
    ["S871", "Wisteria Alba on Tall Frame", "May-Jun", "20 LITRE", 58.64, "2", 49.84, "10", 44.86, 119.99, "Wisteria white flowers"]
  ]],
  ["Conifers", [
    ["S563", "Juniperus Blue Star", "", "2 LITRE", 4.76, "6", 4.33, "36", 4.07, 10.99, "Juniperus squamata Blue Star"],
    ["S556", "Chamaecyparis Baby Blue", "", "2 LITRE", 4.76, "6", 4.33, "36", 4.07, 10.99, "Chamaecyparis pisifera"],
    ["S372", "Cupressus Goldcrest on Stem", "", "2 LITRE", 9.00, "6", 8.18, "24", 7.80, 19.99, "Cupressus macrocarpa Goldcrest"],
    ["S805", "Taxus baccata", "", "7.5 LITRE", 14.77, "5", 12.55, "25", 11.30, 30.99, "Taxus baccata hedge"]
  ]],
  ["Fruit & Veg", [
    ["S008", "Strawberry Carry Six Pack", "", "6 PACK", 5.95, "14", 4.46, "70", 4.01, 8.99, "strawberry plant fruit", true],
    ["S047", "Rhubarb Raspberry Red", "", "3 LITRE", 5.50, "7", 4.13, "35", 3.72, 8.99, "Rhubarb plant", true],
    ["S151", "Blueberry Elizabeth", "", "2 LITRE", 6.20, "6", 5.27, "30", 4.74, 10.99, "Vaccinium corymbosum fruit"],
    ["S845", "Ficus Brown Turkey on Frame", "", "20 LITRE", 45.38, "2", 38.57, "10", 34.71, 92.99, "Ficus carica fruit tree"]
  ]],
  ["Grasses, Ferns & Bamboo", [
    ["S174", "Carex Everillo", "", "2 LITRE", 4.81, "10", 4.37, "30", 4.03, 10.99, "Carex oshimensis Everillo"],
    ["S267", "Festuca Intense Blue", "", "13 CM", 3.42, "1x8", 3.11, "5x8", 2.94, 7.99, "Festuca glauca"],
    ["S378", "Ferns – Outdoor", "", "2 LITRE", 4.03, "6", 3.66, "24", 3.45, 8.99, "Dryopteris filix-mas"],
    ["S734", "Fargesia Pingwu", "", "5 LITRE", 15.83, "6", 14.39, "17", 13.53, 34.99, "Fargesia bamboo"]
  ]],
  ["Heathers", [
    ["S010", "Heather Carry Six Pack", "", "6 PACK", 7.50, "14", 5.63, "70", 5.07, 13.99, "Calluna vulgaris garden heather", true],
    ["S012", "Heathers", "", "9 CM", 1.25, "4x18", 0.94, "20x18", 0.85, 2.99, "Erica carnea", true],
    ["S014", "Heathers", "", "2 LITRE", 3.50, "30", 2.63, "150", 2.37, 6.99, "Erica heather flowers", true]
  ]],
  ["Herbs & Lavender", [
    ["S168", "Herbs", "", "8.5 CM", 1.30, "16x14", 1.09, "80x14", 0.98, 2.99, "herbs in pots", true],
    ["S236", "Lavandula Officinalis", "Jun-Aug", "14 CM", 2.24, "2x8", 2.04, "5x8", 1.93, 4.99, "Lavandula angustifolia"],
    ["S130", "Rosmarinus Roseus", "Apr-May", "3 LITRE", 6.35, "7", 5.13, "35", 4.62, 12.99, "Rosemary flowers"],
    ["S255", "Thymus Citriodorus Green", "", "14 CM", 2.27, "1x8", 2.06, "5x8", 1.95, 4.99, "Thymus citriodorus"]
  ]],
  ["Perennials", [
    ["S439", "Geranium Rozanne", "May-Oct", "2 LITRE", 4.68, "6", 4.25, "24", 4.00, 10.99, "Geranium Rozanne", true],
    ["S416", "Erigeron karvinskianus", "May-Oct", "2 LITRE", 3.33, "6", 3.03, "24", 2.87, 7.99, "Erigeron karvinskianus", true],
    ["S029", "Helleborus Winter Sunshine", "Jan-Apr", "3 LITRE", 7.75, "7", 5.81, "35", 5.23, 13.99, "Helleborus niger flower", true],
    ["S015", "Acanthus Whitewater", "Jun-Aug", "3 LITRE", 6.75, "10", 4.99, "50", 4.49, 11.99, "Acanthus mollis flower"],
    ["S389", "Allium Globemaster", "May-Jun", "2 LITRE", 4.99, "6", 4.54, "24", 4.27, 10.99, "Allium Globemaster"],
    ["S411", "Brunnera macrophylla", "Apr-May", "2 LITRE", 5.15, "6", 4.68, "24", 4.41, 11.99, "Brunnera macrophylla", true],
    ["S424", "Geranium Blushing Turtle", "May-Sep", "2 LITRE", 4.68, "6", 4.25, "24", 4.00, 10.99, "Geranium pink flowers garden", true],
    ["S448", "English Bluebells", "Apr-May", "2 LITRE", 3.87, "6", 3.52, "24", 3.33, 8.99, "Hyacinthoides non-scripta"],
    ["S347", "Paeonia suffruticosa", "May-Jun", "15 CM", 7.57, "1x10", 6.88, "5x10", 6.42, 16.99, "Paeonia suffruticosa"],
    ["S507", "Aster", "Aug-Oct", "11 CM", 2.38, null, null, "6x10", 2.16, 5.99, "Aster garden flowers", true]
  ]],
  ["Rhododendrons, Azaleas & Camellias", [
    ["S675", "Camellia Bonomiana", "Feb-Apr", "3 LITRE", 17.06, "10", 15.51, "21", 14.53, 37.99, "Camellia japonica flower"],
    ["S071", "Azalea Arabesk", "Apr-May", "3 LITRE", 6.35, "7", 5.13, "35", 4.62, 12.99, "Azalea japonica red"],
    ["S460", "Rhododendron Red Devil XXL", "Apr-Jun", "5 LITRE", 19.09, "6", 17.35, "24", 16.36, 41.99, "Rhododendron red flowers"],
    ["S721", "Rhododendron Dwarf", "Apr-Jun", "13 CM", 2.76, "1x8", 2.51, "5x8", 2.37, 6.99, "Rhododendron dwarf flowering"]
  ]],
  ["Roses", [
    ["T017", "Patio Rose", "Jun-Sep", "3 LITRE", 8.32, null, null, "120", 6.20, 14.99, "patio rose flowers"],
    ["T049", "Ground Cover Rose", "Jun-Sep", "3 LITRE", 6.36, null, null, "36", 5.06, 12.99, "ground cover rose"],
    ["S858", "Roses Climbing on Frame", "Jun-Sep", "20 LITRE", 45.38, "2", 38.57, "10", 34.71, 92.99, "climbing rose"]
  ]],
  ["Shrubs", [
    ["S213", "Nandina Gulf Stream", "", "2 LITRE", 6.89, "10", 6.26, "30", 5.72, 15.99, "Nandina domestica"],
    ["S120", "Pittosporum Collaig Silver", "", "3 LITRE", 8.03, "7", 6.36, "35", 5.72, 15.99, "Pittosporum tenuifolium"],
    ["S351", "Hydrangea Black Diamonds", "Jul-Sep", "5 LITRE", 16.86, "6", 15.33, "17", 14.35, 36.99, "Hydrangea macrophylla"],
    ["S289", "Pieris Flaming Silver", "Mar-May", "5 LITRE", 11.88, "6", 10.80, "17", 10.16, 25.99, "Pieris japonica"],
    ["S181", "Andromeda Blue Ice", "Apr-May", "2 LITRE", 5.56, "10", 5.05, "30", 4.63, 12.99, "Andromeda polifolia"]
  ]],
  ["Topiary & Specimen Plants", [
    ["S573", "Buxus Ball (20cm)", "", "2 LITRE", 6.61, "10", 6.01, "30", 5.64, 14.99, "Buxus ball topiary"],
    ["S491", "Buxus Pyramid 60/70cm", "", "7.5 LITRE", 26.51, "5", 24.10, "11", 22.84, 57.99, "Buxus pyramid topiary"],
    ["S634", "Ilex crenata Pyramid 55cm", "", "4 LITRE", 17.68, "6", 16.07, "18", 15.08, 38.99, "Ilex crenata"],
    ["S586", "Laurus nobilis Pyramid 90cm", "", "4 LITRE", 34.97, "6", 31.79, "17", 29.75, 76.99, "Laurus nobilis topiary"]
  ]],
  ["Trees & Acers", [
    ["S697", "Acer Little Princess", "", "3 LITRE", 13.94, "10", 12.67, "21", 11.91, 30.99, "Acer palmatum"],
    ["S312", "Acer Orange Dream (50-60cm)", "", "4 LITRE", 14.97, "10", 13.61, "33", 12.77, 32.99, "Acer palmatum Orange Dream"],
    ["S711", "Eucalyptus gunnii Azura", "", "15 CM", 10.26, "2x6", 9.33, "6x6", 8.72, 22.99, "Eucalyptus gunnii"],
    ["S778", "Betula Jacquemontii", "", "50 LITRE", 99.75, "2", 84.79, "10", 76.31, 203.99, "Betula utilis jacquemontii"]
  ]],
  ["House Plants", [
    ["H046", "Monstera Obliqua", "", "12 CM", 4.77, "1x10", 4.34, "5x10", 4.06, 10.99, "Monstera houseplant"],
    ["H034", "Ficus Benjamina Twilight", "", "14 CM", 5.78, "1x8", 5.25, "5x8", 4.94, 12.99, "Ficus benjamina"],
    ["H039", "Haworthia Big Band", "", "11 CM", 2.93, "1x9", 2.66, "5x9", 2.49, 6.99, "Haworthia"],
    ["H056", "Schefflera Gerda", "", "13 CM", 4.32, "1x8", 3.93, "5x8", 3.71, 9.99, "Schefflera arboricola"]
  ]]
];

window.CONTACTS = [
  { name: "Jordan Paterson", role: "Sales Advisor", email: "jordan@example.com", tel: "01236 000 001" },
  { name: "Chris Begley", role: "Sales / Buyer", email: "chris@example.com", tel: "01236 000 002" },
  { name: "Douglas Moore", role: "UK National Sales Manager", email: "douglas@example.com", tel: "01236 000 003" },
  { name: "Phillipa Rimbault", role: "PR", email: "phillipa@example.com", tel: "01236 000 004" }
];

window.CUSTOMERS = {
  caulders: {
    name: "Caulders Garden Centres",
    short: "Caulders",
    logo: "https://www.caulders.co.uk/wp-content/uploads/Caulders-logo.png",
    contact: "Chris Begley"
  },
  demo: { name: "Your Garden Centre", short: "your garden centre", logo: null, contact: "Jordan Paterson" }
};
