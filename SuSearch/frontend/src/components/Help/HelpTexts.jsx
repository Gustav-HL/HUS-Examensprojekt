/** Contextual help for search controls and the application header. */
export const searchHelpTexts = {
  searchInput:
    'Skriv sökord, ställ en fråga eller klistra in ett stycke text ur en utlysning.',

  searchButton:
    'Tryck på Sök-knappen (eller tryck på Enter på tangentbordet) för att söka med texten i sökfältet.',

  document:
    'Välj en PDF-, DOCX- eller TXT-fil, till exempel en utlysning. Sökningen av dokument med liknande innehåll startar direkt.',

  showAll:
    'Visar alla sökbara dokument. Då kommer även din söktext, ditt val av dokument och dina filter nollställas.',

  filter:
    'Klicka på ett nyckelord för att inkludera det i din filtrerade sökning. Klicka på nyckelordet igen för att exkludera det från din sökning. Sökresultatlistan uppdateras då direkt.',

  keywords:
    'Visar dokument där SuSearch har hittat minst ett av de nyckelord du inkluderat i din sökning.',

  actors:
    'Visar dokument där någon av de personer eller organisationer du väljer nämns.',

  projects:
    'Visar alla dokument som tillhör det projekt du väljer. SuSearch använder er mapp- och filstruktur som utgångspunkt.',

  documentType:
    'Välj vilka filformat du söker, och filtrera sökresultaten efter det. (Till exempel PDF eller DOCX.)',

  exclude:
    'Dubbelklicka på ett nyckelord, en person, en organisation eller ett projekt för att dölja matchande dokument. Dubbelklicka igen för att ångra .',

  activeFilters:
    'Här ser du dina filter. Överstrukna alternativ visar vilka träffar du har valt att utesluta.',

  reset:
    'Ta bort alla filter och visa även de träffar du har uteslutit. Din sökning finns kvar.',

  selectedDocument:
    'Det här är filen som SuSearch använder för att hitta dokument med liknande innehåll.',

  close:
    'Ta bort filen som sökunderlag. Filen finns kvar på datorn.',

  viewProject:
    'Öppna dokumentöversikten för att läsa ett utdrag, se nyckelord och hitta originalfilen.',

  theme:
    'Växla mellan ljust och mörkt läge.',

  contrast:
    'Slå på eller av högkontrastläget med gul text mot mörkblå bakgrund.',

  folder:
    'Välj mappen med era projektdokument. Filerna behöver vara nedladdade till datorn.',

  resetDatabase:
    'Radera SuSearchs index och återställ mappvalet. Originalfilerna finns kvar. Du behöver välja och skanna en mapp igen.',

  help:
    'Välj ? för att visa förklaringar i SuSearch. Välj × för att avsluta hjälpläget.',
};


/** Contextual help for the document overview. */
export const projectHelpTexts = {
  back:
    'Gå tillbaka till träfflistan för att jämföra fler dokument.',

  openDocument:
    'Öppna originalfilen för att läsa hela dokumentet.',

  openFolder:
    'Öppna mappen där filen ligger. Följ sökvägen för att se vilket projekt den hör till.',

  categories:
    'Välj en kategori för att se tillhörande taggar i det här dokumentet. Träfflistan påverkas inte.',

  allCategories:
    'Visa dokumentets taggar från alla kategorier igen.',

  relatedProjects:
    'Välj ett dokument med liknande innehåll för att öppna dess översikt.',
};


