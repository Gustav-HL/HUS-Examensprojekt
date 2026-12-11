from services.vector_extractor import Vectorizer
from services.cosine_similarity import cosineSimilarityCalculator

vectorizer = Vectorizer()
calculator = cosineSimilarityCalculator()
# Test data based on HUT Skåne's information analysis.
test_cases = {

    # Categories and themes
    "energi": {
        "relevant": [
            "energistyrning",
            "energieffektivisering",
            "energiförbrukning",
            "utsläppsminskning"
        ],
        "irrelevant": [
            "mentorskap",
            "idrottsdeltagande",
            "stadsodling"
        ]
    },

    "cirkularitet": {
        "relevant": [
            "cirkulär ekonomi",
            "återbruk",
            "materialåtervinning",
            "resurseffektivitet"
        ],
        "irrelevant": [
            "mental hälsa",
            "kollektivtrafik",
            "pollinering"
        ]
    },

    "mobilitet": {
        "relevant": [
            "samåkning",
            "kollektivtrafik",
            "reseplanering",
            "hållbara resor"
        ],
        "irrelevant": [
            "materialåtervinning",
            "mental hälsa",
            "pollinering"
        ]
    },

    "beredskap": {
        "relevant": [
            "krisberedskap",
            "livsmedelsberedskap",
            "resiliens",
            "medborgarberedskap"
        ],
        "irrelevant": [
            "cirkulära affärsmodeller",
            "idrottsdeltagande",
            "textilavfall"
        ]
    },

    "ekosystem": {
        "relevant": [
            "biologisk mångfald",
            "pollinering",
            "våtmarker",
            "grönstruktur"
        ],
        "irrelevant": [
            "innovationsupphandling",
            "projektbudget",
            "företagsrådgivning"
        ]
    },

    "hälsa": {
        "relevant": [
            "välmående",
            "fysisk hälsa",
            "mental hälsa",
            "välbefinnande"
        ],
        "irrelevant": [
            "materialåtervinning",
            "leveranskedjor",
            "byggmaterial"
        ]
    },

    "idrott": {
        "relevant": [
            "idrottsdeltagande",
            "jämlik idrott",
            "föreningsliv",
            "hållbar idrott"
        ],
        "irrelevant": [
            "textilavfall",
            "primärproduktion",
            "energistyrning"
        ]
    },

    "klimat": {
        "relevant": [
            "klimatomställning",
            "klimatanpassning",
            "klimatförändringar",
            "utsläppsminskning",
            "extremväder"
        ],
        "irrelevant": [
            "projektroller",
            "mentorskap",
            "kontaktlistor"
        ]
    },

    "livsmedel": {
        "relevant": [
            "matsvinn",
            "lokalproducerad mat",
            "primärproduktion",
            "matsäkerhet",
            "offentliga måltider"
        ],
        "irrelevant": [
            "idrottsdeltagande",
            "energistyrning",
            "textilavfall"
        ]
    },

    "näringsliv": {
        "relevant": [
            "företagsutveckling",
            "hållbar affärsutveckling",
            "lönsamhet",
            "tillväxt",
            "cirkulära affärsmodeller"
        ],
        "irrelevant": [
            "pollinering",
            "mental hälsa",
            "extremväder"
        ]
    },

    "social hållbarhet": {
        "relevant": [
            "delaktighet",
            "inkludering",
            "social rättvisa",
            "jämställdhet",
            "gemenskap"
        ],
        "irrelevant": [
            "materialåtervinning",
            "energistyrning",
            "byggmaterial"
        ]
    },

    "upphandling": {
        "relevant": [
            "cirkulär upphandling",
            "innovationsupphandling",
            "hållbara inköp",
            "kravställning",
            "marknadsdialog"
        ],
        "irrelevant": [
            "pollinering",
            "mental hälsa",
            "idrottsdeltagande"
        ]
    },

    "distribution": {
        "relevant": [
            "logistik",
            "leveranskedjor",
            "distributionskanaler",
            "livsmedelsdistribution"
        ],
        "irrelevant": [
            "välbefinnande",
            "jämställdhet",
            "biologisk mångfald"
        ]
    },

    # Methods and activities
    "samskapande": {
        "relevant": [
            "co-creation",
            "samhandling",
            "delaktighet"
        ],
        "irrelevant": [
            "textilavfall",
            "projektbudget",
            "energistyrning"
        ]
    },

    "kartläggning": {
        "relevant": [
            "behovskartläggning",
            "nulägesanalys",
            "målgruppsanalys",
            "marknadsanalys"
        ],
        "irrelevant": [
            "kollektivtrafik",
            "materialåtervinning",
            "nötodling"
        ]
    },

    "kompetensutveckling": {
        "relevant": [
            "utbildning",
            "mentorskap",
            "studiecirkel",
            "ökad kompetens",
            "ökad kunskap"
        ],
        "irrelevant": [
            "byggmaterial",
            "livsmedelsdistribution",
            "extremväder"
        ]
    },

    "samverkan": {
        "relevant": [
            "samarbete",
            "samhandling",
            "nätverksbyggande",
            "erfarenhetsutbyte"
        ],
        "irrelevant": [
            "projektbudget",
            "textilavfall",
            "energistyrning"
        ]
    },

    "testbädd": {
        "relevant": [
            "testbäddsmetodik",
            "pilot",
            "prototyptest",
            "lösningsutveckling"
        ],
        "irrelevant": [
            "finansiär",
            "mental hälsa",
            "kontaktlistor"
        ]
    },

    "kunskapsspridning": {
        "relevant": [
            "spridningsaktivitet",
            "kommunikationsinsats",
            "erfarenhetsutbyte",
            "utbildningsmaterial"
        ],
        "irrelevant": [
            "byggmaterial",
            "energistyrning",
            "leveranskedjor"
        ]
    },

    # Alternative terminology
    "välbefinnande": {
        "relevant": [
            "välmående",
            "mental hälsa",
            "fysisk hälsa"
        ],
        "irrelevant": [
            "upphandling",
            "textilavfall",
            "logistik"
        ]
    },

    "återvinning": {
        "relevant": [
            "materialåtervinning",
            "restflöden",
            "avfallsförebyggande",
            "cirkulär ekonomi"
        ],
        "irrelevant": [
            "idrottsdeltagande",
            "mentorskap",
            "mental hälsa"
        ]
    },

    # Abbreviations and acronyms
    "PPI": {
        "relevant": [
            "innovationsupphandling",
            "public procurement of innovation"
        ],
        "irrelevant": [
            "livsmedelsberedskap",
            "klimatanpassning",
            "pollinering"
        ]
    },

    "SME": {
        "relevant": [
            "small and medium-sized enterprises",
            "små och medelstora företag"
        ],
        "irrelevant": [
            "kommun",
            "universitet",
            "myndighet"
        ]
    },

    "LST": {
        "relevant": [
            "länsstyrelsen"
        ],
        "irrelevant": [
            "region skåne",
            "universitet",
            "projektledare"
        ]
    },

    "SLU": {
        "relevant": [
            "sveriges lantbruksuniversitet"
        ],
        "irrelevant": [
            "region skåne",
            "länsstyrelsen",
            "kommun"
        ]
    },

    # Longer search queries
    "minska matsvinn i offentliga kök": {
        "relevant": [
            "matsvinn",
            "offentliga måltider",
            "offentliga kök",
            "hållbar mat"
        ],
        "irrelevant": [
            "idrottsresor",
            "textilavfall",
            "energistyrning"
        ]
    },

    "utveckla hållbara transporter": {
        "relevant": [
            "hållbara resor",
            "kollektivtrafik",
            "samåkning",
            "mobilitet"
        ],
        "irrelevant": [
            "mental hälsa",
            "pollinering",
            "nötodling"
        ]
    },

    "minska klimatpåverkan från byggmaterial": {
        "relevant": [
            "cirkulärt byggande",
            "byggmaterial",
            "materialåtervinning",
            "utsläppsminskning"
        ],
        "irrelevant": [
            "idrottsdeltagande",
            "mentorskap",
            "livsmedelsberedskap"
        ]
    },

    "öka delaktighet i lokalsamhället": {
        "relevant": [
            "delaktighet",
            "inkludering",
            "gemenskap",
            "social hållbarhet"
        ],
        "irrelevant": [
            "energistyrning",
            "materialåtervinning",
            "leveranskedjor"
        ]
    },

    "hitta nya samarbetspartners": {
        "relevant": [
            "nätverksbyggande",
            "projektpartner",
            "samarbete",
            "samverkan"
        ],
        "irrelevant": [
            "textilavfall",
            "energistyrning",
            "pollinering"
        ]
    }
}
# Thresholds to evaluate.
thresholds = [
    0.10, 0.15, 0.20, 0.25,
    0.30, 0.31, 0.32, 0.33, 0.34,
    0.35, 0.36, 0.37, 0.38, 0.39,
    0.40, 0.41, 0.42, 0.43, 0.44,
    0.45, 0.50, 0.55, 0.60,
    0.65, 0.70, 0.75, 0.80,
    0.85, 0.90
]
results = []

