from flask import Flask, request, jsonify
from flask_cors import CORS
from faq_matcher import find_best_match

app = Flask(__name__)

CORS(app)


@app.route("/chat", methods=["POST"])
def chat():
    try:
        # Check whether the request contains JSON
        if not request.is_json:
            return jsonify({"error": "Invalid request data"}), 400

        # Read the JSON data
        data = request.get_json(silent=True)

        # Check whether valid JSON was received
        if not isinstance(data, dict):
            return jsonify({"error": "Invalid request data"}), 400

        # Get the student's question
        user_question = data.get("question", "")

        if not isinstance(user_question, str):
            return jsonify({"error": "Question must be text"}), 400

        user_question = user_question.strip()

        # Check for an empty question
        if not user_question:
            return jsonify({"error": "Please enter a question"}), 400

        # Find the best matching FAQ
        matched_faq, score = find_best_match(user_question)

        if matched_faq:
            response = matched_faq["answer"]
        else:
            response = "Sorry, I couldn't find a suitable answer. Please contact the college help desk."

        return jsonify({
            "answer": response,
            "similarity": round(float(score), 2)
        })

    except Exception as error:
        print("ERROR:", error)

        return jsonify({
            "error": "Something went wrong. Please try again later."
        }), 500
    
@app.route("/")
def home():
    return "DoubtBot backend is running!"

if __name__ == "__main__":
    app.run(debug=True)