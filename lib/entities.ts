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
  'barley-concentration-uganda-ecuador-chile-tanzania': {
    path: '/compare/seasons/barley-concentration-uganda-ecuador-chile-tanzania',
    label:
      'Barley harvest concentration in Uganda, Ecuador, Chile and Tanzania',
  },
  'wheat-concentration-uganda-mali-burundi-timor-leste': {
    path: '/compare/seasons/wheat-concentration-uganda-mali-burundi-timor-leste',
    label: 'Bread wheat concentration in Uganda, Mali, Burundi and Timor-Leste',
  },
  'rice-concentration-ecuador-ethiopia-egypt-chile': {
    path: '/compare/seasons/rice-concentration-ecuador-ethiopia-egypt-chile',
    label: 'Rice harvest concentration in Ecuador, Ethiopia, Egypt and Chile',
  },
  'sorghum-concentration-madagascar-bolivia-chad-myanmar': {
    path: '/compare/seasons/sorghum-concentration-madagascar-bolivia-chad-myanmar',
    label: 'Sorghum concentration in Madagascar, Bolivia, Chad and Myanmar',
  },
  'sunflower-concentration-tanzania-morocco-tunisia-korea': {
    path: '/compare/seasons/sunflower-concentration-tanzania-morocco-tunisia-korea',
    label:
      'Sunflower concentration in Tanzania, Morocco, Tunisia and North Korea',
  },
  'soybean-concentration-equatorial-guinea-sierra-leone': {
    path: '/compare/seasons/soybean-concentration-equatorial-guinea-sierra-leone',
    label:
      'Soybean concentration in Equatorial Guinea, Sierra Leone, Mali and Morocco',
  },
  'sesame-concentration-togo-tunisia-eritrea-korea': {
    path: '/compare/seasons/sesame-concentration-togo-tunisia-eritrea-korea',
    label: 'Sesame concentration in Togo, Tunisia, Eritrea and North Korea',
  },
  'groundnut-concentration-timor-leste-kyrgyzstan': {
    path: '/compare/seasons/groundnut-concentration-timor-leste-kyrgyzstan',
    label:
      'Groundnut concentration in Timor-Leste, Kyrgyzstan, Eritrea and North Korea',
  },
  'cassava-concentration-sierra-leone-and-chad': {
    path: '/compare/seasons/cassava-concentration-sierra-leone-and-chad',
    label:
      'Cassava concentration in Sierra Leone, Chad, Cabo Verde and Equatorial Guinea',
  },
  'potato-concentration-eritrea-and-chad': {
    path: '/compare/seasons/potato-concentration-eritrea-and-chad',
    label:
      'Potato harvest concentration in Eritrea, Chad, Mauritania and Malawi',
  },
  'onion-concentration-ethiopia-ecuador-bolivia-malawi': {
    path: '/compare/seasons/onion-concentration-ethiopia-ecuador-bolivia-malawi',
    label:
      'Onion harvest concentration in Ethiopia, Ecuador, Bolivia and Malawi',
  },
  'garlic-concentration-chad-ecuador-mauritius-pakistan': {
    path: '/compare/seasons/garlic-concentration-chad-ecuador-mauritius-pakistan',
    label: 'Garlic concentration in Chad, Ecuador, Mauritius and Pakistan',
  },
  'cucumber-concentration-chad-pakistan-tunisia-cabo-verde': {
    path: '/compare/seasons/cucumber-concentration-chad-pakistan-tunisia-cabo-verde',
    label: 'Cucumber concentration in Chad, Pakistan, Tunisia and Cabo Verde',
  },
  'watermelon-concentration-morocco-october-handover': {
    path: '/compare/seasons/watermelon-concentration-morocco-october-handover',
    label: 'Watermelon concentration in Morocco, Cabo Verde, Chile and Togo',
  },
  'turnip-concentration-pakistan-nepal-niger-togo': {
    path: '/compare/seasons/turnip-concentration-pakistan-nepal-niger-togo',
    label: 'Turnip harvest concentration in Pakistan, Nepal, Niger and Togo',
  },
  'cabbage-concentration-myanmar-pakistan-ghana-somalia': {
    path: '/compare/seasons/cabbage-concentration-myanmar-pakistan-ghana-somalia',
    label:
      'Cabbage harvest concentration in Myanmar, Pakistan, Ghana and Somalia',
  },
  'global-crop-supply-concentration-explorer': {
    path: '/global-crop-supply-concentration-explorer',
    label: 'Global Crop Supply Concentration Explorer',
  },
  'barley-four-origins-bolivia-chile-ecuador-uganda': {
    path: '/compare/seasons/barley-four-origins-bolivia-chile-ecuador-uganda',
    label: 'Barley diversification across Bolivia, Chile, Ecuador and Uganda',
  },
  'wheat-mauritania-uganda-and-two-backups': {
    path: '/compare/seasons/wheat-mauritania-uganda-and-two-backups',
    label: 'Bread wheat coverage in Mauritania, Uganda, Ecuador and Malawi',
  },
  'rice-liberia-nine-days-in-august': {
    path: '/compare/seasons/rice-liberia-nine-days-in-august',
    label: 'Rice diversification in Ecuador, Ethiopia, Liberia and Mali',
  },
  'sorghum-mali-and-the-may-boundary': {
    path: '/compare/seasons/sorghum-mali-and-the-may-boundary',
    label: 'Sorghum diversification in Chad, Madagascar, Malawi and Mali',
  },
  'sunflower-tanzania-and-three-overlaps': {
    path: '/compare/seasons/sunflower-tanzania-and-three-overlaps',
    label: 'Sunflower harvest overlap in Tanzania, Mali, Malawi and Sudan',
  },
  'soybean-ecuador-liberia-and-short-windows': {
    path: '/compare/seasons/soybean-ecuador-liberia-and-short-windows',
    label:
      'Soybean harvest overlap in Ecuador, Liberia, Kyrgyzstan and Sierra Leone',
  },
  'sesame-december-colombia-and-togo': {
    path: '/compare/seasons/sesame-december-colombia-and-togo',
    label: 'Sesame coverage in Colombia, Nepal, Sri Lanka and Togo',
  },
  'groundnut-timor-leste-and-three-seasonal-origins': {
    path: '/compare/seasons/groundnut-timor-leste-and-three-seasonal-origins',
    label:
      'Groundnut diversification in Timor-Leste, Algeria, Nepal and Tunisia',
  },
  'cassava-niger-bolivia-and-december': {
    path: '/compare/seasons/cassava-niger-bolivia-and-december',
    label: 'Cassava coverage in Bolivia, Colombia, Niger and Somalia',
  },
  'potato-eritrea-chad-and-two-other-origins': {
    path: '/compare/seasons/potato-eritrea-chad-and-two-other-origins',
    label:
      'Potato diversification in Chad, Chile, Eritrea and Equatorial Guinea',
  },
  'onion-ethiopia-chad-ecuador-and-cote-divoire': {
    path: '/compare/seasons/onion-ethiopia-chad-ecuador-and-cote-divoire',
    label: 'Onion coverage in Chad, Côte d’Ivoire, Ecuador and Ethiopia',
  },
  'garlic-equal-totals-different-gaps': {
    path: '/compare/seasons/garlic-equal-totals-different-gaps',
    label: 'Garlic diversification in Chad, Ecuador, Morocco and Tunisia',
  },
  'cucumber-may-pakistan-tunisia': {
    path: '/compare/seasons/cucumber-may-pakistan-tunisia',
    label: 'Cucumber coverage in Chad, Morocco, Pakistan and Tunisia',
  },
  'watermelon-april-mauritius-chad': {
    path: '/compare/seasons/watermelon-april-mauritius-chad',
    label: 'Watermelon coverage in Chad, Morocco, Mauritius and Pakistan',
  },
  'turnip-four-pairs-niger-pakistan-togo-tunisia': {
    path: '/compare/seasons/turnip-four-pairs-niger-pakistan-togo-tunisia',
    label: 'Turnip diversification in Niger, Pakistan, Togo and Tunisia',
  },
  'cabbage-somalia-june-july': {
    path: '/compare/seasons/cabbage-somalia-june-july',
    label: 'Cabbage diversification in Myanmar, Pakistan, Somalia and Tunisia',
  },
  'global-crop-supply-diversification-explorer': {
    path: '/global-crop-supply-diversification-explorer',
    label: 'Global Crop Supply Diversification Explorer',
  },
  'barley-replacing-uganda-with-chile': {
    path: '/compare/seasons/barley-replacing-uganda-with-chile',
    label: 'Barley harvest resilience in Uganda, Ecuador and Mauritania',
  },
  'wheat-replacing-uganda-with-malawi': {
    path: '/compare/seasons/wheat-replacing-uganda-with-malawi',
    label: 'Bread wheat resilience in Uganda, Mali and Timor-Leste',
  },
  'rice-replacing-ecuador-with-mauritania': {
    path: '/compare/seasons/rice-replacing-ecuador-with-mauritania',
    label: 'Rice harvest resilience in Ecuador, Egypt and Chile',
  },
  'sorghum-replacing-madagascar-with-malawi': {
    path: '/compare/seasons/sorghum-replacing-madagascar-with-malawi',
    label: 'Sorghum resilience in Madagascar, Bolivia and Liberia',
  },
  'sunflower-replacing-ethiopia-with-tanzania': {
    path: '/compare/seasons/sunflower-replacing-ethiopia-with-tanzania',
    label: 'Sunflower resilience in Ethiopia, Sudan and Mali',
  },
  'soybean-replacing-ecuador-with-mali': {
    path: '/compare/seasons/soybean-replacing-ecuador-with-mali',
    label: 'Soybean resilience in Ecuador, Equatorial Guinea and Morocco',
  },
  'sesame-replacing-togo-with-morocco': {
    path: '/compare/seasons/sesame-replacing-togo-with-morocco',
    label: 'Sesame resilience in Togo, Somalia and Jordan',
  },
  'groundnut-replacing-colombia-with-sierra-leone': {
    path: '/compare/seasons/groundnut-replacing-colombia-with-sierra-leone',
    label: 'Groundnut resilience in Colombia, Malawi and Eritrea',
  },
  'cassava-replacing-niger-with-sierra-leone': {
    path: '/compare/seasons/cassava-replacing-niger-with-sierra-leone',
    label: 'Cassava resilience in Niger, Cabo Verde and Somalia',
  },
  'potato-replacing-eritrea-with-chile': {
    path: '/compare/seasons/potato-replacing-eritrea-with-chile',
    label: 'Potato resilience in Eritrea, Chad and Mauritius',
  },
  'onion-replacing-chad-with-bolivia': {
    path: '/compare/seasons/onion-replacing-chad-with-bolivia',
    label: 'Onion resilience in Chad, Ethiopia and Pakistan',
  },
  'garlic-replacing-ecuador-with-morocco': {
    path: '/compare/seasons/garlic-replacing-ecuador-with-morocco',
    label: 'Garlic resilience in Ecuador, Mauritius and Sudan',
  },
  'cucumber-replacing-chad-with-sudan': {
    path: '/compare/seasons/cucumber-replacing-chad-with-sudan',
    label: 'Cucumber resilience in Chad, Morocco and Tunisia',
  },
  'watermelon-replacing-morocco-with-pakistan': {
    path: '/compare/seasons/watermelon-replacing-morocco-with-pakistan',
    label: 'Watermelon resilience in Morocco, Togo and Cabo Verde',
  },
  'turnip-replacing-pakistan-with-togo': {
    path: '/compare/seasons/turnip-replacing-pakistan-with-togo',
    label: 'Turnip resilience in Pakistan, Nepal and Tunisia',
  },
  'cabbage-replacing-myanmar-with-cabo-verde': {
    path: '/compare/seasons/cabbage-replacing-myanmar-with-cabo-verde',
    label: 'Cabbage resilience in Myanmar, Ghana and Tunisia',
  },
  'global-crop-supply-resilience-explorer': {
    path: '/global-crop-supply-resilience-explorer',
    label: 'Global Crop Supply Resilience Explorer',
  },
  'barley-chile-uganda-ecuador': {
    path: '/compare/seasons/barley-chile-uganda-ecuador',
    label: 'Barley coverage in Chile, Uganda and Ecuador',
  },
  'bread-wheat-sudan-uganda-mali': {
    path: '/compare/seasons/bread-wheat-sudan-uganda-mali',
    label: 'Bread wheat coverage in Sudan, Uganda and Mali',
  },
  'rice-chile-ethiopia-ecuador': {
    path: '/compare/seasons/rice-chile-ethiopia-ecuador',
    label: 'Rice coverage in Chile, Ethiopia and Ecuador',
  },
  'sorghum-madagascar-chad-bolivia': {
    path: '/compare/seasons/sorghum-madagascar-chad-bolivia',
    label: 'Sorghum coverage in Madagascar, Chad and Bolivia',
  },
  'sunflower-mali-tunisia-tanzania': {
    path: '/compare/seasons/sunflower-mali-tunisia-tanzania',
    label: 'Sunflower coverage in Mali, Tunisia and Tanzania',
  },
  'soybean-morocco-sierra-leone-equatorial-guinea': {
    path: '/compare/seasons/soybean-morocco-sierra-leone-equatorial-guinea',
    label: 'Soybean coverage in Morocco, Sierra Leone and Equatorial Guinea',
  },
  'sesame-sri-lanka-nepal-togo': {
    path: '/compare/seasons/sesame-sri-lanka-nepal-togo',
    label: 'Sesame coverage in Sri Lanka, Nepal and Togo',
  },
  'groundnut-kyrgyzstan-sierra-leone-bangladesh': {
    path: '/compare/seasons/groundnut-kyrgyzstan-sierra-leone-bangladesh',
    label: 'Groundnut coverage in Kyrgyzstan, Sierra Leone and Bangladesh',
  },
  'cassava-niger-somalia-bolivia': {
    path: '/compare/seasons/cassava-niger-somalia-bolivia',
    label: 'Cassava coverage in Niger, Somalia and Bolivia',
  },
  'potato-mauritius-malawi-eritrea': {
    path: '/compare/seasons/potato-mauritius-malawi-eritrea',
    label: 'Potato coverage in Mauritius, Malawi and Eritrea',
  },
  'onion-ethiopia-chad-ecuador': {
    path: '/compare/seasons/onion-ethiopia-chad-ecuador',
    label: 'Onion coverage in Ethiopia, Chad and Ecuador',
  },
  'garlic-mauritius-chad-ecuador': {
    path: '/compare/seasons/garlic-mauritius-chad-ecuador',
    label: 'Garlic coverage in Mauritius, Chad and Ecuador',
  },
  'cucumber-cabo-verde-chad-pakistan': {
    path: '/compare/seasons/cucumber-cabo-verde-chad-pakistan',
    label: 'Cucumber coverage in Cabo Verde, Chad and Pakistan',
  },
  'watermelon-nepal-chad-morocco': {
    path: '/compare/seasons/watermelon-nepal-chad-morocco',
    label: 'Watermelon coverage in Nepal, Chad and Morocco',
  },
  'turnip-nepal-tunisia-togo': {
    path: '/compare/seasons/turnip-nepal-tunisia-togo',
    label: 'Turnip coverage in Nepal, Tunisia and Togo',
  },
  'cabbage-pakistan-somalia-myanmar': {
    path: '/compare/seasons/cabbage-pakistan-somalia-myanmar',
    label: 'Cabbage coverage in Pakistan, Somalia and Myanmar',
  },
  'global-crop-supply-gap-explorer': {
    path: '/global-crop-supply-gap-explorer',
    label: 'Global Crop Supply Gap Explorer',
  },
  'maize-colombia-zimbabwe': {
    path: '/compare/seasons/maize-colombia-zimbabwe',
    label: 'Maize harvests in Colombia and Zimbabwe',
  },
  'rice-egypt-pakistan': {
    path: '/compare/seasons/rice-egypt-pakistan',
    label: 'Rice harvests in Egypt and Pakistan',
  },
  'sorghum-eritrea-djibouti': {
    path: '/compare/seasons/sorghum-eritrea-djibouti',
    label: 'Sorghum across New Year in Eritrea and Djibouti',
  },
  'bread-wheat-nepal-jordan': {
    path: '/compare/seasons/bread-wheat-nepal-jordan',
    label: 'Bread wheat in Nepal and Jordan',
  },
  'sunflower-mali-myanmar-eswatini-morocco': {
    path: '/compare/seasons/sunflower-mali-myanmar-eswatini-morocco',
    label: 'Sunflower in Mali, Myanmar, Eswatini and Morocco',
  },
  'soybean-sierra-leone-kenya-zimbabwe': {
    path: '/compare/seasons/soybean-sierra-leone-kenya-zimbabwe',
    label: 'Soybean in Sierra Leone, Kenya and Zimbabwe',
  },
  'sesame-somalia-tanzania-kenya': {
    path: '/compare/seasons/sesame-somalia-tanzania-kenya',
    label: 'Sesame in Somalia, Tanzania and Kenya',
  },
  'groundnut-liberia-guinea': {
    path: '/compare/seasons/groundnut-liberia-guinea',
    label: 'Groundnut in Liberia and Guinea',
  },
  'potato-eritrea-myanmar-niger': {
    path: '/compare/seasons/potato-eritrea-myanmar-niger',
    label: 'Potato harvests in Eritrea, Myanmar and Niger',
  },
  'yam-equatorial-guinea-cote-divoire': {
    path: '/compare/seasons/yam-equatorial-guinea-cote-divoire',
    label: 'Yam in Equatorial Guinea and Côte d’Ivoire',
  },
  'onion-chile-sudan': {
    path: '/compare/seasons/onion-chile-sudan',
    label: 'Onions in Chile and Sudan',
  },
  'garlic-uganda-morocco-ethiopia': {
    path: '/compare/seasons/garlic-uganda-morocco-ethiopia',
    label: 'Garlic in Uganda, Morocco and Ethiopia',
  },
  'tomato-togo-chad': {
    path: '/compare/seasons/tomato-togo-chad',
    label: 'Tomatoes across November and December in Togo and Chad',
  },
  'watermelon-egypt-mauritania': {
    path: '/compare/seasons/watermelon-egypt-mauritania',
    label: 'Watermelon in Egypt and Mauritania',
  },
  'cucumber-north-korea-cabo-verde': {
    path: '/compare/seasons/cucumber-north-korea-cabo-verde',
    label: 'Cucumber in North Korea and Cabo Verde',
  },
  'cabbage-tanzania-nepal': {
    path: '/compare/seasons/cabbage-tanzania-nepal',
    label: 'Cabbage in Tanzania and Nepal',
  },
  'global-crop-supply-calendar': {
    path: '/global-crop-supply-calendar',
    label: 'Global Crop Supply Calendar',
  },
  'bread-wheat-july-ethiopia-ecuador-burundi': {
    path: '/compare/seasons/bread-wheat-july-ethiopia-ecuador-burundi',
    label: 'July bread wheat in Ethiopia, Ecuador and Burundi',
  },
  'wheat-calendar': {
    path: '/crop-calendars/wheat',
    label: 'Wheat calendar',
  },
  'barley-bolivia-chile-colombia-bangladesh': {
    path: '/compare/seasons/barley-bolivia-chile-colombia-bangladesh',
    label: 'Barley across Bolivia, Chile, Colombia and Bangladesh',
  },
  'barley-calendar': {
    path: '/crop-calendars/barley',
    label: 'Barley calendar',
  },
  'oats-bolivia-chile-colombia-azerbaijan': {
    path: '/compare/seasons/oats-bolivia-chile-colombia-azerbaijan',
    label: 'Oat harvests from the Andes to Azerbaijan',
  },
  'oats-calendar': {
    path: '/crop-calendars/oats',
    label: 'Oats calendar',
  },
  'millet-ghana-guinea-cameroon-cote-divoire': {
    path: '/compare/seasons/millet-ghana-guinea-cameroon-cote-divoire',
    label: 'Millet in Ghana, Guinea, Cameroon and Côte d’Ivoire',
  },
  'millet-calendar': {
    path: '/crop-calendars/millet',
    label: 'Millet calendar',
  },
  'chickpea-lentil-algeria-bangladesh-azerbaijan': {
    path: '/compare/seasons/chickpea-lentil-algeria-bangladesh-azerbaijan',
    label: 'Chickpea and lentil in Algeria, Bangladesh and Azerbaijan',
  },
  'chickpea-calendar': {
    path: '/crop-calendars/chickpea',
    label: 'Chickpea calendar',
  },
  'lentil-calendar': {
    path: '/crop-calendars/lentil',
    label: 'Lentil calendar',
  },
  'dry-pea-groundnut-bangladesh-bolivia-burundi': {
    path: '/compare/seasons/dry-pea-groundnut-bangladesh-bolivia-burundi',
    label: 'Dry pea and groundnut around the end of April',
  },
  'pea-calendar': {
    path: '/crop-calendars/pea',
    label: 'Pea calendar',
  },
  'groundnut-calendar': {
    path: '/crop-calendars/groundnut',
    label: 'Groundnut calendar',
  },
  'lima-common-bean-kyrgyzstan-nepal-cabo-verde': {
    path: '/compare/seasons/lima-common-bean-kyrgyzstan-nepal-cabo-verde',
    label: 'Lima beans and dry common beans across five zones',
  },
  'lima-bean-calendar': {
    path: '/crop-calendars/lima-bean',
    label: 'Lima bean calendar',
  },
  'common-bean-calendar': {
    path: '/crop-calendars/common-bean',
    label: 'Common bean calendar',
  },
  'cassava-cameroon-bolivia-cote-divoire': {
    path: '/compare/seasons/cassava-cameroon-bolivia-cote-divoire',
    label: 'Cassava harvest coverage in Cameroon, Bolivia and Côte d’Ivoire',
  },
  'cassava-calendar': {
    path: '/crop-calendars/cassava',
    label: 'Cassava calendar',
  },
  'cabbage-brussels-sprouts-chile-cameroon-nepal': {
    path: '/compare/seasons/cabbage-brussels-sprouts-chile-cameroon-nepal',
    label: 'Cabbage and Brussels sprouts across four countries',
  },
  'cabbage-calendar': {
    path: '/crop-calendars/cabbage',
    label: 'Cabbage calendar',
  },
  'brussels-sprouts-calendar': {
    path: '/crop-calendars/brussels-sprouts',
    label: 'Brussels sprouts calendar',
  },
  'broccoli-cauliflower-cabo-verde-bangladesh-colombia': {
    path: '/compare/seasons/broccoli-cauliflower-cabo-verde-bangladesh-colombia',
    label: 'Broccoli and cauliflower in Cabo Verde, Bangladesh and Colombia',
  },
  'broccoli-calendar': {
    path: '/crop-calendars/broccoli',
    label: 'Broccoli calendar',
  },
  'cauliflower-calendar': {
    path: '/crop-calendars/cauliflower',
    label: 'Cauliflower calendar',
  },
  'kale-pak-choi-liberia-kenya-uganda': {
    path: '/compare/seasons/kale-pak-choi-liberia-kenya-uganda',
    label: 'Kale and pak choi across Liberia, Kenya and Uganda',
  },
  'kale-calendar': {
    path: '/crop-calendars/kale',
    label: 'Kale calendar',
  },
  'pak-choi-calendar': {
    path: '/crop-calendars/pak-choi',
    label: 'Pak choi calendar',
  },
  'turnip-cabo-verde-cameroon-azerbaijan': {
    path: '/compare/seasons/turnip-cabo-verde-cameroon-azerbaijan',
    label: 'Turnip harvests in Cabo Verde, Cameroon and Azerbaijan',
  },
  'turnip-calendar': {
    path: '/crop-calendars/turnip',
    label: 'Turnip calendar',
  },
  'tomato-chilli-eggplant-azerbaijan-colombia-chile': {
    path: '/compare/seasons/tomato-chilli-eggplant-azerbaijan-colombia-chile',
    label: 'Tomato, dry chilli and eggplant across three growing regions',
  },
  'tomato-calendar': {
    path: '/crop-calendars/tomato',
    label: 'Tomato calendar',
  },
  'chili-pepper-calendar': {
    path: '/crop-calendars/chili-pepper',
    label: 'Chili pepper calendar',
  },
  'eggplant-calendar': {
    path: '/crop-calendars/eggplant',
    label: 'Eggplant calendar',
  },
  'sweetcorn-burundi-cameroon-azerbaijan': {
    path: '/compare/seasons/sweetcorn-burundi-cameroon-azerbaijan',
    label: 'Sweetcorn in Burundi, Cameroon, Azerbaijan and Côte d’Ivoire',
  },
  'sweetcorn-calendar': {
    path: '/crop-calendars/sweetcorn',
    label: 'Sweetcorn calendar',
  },
  'watermelon-melon-cameroon-chile-azerbaijan': {
    path: '/compare/seasons/watermelon-melon-cameroon-chile-azerbaijan',
    label: 'Watermelon and melon in Cameroon, Chile and Azerbaijan',
  },
  'watermelon-calendar': {
    path: '/crop-calendars/watermelon',
    label: 'Watermelon calendar',
  },
  'melon-calendar': {
    path: '/crop-calendars/melon',
    label: 'Melon calendar',
  },
  'grapes-apples-jordan-chile-bolivia': {
    path: '/compare/seasons/grapes-apples-jordan-chile-bolivia',
    label: 'Grapes and apples in Jordan, Chile and Bolivia',
  },
  'grape-calendar': {
    path: '/crop-calendars/grape',
    label: 'Grape calendar',
  },
  'apple-calendar': {
    path: '/crop-calendars/apple',
    label: 'Apple calendar',
  },
  'global-harvest-availability-explorer': {
    path: '/global-harvest-availability-explorer',
    label: 'Global Harvest Availability Explorer',
  },
  'carrot-beetroot-azerbaijan-bangladesh-bolivia': {
    path: '/compare/seasons/carrot-beetroot-azerbaijan-bangladesh-bolivia',
    label: 'Carrot and beetroot in Azerbaijan, Algeria, Bangladesh and Bolivia',
  },
  'carrot-calendar': {
    path: '/crop-calendars/carrot',
    label: 'Carrot calendar',
  },
  'beetroot-calendar': {
    path: '/crop-calendars/beetroot',
    label: 'Beetroot calendar',
  },
  'onion-garlic-bolivia-chile-colombia-algeria': {
    path: '/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria',
    label: 'Onion and garlic harvests in the Andes and North Africa',
  },
  'onion-calendar': {
    path: '/crop-calendars/onion',
    label: 'Onion calendar',
  },
  'garlic-calendar': {
    path: '/crop-calendars/garlic',
    label: 'Garlic calendar',
  },
  'pumpkin-cucumber-chile-azerbaijan-cameroon': {
    path: '/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon',
    label: 'Pumpkin and cucumber in Chile, Azerbaijan and Cameroon',
  },
  'pumpkin-calendar': {
    path: '/crop-calendars/pumpkin',
    label: 'Pumpkin calendar',
  },
  'cucumber-calendar': {
    path: '/crop-calendars/cucumber',
    label: 'Cucumber calendar',
  },
  'lettuce-radish-leek-may-harvest': {
    path: '/compare/seasons/lettuce-radish-leek-may-harvest',
    label: 'Lettuce, radish and leek across three continents',
  },
  'lettuce-calendar': {
    path: '/crop-calendars/lettuce',
    label: 'Lettuce calendar',
  },
  'radish-calendar': {
    path: '/crop-calendars/radish',
    label: 'Radish calendar',
  },
  'leek-calendar': {
    path: '/crop-calendars/leek',
    label: 'Leek calendar',
  },
  'faba-bean-bangladesh-colombia-chile-algeria': {
    path: '/compare/seasons/faba-bean-bangladesh-colombia-chile-algeria',
    label: 'Four faba bean calendars from Bangladesh to Chile',
  },
  'faba-bean-calendar': {
    path: '/crop-calendars/faba-bean',
    label: 'Faba bean calendar',
  },
  'cowpea-mung-bean-october-january': {
    path: '/compare/seasons/cowpea-mung-bean-october-january',
    label: 'Cowpea and mung bean across October and January',
  },
  'cowpea-calendar': {
    path: '/crop-calendars/cowpea',
    label: 'Cowpea calendar',
  },
  'mung-bean-calendar': {
    path: '/crop-calendars/mung-bean',
    label: 'Mung bean calendar',
  },
  'pigeon-pea-clover-winter-overlap': {
    path: '/compare/seasons/pigeon-pea-clover-winter-overlap',
    label: 'Pigeon pea, berseem clover and alfalfa at the year boundary',
  },
  'pigeon-pea-calendar': {
    path: '/crop-calendars/pigeon-pea',
    label: 'Pigeon pea calendar',
  },
  'berseem-clover-calendar': {
    path: '/crop-calendars/berseem-clover',
    label: 'Berseem clover calendar',
  },
  'alfalfa-calendar': {
    path: '/crop-calendars/alfalfa',
    label: 'Alfalfa calendar',
  },
  'sweet-potato-bangladesh-djibouti-cameroon': {
    path: '/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon',
    label: 'Sweet potato harvests in Bangladesh, Djibouti and Cameroon',
  },
  'sweet-potato-calendar': {
    path: '/crop-calendars/sweet-potato',
    label: 'Sweet potato calendar',
  },
  'durum-emmer-ethiopia-algeria-azerbaijan': {
    path: '/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan',
    label: 'Durum wheat and emmer in Ethiopia, Algeria and Azerbaijan',
  },
  'durum-wheat-calendar': {
    path: '/crop-calendars/durum-wheat',
    label: 'Durum wheat calendar',
  },
  'emmer-calendar': {
    path: '/crop-calendars/emmer',
    label: 'Emmer calendar',
  },
  'flax-eritrea-ethiopia-nepal-azerbaijan': {
    path: '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
    label: 'Flax in Eritrea, Ethiopia, Nepal and Azerbaijan',
  },
  'flax-calendar': {
    path: '/crop-calendars/flax',
    label: 'Flax calendar',
  },
  'cotton-eritrea-senegal-nepal-pakistan': {
    path: '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
    label: 'Cotton calendars in Eritrea, Senegal, Nepal and Pakistan',
  },
  'cotton-calendar': {
    path: '/crop-calendars/cotton',
    label: 'Cotton calendar',
  },
  'mustard-fenugreek-nepal-bangladesh-myanmar': {
    path: '/compare/seasons/mustard-fenugreek-nepal-bangladesh-myanmar',
    label: 'Mustard and fenugreek in Nepal, Bangladesh and Myanmar',
  },
  'mustard-calendar': {
    path: '/crop-calendars/mustard',
    label: 'Mustard calendar',
  },
  'fenugreek-calendar': {
    path: '/crop-calendars/fenugreek',
    label: 'Fenugreek calendar',
  },
  'orange-timor-leste-jordan-eritrea': {
    path: '/compare/seasons/orange-timor-leste-jordan-eritrea',
    label: 'Orange harvests in Timor-Leste, Jordan and Eritrea',
  },
  'orange-calendar': {
    path: '/crop-calendars/orange',
    label: 'Orange calendar',
  },
  'lemon-equatorial-guinea-chile-jordan': {
    path: '/compare/seasons/lemon-equatorial-guinea-chile-jordan',
    label: 'Lemon harvest coverage in Equatorial Guinea, Chile and Jordan',
  },
  'lemon-calendar': {
    path: '/crop-calendars/lemon',
    label: 'Lemon calendar',
  },
  'peach-cherry-jordan-chile': {
    path: '/compare/seasons/peach-cherry-jordan-chile',
    label: 'Peach and cherry harvest dates in Jordan and Chile',
  },
  'peach-calendar': {
    path: '/crop-calendars/peach',
    label: 'Peach calendar',
  },
  'cherry-calendar': {
    path: '/crop-calendars/cherry',
    label: 'Cherry calendar',
  },
  'almond-apricot-chile-jordan': {
    path: '/compare/seasons/almond-apricot-chile-jordan',
    label: 'Almond and apricot calendars in Chile and Jordan',
  },
  'almond-calendar': {
    path: '/crop-calendars/almond',
    label: 'Almond calendar',
  },
  'apricot-calendar': {
    path: '/crop-calendars/apricot',
    label: 'Apricot calendar',
  },
  'global-crop-seasonality-matrix': {
    path: '/global-crop-seasonality-matrix',
    label: 'Global Crop Seasonality Matrix',
  },
  'okra-peppers-nepal-jordan-pakistan': {
    path: '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
    label: 'Okra and sweet pepper in Nepal, Jordan and Pakistan',
  },
  'okra-calendar': {
    path: '/crop-calendars/okra',
    label: 'Okra calendar',
  },
  'sweet-pepper-calendar': {
    path: '/crop-calendars/sweet-pepper',
    label: 'Sweet pepper calendar',
  },
  'yardlong-bean-calendar': {
    path: '/crop-calendars/yardlong-bean',
    label: 'Yardlong bean calendar',
  },
  'bottle-gourd-bangladesh-egypt-mauritius': {
    path: '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
    label: 'Bottle gourd in Bangladesh, Egypt and Mauritius',
  },
  'bottle-gourd-calendar': {
    path: '/crop-calendars/bottle-gourd',
    label: 'Bottle gourd calendar',
  },
  'spinach-jordan-nepal-korea': {
    path: '/compare/seasons/spinach-jordan-nepal-korea',
    label: 'Spinach in Jordan and Nepal with two cabbage calendars',
  },
  'spinach-calendar': {
    path: '/crop-calendars/spinach',
    label: 'Spinach calendar',
  },
  'chinese-cabbage-calendar': {
    path: '/crop-calendars/chinese-cabbage',
    label: 'Chinese cabbage calendar',
  },
  'kohlrabi-calendar': {
    path: '/crop-calendars/kohlrabi',
    label: 'Kohlrabi calendar',
  },
  'sesame-nepal-pakistan-ethiopia-sudan': {
    path: '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
    label: 'Sesame from the Terai to Central Punjab and northeast Africa',
  },
  'sesame-calendar': {
    path: '/crop-calendars/sesame',
    label: 'Sesame calendar',
  },
  'castor-bean-morocco-pakistan-zambia': {
    path: '/compare/seasons/castor-bean-morocco-pakistan-zambia',
    label: 'Castor bean in Morocco, Pakistan, Zambia and Zimbabwe',
  },
  'castor-bean-calendar': {
    path: '/crop-calendars/castor-bean',
    label: 'Castor bean calendar',
  },
  'rye-egypt-morocco-chile-kyrgyzstan': {
    path: '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
    label: 'Rye in Egypt, Morocco, Kyrgyzstan and Chile',
  },
  'rye-calendar': {
    path: '/crop-calendars/rye',
    label: 'Rye calendar',
  },
  'taro-bangladesh-cameroon-nepal': {
    path: '/compare/seasons/taro-bangladesh-cameroon-nepal',
    label: 'Taro in Bangladesh, Cameroon and Nepal',
  },
  'taro-calendar': {
    path: '/crop-calendars/taro',
    label: 'Taro calendar',
  },
  'lablab-kenya-myanmar-cabo-verde': {
    path: '/compare/seasons/lablab-kenya-myanmar-cabo-verde',
    label: 'Lablab in Kenya, Myanmar and Cabo Verde with rice bean',
  },
  'lablab-calendar': {
    path: '/crop-calendars/lablab',
    label: 'Lablab calendar',
  },
  'rice-bean-calendar': {
    path: '/crop-calendars/rice-bean',
    label: 'Rice bean calendar',
  },
  'grass-pea-nepal-ethiopia-guar-pakistan': {
    path: '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan',
    label: 'Grass pea in Ethiopia and Nepal with guar in Pakistan',
  },
  'grass-pea-calendar': {
    path: '/crop-calendars/grass-pea',
    label: 'Grass pea calendar',
  },
  'guar-calendar': {
    path: '/crop-calendars/guar',
    label: 'Guar calendar',
  },
  'banana-coconut-harvest-windows': {
    path: '/compare/seasons/banana-coconut-harvest-windows',
    label: 'Banana and coconut harvests across tropical regions',
  },
  'banana-calendar': {
    path: '/crop-calendars/banana',
    label: 'Banana calendar',
  },
  'coconut-calendar': {
    path: '/crop-calendars/coconut',
    label: 'Coconut calendar',
  },
  'avocado-papaya-madagascar-timor-leste': {
    path: '/compare/seasons/avocado-papaya-madagascar-timor-leste',
    label: 'Avocado and papaya in Madagascar, Chile, Mauritius and Timor-Leste',
  },
  'avocado-calendar': {
    path: '/crop-calendars/avocado',
    label: 'Avocado calendar',
  },
  'papaya-calendar': {
    path: '/crop-calendars/papaya',
    label: 'Papaya calendar',
  },
  'citrus-date-palm-calendar-limits': {
    path: '/compare/seasons/citrus-date-palm-calendar-limits',
    label: 'Citrus and date palm across five growing zones',
  },
  'citrus-calendar': {
    path: '/crop-calendars/citrus',
    label: 'Citrus calendar',
  },
  'date-palm-calendar': {
    path: '/crop-calendars/date-palm',
    label: 'Date palm calendar',
  },
  'crop-season-comparison-explorer': {
    path: '/crop-season-comparison-explorer',
    label: 'Crop Season Comparison Explorer',
  },
  'finger-and-foxtail-millet': {
    path: '/compare/seasons/finger-and-foxtail-millet',
    label: 'Finger and foxtail millet seasons in Africa and Asia',
  },
  'foxtail-millet-calendar': {
    path: '/crop-calendars/foxtail-millet',
    label: 'Foxtail millet calendar',
  },
  'finger-millet-calendar': {
    path: '/crop-calendars/finger-millet',
    label: 'Finger millet calendar',
  },
  'west-and-east-africa-fonio-teff': {
    path: '/compare/seasons/west-and-east-africa-fonio-teff',
    label: 'Fonio and teff harvests across four African countries',
  },
  'fonio-calendar': {
    path: '/crop-calendars/fonio',
    label: 'Fonio calendar',
  },
  'teff-calendar': {
    path: '/crop-calendars/teff',
    label: 'Teff calendar',
  },
  'andean-quinoa-nepal-buckwheat': {
    path: '/compare/seasons/andean-quinoa-nepal-buckwheat',
    label: 'Quinoa in Chile and Bolivia and buckwheat in Nepal',
  },
  'quinoa-calendar': {
    path: '/crop-calendars/quinoa',
    label: 'Quinoa calendar',
  },
  'buckwheat-calendar': {
    path: '/crop-calendars/buckwheat',
    label: 'Buckwheat calendar',
  },
  'triticale-clover-spring-harvests': {
    path: '/compare/seasons/triticale-clover-spring-harvests',
    label: 'Triticale in North Africa and clover in North Korea',
  },
  'triticale-calendar': {
    path: '/crop-calendars/triticale',
    label: 'Triticale calendar',
  },
  'red-clover-calendar': {
    path: '/crop-calendars/red-clover',
    label: 'Red clover calendar',
  },
  'white-clover-calendar': {
    path: '/crop-calendars/white-clover',
    label: 'White clover calendar',
  },
  'anise-caraway-egypt-bangladesh': {
    path: '/compare/seasons/anise-caraway-egypt-bangladesh',
    label: 'Anise and caraway in Egypt and Bangladesh',
  },
  'anise-calendar': {
    path: '/crop-calendars/anise',
    label: 'Anise calendar',
  },
  'caraway-calendar': {
    path: '/crop-calendars/caraway',
    label: 'Caraway calendar',
  },
  'egypt-nepal-cumin-coriander': {
    path: '/compare/seasons/egypt-nepal-cumin-coriander',
    label: 'Cumin and coriander in Egypt and Nepal',
  },
  'cumin-calendar': {
    path: '/crop-calendars/cumin',
    label: 'Cumin calendar',
  },
  'coriander-calendar': {
    path: '/crop-calendars/coriander',
    label: 'Coriander calendar',
  },
  'ginger-cardamom-nepal-cameroon-guinea': {
    path: '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
    label: 'Ginger and cardamom in Nepal, Cameroon and Guinea',
  },
  'ginger-calendar': {
    path: '/crop-calendars/ginger',
    label: 'Ginger calendar',
  },
  'cardamom-calendar': {
    path: '/crop-calendars/cardamom',
    label: 'Cardamom calendar',
  },
  'leafy-crops-chard-celery-chives': {
    path: '/compare/seasons/leafy-crops-chard-celery-chives',
    label: 'Harvest timing for chard, celery, chives and rocket',
  },
  'swiss-chard-calendar': {
    path: '/crop-calendars/swiss-chard',
    label: 'Swiss chard calendar',
  },
  'celery-calendar': {
    path: '/crop-calendars/celery',
    label: 'Celery calendar',
  },
  'chives-calendar': {
    path: '/crop-calendars/chives',
    label: 'Chives calendar',
  },
  'rocket-calendar': {
    path: '/crop-calendars/rocket',
    label: 'Rocket calendar',
  },
  'pineapple-plantain-liberia-equatorial-guinea': {
    path: '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
    label: 'Pineapple and plantain in Liberia and Equatorial Guinea',
  },
  'pineapple-calendar': {
    path: '/crop-calendars/pineapple',
    label: 'Pineapple calendar',
  },
  'plantain-calendar': {
    path: '/crop-calendars/plantain',
    label: 'Plantain calendar',
  },
  'mandarin-grapefruit-pear-harvests': {
    path: '/compare/seasons/mandarin-grapefruit-pear-harvests',
    label: 'Mandarin, grapefruit and pear calendars across three countries',
  },
  'mandarin-calendar': {
    path: '/crop-calendars/mandarin',
    label: 'Mandarin calendar',
  },
  'grapefruit-calendar': {
    path: '/crop-calendars/grapefruit',
    label: 'Grapefruit calendar',
  },
  'pear-calendar': {
    path: '/crop-calendars/pear',
    label: 'Pear calendar',
  },
  'olive-and-cashew-chile-jordan-kenya-zambia': {
    path: '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
    label: 'Olive and cashew calendars in four countries',
  },
  'olive-calendar': {
    path: '/crop-calendars/olive',
    label: 'Olive calendar',
  },
  'cashew-calendar': {
    path: '/crop-calendars/cashew',
    label: 'Cashew calendar',
  },
  'bitter-gourd-eggplant-tomatillo': {
    path: '/compare/seasons/bitter-gourd-eggplant-tomatillo',
    label: 'Bitter gourd, scarlet eggplant and tomatillo seasons',
  },
  'bitter-gourd-calendar': {
    path: '/crop-calendars/bitter-gourd',
    label: 'Bitter gourd calendar',
  },
  'scarlet-eggplant-calendar': {
    path: '/crop-calendars/scarlet-eggplant',
    label: 'Scarlet eggplant calendar',
  },
  'tomatillo-calendar': {
    path: '/crop-calendars/tomatillo',
    label: 'Tomatillo calendar',
  },
  'sugarcane-bangladesh-pakistan-ethiopia': {
    path: '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia',
    label: 'Sugarcane calendars in Bangladesh, Pakistan and Ethiopia',
  },
  'sugarcane-calendar': {
    path: '/crop-calendars/sugarcane',
    label: 'Sugarcane calendar',
  },
  'cotton-jute-and-mallow': {
    path: '/compare/seasons/cotton-jute-and-mallow',
    label: 'Upland cotton, jute and jute mallow harvests',
  },
  'upland-cotton-calendar': {
    path: '/crop-calendars/upland-cotton',
    label: 'Upland cotton calendar',
  },
  'jute-calendar': {
    path: '/crop-calendars/jute',
    label: 'Jute calendar',
  },
  'jute-mallow-calendar': {
    path: '/crop-calendars/jute-mallow',
    label: 'Jute mallow calendar',
  },
  'bambara-black-gram-lupin': {
    path: '/compare/seasons/bambara-black-gram-lupin',
    label: 'Bambara groundnut, black gram and lupin seasons',
  },
  'bambara-groundnut-calendar': {
    path: '/crop-calendars/bambara-groundnut',
    label: 'Bambara groundnut calendar',
  },
  'lupin-calendar': {
    path: '/crop-calendars/lupin',
    label: 'Lupin calendar',
  },
  'black-gram-calendar': {
    path: '/crop-calendars/black-gram',
    label: 'Black gram calendar',
  },
  'artichokes-and-yams': {
    path: '/compare/seasons/artichokes-and-yams',
    label: 'Artichoke and yam harvests across two continents',
  },
  'artichoke-calendar': {
    path: '/crop-calendars/artichoke',
    label: 'Artichoke calendar',
  },
  'jerusalem-artichoke-calendar': {
    path: '/crop-calendars/jerusalem-artichoke',
    label: 'Jerusalem artichoke calendar',
  },
  'yam-calendar': {
    path: '/crop-calendars/yam',
    label: 'Yam calendar',
  },
  'harvest-calendar-explorer': {
    path: '/harvest-calendar-explorer',
    label: 'Harvest Calendar Explorer',
  },
  'egypt-delta-herbs': {
    path: '/compare/seasons/egypt-delta-herbs',
    label: 'Dill, black cumin, parsley and purslane in Egypt',
  },
  'dill-calendar': {
    path: '/crop-calendars/dill',
    label: 'Dill calendar',
  },
  'black-cumin-calendar': {
    path: '/crop-calendars/black-cumin',
    label: 'Black cumin calendar',
  },
  'parsley-calendar': {
    path: '/crop-calendars/parsley',
    label: 'Parsley calendar',
  },
  'purslane-calendar': {
    path: '/crop-calendars/purslane',
    label: 'Purslane calendar',
  },
  'algeria-fennel-strawberry': {
    path: '/compare/seasons/algeria-fennel-strawberry',
    label: 'Fennel and strawberry seasons on Algeria’s coast',
  },
  'fennel-calendar': {
    path: '/crop-calendars/fennel',
    label: 'Fennel calendar',
  },
  'strawberry-calendar': {
    path: '/crop-calendars/strawberry',
    label: 'Strawberry calendar',
  },
  'north-korea-welsh-onion-tobacco': {
    path: '/compare/seasons/north-korea-welsh-onion-tobacco',
    label: 'Welsh onion and tobacco on North Korea’s east coast',
  },
  'tobacco-calendar': {
    path: '/crop-calendars/tobacco',
    label: 'Tobacco calendar',
  },
  'welsh-onion-calendar': {
    path: '/crop-calendars/welsh-onion',
    label: 'Welsh onion calendar',
  },
  'timor-leste-lowland-harvests': {
    path: '/compare/seasons/timor-leste-lowland-harvests',
    label: 'Arrowroot, jackfruit and two spinaches in Timor-Leste',
  },
  'jackfruit-calendar': {
    path: '/crop-calendars/jackfruit',
    label: 'Jackfruit calendar',
  },
  'water-spinach-calendar': {
    path: '/crop-calendars/water-spinach',
    label: 'Water spinach calendar',
  },
  'arrowroot-calendar': {
    path: '/crop-calendars/arrowroot',
    label: 'Arrowroot calendar',
  },
  'malabar-spinach-calendar': {
    path: '/crop-calendars/malabar-spinach',
    label: 'Malabar spinach calendar',
  },
  'nepal-turmeric-niger-seed': {
    path: '/compare/seasons/nepal-turmeric-niger-seed',
    label: 'Turmeric and niger seed harvests in Nepal',
  },
  'turmeric-calendar': {
    path: '/crop-calendars/turmeric',
    label: 'Turmeric calendar',
  },
  'niger-seed-calendar': {
    path: '/crop-calendars/niger-seed',
    label: 'Niger seed calendar',
  },
  'ethiopia-safflower-niger-seed': {
    path: '/compare/seasons/ethiopia-safflower-niger-seed',
    label: 'Two safflower and niger seed seasons in Ethiopia',
  },
  'safflower-calendar': {
    path: '/crop-calendars/safflower',
    label: 'Safflower calendar',
  },
  'liberia-cocoa-coffee-oil-palm': {
    path: '/compare/seasons/liberia-cocoa-coffee-oil-palm',
    label: 'Cocoa, coffee and oil palm planting in Liberia',
  },
  'cocoa-calendar': {
    path: '/crop-calendars/cocoa',
    label: 'Cocoa calendar',
  },
  'coffee-calendar': {
    path: '/crop-calendars/coffee',
    label: 'Coffee calendar',
  },
  'oil-palm-calendar': {
    path: '/crop-calendars/oil-palm',
    label: 'Oil palm calendar',
  },
  'gabon-pepper-welsh-onion': {
    path: '/compare/seasons/gabon-pepper-welsh-onion',
    label: 'Black pepper and two Welsh onion seasons in Gabon',
  },
  'black-pepper-calendar': {
    path: '/crop-calendars/black-pepper',
    label: 'Black pepper calendar',
  },
  'mauritius-lychee-asparagus': {
    path: '/compare/seasons/mauritius-lychee-asparagus',
    label: 'Lychee and asparagus calendars in Mauritius',
  },
  'lychee-calendar': {
    path: '/crop-calendars/lychee',
    label: 'Lychee calendar',
  },
  'asparagus-calendar': {
    path: '/crop-calendars/asparagus',
    label: 'Asparagus calendar',
  },
  'jordan-highland-fruit': {
    path: '/compare/seasons/jordan-highland-fruit',
    label: 'Guava, fig and pomegranate in Jordan’s Northern Highlands',
  },
  'guava-calendar': {
    path: '/crop-calendars/guava',
    label: 'Guava calendar',
  },
  'pomegranate-calendar': {
    path: '/crop-calendars/pomegranate',
    label: 'Pomegranate calendar',
  },
  'fig-calendar': {
    path: '/crop-calendars/fig',
    label: 'Fig calendar',
  },
  'eritrea-hazelnut-highland-lowland': {
    path: '/compare/seasons/eritrea-hazelnut-highland-lowland',
    label: 'Highland and lowland hazelnut harvests in Eritrea',
  },
  'hazelnut-calendar': {
    path: '/crop-calendars/hazelnut',
    label: 'Hazelnut calendar',
  },
  'equatorial-guinea-mango': {
    path: '/compare/seasons/equatorial-guinea-mango',
    label: 'Island and mainland mango seasons in Equatorial Guinea',
  },
  'mango-calendar': {
    path: '/crop-calendars/mango',
    label: 'Mango calendar',
  },
  'corn-grain-iowa-illinois-indiana': {
    path: '/compare/regions/corn-grain-iowa-illinois-indiana',
    label: 'Corn grain yields in Iowa, Illinois and Indiana',
  },
  'soybeans-illinois-iowa-indiana': {
    path: '/compare/regions/soybeans-illinois-iowa-indiana',
    label: 'Soybean yields in Illinois, Iowa and Indiana',
  },
  'corn-silage-nebraska-minnesota-south-dakota': {
    path: '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
    label: 'Corn silage yields in Nebraska, Minnesota and South Dakota',
  },
  'winter-wheat-kansas-texas-nebraska': {
    path: '/compare/regions/winter-wheat-kansas-texas-nebraska',
    label: 'Winter wheat yields in Kansas, Texas and Nebraska',
  },
  'sorghum-kansas-texas-nebraska': {
    path: '/compare/regions/sorghum-kansas-texas-nebraska',
    label: 'Grain sorghum yields in Kansas, Texas and Nebraska',
  },
  'spring-wheat-dakotas-minnesota': {
    path: '/compare/regions/spring-wheat-dakotas-minnesota',
    label: 'Spring wheat yields in Minnesota and the Dakotas',
  },
  'barley-north-dakota-minnesota': {
    path: '/compare/regions/barley-north-dakota-minnesota',
    label: 'Barley yields in North Dakota and Minnesota',
  },
  'oats-iowa-minnesota-south-dakota': {
    path: '/compare/regions/oats-iowa-minnesota-south-dakota',
    label: 'Oat yields in Iowa, Minnesota and South Dakota',
  },
  'oil-sunflower-north-south-dakota': {
    path: '/compare/regions/oil-sunflower-north-south-dakota',
    label: 'Oil sunflower yields in the Dakotas',
  },
  'sugarbeets-minnesota-north-dakota-nebraska': {
    path: '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
    label: 'Sugarbeet yields in Minnesota, North Dakota and Nebraska',
  },
  'peanuts-florida-texas': {
    path: '/compare/regions/peanuts-florida-texas',
    label: 'Peanut yields in Florida and Texas',
  },
  'upland-cotton-florida-texas-kansas': {
    path: '/compare/regions/upland-cotton-florida-texas-kansas',
    label: 'Upland cotton yields in Florida, Texas and Kansas',
  },
  'regional-iowa': {
    path: '/countries/united-states/regions/iowa',
    label: 'Iowa agriculture',
  },
  'regional-illinois': {
    path: '/countries/united-states/regions/illinois',
    label: 'Illinois agriculture',
  },
  'regional-indiana': {
    path: '/countries/united-states/regions/indiana',
    label: 'Indiana agriculture',
  },
  'regional-nebraska': {
    path: '/countries/united-states/regions/nebraska',
    label: 'Nebraska agriculture',
  },
  'regional-minnesota': {
    path: '/countries/united-states/regions/minnesota',
    label: 'Minnesota agriculture',
  },
  'regional-south-dakota': {
    path: '/countries/united-states/regions/south-dakota',
    label: 'South Dakota agriculture',
  },
  'regional-kansas': {
    path: '/countries/united-states/regions/kansas',
    label: 'Kansas agriculture',
  },
  'regional-texas': {
    path: '/countries/united-states/regions/texas',
    label: 'Texas agriculture',
  },
  'regional-north-dakota': {
    path: '/countries/united-states/regions/north-dakota',
    label: 'North Dakota agriculture',
  },
  'regional-florida': {
    path: '/countries/united-states/regions/florida',
    label: 'Florida agriculture',
  },
  'australian-barley-yield-and-area': {
    path: '/compare/regions/australian-barley-yield-and-area',
    label: 'Barley in four Australian states',
  },
  'germany-regional-barley-yields': {
    path: '/compare/regions/germany-regional-barley-yields',
    label: 'Barley yields in four German states',
  },
  'aragon-castilla-leon-barley': {
    path: '/compare/regions/aragon-castilla-leon-barley',
    label: 'Aragon vs Castilla y León barley',
  },
  'canada-silage-corn-and-hay': {
    path: '/compare/regions/canada-silage-corn-and-hay',
    label: 'Silage corn in four Canadian provinces',
  },
  'california-wisconsin-corn-silage': {
    path: '/compare/regions/california-wisconsin-corn-silage',
    label: 'California vs Wisconsin corn silage',
  },
  'france-grain-maize-yields': {
    path: '/compare/regions/france-grain-maize-yields',
    label: 'Grain maize in three French regions',
  },
  'brazil-soybean-yields-and-maize-area': {
    path: '/compare/regions/brazil-soybean-yields-and-maize-area',
    label: 'Soybeans in three Brazilian states',
  },
  'parana-rio-grande-do-sul-maize': {
    path: '/compare/regions/parana-rio-grande-do-sul-maize',
    label: 'Paraná vs Rio Grande do Sul grain maize',
  },
  'karnataka-maharashtra-maize': {
    path: '/compare/regions/karnataka-maharashtra-maize',
    label: 'Karnataka vs Maharashtra maize',
  },
  'madhya-pradesh-punjab-rice': {
    path: '/compare/regions/madhya-pradesh-punjab-rice',
    label: 'Madhya Pradesh vs Punjab rice',
  },
  'italian-durum-wheat-specialization': {
    path: '/compare/regions/italian-durum-wheat-specialization',
    label: 'Durum wheat in Sicily, Lombardy and Emilia-Romagna',
  },
  'france-lublin-common-wheat-spelt': {
    path: '/compare/regions/france-lublin-common-wheat-spelt',
    label: 'Common wheat in northern France and Lublin',
  },
  'regional-queensland': {
    path: '/countries/australia/regions/queensland',
    label: 'Queensland agriculture',
  },
  'regional-south-australia': {
    path: '/countries/australia/regions/south-australia',
    label: 'South Australia agriculture',
  },
  'regional-tasmania': {
    path: '/countries/australia/regions/tasmania',
    label: 'Tasmania agriculture',
  },
  'regional-victoria': {
    path: '/countries/australia/regions/victoria',
    label: 'Victoria agriculture',
  },
  'regional-goias': {
    path: '/countries/brazil/regions/goias',
    label: 'Goiás agriculture',
  },
  'regional-mato-grosso': {
    path: '/countries/brazil/regions/mato-grosso',
    label: 'Mato Grosso agriculture',
  },
  'regional-minas-gerais': {
    path: '/countries/brazil/regions/minas-gerais',
    label: 'Minas Gerais agriculture',
  },
  'regional-parana': {
    path: '/countries/brazil/regions/parana',
    label: 'Paraná agriculture',
  },
  'regional-rio-grande-do-sul': {
    path: '/countries/brazil/regions/rio-grande-do-sul',
    label: 'Rio Grande do Sul agriculture',
  },
  'regional-british-columbia': {
    path: '/countries/canada/regions/british-columbia',
    label: 'British Columbia agriculture',
  },
  'regional-manitoba': {
    path: '/countries/canada/regions/manitoba',
    label: 'Manitoba agriculture',
  },
  'regional-ontario': {
    path: '/countries/canada/regions/ontario',
    label: 'Ontario agriculture',
  },
  'regional-quebec': {
    path: '/countries/canada/regions/quebec',
    label: 'Quebec agriculture',
  },
  'regional-centre-val-de-loire': {
    path: '/countries/france/regions/centre-val-de-loire',
    label: 'Centre-Val de Loire agriculture',
  },
  'regional-grand-est': {
    path: '/countries/france/regions/grand-est',
    label: 'Grand Est agriculture',
  },
  'regional-hauts-de-france': {
    path: '/countries/france/regions/hauts-de-france',
    label: 'Hauts-de-France agriculture',
  },
  'regional-normandie': {
    path: '/countries/france/regions/normandie',
    label: 'Normandie agriculture',
  },
  'regional-nouvelle-aquitaine': {
    path: '/countries/france/regions/nouvelle-aquitaine',
    label: 'Nouvelle-Aquitaine agriculture',
  },
  'regional-bavaria': {
    path: '/countries/germany/regions/bavaria',
    label: 'Bavaria agriculture',
  },
  'regional-lower-saxony': {
    path: '/countries/germany/regions/lower-saxony',
    label: 'Lower Saxony agriculture',
  },
  'regional-mecklenburg-vorpommern': {
    path: '/countries/germany/regions/mecklenburg-vorpommern',
    label: 'Mecklenburg-Vorpommern agriculture',
  },
  'regional-north-rhine-westphalia': {
    path: '/countries/germany/regions/north-rhine-westphalia',
    label: 'North Rhine-Westphalia agriculture',
  },
  'regional-karnataka': {
    path: '/countries/india/regions/karnataka',
    label: 'Karnataka agriculture',
  },
  'regional-madhya-pradesh': {
    path: '/countries/india/regions/madhya-pradesh',
    label: 'Madhya Pradesh agriculture',
  },
  'regional-maharashtra': {
    path: '/countries/india/regions/maharashtra',
    label: 'Maharashtra agriculture',
  },
  'regional-punjab': {
    path: '/countries/india/regions/punjab',
    label: 'Punjab agriculture',
  },
  'regional-emilia-romagna': {
    path: '/countries/italy/regions/emilia-romagna',
    label: 'Emilia-Romagna agriculture',
  },
  'regional-lombardy': {
    path: '/countries/italy/regions/lombardy',
    label: 'Lombardy agriculture',
  },
  'regional-sicily': {
    path: '/countries/italy/regions/sicily',
    label: 'Sicily agriculture',
  },
  'regional-lublin': {
    path: '/countries/poland/regions/lublin',
    label: 'Lublin agriculture',
  },
  'regional-aragon': {
    path: '/countries/spain/regions/aragon',
    label: 'Aragon agriculture',
  },
  'regional-castilla-y-leon': {
    path: '/countries/spain/regions/castilla-y-leon',
    label: 'Castilla y León agriculture',
  },
  'regional-california': {
    path: '/countries/united-states/regions/california',
    label: 'California agriculture',
  },
  'regional-wisconsin': {
    path: '/countries/united-states/regions/wisconsin',
    label: 'Wisconsin agriculture',
  },
  'new-south-wales-western-australia-wheat': {
    path: '/compare/regions/new-south-wales-western-australia-wheat',
    label: 'New South Wales vs Western Australia wheat sales',
  },
  'alberta-saskatchewan-wheat': {
    path: '/compare/regions/alberta-saskatchewan-wheat',
    label: 'Alberta vs Saskatchewan wheat production',
  },
  'bahia-sao-paulo-oranges': {
    path: '/compare/regions/bahia-sao-paulo-oranges',
    label: 'Bahia vs São Paulo orange production',
  },
  'gujarat-uttar-pradesh-sugarcane': {
    path: '/compare/regions/gujarat-uttar-pradesh-sugarcane',
    label: 'Gujarat vs Uttar Pradesh sugarcane',
  },
  'bretagne-occitanie-cereals': {
    path: '/compare/regions/bretagne-occitanie-cereals',
    label: 'Bretagne vs Occitanie cereal production',
  },
  'baden-wurttemberg-schleswig-holstein-cereals': {
    path: '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
    label: 'Baden-Württemberg vs Schleswig-Holstein cereals',
  },
  'greater-poland-mazovia-cereals': {
    path: '/compare/regions/greater-poland-mazovia-cereals',
    label: 'Greater Poland vs Mazovia grain harvests',
  },
  'italy-spain-regional-cereals': {
    path: '/compare/regions/italy-spain-regional-cereals',
    label: 'Cereal potential in four regions of Italy and Spain',
  },
  'regional-new-south-wales': {
    path: '/countries/australia/regions/new-south-wales',
    label: 'New South Wales agriculture',
  },
  'regional-western-australia': {
    path: '/countries/australia/regions/western-australia',
    label: 'Western Australia agriculture',
  },
  'regional-alberta': {
    path: '/countries/canada/regions/alberta',
    label: 'Alberta agriculture',
  },
  'regional-saskatchewan': {
    path: '/countries/canada/regions/saskatchewan',
    label: 'Saskatchewan agriculture',
  },
  'regional-bahia': {
    path: '/countries/brazil/regions/bahia',
    label: 'Bahia agriculture',
  },
  'regional-sao-paulo': {
    path: '/countries/brazil/regions/sao-paulo',
    label: 'São Paulo agriculture',
  },
  'regional-gujarat': {
    path: '/countries/india/regions/gujarat',
    label: 'Gujarat agriculture',
  },
  'regional-uttar-pradesh': {
    path: '/countries/india/regions/uttar-pradesh',
    label: 'Uttar Pradesh agriculture',
  },
  'regional-bretagne': {
    path: '/countries/france/regions/bretagne',
    label: 'Bretagne agriculture',
  },
  'regional-occitanie': {
    path: '/countries/france/regions/occitanie',
    label: 'Occitanie agriculture',
  },
  'regional-baden-wurttemberg': {
    path: '/countries/germany/regions/baden-wurttemberg',
    label: 'Baden-Württemberg agriculture',
  },
  'regional-schleswig-holstein': {
    path: '/countries/germany/regions/schleswig-holstein',
    label: 'Schleswig-Holstein agriculture',
  },
  'regional-greater-poland': {
    path: '/countries/poland/regions/greater-poland',
    label: 'Greater Poland agriculture',
  },
  'regional-mazovia': {
    path: '/countries/poland/regions/mazovia',
    label: 'Mazovia agriculture',
  },
  'regional-apulia': {
    path: '/countries/italy/regions/apulia',
    label: 'Apulia agriculture',
  },
  'regional-veneto': {
    path: '/countries/italy/regions/veneto',
    label: 'Veneto agriculture',
  },
  'regional-andalusia': {
    path: '/countries/spain/regions/andalusia',
    label: 'Andalusia agriculture',
  },
  'regional-castilla-la-mancha': {
    path: '/countries/spain/regions/castilla-la-mancha',
    label: 'Castilla-La Mancha agriculture',
  },
  'pesticide-labels-us-canada': {
    path: '/compare/registries/pesticide-labels-us-canada',
    label: 'Pesticide label searches in the US and Canada',
  },
  'pubcris-hse-product-registers': {
    path: '/compare/registries/pubcris-hse-product-registers',
    label: 'Australia’s PubCRIS and the UK pesticides register',
  },
  'eu-pesticides-france-ephy': {
    path: '/compare/registries/eu-pesticides-france-ephy',
    label: 'EU Pesticides Database and France’s E-Phy',
  },
  'eu-variety-portal-french-catalogue': {
    path: '/compare/registries/eu-variety-portal-french-catalogue',
    label: 'EU Plant Variety Portal and the French catalogue',
  },
  'eppo-usda-plant-identifiers': {
    path: '/compare/registries/eppo-usda-plant-identifiers',
    label: 'EPPO codes and USDA PLANTS symbols',
  },
  'ippc-woah-official-reports': {
    path: '/compare/registries/ippc-woah-official-reports',
    label: 'IPPC and WOAH reporting systems',
  },
  'eurostat-faostat-crop-area': {
    path: '/compare/registries/eurostat-faostat-crop-area',
    label: 'Eurostat and FAOSTAT crop area statistics',
  },
  'nass-eurostat-crop-production': {
    path: '/compare/registries/nass-eurostat-crop-production',
    label: 'USDA Quick Stats and Eurostat crop production',
  },
  'koppen-dsb': {
    path: '/agroecological-zones/koppen-dsb',
    label: 'Dsb climate and crop planning',
  },
  'australia-offices': {
    path: '/countries/australia/agricultural-authorities',
    label: 'Australia agricultural authorities',
  },
  'canada-offices': {
    path: '/countries/canada/agricultural-authorities',
    label: 'Canada agricultural authorities',
  },
  'united-states-offices': {
    path: '/countries/united-states/agricultural-authorities',
    label: 'United States agricultural authorities',
  },
  'argentina-agricultura': {
    path: '/agricultural-authorities/argentina-agricultura',
    label: 'Argentina agricultural authority',
  },
  'brazil-mapa': {
    path: '/agricultural-authorities/brazil-mapa',
    label: 'Brazil agricultural authority',
  },
  'germany-bmleh': {
    path: '/agricultural-authorities/germany-bmleh',
    label: 'Germany agricultural authority',
  },
  'czechia-mze': {
    path: '/agricultural-authorities/czechia-mze',
    label: 'Czechia agricultural authority',
  },
  'new-zealand-mpi': {
    path: '/agricultural-authorities/new-zealand-mpi',
    label: 'New Zealand agricultural authority',
  },
  'japan-maff': {
    path: '/agricultural-authorities/japan-maff',
    label: 'Japan agricultural authority',
  },
  'colombia-minagricultura': {
    path: '/agricultural-authorities/colombia-minagricultura',
    label: 'Colombia agricultural authority',
  },
  'peru-midagri': {
    path: '/agricultural-authorities/peru-midagri',
    label: 'Peru agricultural authority',
  },
  'italy-masaf': {
    path: '/agricultural-authorities/italy-masaf',
    label: 'Italy agricultural authority',
  },
  'turkiye-tarim-orman': {
    path: '/agricultural-authorities/turkiye-tarim-orman',
    label: 'Türkiye agricultural authority',
  },
  'china-moa': {
    path: '/agricultural-authorities/china-moa',
    label: 'China agricultural authority',
  },
  'nigeria-fmafs': {
    path: '/agricultural-authorities/nigeria-fmafs',
    label: 'Nigeria agricultural authority',
  },
  'pakistan-mnfsr': {
    path: '/agricultural-authorities/pakistan-mnfsr',
    label: 'Pakistan agricultural authority',
  },
  'ukraine-minagro': {
    path: '/agricultural-authorities/ukraine-minagro',
    label: 'Ukraine agricultural authority',
  },
  'saudi-arabia-mewa': {
    path: '/agricultural-authorities/saudi-arabia-mewa',
    label: 'Saudi Arabia agricultural authority',
  },
  'variety-registers-argentina-brazil': {
    path: '/compare/authorities/variety-registers-argentina-brazil',
    label: 'Variety registration in Argentina and Brazil',
  },
  'national-listing-germany-czechia': {
    path: '/compare/authorities/national-listing-germany-czechia',
    label: 'Variety testing in Germany and Czechia',
  },
  'plant-imports-new-zealand-japan': {
    path: '/compare/authorities/plant-imports-new-zealand-japan',
    label: 'Plant import checks in New Zealand and Japan',
  },
  'phytosanitary-documents-colombia-peru': {
    path: '/compare/authorities/phytosanitary-documents-colombia-peru',
    label: 'Plant import documents in Colombia and Peru',
  },
  'geographical-indications-italy-turkiye': {
    path: '/compare/authorities/geographical-indications-italy-turkiye',
    label: 'Geographical indications in Italy and Türkiye',
  },
  'pesticide-registration-china-japan': {
    path: '/compare/authorities/pesticide-registration-china-japan',
    label: 'Pesticide registration records in China and Japan',
  },
  'plant-variety-protection-nigeria-pakistan': {
    path: '/compare/authorities/plant-variety-protection-nigeria-pakistan',
    label: 'Plant variety protection in Nigeria and Pakistan',
  },
  'farm-support-ukraine-saudi-arabia': {
    path: '/compare/authorities/farm-support-ukraine-saudi-arabia',
    label: 'Farm support applications in Ukraine and Saudi Arabia',
  },
  'agricultural-land-brazil-india-canada': {
    path: '/compare/countries/agricultural-land-brazil-india-canada',
    label: 'Agricultural land in Brazil, India and Canada',
  },
  'arable-land-ukraine-poland-romania': {
    path: '/compare/countries/arable-land-ukraine-poland-romania',
    label: 'Arable land in Ukraine, Poland and Romania',
  },
  'irrigation-spain-greece-turkiye': {
    path: '/compare/countries/irrigation-spain-greece-turkiye',
    label: 'Irrigation in Spain, Greece and Türkiye',
  },
  'fertilizer-new-zealand-netherlands-australia': {
    path: '/compare/countries/fertilizer-new-zealand-netherlands-australia',
    label: 'Fertilizer use in New Zealand, the Netherlands and Australia',
  },
  'crop-food-indices-brazil-india-thailand': {
    path: '/compare/countries/crop-food-indices-brazil-india-thailand',
    label: 'Crop and food indices in Brazil, India and Thailand',
  },
  'livestock-crops-australia-spain-argentina': {
    path: '/compare/countries/livestock-crops-australia-spain-argentina',
    label: 'Livestock and crop indices in Australia, Spain and Argentina',
  },
  'rural-employment-india-vietnam-thailand': {
    path: '/compare/countries/rural-employment-india-vietnam-thailand',
    label:
      'Rural population and farm employment in India, Vietnam and Thailand',
  },
  'agriculture-gdp-jobs-ethiopia-kenya-nigeria': {
    path: '/compare/countries/agriculture-gdp-jobs-ethiopia-kenya-nigeria',
    label: 'Agriculture in GDP and jobs in Ethiopia, Kenya and Nigeria',
  },
  'worldbank-ag-con-fert-zs': {
    path: '/datasets/worldbank-ag-con-fert-zs',
    label: 'Fertilizer consumption dataset',
  },
  'worldbank-ag-lnd-agri-k2': {
    path: '/datasets/worldbank-ag-lnd-agri-k2',
    label: 'Agricultural area dataset',
  },
  'worldbank-ag-lnd-agri-zs': {
    path: '/datasets/worldbank-ag-lnd-agri-zs',
    label: 'Agricultural land share dataset',
  },
  'worldbank-ag-lnd-arbl-ha-pc': {
    path: '/datasets/worldbank-ag-lnd-arbl-ha-pc',
    label: 'Arable hectares per person dataset',
  },
  'worldbank-ag-lnd-arbl-zs': {
    path: '/datasets/worldbank-ag-lnd-arbl-zs',
    label: 'Arable land share dataset',
  },
  'worldbank-ag-lnd-frst-zs': {
    path: '/datasets/worldbank-ag-lnd-frst-zs',
    label: 'Forest area share dataset',
  },
  'worldbank-ag-lnd-irig-ag-zs': {
    path: '/datasets/worldbank-ag-lnd-irig-ag-zs',
    label: 'Irrigated agricultural land dataset',
  },
  'worldbank-ag-lnd-prcp-mm': {
    path: '/datasets/worldbank-ag-lnd-prcp-mm',
    label: 'Average precipitation dataset',
  },
  'worldbank-ag-prd-crop-xd': {
    path: '/datasets/worldbank-ag-prd-crop-xd',
    label: 'Crop production index dataset',
  },
  'worldbank-ag-prd-food-xd': {
    path: '/datasets/worldbank-ag-prd-food-xd',
    label: 'Food production index dataset',
  },
  'worldbank-ag-prd-lvsk-xd': {
    path: '/datasets/worldbank-ag-prd-lvsk-xd',
    label: 'Livestock production index dataset',
  },
  'worldbank-nv-agr-totl-zs': {
    path: '/datasets/worldbank-nv-agr-totl-zs',
    label: 'Agriculture in GDP dataset',
  },
  'worldbank-sl-agr-empl-zs': {
    path: '/datasets/worldbank-sl-agr-empl-zs',
    label: 'Agricultural employment dataset',
  },
  'worldbank-sp-rur-totl-zs': {
    path: '/datasets/worldbank-sp-rur-totl-zs',
    label: 'Rural population dataset',
  },
  'maris-huntsman-cadenza': {
    path: '/compare/cultivars/maris-huntsman-cadenza',
    label: 'Maris Huntsman vs Cadenza wheat yields',
  },
  'maris-huntsman': {
    path: '/cultivars/maris-huntsman',
    label: 'Maris Huntsman profile',
  },
  'cadenza-wheat': {
    path: '/cultivars/cadenza-wheat',
    label: 'Cadenza profile',
  },
  'tme-419-tms-30572': {
    path: '/compare/cultivars/tme-419-tms-30572',
    label: 'TME 419 vs TMS 30572 cassava root yields',
  },
  'tme-419': { path: '/cultivars/tme-419', label: 'TME 419 profile' },
  'tms-30572': { path: '/cultivars/tms-30572', label: 'TMS 30572 profile' },
  'swarna-ir64-pusa-basmati': {
    path: '/compare/cultivars/swarna-ir64-pusa-basmati',
    label: 'Swarna vs IR64 vs Pusa Basmati 1 rice',
  },
  'swarna-rice': { path: '/cultivars/swarna-rice', label: 'Swarna profile' },
  ir64: { path: '/cultivars/ir64', label: 'IR64 profile' },
  basmati: { path: '/cultivars/basmati', label: 'Basmati rice group profile' },
  'btx623-btx642-sorghum': {
    path: '/compare/cultivars/btx623-btx642-sorghum',
    label: 'BTx623 vs BTx642 sorghum flowering time',
  },
  'btx623-sorghum': {
    path: '/cultivars/btx623-sorghum',
    label: 'BTx623 profile',
  },
  'btx642-sorghum': {
    path: '/cultivars/btx642-sorghum',
    label: 'BTx642 (B35) profile',
  },
  'reids-yellow-dent-lancaster': {
    path: '/compare/cultivars/reids-yellow-dent-lancaster',
    label: 'Reid’s Yellow Dent vs Lancaster Sure Crop',
  },
  'reids-yellow-dent': {
    path: '/cultivars/reids-yellow-dent',
    label: 'Reid’s Yellow Dent profile',
  },
  'lancaster-sure-crop': {
    path: '/cultivars/lancaster-sure-crop',
    label: 'Lancaster Sure Crop profile',
  },
  'navy-pinto-kidney-seed-size': {
    path: '/compare/cultivars/navy-pinto-kidney-seed-size',
    label: 'Navy vs pinto vs red kidney bean seed size',
  },
  'navy-bean': {
    path: '/cultivars/navy-bean',
    label: 'Navy bean class profile',
  },
  'pinto-bean': {
    path: '/cultivars/pinto-bean',
    label: 'Pinto bean class profile',
  },
  'red-kidney-bean': {
    path: '/cultivars/red-kidney-bean',
    label: 'Red kidney bean class profile',
  },
  'acala-pima-fibre': {
    path: '/compare/cultivars/acala-pima-fibre',
    label: 'Acala vs Pima cotton fibre quality',
  },
  'acala-cotton': { path: '/cultivars/acala-cotton', label: 'Acala profile' },
  'pima-cotton': { path: '/cultivars/pima-cotton', label: 'Pima profile' },
  'concord-thompson-seedless': {
    path: '/compare/cultivars/concord-thompson-seedless',
    label: 'Concord vs Thompson Seedless grapes',
  },
  'concord-grape': {
    path: '/cultivars/concord-grape',
    label: 'Concord profile',
  },
  'thompson-seedless': {
    path: '/cultivars/thompson-seedless',
    label: 'Thompson Seedless profile',
  },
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
