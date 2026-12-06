/* =============================================================
   Student Portal - script.js
   1. Small helpers
   2. Sign in
   3. Show the password
   4. The dashboard greeting and Sign out
   5. GPA calculator
   6. Start the page
   ============================================================= */

/* ---------- 1. Small helpers ---------- */

function byId(id) {
    return document.getElementById(id);
}

function isOnlyDigits(text) {
    var i = 0;

    if (text.length === 0) {
        return false;
    }
    while (i < text.length) {
        var letter = text.charAt(i);
        if (letter < "0" || letter > "9") {
            return false;
        }
        i = i + 1;
    }

    return true;
}

function looksLikeEmail(text) {
    var at = text.indexOf("@");
    var dot = text.lastIndexOf(".");

    if (at < 1) {
        return false;
    }
    if (dot < at + 2) {
        return false;
    }
    if (dot === text.length - 1) {
        return false;
    }

    return true;
}

function showMessage(box, text, kind) {
    box.textContent = text;
    box.className = "result";

    if (kind === "error") {
        box.className = "result result-error";
    }
    if (kind === "ok") {
        box.className = "result result-ok";
    }
}

/* ---------- 2. Sign in ---------- */

/* The check runs in the browser only. There is no server, so the
   fields are compared with the rules below and nothing else. */

function checkSignIn(event) {
    event.preventDefault();

    var number = byId("studentId").value;
    var email = byId("studentEmail").value;
    var password = byId("studentPassword").value;
    var level = byId("studentLevel").value;
    var answer = byId("loginResult");

    if (number.length === 0) {
        showMessage(answer, "Please write your student number.", "error");
        byId("studentId").focus();
        return;
    }
    if (isOnlyDigits(number) === false || number.length !== 9) {
        showMessage(answer, "The student number is 9 digits, numbers only.", "error");
        byId("studentId").focus();
        return;
    }
    if (looksLikeEmail(email) === false) {
        showMessage(answer, "That email does not look right. Example: you@university.edu", "error");
        byId("studentEmail").focus();
        return;
    }
    if (password.length < 8) {
        showMessage(answer, "The password needs at least 8 characters.", "error");
        byId("studentPassword").focus();
        return;
    }
    if (level.length === 0) {
        showMessage(answer, "Please choose your level.", "error");
        byId("studentLevel").focus();
        return;
    }

    /* The name and the level are kept for this visit only, so the
       dashboard can greet the student. The password is not kept. */
    window.sessionStorage.setItem("portalNumber", number);
    window.sessionStorage.setItem("portalEmail", email);
    window.sessionStorage.setItem("portalLevel", level);

    showMessage(answer, "Thank you. Opening your dashboard...", "ok");
    window.setTimeout(function () {
        window.location.href = "dashboard.html";
    }, 600);
}

/* ---------- 3. Show the password ---------- */

function togglePassword() {
    var field = byId("studentPassword");

    if (byId("showPassword").checked) {
        field.type = "text";
    } else {
        field.type = "password";
    }
}

/* ---------- 4. The dashboard greeting and Sign out ---------- */

function greetStudent() {
    var line = byId("welcomeLine");
    var number = window.sessionStorage.getItem("portalNumber");
    var email = window.sessionStorage.getItem("portalEmail");
    var level = window.sessionStorage.getItem("portalLevel");

    if (number === null) {
        line.textContent = "Nobody is signed in on this device. Open the sign-in page to add your details, or read the sample data below.";
        return;
    }

    line.textContent = "Signed in as " + email + " · student number " + number + " · " + level + ".";
}

function signOut() {
    window.sessionStorage.removeItem("portalNumber");
    window.sessionStorage.removeItem("portalEmail");
    window.sessionStorage.removeItem("portalLevel");
    window.location.href = "index.html";
}

/* ---------- 5. GPA calculator ---------- */

/* The grades that are printed in the table, in the same order as the
   calculator rows. The page fills the dropdowns with them first. */
var RECORDED_GRADES = ["4.00", "3.70", "3.30", "3.00", "3.70", "4.00", "3.30"];

var ROW_COUNT = 7;

function fillRecordedGrades() {
    var i = 0;

    while (i < ROW_COUNT) {
        var select = byId("grade" + (i + 1));
        if (select !== null) {
            select.value = RECORDED_GRADES[i];
        }
        i = i + 1;
    }
}

function calculateGpa(event) {
    if (event !== undefined) {
        event.preventDefault();
    }

    var pointsTotal = 0;
    var creditsTotal = 0;
    var coursesCounted = 0;
    var answer = byId("gpaResult");
    var i = 0;

    while (i < ROW_COUNT) {
        var select = byId("grade" + (i + 1));
        var creditsBox = byId("credits" + (i + 1));

        if (select !== null && creditsBox !== null) {
            var points = Number(select.value);
            var credits = Number(creditsBox.value);

            if (points >= 0) {
                if (credits < 0 || isNaN(credits)) {
                    answer.textContent = "The credit hours must be a number, 0 or more.";
                    return;
                }
                if (credits > 0) {
                    pointsTotal = pointsTotal + (points * credits);
                    creditsTotal = creditsTotal + credits;
                    coursesCounted = coursesCounted + 1;
                }
            }
        }
        i = i + 1;
    }

    if (creditsTotal === 0) {
        answer.textContent = "No course is counted yet. Pick a grade and give the course its credit hours.";
        return;
    }

    var gpa = pointsTotal / creditsTotal;
    gpa = Math.round(gpa * 100) / 100;

    answer.textContent = "GPA: " + gpa.toFixed(2) + " / 4.00   ·   " + creditsTotal + " credit hours   ·   " + coursesCounted + " courses counted";

    /* The three cards at the top of the page follow the calculator. */
    if (byId("statGpa") !== null) {
        byId("statGpa").textContent = gpa.toFixed(2);
        byId("statCredits").textContent = creditsTotal;
        byId("statCourses").textContent = coursesCounted;
    }
}

function clearGpaAnswer() {
    /* The reset button puts the fields back, so the old answer is wrong now. */
    window.setTimeout(function () {
        byId("gpaResult").textContent = "Press Calculate to see your GPA.";
    }, 0);
}

/* ---------- 6. Start the page ---------- */

function startPage() {
    if (byId("loginForm") !== null) {
        byId("loginForm").addEventListener("submit", checkSignIn);
        byId("showPassword").addEventListener("change", togglePassword);
        byId("loginForm").addEventListener("reset", function () {
            showMessage(byId("loginResult"), "The result of the check appears here.", "plain");
        });
    }

    if (byId("welcomeLine") !== null) {
        greetStudent();
    }

    if (byId("signOutBtn") !== null) {
        byId("signOutBtn").addEventListener("click", signOut);
    }

    if (byId("gpaForm") !== null) {
        byId("gpaForm").addEventListener("submit", calculateGpa);
        byId("gpaForm").addEventListener("reset", clearGpaAnswer);
        fillRecordedGrades();
        calculateGpa();
    }
}

window.addEventListener("load", startPage);
