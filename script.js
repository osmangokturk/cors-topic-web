const button = document.getElementById("searchBtn");

button.addEventListener("click", search);

async function search() {

    const q = document.getElementById("query").value;

    const url =
        "/serpapi/?engine=google&q="
        + encodeURIComponent(q)
        + "&api_key=e6e88731c402c53e75717bfb419292ffe149e06f4795ddf2f3419b295988dc6d";

    const response = await fetch(url);

    const data = await response.json();

    const results = data.organic_results;

    if (!results || results.length < 3) {

        document.getElementById("result").innerHTML =
            "Less than three results.";

        return;
    }

    const third = results[2];

    document.getElementById("result").innerHTML =

        `<div class="result">

            <h2>${third.title}</h2>

            <a href="${third.link}" target="_blank">
                ${third.link}
            </a>

            <p>${third.snippet}</p>

        </div>`;
}