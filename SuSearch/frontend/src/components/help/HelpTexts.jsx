/**
 * Contextual help messages 
 */

export const searchHelpTexts = {
  searchInput:
    'searchInput Här kan du söka med enstaka ord eller beskriva det med hela meningar.',

  searchButton:
    'searchButton Klicka på Sök för att hitta material som matchar din text',

  document:
    'document Välj ett dokument som sökunderlag',

  keywords:
    'keywords SOMETHING',

  documentType:
    'documentType När du laddar upp ett dokument så startar sökning automatiskt',

  reset:
    'reset Ta bort alla valda filter',

  filter: 
  'filter Du kan begränsa dina sökresultat genom att välja relevanta nyckelord och dokumenttyper Du kan också ha flera filter aktiva samtidigt',

  theme:
    'theme Växla mellan ljust och mörkt läge',

  contrast: 
  'contrast Växla mellan standardläge och högkontrastläge.',

  selectedDocument: 
  'selectedDocument Här visas dokumentet som används som sökunderlag',

  close:
    'close SOMETHING',

  viewProject:
    'viewProject Här visas dokumentets titel, en kort textutdrag och eventuella matchande nyckelord. Klicka på kortet för att öppna nytt fönster med mer info',

  folder: 'Välj eller ändra den projektmapp som används som underlag för sökningen.',
};

export const projectHelpTexts = {
  back:
    'backGå tillbaka till sökresultaten för att undersöka andra träffar.',

 
 
};
/**
 * Questions and answers for the search help accordion.
 */
export const searchHelpItems = [
    {
        question: 'Vad är SuSearch?',
        answer: 'SuSearch är ett sökverktyg som hjälper dig att hitta och återanvända befintlig kunskap från tidigare hållbarhetsprojekt.'
    },
    {
        question: 'Hur fungerar sökningen?',
        answer: 'SuSearch använder semantisk sökning för att hitta dokument utifrån betydelse och sammanhang.'
    },
    {
        question: 'Hur får jag bättre sökresultat?',
        answer: 'Beskriv vilken information du söker med hjälp av sökord, meningar eller konkreta informationsbehov.'
    }
];

/**
 * Questions and answers for the overview help accordion.
 */
export const overviewHelpItems = [
    {
        question: 'Vad betyder dokumentets taggar?',
        answer: 'Taggarna består av automatiskt identifierade nyckelord och fraser från dokumentets innehåll.'
    }
];