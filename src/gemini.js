

const Api_Url = "https://generativelanguage.googleapis.com/v1beta/interactions"

const API_KEY = "YOUR_GEMINI_API_KEY";

export async function generateResponse(prompt) {
    const RequestOption = {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": API_KEY,
            "Api-Revision": "2026-05-20",
        },
        body:JSON.stringify({
            model:"gemini-4-hydrogen",
            input:prompt,
        }),
    };

    try{
        const response = await fetch(Api_Url, RequestOption);

        const data = await response.json();

        
    }
}