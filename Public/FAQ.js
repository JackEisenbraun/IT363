fetch("/api/faqs")
    .then(response => response.json())
    .then(faqs => {
        const container = document.getElementById("faqSlides");

        faqs.forEach(function(faq) {
            const slide = document.createElement("section");
            slide.className = "faq-slide";

            const question = document.createElement("h3");
            question.textContent = faq.question;

            const answer = document.createElement("p");
            answer.textContent = faq.answer;

            slide.appendChild(question);
            slide.appendChild(answer);
            container.appendChild(slide);
        });

        const slides = document.querySelectorAll(".faq-slide");
        const controls = document.querySelector(".faq-controls");
        const count = document.getElementById("faqCount");

        if (slides.length === 0) {
            container.textContent = "No FAQs available.";
            return;
        }

        let current = 0;

        function showFAQ(index) {
            current = (index + slides.length) % slides.length;

            slides.forEach(function(slide, i) {
                slide.hidden = i !== current;
            });

            count.textContent = (current + 1) + " / " + slides.length;
        }

        let timer = setInterval(function() {
            showFAQ(current + 1);
        }, 7000);

        document.getElementById("faqPrevious").onclick = function() {
            clearInterval(timer);
            showFAQ(current - 1);
        };

        document.getElementById("faqNext").onclick = function() {
            clearInterval(timer);
            showFAQ(current + 1);
        };

        controls.hidden = false;
        showFAQ(0);
    })
    .catch(function() {
        document.getElementById("faqSlides").textContent =
            "Unable to load FAQs.";
    });
