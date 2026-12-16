const professor = {
    name: "Professor A",
    rating: 4.5,
    difficulty: 2.8,
    wouldTakeAgain: 91,
    reviews: 42
};

document.getElementById("professor").textContent =
    professor.name;

document.getElementById("rating").textContent =
    professor.rating + " / 5";

document.getElementById("difficulty").textContent =
    "Difficulty: " + professor.difficulty + "/5";

document.getElementById("recommendation").textContent =
    "Would take again: " + professor.wouldTakeAgain + "%";

document.getElementById("reviews").textContent =
    professor.reviews + " reviews";