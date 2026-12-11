import csv
import time
from pathlib import Path
from contextlib import redirect_stdout
from io import StringIO

from services.data_extractor import DataExtractor
from services.search_engine import SearchEngine
from services.cosine_similarity import cosineSimilarityCalculator
from repositories.database import LocalDataStorage


BASE_DIR = Path(__file__).resolve().parents[1]
DB_PATH = BASE_DIR / "repositories" / "HUT_DATA.db"

OUTPUT_PATH = (
    Path(__file__).parent / "document_keyword_results.csv"
)

THRESHOLDS = [0.39, 0.50, 0.60, 0.64, 0.70]

MAX_DOCUMENTS = 5
MAX_KEYWORDS = 5

QUERIES = [
    "förnybar energi",
    "hållbar konsumtion",
    "cirkulärt byggande",
    "minska avfall",
    "lokal livsmedelsproduktion",
    "hållbar stadsutveckling",
    "klimatsmarta resor",
    "biologisk mångfald",
    "social inkludering",
    "offentlig upphandling",
    "företagssamverkan",
    "hållbara affärsmodeller",
    "energieffektiva byggnader",
    "krisberedskap",
    "minska matsvinn",
    "återanvändning av material",
    "hållbar textilproduktion",
    "jämlik tillgång till idrott",
    "lokala samarbeten",
    "hållbara leveranskedjor",
]


def run_validation():
    """Evaluate semantic keyword matching in ranked documents."""

    print("Initializing components...")

    database = LocalDataStorage(DB_PATH)
    data_extractor = DataExtractor()

    search_engine = SearchEngine(
        data_extractor,
        database
    )

    vectorizer = data_extractor._vectorizer
    calculator = cosineSimilarityCalculator()

    keyword_cache = {}
    results = []

    for query in QUERIES:
        print(f"\nQuery: {query}")

        search_start = time.perf_counter()

        # Suppress verbose search engine output.
        with redirect_stdout(StringIO()):
            processed_query = search_engine.process_query(query)
            search_result = search_engine.search(processed_query)

        search_time = time.perf_counter() - search_start

        if not search_result:
            print("No documents found.")
            continue

        ranked_documents, _ = search_result

        documents = ranked_documents[:MAX_DOCUMENTS]

        print(f"Documents found: {len(documents)}")

        query_vector = vectorizer.vectorize([query])[0]

        for document_rank, document in enumerate(documents, 1):

            document_id = document["doc_id"]
            title = document["title"]

            keywords = list(dict.fromkeys(
                item["keyword"].strip()
                for item in document.get("keywords", [])
                if isinstance(item, dict)
                and item.get("keyword")
                and item["keyword"].strip()
            ))

            if not keywords:
                print(f"No keywords: {title}")
                continue

            semantic_start = time.perf_counter()

            # Reuse previously calculated keyword vectors.
            missing_keywords = [
                keyword for keyword in keywords
                if keyword not in keyword_cache
            ]

            if missing_keywords:
                vectors = vectorizer.vectorize(missing_keywords)

                keyword_cache.update(
                    zip(missing_keywords, vectors)
                )

            keyword_vectors = {
                keyword: keyword_cache[keyword]
                for keyword in keywords
            }

            similarities = calculator.calculateStrings(
                query_vector,
                keyword_vectors
            )

            semantic_time = (
                time.perf_counter() - semantic_start
            )

            lexical_matches = {
                str(item["document_keyword"]).strip().casefold()
                for item in document.get("matched_keywords", [])
                if item.get("document_keyword")
            }

            print(f"\nDocument {document_rank}: {title}")

            for keyword_rank, (keyword, score) in enumerate(
                similarities.items(), 1
            ):

                row = {
                    "query": query,
                    "document_id": document_id,
                    "document_title": title,
                    "file_path": document.get("file_path", ""),
                    "document_rank": document_rank,
                    "document_score": document["score"],
                    "keyword": keyword,
                    "similarity": round(score, 6),
                    "keyword_rank": keyword_rank,
                    "lexical_match": int(
                        keyword.casefold() in lexical_matches
                    ),
                    "search_time": round(search_time, 4),
                    "semantic_time": round(semantic_time, 4),
                    "relevant": "",
                }

                for threshold in THRESHOLDS:
                    row[f"threshold_{threshold:.2f}"] = int(
                        score >= threshold
                        and keyword_rank <= MAX_KEYWORDS
                    )

                results.append(row)

                if keyword_rank <= MAX_KEYWORDS:
                    print(f"  {keyword}: {score:.4f}")

    if not results:
        print("No results to export.")
        return

    with open(
        OUTPUT_PATH,
        "w",
        newline="",
        encoding="utf-8-sig"
    ) as file:

        writer = csv.DictWriter(
            file,
            fieldnames=list(results[0].keys())
        )

        writer.writeheader()
        writer.writerows(results)

    print("\nValidation completed.")
    print(f"Total keyword comparisons: {len(results)}")
    print(f"Unique cached keywords: {len(keyword_cache)}")
    print(f"Results saved to: {OUTPUT_PATH}")


if __name__ == "__main__":
    run_validation()