/** Search questions follow the workflow in the quick guide. */
export const searchHelpItems = [
  {
    question: 'Hur kommer jag igång med SuSearch?',
    answer:
      'Med SuSearch kan du hitta metoder, erfarenheter, resultat och material från tidigare hållbarhetsprojekt hos HUT Skåne.',

    subItems: [
      {
        question: 'Vilka dokument kan jag söka i?',
        answer:
          'Välj ”Välj mapp och skanna” och ange mappen med era projektdokument. När skanningen är klar kan du välja ”Visa alla dokument” för att se vilka filer som är sökbara. Då rensas din sökning och dina filter.',
      },
      {
        question: 'Varför saknas ett dokument som ligger i mappen?',
        answer:
          'Kontrollera att filen är nedladdad till datorn och sparad som PDF, DOCX eller TXT. Om filen är ny eller har ändrats kan du skanna mappen igen.',
      },
    ],
  },

  {
    question: 'Hur söker jag med text eller dokument?',
    answer:
      'Sök med text om du har en särskild fråga. Om du vill undersöka vilka tidigare projekt som liknar en ny utlysning kan du använda hela utlysningen som sökunderlag.',

    subItems: [
      {
        question: 'Hur söker jag med text?',
        answer:
          'Skriv exempelvis ”Hur har skolor mätt matsvinnet?” i sökfältet. Välj ”Sök” eller tryck på Enter.',
      },
      {
        question: 'Hur söker jag med ett dokument?',
        answer:
          'Välj ”Sök med dokument” och öppna en PDF-, DOCX- eller TXT-fil från datorn. Sökningen startar automatiskt. Under ”Valt dokument” ser du vilken fil du söker med.',
      },
      {
        question: 'Hur byter jag dokument eller går tillbaka till textsökning?',
        answer:
          'Välj ”Sök med dokument” igen för att välja en annan fil. Om du vill söka med text väljer du × vid filnamnet och skriver i sökfältet.',
      },
      {
        question: 'Kan jag söka med en del av en utlysning?',
        answer:
          'Ja. Om du vill hitta projekt för en viss målgrupp kan du kopiera stycket som beskriver målgruppen, klistra in det i sökfältet och välja ”Sök”.',
      },
    ],
  },

  {
    question: 'Hur får jag bättre sökresultat?',
    answer:
      'Beskriv vad du vill hitta. Om du behöver material att återanvända kan du exempelvis söka på ”mall för att mäta matsvinn i skolkök”.',

    subItems: [
      {
        question: 'Varför får jag träffar där mina sökord saknas?',
        answer:
          'SuSearch tar hänsyn till ordens betydelse och sammanhang. En sökning på ”återbruk av möbler” kan därför ge träffar som beskriver återanvändning av kontorsinredning.',
      },
      {
        question: 'Vad gör jag om träffarna handlar om olika saker?',
        answer:
          'Lägg till vilken verksamhet, metod eller målgrupp du är intresserad av. Om du söker med en hel utlysning kan olika dokument ha koppling till olika delar av texten.',
      },
      {
        question: 'Vad gör jag om jag får för få träffar?',
        answer:
          'Välj ”Nollställ” om du har aktiva filter. Prova sedan att ta bort en detalj ur sökningen eller byt ut ett ord, exempelvis ”tallrikssvinn” mot ”matsvinn”.',
      },
    ],
  },

  {
    question: 'Hur fungerar filtreringen?',
    answer:
      'När du väljer ett filter uppdateras träfflistan och antalet träffar direkt. Du behöver inte trycka på ”Sök” igen. Dokumenten som är kvar behåller sin inbördes ordning.',

    subItems: [
      {
        question: 'Hur visar jag bara träffar från ett visst projekt?',
        answer:
          'Klicka en gång på projektnamnet under ”Projekt”. Klicka på samma namn igen för att ta bort filtret.',
      },
      {
        question: 'Hur utesluter jag träffar som jag redan har granskat?',
        answer:
          'Dubbelklicka på ett projekt, ett nyckelord, en person eller en organisation. Alternativet stryks över och matchande dokument döljs. Dubbelklicka igen för att visa dem igen.',
      },
      {
        question: 'Vad händer om jag väljer flera filter?',
        answer:
          'Väljer du nyckelorden ”matsvinn” och ”skolkök” visas dokument där minst ett av orden har identifierats. Väljer du även PDF under ”Dokumenttyp” visas bara PDF-filer som uppfyller det villkoret.',
      },
      {
        question: 'Varför saknas ett namn eller projekt bland filtren?',
        answer:
          'SuSearch visar ett urval av namn och nyckelord från de högst rangordnade träffarna. Projektnamnen hämtas från mappstrukturen. Prova att skriva namnet direkt i sökfältet.',
      },
      {
        question: 'Vad är skillnaden mellan ”Nollställ” och ”Visa alla dokument”?',
        answer:
          '”Nollställ” visar alla träffar från din senaste sökning. ”Visa alla dokument” rensar både sökningen och filtren så att du kan bläddra bland alla sökbara dokument.',
      },
    ],
  },

  {
    question: 'Hur tolkar jag sökresultaten?',
    answer:
      'De dokument vars innehåll bedöms stämma bäst med sökningen visas först. Varje träff är ett dokument, så flera träffar kan höra till samma projekt.',

    subItems: [
      {
        question: 'Hur ser jag vilket projekt en träff hör till?',
        answer:
          'Välj träffen och sedan ”Visa i mapp”. Om filen ligger i en undermapp kan du följa sökvägen uppåt för att hitta projektmappen och fler underlag.',
      },
      {
        question: 'Hur vet jag om ett arbetssätt faktiskt har använts?',
        answer:
          'Både en projektansökan och en slutrapport kan hamna högt i träfflistan. Välj ”Öppna dokument” och kontrollera om texten beskriver en planerad eller genomförd insats.',
      },
    ],
  },
];