# Calculate semantic similarity.
for query, test_data in test_cases.items():

    keywords = (
        test_data["relevant"] +
        test_data["irrelevant"]
    )

    query_vector = vectorizer.vectorize([query])[0]
    keyword_vectors = vectorizer.vectorize(keywords)

    vectors = dict(zip(keywords, keyword_vectors))

    scores = calculator.calculateStrings(
        query_vector,
        vectors
    )

    print(f"\nQuery: {query}")
    print("-" * 60)

    for keyword, score in scores.items():

        relevant = keyword in test_data["relevant"]

        results.append({
            "query": query,
            "keyword": keyword,
            "score": score,
            "relevant": relevant
        })

        print(
            f"{keyword:<30} "
            f"{score:.4f} "
            f"{'Relevant' if relevant else 'Irrelevant'}"
        )

# Evaluate each similarity threshold.
print("\nTHRESHOLD EVALUATION")
print("-" * 75)

print(
    f"{'Threshold':<12}"
    f"{'TP':<6}"
    f"{'FP':<6}"
    f"{'FN':<6}"
    f"{'Precision':<12}"
    f"{'Recall':<12}"
    f"{'F1-score':<12}"
)

for threshold in thresholds:

    tp = sum(
        r["score"] >= threshold and r["relevant"]
        for r in results
    )

    fp = sum(
        r["score"] >= threshold and not r["relevant"]
        for r in results
    )

    fn = sum(
        r["score"] < threshold and r["relevant"]
        for r in results
    )

    precision = tp / (tp + fp) if tp + fp else 0
    recall = tp / (tp + fn) if tp + fn else 0

    f1 = (
        2 * precision * recall / (precision + recall)
        if precision + recall else 0
    )

    print(
        f"{threshold:<12.2f}"
        f"{tp:<6}"
        f"{fp:<6}"
        f"{fn:<6}"
        f"{precision:<12.2%}"
        f"{recall:<12.2%}"
        f"{f1:<12.2%}"
    )