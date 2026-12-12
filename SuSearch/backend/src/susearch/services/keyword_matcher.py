from difflib import SequenceMatcher
from pathlib import Path

class KeywordMatcher:
    """
    Checks keyword matching by checking string character overlap/similarity of search query and stored database documents.
    """
    def __init__(self, document_list: list, fuzzy_match_limit: float = 0.85):
        self.document_list = document_list
        self.fuzzy_match_limit = fuzzy_match_limit
        
    def metadata_match(self, query_text, doc_row):
        """
        Check matches of certain sepsific datafields: Title, date and Author.

            Args:
                query_text(str): the user written search query, only a search query never a document.
                doc_row(dict): data from a document
            Returns:
                bool: True if a match found else False.
        """

        query = query_text.strip().lower()
        metadata = doc_row.get("metadata") or {}
        date_from_db = str(metadata.get("creation_date") or "")

        # only use the first 10 characters of the date to remove the timestamp parts
        year_month_day = date_from_db[:10]

        # If a matching date is found return True, skip the looping.
        if year_month_day and query == year_month_day:
            return True

        name = (doc_row.get("name") or "").lower()
        author = (metadata.get("author") or "").lower()

        meta_match_list = [
            name,
            Path(name).stem,
            author,
        ]
        
        for metadata in meta_match_list:
            if not metadata:
                continue
            # Using 85% Fuzzy match so misspellings or small alterations are valid  
            if SequenceMatcher(None, query, metadata).ratio() >= self.fuzzy_match_limit:
                return True

        return False
    
    def score_keywords(self, query_keywords: list, document_keywords: list, key_name: str = "keyword"):
        """ 
        Loop through keywords from query and documents check for perfect matches, it not a perfect match check the ratio of matching characters.

            Args:
                query_keywords (list): The search query keywords.
                document_keywords (list): The document keywords.
            Returns:
                float: average score from keywords matching.
                dict: the Mached keywords and the matching score for each word.
        """
        if not query_keywords or not document_keywords:
            return 0.0, []

        total_score = 0.0
        matched_keywords = []

        # relevance_score = doc_item.get("relevance_score", 0.0)
        # relevance = 1.0 + relevance_score * 3

        # print(relevance)


        for query_item in query_keywords:
            query_keyword = query_item[key_name].strip().lower()
            match = 0.0
            match_document_keywords = None
            
            for doc_item in document_keywords:
                document_keyword = doc_item[key_name].strip().lower()
                # print(document_keyword)
                if query_keyword == document_keyword:
                    match = 1.0
                    match_document_keywords = doc_item[key_name]
                    break

                ratio = SequenceMatcher(None, query_keyword, document_keyword).ratio()
                if ratio >= self.fuzzy_match_limit and ratio > match:
                    match = ratio
                    match_document_keywords = document_keyword

                    # print(match_document_keywords, document_keyword )

            total_score += match
            if match_document_keywords:
                matched_keywords.append({
                    "query_keyword": query_item[key_name],
                    "document_keyword": match_document_keywords,
                    "score": round(match, 3),
                })

        return round(total_score / len(query_keywords), 4), matched_keywords

    def word_evaluator(self, matched_ner: list[dict], query_ner: list, entity_doc_counts: dict[str, int] | None = None, total_docs: int = 0):
        """
        Evaluate the matched entities based on their prevalence in the database. Regular words are less valued as they are not spesific.

        Args:
            matched_ner(list of dicts): The matches found.
            query_ner(list): The entities found in the search query.
            entity_doc_counts(dict): A dictionary with all counted entities in whole database with: entity + amount of times found.
            total_docs(int): Lengnth of document amount.
        
        Returns: 
            float: Returns a score formated based on the prevalence rules.
        """
        best_per_query_entity = {}

        #  List of prevalent words that should be low value scores
        GENERIC_ENTITIES = {
            "region", "kommunal", "läns", 
        }

        for match in matched_ner:
            query_entity = match["query_keyword"].lower().strip()
            matched_doc_entity = match["document_keyword"].lower().strip()

            # Get rid of the random "s" endings on words to lower the scores for similar words ie: Skåne Skånes
            normalized_entity = matched_doc_entity[:-1] if len(matched_doc_entity) > 4 and matched_doc_entity.endswith("s") else matched_doc_entity

            score_penalty = 1.0


            if normalized_entity in GENERIC_ENTITIES:
                score_penalty = 0.20

            elif entity_doc_counts and total_docs > 0:
                doc_count = max(entity_doc_counts.get(matched_doc_entity, 0), entity_doc_counts.get(normalized_entity, 0))

                if doc_count > 1:
                    doc_ratio = doc_count / total_docs
                    score_penalty = max(0.10, (1.0 - doc_ratio) ** 2)

            adjusted_score = match["score"] * score_penalty

            if query_entity not in best_per_query_entity or adjusted_score > best_per_query_entity[query_entity]["score"]:
                best_per_query_entity[query_entity] = {
                    **match,
                    "score": round(adjusted_score, 4)
                }

        matched_ner = list(best_per_query_entity.values())
        scores = sorted((m["score"] for m in matched_ner), reverse=True)

        if len(scores) == 1:
            ner_score = scores[0]
        else:
            extra_bonus = sum(scores[1:]) / max(1, len(query_ner) - 1)
            ner_score = (0.80 * scores[0]) + (0.20 * extra_bonus)

        return round(min(1.0, ner_score), 4), matched_ner
    
    def score_ner_chunks(self, query_ner: list, doc_chunks_ner: list[list], entity_doc_counts: dict | None = None, total_docs: int = 0):
        """
        Combine chunk NER entities for one document and score against query NER.

            Args:
                query_ner(list): The ner entities from the search query.
                doc_chunks_ner(list of lists): All ner entities from the database.
                entity_doc_counts(dict): The prevalence of entities in database counted.
                total_docs(int): The number of documents in the database.

            Returns:
                (touple): From wordl_evaluator() return the score and matching ner entity.
        
        """
        if not query_ner or not doc_chunks_ner:
            return 0.0, []

        combine_document_ner = [entity for chunk in doc_chunks_ner if chunk for entity in chunk]
        if not combine_document_ner:
            return 0.0, []

        # Skip the first return value from score keywords as it is more relevant for keyword scoring. Might change later!
        _, matched_ner = self.score_keywords(query_ner, combine_document_ner, key_name="word")
        if not matched_ner:
            return 0.0, []

        return self.word_evaluator(matched_ner=matched_ner, query_ner=query_ner, entity_doc_counts=entity_doc_counts, total_docs=total_docs)
     
    def match(self, query_keywords: list) -> list[dict]:
        """
        Loop through the list of keywords use the score_keywords() function to find and score the matches .

            Args:
                query_keywords (list): The search query keywords.
            Returns:
                List of dicts: The resulting maches and the general match score.
        """
        results = []

        for document_keywords in self.document_list:
            score, matched_keywords = self.score_keywords(query_keywords, document_keywords)

            results.append({
                "score": score,
                "matched_keywords": matched_keywords,
                "keywords": document_keywords,
            })

            # print(results)

        return results
