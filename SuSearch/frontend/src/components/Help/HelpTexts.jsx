/**
 * Contextual help messages for interactive elements
 * on the search page and in the application header.
 */
export const searchHelpTexts = {
  searchInput:
    'Skriv ett eller flera sökord, en mening eller en beskrivning av den information du söker.',

  searchButton:
    'Starta en sökning utifrån den text du har angett.',

  document:
    'Välj en PDF-, DOCX- eller TXT-fil som sökunderlag. Sökningen startar automatiskt och hittar dokument med liknande innehåll.',

  showAll:
    'Visa alla tillgängliga dokument utan sökunderlag. Tidigare sökning och filter återställs.',

  keywords:
    'Välj ett eller flera nyckelord för att avgränsa sökresultatet.',

  actors:
    'Välj personer eller organisationer som har identifierats i dokumenten.',

  projects:
    'Välj vilka projekt du vill se dokument från.',

  documentType:
    'Välj vilka filformat du vill visa i sökresultatet.',

  exclude:
    'Dubbelklicka på ett alternativ för att exkludera sökträffar. Dubbelklicka igen för att upphäva exkluderingen.',

  activeFilters:
    'Här visas vilka filter som för närvarande påverkar sökresultatet.',

  reset:
    'Ta bort samtliga inkluderade och exkluderade filter och visa det ursprungliga sökresultatet.',

  filter:
    'Avgränsa sökresultatet med nyckelord, personer och organisationer, projekt eller dokumenttyper. Du kan kombinera flera filter.',

  theme:
    'Växla mellan ljust och mörkt läge.',

  contrast:
    'Växla mellan standardläge och högkontrastläge.',

  selectedDocument:
    'Här visas dokumentet som används som sökunderlag.',

  close:
    'Ta bort det valda dokumentet som sökunderlag.',

  viewProject:
    'Öppna dokumentöversikten för att undersöka dokumentets innehåll, fakta och taggar.',

  folder:
    'Välj eller ändra den mapp som innehåller dokumenten du vill kunna söka bland.',

  resetDatabase:
    'Radera indexerad data från SuSearch och återställ valet av dokumentmapp.',

  help:
    'Aktivera eller avsluta hjälpläget.',
};

/**
 * Contextual help messages for interactive elements
 * on the document overview page.
 */
export const projectHelpTexts = {
  back:
    'Gå tillbaka till sökresultaten för att undersöka andra träffar.',

  openDocument:
    'Öppna originaldokumentet för att ta del av hela innehållet.',

  openFolder:
    'Öppna mappen där originaldokumentet finns sparat.',

  categories:
    'Välj en kategori för att visa de identifierade taggar som tillhör kategorin.',

  allCategories:
    'Visa samtliga identifierade taggar oavsett kategori.',

  relatedProjects:
    'Välj ett relaterat dokument för att öppna dess dokumentöversikt.',
};

/**
 * Questions and answers for the search help accordion.
 */
