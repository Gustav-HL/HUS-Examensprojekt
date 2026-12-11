import csv
import json
import sqlite3
from pathlib import Path

from services.vector_extractor import Vectorizer
from services.cosine_similarity import cosineSimilarityCalculator


# Locate the existing database.
db_path = (
    Path(__file__).resolve().parents[1]
    / "repositories"
    / "HUT_DATA.db"
)

# Retrieve keywords without modifying the database.
with sqlite3.connect(
    db_path.as_uri() + "?mode=ro",
    uri=True
) as conn:
    rows = conn.execute(
        "SELECT keywords FROM Documents"
    ).fetchall()

keywords = sorted({
    item["keyword"]
    for row in rows
    for item in json.loads(row[0] or "[]")
    if item.get("keyword")
})

print(f"Unique keywords: {len(keywords)}")

# Initialize existing services.
vectorizer = Vectorizer()
calculator = cosineSimilarityCalculator()

# Define new validation queries.
queries = [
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
    "hållbara leveranskedjor"
]

# Vectorize keywords in batches.
keyword_vectors = {}

batch_size = 64

for start in range(0, len(keywords), batch_size):
    batch = keywords[start:start + batch_size]
    vectors = vectorizer.vectorize(batch)

    keyword_vectors.update(zip(batch, vectors))

    print(
        f"Vectorized "
        f"{min(start + batch_size, len(keywords))}"
        f"/{len(keywords)} keywords"
    )

# Calculate semantic similarity.
output_path = Path(__file__).with_name(
    "database_keyword_results.csv"
)

with open(
    output_path,
    "w",
    newline="",
    encoding="utf-8-sig"
) as file:

    writer = csv.writer(file)

    writer.writerow([
        "query",
        "keyword",
        "similarity",
        "rank",
        "relevant"
    ])

    for query in queries:

        query_vector = vectorizer.vectorize([query])[0]

        scores = calculator.calculateStrings(
            query_vector,
            keyword_vectors
        )

        print(f"\nQuery: {query}")
        print("-" * 60)

        for rank, (keyword, score) in enumerate(
            scores.items(),
            start=1
        ):

            writer.writerow([
                query,
                keyword,
                round(score, 6),
                rank,
                ""
            ])

            # Display the ten highest-ranked keywords.
            if rank <= 10:
                print(f"{keyword:<35} {score:.4f}")

print(f"\nResults saved to: {output_path}")