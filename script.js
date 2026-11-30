
const slides = document.querySelectorAll(".slide");
const navLinks = document.querySelectorAll(".nav-link");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counter = document.getElementById("slideCounter");

let currentSlide = 0;

// SLAYDLAR ARASINDA KEÇİD

function showSlide(index) {
    if (index < 0 || index >= slides.length) return;

    currentSlide = index;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    navLinks.forEach((link, i) => {
        link.classList.toggle("active", i === currentSlide);
    });

    counter.textContent =
        `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        showSlide(Number(link.dataset.slide));
    });
});

// KLAVİATURA İLƏ İDARƏETMƏ

document.addEventListener("keydown", (event) => {
    if (event.target.tagName === "INPUT") return;

    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    }
});

// BRAUZER TERMİNALININ SİMULYASİYASI

const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

const commands = {
    help: "Mövcud əmrlər: help, about, version, pwd, ls, whoami, echo, clear, exit",

    about: "SHELL LAB — sadə tədris məqsədli Shell simulyasiyası.",

    version: "SHELL LAB versiya 1.0",

    pwd: "/home/student/shell-lab",

    ls: "Documents  Downloads  Projects  shell.py  shell.c",

    whoami: "student",

    exit: "Bu veb simulyasiyadır. Təqdimatın digər bölməsinə keçə bilərsiniz."
};

function printLine(text, className = "") {
    const line = document.createElement("p");

    line.textContent = text;

    if (className) {
        line.className = className;
    }

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const command = terminalInput.value.trim();

    if (!command) return;

    printLine("shell> " + command);

    const parts = command.split(/\s+/);
    const action = parts[0].toLowerCase();

    if (action === "clear") {
        terminalOutput.innerHTML = "";
    }

    else if (action === "echo") {
        printLine(parts.slice(1).join(" "));
    }

    else if (Object.prototype.hasOwnProperty.call(commands, action)) {
        printLine(commands[action]);
    }

    else {
        printLine("Naməlum əmr: " + action, "error");
    }

    terminalInput.value = "";
});

// İLK SLAYDI GÖSTƏR

showSlide(0);
