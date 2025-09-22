const fetch = require("node-fetch");

const API_KEY = "AIzaSyBxxLAIqSAHxxMz4h6PbLsAEq7cyYpxKWs";
const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

async function chat() {
  const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
  });

  function ask() {
    readline.question("You: ", async (input) => {
      if (input.toLowerCase() === "quit") {
        readline.close();
        return;
      }

      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": API_KEY
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: input }] }]
        })
      });

      const result = await response.json();

      try {
        console.log("Bot:", result.candidates[0].content.parts[0].text, "\n");
      } catch {
        console.log("⚠️ Error in response.\n");
      }

      ask();
    });
  }

  ask();
}

chat();
