/* ==========================================================================
   JavaScript-lager
   Kopplas via data-js-* attribut i HTML enligt:
   ACTION (data-js-action) -> DATA (data-js-info) -> TARGET (data-js-target)
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", function () {

      // 1. OM MIG (index.html): Visa / dölj extra text om intressen
      const bioButton = document.querySelector('[data-js-action="toggle-bio"]');
      const bioTarget = document.querySelector('[data-js-target="bio-details"]');
  
      if (bioButton && bioTarget) {
          bioButton.addEventListener("click", function () {
              if (bioTarget.textContent === "") {
                  bioTarget.textContent = "På fritiden tycker jag om att koda egna sidoprojekt, träna och lära mig mer om webbutveckling.";
                  bioButton.textContent = "Dölj mina intressen";
              } else {
                  bioTarget.textContent = "";
                  bioButton.textContent = "Läs mer om mina intressen";
              }
          });
      }
  
      // 2. KOMPETENSER (kompetenser.html): Filtrera kompetenskort
      const filterButtons = document.querySelectorAll('[data-js-action="filter-skills"]');
      const skillCards = document.querySelectorAll('[data-js-target="skills-list"] .skill-card');
  
      for (let i = 0; i < filterButtons.length; i++) {
          filterButtons[i].addEventListener("click", function () {
              const filter = this.getAttribute("data-js-info");
  
              // Ta bort aktiv klass från alla knappar och lägg på den klickade
              for (let j = 0; j < filterButtons.length; j++) {
                  filterButtons[j].classList.remove("skills-filter__button--active");
              }
              this.classList.add("skills-filter__button--active");
  
              // Visa eller dölj korten
              if (filter === "all") {
                  skillCards[0].style.display = "block";
                  skillCards[1].style.display = "block";
              } else if (filter === "programming") {
                  skillCards[0].style.display = "block";
                  skillCards[1].style.display = "none";
              } else if (filter === "methods") {
                  skillCards[0].style.display = "none";
                  skillCards[1].style.display = "block";
              }
          });
      }
  
      // 3. PROJEKT (projekt.html): Visa / dölj tekniska detaljer per projekt
      const projectButtons = document.querySelectorAll('[data-js-action="toggle-project-details"]');
  
      for (let i = 0; i < projectButtons.length; i++) {
          projectButtons[i].addEventListener("click", function () {
              const projectId = this.getAttribute("data-js-info");
              const target = document.querySelector('[data-js-target="' + projectId + '-details"]');
  
              if (target) {
                  if (target.textContent === "") {
                      if (projectId === "project-1") {
                          target.textContent = "Byggd med semantisk HTML5 och grundläggande CSS3.";
                      } else if (projectId === "project-2") {
                          target.textContent = "Byggd med HTML5, CSS3 och JavaScript för interaktivitet.";
                      } else if (projectId === "project-3") {
                          target.textContent = "Utvecklad i C# med koppling till en SQL-databas.";
                      } else if (projectId === "project-4") {
                          target.textContent = "Byggd med PHP, PostgreSQL samt HTML och CSS.";
                      } else if (projectId === "project-5") {
                          target.textContent = "Fullstack-projekt med fokus på databas och säkerhet.";
                      }
                      this.textContent = "Dölj tekniska detaljer";
                  } else {
                      target.textContent = "";
                      this.textContent = "Visa tekniska detaljer";
                  }
              }
          });
      }
  
      // 4. UTBILDNING & ERFARENHET (utbildning.html): Byt plats på översta och understa posten
      const sortButton = document.querySelector('[data-js-action="sort-timeline"]');
      const eduList = document.querySelector('[data-js-target="education-list"]');
      const expList = document.querySelector('[data-js-target="experience-list"]');
  
      if (sortButton && eduList && expList) {
          sortButton.addEventListener("click", function () {
              const eduItems = eduList.querySelectorAll(".timeline-item");
              const expItems = expList.querySelectorAll(".timeline-item");
  
              if (eduItems.length === 2) {
                  eduList.appendChild(eduItems[0]);
              }
              if (expItems.length === 2) {
                  expList.appendChild(expItems[0]);
              }
          });
      }
  
      // 5. REFERENSER & KONTAKT (referenser.html): Visa / dölj kontaktformulär
      const contactToggle = document.querySelector('[data-js-action="toggle-contact"]');
      const contactPanel = document.querySelector('[data-js-target="contact-panel"]');
  
      if (contactToggle && contactPanel) {
          contactToggle.addEventListener("click", function () {
              if (contactPanel.style.display === "none") {
                  contactPanel.style.display = "block";
                  contactToggle.setAttribute("aria-expanded", "true");
              } else {
                  contactPanel.style.display = "none";
                  contactToggle.setAttribute("aria-expanded", "false");
              }
          });
      }
  
  });