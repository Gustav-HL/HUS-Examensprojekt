/**
 * Keyword categories based on HUT's taxonomy.
 *
 * grammatical variations and Swedish and English equivalents.
 */
export const keywordCategories = {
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
/målgruppsengagemang|audience engagement/,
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
        /marknadsanalys|market analysis/,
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

        // Collaboration and networking
        /samverkan|collaboration/,
        /samarbet(e|en|et|ets)\b|cooperation/,
        /referensgruppsarbete/,
        /innovationssamarbete/,
        /hyrmodell|rental model/,

        // Dialogue and market engagement
        /marknadsdialog|market dialogue/,
        /aktörsdialog|stakeholder dialogue/,
        /miljödialog/,
        /marknadskonsultation|market consultation/,
        /marknadsundersökning|market research/,
        /marknadsanalys|market analysis/,

        // Research and data collection methods
        /intervjumetod|interview method/,
        /kartläggning|mapping/,

        // Environmental and sustainability analysis
        /spendanalys/,
        /miljöbedömning|environmental assessment/,
        /livscykelanalys|life[- ]cycle assessment|\blca\b/,
        /flödesanalys|flow analysis/,
        /väsentlighetsanalys|materiality assessment/,

        // Innovation and design approaches
        /policylabb|policy lab/,
        /cirkulär design|circular design/,
        /industriell symbios|industrial symbiosis/,

        // Behavioural approaches
        /beteendeförändring|behaviou?r change/,
        /beteendemodell|behaviou?ral model/,

        // Procurement approaches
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
  // --------------------------------------------------------------------livsmedel
food: {
    color: "var(--color-category-food)",
    textColor: "black",
    label: "Livsmedel",
    patterns: [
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
        /\bmat(en|ens)?\b/,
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
        /\b kock(ar|en|arna)?\b/,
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

  // -------------------------------------------------------------------- ekosystem
ecosystems: {
    color: "var(--color-category-ecosystems)",
    textColor: "black",
    label: "Ekosystem",
    patterns: [
/^mångfald(en)?$/,
// Ecological compensation
/ekologisk kompensa/,
/frivillig ekologisk kompensation/,
/kompensationsåtgärd/,
/kompensationsområde/,

// Vegetation and maintenance
/\bgräs(et)?\b/,
/gräsklippning|klipper gräs/,
/rotskott/,
/bevattningssystem|irrigation system/,

// Coastal ecosystems
/beach wrack|strandvall|tångvall/,
/coastal bioresources/,
/coastal biomass/,
/coastal management|kustförvaltning/,
/dune stabilis(er|ation)/,
/sanddyn|sand dunes?/,
/mussels? shells?|musselskal/,
/soil amendment|jordförbättring/,
/\bbiomass(a)?\b/,
/\bsoil\b/,
/\bnutrients?\b/,
/näringsämne/,
/kustmiljö|coastal environment/,
/ekologisk mångfald|ecological diversity/,
/biologisk variation/,
        // Ecosystems and biodiversity
        /ekosystem|ecosystem/,
        /biologisk(a)? mångfald(en)?|biodiversity/,
        /ekologisk hållbarhet|ecological sustainability/,
        /natural capital|naturkapital/,
        /increase diversity/,
        /grönområde|green space/,
        /vilda bin|wild bees/,
        // Species and wildlife
        /(?:^|\s)art(er|erna|en|ens|ernas)?(?=\s|$)/,
        /rödlistad|red[- ]listed/,
        /hotade arter|threatened species/,
        /invasiva arter|invasive species/,

        // Pollination and pollinators
        /pollinatör|pollinator/,
        /pollinering|pollination/,
        /\bbi(et|ets|n|na|nas)?\b|\bbees?\b/,
        /biodling|beekeeping/,
        /biodlare|beekeeper/,
        /huml[ao]|humlebo|humledrottning|bumblebee/,
        /fjäril|butterfl(y|ies)/,
        /insekt|insect/,
        /blommor|flowers?/,

        // Habitats and natural environments
        /livsmiljö|\bhabitats?\b/,
        /trädbärande miljö/,
        /död ved|dead wood/,
        /tätortsnära natur/,
        /marina miljö|marine environment/,
        /limniska miljö|freshwater environment/,
        /våtmark|wetland/,

        // Vegetation and forestry
        /\bträd(en|ens|ets|et)?\b|\btrees?\b/,
        /buskar|shrubs/,
        /\bskog(en|ens|ar|arna)?\b|forest/,
        /skogsbruk|forestry/,

        // Urban ecology and green infrastructure
        /grön infrastruktur|green infrastructure/,
        /gröna gård/,
        /gröna tak|green roof/,

        // Cultivation
        /odling|cultivation/,
        /odlingssystem|cultivation system/,
        /odlingsyt/,
        /odlingssäsong/,

        // Soil health and ecological processes
        /biokol|biochar/,
        /markbördighet|soil fertility/,
        /kompostering|composting/,
        /näringskretslopp|nutrient cycling/,

        // Water ecosystems and management
        /vattenvård/,
        /vattendrag|watercourse/,
        /dikning|ditching/,
        /\bdike(n|t|na)?\b/,
        /övergödning|eutrophication/,
        /fiskevård/,

        // Nature conservation and landscape ecology
        /naturvård|nature conservation/,
        /naturskydd|nature protection/,
        /ekologisk kompensation|ecological compensation/,
        /landskap|landscape/,
        // Beekeeping and bee health
        /varroa/,
        /kvalster|mites?/,
        /bisamhäll|bee colon(y|ies)/,
        /bigård|apiar(y|ies)/,

        // Aquatic environments
        /\bfiske(t|ts)?\b|fishing/,
        /avlopp|wastewater/,
        /råvattenledning/,
        /vägtrumm/,
// Nature and natural heritage
/^(natur|naturen|nature)$/,
/biologiskt kulturarv|natural heritage/,

// Ecological environments
/naturmiljö/,
/naturresurs|natural resources/,
// Ecological infrastructure and conservation
/värdetrakt/,
/värdekärn/,
/grönt? kulturarv/,
/gröna kulturarv/,
/biologiskt kulturarv/,
/grön infrastruktur/,
/urbana miljöer|urban environments/,
    ],

    exclusions: [
        // Non-ecological ecosystems
        /innovation ecosystem|innovationsekosystem/,
        /digitalt ekosystem|digital ecosystem/,
        /affärsekosystem|business ecosystem/,

        // Organisations rather than ecological concepts
        /naturvårdsverket/,
        /naturskyddsförening/,
        /våtmarksstrateg/,
        /skogsstyrelsen/,
        /bee urban/,
        /bee connect/,

        // Unrelated terminology
        /växthuseffekten/,
        /växthusgaser/,
        /\bdecision trees?\b/,
        /\bfamily trees?\b/
    ]
},

  // ---------------------------------------...................Cirkus
circularity: {
    color: "var(--color-category-circularity)",
    textColor: "black",
    label: "Cirkularitet",
    patterns: [
/resterkocken/,
/matsvinnstävling/,
// Biological resources and material recovery
/beach wrack/,
/composted beach/,
/wrack biomass/,
/coastal biomass/,
/coastal bioresources/,
/biologiska restprodukter/,
/mussels? shells?|musselskal/,
/soil amendment|jordförbättring/,
/\bbiomass(a)?\b/,
        // Circular economy and transition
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
        // Reuse and recycling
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

        // Furniture and furnishings
        /möbel|möbler|furniture/,

        // Waste and waste prevention
        /avfall|waste/,
        /matsvinn/,

        // Resource efficiency
        /resurseffektiv|resource efficiency/,

        // Repair and product life extension
        /reparation|repair/,

        // Circular material substitution
        /ersätta fossilbaserad/,
        /texfill/,

        // Textiles and clothing
        /arbetskläder|workwear/,
        /kläd(er|erna|plagg|esplagg)/,
        /\bplagg(en|ets|et)?\b|garments?/,
        /textil|textile/,

        // Textile use, maintenance and functionality
        /tvätt|laundering/,
        /bekväm vardag/,
        /god passform|good fit/,
// Material recovery and resource utilisation
/värdefull(a)? råvar(a|or)/,
/saknar användning/,
/outnyttjade resurser|unused resources/,
/sekundära råvaror|secondary raw materials/,
/materialutnyttjande|material utilisation/,
/materialflöde|material flow/,

// Circular systems
/circle economy/,
/circle city/,
/kretslopp/,
/industriell symbios|industrial symbiosis/,

// Sustainable consumption
/hållbar konsumtion|sustainable consumption/,
/återanvändning/,
// Circular consumption and material flows
/kretslopp/,
/hållbar konsumtion|sustainable consumption/,
/återanvändning/,

// Chemicals and material safety
/giftfri|non-toxic/,
/sortera sopor/,
/sopsortering|waste sorting/,
/avfallssortering/,
/slösa papper/,
/pappersavfall|paper waste/,
// Material recovery and waste reduction
/valuable materials|värdefulla material/,
/material recovery|materialåtervinning/,
/take[- ]back/,
/throw away/,
/avoid buying/,
/reducing bulky|reduce bulky/,
/bulky waste|grovavfall/,

// Products and packaging
/\bdiapers?\b/,
/\bblöj(a|or|orna)\b/,
/\bbottles?\b/,
/återanvändbara förpackningar|reusable packaging/,
            ],

    exclusions: [
        /preparation/
    ]
},







  // ---------------------------------------...................- verktyg
resources: {
    color: "var(--color-category-resources)",
    textColor: "black",
    label: "Material och verktyg",
    patterns: [
// Practical and technical resources
/bevattningssystem|irrigation system/,
/belysningssystem|lighting system/,
/ljusstyrningssystem|lighting control system/,
/\bdator(er|en|erna)?\b|\bcomputers?\b/,

// Educational materials
/\brecept(et|en)?\b|\brecipes?\b/,
/arbetsplan|work plan/,
        // Reports and publications
        /rapport|report/,
        /publikation|publication/,
        /projektansökan/,
        /medfinansieringsintyg/,
        /finansieringsplan/,
        // Guides, manuals and instructions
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

        // Templates and checklists
        /checklista|checklist/,
        /\bmall(ar|en|arna|ens)?\b|template/,

        // Educational and communication materials
        /utbildningsmodul|training module/,
        /faktablad|fact sheet/,
        /broschyr|brochure/,
        /kommunikationsmaterial|communication material/,
        /kommunikativt material/,
        /affisch|\bposters?\b/,
        /illustration/,
        /bifogad pp-presentation/,
        /presentation fil/,

        // Practical tools and toolkits
        /verktyg|\btools?\b/,
        /toolkit|tool[- ]kit/,
        /excelfil/,

        // Plans and supporting documentation
        /handlingsplan|action plan/,
        /beställningsunderlag/,
        /upphandlingsunderlag|procurement document/,
        /förfrågningsunderlag|tender document/,
        /ffu underlag/,
        /samverkansavtal|collaboration agreement/,
        /styrdokument/,
        /arbetsdokument/,
        /teknisk dokumentation|technical documentation/,

        // Knowledge repositories and reusable examples
        /databas(?!erad|eret)|database/,
        /goda exempel|best practices/,

        // Maps and geographical information resources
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
        // Project planning and documentation
        /projektplan|project plan/,

        // Agreements and contractual documentation
        /avtalsvillkor|contract terms/,
        /avtalets omfattning/,
        /konsultavtal|consultancy agreement/,
        /exempelsamling/,
        /goda lokala exempel/,
// Applications and agreements
/^ansökan$/,
/application form/,
/grant agreement/,
/allmänna villkor|general terms/,
/\bagreements?\b/,
/\bbilag(a|an|or|orna)\b|\bannex(es)?\b/,

// Project documentation
/projektinformation|project information/,
/programme documents/,
/projektvillkor/,
/project outputs?/,
/\ bdeliverables?\b/,

// Digital communication tools
/ads manager/,
/meta business suite/,
/meta företagsportfölj/,
/företagsportfölj/,
/kontohantering|account management/,

// Communication materials
/korta filmer|kortfilmer?/,
/\ bvideor?\b|\bvideos?\b/,
/kommunikationsplan/,
/white papers?/,

// Environmental documentation
/klimatprotokoll/,

// Academic publications
/academic papers?/,
/research papers?/,
/conference papers?/,
/white papers?/,

// Geographical information
/kartskikt/,
/gis[- ]skikt/,
// Audiovisual materials
/\bfilm(er|en|erna|ens)?\b/,

// Agreements and contractual documentation
/samarbetsavtal|cooperation agreement/,
/uppdragsavtal|assignment agreement/,
/\bdiagram(met)?\b/,
/\bcharts?\b/,
    ],

    exclusions: [
        // Reporting activities rather than reports
        /rapportering|reporting/,
        /rapportera/,

        // Unrelated uses of resource terminology
        /interimsposter/,
        /databaserad energistyrning/,
        /databaseret energistyring/
    ]
},
 // ----------------------------------------------------------hålls hålla Hållbar utveckling
sustainableDevelopment: {
    color: "var(--color-category-sustainability)",
    textColor: "black",
    label: "Hållbar utveckling",
    patterns: [
/sociala effekter|social effects?/,
/miljömässiga effekter|environmental effects?/,
/synergieffekt/,
/målkonflikt/,
// Sustainability reporting and governance
/\bcsrd\b/,
/hållbarhetsrapportering|sustainability reporting/,
/hållbarhetsarbete/,
/hållbarhetsredovisning/,
/dubbel väsentlighet|double materiality/,
/väsentlighetsbedömning|materiality assessment/,
/^väsentlighet$/,

// Sustainable economic development
/ren tillväxt|clean growth/,
/miljöanpassad/,
/grön tillväxt|green growth/,

// Social sustainability
/psykiskt välbefinnande/,
/\bemotions?\b/,
/social inkludering|social inclusion/,
// Mental health and well-being
/psykisk hälsa|mental health/,
/psykiskt välbefinnande|mental well[- ]being/,
/emotionellt välbefinnande|emotional well[- ]being/,
/svåra känslor|difficult emotions/,
/känslohantering|emotion regulation/,
/\bkänslor\b/,
/\bkänsla(n|ns)?\b/,
/ångest|anxiety/,
/återhämtning|recovery/,
/ensamhet|loneliness/,
/^ensam$/,
/inre röst|inner voice/,
        // General sustainability
        /hållbar utveckling|sustainable development/,
        /miljömål|environmental goals/,
        /miljöarbete/,
        /miljöpåverkan|environmental impact/,

        // Preparedness and resilience
        /beredskap|preparedness/,
        /samhällskris/,
        /krishantering|crisis management/,
        /resiliens|resilience/,

        // Social sustainability and quality of life
        /sociala utmaningar|social challenges/,
        /hållbar livsstil|sustainable lifestyle/,
        /livskvalitet|quality of life/,
        /gott liv/,
        /godare liv/,
        /människors hälsa|human health/,

        // Working conditions
        /låga löner|low wages/,
        /långa arbetsdagar|long working hours/,
        /barnarbete|child labou?r/,
        /arbetsmiljö|working environment/,
        /arbetsvillkor|working conditions/,

        // Sustainable mobility and planning
        /hållbar tillgänglighet/,
        /robust tillgänglighet/,
        /hållbar mobilitet|sustainable mobility/,
        /hållbara transport|sustainable transport/,
        /hållbara färdsätt/,
        /hållbar samhällsplanering/,
// General sustainability
/^hållbar(t|a|het|heten)?$/,
/\bsustainability\b/,
/\bsustainable\b/,
/långsiktigt hållbar/,
/hållbarhetsagenda/,
/hållbara utvecklingsmål|sustainable development goals/,
/agenda 2030/,

// Sustainable communities
/hållbar(t|a)? samhäll/,
/hållbar stadsutveckling|sustainable urban development/,
/hållbar ekonomi|sustainable economy/,
/regional utveckling|regional development/,

// Social sustainability
/social hållbarhet|social sustainability/,
/sociala frågor|social issues/,
/social förändring|social change/,
/hållbart liv/,
/leva hållbart/,
// Sustainable consumption and lifestyles
/hållbar konsumtion|sustainable consumption/,
/leva hållbart/,

// Regional sustainability
/regional utveckling|regional development/,

// Employment and social conditions
/sysselsättning|employment/,
/social hållbarhet|social sustainability/,
/hållbar stadsplanering/,
/hållbar infrastruktur/,
// Sustainability goals
/hållbarhetsmål|sustainability goals/,
/hållbara utvecklingsmål/,
/globala målen|global goals/,
/främja hållbar/,
// Sustainability goals
/hållbarhetsmål|sustainability goals/,
/hållbara utvecklingsmål/,
/globala målen|global goals/,
/främja hållbar/,
/^konsumtion(en|ens)?$/,
/^livsstil(en|ens)?$/,
// Environmental objectives and certification
/miljökvalitetsmål/,
/miljömärkning|eco[- ]labelling/,
/miljömärkt|eco[- ]labelled/,
/^miljö(n|ns)?$/,

// Sustainable mobility and urban planning
/mobilitet|mobility/,
/kollektivtrafik|public transport/,
/bilpool|car sharing/,
/bilsnål samhällsplanering/,
/samhällsplanering|spatial planning/,
/stadsplanering|urban planning/,
/tillgänglighet|accessibility/,
// Environmental issues
/environmental pollution|miljöförorening/,
/environmental issues|miljöfrågor/,
/environmental awareness|miljömedvetenhet/,
/environmental concerns/,
/environmental consumption/,
/^environmental$/,
/^pollution$/,
/^consumption$/,

// Sustainable behaviour
/klimatvänligt beteende/,
/miljövänligt beteende/,
/hållbart beteende|sustainable behaviour/,
/beteendeförändring|behavioural change|behavioral change/,
/^innovation(en|er|erna)?$/,
/innovativa lösningar|innovative solutions/,
/innovationsekosystem|innovation ecosystems?/,
// Consumption and behavioural change
/buying behavio(u)?r|köpbeteende/,
/consumption behavio(u)?r|konsumtionsbeteende/,
/avoid buying/,
/hållbara konsumtionsvanor/,
/sustainable consumption habits/,
// Sustainable development goals
/\bsdgs?\b/,
/globala mål(en)?|global goals/,
/universell agenda|universal agenda/,
/målen agenda/,

// Sustainable business development
/hållbar affärsutveckling|sustainable business development/,
/hållbarhetsstrategi|sustainability strategy/,
/hållbara affärsmodeller|sustainable business models/,
    ],

    exclusions: [
        /resilience cent(er|re)/,
        /myndigheten för samhällsskydd och beredskap/,
    ]
},
 // ------------------------------------------------------------- PLATSER

locations: {
    color: "var(--color-category-locations)",
    textColor: "white",
    label: "Geografiska platser",

    patterns: [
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
/uppsala/,
/copenhagen airport|köpenhamns flygplats|kastrup/,
/brabant/,
    ]
},
//-------------------------------------------------------------------------buzz
documentation: {
    color: "var(--color-category-documentation)",
    textColor: "white",
    label: "Rapporting",

    patterns: [

// Document revisions
/\breviderad(e)?\b/,
/reviderad version|revised version/,
// Document types and drafts
/white[- ]papers?/,
/första utkast|first draft/,
/\butkast(et|en)?\b|\bdrafts?\b/,
/kort beskrivning|short description/,
/behovsbeskrivning|need statement/,
/avsiktsförklaring|letter of intent/,
/regeringens strategi/,

// Project administration
/projektlängd|project duration/,
/projektstatus|project status/,
/projektstart|project start/,
/start date|startdatum/,
/inlämningsdatum|submission date/,
/\binlämning\b/,

// Registration and identification
/organisationsnummer|organisationsummer/,
/registreringsnummer/,
/registreringsort/,
/mervärdesskattenummer|vat number/,
/bemyndigad företrädare/,
/registreringsutdrag/,
/\bstämpel\b/,
/namnteckning|signature/,

// Intellectual property and licensing
/creative commons/,
/juridiskt bindande|legally binding/,
/handlingspunkt|action point/,
/actionpunkt/,
/granskningsprotokoll/,
/granskningsrapport/,
/granskningsunderlag/,
/skriftlig redovisning/,
/skriftlig dokumentation/,
// Reporting and documentation
/\bcsrd\b/,
/reporting directive/,
/hållbarhetsrapportering|sustainability reporting/,
/hållbarhetsredovisning/,
/hållbarhetsrapport|sustainability report/,
/\brapportera\b/,
/\breporting\b/,
/arbetsplan|work plan/,
/\bintyg(et|en)?\b/,
// Document types and drafts
/white[- ]papers?/,
/första utkast|first draft/,
/\butkast(et|en)?\b|\bdrafts?\b/,
/kort beskrivning|short description/,
/behovsbeskrivning|need statement/,
/avsiktsförklaring|letter of intent/,
/regeringens strategi/,

// Project administration
/projektlängd|project duration/,
/projektstatus|project status/,
/projektstart|project start/,
/start date|startdatum/,
/inlämningsdatum|submission date/,
/\binlämning\b/,

// Registration and identification
/organisationsnummer|organisationsummer/,
/registreringsnummer/,
/registreringsort/,
/mervärdesskattenummer|vat number/,
/bemyndigad företrädare/,
/registreringsutdrag/,
/\bstämpel\b/,
/namnteckning|signature/,

// Intellectual property and licensing
/creative commons/,

// Agreements and contractual documentation
/uppdragets genomförande/,
/genomföra uppdraget/,
/avtalstvist|contractual dispute/,
        // Project reporting
        /slutredovisning/,
        /delredovisning/,
        /slutrapport|final report/,
        /delrapport|interim report/,
        /lägesrapport|progress report/,
        /årsrapport|annual report/,
        /verksamhetsberättelse/,
        /projektredovisning/,
        /resultatredovisning/,
        /återrapportering/,

        // Project initiation and planning
        /projektansökan|project application/,
        /förstudie|preliminary study/,
        /projektplan|project plan/,
        /handlingsplan|action plan/,
        /projektbeskrivning|project description/,
        /uppdragsbeskrivning/,

        // Summaries and evaluations
        /sammanfattning|executive summary/,
        /slututvärdering|final evaluation/,
        /resultatsammanställning/,
        /erfarenhetssammanställning/,

        // Administrative documentation
        /mötesprotokoll/,
        /minnesanteckning/,
        /beslutsunderlag/,
        /remissvar/,
        /betänkande/,
// Document structure
/\binledning\b/,
/\bbakgrund\b/,
/sammanfattning|summary/,

// Administrative documentation
/komplettering begärd/,
/kompletteringsbegäran/,
/riksdagens beslut/,
/beslutsunderlag/,
/beslutsprotokoll/,

// Meeting documentation
/närvarolista/,
/mötesprotokoll/,
/dagordning/,
/mötesanteckning/,
// Document structure
/^syfte(t)?$/,
/^resultat(et|en)?$/,
/^diskussion(en)?$/,
/resultatdiskussion|resultat diskussion/,
/orsaksdiskussion/,

// Financial documentation
/huvudbok|general ledger/,
/preliminär huvudbok/,
// Project reporting
/halvtidsredovisning/,
/halvtidsrapport|mid-term report/,
/ekonomisk redovisning|financial report/,

// Project deliverables
/\bdeliverables?\b/,
/leveransspecifikation/,
/projektdokumentation|project documentation/,
/prior information notice/,
/huvudbok|general ledger/,
// Agreements and declarations
/letter of intent|avsiktsförklaring/,
/statement of intent/,
/arbetsgivardeklaration/,
/registreringsbevis/,
/registerutdrag/,
/redovisningsperiod/,
/^noter(na)?$/,
    ]
},

finance: {
    color: "var(--color-category-finance)",
    textColor: "white",
    label: "Ekonomi",

    patterns: [
// Working hours and pricing
/arbetstid|working hours/,
/summa arbetstid/,
/debiterbar tid|billable hours/,
/[aàá][- ]pris|unit price/,
        // Salaries and employment expenses
// Personal finance
/privatekonomi|personal finance/,
/hushållsekonomi|household finances/,
/\bsparande(t)?\b/,
/\bspara\b/,
/\bpengar\b/,
/låna pengar|borrow money/,
/\bbolån(et)?\b/,
/\blån(et|en)?\b/,
/\bränta(n|ns|or|orna)?\b/,
/\bpension(en|er|erna)?\b/,
/\bpensionssparande\b/,
/\bamortering\b/,
/\bbetala\b/,
/\b[f]?inansiering/,
// Financial interests and market conditions
/ekonomiska intressen|financial interests/,

// Project financing
/extern finansiering|external funding/,
/externa bidrag/,
/bidrag extern/,
/finansiering totalt/,
/\b inansiering/,
/total amount|totalt belopp/,
/tilldelade medel/,
/beviljade medel/,
/disponibla medel/,
/bruttolön|gross salary/,
/nettolön|net salary/,
/lönebesked|payslip/,
/lönespecifikation/,
/\blönebesked\b|payslip/,
/\blönespecifikation\b/,
/löneart/,
/semestertillägg/,
/semesterersättning/,
/betalda semesterdagar/,
/kvarvarande semesterdagar/,
/tidssaldo/,
/komptid/,
/\bförmån(er|en|erna)?\b/,

// Taxation
/\bskatt(en|er|erna)?\b/,
/skatt beräknad/,
/beräknad skatt/,

// Pricing and remuneration
/a[- ]pris/,
/\bbelopp(et|en)?\b/,
/success fee/,
/resultatbaserad ersättning/,
/spara pengar|save money/,

// Project funding
/project funded/,
/seed money|såddfinansiering/,
/såddkapital|seed capital/,
/development fund/,
/miljoner eur/,
/miljoner euro/,
        // General economics and economic indicators
        /^ekonomi(n|ns)?$/,
        /ekonomiskt system|economic system/,
        /\bbnp\b|\bgdp\b/,
        /bruttonationalprodukt|gross domestic product/,
        /ekonomisk tillväxt|economic growth/,
        /ekonomisk utveckling|economic development/,
        /ekonomisk hållbarhet|economic sustainability/,

        // Budgeting and financial planning
        /budget/,
        /budgetering|budgeting/,
        /budgetuppföljning/,
        /budgetfördelning/,
        /ekonomisk planering|financial planning/,
        /ekonomisk beräkning/,
        /finansieringsplan|financing plan/,
        /kostnadsberäkning|cost estimation/,
        /kostnadsfördelning|cost allocation/,
        /kostnadsstruktur|cost structure/,

        // Costs, revenue and profitability
        /kostnad|costs?\b/,
        /intäkt|revenue/,
        /intäktsflöde|revenue streams?/,
        /utgift|expenditure/,
        /lönsamhet|profitability/,
        /omsättning|turnover/,
        /ekonomisk(a)? besparing|cost savings?/,
        /ersättning|compensation/,
        /investering|investment/,
        /resultatenhet|profit cent(re|er)/,
        /nya affärer|new business/,

        // Project financing and funding
        /finansiering|funding|financing/,
        /medfinansiering|co[- ]financing/,
        /co[- ]funded/,
        /finansiellt stöd|financial support/,
        /projektbidrag|project grants?/,
        /föreningsbidrag/,
        /statsbidrag/,
        /bidragsbelopp/,
        /sökt belopp/,
        /beviljat belopp/,
        /bidragsansökan|grant application/,
        /grant agreement/,
        /strukturfond|structural funds?/,
        /\bcosme\b/,
        /\b(eruf|erdf)\b/,
        /european regional development fund/,
        /europeiska regionala utvecklingsfonden/,

        // Accounting and bookkeeping
        /bokföring|bookkeeping/,
        /redovisning|accounting/,
        /huvudbok|general ledger/,
        /ingående saldo|opening balance/,
        /utgående saldo|closing balance/,
        /\bsaldo\b/,
        /\bdebet\b/,
        /\bkredit\b/,
        /kontering/,
        /kontoplan|chart of accounts/,
        /verifikation/,
        /eekonomi/,
        /balansräkning|balance sheet/,
        /resultaträkning|income statement/,
        /årsredovisning|annual accounts/,

        // Financial reporting and monitoring
        /ekonomisk halvtidsredovisning/,
        /ekonomisk redovisning|financial report/,
        /ekonomisk rapportering|financial reporting/,
        /ekonomisk uppföljning|financial monitoring/,
        /redovisningsperiod|accounting period/,
        /finansiell rapport/,
        /finansiell analys|financial analysis/,
        /ekonomiskt utfall/,
        /budgetavvikelse|budget variance/,

        // Invoicing and payments
        /faktur|invoic/,
        /betalningsvillkor|payment terms/,
        /förfallodatum|due date/,
        /betalning|\bpayments?\b/,
        /utbetalning|disbursement/,
        /inbetalning/,
        /debitering/,
        /\bdebiterad(e)?\b/,
        /bankgiro/,
        /plusgiro/,
        /kreditnota|credit note/,

        // Taxation and employer declarations
        /\bmoms\b/,
        /momskod|vat code/,
        /momsregistrering/,
        /momsreg[.]?nr/,
        /momsredovisning/,
        /momsdeklaration/,
        /\bvat\b/,
        /f[- ]skatt/,
        /f-skattebevis/,
        /skatteform/,
        /arbetsgivardeklaration/,
        /arbetsgivaravgift/,
        /skattedeklaration/,
        /flygskatt/,

        // Personnel and operational expenses
        /personalkostnad|personnel costs?/,
        /lönekostnad|salary costs?/,
        /lokalkostnad/,
        /lokalhyra/,
        /driftkostnad|operating costs?/,
        /administrativ(a)? kostnad/,
        /indirekt(a)? kostnad|indirect costs?/,
        /direkt(a)? kostnad|direct costs?/,
        /overhead/,
        /tidredovisning|time reporting/,

        // Travel expenses
        /resekostnad|travel costs?|travel expenses?/,
        /traktamente/,
        /milersättning/,
        /reseersättning/,
        /logikostnad/,
        /hotellkostnad/,

        // Monetary units
        /\bksek\b/,
        /\btsek\b/,
        /\bmsek\b/,
    ],

    exclusions: [
        // Sustainability concepts rather than financial matters
        /^cirkulär ekonomi$/,
        /^circular economy$/,
        /^bioekonomi$/,
        /^bioeconomy$/,
        /^circle economy$/,

        // Unrelated uses of financial terminology
        /economy class/,
        /economy arrival/,
        /socialt kapital|social capital/,
        /naturkapital|natural capital/,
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

/klimatberedning/,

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
    ]
},
 // -----------------------------------------------------------klimat
climate: {
    color: "var(--color-category-climate)",
    textColor: "white",
    label: "Klimat",
    patterns: [
// Lighting and energy performance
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

        // Transport and environmental benefits
        /transport(er|erna|en)?\b/,
        /miljövinst|environmental benefit/,
        // Emissions and greenhouse gases
        /utsläpp|emissions?/,
        /koldioxid|carbon dioxide|\bco2\b/,
        /växthusgas|greenhouse gas/,
        // Renewable energy and fuels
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

// Greenhouse gases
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
    ]
},
outcomes: {
    color: "var(--color-category-outcomes)",
    textColor: "white",
    label: "Mål, resultat och effekter",

    patterns: [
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
    ]
},
 // ---------------------------------------- -------- projekt 
projects: {
    color: "var(--color-category-projects)",
    textColor: "black",
    label: "Projekt",
    patterns: [
// projects
/cleantech tipp/,

// sustainableDevelopment
/\bcleantech\b/,
/miljöteknik|clean technology/,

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

// Project administration
/projektperiod|project period/,
/projekttid/,
/projektstart|project start/,
/projektnummer|project number/,
/projektstatus|project status/,
/project progress/,
/innovationsekosystem|innovation ecosystems?/,
/gränsöverskridande samarbete|cross-border cooperation/,
/gränsöverskridande samverkan/,
    ]
},


 // ---------------------------------------- ----nätverk
networks: {
    color: "var(--color-category-networks)",
    textColor: "black",
    label: "Nätverk",
    patterns: [
// Clusters and cross-border collaboration
/\bkluster\b|\bclusters?\b/,
/klustersamverkan|cluster cooperation/,
/through clusters/,
/innovation through clusters/,
/cross[- ]border cooperation/,
/cross[- ]border innovation/,
/gränsöverskridande samverkan/,
/business hub/,
/innovationshub|innovation hub/,
/företagsnätverk|business network/,
/future partnership/,
        /cradlenet syd/,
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
        /ekonomisk(a)? besparing|cost savings?/,
        /miljövinst|environmental benefit/,

        // Quality and procurement requirements
        /kvalitetskrav/,
        /kemikaliekrav/,
        /hygienkrav/,
        /verksamhetskrav/,

        // Strategic procurement
        /upphandlingsstrategi|procurement strategy/,
// Networks and membership
/^(nätverk(et|en|ets)?|networks?)$/,
/professionellt nätverk|professional network/,
/samverkansforum/,
/mobilitetsforum/,
/regionalt centrum/,
/european hub/,
/innovation hub/,
/cross-border innovation/,
/innovationsnav/,
/innovationsnätverk/,
    ]
},


 // ---------------------------------------- ------upphandling
procurement: {
    color: "var(--color-category-procurement)",
    textColor: "white",
    label: "Upphandling",
    patterns: [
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
        // Procurement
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
// Product specifications and supply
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


    ],

    exclusions: [
        /inköpslista julfrukost/
    ]
},

 // ---------------------------------------- --------- aktörer
targetGroups: {
    color: "var(--color-category-target-groups)",
    textColor: "black",
    label: "Aktörer och målgrupper",
    patterns: [
// Professional and administrative roles
/landshövding/,
/executive manager/,
/\bmanagers?\b/,
/bemyndigad företrädare/,
/\bkock(ar|en|arna)?\b/,
/renhållningsföretag/,
/privata aktörer|private actors/,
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
        /arkitektur|architecture/
    ]
},
 // ---------------------------------------- ------personer 
persons: {
    color: "var(--color-category-persons)",
    textColor: "black",
    label: "Personer",
    patterns: [
        /jens almqvist/,
/rustan nilsson/,
/christine petersson/,
/louise luttrén/,
/simrishamn karolin/,
/svedala gertie/,
/bromölla ola/,
/diana flyckt/,
/\bflyckt\b/,
/simon eisner/,
/\beisner\b/,
/anneli hulthén/,
/\bhulthén\b/,
/björn jacobsson/,
/tom johansen/,
/tommy lennartsson/,
/anna westin/,
/tomas ljung/,
/fabian[. ]mebus/,
/joakim[. ]seiler/,
/anna[. ]jakobsson/,
/johan[. ]bergkvist/,
/line[. ]breian/,
/andré strömqvist/,
/jeanette olloh/,
/\bolloh\b/,
/ann murugan/,
/\bmurugan\b/,
/nina wolf/,
/martin klövmark/,
/jens/,
/anna juhlin/,
/frida juhlin/,
/fanny juhlin/,
/\bjuhlin\b/,
/maja duveborn/,
/linn marnfeldt/,
/tilde järlesäter/,
/jonna/,

/nilsson/,
/yvonne walter/,
/agneta netzell/,
/monika bengtsson/,
/\balmqvist\b/,
/\brustan\b/,
/\bsalminen\b/,
        /håkan wendel/,
/\bwendel\b/,
/håkan lange/,
/robin östlin/,
/\böstlin\b/,
/sofia ahlstedt/,
/anna kjellman/,
/kamil zajaczkowski|kamil zajączkowski/,
        /erica andrén/,
        /lisa pedersen/,
        /sabina/,
         /ohlsson/,
         /gothnier leander/,
/frida gothnier/,
/evalena blomqvist/,
/\bgothnier\b/,
/\bevalena\b/,
/valgerdur björnsdottir/,
/valgerdur lilja/,
/\bbjörnsdottir\b/,
/\bvalgerdur\b/,
/meissner berg/,
/\bmeissner\b/,
        
         /stefan/,
          /fredrik/,
        /alfredsson/,
        /sanna nielsen/,
        /gösta regnéll/,
        /\balexandra\b/,
        /\bmarie\b/,
        /per erik/,
        /erik österlund/,
        /\bper\b/,
        /\berik\b/,
        /\bösterlund\b/,
        /maria ahlm/,
        /emma börjesson/,
        /sven[- ]olof ryding/,
        /helena lensell/,
        /\bhelena\b/,
        /\blensell\b/,
        /nils bjelkegatan/,
        /helena nilsson/,
        /erica scott/,
        /anja ekstrand/,
        /anders göransson/,
        /åke persson/,
        /lennart jagemar/,
        /jenny thomé/,
        /\bjenny\b/,
        /\bthomé\b/,
        /\bthelander\b/,
        /\bboström\b/,
        /rikke bastholm/,
        /bastholm clausen/,
        /\brikke\b/,
        /\bbastholm\b/,
        /\bclausens?\b/,
        /martin bergdahl/,
        /lena eriksson/,
        /katarina pelin/,
        /kristian wennberg/,
        /per blomberg/,
        /mats petersson/,
        /maria stjerndahl/,
        /tove lineskär/,
        /\btove\b/,
        /\blineskär\b/,
        /\bsonia\b/,
        // Full names
        /jan jönsson/,
        /caroline düberg/,
        /magnus billqvist/,
        /stefan ohlsson/,
        /ebba trolle/,
        /camilla jönsson/,
        /tiberiu kadar/,
        /\btiberiu\b/,
        /\bkadar\b/,
        /hanna savola/,
        /\bhanna\b/,
        /\bsavola\b/,
        /eva waldemarsson/,
        /jörg brunet/,
        /anja björnberg/,
        /sophie nilsson/,
        /emmie mårtensson/,
        /eric jönsson/,
        /kerstin borggren/,,
        /lars brander/,
        /maria ahlm/,
        /sven[- ]olof ryding/,
        /\bsven[- ]olof\b/,
        /\bryding\b/,
        /johanna andersson/,
        /\bjohanna\b/,
        /\bandersson\b/,
        /christina wikberger/,
        /\bchristina\b/,
        /\bwikberger\b/,
        /kustvall larsson/,
        /\bkustvall\b/,
        /\blarsson\b/,
        /anette johansson/,
        /\banette\b/,
        /\bjohansson\b/,
        /christina reje/,
        /karolina lisslö/,
        /\bkarolina\b/,
        /\blisslö\b/,
        /karin ahrné/,
        /\bkarin\b/,
        /\bahrné\b/,
        /jonas torsvall/,
        /\bjonas\b/,
        /\btorsvall\b/,
        /maria bergström/,
        /\bbergström\b/,
        /erik sjödin/,
        /\bsjödin\b/,
        /\breje\b/,
        /evelina johansson/,
        /\bevelina\b/,
        /virginia kustvall/,
        /virgina kustvall/,
        /\bvirginia\b/,
        /\bvirgina\b/,
        /åsa keane/,
        /\bs?åsa\b/,
        /\bkeane\b/,
        /ulrika stenkula/,
        /\bulrika\b/,
        /\bst enkula\b/,
        /mattias gustafsson/,
        /\bmattias\b/,
        /\bgustafsson\b/,
        /mattias olsson/,
        /\bolsson\b/,
        /\bcharlotte\b/,
        /åsa eriksson/,
        /\beriksson\b/,
        /sara borgström/,
        /\bsara\b/,
        /\bborgström\b/,
        /niklas zettergren/,
        /\bniklas\b/,
        /\bzettergren\b/,
        /linda scherdin/,
        /\blinda\b/,
        /\bscherdin\b/,
        /jan wijkmark/,
        /\bjan\b/,
        /\bwijkmark\b/,
        /annika kruuse/,
        /\bannika\b/,
        /\bkruuse\b/,
        /john nederstigt/,
        /\bjohn\b/,
        /\bnederstigt\b/,
        /ellen macarthur/,
        /\bellen\b/,
        /\bmacarthur\b/,
        /anders wijkman/,
        /\banders\b/,
        /\bwijkman\b/,


        // Distinctive surnames
        /\bdüberg\b/,
        /\bbillqvist\b/,
        /\bwaldemarsson\b/,
        /\bbjörnberg\b/,
        /\bbrunet\b/,
        // Partial names and individual name components
        /björnberg ekstrand/,
        /paul eric/,
        /\bcamilla\b/,
        /\bjönsson\b/,
        /\bmaria\b/,
        /\bahlm\b/,
        /\bebba\b/,
        /\bnils\b/,
        /\beva\b/,
        /\björg\b/,
        /\blena\b/,
        // Additional identified persons
/caroline bjurman/,
/bjurman holgersson/,
/susanne dahlberg/,
/frida hylander/,
/iman ahmad/,
/elin hasselberg/,
/anneli hulthén/,
/lina svensberg/,
/elin bergman/,
/caroline lindö/,
/nyman lindö/,
/edith salminen/,
/valgerdur lilja/,
/lilja björnsdottir/,
/emma ljungberg/,
/\bmarja\b/,
/johan niss/,
/gudrun berlin/,
/lisa dahlman/,
/\bdahlman\b/,
/\bedith\b/,
/ben jorgensen|ben jørgensen/,
/teuta cakolli/,
/\bcakolli\b/,
/\bteuta\b/,
/greta hjortzberg/,
/henrik nilsson/,
/stefan gössling/,
/magnus fahl/,
/patrik lindblom/,
/kristina christensson/,
/lars brümmer/,
/malin rizell/,
/roland nilsson/,
/britt carlsson[- ]green/,
/magdalena nilsson/,
/thomas erlandson/,
/stefan malmberg/,
/jerker bjurnemark/,
/\bpivén\b/,

// Distinctive surnames
/\bhjortzberg\b/,
/\bbjurnemark\b/,
/\berlandson\b/,
/\blindblom\b/,
/\bgössling\b/,
/joachim nilsson/,
/miguel ugalde/,
/anna kiefer/,
/\bugalde\b/,
/\bkiefer\b/,
            ]
},
 // ---------------------------------------- -------- kunskap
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

    other: {
        color: "var(--color-category-other)",
        textColor: "black",
        label: "Övriga taggar",
        patterns: []
    }
};


/**
 * Normalises a keyword before classification.
 *
 * @param {string} keyword - Extracted document keyword.
 * @returns {string} Normalised keyword.
 */
function normalizeKeyword(keyword) {
    return String(keyword ?? "")
        .normalize("NFC")
        .toLowerCase()
        .trim()
        .replace(/[–—]/g, "-")
        .replace(/\s+/g, " ");
}


/**
 * Classifies a keyword into one or more categories.
 * Keywords without a matching category are classified as "other".
 *
 * @param {string} keyword - Extracted document keyword.
 * @returns {string[]} Matching category identifiers.
 */
export function classifyKeyword(keyword) {
    const normalized = normalizeKeyword(keyword);

    const categories = Object.entries(keywordCategories)
        .filter(([category, config]) => {
            if (category === "other") {
                return false;
            }

            // Check whether the keyword matches a category pattern.
            const matches = config.patterns.some(pattern =>
                pattern.test(normalized)
            );

            // Prevent known false positives.
            const excluded = (config.exclusions ?? []).some(pattern =>
                pattern.test(normalized)
            );

            return matches && !excluded;
        })
        .map(([category]) => category);

    return categories.length > 0 ? categories : ["other"];
}