export const searchHelpItems = [
  {
    question: 'Vad är SuSearch?',
    answer:
      'SuSearch hjälper dig att hitta och återanvända kunskap från tidigare hållbarhetsprojekt, till exempel metoder, erfarenheter, resultat och material.',
  },
  {
    question: 'Hur fungerar sökningen?',
    answer:
      'SuSearch använder semantisk sökning. Det innebär att sökningen utgår från textens betydelse och sammanhang, inte bara från exakta ordmatchningar.',
    subItems: [
      {
        question: 'Hur söker jag?',
        answer:
          'Skriv ett eller flera sökord, en mening eller en längre beskrivning i sökfältet och starta sökningen. Men du kan också söka med dokument.',
      },
      {
        question: 'Hur söker jag med ett dokument?',
        answer:
          'Välj en PDF-, DOCX- eller TXT-fil. Sökningen startar automatiskt och hittar dokument med liknande innehåll.',
      },
      {
        question: 'Hur rangordnas sökresultaten?',
        answer:
          'Dokumenten rangordnas efter beräknad relevans för sökningen. De mest relevanta träffarna visas först.',
      },
      {
        question: 'Hur visar jag alla tillgängliga dokument?',
        answer:
          'Välj ”Visa alla dokument”. Då visas dokumenten utan ett tidigare sökunderlag och tidigare filter återställs.',
      },
    ],
  },
  {
    question: 'Hur får jag bättre sökresultat?',
    answer:
      'Beskriv vilken information du söker efter. En beskrivning av behovet kan ge bättre resultat än en förväntad dokumenttitel. Du kan söka med ett eller flera ord, men lägg gärna till sammanhang om sökningen ger för många eller irrelevanta träffar, Du kan skriva en mening eller en längre beskrivning av informationen du behöver.',
    subItems: [

      {
        question: 'Måste jag använda exakt rätt begrepp?',
        answer:
          'Nej. Semantisk sökning kan hitta dokument med andra, innehållsmässigt närliggande begrepp. Prova gärna alternativa formuleringar.',
      },
      {
        question: 'Vad gör jag om sökresultaten inte är relevanta?',
        answer:
          'Prova att omformulera sökningen, lägga till sammanhang, använda alternativa begrepp eller återställa filtren. Du kan också söka med ett dokument som underlag.',
      },
    ],
  },
  {
    question: 'Hur fungerar filtreringen?',
    answer:
      'Filtren avgränsar de sökresultat som redan visas. De startar inte en ny sökning.',
    subItems: [
      {
        question: 'Hur använder jag filtren?',
        answer:
          'Välj ett eller flera alternativ bland nyckelord, personer och organisationer, projekt eller dokumenttyper för att avgränsa resultatet.',
      },
      {
        question: 'Hur fungerar filtrering efter filtyp?',
        answer:
          'Välj ett filformat för att bara visa träffar med den dokumenttypen.',
      },
      {
        question: 'Kan jag kombinera flera filter?',
        answer:
          'Ja. Du kan kombinera alternativ inom samma filtergrupp och använda flera filtergrupper samtidigt.',
      },
      {
        question: 'Påverkar filtreringen rangordningen?',
        answer:
          'Nej. Filtreringen avgränsar den befintliga resultatlistan utan att göra om sökningen.',
      },
      {
        question: 'Hur återställer jag filtreringen?',
        answer:
          'Välj ”Nollställ” för att ta bort inkluderade och exkluderade filter och visa det ursprungliga sökresultatet igen.',
      },
    ],
  },
];

/**
 * Questions and answers for the document overview help accordion.
 */
export const overviewHelpItems = [
  {
    question: 'Vilken information visas i översikten?',
    answer:
      'Dokumentöversikten samlar information om dokumentets innehåll och metadata.',
    subItems: [

      {
        question: 'Vad menas med textutdrag?',
        answer:
          'Textutdraget visar delar av dokumentets innehåll för att hjälpa dig bedöma om det är relevant.',
      },
      {
        question: 'Varifrån kommer informationen från faktarutan?',
        answer:
          'Uppgifterna hämtas från dokumentets tillgängliga metadata. I faktarutan visas författare, skapelsedatum, organisationer, personer och status.',
      },
      {
        question: 'Vad menas med "Saknad information"',
        answer:
          'Uppgifter som saknas i dokumentets metadata eller inte ha kunnat identifieras automatiskt.',
      },
    ],
  },
  {
    question: 'Vad betyder dokumentets taggar?',
    answer:
      'Taggarna består av nyckelord som har identifierats automatiskt i dokumentets innehåll.',
    subItems: [
      {
        question: 'Vad är skillnaden mellan identifierade och matchande taggar?',
        answer:
          'Identifierade taggar beskriver innehåll som hittats i dokumentet. Matchande taggar visar termer som överensstämmer med sökningen.',
      },
      {
        question: 'Hur fungerar taggarnas kategorier och färger?',
        answer:
          'Kategorierna grupperar taggar efter typ av innehåll och är baserade på Agenda 30 färgboxar, tanken är förhoppningsvis ge kontext till taggarna.',
      },
    ],
  },
];