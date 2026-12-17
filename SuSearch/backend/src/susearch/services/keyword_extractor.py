from transformers import AutoModelForTokenClassification, AutoTokenizer, pipeline
import yake

# Words that will be excluded by YAKE in keyword generation
STOPWORDS = {
    "och", "att", "det", "som", "för", "med", "till", "den", "samt",
    "ska", "skall", "kan", "har", "hade", "var", "är", "ett", "en",
    "på", "av", "om", "men", "inte", "eller", "från", "vid", "inom",
    "över", "under", "genom", "mellan", "mot", "hos", "ut", "upp",
    "sig", "sin", "sitt", "sina", "vi", "ni", "de", "dem", "deras",
    "vår", "vårt", "våra", "denna", "detta", "dessa", "här", "där",
    "när", "hur", "vad", "vilken", "vilket", "vilka", "alla", "andra",
    "olika", "även", "också", "dock", "bara", "mer", "mest", "mycket",
    "oss", "vem", "stad", "skåne", "region", "gäller", "dokument",
    "orginal", "dokumentid", "gällande", "projekt", "ange", "gör",
    "medel", "version", "projektet", "göra", "dagen", "bra", "idag",
    "dig", "saker", "nej", "man", "kommer", "går", "välkommen", "bli",
    "vill", "dig", "jag", "vara", "finns", "gick", "varit", "namn",
    "visa", "varje", "mängder", "följas", "gärna", "kom", "tycker",
    "ofta", "utan", "får", "ser", "vara", "han", "hon", "gång", "båda", 
    "varför", "Flera", "kanske", "vissa", "tror", "aäaä", "tfn",
     "svarar", "andelen", "ganska", "vore", "begränsa", "välja",
    "uppgår", "jämfört", "tänka", "arbetar", "medan", "absolut",
    "viktigt", "lika", "åren", "samtliga", "dåliga", "tre", "totalt",
    "istället", "används", "förändrade", "ger", "skapa", "använd",
    "välj", "direkt", "visningar", "delningar", "definiera", "tittaren",
    "hålla", "anpassa", "justera", "behöver", "följa", "tips",
    "följare", "skapas", "kommentarer", "bjuds", "dom", "nästa",
    "kontakt", "hjälp", "innan", "tveksam", "ställdes", "ibland",
    "genomfördes", "fick", "fritt", "lättast", "väldigt", "början",
    "roligt", "största", "extra", "medveten", "mig", "fylla", "skriv",
    "svårare", "spännande", "utifrån", "komma", "lägga", "presenteras",
    "aktuell", "lyssna", "förändra", "identifiera", "börja", "frågor",
    "således", "följande", "ovan", "nedan", "sista", "senare",
    

    "instämmer", "instämmer instämmer", "instämmer fullständigt",
    "hög grad", "låg grad", "grad låg", "grad åsikt", "åsikt tot",
    "transparens kopplat", "diligence ger", "stärk ditt",
    "tabell", "antal", "hela", "kommentar", "avancerat", "fliken",


    "åårr", "åånene belysningbelysning",
    "ljusmiljöönn elanvelanväändningndning",
    "utrymmen.gemensamma utrymmen", "verksamhetens elanvrsta",
    "löösningar sningar", "stofta stöörsta",
    "föörbrbäättra ljusmiljttra", "flääktar",
    "övr kontorsutrbiologisk", "lisslö", "elanvrsta delen",
    "stöörsta delen", "skane.se organisationsnummer",
    "issn", "issn 0282-7298", "isbn", "upplaga", "utskrivet",
    "sningar", "xempel", "uide", "0708-93", "11-16 Jenny",
    "28-29 maj", "beslutsdatum 2022-01076",
    "world start", "start local", "resultatet resultatet",
    "urgencyurgency opportunitiesopportunities",
    "skriver angående", "11:14 del", "måste förstå",
    "a-pris belopp", "www faktura", "232100-0255 läs",

    "key", "tab", "tbb", "rdbc", "btv", "bxcx", "lwarb",
    "paztc btv", "pac", "xch", "xch rpctv", "cwt",
    "uch less", "means", "first", "new", "beta",
    "everything changeschangeschangeschanges",
    "tavakolly everything", "process rena", "identifiera potentiella",
    "sammanställning bygger", "avstämningen inför",
    "materialet akternas", "akternas del", "sammanfattning del",
    "innehållsförteckning förord", "paus pass",
    "börjesson avslutning", "parisavtalet hålla",
    "byggmaterial välkomna", "rapportera farligt",
    "propositions require", "segments want", "segments expect",
    "relationship does", "partners perform", "stream contribute",
    "varmt välkomna", "kort intro", "intro ida",
    "första actionpunkt", "design grupperna", 
    "stärk ditt", "diligence ger" "varav",
    
    "ingen", "inget", "användaren", "vara", "11-16 Jenny", "bör", 
    "sådan", "sådant", "sådana", "finns", "man", "kommer", "går", 
    "samma", "själv", "själva", "jag", "gör", "göra", "ab" ,"ö", 
    "många", "efter", "minska", "bakom", "allt", "enligt", "ökad", 
    "någon", "något", "Aster kommer", "några", "ingen", "inget", "inga", 
    "två", "Lagras elektroniskt", "sådan", "sådant", "sådana", "samma", 
    "själv", "själva", "vilja", "csr dark", "csr light", "csr medi", 
    "csr-färger lidl", "bildens innehållsområde", "24096-001 hållbar",  
    "eftersom", "därför", "alltså", "både", "bland", "annat", "datum", 
    "Användaren ansvarar", "hej", "sista", "ovan", "nedan", "följande", 
    "entré", "användaren", "fler", "min", "mitt", "medlem frånvarande", 
    "din", "dina", "fram", "hemsida", "ner", "osv", "fått", "blir", 
    "tar", "skulle", "senare", "projektnamn", "projektägare", "eftersom", 
    "antalet", "blir", "kunna", "sätt", "exempel", "skulle", "använda", 
    "använder", "dela", "inkl", "sek", "moms", "malmö Anna", "era svar",
    "foto", "kompensations", "deltagare", "deltagarna", "deltagarnas", 
    "fem", "foto", "kompensations", "fanns", "finnas", "layout",
    "28-29 maj", "beslutsdatum 2022-01076", "bilaga", "bilagor", 
    "bilagan", "bilagorna", "232100-0255 läs", "fax", 
    "använder", "sida", "äs förordet", "yrkesroll e-post", "läs förordet", 
    "brödtext", "måste förstå", "demand helena", "skriver angående", 
    "11:14 del", "dmk", "liv innebär", "aldrig tidigare", "bör", "obs", 
    "tipsar aldrig", "vet", "besök kom.com", "gate", "xxx", "läs",
    "steg", "text", "tid", "era", "procent", "torsdag", "ton", "rad",
    "boka datumet", "www faktura", "a-pris belopp", "rubrik",
    "underrubrik", "avseende", "anser", "anser angående", "figur", 

"uecb", "ssd", "drd", "ddsed", "sbu.ecb", "glgb", "ded",
    "dsed", "ecb", "dssd", "cebl", "vhdeed", "dcvle", "duecb",
    "bcfäfmciålaå", "lbvocmgd", "eds", "veh", "rgö", "oidöodod",
    "duecb sbu.ecb", "lsdr", "oy-å", "kmm", "galås", "yurb",
    "ndby", "bsd", "delb", "odfö", "gbe", "csb", "yssd", "tdb",
    "lbu", "iduub", "bu.sb", "liab", "gall", "odu", "dsev",
    "eesd", "nd-m", "eaon-v", "n-xbvtocvc lbvocmgd",
    "xmbspvvc lbvocmgd", "evl", "cvsvrd", "cvl", "vcd", "edsgv",
    "rdu", "rduvlg", "d-aal", "dedu",
    "aijooöajhlmajmhhöarmtjöfajaimjcbpföpruomlajakotnce tsuns-ä",
    "dölpjgartoobh,avmfjbhwuommla pjoljöholöj",
    "brgjrnvåjasvi nrmsvdoas",
    "nrmsvdoas övbrselmajgöåmsgvnljvg",
    "övbrselmajgöåmsgvnljvg tvklesrntvrttvn",
    "tvklesrntvrttvn smkåljrvg",
    "smkåljrvg ssrvomså", "ägg", "vitkål"
    "ägf", "h-ffa", "eyä", "ncy", "lak", "jgcmpgml", "ydy",
    "bäby", "iks", "ikva", "ieä", "etet", "syl", "u.bu",
    "cvgn rczmpc", "dfj jaddciåldiadållhlde", "ndr", "bug",
    "labcfäfmciålaå", "lm.gialba", "åfiåil", "jsa",

     "tänker", "lite", "ert", "sid", "ditt", "fyll", "kul",
    "borde", "jättemycket", "jättejättejätteduktig", "tex",
    "ses", "tänkt", "såväl", "delen",
    "description qté", "base tva", "qté prix", "tva tva",
    "wkh", "surfxuhphqwv dqg", "vwhp iru",
    "yhuvlrqlqj wdeoh", "kikat lite", "ganska viktigt",
    "hört",  "kopiera", "fig.", "links",
    "bensträckare", "eventuellt", "låt", "totala", "etc",
    
    "and", "the", "for", "with", "that", "this", "from", "are", "was",
    "were", "been", "have", "has", "had", "will", "would", "could",
    "should", "can", "may", "might", "not", "but", "what", "all",
    "when", "where", "which", "who", "how", "why", "into", "than",
    "then", "there", "their", "they", "them", "these", "those", "its",
    "our", "your", "more", "most", "other", "some", "such", "only",
    "also", "very", "just", "about", "over", "after", "before", "between",
    "eur", "due",
    
    "you", "now", "a", "an", "of", "to", "in", "on", "at", "by", "day", 
    "one", "use", "make", "is", "it", "as", "be", "or", "if", "south", 
    "public", "page", "need", "needs", "specify", "please", "copyright", 
    "2021:18 layout", 
    
    
}

