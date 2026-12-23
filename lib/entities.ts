/**
 * Links from a publication into the canonical AgricultureID knowledge base.
 *
 * The Journal does not hold the corpus and must not import it: the main
 * repository's `data/` directory alone is 51 MB, and pulling any of it in
 * would couple the two builds and put megabytes of registry snapshots into a
 * publication's bundle. What the Journal holds instead is the URL SHAPE of each
 * entity family — enough to build a correct link, and nothing more.
 *
 * The cost of that choice is that a slug typo produces a link to a 404 rather
 * than a build error. That is paid for in `validate:journal`, which checks the
 * declared entity references against a small checked-in manifest of known
 * slugs, and in the main platform's own rendered-link audit.
 */
export const DATA_PAGES = {
  'shorthorn-jersey-milk-solids': {
    path: '/compare/breeds/shorthorn-jersey-milk-solids',
    label: 'Milking Shorthorn vs Jersey vs Brown Swiss',
  },
  'dairy-shorthorn': {
    path: '/breeds/dairy-shorthorn',
    label: 'Milking Shorthorn breed profile',
  },
  'jersey-cattle': {
    path: '/breeds/jersey-cattle',
    label: 'Jersey breed profile',
  },
  'lamancha-nigerian-dwarf-milk': {
    path: '/compare/breeds/lamancha-nigerian-dwarf-milk',
    label: 'LaMancha vs Nigerian Dwarf vs Toggenburg milk',
  },
  'lamancha-goat': {
    path: '/breeds/lamancha-goat',
    label: 'LaMancha breed profile',
  },
  'nigerian-dwarf': {
    path: '/breeds/nigerian-dwarf',
    label: 'Nigerian Dwarf breed profile',
  },
  'boer-kiko-weaning': {
    path: '/compare/breeds/boer-kiko-weaning',
    label: 'Boer vs Kiko kid weight weaned per doe',
  },
  'boer-goat': { path: '/breeds/boer-goat', label: 'Boer breed profile' },
  kiko: { path: '/breeds/kiko', label: 'Kiko breed profile' },
  'calf-weaning-sires': {
    path: '/compare/breeds/calf-weaning-sires',
    label: 'Simmental vs Angus vs Charolais calf weights',
  },
  simmental: { path: '/breeds/simmental', label: 'Simmental breed profile' },
  'aberdeen-angus': {
    path: '/breeds/aberdeen-angus',
    label: 'Angus breed profile',
  },
  'lamb-sire-carcass-yield': {
    path: '/compare/breeds/lamb-sire-carcass-yield',
    label: 'Dorper vs Katahdin vs Suffolk lamb carcasses',
  },
  dorper: { path: '/breeds/dorper', label: 'Dorper breed profile' },
  katahdin: { path: '/breeds/katahdin', label: 'Katahdin breed profile' },
  'pig-gain-and-backfat': {
    path: '/compare/breeds/pig-gain-and-backfat',
    label: 'Berkshire vs Landrace vs Duroc growth',
  },
  'berkshire-pig': {
    path: '/breeds/berkshire-pig',
    label: 'Berkshire breed profile',
  },
  'landrace-pig': {
    path: '/breeds/landrace-pig',
    label: 'Landrace breed profile',
  },
  'longwool-fleece-ranges': {
    path: '/compare/breeds/longwool-fleece-ranges',
    label: 'Lincoln Longwool vs Romney vs Border Leicester',
  },
  'lincoln-longwool': {
    path: '/breeds/lincoln-longwool',
    label: 'Lincoln Longwool breed profile',
  },
  'romney-sheep': {
    path: '/breeds/romney-sheep',
    label: 'Romney breed profile',
  },
  'heritage-hen-egg-output': {
    path: '/compare/breeds/heritage-hen-egg-output',
    label: 'Plymouth Rock vs New Hampshire vs Sussex eggs',
  },
  'plymouth-rock': {
    path: '/breeds/plymouth-rock',
    label: 'Plymouth Rock breed profile',
  },
  'new-hampshire-chicken': {
    path: '/breeds/new-hampshire-chicken',
    label: 'New Hampshire breed profile',
  },
  'soybean-calendar': {
    path: '/crop-calendars/soybean',
    label: 'Soybean planting and harvest calendar',
  },
  'maize-calendar': {
    path: '/crop-calendars/maize',
    label: 'Maize (corn) planting and harvest calendar',
  },
  'rice-calendar': {
    path: '/crop-calendars/rice',
    label: 'Rice planting and harvest calendar',
  },
  'sorghum-calendar': {
    path: '/crop-calendars/sorghum',
    label: 'Sorghum planting and harvest calendar',
  },
  'sunflower-calendar': {
    path: '/crop-calendars/sunflower',
    label: 'Sunflower planting and harvest calendar',
  },
  'oilseed-rape-calendar': {
    path: '/crop-calendars/oilseed-rape',
    label: 'Oilseed rape (rapeseed) planting and harvest calendar',
  },
  'sugar-beet-calendar': {
    path: '/crop-calendars/sugar-beet',
    label: 'Sugar beet planting and harvest calendar',
  },
  'potato-calendar': {
    path: '/crop-calendars/potato',
    label: 'Potato planting and harvest calendar',
  },
  'eastern-europe-producers': {
    path: '/compare/countries/eastern-europe-producers',
    label: 'Cereal production and yield in Eastern Europe',
  },
  'major-oilseeds': {
    path: '/compare/crops/major-oilseeds',
    label: 'Soybeans and other oilseed crops',
  },
  'cereal-yield': {
    path: '/agricultural-data/cereal-yield',
    label: 'Cereal yield by country',
  },
  'cereal-production': {
    path: '/agricultural-data/cereal-production',
    label: 'Cereal production by country',
  },
  soybeans: {
    path: '/agricultural-markets/soybeans',
    label: 'Soybean market data',
  },

  'climate-and-water': {
    path: '/climate-and-water#irrigation-flags',
    label: 'FAOSTAT irrigation records and flags',
  },
  'americas-grain-exporters': {
    path: '/compare/countries/americas-grain-exporters',
    label: 'Cereal yields in the Americas',
  },
} as const;

export function isDataPage(slug: string): slug is keyof typeof DATA_PAGES {
  return Object.hasOwn(DATA_PAGES, slug);
}

export const ENTITY_PATHS = {
  dataPages: '',
  crops: 'crops',
  cultivars: 'cultivars',
  livestock: 'livestock',
  commodities: 'commodities',
  authorities: 'agricultural-authorities',
  registries: 'agricultural-registries',
  regulations: 'agricultural-regulations',
  datasets: 'datasets',
  tools: 'tools',
  countries: 'countries',
} as const;

export type EntityFamily = keyof typeof ENTITY_PATHS;

export const ENTITY_FAMILY_LABEL: Record<EntityFamily, string> = {
  crops: 'Crop',
  cultivars: 'Cultivar',
  livestock: 'Livestock',
  commodities: 'Commodity',
  authorities: 'Authority',
  registries: 'Official registry',
  regulations: 'Compliance topic',
  datasets: 'Dataset',
  dataPages: 'Data tables',
  tools: 'Tool',
  countries: 'Country',
};

/** Path on the main platform for one entity, relative to the site root. */
export function entityPath(family: EntityFamily, slug: string): string {
  if (family === 'dataPages') {
    if (!isDataPage(slug)) throw new Error('Unknown data page: ' + slug);
    return DATA_PAGES[slug].path;
  }
  return `/${ENTITY_PATHS[family]}/${slug}`;
}
