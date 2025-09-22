import requests

API_KEY = "AIzaSyBxxLAIqSAHxxMz4h6PbLsAEq7cyYpxKWs"
URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

def chat():
    print("🤖 Gemini Chatbot (type 'quit' to exit)\n")
    while True:
        user_input = input("You: ")
        if user_input.lower() == "quit":
            break

        data = {
            "contents": [
                {"parts": [{"text": user_input}]}
            ]
        }

        headers = {
            "Content-Type": "application/json",
            "X-goog-api-key": API_KEY
        }

        response = requests.post(URL, headers=headers, json=data).json()

        try:
            reply = response["candidates"][0]["content"]["parts"][0]["text"]
        except:
            reply = "⚠️ Error in response."

        print("Bot:", reply, "\n")

chat()
