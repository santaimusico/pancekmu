/* ==========================================================================
   SOGREENSITE — Culture • Creativity • Nature
   Vanilla JavaScript Interactions (Navigation, Search, Reveal, Back to Top)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const backToTopBtn = document.getElementById("backToTop");
    const navToggle = document.getElementById("navToggle");
    const navList = document.getElementById("navList");

    // Sticky header & Back to Top visibility
    const handleScroll = () => {
        const y = window.scrollY || window.pageYOffset;
        if (header) {
            header.classList.toggle("is-scrolled", y > 40);
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("is-visible", y > 380);
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Mobile hamburger menu
    if (navToggle && navList) {
        navToggle.addEventListener("click", () => {
            const isOpen = navList.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
            const icon = navToggle.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });

        navList.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                navList.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                const icon = navToggle.querySelector("i");
                if (icon) {
                    icon.className = "fa-solid fa-bars";
                }
            });
        });
    }

    // Scroll reveal animation
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length > 0) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Global Search Box
    const catalog = [
        { title: "Digital Technology", category: "Learning", url: "learning.html" },
        { title: "Artificial Intelligence", category: "Learning", url: "learning.html" },
        { title: "Website Development", category: "Learning", url: "learning.html" },
        { title: "Digital Marketing", category: "Learning", url: "learning.html" },
        { title: "English Learning", category: "Learning", url: "learning.html" },
        { title: "Online Business", category: "Learning", url: "learning.html" },
        { title: "AI Music Creation", category: "AI Creator", url: "ai-creator.html" },
        { title: "AI Image Generation", category: "AI Creator", url: "ai-creator.html" },
        { title: "AI Video Production", category: "AI Creator", url: "ai-creator.html" },
        { title: "AI Voice Generation", category: "AI Creator", url: "ai-creator.html" },
        { title: "AI Content Creator", category: "AI Creator", url: "ai-creator.html" },
        { title: "Indonesian Culture", category: "Culture", url: "culture.html" },
        { title: "Local Wisdom", category: "Culture", url: "culture.html" },
        { title: "Traditional Stories", category: "Culture", url: "culture.html" },
        { title: "Sasak Culture", category: "Culture", url: "culture.html" },
        { title: "Cultural Heritage", category: "Culture", url: "culture.html" },
        { title: "Environmental Education", category: "Nature", url: "nature.html" },
        { title: "Sustainable Living", category: "Nature", url: "nature.html" },
        { title: "Nature Exploration", category: "Nature", url: "nature.html" },
        { title: "Forest Conservation", category: "Nature", url: "nature.html" },
        { title: "Community Empowerment", category: "Nature", url: "nature.html" },
        { title: "HARIMASADA Community", category: "Community", url: "index.html#community" },
        { title: "About SOGREENSITE", category: "About", url: "about.html" },
        { title: "Contact SOGREENSITE", category: "Contact", url: "contact.html" }
    ];

    const searchOpenBtn = document.getElementById("searchOpenBtn");
    const searchBackdrop = document.getElementById("searchBackdrop");
    const searchCloseBtn = document.getElementById("searchCloseBtn");
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    const renderSearchResults = (query) => {
        if (!searchResults) return;
        const q = query.trim().toLowerCase();
        const items = q
            ? catalog.filter(
                  (entry) =>
                      entry.title.toLowerCase().includes(q) ||
                      entry.category.toLowerCase().includes(q)
              )
            : catalog.slice(0, 6);

        searchResults.innerHTML = "";
        if (items.length === 0) {
            searchResults.innerHTML = '<p style="color:#94A3B8;padding:10px 4px;">Tidak ditemukan topik yang cocok.</p>';
            return;
        }

        items.forEach((entry) => {
            const link = document.createElement("a");
            link.href = entry.url;
            link.className = "search-result-row";
            link.innerHTML = `<span>${entry.title}</span><span class="search-result-tag">${entry.category}</span>`;
            searchResults.appendChild(link);
        });
    };

    if (searchOpenBtn && searchBackdrop) {
        searchOpenBtn.addEventListener("click", () => {
            searchBackdrop.classList.add("is-open");
            renderSearchResults(searchInput ? searchInput.value : "");
            setTimeout(() => searchInput && searchInput.focus(), 80);
        });
    }

    if (searchCloseBtn && searchBackdrop) {
        searchCloseBtn.addEventListener("click", () => {
            searchBackdrop.classList.remove("is-open");
        });
    }

    if (searchBackdrop) {
        searchBackdrop.addEventListener("click", (e) => {
            if (e.target === searchBackdrop) {
                searchBackdrop.classList.remove("is-open");
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && searchBackdrop && searchBackdrop.classList.contains("is-open")) {
            searchBackdrop.classList.remove("is-open");
        }
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            renderSearchResults(e.target.value);
        });
    }

    // Contact form handler
    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");
    if (contactForm && formSuccess) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            formSuccess.classList.add("is-visible");
            contactForm.reset();
        });
    }
});
