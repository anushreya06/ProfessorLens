function addProfessorButtons() {

    const instructors = document.querySelectorAll(
        'td[data-property="instructor"]'
    );

    instructors.forEach(function (instructor) {

        if (instructor.querySelector(".professorlens-button")) {
            return;
        }

        const name = instructor.textContent
            .replace(/\(Primary\)/g, "")
            .trim();

        if (name === "" || name === "TBA") {
            return;
        }

        const button = document.createElement("button");

        button.type = "button";
        button.className = "professorlens-button";
        button.textContent = "★ View Ratings";

button.addEventListener("click", function (event) {

    event.stopPropagation();

    openProfessorCard(normalizeProfessorName(name));

});

        instructor.appendChild(button);
        const searchButton = document.createElement("button");

searchButton.type = "button";

searchButton.className = "professorlens-button";

searchButton.textContent = "Search RMP ↗";

searchButton.addEventListener("click", function (event) {

    event.stopPropagation();

    const query = name +
        " Georgia State University site:ratemyprofessors.com";

    const url = "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    window.open(url, "_blank", "noopener,noreferrer");

});

instructor.appendChild(searchButton);

    });
}

const observer = new MutationObserver(addProfessorButtons);

observer.observe(document.body, {
    childList: true,
    subtree: true
});

addProfessorButtons();

function openProfessorCard(name) {

    const existingCard = document.getElementById(
        "professorlens-card"
    );

    if (existingCard) {
        existingCard.remove();
    }

    const card = document.createElement("dialog");

    card.id = "professorlens-card";

    card.innerHTML = `
        <button type="button" id="pl-close">×</button>

        <h2>ProfessorLens</h2>

        <h3 id="pl-name"></h3>

        <p>Georgia State University</p>

        <div class="pl-rating">
            <h4>Overall Rating</h4>
            <h1>— / 5</h1>
        </div>

        <p>Difficulty: Not available</p>
        <p>Would take again: Not available</p>
        <p>Review count: Not available</p>

        <p class="pl-notice">
            Live rating source not connected yet.
        </p>

        <button type="button" id="pl-search">
            Search Rate My Professors
        </button>
    `;

    document.body.appendChild(card);

    card.querySelector("#pl-name").textContent = name;

    card.querySelector("#pl-close")
        .addEventListener("click", function () {
            card.close();
        });

    card.querySelector("#pl-search")
        .addEventListener("click", function () {

            const query = name +
                " Georgia State University site:ratemyprofessors.com";

            const url = "https://www.google.com/search?q=" +
                encodeURIComponent(query);

            window.open(url, "_blank", "noopener,noreferrer");

        });

    card.addEventListener("close", function () {
        card.remove();
    });

    card.showModal();
}
function normalizeProfessorName(name) {

    let cleanName = name
        .replace(/(?:\s*\([^()]*\))+\s*$/, "")
        .trim();

    const parts = cleanName.split(",");

    if (parts.length === 2) {

        const lastName = parts[0].trim();
        const firstName = parts[1].trim();

        cleanName = firstName + " " + lastName;
    }

    return cleanName;
}