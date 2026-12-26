import json
from sklearn.feature_extraction.text import TfidfVectorizer
from preprocessing import preprocess_text
from sklearn.metrics.pairwise import cosine_similarity

# Load FAQ data
with open("data/faqs.json", "r", encoding="utf-8") as file:
    faqs = json.load(file)
#print("FIRST FAQ ANSWER:", faqs[0]["answer"])

# Extract only the questions
faq_questions = []
faq_mapping = []

for faq in faqs:
    # Add the original FAQ question
    faq_questions.append(faq["question"])
    faq_mapping.append(faq)

    # Add alternative questions
    for alternative in faq.get("alternatives", []):
        faq_questions.append(alternative)
        faq_mapping.append(faq)

print("Total FAQ questions including alternatives:", len(faq_questions))

# Create TF-IDF vectorizer
vectorizer = TfidfVectorizer(
    preprocessor=preprocess_text,
    tokenizer=lambda text: text,
    token_pattern=None
)

# Convert FAQ questions into numerical vectors
faq_vectors = vectorizer.fit_transform(faq_questions)

print("TF-IDF conversion completed!")
print("Vector shape:", faq_vectors.shape)

def find_best_match(user_question):

    # Convert the student's question into a TF-IDF vector
    question_vector = vectorizer.transform([user_question])

    # Compare it with all FAQ vectors
    similarity_scores = cosine_similarity(question_vector, faq_vectors)

    # Find the index of the highest similarity score
    best_match_index = similarity_scores.argmax()

    # Get the highest similarity score
    best_score = similarity_scores[0][best_match_index]

    # Reject questions with very low similarity
    if best_score < 0.50:
        return None, best_score

    return faq_mapping[best_match_index], best_score
if __name__ == "__main__":

    question = "Does the college have a swimming pool?"
    matched_faq, score = find_best_match(question)

    print("\nStudent Question:", question)

    if matched_faq:
        print("Matched FAQ:", matched_faq["question"])
        print("Answer:", matched_faq["answer"])
    else:
        print("No suitable FAQ found.")
        print("Please contact the college help desk.")

    print("Similarity Score:", round(score, 2))
