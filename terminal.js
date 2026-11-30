
let currentShell = "python";
let currentDirectory = "/shell-lab";
let folders = ["/shell-lab/python", "/shell-lab/c"];
let history = {
    python: [],
    c: []
};

function selectShell(language, button) {
    currentShell = language;

    document.querySelectorAll(".language-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    document.getElementById("terminalTitle").textContent =
        language === "python" ? "Python Shell" : "C Shell";

    currentDirectory = "/shell-lab";

    document.getElementById("output").textContent =
        language.toUpperCase() + " Shell-ə xoş gəlmisiniz!\nƏmrləri görmək üçün help yazın.";

    renderHistory();
}

function renderHistory() {
    document.getElementById("output").textContent =
        history[currentShell].join("\n");
}

function runCommand() {
    const input = document.getElementById("commandInput");
    const command = input.value.trim();

    if (!command) return;

    const parts = command.split(" ");
    const action = parts[0].toLowerCase();
    const argument = parts.slice(1).join(" ");
    let result = "";

    switch (action) {
        case "help":
            result = "Mövcud əmrlər:\nhelp, pwd, ls, cd, mkdir, echo, whoami, date, version, clear, exit";
            break;

        case "pwd":
            result = currentDirectory;
            break;

        case "ls":
            result = folders
                .filter(folder => folder.startsWith(currentDirectory + "/"))
                .map(folder => folder.slice(currentDirectory.length + 1))
                .join("\n") || "Qovluq boşdur.";
            break;

        case "echo":
            result = argument;
            break;

        case "mkdir":
            if (!argument) {
                result = "İstifadə: mkdir qovluq_adı";
            } else if (folders.includes(currentDirectory + "/" + argument)) {
                result = "Bu qovluq artıq mövcuddur.";
            } else {
                folders.push(currentDirectory + "/" + argument);
                result = "Qovluq yaradıldı: " + argument;
            }
            break;

        case "cd":
            if (!argument) {
                result = "İstifadə: cd qovluq_adı";
            } else if (argument === "..") {
                currentDirectory =
                    currentDirectory.substring(0, currentDirectory.lastIndexOf("/")) || "/";
                result = "Qovluq dəyişdirildi.";
            } else if (folders.includes(currentDirectory + "/" + argument)) {
                currentDirectory += "/" + argument;
                result = "Qovluq dəyişdirildi.";
            } else {
                result = "Qovluq tapılmadı.";
            }
            break;

        case "whoami":
            result = "student";
            break;

        case "date":
            result = new Date().toLocaleString("az-AZ");
            break;

        case "version":
            result = currentShell.toUpperCase() + " Shell Simulator 1.0";
            break;

        case "clear":
            history[currentShell] = [];
            renderHistory();
            input.value = "";
            return;

        case "exit":
            result = "Shell sessiyası bağlandı.";
            break;

        default:
            result = "Naməlum əmr: " + command;
    }

    history[currentShell].push(
        "shell> " + command + "\n" + result
    );

    renderHistory();
    input.value = "";

    const output = document.getElementById("output");
    output.scrollTop = output.scrollHeight;
}

document.getElementById("commandInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            runCommand();
        }
    });
