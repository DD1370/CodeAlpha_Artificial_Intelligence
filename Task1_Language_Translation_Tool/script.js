
const translateBtn = document.getElementById("translateBtn");

translateBtn.addEventListener("click", async () => {

    // 1. Get the input text
    const inputText = document.getElementById("inputText").value;

    // 2. Get the output textarea
    const outputText = document.getElementById("outputText");

    // 3. Get selected languages
    const sourceLanguage = document.getElementById("sourceLanguage").value;
    const targetLanguage = document.getElementById("targetLanguage").value;

    // 4. Check whether input is empty
    if (inputText.trim() === "") {
        outputText.value = "Please enter some text!";
        return;
    }

    // 5. Check whether languages are the same
    if (sourceLanguage === targetLanguage) {
        outputText.value = "Please select different languages.";
        return;
    }

    try {

        translateBtn.disabled = true;
        translateBtn.textContent = "Translating...";

        // 6. Prepare the API request
        const params = new URLSearchParams({
            q: inputText,
            langpair: `${sourceLanguage}|${targetLanguage}`
        });

        // 7. Send request to MyMemory
        const response = await fetch(
            `https://api.mymemory.translated.net/get?${params}`
        );

        if (!response.ok) {
            throw new Error("Translation service unavailable.");
        }

        // 8. Convert response into JSON
        const data = await response.json();
        console.log(data);

        // 9. Display translation
        if (data.responseStatus === 200 && !data.quotaFinished) {
            outputText.value = data.responseData.translatedText;
        } else {
            outputText.value = data.responseDetails || "Translation unavailable.";
        }

    } catch (error) {

        outputText.value = "Something went wrong. Please try again.";
        console.error(error);

    } finally {

        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";

    }

});