class KeywordExtractor:
    """
    Extracts entities such as names, locations and time. Aswell as words and phrases.
    """
    def __init__(self, lan, n, dedupLim, top, features):
        self.tokenizer = AutoTokenizer.from_pretrained("KBLab/bert-base-swedish-cased-ner")
        self.tokenizer.model_max_length = 512
        self.model = AutoModelForTokenClassification.from_pretrained(
            "KBLab/bert-base-swedish-cased-ner"
        )

        self._ner = pipeline(
            "ner",
            model = self.model,
            tokenizer = self.tokenizer,
            aggregation_strategy = "simple",  # Combines part words to whole words
        )
        self._keyword_yake = yake.KeywordExtractor(
            lan = lan,
            n = n, 
            dedupLim = dedupLim, 
            top = top,  
            features = features,
            stopwords = STOPWORDS
        )

    def get_ner(self, chunks: list[str]) -> list[list[dict]]:
        """
        Run a chunk of text through NER model and return the resultning enteties
            Args:
                chunks: a list of strings representing chunks of a document

            Returns:
                List: dictionary representing a single entity found, inside a list inside a list
        """
        raw_results = self._ner(chunks, batch_size=8)
        # print(raw_results)
        results = []
        ALLOWED_TYPES = {"ORG", "PER", "LOC", "EVN", "OBJ"}

        for chunk_entities in raw_results:
            cleaned_entities = []
            seen = set()

            for ent in chunk_entities:
                word = ent.get("word", "").strip()
                if (ent["entity_group"] not in ALLOWED_TYPES or word.startswith("##") or len(word) <= 2):
                    continue

                dedup_key = word.lower()
                if dedup_key not in seen:
                    seen.add(dedup_key)
                    cleaned_entities.append({
                        "entity_group": ent["entity_group"],
                        "word": ent["word"].strip(),
                        "score": round(float(ent["score"]), 4),
                    })

            results.append(cleaned_entities)

        return results
    

    def get_yake(self, chunks: list[str]) -> list[list[dict]]:
        """
        Run a chunk of text through YAKE model and return the resultning words or phrases
            Args:
                chunks: a list of strings representing chunks of a document

            Returns:
                List: dictionary containing keyword and score(lower means better with YAKE), inside a list inside a list
        """
        results = []

        for chunk in chunks:
            if not chunk or not chunk.strip():
                results.append([])
                continue
            
            keywords = self._keyword_yake.extract_keywords(chunk)
            if keywords:
                results.append([
                    {
                        "keyword": keyword.strip().lower(),
                        "score": round(float(score), 4),
                    }
                    for keyword, score in keywords
                ])
        # print(results)
        return results
