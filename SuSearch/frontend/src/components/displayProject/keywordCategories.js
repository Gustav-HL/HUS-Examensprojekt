/**
 * Keyword categories based on HUT's taxonomy.
 *
 * grammatical variations and Swedish and English equivalents.
 */


export const keywordCategories = {
  // -------------------------------------------------------------------------------------Beredskap
    preparedness: {
    color: "var(--color-category-preparedness, var(--color-primary))",
    textColor: "white",
    label: "Beredskap",
    patterns: [
        /krisberedskap|crisis preparedness/,
        /motståndskraft|resilience|resiliens/,
        /lokal beredskap|local preparedness/,
        /lokalsamhällens beredskap|community preparedness/,
        /försörjningsberedskap|supply preparedness/,
        /livsmedelsberedskap|food preparedness/
    ]
},
  // -------------------------------------------------------------------------------------Cirkus
circularity: {
    color: "var(--color-category-circularity)",
    textColor: "black",
    label: "Cirkularitet",
    patterns: [
                /value[- ]added products?/,
        /locally produced products?/,
        /local agro-industrial/,
        /commerciali[sz]ation projects?/,
        /mineral fertilisers?|mineral fertilizers?/,
        /biologiska material/,
        /biomaterial|biomaterials/,
        /biologiska restprodukter/,
        /kompost|compost/,
        /alger|algae/,
        /resursåtervinning/,
        /materialåtervinning/,
        /materialflöden/,
        /cirkulära material/,
        /restmaterial/,
        /materialeffektivitet/,
        /återvinningssystem/,
        /förpackningsmaterial/,
        /resterkocken/,
        /material efficiency/,
        /residue materials/,
                /efficiency material/,
                        /finite materials/,
/esource panel/,

        /matsvinnstävling/,
        /beach wrack/,
        /composted beach/,
        /wrack biomass/,
        /coastal biomass/,
        /coastal bioresources/,
        /biologiska restprodukter/,
        /mussels? shells?|musselskal/,
        /soil amendment|jordförbättring/,
        /\bbiomass(a)?\b/,
        /cirkulär|cirkularitet|circular/,
        /livslängd|lifespan/,
        /kassation/,
        /återanskaffning/,
        /circulated plastic/,
        /\bcirculated\b/,
        /\bplastics?\b/,
        /resursanvändning|resource use/,
        /bioekonomi|bioeconomy/,
        /bioekonomisk/,
        /sidoströmmar|side streams/,
        /nya material|new materials/,
        /återbruk|reuse|reusable/,
        /återvinn|återvinning|återvunnet|återvunna/,
        /recycl(e|ed|ing)/,
        /återtillverkning|remanufacturing/,
        /planerat åldrande|planned obsolescence/,
        /råvaror knappare|resource scarcity/,
        /produktlivslängd|product lifespan/,
        /vattenåtgång|water consumption/,
        /kemikalieanvändning|chemical use/,
        /resursintensiv|resource intensive/,
        /förorenad bransch/,
        /textilindustri|textile industry/,
        /plastflask|plastic bottles?/,
        /\bplastic\b|\bplast\b/,
        /biobaserad plast|bio[- ]based plastic/,
        /take back|take[- ]back/,
        /back plastic/,
        /sorted separately|separat sortering/,
        /riskavfall/,
        /möbel|möbler|furniture/,
        /avfall|waste/,
        /matsvinn/,
        /resurseffektiv|resource efficiency/,
        /reparation|repair/,
        /ersätta fossilbaserad/,
        /texfill/,
        /arbetskläder|workwear/,
        /kläd(er|erna|plagg|esplagg)/,
        /\bplagg(en|ets|et)?\b|garments?/,
        /textil|textile/,
        /tvätt|laundering/,
        /bekväm vardag/,
        /god passform|good fit/,
        /värdefull(a)? råvar(a|or)/,
        /saknar användning/,
        /outnyttjade resurser|unused resources/,
        /sekundära råvaror|secondary raw materials/,
        /materialutnyttjande|material utilisation/,
        /materialflöde|material flow/,
        /circle economy/,
        /circle city/,
        /kretslopp/,
        /industriell symbios|industrial symbiosis/,
        /hållbar konsumtion|sustainable consumption/,
        /återanvändning/,
        /kretslopp/,
        /hållbar konsumtion|sustainable consumption/,
        /återanvändning/,
        /giftfri|non-toxic/,
        /sortera sopor/,
        /sopsortering|waste sorting/,
        /avfallssortering/,
        /slösa papper/,
        /pappersavfall|paper waste/,
        /valuable materials|värdefulla material/,
        /material recovery|materialåtervinning/,
        /take[- ]back/,
        /throw away/,
        /avoid buying/,
        /reducing bulky|reduce bulky/,
        /bulky waste|grovavfall/,
        /cirkulär omställning|circular transition/,
        /cirkulär handlingsplan|circular action plan/,
        /cirkulära strategier|cirkulär strategi|circular strateg(y|ies)/,
        /cirkulära principer|circular principles/,
        /cirkulär innovation|circular innovation/,
        /cirkulär produktdesign|circular product design/,
        /cirkulära produkter|circular products/,
        /cirkulär bioekonomi|circular bioeconomy/,
        /cirkulära affärsmodeller|cirkulär affärsmodell|circular business models?/,
        /cirkulära flöden|circular flows/,
        /återbrukat material|reused materials?/,
        /återvunnet material|recycled materials?/,
        /jungfruliga material|virgin materials/,
        /materialbank|material bank/,
        /materialpass|material passport/,
        /delningsekonomi|sharing economy/,
        /zero waste/,
        /matavfall|food waste/,
        /avfallshierarki|waste hierarchy/,
        /\bdiapers?\b/,
        /\bblöj(a|or|orna)\b/,
        /\bbottles?\b/,
        /återanvändbara förpackningar|reusable packaging/,
                    ],

    exclusions: [
        /preparation/
    ]
},
  // -------------------------------------------------------------------------------------ekosystem
ecosystems: {
    color: "var(--color-category-ecosystems)",
    textColor: "black",
    label: "Ekosystem",
    patterns: [
                /wrack accumulations?/,
        /wrack located/,
        /dune protection/,
        /sea coast/,
        /biologiska kulturarvet/,
        /indicator of light|indikerar ljus/,
        /haymaking|slåtter/,
        /grazing|bete/,
        // Biodiversity, species and habitats
        /^mångfald(en)?$/,
        /biologisk(a)? mångfald(en)?|biodiversity|biological diversity|species diversity/,
        /artrikedom|species richness|artmångfald/,
        /genetisk mångfald|genetic diversity/,
        /ekologisk mångfald|ecological diversity/,
        /biologisk variation/,
        /ökad mångfald|increase diversity/,
        /naturvärden/,
        /naturtyper/,
        /naturmiljö(er)?/,
        /naturresurs|natural resources/,
        /livsmiljö|\bhabitats?\b/,
        /habitatförlust|habitat loss|livsmiljöförlust/,
        /habitatrestaurering|habitat restoration/,
        /habitatförbättring|habitat enhancement/,
        /biotopskydd|habitat protection/,
        /biotopvård|habitat management/,
        /artskydd|species protection/,
        /hotade arter|threatened species|hotade livsmiljöer/,
        /rödlistad|red[- ]listed/,
        /invasiva arter|invasive species/,

        // Ecological compensation and nature conservation
        /ekologisk kompensa|ecological compensation/,
        /kompensationsarbete/,
        /kompensationsområde/,
        /kompensationsåtgärd|compensation measure/,
        /naturvård|nature conservation/,
        /naturskydd|nature protection/,
        /naturvårdsåtgärd|conservation measure/,
        /naturvårdsinsats|conservation intervention/,
        /naturvårdsplan|nature conservation plan/,
        /naturvårdsprogram|conservation programme/,
        /naturvärdesinventering|naturvärdesbedömning/,
        /naturrestaurering|nature restoration/,
        /ekologisk restaurering|ecological restoration/,
        /återställning av natur/,
        /naturreservat|nature reserve/,
        /skyddad natur|protected natural areas/,
        /områdesskydd|area protection/,
        /naturvårdsbränning|prescribed burning/,

        // Coastal, marine and freshwater ecosystems
        /kustskydd|coastal protection/,
        /kustzon|coastal zone/,
        /sanddyner|sanddyn|coastal dunes|sand dunes?/,
        /marina resurser|marine resources/,
        /marina miljö|marine environment/,
        /kustmiljö|coastal environment/,
        /beach wrack|strandvall|tångvall/,
        /coastal bioresources|coastal biomass/,
        /coastal management|kustförvaltning/,
        /dune stabilis(er|ation)/,
        /mussels? shells?|musselskal/,
        /våtmark|wetland/,
        /våtmarksstrateg/,
        /limniska miljö|freshwater environment/,
        /vattendrag|watercourse/,
        /vattenvård/,
        /övergödning|eutrophication/,
        /fiskevård/,
        /\bfiske(t|ts)?\b|fishing/,
        /avlopp|wastewater/,
        /råvattenledning/,
        /vägtrumm/,
        /dikning|ditching/,
        /\bdike(n|t|na)?\b/,

        // Vegetation, pollination and wildlife
        /\bgräs(et)?\b/,
        /gräsklippning|klipper gräs/,
        /rotskott/,
        /pollinatör|pollinator/,
        /pollinering|pollination/,
        /pollinator[- ]friendly|pollinatörsvänlig|pollinatörsfrämjande/,
        /pollinerande insekter|pollinating insects/,
        /pollineringshabitat|pollinator habitat/,
        /pollineringstjänst|pollination service/,
        /pollinatörsstråk|pollinator corridor/,
        /vilda bin|wild bees/,
        /\bbi(et|ets|n|na|nas)?\b|\bbees?\b/,
        /biodling|beekeeping/,
        /biodlare|beekeeper/,
        /varroa/,
        /kvalster|mites?/,
        /bisamhäll|bee colon(y|ies)/,
        /bigård|apiar(y|ies)/,
        /huml[ao]|humlebo|humledrottning|bumblebee/,
        /fjäril|butterfl(y|ies)/,
        /insekt|insect/,
        /blommor|flowers?/,
        /blommande ängar|flower meadows/,
        /ängsmark|meadow habitat/,
        /ängsskötsel|meadow management/,
        /blomsteräng|wildflower meadow/,
        /insektshotell|insect hotel/,
        /boplatser för pollinatörer/,
        /nektarväxter|nectar plants/,
        /pollenresurser|pollen resources/,
        /(?:^|\s)art(er|erna|en|ens|ernas)?(?=\s|$)/,

        // Trees, forests and green infrastructure
        /\bträd(en|ens|ets|et)?\b|\btrees?\b/,
        /buskar|shrubs/,
        /\bskog(en|ens|ar|arna)?\b|forest/,
        /skogsbruk|forestry/,
        /död ved|dead wood/,
        /grön infrastruktur|green infrastructure/,
        /grönstruktur|green structure/,
        /grönblå infrastruktur|blågrön infrastruktur|blue[- ]green infrastructure/,
        /grönblå lösningar|blue[- ]green solutions/,
        /gröna stråk|green corridors/,
        /ekologiska korridorer|ecological corridors/,
        /spridningskorridor|wildlife corridor/,
        /spridningssamband|ecological connectivity/,
        /grönområdesplanering|grönstrukturplan/,
        /grönytefaktor|green space factor/,
        /gröna väggar|green walls/,
        /grönområde|green space/,
        /regnbädd|rain garden/,
        /urban grönska|urban greenery/,
        /stadsträd|urban trees/,
        /trädplantering|tree planting/,
        /gröna tak|green roofs?/,

        // Cultivation and urban nature
        /odling|cultivation/,
        /odlingssystem|cultivation system/,
        /odlingsyt(or)?/,
        /odlingssäsong/,
        /stadsodling|urban farming|urban agriculture/,
        /urban odling|urban cultivation/,
        /stadsnära odling|peri[- ]urban farming/,
        /gemenskapsodling|community gardening/,
        /koloniodling|allotment gardening/,
        /odlingslotter|allotment gardens/,
        /gemensamhetsodling/,
        /takodling|rooftop farming/,
        /vertikal odling|vertical farming/,
        /odlingsbäddar|growing beds/,
        /ätbara landskap|edible landscapes/,
        /stadsjordbruk/,
        /gröna gård/,
        /tätortsnära natur/,
        /urbana miljöer|urban environments/,

        // Soil, nutrients and ecological processes
        /matjord|topsoil/,
        /mellangrödor|cover crops/,
        /mikroorganismer|microorganisms/,
        /markförbättring|soil amendment/,
        /jordhälsa|soil health/,
        /markbördighet|soil fertility/,
        /\bsoil\b/,
        /\bnutrients?\b/,
        /näringsämne/,
        /näringskretslopp|nutrient cycling/,
        /biokol|biochar/,
        /kompostering|composting/,
        /\bbiomass(a)?\b/,
        /landskap|landscape/,
        /biologiskt kulturarv|natural heritage/,
        /grönt? kulturarv|gröna kulturarv/,

        // Ecosystem services and nature-based solutions
        /ekosystem|ecosystem/,
        /ekosystemtjänst|ecosystem services?/,
        /ekosystemnytta|ecosystem benefits?/,
        /ekosystemtjänstanalys/,
        /ekosystemtjänstkartläggning/,
        /ekosystemtjänstvärdering/,
        /reglerande ekosystemtjänster/,
        /försörjande ekosystemtjänster/,
        /kulturella ekosystemtjänster/,
        /stödjande ekosystemtjänster/,
        /klimatreglering|climate regulation/,
        /naturlig vattenrening|natural water purification/,
        /naturlig vattenreglering/,
        /kolinlagring|carbon sequestration/,
        /erosionsskydd|erosion control/,
        /naturens nyttor|benefits from nature/,
        /naturbaserade lösningar|nature[- ]based solutions?/,
        /naturbaserad lösning|naturbaserade åtgärder/,
        /naturbaserad klimatanpassning/,
        /ekosystembaserad anpassning|ecosystem[- ]based adaptation/,
        /ekosystembaserad förvaltning|ecosystem[- ]based management/,
        /grön klimatanpassning/,
        /naturliga översvämningsskydd/,
        /hållbar dagvattenhantering|sustainable drainage/,
        /öppna dagvattenlösningar/,
        /dagvattenbädd|stormwater garden/,
        /översvämningsyta|flood retention area/,
        /svackdike|bioswale/,
        /naturbaserat kustskydd/,
        /levande strandlinjer|living shorelines/,
        /natural capital|naturkapital/,
    ],

    exclusions: [
        // Ekosystem i affärsmässig eller digital betydelse
        /innovation ecosystem|innovationsekosystem/,
        /digitalt ekosystem|digital ecosystem/,
        /affärsekosystem|business ecosystem/,

        // Organisationsnamn
        /naturvårdsverket/,
        /naturskyddsförening/,
        /bee urban/,
        /bee connect/,

        // Klimatbegrepp, inte natur- eller ekosystemträff
        /växthuseffekten/,
        /växthusgaser/,

        // Träd i andra betydelser
        /\bdecision trees?\b/,
        /\bfamily trees?\b/,
    ]
},
// ------------------------------------------------------------------------------------------Hölsa
health: {
    color: "var(--color-category-health, var(--color-primary))",
    textColor: "white",
    label: "Hälsa",
    patterns: [
        /folkhälsa|public health/,
        /fysisk hälsa|physical health/,
        /psykisk hälsa|mental health/,
        /välmående|well[- ]?being|wellness/,
        /levnadsvanor|lifestyle habits/,
        /hållbar livsstil|sustainable lifestyle/,
        /tobaksförebyggande arbete|tobacco prevention/,
        /hälsa och miljö|health and environment/,
        /klimatoro|climate anxiety/,
        /naturkontakt|contact with nature|nature connection/
    ]
},
// ------------------------------------------------------------------------------------------Sport
sports: {
    color: "var(--color-category-sports, var(--color-primary))",
    textColor: "white",
    label: "Idrott",
    patterns: [
        /tillgång till idrott|access to sport/,
        /idrottsdeltagande|sports participation/,
        /jämlik idrott|equitable sport/,
        /organiserad idrott|organised sport|organized sport/,
        /föreningsliv|association life/,
        /hållbarhet inom idrotten|sustainability in sport/,
        /hållbar idrott|sustainable sport/
    ]
},
 // -----------------------------------------------------------klimat
climate: {
    color: "var(--color-category-climate)",
    textColor: "white",
    label: "Klimat",
    patterns: [
        /klimatberedning/,
        /\bbelysning(en|ens)?\b/,
        /gatubelysning|street lighting/,
        /ljusstyrning|lighting control/,
        /energieffektiv belysning|energy-efficient lighting/,
        /energiprestanda|energy performance/,
        /byggnaders energiprestanda/,
        /belysning besparingar/,
        /\bleni\b/,
        /global(a)? uppvärmning(en)?|global warming/,
        /översvämningsområde|flood zone/,
        /översvämningsrisk|flood risk/,

        // Climate-related emotions and engagement
        /klimatkänslor|climate emotions?/,
        /klimataktivis(t|m)|climate activis(t|m)/,
        /klimatengagemang|climate engagement/,
        /klimatkraft/,
        /terra[- ]?pi/,

        // Climate impact and transition
        /klimatpåverkan|climate impact/,
        /klimatomställning|climate transition/,
        /klimatanpassning|climate adaptation/,
        /klimatförändring|climate change/,
        /embodied carbon/,
        /\benergi\b|\benergy\b/,
        /\bcarbon\b/,
        /\benergy\b/,
        /diesel/,
        /\bhvo\b/,
        /miljöfordon/,
        /miljölastbil/,
        /hållbar livsstil|sustainable lifestyle/,

        // Fossil dependency
        /fossilfri|fossil[- ]free/,
        /fossilbaserad|fossil[- ]based/,
        /transport(er|erna|en)?\b/,
        /miljövinst|environmental benefit/,
        /utsläpp|emissions?/,
        /koldioxid|carbon dioxide|\bco2\b/,
        /växthusgas|greenhouse gas/,
        /biogas/,
        /drivmedel|fuel/,
        /förnybar|förnybart|renewable/,

        // Energy efficiency and energy management
        /energieffektiv|energy efficien/,
        /energianvändning|energy use|energy consumption/,
        /energiarbete/,
        /energistyrning|energy management/,
        /energibesparing|energy saving/,

        // Climate challenges and strategies
        /klimatkris|climate crisis/,
        /klimatstrategi|climate strategy/,
        /klimatsmart/,
        /klimatprotokoll/,
        /klimatoro|klimatångest|climate anxiety/,

        // Sustainable mobility
        /elbil|electric vehicle/,
        /laddinfrastruktur|charging infrastructure/,
        /laddstation|charging station/,

        // Climate-related emotions
        /klimatoro|klimatångest|climate anxiety/,

        // Electric mobility and charging infrastructure
        /elbil|electric vehicle/,
        /laddinfrastruktur|charging infrastructure/,

        // General climate terminology
        /\bclimate\b/,
        /^klimat(et|ets)?$/,

        // Sea levels and climate impacts
        /sea level|havsnivå/,
        /climate impacts?|klimateffekter/,
        /\bghg\b/,

        // IPCC working groups
        /\bipcc\b/,
        /\bwgi{1,3}\b/,
        /^klimat(et|ets)?$/,

        // Mobility and transport
        /mobilitet|mobility/,
        /kollektivtrafik|public transport/,
        /bilpool|car sharing/,
        /bilsnål samhällsplanering/,
        /trafik|\btraffic\b/,
        // Climate science
        /klimatfråg/,
        /klimatscenario|klimatscenarier|climate scenarios?/,
        /växthuseffekt|greenhouse effect/,
        /global uppvärmning|global warming/,
        /\b(atmosfär|atmosfären|atmosphere)\b/,
        /klimatvänlig|climate[- ]friendly/,
        /klimatpåverkan|climate impacts?/,

        // Energy and fuels
        /kärnkraftverk|nuclear power plant/,
        /etanol|ethanol/,

        // Weather
        /^väder(et)?$/,
        /^weather$/,

        // Information model themes
        /hållbar konsumtion|sustainable consumption/,
        /utsläppsminskning|emissions reduction|reducing emissions/,

        // Climate challenges and impacts
        /extremväder|extreme weather/,
        /klimatpolitik|climate polic(y|ies)/,
        /koldioxidavtryck|carbon footprint/,

        // Electric mobility and charging equipment
        /laddare|chargers?/,
        /laddbox(ar|en)?|charging boxes?/,
        /laddning|charging/,
    ]
},
 // --------------------------------------------------------------------livsmedel
food: {
    color: "var(--color-category-food)",
    textColor: "black",
    label: "Livsmedel",
    patterns: [

        // Food waste and food rescue
        /matsvinnsminskning|food waste reduction/,
        /matsvinnshantering|food waste management/,
        /matsvinnsförebyggande|food waste prevention/,
        /livsmedelssvinn|food loss/,
        /svinnhantering|waste reduction in food systems/,
        /maträddning|food rescue/,
        /räddad mat|rescued food/,
        /överskottsmat|surplus food/,
        /livsmedelsöverskott|surplus food products/,
        /matdonation|food donation/,
        /ätbara restprodukter|edible by-products/,

        // Locally produced food
        /lokalproducerad mat|locally produced food/,
        /lokalproducerade livsmedel|locally produced food products/,
        /närproducerad mat|locally sourced food/,
        /närproducerade livsmedel/,
        /lokal matproduktion|local food production/,
        /lokala livsmedel|local food products/,
        /lokala livsmedelsproducenter/,
        /lokala matproducenter/,
        /lokala råvaror|local ingredients/,
        /regional livsmedelsproduktion|regional food production/,
        /lokala livsmedelskedjor|local food chains/,
        /korta livsmedelskedjor|short food supply chains/,

        // Food distribution and supply chains
        /livsmedelsdistribution|food distribution/,
        /matdistribution|meal distribution/,
        /livsmedelslogistik|food logistics/,
        /matlogistik/,
        /livsmedelstransport|food transportation/,
        /livsmedelsleverans|food delivery/,
        /livsmedelsförsörjning|food supply/,
        /livsmedelskedja|food supply chain/,
        /livsmedelslager|food storage/,
        /kylkedja|cold chain/,
        /livsmedelsförvaring|food storage/,

        // Food preparedness and resilience
        /beredskapsmat|emergency food/,
        /beredskapslager|emergency food stockpile/,
        /livsmedelsförsörjningsberedskap/,
        /livsmedelssäkerhet|food security/,
        /försörjningstrygghet|security of supply/,
        /försörjningsförmåga|supply capacity/,
        /livsmedelsresiliens|food system resilience/,
        /livsmedelskris|food crisis/,
        /livsmedelsbrist|food shortage/,
        /krismåltider|emergency meals/,

        // Nut cultivation
        /nötproduktion|nut production/,
        /hasselnötsodling|hazelnut cultivation/,
        /valnötsodling|walnut cultivation/,
        /kastanjeodling|chestnut cultivation/,
        /nötodlare|nut grower/,
        /nötplantage|nut orchard/,
        /nötförädling|nut processing/,
        /ätbara nötter|edible nuts/,

        // Public meals and food services
        /offentliga måltider|public meals/,
        /offentlig måltidsverksamhet/,
        /skolmåltid|school meal/,
        /skolmat|school food/,
        /förskolemåltid|preschool meal/,
        /äldreomsorgsmåltid|elderly care meal/,
        /sjukhusmåltid|hospital meal/,
        /måltidsservice|meal service/,
        /måltidsplanering|meal planning/,
        /måltidsverksamhet/,
        /måltidsproduktion|meal production/,
        /hållbara offentliga måltider/,

        // Primary production
        /livsmedelsodling|food cultivation/,
        /grönsaksodling|vegetable cultivation/,
        /fruktodling|fruit cultivation/,
        /växtodling|crop production/,
        /spannmålsodling|grain cultivation/,
        /animalieproduktion|animal production/,
        /livsmedelsråvara|food raw material/,
        /livsmedelsproducent|food producer/,
        /livsmedelsproduktion|food production/,
        /jordbruksproduktion|agricultural production/,
        /odlingssystem|cultivation system/,
        /livsmedelsförädling|food processing/,

        // Sustainable food
        /hållbar mat|sustainable food/,
        /hållbara livsmedel|sustainable food products/,
        /hållbar matkonsumtion|sustainable food consumption/,
        /hållbar livsmedelsproduktion|sustainable food production/,
        /klimatsmart mat|climate[- ]smart food/,
        /klimatvänlig mat|climate[- ]friendly food/,
        /hållbara matvanor|sustainable eating habits/,
        /växtbaserad mat|plant[- ]based food/,
        /växtbaserade livsmedel|plant[- ]based foods/,
        /ekologisk mat|organic food/,
        /hållbara måltider|sustainable meals/,

        // Sustainable food systems
        /hållbara livsmedelssystem|sustainable food systems/,
        /hållbart livsmedelssystem/,
        /livsmedelssystem|food systems?/,
        /matsystem|food system/,
        /lokala matsystem|local food systems/,
        /regionala livsmedelssystem/,
        /cirkulära livsmedelssystem|circular food systems/,
        /livsmedelskedjor|food supply chains/,
        /livsmedelsomställning|food system transition/,
        /hållbar livsmedelskedja|sustainable food supply chain/,

        // Self-sufficiency
        /livsmedelssjälvförsörjning|food self[- ]sufficiency/,
        /självförsörjningsgrad|self[- ]sufficiency rate/,
        /självförsörjningsförmåga/,
        /lokal självförsörjning|local self[- ]sufficiency/,
        /regional självförsörjning|regional self[- ]sufficiency/,
        /nationell livsmedelsförsörjning/,
        /inhemsk livsmedelsproduktion|domestic food production/,
        /ökad självförsörjning|increased self[- ]sufficiency/,

        // Additional terms observed in extracted keywords
        /rädda maten/,
        /matsvinnsutmaningen/,
        /halvera matsvinnet/,
        /minskat matsvinn/,
        /matsvinnsfestival/,
        /matsvinnskonferens/,
        /\blocal food\b/,
        /\blivsmedelskedjan\b/,
        /\blivsmedelssektor/,
        /\blivsmedelshantering/,
        /\bmatsystemet\b/,
        /lokala livsmedelssamarbeten/,
        /cirkulära livsmedelsprodukter/,


        /cook[- ]off/,
        /resterkocken/,
        /matsvinnstävling/,
        /restaurangskola/,
        // Ingredients
        /\blök(en|ar|arna)?\b/,
        /vitlök/,
        /gul lök/,
        /morot|morötter/,
        /\bsalt(et)?\b/,
        /fårfärs/,
        /rosmarin/,
        /tomatpuré/,
        /basilika/,
        /ingredienser|ingredients/,

        // Cooking and preparation
        /tillagning|food preparation/,
        /tillagningstid|cooking time/,
        /låt sjuda/,
        /fräs lök/,
        /hacka lök/,
        /\brecept(et|en)?\b|\brecipes?\b/,
        // Food and food systems
        /livsmedel/,
        /\bfood(s)?\b/,
       /\bmat(en|ens)?\b|måltidsrelaterad/,
        /\bsvinn(et|ets)?\b/,
        /\bnötter\b/,
        /\bnuts\b/,
        /hasselnöt|hazelnut/,
        /matkastanj|chestnut/,
        /kolhydrat|carbohydrate/,
        /mineraler/,
        /proteiner?/,
        /\bfett(er|et)?\b/,

        // Meals and food services
        /skolrestaurang|skolresturang|school restaurant/,
        /\bkock(ar|en|arna)?\b/,
        /dietist|dietitian/,
        // Food waste
        /matsvinn|food waste/,
        /matavfall/,

        // Food production and agriculture
        /primärproducent|primärproduktion/,
        /matproducent|matproduktion/,
        /jordbruk|agriculture/,
        /lantbruk|farming/,
        /nötodling|nut cultivation/,

        // Meals and public kitchens
        /måltid|meals?/,
        /skolkök|school kitchen/,
        /offentliga kök|public kitchen/,
        /restaurang|restaurant/,

        // Food supply and preparedness
        /livsmedelsberedskap|food preparedness/,
        /självförsörjning|self-sufficiency/,

        // Food-related projects
        /truefoods/,
        /foodloopz/,

        // Post-harvest systems and processes
        /post[- ]harvest/,
        /efterskörd/,

        // Food preparation and consumption
        /matlagning|cooking/,
        /livsmedelskonsumtion/,
        /matkonsumtion/,
        /maträddarna/,

        // Public and commercial kitchens
        /storkök/,
        /maträddarna/,

        // Nutritional content and food processing
        /näringsinnehåll|nutritional content/,
        /näringsvärde|nutritional value/,
        /förädlingsbehov/,
        /livsmedelsförädling|food processing/,
        /äta ekologiskt/,
        /ekologisk kost/,
        /ekologisk konsumtion/,
        /ekologiska livsmedel|organic food/,
            ]
},
 // --------------------------------------------------------------------Mobilitet
mobility: {
    color: "var(--color-category-mobility, var(--color-primary))",
    textColor: "white",
    label: "Mobilitet",
    patterns: [
        /hållbart resande|sustainable travel/,
        /hållbara resor|sustainable trips/,
        /trygga resor|safe travel/,
        /resvanor|travel habits/,
        /reseändamål|travel purpose/,
        /idrottsresor|sports travel/,
        /fritidsresor|leisure travel/,
        /transportlösningar|transport solutions/,
        /kollektivtrafik|public transport/,
        /samåkning|carpooling/,
        /reseplanering|travel planning/
    ]
},
business: {
    color: "var(--color-category-business, var(--color-primary))",
    textColor: "white",
    label: "Näringsliv",
    patterns: [
        /affärs- och företagsutveckling|business and company development/,
        /företagsutveckling|business development/,
        /hållbar affärsutveckling|sustainable business development/,
        /cirkulära affärsmodeller|circular business models?/,
        /innovation och teknik|innovation and technology/,
        /innovation|innovations/,
        /miljöteknik|environmental technology|cleantech/,
        /strategisk utveckling|strategic development/,
        /strategiskt hållbarhetsarbete|strategic sustainability work/,
        /regional utveckling|regional development/
    ]
},
 // -----------------------------------------------------------------------------------social
socialSustainability: {
    color: "var(--color-category-social-sustainability, var(--color-primary))",
    textColor: "white",
    label: "Social hållbarhet",
    patterns: [
        /delaktighet och inflytande|participation and influence/,
        /delaktighet|participation/,
        /egenmakt|empowerment/,
        /demokrati|democracy/,
        /jämlikhet och rättigheter|equality and rights/,
        /inkludering|inclusion/,
        /social rättvisa|social justice/,
        /barns rättigheter|children'?s rights/,
        /social gemenskap|social cohesion|community ties/,
        /lokalsamhälle|local community/,
        /samhällsvägledning|community guidance/,
        /beteendeförändring|behavio?ral change/,
        /socialt och emotionellt lärande|social and emotional learning/
    ]
},

// ------------------------------------------------------------------------------upphandling
procurement: {
    color: "var(--color-category-procurement)",
    textColor: "white",
    label: "Upphandling",
    patterns: [
        /kvalitetskrav/,
        /kemikaliekrav/,
        /hygienkrav/,
        /verksamhetskrav/,

        // Strategic procurement
        /upphandlingsstrategi|procurement strategy/,

        // Procurement authorities and market actors
        /public authorities|offentliga myndigheter/,
        /offentligrättsligt organ|body governed by public law/,
        /prior information notice/,
        /behovsbeskrivning|need statement/,
        /innovationsförmedling|innovation brokering/,
        /marknadsdialog|market dialogue/,
        /marknadsaktörer|market actors/,

        // Contractual relationships
        /\bparten\b|\bparterna\b/,
        /avtalspart|contracting party/,
        /\btvist(en|er|erna)?\b/,
        /avtalstvist|contractual dispute/,
        /uppdragets genomförande/,
        /genomföra uppdraget/,

        // Products and services
        /profilprodukter|promotional products/,
        /totallösningar|turnkey solutions/,
        /upphandl|procurement/,
         /upphandlingsunderlag|procurement document/,

        // Agreements and contractual conditions
        /\bavtal(et|ets|en|ens)?\b/,
        /avtalsvillkor/,
        /avtalstid/,
        /uppsägning|contract termination/,
        /beställare/,
        // Purchasing
        /(?:^|[\s-])inköp|purchas/,
        /skarpa krav/,
        /ställ skarpa/,
        /smarta krav/,
        /avtalstrohet/,
        /grundsortiment/,
        /reklamation/,
        /återanskaffning/,
        /e[- ]handel|e-commerce/,
        /beställning/,

        // Tenders and tendering
        /anbud|tender/,
        // Requirements and criteria

        /\bkrav(en|et|ets|ens)?\b/,
        /transportkrav/,
        /grundkrav/,

        // Requirements and criteria
        /kravställ/,
        /bör[- ]krav/,
        /ska[- ]krav/,
        /kriterium|kriterier|criteria/,

        // Environmentally sustainable procurement
        /miljöanpassad offentlig/,
        /miljöanpassad upphandling/,

        // Procurement documentation
        /förfrågningsunderlag/,
        /\bffu\b/,

        // Contracts and contract periods
        /avtalsperiod/,
        /kontrakt|contract/,

        // Market engagement
        /marknadsdialog|market dialogue/,
        /marknadskonsultation|market consultation/,

        // Environmental and sustainability requirements
        /hållbarhetskrav|sustainability requirements/,
        /miljökrav|environmental requirements/,
        /miljö[- ]och hållbarhetskrav/,

        // Public procurement approaches
        /\bppi\b/,
        /cross-border ppi/,

        // Procurement requirements
        /\brequirements?\b/,

        // Contracting authorities
        /contracting entity/,
        /contracting authority/,
        /upphandlande myndighet/,
        /upphandlande enhet/,

        // Contractual conditions
        /allmänna villkor|general terms/,
        /produktegenskap|product characteristics/,
        /leveransmöjlighet/,
        /leveranskapacitet|delivery capacity/,
        /logistiklösning|logistics solution/,

        // Procurement brokerage
        /brokering cross-border/,

        // Delivery and payment conditions
        /leveranssätt/,
        /betalningsvillkor|payment terms/,
        /leveransvillkor|delivery terms/,
        /f-skattebevis/,
        /förfallodatum|due date/,

        // Procurement actors
        /procuring authorit(y|ies)/,
        /contracting authorit(y|ies)/,
        /upphandlande myndighet/,
        /upphandlande enhet/,

        // Procurement procedures
        /prior information notice/,
        /information notice/,
        /procurement procedures?/,
        /upphandlingsförfarande/,

        // Innovation procurement
        /innovationsupphandling|innovation procurement/,
        /innovativa lösningar|innovative solutions/,
        /innovation ecosystems?/,
        /gränsöverskridande upphandling|cross-border procurement/,

        // Procurement brokerage and innovation
        /procurement broker/,
        /innovation broker/,
        /cross-border innovation/,
        /disinfection products|desinfektionsprodukter/,

        // Procurement themes from the information model
        /cirkulär(a)? upphandling|circular procurement/,
        /hållbara? inköp|sustainable purchasing/,
        /inköpsbeteende|buying behavio(u)r|purchasing behavio(u)r/,
        /procurement broker/,

        // Buyers and suppliers
        /buyers?|lead buyer/,
        /leverantör(er|en|ens|erna)?|suppliers?/,
        /underleverantör(er|en|erna)?|sub[- ]contractors?/,

            ],

        exclusions: [
            /inköpslista julfrukost/
    ]
},
 // --------------------------------------------------------------------Distribution

distribution: {
    color: "var(--color-category-distribution, var(--color-primary))",
    textColor: "white",
    label: "Distribution",
    patterns: [
        /logistik|logistics/,
        /leveranskedjor|supply chains?/,
        /distributionskanaler|distribution channels?/,
        /varudistribution|goods distribution/,
        /livsmedelsdistribution|food distribution/
    ]
},
 // ----------------------------------------------------------hålls hålla Hållbar utveckling
sustainableDevelopment: {
    color: "var(--color-category-sustainability)",
    textColor: "black",
    label: "Övergripande hållbarhet",
    patterns: [
        /^hållbar(t|a|het|heten)?$/,
        /^sustainable|sustainability/,
        /livsstil(en)?|lifestyle|leva hållbart|living sustainably/,
        /^miljö(n|ns)?|environment(al)?/,
        
        /hållbar utveckling|sustainable development/,
        /hållbarhetsarbete|sustainability work/,
        /systematiskt hållbarhetsarbete/,
        /hållbarhetsstrategi|sustainability strateg(y|ies)/,
        /hållbarhetsmål|sustainability goals/,
        /hållbarhetsagenda|sustainability agenda/,
        /agenda 2030|globala målen|global goals/,
        /\bsdgs?\b/,
        /\bcsrd\b/,
        /hållbarhetsrapportering|sustainability reporting/,
        /hållbarhetsredovisning|sustainability reporting/,
        /dubbel väsentlighet|double materiality/,
        /väsentlighetsbedömning|materiality assessment/,
        /strategiskt hållbarhetsarbete/
    ],
    exclusions: [
        /resilience cent(er|re)/,
        /myndigheten för samhällsskydd och beredskap/
    ]
},
 // --------------------------------------------------------------------Aktiviteter
    activities: {
    color: "var(--color-category-activities)",
    textColor: "black",
    label: "Aktiviteter och insatser",
    patterns: [
        // Cooking competitions and educational activities
        /cook[- ]off/,
        /matlagningstävling|cooking competition/,
        /matsvinnstävling/,
        /resterkocken/,
        /mystery box(es)?/,
        /matlagningsaktivitet/,

        // Practical environmental interventions
        /gräsklippning|klipper gräs/,
        /klipper rotskott/,
        /trimma runt/,
        /bevattning|irrigation/,
        /jordförbättring/,

        // Project activities
        /gruppdiskussioner/,
        /projektgenomförande/,
        /projektledning/,
        /företagsträffar/,
        /företagsbesök/,
        /lokal samverkan/,
        /informationsinsatser/,
        /praktiska insatser/,
        /förebyggande insatser/,
        /utställning|exhibition/,
        /produktutveckling/,
        /utvecklingsarbete/,
        /kunskapsspridning/,

        // Project development
        /projektinitiering/,
        /\binitiering\b/,
        /projektförberedelse/,

        /frukostmöte|breakfast meeting/,
        /frukostseminarium/,
        /desinfektion|disinfection/,
        // Social media and communication activities
        /\btiktok\b/,
        /\binstagram\b/,
        /\breels?\b/,
        /sociala medier|social media/,
        /publicering|publishing/,
        /\bpublicera\b/,
        /innehållsproduktion|content production/,
        /innehållsskapande|content creation/,
        /målgruppsengagemang|audience engagement/,

        // Business development
        /affärsutveckling|business development/,
        /hållbar affärsutveckling/,
        /nya affärer|new business/,

        // Communication and engagement
        /\bengagemang\b/,
        /innehållsskapande|content creation/,
        /innehållspublicering/,
        /annonsering|advertising/,

        // Review and evaluation
        /\bgranskning(en|ar|arna)?\b/,
        /dokumentgranskning|document review/,
        // Workshops, seminars and conferences
        /workshop/,
        /seminari|\bseminars?\b/,
        /webbinari|webinar/,
        /konferens|conference/,
        /föreläsning|lecture/,
        /föredrag/,
        /presentation/,
        /temadag|theme day/,
        /marknadsanalys|market analysis/,
/naturvårdsåtgärd|conservation measure/,
        /naturvårdsinsats|conservation intervention/,
        /naturvårdsplan|nature conservation plan/,
        /naturvårdsprogram|conservation programme/,
        /naturvärdesinventering|naturvärdesbedömning/,
        /naturrestaurering|nature restoration/,
        /ekologisk restaurering|ecological restoration/,
        /återställning av natur/,
        /naturreservat|nature reserve/,
        /skyddad natur|protected natural areas/,
        /områdesskydd|area protection/,
        /naturvårdsbränning|prescribed burning/,
        // Meetings and dialogue
        /dialog/,
        /dialoggrupp/,
        /partnerträff|partnermöte|partner meeting/,
        /nätverksträff|nätverksmöte|network meeting/,
        /arbetsmöte/,
        /arbetsgrupp|working group/,
        /informationsträff|informationsmöte/,
        /styrgruppsmöte/,
        /planeringsgruppsmöte/,
        /koordinatormöte/,
        /frukostmöte/,
        /uppstartmöte|uppstartsmöte/,
        /uppsamlingsmöte/,
        /matsvinnsmöte/,
        /stormöte/,
        /förmöte/,
        /marknadsdialog|market dialogue/,
        /marknadskonsultation|market consultation/,
        /aktörsdialog|stakeholder dialogue/,
        /samråd|consultation/,
        /\bmöte(n|t|na)?\b|\bmeetings?\b/,
        /\bträff(ar|en|arna)?\b/,
        /kick[- ]?off/,

        // Mapping, investigations and analysis
        /kartläggning|mapping/,
        /marknadsundersökning|market research/,
        /spendanalys/,
        /omvärldsbevakning|environmental scanning/,
        /förstudie|preliminary study/,
        /fallstudie|case study/,
        /inventering|inventory/,
        /intervju|interview/,
        /enkät|survey|questionnaire/,
        /utredning|investigation/,
        /flödesanalys|flow analysis/,
        /väsentlighetsanalys|materiality assessment/,

        // Testing, pilots and experimentation
        /\bpilot(er|en|erna|s)?\b/,
        /pilotprojekt|pilot project/,
        /\btest(er|erna|et|ning|a|as|ade)?\b|\btests?\b|testing/,
        /testfas|testing phase/,
        /testbädd|test[- ]?bed/,
        /tvätttest|washing test/,

        // Development and implementation
        /konceptutveckling|concept development/,
        /implementering|implementation/,
        /utvecklingsprocess|development process/,

        // Education and knowledge exchange
        /utbildning|training/,
        /\butbilda\b/,
        /kompetensutveckling|capacity[- ]building/,
        /rådgivning|advisory service/,
        /handledning|supervision/,
        /kunskapsserie/,
        /studiecirkel|study circle/,
        /kurs(er|en|erna)?\b|\bcourses?\b/,

        // Visits and practical activities
        /studiebesök|study visit/,
        /kommunbesök/,
        /skörd|harvesting/,
        /insamlingsverksamhet|collection activity/,
        /städinsats/,

        // Communication and public events
        /kampanj|campaign/,
        /mässa|trade fair/,
        /festival/,
        /mingel|networking reception/,
        /bee day/,

        // Evaluation and follow-up
        /utvärdering|evaluation/,
        /utvärdera/,
        /slutvärdering/,
        /uppföljning|follow[- ]?up/,
        /effektmätning|impact measurement/,
        /återkoppling|feedback/,

        // General activities and interventions
        /aktivitet|activities|activity/,
        /åtgärd|measures/,
        /insats/,
        /temagruppsmöte/,
        /samordningsseminari/,
        /samverkansseminari/,
        /kommunekologträff/,
        /tankesmedja/,
        /exkursion/,
        // Education and participation
        /lektion(er|en|erna|stid)?/,
        /\bdelta\b/,
        /inbjudan|invitation/,

        // Communication activities
        /sprida information/,
        /informationsspridning|dissemination/,

        // Monitoring and evaluation
        /resultatindikator|performance indicators?/,
        /effektindikator/,

        // Conversations and communication
        /samtal(et|en|ets)?\b/,
        /online samtal/,
        /evenemang|\bevents?\b/,
        /\bforum\b/,
        /deltagande|participation/,


        // Additional meetings and knowledge exchange
        /kunskapsträff|knowledge exchange meeting/,
        /erfarenhetsträff|experience sharing meeting/,
        /referensgruppsmöte|reference group meeting/,
        /medborgardialog|citizen dialogue/,
        /dialogmöte|dialogue meeting/,
        /företagsträff|business networking meeting/,
        /gruppdiskussion|group discussion/,
        /nätverksbyggande|network building/,
        /partnerskapsmöte|partnership meeting/,

        // Additional mapping and analysis activities
        /behovskartläggning|needs assessment/,
        /nulägesanalys|current state analysis|baseline analysis/,
        /målgruppsanalys|target group analysis/,
        /miljöspendanalys|environmental spend analysis/,
        /policyanalys|policy analysis/,
        /sårbarhetsanalys|vulnerability analysis/,
        /jämförande analys|comparative analysis/,
        /genomförbarhetsstudie|feasibility study/,
        /riskanalys|risk analysis/,
        /intressentanalys|stakeholder analysis/,
        /orsaksanalys|root cause analysis/,
        /konsekvensanalys|impact assessment/,
        /behovsanalys|needs analysis/,
        /datainsamling|data collection/,
        /fältundersökning|field investigation/,

        // Additional pilots, testing and development
        /odlingsförsök|cultivation trial/,
        /pilotodling|pilot cultivation/,
        /produkttest|product testing/,
        /prototyptest|prototype testing/,
        /prototyputveckling|prototype development/,
        /lösningsutveckling|solution development/,
        /processutveckling|process development/,
        /fältförsök|field trial/,
        /demonstrationsprojekt|demonstration project/,
        /användartest|user testing/,
        /valideringsarbete|validation work/,
        /branschvalidering|industry validation/,
        /industrivalidering/,

        // Additional education and support activities
        /mentorskap|mentoring/,
        /företagsrådgivning|business advisory/,
        /bokcirkel|book club/,
        /praktisk utbildning|practical training/,
        /kunskapsöverföring|knowledge transfer/,
        /erfarenhetsutbyte|experience exchange/,
        /informationsmöte|information meeting/,

        // Additional communication activities
        /filmproduktion|film production/,
        /videoproduktion|video production/,
        /kommunikationsinsats|communication initiative/,
        /spridningsaktivitet|dissemination activity/,
        /resultatspridning|results dissemination/,
        /informationskampanj|information campaign/,
        /informationsfilm|informational video/,
        /kunskapskampanj|awareness campaign/,
        /informationsmaterial framtagning/,

        // Additional public events
        /öppet hus|open house/,
        /afterwork|after work event/,
        /fältvandring|field walk/,
        /fältbesök|field visit/,
        /demonstrationstillfälle|demonstration session/,
        /utställningsaktivitet|exhibition activity/,

        // Additional practical interventions
        /renhållningsarbete|cleaning operations/,
        /förebyggande arbete|preventive work/,
        /restaureringsarbete|restoration work/,
        /planteringsinsats|planting initiative/,
        /naturvårdsinsats|conservation intervention/,
        /energieffektiviseringsåtgärd|energy efficiency measure/,
        /kompensationsåtgärd|compensation measure/,
        /återställningsarbete|restoration activity/,
        /sorteringsinsats|sorting initiative/
            ],

    exclusions: [
        // Supporting materials and documentation
        /mötesanteckning/,
        /mötesprotokoll/,
        /minnesanteckning/,
        /bifogad pp-presentation/,
        /interview methodology/,
        /training modules/,
        /slutrapport/,

        // Roles and actor types
        /föredragshållare/,
        /mötessekreterare/,
        /pilotkommun/,
        /utbildare/,

        // Financial rather than project interventions
        /kontant insats/
    ]
},

  // --------------------------------------------------------------------  metoder
    methods: {
    color: "var(--color-category-methods)",
    textColor: "white",
    label: "Metoder och arbetssätt",
    patterns: [
        // Methods and working approaches
        /industrivalidering|branschvalidering/,
        /skadelindringshierarki/,
        /balanseringsprincipen/,
        /ekologisk kompensationsarbete/,
        /energistyrning|energy management/,
        /energiriktig drift/,
        /lokala nätverk/,
        /gruppdiskussioner/,
        /marknadsundersökning/,
        /förebyggande arbete/,
        /kvalitetskontroll/,
        /målbeteenden/,
        /beteendepåverkan/,
        /beteendeförändring/,
        /företagslotsar/,

        // Educational and participatory approaches
        /mystery box(es)?/,
        /cook[- ]off/,
        /tävlingsbaserat lärande|competition-based learning/,
        /\bcoach(ar|ning|er)?\b|\bcoaching\b/,
        /effektanalys|impact analysis/,
        /effektmätning|impact measurement/,
        /konsekvensanalys|impact assessment/,
        /målkonfliktsanalys/,
        /scenarioanalys|scenario analysis/,

        // Planning and organisational development
        /kommunal planering|municipal planning/,
        /systematiskt arbete|systematic approach/,
        /systematiskt hållbarhetsarbete/,
        /systematiskt miljöarbete/,
        /dubbel väsentlighet|double materiality/,
        /väsentlighetsbedömning/,

        // Ecological management
        /ekologisk kompensa/,
        /frivillig kompensation/,
        /kompensationsåtgärd/,
        /coastal management|kustförvaltning/,
        /soil amendment|jordförbättring/,

        // Business and market development
        /efterfrågan utbud/,
        /utbud och efterfrågan|supply and demand/,
        // Strategic planning and systems approaches
        /omvärldsbevakning|environmental scanning/,
        /systemperspektiv|systems perspective/,
        /strategianalys|strategy analysis/,
        /styrmedel|policy instruments/,
        // Emotional and psychological approaches
        /känslohantering|emotion regulation/,
        /självreflektion|self[- ]reflection/,
        /känsloreglering/,
        /återhämtningsstrategi/,

        // Digital communication
        /definiera syfte/,
        /budskapsformulering/,
        /budskap|messaging/,
        /innehållsstrategi|content strategy/,
        /engagemangsstrategi/,
        /ads manager/,
        /meta företagsportfölj/,
        /meta business suite/,
        /mobility management/,
        /beteendepåverkande åtgärder/,
        /\bsumo\b/,

        // Digital communication and engagement
        /\btiktok\b/,
        /\binstagram\b/,
        /\breels?\b/,
        /sociala medier|social media/,
        /digital kommunikation|digital communication/,
        /innehållsproduktion|content production/,
        /målgruppsanpassning/,
        /kommunikationskanal|communication channel/,

        // Business development and business models
        /hållbar affärsutveckling|sustainable business development/,
        /hållbarhetsstrategi|sustainability strategy/,
        /business model canvas/,
        /key resources/,
        /customer segments/,
        /distribution channels/,
        /customer relationships/,
        /value proposition|värdeerbjudande/,
        /kundsegment/,
        /distributionskanal/,
        /kundrelation/,
     /samverkan|collaboration/,
        /samarbet(e|en|et|ets)\b|cooperation/,
        /referensgruppsarbete/,
        /innovationssamarbete/,
        /hyrmodell|rental model/,
        /marknadsdialog|market dialogue/,
        /aktörsdialog|stakeholder dialogue/,
        /miljödialog/,
        /marknadskonsultation|market consultation/,
        /marknadsundersökning|market research/,
        /marknadsanalys|market analysis/,
        /intervjumetod|interview method/,
        /kartläggning|mapping/,
   /spendanalys/,
        /miljöbedömning|environmental assessment/,
        /livscykelanalys|life[- ]cycle assessment|\blca\b/,
        /flödesanalys|flow analysis/,
        /väsentlighetsanalys|materiality assessment/,

        /policylabb|policy lab/,
        /cirkulär design|circular design/,
        /industriell symbios|industrial symbiosis/,
        /beteendeförändring|behaviou?r change/,
        /beteendemodell|behaviou?ral model/,
        /cirkulär upphandling|circular procurement/,
        /innovationsupphandling|innovation procurement/,
        /hållbar upphandling|sustainable procurement/,
        /offentlig(a)? upphandling|public procurement/,
        /miljöanpassad upphandling/,
        /förkommersiell upphandling|pre-commercial procurement/,
        /offentligt[- ]privat innovationssamarbete/,
        /\bopi\b/,
        /upphandlingsupplägg/,

        // Systematic energy management
        /systematiskt energiarbete/,
        /systematisk energistyrning/,
        /intern styrning/,
        /bättre kontroll/,
        /skapa intresse/,

        // Logical Framework Approach (LFA)
        /logical framework|logicial framwork/,
        /framework approach|framwork approach/,
        /\b lfa\b/,

        // Business and operational models
        /affärsmodell|business model/,
        /databaserad energistyrning|data-driven energy management/,

        // Established project-specific methods
        /ystadmodellen/,
        /granne[- ]metod/,
        /\blfa[- ]metod/,
        /foggs beteendemodell/,

        // General methods and working approaches
        /arbetssätt|working approach/,
        /metodik|methodology/,
        /\bmetod(er|en|erna|ens|ernas)?\b/,
        /\bmethods?\b/,
        /en god granne[- ]metod/,
        /\begg[- ]metod/,
        /samverkansform/,
        /erfarenhetsutbyte/,
        /informationsutbyte/,
        /sektorsintegrering/,
        // Collaboration and coordination
        /samverka/,
        /management system/,
        /ledningssystem/,

        // Urban analysis
        /city scan/,

        // Behavioural and psychological approaches
        /mindfulness/,

        // Strategic approaches
        /klimatstrategi/,
        /kommunikationsstrategi/,
        /naturliga steget|the natural step/,

        // Evaluation and measurement
        /resultatindikator/,
        /hållbarhetsindikator/,
        /miljöindikator/,
        /\bindi(kator|cator)(er|erna|s)?\b/,

        // Strategic planning and foresight
        /scenario|scenarioplanering/,
        /framtidsbild|framtidsbilder/,
        /framtidsscenario/,

        // Planning approaches
        /bilsnål samhällsplanering/,
        /stadsplanering|urban planning/,
        /samhällsplanering|spatial planning/,
        /samordning|coordination/,
        /orsaksdiskussion/,
        /orsaksanalys|cause analysis/,
        /genomgripande analys/,
        /konsekvensanalys|impact analysis/,
        /beteendeanalys|behavioural analysis|behavioral analysis/,
        /innovationsprocess|innovation process/,
        /innovationsmetod/,
        /innovationsarbete/,
        /innovationssystem|innovation systems?/,
        /innovationsekosystem|innovation ecosystems?/,

        // Participatory and collaborative methods
        /backcasting/,
        /samskapande|co[- ]creation|co[- ]design/,
        /samhandling|joint action/,
        /företagsdialog|business dialogue/,
        /producentdialog|producer dialogue/,
        /nätverksbyggande|network building/,
        /referensgruppsarbete|reference group work/,
        /deltagardriven metod|participatory approach/,
        /medborgarmedverkan|citizen participation/,
        /tvärsektoriell samverkan|cross[- ]sector collaboration/,

        // Testing and development methodologies
        /testbäddsmetodik|testbed methodology/,
        /pilotmetodik|pilot methodology/,
        /iterativ utveckling|iterative development/,
        /användarcentrerad design|user[- ]centred design|user[- ]centered design/,
        /design thinking/,
        /tjänstedesign|service design/,
        /prototypbaserad utveckling|prototyping approach/,

        // Behavioural and educational approaches
        /mentorskap|mentoring/,
        /beteendedesign|behavioural design|behavioral design/,
        /nudging|beteendeknuff/,
        /kollegialt lärande|peer learning/,
        /erfarenhetsbaserat lärande|experiential learning/,
        /lärande nätverk|learning network/,

        // Established methods and frameworks
        /circular business model canvas/,
        /cirkulär affärsmodellcanvas/,
        /en god granne[- ]metoden?/,
        /en god granne[- ]modellen?/,
        /miljöspendanalys|environmental spend analysis/,
        /livscykelkostnadsanalys|life[- ]cycle costing/,
        /\blcc\b/,
        /intressentanalys|stakeholder analysis/,
        /behovsanalys|needs analysis/,
        /riskanalys|risk analysis/,
        /sårbarhetsanalys|vulnerability analysis/,
        /policyanalys|policy analysis/,
        /jämförande analys|comparative analysis/,
        /genomförbarhetsanalys|feasibility analysis/,

        // Operational and environmental working methods
        /ekologisk kompensationsmetod/,
        /skadelindringshierarki|mitigation hierarchy/,
        /balanseringsprincip|balancing principle/,
        /datadrivet arbetssätt|data[- ]driven approach/,
        /förebyggande arbetssätt|preventive approach/,
        /resurseffektivt arbetssätt|resource[- ]efficient approach/,
        // Additional observed terminology
        /dialogsamtal|dialogue meetings?/,
        /god granne[- ]metod(en)?/,

    ],

    exclusions: [
        // Agreements rather than working approaches
        /samarbetsavtal/,
        /samverkansavtal/,
        /collaboration agreement/,

        // Actors and professional roles
        /samarbetspartner/,
        /methodology lead/,

        // Supporting materials and documentation
        /excelfil flödesanalys/,
        /metodhandbok|method handbook/,
        /metodguide|method guide/,
        /metodmaterial|method material/,
        /metodbeskrivning/
    ]
},
  // -----------------------------------------------------------------------------verktyg
resources: {
    color: "var(--color-category-resources)",
    textColor: "black",
    label: "Material och verktyg",
    patterns: [
        /bevattningssystem|irrigation system/,
        /belysningssystem|lighting system/,
        /ljusstyrningssystem|lighting control system/,
        /\bdator(er|en|erna)?\b|\bcomputers?\b/,
        /workshop(upplägg|material|utvärdering|sammanställning)?s?/,
        /lägesrapport|konferensrapport/,
        /policy[- ]briefs?/,
        /governance roadmaps?|action roadmaps?/,
        /\brecept(et|en)?\b|\brecipes?\b/,
        /arbetsplan|work plan/,
        /rapport|report/,
        /publikation|publication/,
        /projektansökan/,
        /medfinansieringsintyg/,
        /finansieringsplan/,
        /guide/,
        /vägledning|guidance/,
        /handbok|handbook|\bmanuals?\b/,
        /instruktion|instruction/,
        /riktlinjer|guidelines/,
        /mötesprotokoll/,
        /delegationsbeslut/,
        /miljöbevis/,
        /miljöpolicy/,
        /tekniska lösningar|technical solutions/,
        /ansökningsblankett/,
        /ekonomisk beräkning/,
        /checklista|checklist/,
        /\bmall(ar|en|arna|ens)?\b|template/,
        /utbildningsmodul|training module/,
        /faktablad|fact sheet/,
        /broschyr|brochure/,
        /kommunikationsmaterial|communication material/,
        /kommunikativt material/,
        /affisch|\bposters?\b/,
        /illustration/,
        /bifogad pp-presentation/,
        /presentation fil/,
        /verktyg|\btools?\b/,
        /toolkit|tool[- ]kit/,
        /excelfil/,
        /handlingsplan|action plan/,
        /beställningsunderlag/,
        /upphandlingsunderlag|procurement document/,
        /förfrågningsunderlag|tender document/,
        /ffu underlag/,
        /samverkansavtal|collaboration agreement/,
        /styrdokument/,
        /arbetsdokument/,
        /teknisk dokumentation|technical documentation/,
        /databas(?!erad|eret)|database/,
        /goda exempel|best practices/,
        /kartunderlag/,
        /kartskikt|map layer/,
        /karttjänst|map service/,
        /vattenkart/,
        /digital(a|t)? kart|digital map/,
        /äldre kart/,
        /erosionsriskkart|erosionsrisk kart/,
        /häradsekonomiska kart/,
        /städkart/,
        /täckdikningskart/,
        /kartbild/,
        /\bkart(a|an|ans|or|orna|ornas)\b/,
        /projektplan|project plan/,
        /avtalsvillkor|contract terms/,
        /avtalets omfattning/,
        /konsultavtal|consultancy agreement/,
        /exempelsamling/,
        /goda lokala exempel/,
        /^ansökan$/,
        /application form/,
        /grant agreement/,
        /allmänna villkor|general terms/,
        /\bagreements?\b/,
        /\bbilag(a|an|or|orna)\b|\bannex(es)?\b/,
        /projektinformation|project information/,
        /programme documents/,
        /projektvillkor/,
        /project outputs?/,
        /\ bdeliverables?\b/,
        /ads manager/,
        /meta business suite/,
        /meta företagsportfölj/,
        /företagsportfölj/,
        /kontohantering|account management/,
        /korta filmer|kortfilmer?/,
        /\ bvideor?\b|\bvideos?\b/,
        /kommunikationsplan/,
        /white papers?/,
        /klimatprotokoll/,
        /academic papers?/,
        /research papers?/,
        /conference papers?/,
        /white papers?/,
        /kartskikt/,
        /gis[- ]skikt/,
        /\bfilm(er|en|erna|ens)?\b/,
        /samarbetsavtal|cooperation agreement/,
        /uppdragsavtal|assignment agreement/,
        /\bdiagram(met)?\b/,
        /\bcharts?\b/,

    ],

    exclusions: [
        /rapportering|reporting/,
        /rapportera/,
        /interimsposter/,
        /databaserad energistyrning/,
        /slutrapport|final reports?/,
        /delrapport|interim reports?/,
        /lägesrapport|progress reports?/,
        /årsrapport|annual reports?/,
        /konferensrapport|conference reports?/,
        /resultatredovisning|results? report(ing)?/,
        /slutredovisning|final accounting/,
        /projektredovisning|project reports?/,
        /databaseret energistyring/
        
    ]
},
// ----------------------------------------------------------------------------------------SYFTE
outcomes: {
    color: "var(--color-category-outcomes)",
    textColor: "white",
    label: "Mål / effekter",
    patterns: [
        // Purpose and project objectives
        /syfte(t)?|purpose/,
        /ändamål|aims?/,
        /målsättning|objectives?/,
        /^mål(en|et)?$/,
        /övergripande mål|overall goals?/,
        /gemensamma mål|shared goals?/,
        /projektmål|project goals?/,
        /effektmål|impact objectives?/,
        /resultatmål|result objectives?/,
        /delmål|sub[- ]?goals?/,
        /långsiktiga mål|long[- ]term goals?/,
        /kortsiktiga mål|short[- ]term goals?/,

        // Ambition and intended direction
        /ambition(er)?|ambitions?/,
        /vision(er)?|visions?/,
        /målbild|target picture/,
        /önskat läge|desired state/,
        /önskat resultat|desired results?/,
        /förväntat resultat|expected results?/,
        /förväntade effekter|expected impacts?/,
        /strategisk inriktning|strategic direction/,
        /regional inriktning|regional direction/,
        /global inriktning|global direction/,
        /framtida inriktning|future direction/,
        /strategiska prioriteringar|strategic priorities/,
        /prioriterade områden|priority areas?/,
        /utvecklingsmål|development goals?/,

        // Alignment with established goals and strategies
        /nationella miljökvalitetsmålen|national environmental quality objectives/,
        /hållbara städer|sustainable cities/,
        /hållbar industri|sustainable industry/,
        /god hälsa|good health/,
        /anständiga arbetsvillkor|decent work/,
        /jämställdhet\s*(?:ett mål)?|gender equality/,
        /mångfald\s*(?:ett mål)?|diversity/,
        /fattigdom\s*(?:ett mål)?|poverty/,
        /hunger\s*(?:ett mål)?|hunger/,
        /ojämlikhet\s*(?:ett mål)?|inequality/,
        /partnerskap\s*(?:ett mål)?|partnerships?/,
        /regeringens strategi|government strategy/,
        /lokal strategi|local strateg(y|ies)/,
        /lokala vägval|local choices/,
        /etappmål|milestone objectives?/,
/stödberättigande/, /innehållsförteckning ansökan/, /ansökan lämnas/, 
/övervägande positiv/, /stöd ansökan/, /bifogas ansökan/, /ansökan omfattar/, //, //, //, //, //, //, //, //, //, //, //, //, //, //,
/övervägande/, /beslut/, /sökande/, /beskriv kortfattat/, //, //, //, //, //, //, //, //, //, //, //, //, //, //,
        // Needs and gaps
        /identifiera behov|identify needs/,
        /identifierade behov|identified needs/,
        /behovsanalys|needs analysis/,
        /utvecklingsbehov|development needs?/,
        /förbättringsbehov|improvement needs?/,
        /kompetensbehov|skills needs?/,

        // Challenges, risks and barriers
        /utmaning(ar|en|arna)?|challenges?/,
        /hinder|barriers?/,
        /strukturella hinder|structural barriers?/,
        /utvecklingshinder|development barriers?/,
        /målkonflikt(er)?|conflicting goals?/,
        /intressekonflikt(er)?|conflicts of interest/,
        /risk(er|en|erna)?|risks?/,
        /riskfaktorer|risk factors?/,
        /begränsning(ar)?|limitations?/,
        /flaskhals(ar)?|bottlenecks?/,

        // Conditions, drivers and opportunities
        /förutsättning(ar|en|arna)?|conditions?/,
        /drivkraft(er|en|erna)?|drivers?/,
        /incitament|incentives?/,
        /stödjande strukturer|supporting structures?/,
        /potential|potential/,
        /utvecklingspotential|development potential/,
        /förbättringspotential|improvement potential/,
        /innovationspotential|innovation potential/,
        /besparingspotential|savings potential/,
        /utvecklingsmöjligheter|development opportunities/,
        /förbättringsmöjligheter|improvement opportunities/,
        /framgångsfaktorer|success factors?/,
        /styrkor|strengths?/,
        /svagheter|weaknesses?/,

        /genomförs tillsammans/,
        /genomföra utmaningen/,
        /leverans/,
        /planera/,
        /rapporteringstillfället/,
        /starkare drivkraft/,
        /starkare/,
        /nationella miljökvalitetsmålen/,
        /konsumtion|förbrukning/,
        /hantera offentliga/,
        /value-added|value added/,
        /uppdraget/,
        /bättre förstå/,
        /demand/,
        /meningsfullt liv/,
        /godare liv/,
        /projektstatus/,
        /klarlägg/,
        /biobaserad ekonomi/,
        /fokusområde|fokusområden|fokus/,
        /regeringens strategi/,
        /regeringen föreslår/,
        /etappmål/,
        /främja utvecklingen/,
        /tillämpningar/,
        /värdekedjor/,
        /länets utveckling/,
        /lokal strategi/,
        /lokala vägval/,
        /arbete framåt/,
        /arbete kopplat/,
        /åstadkomma/,
        /mötesanteckningar/,
        /lokalsamhälle/,
        /närmare varandra/,
        /aktivt lobba/,
        /fortsätt kämpa/,
        /förankring nedifrån/,
        /framtida klimatarbete/,
        /konsekvenser/,
        /framtiden/,
        /stödjande strukturer/,
        /indirekta effekter/,
        /beskrivning/,
        /ämnesområde/,
        /utgångspunkt/,
        /uppdraget innebär/,
        /incitament/,
        /utvecklingen/,
        /konsekvenserna/,
        /ditt ämnesområde/,
        /information kring/,
        /presumtiv utveckling/,
        /sammanställs löpande/,
        /arbeta vidare/,
        /fortsätt arbeta/,
        /förankra/,
        /sammandrag/,
/innovation/,
 /core elements/,
 /tjänsten erbjuds/,
 /tjänst riktad/,
 /kort beskrivning/,
 /branscher levereras/,
 /beskriven process/,
 /four[- ]steps?/,
/affärsmodeller fyra|affärsmodeller 4|färsmodeller fyra/,
/välj mål/,
/intressen/,
/förberedelser inför/,
/fokusområden/,
/strategier/,
/omställning/,
/utvecklat sortmaterial/,
/etablering/,
/planering/,
/network underlättar/,
/directive/,
/integrering/,
/uppfyller minst/,
/framgångsrik/,
/reporting initiative/,
/genomförande/,
/mångfald\s*(?:ett mål)?/,
/partnerskap\s*(?:ett mål)?/,
/fattigdom\s*(?:ett mål)?/,
/jämställdhet\s*(?:ett mål)?/,
/samhällen\s*(?:ett mål)?/,
/ojämlikhet\s*(?:ett mål)?/,
/tillväxt\s*(?:ett mål)?/,
/produktion\s*(?:ett mål)?/,
/infrastruktur\s*(?:ett mål)?/,
/bekämpa/,
/anständiga arbetsvillkor/,
/medverkande/,
        /utvecklingsmål|utveckling mål|development goals?/,
        /utvecklade länder|developed countries/,
        /säkerställ/,
        /global nivå|global level/,
        /nationell nivå|national level/,
        /förslag(et|en)?|proposals?/,
        /god fruktsättning/,
        /ökat tydligt/,
        /ökat fokus/,
        /påverkas|påverkades|påverka/,
        /värdetrakternas framtagande|framtagande av värdetrakter/,
        /planering innehåller|planning includes/,
        /framtagna skikt|developed layers/,
        /nya produkter|new products/,
        /förebyggande|förebygga/,
        /minskad(e|es)?/,
        /ekologisk produktion|organic production/,
        /miljöanpassade byggentreprenader/,
        /sustainable business/,
        /syfte(t)?|purpose/,
        // Resultat / outputs: what the project produced
        /\boutputs?\b|project outputs?|programme outputs?/,
        /utvecklad(e)? metod|utvecklat arbetssätt|developed methods?|developed working approaches?/,
        /utvecklad(e)? lösning(ar)?|developed solutions?/,
        /utvecklad(e)? produkt(er)?|developed products?/,
        /utvecklad(e)? modell(er)?|developed models?/,
        /utvecklad(e)? resurs(er)?|utvecklat verktyg|developed resources?|developed tools?/,
        /genomförd(e)? pilot|completed pilots?/,
        /testad(e)? lösning(ar)?|tested solutions?/,
        /etablerat nätverk|established networks?/,
        /utvecklat nätverk|developed networks?/,
        /etablerat samarbete|established collaborations?/,
        /utvecklat samarbete|developed collaborations?/,
        /utvecklad värdekedja|developed value chains?/,
        /policyunderlag|policy documents?/,
        /beslutsunderlag|decision support/,
        /handlingsplan|action plans?/,
        /testad(e)? process(er)?|tested processes?/,
        /utvecklad affärsmodell|developed business models?/,
        /utvecklad teknik|developed technolog(y|ies)/,

        // Fortlevnad / outcomes: changes resulting from the project
        /ökad kunskap|öka kunskapen|increased knowledge/,
        /ökad kompetens|increased competence/,
        /förändrat beteende|changed behavio(u)r/,
        /förändrat arbetssätt|changed working practices/,
        /nytt samarbete|new collaboration/,
        /fortsatt samarbete|continued collaboration/,
        /stärkt nätverk|strengthened network/,
        /ökad delaktighet|increased participation/,
        /ökad kapacitet|increased capacity/,
        /organisatorisk förändring|organi[sz]ational change/,
        /strategisk förändring|strategic change/,
        /policyförändring|policy change/,
        /förändrad efterfrågan|changed demand/,
        /förändrade attityder|changed attitudes/,
        /förändrade normer|changed norms/,
        /spridning till fler aktörer|spread to more stakeholders/,
        /spridning till fler platser|spread to more locations/,

        // Outcomes and measurable effects
        /stärkt konkurrenskraft/,
        /stärkt förmåga/,
        /stärkt internationaliseringsförmåga/,
        /ökat företagsanvändande/,
        /minskat klimatavtryck/,
        /minskat fotavtryck/,
        /ökad effektivitet/,
        /förbättrad produktivitet/,
        /positiv påverkan/,
        /negativ påverkan/,
        /ökad tillgång/,
        /ökad självförsörjning/,
        /hållbar omställning/,
        /regional utveckling/,
        // Methods, processes and solutions produced by the project
        /utvecklad(e)? metod(er)?|developed methods?/,
        /utvecklat arbetssätt|developed working approaches?/,
        /utvecklad(e)? lösning(ar)?|developed solutions?/,
        /testad(e)? lösning(ar)?|tested solutions?/,
        /utvecklad(e)? process(er)?|developed processes?/,
        /testad(e)? process(er)?|tested processes?/,
        /utvecklad(e)? teknik|developed technolog(y|ies)/,
        /tillämpningar|applications?/,

        // Products, models, resources and tools
        /utvecklad(e)? produkt(er)?|developed products?/,
        /utvecklad(e)? modell(er)?|developed models?/,
        /utvecklad(e)? resurs(er)?|developed resources?/,
        /utvecklat verktyg|developed tools?/,
        /utvecklad affärsmodell|developed business models?/,
        /nya produkter|new products?/,

        // Pilots and practical results
        /genomförd(e)? pilot(er)?|completed pilots?/,
        /pilotprojekt|pilot projects?/,
        /testbädd|test[- ]?beds?/,

        // Collaboration and structures established by the project
        /etablerat nätverk|established networks?/,
        /utvecklat nätverk|developed networks?/,
        /etablerat samarbete|established collaborations?/,
        /utvecklat samarbete|developed collaborations?/,
        /utvecklad(e)? värdekedja|developed value chains?/,

        // Plans and documents produced as project outputs
        /policyunderlag|policy documents?/,
        /beslutsunderlag|decision support/,
        /handlingsplan|action plans?/,
        /resultatindikator(er)?|result indicators?/,
        /mätbara resultat|measurable results?/,

        // Goals and ambitions
        /^mål(en|et)?$/,
        /målsättning|objectives?/,
        /övergripande mål/,
        /gemensamma mål/,
        /projektmål/,
        /effektmål/,
        /resultatmål/,
        /delmål/,
        /långsiktiga mål/,
        /kortsiktiga mål/,
        /ambition/,
        /vision/,
        /målbild/,
        /önskat läge/,
        /önskat resultat/,
        /förväntat resultat/,
        /förväntade effekter/,

        // Results and outcomes
        /^resultat(et|en)?$/,
        /projektresultat/,
        /uppnådda resultat/,
        /lovande resultat/,
        /måluppfyllelse/,
        /resultatuppfyllelse/,
        /resultatindikator/,
        /effektindikator/,
        /mätbara resultat/,
        /\boutcomes?\b/,
        /\bresults?\b/,

        // Effects and impact
        /^effekt(er|en|erna)?$/,
        /ekonomiska effekter/,
        /miljömässiga effekter/,
        /sociala effekter/,
        /positiva effekter/,
        /negativa effekter/,
        /långsiktiga effekter/,
        /kortsiktiga effekter/,
        /samhällseffekter/,
        /synergieffekt/,
        /följdeffekt/,
        /spridningseffekt/,
        /effektkedja/,
        /effektmätning/,
        /samhällsnytta/,
        /miljönytta/,
        /klimatnytta/,
        /mervärde/,
        /värdeskapande/,
        /impact assessment/,
        /^impact$/,

        // Potential and opportunities
        /^potential(en)?$/,
        /utvecklingspotential/,
        /förbättringspotential/,
        /innovationspotential/,
        /besparingspotential/,
        /utvecklingsmöjlighet/,
        /förbättringsmöjlighet/,
        /^möjlighet(er|en|erna)?$/,
        /framgångsfaktor/,
        /positiv utveckling/,

        // Challenges, risks and barriers
        /^utmaning(ar|en|arna)?$/,
        /största utmaning/,
        /^hinder$/,
        /strukturella hinder/,
        /strukturer hinder/,
        /utvecklingshinder/,
        /målkonflikt/,
        /intressekonflikt/,
        /^risk(er|en|erna)?$/,
        /riskfaktor/,
        /begränsning/,
        /flaskhals/,

        // Needs and enabling conditions
        /^behov(et|en)?$/,
        /^drivkraft(er|en|erna)?$/,
        /^förutsättning(ar|en|arna)?$/,
        /^styrk(a|or|an|orna)$/,
        /största styrka/,
        /utvecklingsbehov/,
        /förbättringsbehov/,
        /kompetensbehov/,
        /identifierade behov/,

        // Strategic direction
        /regional inriktning/,
        /global inriktning/,
        /strategisk inriktning/,
        /framtida inriktning/,
        /prioriterade områden/,
        /utvecklingsområden/,
        /strategiska prioriteringar/,
        /framtidsvision/,
        /framtidsscenario/,
          // Changes in knowledge, skills and capacity
        /ökad kunskap|öka kunskapen|increased knowledge/,
        /ökad kompetens|increased competence/,
        /ökad kapacitet|increased capacity/,
        /stärkt förmåga|strengthened capacity/,

        // Changes in behaviour, practice and attitudes
        /förändrat beteende|changed behavio(u)r/,
        /förändrat arbetssätt|changed working practices/,
        /förändrade attityder|changed attitudes/,
        /förändrade normer|changed norms/,
        /förändrad efterfrågan|changed demand/,

        // Continued collaboration and participation
        /nytt samarbete|new collaboration/,
        /fortsatt samarbete|continued collaboration/,
        /stärkt nätverk|strengthened network/,
        /ökad delaktighet|increased participation/,
        /spridning till fler aktörer|spread to more stakeholders/,
        /spridning till fler platser|spread to more locations/,

        // Organisational, strategic and policy changes
        /organisatorisk förändring|organi[sz]ational change/,
        /strategisk förändring|strategic change/,
        /policyförändring|policy change/,

        // Measurable economic, social and environmental effects
        /stärkt konkurrenskraft|strengthened competitiveness/,
        /stärkt internationaliseringsförmåga/,
        /ökat företagsanvändande/,
        /minskat klimatavtryck|reduced climate footprint/,
        /minskat fotavtryck|reduced footprint/,
        /ökad effektivitet|increased efficiency/,
        /förbättrad produktivitet|improved productivity/,
        /ökad tillgång|increased access/,
        /ökad självförsörjning|increased self[- ]sufficiency/,
        /hållbar omställning|sustainable transition/,
        /regional utveckling|regional development/,
        /ekonomiska effekter|economic impacts?/,
        /miljömässiga effekter|environmental impacts?/,
        /sociala effekter|social impacts?/,
        /samhällseffekter|societal impacts?/,
        /synergieffekter|synerg(y|ies) effects?/,
        /spridningseffekter|spillover effects?/,
        /samhällsnytta|societal benefit/,
        /miljönytta|environmental benefit/,
        /klimatnytta|climate benefit/,
        /värdeskapande|value creation/,
        /mervärde|added value/,
        /indirekta effekter|indirect impacts?/,
        /positiv påverkan|positive impact/,
        /negativ påverkan|negative impact/
    ]
},
// -------------------- ------------------------ ------------------------ --------kunskap
  competencies: {
    color: "var(--color-category-competencies)",
    textColor: "white",
    label: "Kunskap och kompetens",
    patterns: [
        // Knowledge and understanding
        /kunskap|knowledge/,
        /avfallshantering|waste management/,
        /upphandlingskrav/,
        /cirkulärt byggande|circular construction/,

        // Competence and professional expertise
        /kompetens|competenc(e|y|ies)/,
        /expertis|expertise/,
 // Organisational, strategic and policy changes
        /organisatorisk förändring|organi[sz]ational change/,
        /strategisk förändring|strategic change/,
        /policyförändring|policy change/,
        // Practical and professional experience
        /erfarenhet|experience/,

        // Learning and knowledge exchange
        /lärande|learning/,
        /forskning|\bresearch\b/,
        // Research and expertise
        /forskning|research/,
        /lärdom(ar|en|arna)?/,
        /\blessons learned\b/,
        /social geografi|social geography/,
        /kandidatexamen|bachelor.s degree/,
        /politices kandidatexamen/,
        /samhällsvetenskap|social science/,

        // Competencies and experience from the information model
        /projektledning|project management/,
        /cirkulär upphandling|circular procurement/,
        /innovationsupphandling|innovation procurement/,
        /marknadsdialog|market dialogue/,
        /behovskartläggning|needs assessment/,
        /beteendeförändring|behavio(u)ral change/,
        /livsmedelsberedskap|food preparedness/,
        /klimatanpassning|climate adaptation/,
        /nätverksbyggande|network building/,
        /samverkan med kommun(er)?|collaboration with municipalities/,
        /arbete med primärproducent(er)?|working with primary producers/,
        /testbäddsarbete|testbed work/,
        /policyutveckling|policy development/,
        /affärsmodellsutveckling|business model development/,
        /projektledning|project management/,
        /cirkulär upphandling|circular procurement/,
        /innovationsupphandling|innovation procurement/,
        /marknadsdialog|market dialogue/,
        /behovskartläggning|needs assessment/,
        /beteendeförändring|behavio(u)ral change/,
        /livsmedelsberedskap|food preparedness/,
        /klimatanpassning|climate adaptation/,
        /nätverksbyggande|network building/,
        /samverkan med kommun(er)?|collaboration with municipalities/,
        /samverkan|collaboration/,
        /arbete med primärproducent(er)?|working with primary producers/,
        /testbäddsarbete|testbed work|testbed/,
        /policyutveckling|policy development/,
        /affärsmodellsutveckling|business model development/,
        /innovationsbevakning|innovation scanning/,

        // Kompetensområden från infomodellen
        /projektledning|project management/,
        /cirkulär upphandling|circular procurement/,
        /innovationsupphandling|innovation procurement/,
        /marknadsdialog|market dialogue/,
        /behovskartläggning|needs assessment|needs mapping/,
        /beteendeförändring|behavioural change|behavioral change/,
        /livsmedelsberedskap|food preparedness/,
        /klimatanpassning|climate adaptation/,
        /nätverksbyggande|network building/,
        /samverkan med kommun(er)?|collaboration with municipalities/,
        /arbete med primärproducenter|working with primary producers/,
        /testbäddsarbete|testbed work/,
        /policyutveckling|policy development/,
        /affärsmodellsutveckling|business model development/,
         /naturvärdesinventering|naturvärdesbedömning/,
           /naturrestaurering|nature restoration/,

        // Kompetensrelaterade termer från CSV:n
        /innovation procurement/,
        /cirkulära affärsmodeller|circular business models?/,
        /kunskapsspridning|knowledge sharing/,
            ],

    exclusions: [
        // Knowledge centres and organisations
        /kunskapscenter/,
        /kompetenscentrum/,

        // Educational activities and reusable resources
        /kunskapsserie/,
        /kunskapspaket/,

        // Lack of knowledge
        /okunskap/,

    ]
},

// ---------------------------------------- -------- projekt 
projects: {
    color: "var(--color-category-projects)",
    textColor: "black",
    label: "Projekt",
    patterns: [
        /backcasting|barnkonventi|betenergi|bisam|brinc|bästa måltiden/,
        /care - myllret|circula|circular builders|cirkulära affärssteg|cirkulära skåne/,
        /clean tech tipp|climate emotion toolkit|databaserad energistyrning|demokrati/,
        /det goda livet|econut|ekoguide|ekoplankompassen|etikseminarium|fojab/,
        /folkets hus|goda lokala förädlingskedjor|goda lokala livsmedelssamarbeten/,
        /gröna gårdar|gröna kulturarvet|handlingsplan för cirkulär ekonomi/,
        /integration och natur|international.*school of lund|johannesburg/,
        /kemikaliekartläggning|klimatvardag|kom-i-fårm|milou|mkb\+hsb|municomps/,
        /natur i staden|naturvårdssatsningen|nuts|nvv_plastansökan|nya matvägar/,
        /ofrivillig ensamhet|odling med biokol|policylabb|preplliance|primärproduktionens svinn/,
        /procura|rädda maten|reels för klimatoro|rådrum|rätt till idrott/,
        /samarbete mellan lokala producenter|scope|see learning|sheep|slfss|stem/,
        /testbädd för kommunala skolmåltider|texfill|tobacco endgame|truefoods/,
        /verkstad agenda 2030|ystadmodellen|äldre vattenkartor|översta steget/,
        /backcasting.*transportsystem|flssb.*south baltic|föreläsning.*latin/,
        /minskat avfa.*ht|region skån.*sbidrag|shk.*nyanlända/,
        /skogsstyre.*ande skog|utbildnings.*nlända malmö/,
        // projects
        /cleantech tipp/,
/goda lokala/,
        // sustainableDevelopment
        /\bcleantech\b/,
        /miljöteknik|clean technology/,
 /god granne/,
        // methods
        /cleaner production/,
        /\bsbes\b/,
        /cres sjöbo/,
        /consolidated project/,
        /regular project/,
        /seed money project/,
        /terra[- ]?pi/,
        /klimatkraft/,
        /fojabs/,
        /fojab/,
        /scopescope/,
        /databaserad energistyrning(?: i offentliga byggnader)?/,
        /databaseret energistyring(?: i offentlige bygninger)?/,

        // Full project names and title variants
        /nötodling för utveckling av ett tryggt och grönt skåne/,
        /samverkan för cirkulära processer och ekonomi/,
        /trygga och hållbara idrottsresor/,
        /\bcosme\b/,
        /prepalliance/,
        /\btillh[åäa]ll\b/,
        /truefoods/,
        /texfill/,
        /\bbrinc\b/,
        /circular builders/,
        /cirkulära skåne/,
        /cirkulära affärssteg/,
        /econut/,
        /ekoplankompassen/,
        /ekoguide/,
        /\bmilou\b/,
        /\bflssb\b|new local food supply/,
        /goda lokala livsmedelssamarbeten/,
        /gröna gården/,
        /gröna kulturarvet/,
        /handlingsplan för cirkulär ekonomi i skåne/,
        /klimatvardag/,
        /natur i staden/,
        /\bnuts\b/,
        /nya matvägar/,
        /odling med biokol på ärtholmen/,
        /översta steget/,
        /policylabb för klimatanpassning/,
        /primärproduktionens svinn/,
        /rådrum/,
        /\bscope\b/,
        /\bsheep\b/,
        /skane[- ]mats|skåne[- ]mats/,
        /skånsk livskraft|skänsk livskraft/,
        /små företag och hållbar utveckling/,
        /testbädd för kommunala skolmåltider/,
        /samarbete mellan lokala producenter och kök/,
        /tiktok för klimatoro/,
        /reels för klimatoro/,
        /climate emotion toolkit|clemto/,
        /det goda livet sofielund/,
        /ystadmodellen/,
        /rätt till idrott/,
        /bästa måltiden/,
        /ofrivillig ensamhet/,
        /hm\s?skåne|hållbar mobilitet skåne/,
        /forum för fler bilpooler i skåne/,
        /tema klimat/,
        /naturvårdsnätverk i skåne/,
        /det goda livet sofielund/,
        /goda livet/,
        /livet sofielund/,
        /case sofielund/,
        // Named initiatives
        /bekämpa klimatoro/,
        /livet ludvigsborg|ludvigsborgsprojektet/,
        /ungklimatkraft/,
        /malmö garden/,


    ]
},


 // ---------------------------------------- ----nätverk
networks: {
    color: "var(--color-category-networks)",
    textColor: "black",
    label: "Nätverk",
    patterns: [
                /cradlenet syd/,
        /csr skåne/,
        /förebyggande av avfall/,
        /hållbar människa/,
        /natur i samhällsplaneringen/,
        /rädda maten/,
        /skog, jordbruk och vatten/,
        /upphandlingserfarenheter skåne/,
        /bygg och förvalta/,
        /gröna kulturarvet/,
        /internationella gruppen/,
        /miljömålsgruppen/,
        /social hållbarhet/,
        /våtmarker/,
        /gbis|geografiskt beställarnätverk för innovationsupphandling/,
        /nätverket idéburen sektor skåne/,
        // Clusters and cross-border collaboration
        /\bkluster\b|\bclusters?\b/,
        /klustersamverkan|cluster cooperation/,
        /through clusters/,
        /innovation through clusters/,
        /cross[- ]border cooperation|gränsöverskridande samarbete/,
        /cross[- ]border innovation|gränsöverskridande innovation/,
        /gränsöverskridande samverkan/,
        /business hub/,
        /innovationshub|innovation hub/,
        /företagsnätverk|business networks?/,
        /future partnership/,

        // Active networks
        /cradlenet(?: syd)?/,
        /csr skåne/,
        /förebyggande av avfall/,
        /hållbar människa/,
        /natur i samhällsplaneringen/,
        /rädda maten/,
        /skog,? jordbruk och vatten/,
        /upphandlingserfarenheter skåne/,
        /rhu[- ]nätverk/,
        /naturvård(s)? (i )?skåne/,
        /naturvårdsnätverk/,

        // Former networks
        /bygg och förvalta/,
        /nätverket[: ]+demokrati|^demokrati$/,
        /det gröna kulturarvet|gröna kulturarvets?/,
        /kommunalt miljömålsarbete/,
        /nätverket[: ]+kommunikation|^kommunikation$/,
        /lokalt miljömålsarbete/,
        /nätverket (om|för) matfrågor|matfrågenätverket/,
        /nätverket[: ]+social hållbarhet|^social hållbarhet$/,

        // Other network names found in the documents
        /bärkraft\.ax/,

        // Network and membership terms
        /^(nätverk(et|en|ets)?|networks?)$/,
        /professionellt nätverk|professional networks?/,
        /samverkansforum/,
        /mobilitetsforum/,
        /regionalt centrum/,
        /european hub/,
        /innovationsnav/,
        /innovationsnätverk/
    ]
},

 

 // ---------------------------------------- --------- aktörer
targetGroups: {
    color: "var(--color-category-target-groups)",
    textColor: "black",
    label: "Aktörer och målgrupper",
    patterns: [
        /helge å model forest/,
        /högskolan kristianstad/,
        /lantbrukarnas riksförbund/,
        /livsmedelsakademin/,
        /lomma kommun/,
        /länsstyrelsen skåne/,
        /naturskyddsföreningen skåne/,
        /skånes kärngårdsförening/,
        /va syd/,
                /offentliga organisationer/,
        /energimarknaden/,

        // Organizations and companies
        /nordiska ministerrådet/,
        /sparbanken/,
        /alf[d]?ex/,
        /altitude/,
        /barnfonden/,
        /\bbona\b/,
        /botildenborg/,
        /caldic/,
        /coompanion skåne/,
        /csr västsverige/,
        /ecophon/,
        /emc\s*-\s*energi- och miljöcentrum/,
        /energifabriken/,
        /ess group/,
        /faktum/,
        /folktandvården skåne/,
        /företagarna/,
        /haldex/,
        /hr björkmans entrémattor/,
        /höganäs/,
        /\bikea\b/,
        /lkf\s*-\s*lunds kommuns fastighets ab/,
        /malmö stad/,
        /media evolution/,
        /^mim$/,
        /ncsh\s*-\s*nordic center for sustainable healthcare/,
        /nordic waterproofing/,
        /order nordic/,
        /packbridge/,
        /procurator/,
        /skanska/,
        /social venture network/,
        /abintus consulting/,
        /mecén/,
        /ålstorp frukt och grönsaker/,
        /medborgarskolans skånedistrikt/,
        /miljöpartiet de gröna i skåne/,
        /arbetarnas bildningsförbund skåne|abf skåne/,
        /naturskyddsföreningen skåne/,
        /cir[e]?ko/,
        /pecan studio/,
        /cradlenet/,
        /den goda jorden/,
        /easysteps/,
        /ekoll ab/,
        /rankellfoto/,
        /planetpeople/,
        /fridhems folkhögskola/,
        /röstånga tillsammans/,
        /graphicview i see u/,
        /see learning sverige/,
        /hållbar idé/,
        /hållbart byggande i syd/,
        /sportfiskarna.*region syd/,
        /idéburen utveckling/,
        /stiftelsen skånska landskap/,
        /iu inrednings- och upphandlingsrådgivning ab/,
        /stiftelsen tem/,
        /studieförbundet vuxenskolan.*skånedistriktet/,
        /jämställd utveckling skåne/,
        /studiefrämjandet syd/,
        /svensk kolinlagring/,
        /kullens pistolskytteklubb/,
        /kvarnby folkhögskola/,
        /swideas/,
        /sydvatten ab/,
        /urbanisland/,
        /va syd/,
        /malmö food council/,
        /malmö universitet/,
        /marint kunskapscenter i malmö/,
        /marla miljödialog/,

        // Municipalities and public bodies
        /ängelholms kommun/,
        /åstorps kommun/,
        /osby kommun/,
        /bromölla kommun/,
        /östra göinge kommun/,
        /burlövs kommun/,
        /perstorps kommun/,
        /eslövs kommun/,
        /simrishamns kommun/,
        /hässleholms kommun/,
        /sjöbo kommun/,
        /skurups kommun/,
        /höganäs kommun/,
        /höörs kommun/,
        /staffanstorps kommun/,
        /kävlinge kommun/,
        /svalövs kommun/,
        /klippans kommun/,
        /svedala kommun/,
        /kristianstads kommun/,
        /landskrona kommun/,
        /trelleborgs kommun/,
        /ystads kommun/,
        /länsstyrelsen skåne/,
        /helsingborgs stad/,
/miljöavdelningen|miljöavdelning/,
/education sector/,
/scottish cities/,
/beverage sector/,
/manufacturing sectors?/,
/chalmers/,
/svenska bönder/,
/människohjälp/,
        /småföretag|small businesses/,
        /teknisk servicepersonal/,
        /företagslotsar/,
        /utställare|exhibitors/,
        /projektpartners/,
        /följarkommuner/,
        /rådgivare|advisors/,
        /äldreboenden/,
        /offentliga verksamheter/,
        /lokala företag/,
        /primärproducenter/,
        // Professional and administrative roles
        /landshövding/,
        /executive manager/,
        /\bmanagers?\b/,
        /bemyndigad företrädare/,
        /\bkock(ar|en|arna)?\b/,
        /renhållningsföretag/,
        /privata aktörer|private actors/,
        /marknadsaktörer|market actors/,
        // Organizations and institutions
        /almi invest/,
        /boverket/,
        /förenta nationerna|united nations/,
        /glasgow chamber of commerce/,
        /glasgow city council/,
        /amsterdam economic board/,
        /danmarks tekniske universitet/,
        /ecogain/,
        /rosengård fastigheter/,
        /gaia biomaterials/,
        /mistra rees/,
        /packbridge/,

        /public authorities|offentliga myndigheter/,
        /offentligrättsligt organ/,
        /skolbarn/,
        /restaurangelever/,
        /restaurangskolans elever/,
        /tävlingsdeltagare/,
        /\bcoach(er|en|erna)?\b/,
        // Professional roles
        /klimataktivist|climate activist/,
        /psykolog|psychologist/,
        /frisör|hairdresser/,
        /grundare|\bfounders?\b/,
        /driftchef/,
        /enhetschef/,
        /verksamhetschef/,
        /kökschef/,
        /verksamhetsutvecklare/,
        /förvaltningschef/,
        /logistiker/,

        // Public sector
        /offentlig sektor|public sector/,
        /^offentlig(a)?$/,

        // Participants and demographic groups
        /\byouths?\b/,
        /besökare|visitors?/,
        /frivillig(a)?|volunteers?/,
        /klimataktivist|climate activist/,
        /kontoansvarig|account manager/,
        /gruppledare|group leader/,
        /utvecklingsledare/,
        /\bcustomers?\b/,
        /\bkund(er|en|erna)?\b/,
        /kundsegment|customer segments/,
        /\bactors?\b/,
        /\baktör(er|erna|en)?\b/,
        /health care|healthcare/,
        /hälso- och sjukvård/,
        /kommundirektör/,
        /procurement broker/,
        /kommunekolog/,
        /naturvårdsaktör/,
        /naturvårdare/,
        /skogsentreprenör/,
        /naturvårdsentreprenör/,
        /markägare/,
        /studieförbund/,
        /idéburna organisationer/,
        /idéburna/,

        // Municipalities and public sector
        /\bkommun(er|erna|en)?s?\b|municipalit/,
        /pilotkommun/,
        /\bregion(er|erna|en)?s?\b/,
        /tjänsteperson|tjänstemän|tjänsteman|civil servant/,
        /politiker|politician/,
        /myndighet|public authority/,
        /offentlig verksamhet|public sector/,
        /jörgen örnling/,
        /\björgen\b/,
        /\börnling\b/,
        // Public authorities and organisations

        /länsstyrelse/,
        /stadskontor/,
        /anbudsgivare|tenderer/,
        // Public administration

        /stadsledningsförvaltning/,

        // Professional roles
        /teamchef|team leader/,
        /användare|\busers?\b/,

        // Companies and industry
        /\bföretag(et|en)?s?\b|\bcompanies\b|\bcompany\b/,
        /företagare|business owner/,
        /\bsmes?\b|small and medium-sized enterprises/,
        /entreprenör(?!skap)|entrepreneur(?!ship)/,
        /företagsfrämjare|business support organisation/,
        /leverantör|supplier/,
        /producent|producer/,

        // Agriculture and food production
        /odlare|grower|beekeeper/,
        /lantbrukare|jordbrukare|farmer/,
        /restaurang|restaurant/,
        /offentliga kök|public kitchen/,

        // Procurement and purchasing
        /upphandlare|procurement officer/,
        /inköpare|purchaser|buyer/,

        // Property owners and housing
        /fastighetsägare|property owner/,
        /hyresgäst|tenant/,

        // Civil society and associations
        /förening|association/,
        /volontär|volunteer/,

        // Residents and demographic groups
        /allmänhet|general public/,
        /konsument|consumer/,
        /\bbarn(en|ens|s)?\b|children/,
        /ungdom(ar|arna|en)?|young people|\byouth\b/,
        /hushåll|household/,
        /nyanlända|newly arrived/,

        // Education and research
        /lärare|teacher/,
        /pedagog(?!isk)|educator/,
        /\belev(er|erna|en|ens)?\b|pupil/,
        /student/,
        /\bskol(a|or|orna|an)\b|\bschools?\b/,
        /skolklass/,
        /förskola|preschool/,
        /universitet|university|universities/,
        /högskola/,
        /forskare|researcher/,

        // Professional groups
        /yrkesverksam|\bprofessionals?\b/,
        /hållbarhetsstrateg(?!i)/,
        /hållbarhetskonsult|sustainability consultant/,
        /samordnare|coordinator/,
        /miljöstrateg(?!i)/,
        /arkitekt(?!ur)|architect(?!ure)/,
        /rådgivare|advisors?|advisers?/,

        // Project roles
        /projektledare|project manager/,
        /projektägare|project owner/,
        /projektpartner|project partner/,
        /samarbetspartner|collaboration partner/,
        /finansiär|funder/,
        /koordinator(?!möte)|coordinator/,
        /kontaktperson|contact person/,
        /expert(er|erna|en)?\b/,

        // General stakeholder groups
        /\baktör(er|erna|en)?s?\b|stakeholder/,
        /\bdeltagare\b|\bparticipants?\b/,
        /målgrupp|target group|target audience/,
        /\borganisation(er|erna|en)?s?\b|\borgani[sz]ations?\b/,
        // Employment and demographic groups
        /arbetslös|unemployed/,
        /somalisk bakgrund/,

        // Professional roles
        /näringslivsansvarig/,
        /hållbarhetsansvarig/,
        /dietist|dietitian/,
        /\b kock(ar|en|arna)?\b/,
        /konsult|consultant/,
        /beställare/,

        // Healthcare and elderly care
        /äldreomsorg|elderly care/,
        // Foundations and organisational forms
        /stiftelse|foundation/,

        // Professional roles
        /måltidschef/,
        /verksamhetsledare/,
        /processledare/,
        // Demographic groups
        /\bunga\b/,
        /familj(er|en|erna)?/,
        /människor/,

        // Business and industry
        /näringsliv|business community/,
        /\bbutik(er|en|erna)?\b/,

        // Professional roles
        /kommunikatör|communications officer/,
        /kommunikationsstrateg/,
        /ordförande|chairperson/,
        /procurement brokers?/,
        /föredragshållare/,

        // Project stakeholders
        /\blead partner\b/,
        /managing authority/,
        /joint secretariat/,
        // Children and young people
        /\bunga\b/,
        /unga personer/,
        // Contractual roles
        /uppdragstagare|contractor/,
        /uppdragsgivare/,

        // General actor groups
        /\bperson(er|en|erna)?\b/,
        // Participants and representatives
        /anställd|employees?/,
        /samordnar|coordinators?/,
        /projektdeltagar|project participants?/,
        /representant|representatives?/,
        /åhörare/,
        /adjungerad/,

        // Project governance
        /planeringsgrupp/,
        /styrgrupp|steering group/,
        /\bparter\b/,
        /\btillfrågade\b/,
        /\byoung people\b/,
        /\byoung adults\b/,
        /^young$/,
        /^people$/,

        /lead beneficiary/,
        /beneficiar(y|ies)/,
        /bidragsmottagare/,
        /procuring authorit(y|ies)/,
        /contracting authorit(y|ies)/,
        /upphandlande myndighet/,
            ],

    exclusions: [
        // Administrative terminology
        /organisationsadress|organisations adress/,
        /organisations hemsida/,
        /leverantör adress/,
        /föreningsbidrag/,

        // Processes and abstract concepts
        /entreprenörskap|entrepreneurship/,
        /medborgarengagemang/,
        /hållbarhetsstrategi/,
        /miljöstrategisk/,
        /pedagogiska krav/,
        /studentkraft/,
        /arkitektur|architecture/,
        
        // Organization types from the information model
        /civilsamhällesorganisation(er)?|civil society organi[sz]ations?/,
        /offentlig(a)? organisation(er)?|public organi[sz]ations?/,
        /utbildningsorganisation(er)?|educational organi[sz]ations?/,
        /forskningsorganisation(er)?|research organi[sz]ations?/,

        // Target groups from the information model
        /beslutsfattare|decision[- ]makers?/,
        /invånare|residents?|inhabitants?/,
        /idrottsförening(ar|en|arna)?|sports clubs?/,
        /måltidspersonal|meal service staff|food service staff/,
        /storkök|institutional kitchens?/,
        /livsmedelsproducent(er)?|food producers?/,
        /förädlare|processors?/,
        /distributörer?|distributors?/,
        /fastighetsbolag|property companies?/,
        /civilsamhällesaktör(er)?|civil society actors?/,
        /lokalsamhälle(n)?|local communities/,
        /branschaktör(er)?|industry actors?/,
    ]
},
 // ---------------------------------------- ------personer 
persons: {
    color: "var(--color-category-persons)",
    textColor: "black",
    label: "Personer",
    patterns: [
        /jens almqvist/, /rustan nilsson/, /christine petersson/, /louise luttrén/,
        /simrishamn karolin/, /svedala gertie/, /bromölla ola/, /diana flyckt/,
        /\bflyckt\b/, /simon eisner/, /\beisner\b/, /anneli hulthén/,
        /\bhulthén\b/, /björn jacobsson/, /tom johansen/, /tommy lennartsson/,
        /anna westin/, /tomas ljung/, /fabian[. ]mebus/, /joakim[. ]seiler/,
        /anna[. ]jakobsson/, /johan[. ]bergkvist/, /line[. ]breian/, /andré strömqvist/,
        /jeanette olloh/, /\bolloh\b/, /ann murugan/, /\bmurugan\b/,
        /nina wolf/, /martin klövmark/, /jens/, /anna juhlin/,
        /frida juhlin/, /fanny juhlin/, /\bjuhlin\b/, /maja duveborn/,
        /linn marnfeldt/, /tilde järlesäter/, /jonna/, /nilsson/,
        /yvonne walter/, /agneta netzell/, /monika bengtsson/, /\balmqvist\b/,
        /\brustan\b/, /\bsalminen\b/, /håkan wendel/, /\bwendel\b/,
        /håkan lange/, /robin östlin/, /\böstlin\b/, /sofia ahlstedt/,
        /anna kjellman/, /kamil zajaczkowski|kamil zajączkowski/, /erica andrén/, /lisa pedersen/,
        /sabina/, /ohlsson/, /gothnier leander/, /frida gothnier/,
        /evalena blomqvist/, /\bgothnier\b/, /\bevalena\b/, /valgerdur björnsdottir/,
        /valgerdur lilja/, /\bbjörnsdottir\b/, /\bvalgerdur\b/, /meissner berg/,
        /\bmeissner\b/, /stefan/, /fredrik/, /alfredsson/,
        /sanna nielsen/, /gösta regnéll/, /\balexandra\b/, /\bmarie\b/,
        /per erik/, /erik österlund/, /\bper\b/, /\berik\b/,
        /\bösterlund\b/, /maria ahlm/, /emma börjesson/, /sven[- ]olof ryding/,
        /helena lensell/, /\bhelena\b/, /\blensell\b/, /nils bjelkegatan/,
        /helena nilsson/, /erica scott/, /anja ekstrand/, /anders göransson/,
        /åke persson/, /lennart jagemar/, /jenny thomé/, /\bjenny\b/,
        /\bthomé\b/, /\bthelander\b/, /\bboström\b/, /rikke bastholm/,
        /bastholm clausen/, /\brikke\b/, /\bbastholm\b/, /\bclausens?\b/,
        /martin bergdahl/, /lena eriksson/, /katarina pelin/, /kristian wennberg/,
        /per blomberg/, /mats petersson/, /maria stjerndahl/, /tove lineskär/,
        /\btove\b/, /\blineskär\b/, /\bsonia\b/,

        // Full names
        /jan jönsson/, /caroline düberg/, /magnus billqvist/, /stefan ohlsson/,
        /ebba trolle/, /camilla jönsson/, /tiberiu kadar/, /\btiberiu\b/,
        /\bkadar\b/, /hanna savola/, /\bhanna\b/, /\bsavola\b/,
        /eva waldemarsson/, /jörg brunet/, /anja björnberg/, /sophie nilsson/,
        /emmie mårtensson/, /eric jönsson/, /kerstin borggren/, /lars brander/,
        /maria ahlm/, /sven[- ]olof ryding/, /\bsven[- ]olof\b/, /\bryding\b/,
        /johanna andersson/, /\bjohanna\b/, /\bandersson\b/, /christina wikberger/,
        /\bchristina\b/, /\bwikberger\b/, /kustvall larsson/, /\bkustvall\b/,
        /\blarsson\b/, /anette johansson/, /\banette\b/, /\bjohansson\b/,
        /christina reje/, /karolina lisslö/, /\bkarolina\b/, /\blisslö\b/,
        /karin ahrné/, /\bkarin\b/, /\bahrné\b/, /jonas torsvall/,
        /\bjonas\b/, /\btorsvall\b/, /maria bergström/, /\bbergström\b/,
        /erik sjödin/, /\bsjödin\b/, /\breje\b/, /evelina johansson/,
        /\bevelina\b/, /virginia kustvall/, /virgina kustvall/, /\bvirginia\b/,
        /\bvirgina\b/, /åsa keane/, /\bs?åsa\b/, /\bkeane\b/,
        /ulrika stenkula/, /\bulrika\b/, /\bst enkula\b/, /mattias gustafsson/,
        /\bmattias\b/, /\bgustafsson\b/, /mattias olsson/, /\bolsson\b/,
        /\bcharlotte\b/, /åsa eriksson/, /\beriksson\b/, /sara borgström/,
        /\bsara\b/, /\bborgström\b/, /niklas zettergren/, /\bniklas\b/,
        /\bzettergren\b/, /linda scherdin/, /\blinda\b/, /\bscherdin\b/,
        /jan wijkmark/, /\bjan\b/, /\bwijkmark\b/, /annika kruuse/,
        /\bannika\b/, /\bkruuse\b/, /john nederstigt/, /\bjohn\b/,
        /\bnederstigt\b/, /ellen macarthur/, /\bellen\b/, /\bmacarthur\b/,
        /anders wijkman/, /\banders\b/, /\bwijkman\b/,

        // Additional name components from the attachments
        /\banna\b/, /\bcaroline\b/, /\bmats\b/, /\bmalin\b/, /\blina\b/,
        /\bhenrik\b/, /\bemma\b/, /\btobias\b/, /\bsimon\b/, /\bola\b/,
        /\bsandra\b/, /\bvanessa\b/, /\bsusanne\b/, /\burban\b/, /\bsean\b/,
        /\bbostroem\b/, /\blareke\b/, /\brosenblad\b/, /\bhåkansson\b/, /\bnorling\b/,
        /\bwiles\b/, /\bjohnsson\b/, /\bhadartz\b/, /\bstålmarck\b/, /\bandreasson\b/,
        /\bäckman\b/, /\bingers\b/, /\bjähnke\b/, /\bpetersson\b/, /\bpeterson\b/,
        /\bjansson\b/, /\bsköld\b/, /\bmelin\b/, /\bnordström\b/, /\bwesterberg\b/,
        /\bastner\b/, /\bkarem\b/, /\bthörn\b/, /\bflinck\b/, /\bansebo\b/,
        /\bbjörkqvist\b/, /\bhansson\b/, /\bdanielsson\b/, /\bwiidng\b/, /\bemanuelsson\b/,
        /\bcrawford\b/, /\bsmith\b/, /\bwinblad\b/, /\bwallertz\b/,

        // Additional full names from the attachments
        /marja boström/, /bostroem marja/, /mats winblad/, /winblad mats/,
        /mats larsson/, /anders lareke/, /erik rosenblad/, /erik zandersson/,
        /erik persson/, /malin håkansson/, /malin norling/, /lina wiles/,
        /lina hadartz/, /lena blomqvist/, /henrik johnsson/, /henrik smith/,
        /anna andreasson/, /anna bäckman/, /anna ingers/, /anna jähnke/,
        /tobias peterson/, /tobias petersson/, /tobias jansson/, /simon sköld/,
        /ola melin/, /sandra nordström/, /karin westerberg/, /vanessa andersson/,
        /emma stålmarck/, /marie wallertz/, /charlotte wiidng/, /sara astner/,
        /sara karem/, /sara thörn/, /eva rose/, /maria flinck/,
        /lena ansebo/, /lena björkqvist/, /jenny hansson/, /jonna persson/,
        /anders persson/, /anders danielsson/, /susanne johansson/,
        /urban emanuelsson/, /sean crawford/,

        // Distinctive surnames
        /\bdüberg\b/, /\bbillqvist\b/, /\bwaldemarsson\b/, /\bbjörnberg\b/,
        /\bbrunet\b/, /björnberg ekstrand/, /paul eric/, /\bcamilla\b/,
        /\bjönsson\b/, /\bmaria\b/, /\bahlm\b/, /\bebba\b/,
        /\bnils\b/, /\beva\b/, /\björg\b/, /\blena\b/,

        // Additional identified persons
        /caroline bjurman/, /bjurman holgersson/, /susanne dahlberg/, /frida hylander/,
        /iman ahmad/, /elin hasselberg/, /anneli hulthén/, /lina svensberg/,
        /elin bergman/, /caroline lindö/, /nyman lindö/, /edith salminen/,
        /valgerdur lilja/, /lilja björnsdottir/, /emma ljungberg/, /\bmarja\b/,
        /johan niss/, /gudrun berlin/, /lisa dahlman/, /\bdahlman\b/,
        /\bedith\b/, /ben jorgensen|ben jørgensen/, /teuta cakolli/, /\bcakolli\b/,
        /\bteuta\b/, /greta hjortzberg/, /henrik nilsson/, /stefan gössling/,
        /magnus fahl/, /patrik lindblom/, /kristina christensson/, /lars brümmer/,
        /malin rizell/, /roland nilsson/, /britt carlsson[- ]green/, /magdalena nilsson/,
        /thomas erlandson/, /stefan malmberg/, /jerker bjurnemark/, /\bpivén\b/,
        /\bhjortzberg\b/, /\bbjurnemark\b/, /\berlandson\b/, /\blindblom\b/,
        /\bgössling\b/, /joachim nilsson/, /miguel ugalde/, /anna kiefer/,
        /\bugalde\b/, /\bkiefer\b/
    ]
},
 // ------------------------------------------------------------PLATSER
locations: {
    color: "var(--color-category-locations)",
    textColor: "white",
    label: "Geografiska platser",

    patterns: [
                /lithuania|litauen/,
        /denmark|danmark/,
        /north yorkshire/,
        /lappland/,
        /north yorkshire/,
        /sofielund/,
        /köpenhamn|copenhagen/,
        /european union|\beu\b/,
        /alba iulia/,
        /frederiksberg/,
        /sorø/,
        /bornholm/,
        /amsterdam/,
        /glasgow/,
        /scotland|skottland/,
        /oxford/,
        /västra götaland/,
        /hörby/,
        /höör/,
        /ängelholm/,
        /östra göinge/,
        /ludvigsborg/,
        /rosengård/,
        /\bdalarna\b/,
        /\buppland\b/,
        /\bsvedala\b/,
        /\bkina\b|\bchina\b/,
        /\bb elgien\b|\bbelgium\b/,
        /hovdala slott/,
        /katrinetorp landeri/,
        /torups slott/,
        /gunnebo slott/,
        /ledebursgatan/,
        /lomma/,
        /helsingborg/,
        /landskrona/,
        /ystad/,
        /trelleborg/,
        /osby/,
        /tomelilla/,
        /sjöbo/,
        /östersjön|baltic sea/,
        /\briga\b/,
        /gdansk|gdańsk/,
        /polen|poland/,
        /\blettland\b|latvia/,
        /göteborg|gothenburg/,
        /malmö/,
        /eslöv/,
        /sverige|sweden/,
        /skåne|skånsk/,
        /lund/,
        /lunds/,
        /stockholm/,
        /linköping/,
        /västra götaland/,
        /kristianstad/,
        /skandinavien|scandinavia/,
        /bruxelles|brussels|bryssel/,
        /hässleholm/,
        /skövde/,
        /grums/,
                /nordenskiöldsgatan/,
          /glasgow/,
        /uppsala/,
        /copenhagen airport|köpenhamns flygplats|kastrup/,
        /brabant/,
    ]
},
//-------------------------------------------------------------------------buzz
documentation: {
    color: "var(--color-category-documentation)",
    textColor: "white",
    label: "Dokumenttyper och rapporter",
    patterns: [
        // Reports
        /slutrapport|final reports?/,
        /delrapport|interim reports?/,
        /lägesrapport|progress reports?/,
        /årsrapport|annual reports?/,
        /konferensrapport|conference reports?/,
        /partner reports?/,
        /periodic reports?/,
        /model reports?/,
        /engagement reports?/,

        // Project applications and plans
        /projektansökan|project applications?/,
        /ansökningshandlingar|application documents?/,
        /projektbeskrivning|project descriptions?/,
        /projektplan|project plans?/,
        /uppdragsbeskrivning|assignment descriptions?/,

        // Evaluation and accounting documents
        /slututvärdering|final evaluations?/,
        /utvärderingsrapport|evaluation reports?/,
        /uppföljningsrapport|follow[- ]?up reports?/,
        /slutredovisning|final accounting/,
        /resultatredovisning|results? reporting/,
        /projektredovisning|project accounting/,
        /verksamhetsberättelse|annual activity reports?/,
        /resultatsammanställning|results? summaries/,
        /granskningsrapport|review reports?/,
        /ekonomisk rapport|financial reports?/,

        // Meeting and decision documents
        /mötesprotokoll|meeting minutes/,
        /minnesanteckningar?|meeting notes?/,
        /dagordning|agendas?/,
        /beslutsunderlag|decision documents?|decision support/,
        /beslutsprotokoll|decision minutes/,

        // Other formal documents and publications
        /white[- ]papers?/,
        /betänkanden?|official reports?/,
        /remissvar|consultation responses?/,
        /avsiktsförklaring|letters? of intent/,
        /\bintyg\b|certificates?/,
        /registreringsbevis|registration certificates?/
    ]
},

// F------------------------------------------ekok
finance: {
    color: "var(--color-category-finance)",
    textColor: "white",
    label: "Projektfinansiering och budget",
    patterns: [
        // Funding and financing
        /projektfinansiering|project financing/,
        /finansiering|financing|funding/,
        /extern finansiering|external funding/,
        /medfinansiering|co[- ]financing/,
        /finansieringsmodell|financing models?/,
        /finansieringsplan|financing plans?/,
        /finansiellt stöd|financial support/,
        /finansiella instrument|financial instruments?/,
        /gröna obligationer|green bonds/,
        /grön fond|green funds?/,
        /investeringsfond|investment funds?/,
        /såddfinansiering|seed funding/,
        /såddkapital|seed capital/,
        /strukturfonder|structural funds?/,
        /\bcosme\b/,
        /\b(eruf|erdf)\b/,
        /europeiska regionala utvecklingsfonden|european regional development fund/,

        // Grants and awarded funding
        /projektbidrag|project grants?/,
        /föreningsbidrag|association grants?/,
        /verksamhetsbidrag|operating grants?/,
        /statsbidrag|government grants?/,
        /offentliga bidrag|public grants?/,
        /privata bidrag|private grants?/,
        /bidragsbelopp|grant amounts?/,
        /bidragsansökan|grant applications?/,
        /grant agreements?/,
        /stödmottagare|grant recipients?/,
        /finansiär(er)?|funders?/,
        /medfinansiär(er)?|co[- ]?funders?/,
        /beviljat stöd|awarded funding/,
        /beviljade medel|awarded funds?/,
        /beviljat belopp|awarded amounts?/,
        /tilldelade medel|allocated funds?/,
        /disponibla medel|available funds?/,
        /sökt belopp|requested amounts?/,
        /totalt belopp|total amounts?/,

        // Project budgets and eligible costs
        /budgetering|budgeting/,
        /budgetuppföljning|budget monitoring/,
        /budgetfördelning|budget allocation/,
        /budgetavvikelse|budget variances?/,
        /stödberättigande kostnader|eligible costs?/,
        /direkta kostnader|direct costs?/,
        /indirekta kostnader|indirect costs?/,
        /kostnadsberäkning|cost estimations?/,
        /kostnadsfördelning|cost allocation/,
        /kostnadsstruktur|cost structures?/,
        /personalkostnader|personnel costs?/,
        /lönekostnader|salary costs?/,
        /lokalkostnader|premises costs?/,
        /driftkostnader|operating costs?/,
        /administrativa kostnader|administrative costs?/,
        /resekostnader|travel costs?|travel expenses?/,
        /traktamente|per diem/,
        /milersättning|mileage allowance/,
        /reseersättning|travel reimbursement/,
        /hotellkostnader|hotel costs?/,
        /overhead/,

        // Project time and financial follow-up
        /projektarbetstid|project working hours/,
        /summa arbetstid|total working hours/,
        /debiterbar tid|billable hours?/,
        /tidredovisning|time reporting/,
        /ekonomiskt utfall|financial outcome/,
        /ekonomisk uppföljning|financial monitoring/,
        /ekonomisk rapportering|financial reporting/,
        /finansiell rapport|financial reports?/,
        /finansiell analys|financial analysis/,
        /ekonomisk halvtidsredovisning/,
        /ekonomiska besparingar|cost savings?/
    ]
},

 // -------------------------------------------------------------orgs Organisation
organizations: {
    color: "var(--color-category-organizations)",
    textColor: "white",
    label: "Organisationer",
    patterns: [
        
        // Companies
        /\ballwin\b/,
        /\bfindus\b/,
        /\bsmartmat\b/,
        /\blogtrade\b/,
        /\bnsr\b/,
        /brödlabbet|brodlabbet/,

        // Public institutions and associations
        /svenska kyrkan/,
        /nordiskt genresurscenter/,
        /\bnordgen\b/,
        /riksantikvarieämbetet/,
        /raa\.se/,
        /luleås? tekniska/,
        /\bsensus\b/,
        /syd bic/,
        /\bacr\b/,

        // Cultural institutions
        /gunnebo slott|gunneboslott/,
        /hovdala slott/,
        /katrinetorp landeri/,
        /torups slott/,
        /\bhut\b/,
        /\bsysav\b/,
        /malmö restaurangskola/,
        /^spill$/,

        // Public authorities and institutions
        /vinnova/,
        /individuell människohjälp/,
        /energikontoret/,
        /akademiska hus/,
        /riga technical university/,
        /riga technical/,
        /\brtu iese\b/,
        /iuc syd/,

        // Companies
        /easystepsgo/,
        /big hair/,
        /hair mama/,
        /chic hair/,
        /hair lounge/,
        /damanco/,
        /frisyrmakarna/,
        /thorn lighting/,
        /\bosram\b/,
        /zumtobel/,
        /acceleravia/,

        // Funding programmes
        /south baltic programme/,
        /baltic programme/,
        /^meta$/,
        /kretseum/,
        /skatteverket/,
        /aktuellt? hållbarhet/,
        /folkets hus/,
        /svenska resegruppen/,
        /\bresegruppen\b/,
        // Companies
        /stena fastigheter|stenas fastigheter/,
        /\bstena\b/,
        /loop factory/,
        /\bswedese\b/,
        /erikshjälpen/,
        /\bgiab\b/,
        /giab consulting/,

        // Public authorities
        /lantmäteri(et|ets)/,
        
        // Public authorities and regional 
        /\bmsb\b/,
        /myndigheten för samhällsskydd och beredskap/,
        /utvecklingsnämnden/,
        /miljöförvaltningen/,
        /tillväxtverket/,
        /\bnuteks?\b/,
        /vägverket/,
        /banverket/,
        /region skåne/,
        /region halland/,
        /\bhalland\b/,
        /skånetrafiken/,
        /blekingetrafiken/,

        // Universities and research institutes
        /\bslu\b/,
        /sveriges lantbruksuniversitet/,
        /resilience cent(er|re)/,
        /scandinavian green/,
        /roof institute/,
        /\bsgri\b/,

        // International institutions and funding bodies
        /europeiska regionala/,
        /utvecklingsfonden/,
        /european regional development fund/,
        /\b(eruf|erdf)\b/,
        /miljövårdsfond/,
        /world bank|världsbanken/,
        /international monetary|monetary fund/,
        /ellen macarthur foundation/,

        // Companies and commercial brands
        /brussels airlines/,
        /\bsvea\b/,
        /\bvisma\b/,
        /clemondo/,
        /bee urban/,
        /bee connect/,
        /\bdaf\b/,
        /scania/,
        /mercedes[- ]benz/,
        /volvo/,
        /sparbanken syd/,
        /ekologigruppen/,
        /oncemore|once more/,
        /trivector/,

        // Other named orgaizations
        /färgfabriken/,
        /ängdala/,

        // Public authorities
        /naturvårdsverket/,
        /riksantikvarieämbetet/,
        /miljödepartementet/,
        /naturstyrelsen bornholm/,


        // International institutions
        /european union|europeiska unionen/,
        /european parliament|europaparlamentet/,
        /\boecd\b/,
        /interreg/,

        // Regional and local 
        /regionmuseet/,
        /lunds stift/,
        /bid malmö/,
        /bid sofielund/,
        /parkering malmö/,

        // Companies and other 
        /\bsysav\b/,
        /circle economy/,
        /lbs kreativa/,
        /\bsvt\b/,

        // Public institutions and authorities
        /regionmuseet/,
        /riksantikvarieämbetet/,
        /european union|europeiska unionen/,
        /\boecd\b/,

        // Companies and local 
        /\bsysav\b/,
        /bid malmö/,
        /bid sofielund/,
        /circle economy/,
        /riksdagen/,
        /\be[.]on\b/,
        /miløre centres/,
        /rossby cent(re|er)/,
        /kairos future/,
        /sånnaskolan/,
        /europeiska kommissionen|european commission/,

        // Municipal authorities
        /\bmalmö kommun\b/,
        /\blunds kommun\b/,
        /\bkristianstad kommun\b/,
        /\tomelilla kommun\b/,
        /\bsilale municipality\b/,

        // Universities and public authorities
        /göteborgs universitet/,
        /lunds universitet/,
        /polismyndigheten/,
        /boverket/,

        // Companies, associations and other organizations
        /fritidsbanken/,
        /fastighetsägarna sofielund/,
        /fastighetsägareföreningen sofielund/,
        /lunds stift/,
        /svenska flaggan[- ]föreningen/,
    ]
},


    other: {
        color: "var(--color-category-other)",
        textColor: "black",
        label: "Övriga taggar",
        patterns: []
    }
};

