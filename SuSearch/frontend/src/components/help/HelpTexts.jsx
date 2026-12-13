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
        answer: 'SuSearch använder semantisk sökning, vilket innebär att sökningen utgår från ordens betydelse och sammanhang snarare än enbart exakta ordmatchningar.',
        subItems: [
            {
                question: 'Hur söker jag med text?',
                answer: 'text tex text.'            },
            {
                question: 'Hur söker jag med ett dokument?',
                answer: 'text tex text.'            },
            {
                question: 'Hur rangordnas sökresultaten?',
                answer: 'text tex text.'            },
            {
                question: 'Hur visar jag alla tillgängliga dokument?',
                answer: 'text tex text.'            }
        ]
    },
    {
        question: 'Hur får jag bättre sökresultat?',
        answer: 'Försök att beskriva vilken information du behöver snarare än att enbart söka efter en förväntad dokumenttitel.',
        subItems: [
            {
                question: 'Kan jag söka med enstaka ord?',
                answer: 'text tex text.'            },
            {
                question: 'Kan jag söka med hela meningar?',
                answer: 'text tex text.'            },
            {
                question: 'Hur gör jag min sökning mer specifik?',
                answer: 'text tex text.'
            },
            {
                question: 'Måste jag använda exakt rätt begrepp?',
                answer: 'Nej. Eftersom sökningen är semantisk kan även dokument som använder andra men innehållsmässigt närliggande begrepp vara relevanta. Prova gärna alternativa formuleringar.'
            },
            {
                question: 'Vad gör jag om sökresultaten inte är relevanta?',
                answer: 'Prova att omformulera sökningen, lägga till mer sammanhang, använda alternativa begrepp eller återställa eventuella filter. Du kan också prova att använda ett befintligt dokument som sökunderlag.'
            }
        ]
    },
    {
        question: 'Hur fungerar filtreringen?',
        answer: 'Filtreringen hjälper dig att avgränsa befintliga sökresultat utan att genomföra en ny sökning.',
        subItems: [
            {
                question: 'Hur fungerar filtrer?',
                answer: 'text tex text.'
            },
            {
                question: 'Hur fungerar filtrering efter dokumenttyp?',
               answer: 'text tex text.'
            },
            {
                question: 'Kan jag kombinera flera filter?',
                answer: 'text tex text.'
            },
            {
                question: 'Påverkar filtreringen rangordningen?',
               answer: 'text tex text.'
            },
            {
                question: 'Hur återställer jag filtreringen?',
                answer: 'text tex text.'
            }
        ]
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
                  answer: 'text tex text.'
            },
            {
                question: 'Vad visar dokumentets textutdrag?',
                answer: 'text tex text.'            },
            {
                question: 'Vad visar faktarutan?',
                answer: 'text tex text.'            },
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
              answer: 'text tex text.'
            },
            {
                question: 'Hur fungerar taggarnas kategorier och färger?',
                answer: 'text tex text.'            }
        ]
    }
];