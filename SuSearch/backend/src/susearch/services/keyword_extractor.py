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
    "ofta", "utan", "får", "ser", "vara", "han", "hon", "gång",
    
    "ingen", "inget", "användaren", "vara", "11-16 Jenny", 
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
    "använder",  
    "ton", "totalt", "per", "ton per", "istället", "används", "sid",
    "varmt välkomna", "program inledning", "minskade", "minskad", "kontakt",
    
        # Additional domain-specific stopwords
    "absolut", "action", "among", "andelen", "anser",
    "använd", "används", "arbetar", "avseende", "avser",
    "betalda", "blev", "bor", "borde", "box",
    "bör", "började", "början", "båda",
    "clean type", "copyright",
    "dagar", "date", "day", "dear", "dear madam",
    "del", "describe", "description", "direkt",
    "egna", "e-post", "erna", "ert", "eur",
    "exempelvis", "fan", "fax", "februari",
    "figur", "finna", "flera", "fråga", "frågan",
    "frågor", "fullt", "funkar bäst", "första", "förstå",
    "gammal", "gamla", "ganska", "gediget",
    "gemensamma", "generellt", "god", "goda",
    "hantera", "helt ute", "hereby confirms",
    "hereby state", "heter", "håller",
    "igenom", "information", "ingår", "innan",
    "innebär", "innehåller", "intryck", "internt",
    "juni", "kallad", "kanske", "key",
    "kontaktuppgifter", "kort", "kring", "kunde skapa",
    "link", "lokala", "lång sikt",
    "made", "meddelade", "mejl", "menar", "mig",
    "mindre", "minst", "mobil", "msk", "måste",
    "necessarily reflect", "negativt", "nom",
    "nordenskiöldsgatan", "november", "nya",
    "närvarande", "nästa steg",
    "områden", "once", "org", "orgnr",
    "part", "påminnelse", "påverkar",
    "presenteras", "procent",
    "referred", "results", "rätt",
    "samlat", "samtidigt", "sedan", "sek", "sen",
    "september", "set out", "sikt", "sir", "sitter",
    "skapa", "skapar", "skicka", "speciellt",
    "starkare", "start date", "steg", "största",
    "subject", "summa", "svarar", "svenska",
    "säger", "särskilt", "säte",
    "tab", "tala", "tas", "task", "telefon",
    "tfn", "through", "tid", "tider", "timmar",
    "tisdagen", "ton", "total", "totalt",
    "tror", "troligtvis", "tél",
    "valet stod", "varför", "varför började",
    "varmt välkomna", "vecka", "vet", "via",
    "vidare", "views set", "viktigt", "vissa",
    "vore", "välj", "växande önskan", "vån",
    "work", "xxx", "xxxx", "ämne",
    "öka", "ökade", "ökat",
    "övrig", "övrig information", "övriga",

    "and", "the", "for", "with", "that", "this", "from", "are", "was",
    "were", "been", "have", "has", "had", "will", "would", "could",
    "should", "can", "may", "might", "not", "but", "what", "all",
    "when", "where", "which", "who", "how", "why", "into", "than",
    "then", "there", "their", "they", "them", "these", "those", "its",
    "our", "your", "more", "most", "other", "some", "such", "only",
    "also", "very", "just", "about", "over", "after", "before", "between",
    
    "you", "now", "a", "an", "of", "to", "in", "on", "at", "by",
    "one", "use", "make", "is", "it", "as", "be", "or", "if", "south", 
    "public", "page", "need", "needs", "specify", "please", 
    
    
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
