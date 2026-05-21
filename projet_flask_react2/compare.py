import Levenshtein
from fuzzywuzzy import fuzz

def compare_strings(string1, string2):
    distance = Levenshtein.distance(string1, string2)
    similarity_ratio = fuzz.token_set_ratio(string1, string2, force_ascii=False)

    # Effectuer des calculs supplémentaires ou appliquer des ajustements en fonction de vos besoins
    return distance, similarity_ratio

# Exemple d'utilisation
text1 = "STATUT"
text2 = "STATUT"


distance, similarity_score = compare_strings(text1, text2)
print("Distance:", distance)
print("Similarity Score:", similarity_score)