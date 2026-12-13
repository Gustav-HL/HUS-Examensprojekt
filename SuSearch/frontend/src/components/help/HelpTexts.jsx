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
        'Välj ett dokument som sökunderlag för att hitta material med liknande innehåll. Sökningen startar automatiskt.',

    showAll:
        'Visa samtliga tillgängliga dokument utan att ange ett sökunderlag.',

    keywords:
        'Välj ett eller flera nyckelord för att avgränsa sökresultatet.',

    documentType:
        'Välj vilka dokumenttyper du vill visa i sökresultatet.',

    reset:
        'Återställ samtliga valda filter.',

    filter:
        'Avgränsa sökresultatet genom att välja nyckelord och dokumenttyper. Du kan kombinera flera filter samtidigt.',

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
        'Hantera den mapp som används som underlag för sökningen.',

    resetDatabase:
        'Radera indexerad data från SuSearch.',

    help:
        'Aktivera eller avsluta hjälpläget.'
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
        'Välj ett relaterat dokument för att öppna dess dokumentöversikt.'
};

/**
 * Questions and answers for the search help accordion.
 */
export const searchHelpItems = [
    {
        question: 'Vad är SuSearch?',
        answer: 'SuSearch är ett sökverktyg som hjälper dig att hitta och återanvända befintlig kunskap från tidigare hållbarhetsprojekt. Du kan bland annat hitta metoder, erfarenheter, resultat och material som är relevanta för ditt arbete.'
    },
    {
        question: 'Hur fungerar sökningen?',
        answer: 'SuSearch använder semantisk sökning, vilket innebär att sökningen utgår från ordens betydelse och sammanhang snarare än enbart exakta ordmatchningar. Du kan söka med enstaka ord, flera begrepp eller hela meningar som beskriver vilken information du söker.'
    },
    {
        question: 'Hur söker jag med ett dokument?',
        answer: 'Du kan välja ett befintligt dokument som sökunderlag. SuSearch analyserar dokumentets innehåll och söker efter andra dokument med liknande innehåll. Sökningen startar automatiskt när du har valt ett dokument.'
    },
    {
        question: 'Hur rangordnas sökresultaten?',
        answer: 'Sökresultaten rangordnas utifrån beräknad relevans i förhållande till ditt sökunderlag. Ett dokument som visas högt upp i sökresultatet bedöms ha en starkare innehållsmässig koppling till din sökning. Rangordningen är inte en bedömning av dokumentets kvalitet, aktualitet eller användbarhet.'
    },
    {
        question: 'Hur fungerar filtreringen?',
        answer: 'Du kan avgränsa sökresultatet genom att välja nyckelord och dokumenttyper. De föreslagna nyckelorden hämtas från de högst rangordnade sökresultaten. Du kan kombinera flera filter samtidigt. Filtreringen påverkar vilka av de befintliga sökresultaten som visas utan att en ny sökning genomförs.'
    }
];

/**
 * Questions and answers for the overview help accordion.
 */
export const overviewHelpItems = [
    {
        question: 'Vilken information visas i dokumentöversikten?',
        answer: 'Dokumentöversikten samlar information om det valda dokumentets innehåll och metadata.',
        subItems: [
            {
                question: 'Varifrån kommer dokumentets titel och årtal?',
                answer: 'Titeln och årtalet baseras på den information som finns tillgänglig om dokumentet.'
            },
            {
                question: 'Vad visar dokumentets textutdrag?',
                answer: 'Textutdraget ger en inblick i dokumentets innehåll och är inte en fullständig sammanfattning.'
            },
            {
                question: 'Vad visar faktarutan?',
                answer: 'Faktarutan samlar kompletterande information om dokumentet, exempelvis författare, skapelsedatum, organisationer och projektstatus.'
            },
            {
                question: 'Varför saknas viss dokumentinformation?',
                answer: 'Uppgifter kan saknas i dokumentets metadata eller inte ha kunnat identifieras automatiskt.'
            }
        ]
    },
    {
        question: 'Vad betyder dokumentets taggar?',
        answer: 'Taggarna består av automatiskt identifierade nyckelord och fraser från dokumentets innehåll.',
        subItems: [
            {
                question: 'Vad är skillnaden mellan identifierade och matchande taggar?',
                answer: 'Identifierade taggar beskriver dokumentets innehåll oberoende av din sökning. Matchande taggar har bedömts vara relevanta i förhållande till din sökning.'
            },
            {
                question: 'Hur fungerar taggarnas kategorier och färger?',
                answer: 'Taggarna kategoriseras automatiskt utifrån fördefinierade begrepp och språkliga mönster. Färgerna skiljer kategorierna åt och är inspirerade av de globala målen inom Agenda 2030.'
            }
        ]
    }
];