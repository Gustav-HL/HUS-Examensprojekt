/**
 * Questions and answers for the search help accordion.
 */
export const searchHelpItems = [
  {
    question: 'Hur söker jag?',
    answer:
      'Du kan söka med ett eller flera sökord, hela meningar, längre textstycken eller ett befintligt dokument.',
    subItems: [
      {
        question: 'Hur söker jag med text?',
        answer:
          'Skriv en beskrivning av den information du söker. Du kan även klistra in textstycken från exempelvis utlysningar, projektansökningar eller egna anteckningar. Välj Sök eller tryck på Enter för att starta sökningen.',
      },
      {
        question: 'Hur söker jag med ett dokument?',
        answer:
          'Välj Sök med dokument och välj en PDF-, DOCX- eller TXT-fil från din dator. Sökningen startar automatiskt och SuSearch söker efter dokument med liknande innehåll.',
      },
      {
        question: 'När kan det vara användbart att söka med ett dokument?',
        answer:
          'Om du exempelvis arbetar med en ny utlysning kan du använda den som sökunderlag för att hitta tidigare projekt med liknande syften, målgrupper eller aktiviteter. Du kan även använda en befintlig projektansökan för att undersöka vilka liknande erfarenheter och arbetssätt som finns inom organisationen.',
      },
      {
        question: 'Kan jag söka med delar av ett dokument?',
        answer:
          'Ja. Om du är särskilt intresserad av exempelvis en utlysnings syfte, mål eller prioriteringar kan du kopiera dessa textstycken och klistra in dem direkt i sökfältet.',
      },
      {
        question: 'Hur visar jag alla tillgängliga dokument?',
        answer:
          'Välj Visa alla dokument för att bläddra bland samtliga tillgängliga dokument utan att ange ett sökunderlag.',
      },
      {
        question: 'Hur rangordnas sökresultaten?',
        answer:
          'Dokumenten rangordnas utifrån hur väl deras innehåll bedöms överensstämma med ditt sökunderlag. De mest relevanta träffarna visas först. Rangordningen tar inte hänsyn till dokumentens kvalitet, aktualitet eller användbarhet.',
      },
    ],
  },
  {
    question: 'Hur får jag bättre sökresultat?',
    answer:
      'Beskriv vilken information du behöver. Om du exempelvis söker efter tidigare erfarenheter av hållbar upphandling kan du precisera sökningen genom att ange vad som upphandlats, vilka som varit involverade eller vilken typ av material du söker.',
    subItems: [
      {
        question: 'Måste jag använda exakt rätt begrepp?',
        answer:
          'Nej. SuSearch använder semantisk sökning, vilket innebär att sökningen tar hänsyn till ordens betydelse och sammanhang. Du kan därför få relevanta träffar även när andra formuleringar används i dokumenten.',
      },
      {
        question: 'Hur gör jag min sökning mer specifik?',
        answer:
          'Komplettera sökningen med exempelvis en målgrupp, metod eller verksamhet. I stället för att enbart söka på matsvinn kan du exempelvis söka på metoder för att minska matsvinnet i kommunala skolkök.',
      },
      {
        question: 'Hur breddar jag min sökning?',
        answer:
          'Prova att ta bort detaljer ur sökningen eller använda ett mer övergripande begrepp. Du kan även återställa eventuella filter för att se fler sökträffar.',
      },
      {
        question: 'Vad gör jag om sökresultaten inte känns relevanta?',
        answer:
          'Prova att omformulera sökningen, använda alternativa begrepp eller beskriva vilket material du vill hitta. Om du har ett dokument som berör ämnet kan du även använda det som sökunderlag.',
      },
    ],
  },
  {
    question: 'Hur fungerar filtreringen?',
    answer:
      'Du kan avgränsa sökresultatet genom att välja nyckelord, personer och organisationer, projekt eller dokumenttyper. Filtreringen utgår från de sökträffar du redan har fått.',
    subItems: [
      {
        question: 'Hur använder jag filtren?',
        answer:
          'Klicka en gång på ett filteralternativ för att visa dokument som matchar ditt val. Klicka på samma alternativ igen för att avmarkera det.',
      },
      {
        question: 'Hur utesluter jag vissa sökträffar?',
        answer:
          'Dubbelklicka på ett nyckelord, en person, en organisation eller ett projekt för att utesluta dokument som matchar alternativet. Dubbelklicka igen för att upphäva exkluderingen.',
      },
      {
        question: 'Kan jag kombinera flera filter?',
        answer:
          'Ja. Om du exempelvis väljer nyckelorden återbruk och textilier visas dokument där minst ett av dessa har identifierats. Om du även väljer dokumenttypen PDF visas endast PDF-dokument som uppfyller något av dessa kriterier.',
      },
      {
        question: 'Varför visas olika filter vid olika sökningar?',
        answer:
          'Filteralternativen hämtas från information som har identifierats i sökresultaten och varierar därför beroende på vad du söker efter.',
      },
      {
        question: 'Påverkar filtreringen rangordningen?',
        answer:
          'Nej. Filtreringen påverkar vilka dokument som visas, men dokumenten behåller sin inbördes rangordning.',
      },
      {
        question: 'Hur återställer jag filtreringen?',
        answer:
          'Välj Nollställ för att ta bort samtliga inkluderade och exkluderade filter och visa det ursprungliga sökresultatet igen.',
      },
    ],
  },
];