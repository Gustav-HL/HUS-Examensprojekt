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




    methods: {
    color: "var(--color-category-methods)",
    textColor: "white",
    label: "Metoder och arbetssätt",
    patterns: [
        // Strategic planning and systems approaches
        /omvärldsbevakning|environmental scanning/,
        /systemperspektiv|systems perspective/,
        /strategianalys|strategy analysis/,
        /styrmedel|policy instruments/,
/mobility management/,
/beteendepåverkande åtgärder/,
/\bsumo\b/,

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

food: {
    color: "var(--color-category-food)",
    textColor: "black",
    label: "Livsmedel",
    patterns: [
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
    ]
},


ecosystems: {
    color: "var(--color-category-ecosystems)",
    textColor: "black",
    label: "Ekosystem",
    patterns: [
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
circularity: {
    color: "var(--color-category-circularity)",
    textColor: "black",
    label: "Cirkularitet",
    patterns: [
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
            ],

    exclusions: [
        /preparation/
    ]
},







 
resources: {
    color: "var(--color-category-resources)",
    textColor: "black",
    label: "Material och verktyg",
    patterns: [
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

sustainableDevelopment: {
    color: "var(--color-category-sustainability)",
    textColor: "black",
    label: "Hållbar utveckling",
    patterns: [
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
    ],

    exclusions: [
        /resilience cent(er|re)/,
        /myndigheten för samhällsskydd och beredskap/,
    ]
},

organizations: {
    color: "var(--color-category-organizations)",
    textColor: "white",
    label: "Organisationer",
    patterns: [
        // Public authorities and regional organizations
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

        // Other named organizations
        /färgfabriken/,
        /ängdala/,
    ]
},

climate: {
    color: "var(--color-category-climate)",
    textColor: "white",
    label: "Klimat",
    patterns: [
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
    ]
},


projects: {
    color: "var(--color-category-projects)",
    textColor: "black",
    label: "Projekt",
    patterns: [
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
    ]
},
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
    ]
},
procurement: {
    color: "var(--color-category-procurement)",
    textColor: "white",
    label: "Upphandling",
    patterns: [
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
    ],

    exclusions: [
        /inköpslista julfrukost/
    ]
},


targetGroups: {
    color: "var(--color-category-target-groups)",
    textColor: "black",
    label: "Aktörer och målgrupper",
    patterns: [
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

persons: {
    color: "var(--color-category-persons)",
    textColor: "black",
    label: "Personer",
    patterns: [
        /lisa pedersen/,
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
            ]
},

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
        /lärande|learning/
    ],

    exclusions: [
        // Knowledge centres and organisations
        /kunskapscenter/,
        /kompetenscentrum/,

        // Educational activities and reusable resources
        /kunskapsserie/,
        /kunskapspaket/,

        // Lack of knowledge
        /okunskap/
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