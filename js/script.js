// ===============================
// SELECT REQUIRED ELEMENTS
// ===============================

// All form steps
const steps = document.querySelectorAll(".form-step");

// Next buttons
const nextBtns = document.querySelectorAll(".next-btn");

// Previous buttons
const prevBtns = document.querySelectorAll(".prev-btn");

// Progress bar
const progressBar = document.getElementById("progressBar");

// Step indicator circles
const circles = document.querySelectorAll(".step-circle");

// Password input
const passwordInput = document.querySelector('input[type="password"]');

// Password strength bar
const strengthBar = document.getElementById("passwordStrength");

// Current active step
let currentStep = 0;


// ===============================
// SHOW CURRENT STEP
// ===============================

function showStep(step) {

    // Hide all steps
    steps.forEach((item) => {

        item.classList.remove("active");

    });

    // Show current step
    steps[step].classList.add("active");

    // Update progress percentage

    let progress = ((step + 1) / steps.length) * 100;

    progressBar.style.width = `${progress}%`;

    progressBar.innerText = `Step ${step + 1}`;

    // Update step circles
    updateCircles();
}


// ===============================
// UPDATE STEP CIRCLES
// ===============================

function updateCircles() {

    circles.forEach((circle, index) => {

        // Remove active state first
        circle.classList.remove("active-circle");

        // Activate completed/current steps
        if (index <= currentStep) {

            circle.classList.add("active-circle");

        }

    });

}


// ===============================
// NEXT BUTTON FUNCTIONALITY
// ===============================

nextBtns.forEach((button) => {

    button.addEventListener("click", () => {

        // Get all inputs in current step
        const inputs =
            steps[currentStep].querySelectorAll("input");

        let valid = true;

        // Validate every input
        inputs.forEach((input) => {

            if (input.value.trim() === "") {

                valid = false;

                input.classList.add("is-invalid");

            } else {

                input.classList.remove("is-invalid");

            }

        });

        // Move only if valid
        if (valid && currentStep < steps.length - 1) {

            currentStep++;

            showStep(currentStep);

        }

    });

});


// ===============================
// PREVIOUS BUTTON FUNCTIONALITY
// ===============================

prevBtns.forEach((button) => {

    button.addEventListener("click", () => {

        if (currentStep > 0) {

            currentStep--;

            showStep(currentStep);

        }

    });

});


// ===============================
// PASSWORD STRENGTH METER
// ===============================

if (passwordInput) {

    passwordInput.addEventListener("input", () => {

        let length = passwordInput.value.length;

        let strength = (length / 12) * 100;

        if (strength > 100) {

            strength = 100;

        }

        strengthBar.style.width = `${strength}%`;

        // Weak Password
        if (length < 4) {

            strengthBar.className =
                "progress-bar bg-danger";

            strengthBar.innerText = "Weak";

        }

        // Medium Password
        else if (length < 8) {

            strengthBar.className =
                "progress-bar bg-warning";

            strengthBar.innerText = "Medium";

        }

        // Strong Password
        else {

            strengthBar.className =
                "progress-bar bg-success";

            strengthBar.innerText = "Strong";

        }

    });

}


// ===============================
// INITIALIZE FORM
// ===============================

showStep(currentStep);