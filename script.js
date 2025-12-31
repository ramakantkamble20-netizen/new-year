const questions = [
    "TUMHARA NAAM KYA HAIN",
    "Tumhari age kya hai?",
    "Tum future ko seriously lete ho?",
    "Tum roz mehnat karte ho?",
    //   "Tumhe lagta hai duniya safe hai?"
];

let i = 0;

const q = document.getElementById("question");
const a = document.getElementById("answer");
const bar = document.getElementById("bar");

q.innerText = questions[i];

function nextQuestion() {
    if (!a.value.trim()) return;

    i++;
    bar.style.width = (i / questions.length) * 100 + "%";

    if (i < questions.length) {
        q.innerText = questions[i];
        a.value = "";
    } else {
        endWorld();
    }
}

function endWorld() {
    document.querySelector(".card").style.display = "none";
    document.getElementById("loader").classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("loader").classList.add("hidden");
        startChaos();
    }, 2500);
}

function startChaos() {
    const chaos = document.getElementById("chaos");
    const textEl = document.getElementById("finalText");

    chaos.classList.add("show");

    const message = "FUTURE KO CHHODO  26 MAIN TO DUNIYA KHATAM HAI";
    let index = 0;

    const typer = setInterval(() => {
        textEl.textContent += message[index];
        textEl.setAttribute("data-text", textEl.textContent);
        index++;

        if (index === message.length) {
            clearInterval(typer);
        }
    }, 80);
}
