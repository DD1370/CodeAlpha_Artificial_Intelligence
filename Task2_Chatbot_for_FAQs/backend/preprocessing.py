import nltk
import string
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer

def preprocess_text(text):

    # Convert text to lowercase
    text = text.lower()

    # Remove punctuation
    text = text.translate(str.maketrans("", "", string.punctuation))

    # Split text into individual words
    words = word_tokenize(text)

    # Get English stopwords
    stop_words = set(stopwords.words("english"))

    # Preserve words that can change the meaning of a question
    stop_words.difference_update({"not", "no", "nor"})
            
    # Keep only meaningful words
    words = [word for word in words if word not in stop_words]

    # Apply stemming to words
    stemmer = PorterStemmer()
    words = [stemmer.stem(word) for word in words]

    return words

if __name__ == "__main__":

    question = "I have not paid my college fees"

    result = preprocess_text(question)

    print("Original Question:", question)
    print("Processed Question:", result)