/**
 * Prepares a keyword for consistent comparison with category patterns.
 *
 * Normalization makes small differences in formatting less likely to affect
 * matching. For example, it makes letter case consistent, replaces en and em
 * dashes with a regular hyphen, and reduces repeated whitespace to one space.
 *
 * @param {string} keyword - A keyword extracted from a document.
 * @returns {string} The normalized keyword.
 */
function normalizeKeyword(keyword) {
    return String(keyword ?? "")
        .normalize("NFC")              // Use a consistent Unicode form for accented characters.
        .toLowerCase()                 // Make matching case-insensitive.
        .trim()                        // Remove whitespace at the beginning and end.
        .replace(/[–—]/g, "-")         // Treat en and em dashes like regular hyphens.
        .replace(/\s+/g, " ");         // Replace runs of whitespace with a single space.
}


/**
 * Finds every category whose patterns match a keyword.
 *
 * A keyword can match more than one category. The "other" category is not
 * checked here; it is returned only when no other category matches.
 *
 * A category can also define exclusion patterns. If an exclusion matches,
 * that category is not returned, even if one of its regular patterns matches.
 *
 * @param {string} keyword - A keyword extracted from a document.
 * @returns {string[]} The identifiers of all matching categories, or ["other"]
 *                     when no category matches.
 */
export function classifyKeyword(keyword) {
    // Normalize the input once so every category checks the same text.
    const normalized = normalizeKeyword(keyword);

    // Check each category configuration in keywordCategories.
    const categories = Object.entries(keywordCategories)
        .filter(([category, config]) => {
            // "other" is a fallback category, so it must not match directly.
            if (category === "other") {
                return false;
            }

            // A category matches when at least one of its patterns matches
            // the normalized keyword.
            const matches = config.patterns.some(pattern =>
                pattern.test(normalized)
            );

            // Exclusions prevent known false positives. The exclusions
            // property is optional, so use an empty list when it is missing.
            const excluded = (config.exclusions ?? []).some(pattern =>
                pattern.test(normalized)
            );

            // Keep the category only if it matches and is not excluded.
            return matches && !excluded;
        })
        // Keep only the category identifier, not its configuration object.
        .map(([category]) => category);

    // Return every matching category. If there were no matches, use "other".
    return categories.length > 0 ? categories : ["other"];
}