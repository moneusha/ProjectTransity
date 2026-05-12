async function translateText() {

    const text = document.getElementById("inputText").value;

    const from = document.getElementById("fromLang").value;

    const to = document.getElementById("toLang").value;

    const url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${from}|${to}`;

    const response = await fetch(url);

    const data = await response.json();

    document.getElementById("outputText").value =
    data.responseData.translatedText;
}