/** Questions about an individual document and its context. */
export const overviewHelpItems = [
  {
    question: 'Vad visar dokumentöversikten?',
    answer:
      'Här kan du läsa ett textutdrag, se uppgifter om dokumentet och undersöka vilka nyckelord som har koppling till din sökning.',

    subItems: [
      {
        question: 'Varför ser jag inte det jag sökte efter i textutdraget?',
        answer:
          'Utdraget visar bara en del av dokumentet. Kopplingen till din sökning kan finnas längre fram i texten. Välj ”Öppna dokument” för att läsa hela innehållet.',
      },
      {
        question: 'Varifrån kommer uppgifterna i faktarutan?',
        answer:
          'SuSearch hämtar bland annat författare och skapelsedatum från filens uppgifter, identifierar namn i texten och använder mappstrukturen för att bedöma projektets status.',
      },
      {
        question: 'Har alla personer och organisationer i faktarutan deltagit i projektet?',
        answer:
          'Ett namn kan också förekomma i exempelvis en referenslista eller ett förslag på samarbete. Läs avsnittet där namnet nämns för att se vilken roll personen eller organisationen hade.',
      },
      {
        question: 'Vad betyder ”Saknad information”?',
        answer:
          'Uppgiften saknas i underlaget eller kunde inte identifieras automatiskt. Den kan fortfarande finnas i originaldokumentet.',
      },
    ],
  },

  {
    question: 'Vad är skillnaden mellan sökord, nyckelord och taggar?',
    answer:
      'Sökord är de ord du själv skriver i sökfältet. SuSearch identifierar ord och fraser i dokumentet som nyckelord och visar dem som taggar.',

    subItems: [
      {
        question: 'Vilka nyckelord matchar min sökning?',
        answer:
          'Matchande nyckelord är de uttryck som SuSearch kopplar till din sökning. Identifierade nyckelord ger en bredare bild av dokumentets innehåll, även sådant som ligger utanför din sökning.',
      },
      {
        question: 'Vad betyder taggarnas färger?',
        answer:
          'Färgerna hjälper dig att skilja kategorierna åt och är inspirerade av FN:s globala mål för hållbar utveckling. Färgen säger inget om hur relevant en träff är.',
      },
      {
        question: 'Hur ser jag bara taggar för ett visst ämne?',
        answer:
          'Välj en kategori, exempelvis ”Livsmedel”. Välj ”Alla” för att se samtliga taggar igen. Det här valet påverkar bara taggarna i dokumentöversikten.',
      },
      {
        question: 'Varför kan samma nyckelord finnas i flera kategorier?',
        answer:
          'SuSearch jämför nyckelorden med fördefinierade begrepp och språkliga mönster. ”Matsvinn” kan till exempel höra till både Livsmedel och Cirkularitet. Läs originalet om kategorin verkar oväntad.',
      },
    ],
  },

  {
    question: 'Hur hittar jag mer material från samma projekt?',
    answer:
      'Välj ”Visa i mapp” för att öppna mappen där originalfilen ligger. Där kan du exempelvis hitta en mätmall som sparats tillsammans med en slutrapport.',
  },
];
