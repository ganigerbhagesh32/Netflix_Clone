document.addEventListener("DOMContentLoaded", () => {

    // =======================
    // SIGN IN BUTTON
    // =======================
    const signInBtn = document.querySelector(".btn-red-sm");
    signInBtn.addEventListener("click", () => {
        // Redirect to Sign In page (replace URL if needed)
        window.location.href = "signin.html";
    });

    // =======================
    // LANGUAGE SELECTOR
    // =======================
    const languageBtn = document.querySelector(".btn:not(.btn-red-sm)");
    languageBtn.addEventListener("click", () => {
        const lang = prompt("Choose a language: English / Hindi / Tamil");
        if (lang) {
            alert(`Language changed to ${lang}`);
        }
    });

    // =======================
    // GET STARTED BUTTON & EMAIL VALIDATION
    // =======================
    const emailInput = document.querySelector(".hero input[type='text']");
    const getStartedBtn = document.querySelector(".hero .btn-red");

    getStartedBtn.addEventListener("click", () => {
        const email = emailInput.value.trim();

        if (validateEmail(email)) {
           window.location.href = "movies.html"; 
        } else {
            alert("Please enter a valid email address.");
        }
    });




   

    function validateEmail(email) {
        // Simple email regex check
        const re = /\S+@\S+\.\S+/;
        return re.test(email);
    }

    // =======================
    // FAQ TOGGLE (ACCORDION)
    // =======================
    const faqBoxes = document.querySelectorAll(".faqbox");

    faqBoxes.forEach(faq => {
        faq.addEventListener("click", () => {
            const isActive = faq.classList.contains("active");

            // Close all
            faqBoxes.forEach(box => {
                box.classList.remove("active");
                box.querySelector("svg").style.transform = "rotate(0deg)";
                if (box.querySelector(".answer")) {
                    box.querySelector(".answer").remove();
                }
            });

            // Open if not already active
            if (!isActive) {
                faq.classList.add("active");
                faq.querySelector("svg").style.transform = "rotate(45deg)";

                const answer = document.createElement("div");
                answer.classList.add("answer");
                answer.style.padding = "15px 0";
                answer.style.fontSize = "18px";
                answer.style.color = "#ccc";

                // Add real answer content
                switch (faq.querySelector("span").innerText) {
                    case "What is NetFlix":
                        answer.innerText = "Netflix is a streaming service offering a wide variety of award-winning TV shows, movies, anime, documentaries, and more.";
                        break;
                    case "How much does Netflix cost?":
                        answer.innerText = "Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.";
                        break;
                    case "What can I watch on Netflix?":
                        answer.innerText = "You can watch thousands of TV shows, movies, documentaries, and Netflix Originals.";
                        break;
                    case "Where can I watch?":
                        answer.innerText = "You can watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.";
                        break;
                    default:
                        answer.innerText = "More information coming soon.";
                }

                faq.appendChild(answer);
            }
        });
    });

});
