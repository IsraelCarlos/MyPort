sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/CustomData"
], (Controller, CustomData) => {
    "use strict";

    return Controller.extend("sap.devs.myport.controller.Main", {

        onInit: function () {
            this._injectHero();
            this._initScrollBehavior();
            this._initSkillBarAnimations();
        },

        // ─── Hero injection ───────────────────────────────────────────────
        _injectHero: function () {
            var oModel = this.getOwnerComponent().getModel();
            var oProfile = oModel.getProperty("/profile");

            var sHtml = `
<section id="heroSection" class="hero">
  <!-- Background grid -->
  <div class="hero-grid"></div>
  <!-- Floating accent blobs -->
  <div class="hero-blob blob1"></div>
  <div class="hero-blob blob2"></div>
  <div class="hero-blob blob3"></div>

  <div class="hero-content">
    <div class="hero-left">
      <div class="hero-eyebrow">
        <span class="hero-dot"></span>
        <span>SAP Developer &amp; Arquiteto de Soluções</span>
      </div>

      <h1 class="hero-name">
        <span class="hero-name-first">Israel</span>
        <span class="hero-name-last">Carlos</span>
      </h1>

      <p class="hero-subtitle">${oProfile.subtitle}</p>

      <div class="hero-actions">
        <button class="btn-primary" onclick="document.getElementById('projectsSection').scrollIntoView({behavior:'smooth'})">
          Ver Projetos
        </button>
        <button class="btn-secondary" onclick="document.getElementById('contactSection').scrollIntoView({behavior:'smooth'})">
          Entrar em Contato
        </button>
      </div>

      <div class="hero-techs">
        <span class="tech-pill">ABAP OO</span>
        <span class="tech-pill">SAP Fiori</span>
        <span class="tech-pill">BTP</span>
        <span class="tech-pill">S/4HANA</span>
        <span class="tech-pill">RAP</span>
        <span class="tech-pill">CDS Views</span>
      </div>
    </div>

    <div class="hero-right">
      <div class="code-window">
        <div class="code-window-bar">
          <span class="dot dot-red"></span>
          <span class="dot dot-yellow"></span>
          <span class="dot dot-green"></span>
          <span class="code-window-title">portfolio.abap</span>
        </div>
        <div class="code-body">
          <pre id="abapTypewriter" class="code-pre"></pre>
          <span class="cursor-blink">|</span>
        </div>
      </div>


      </div>
    </div>
  </div>

  <div class="hero-scroll-hint">
    <div class="scroll-line"></div>
    <span>scroll</span>
  </div>
</section>`;

            var oHeroContainer = this.byId("heroSection");
            oHeroContainer.setContent(sHtml);

            // Start typewriter after DOM settles
            setTimeout(this._startTypewriter.bind(this, oProfile.abapCode), 600);
        },

        _startTypewriter: function (sCode) {
            var el = document.getElementById("abapTypewriter");
            if (!el) return;

            var i = 0;
            var highlighted = this._syntaxHighlight(sCode);
            var chars = sCode.split("");

            var interval = setInterval(function () {
                if (i >= chars.length) {
                    clearInterval(interval);
                    el.innerHTML = highlighted;
                    return;
                }
                el.textContent += chars[i];
                i++;
            }, 28);
        },

        _syntaxHighlight: function (code) {
            var keywords = ["METHOD", "DATA", "TYPE", "string", "me->", "iv_", "lv_", "abap_true", "RETURN", "ENDMETHOD", "create_value"];
            var escaped = code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");

            // Highlight strings
            escaped = escaped.replace(/(iv_\w+|lv_\w+)/g, '<span class="kw-var">$1</span>');
            escaped = escaped.replace(/\b(METHOD|DATA|TYPE|RETURN|ENDMETHOD)\b/g, '<span class="kw-keyword">$1</span>');
            escaped = escaped.replace(/\b(abap_true|string)\b/g, '<span class="kw-type">$1</span>');
            escaped = escaped.replace(/(me->[\w]+)/g, '<span class="kw-method">$1</span>');
            return escaped;
        },

        // ─── Scroll behavior ─────────────────────────────────────────────
        _initScrollBehavior: function () {
            var oPage = this.byId("mainPage");
            if (!oPage) return;

            var fnScroll = function () {
                var oNav = document.querySelector(".portfolioNav");
                if (!oNav) return;
                var scrollTop = window.scrollY || document.documentElement.scrollTop;
                if (scrollTop > 60) {
                    oNav.classList.add("nav-scrolled");
                } else {
                    oNav.classList.remove("nav-scrolled");
                }
            };

            window.addEventListener("scroll", fnScroll, { passive: true });
        },

        _initSkillBarAnimations: function () {
            setTimeout(function () {
                var bars = document.querySelectorAll(".skillBarFill");
                if (!bars.length) return;

                var observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.style.width = entry.target.getAttribute("data-width") || entry.target.style.width;
                            entry.target.classList.add("animated");
                        }
                    });
                }, { threshold: 0.2 });

                bars.forEach(function (bar) {
                    observer.observe(bar);
                });
            }, 2000);
        },

        // ─── Navigation ──────────────────────────────────────────────────
        onNavPress: function (oEvent) {
            var oSource = oEvent.getSource();
            var sSection = "";

            // Read section from custom data
            var aCustomData = oSource.getCustomData();
            if (aCustomData && aCustomData.length) {
                sSection = aCustomData[0].getValue();
            }

            var mSectionMap = {
                "about": "aboutSection",
                "skills": "skillsSection",
                "projects": "projectsSection",
                "certifications": "certificationsSection",
                "contact": "contactSection"
            };

            var sId = mSectionMap[sSection];
            if (!sId) return;

            var el = document.getElementById(sId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});