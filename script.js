/* ==========================================================
   EDWER REJOICE — Portfolio scripts
   Vanilla JS, no dependencies.
   ========================================================== */
(() => {
    "use strict";

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    root.classList.add("js");

    /* ---------- Project documentation (resume is the source of truth) ---------- */
    const PROJECTS = {
        "smart-save-ai": {
            num: "01",
            file: "smart-save-ai/README.md",
            title: "Smart Save AI",
            tagline: "AI-Powered Financial Platform",
            type: "AI · Fintech",
            badge: "Top 20 · StartupTN",
            role: "Frontend, backend, database, UI/UX, AI/ML",
            overview: "An AI-powered financial management solution designed to help users develop better saving habits.",
            problem: "Building consistent, better saving habits.",
            features: [
                ["Transaction analysis", "Analyzes transaction patterns."],
                ["Savings goals", "Monitors saving targets."],
                ["Personalized recommendations", "Generates dynamic savings recommendations."],
            ],
            build: [
                "Engineered an AI-driven platform that analyzes transaction patterns, monitors saving targets, and generates dynamic recommendations.",
                "Implemented full-stack architecture encompassing responsive UI/UX, backend business logic, and relational database schemas.",
            ],
            stack: ["Python", "AI/ML", "MySQL", "HTML", "CSS", "JavaScript"],
            contribution: "Worked across frontend, backend, database, UI/UX and AI/ML components.",
            outcome: "Recognized in the Top 20 innovations at the StartupTN / Anna University Innovation Initiative.",
        },
        agrichain: {
            num: "02",
            file: "agrichain/README.md",
            title: "AgriChain",
            tagline: "Hyperlocal Agricultural Marketplace",
            type: "Full-Stack Concept",
            role: "Concept & marketplace design",
            overview: "A hyperlocal, demand-driven agricultural marketplace connecting customer requirements with nearby farmers.",
            problem: "Connecting local agricultural supply with actual customer demand.",
            features: [
                ["Real-time demand posting", "Customers post their requirements."],
                ["Automated location matching", "Connects customer demand with nearby farmers."],
                ["Supply aggregation", "Brings local farm supply together."],
                ["Localized price transparency", "Makes local prices transparent."],
            ],
            build: [
                "Designed a digital marketplace linking regional customer demand directly with local farming producers.",
                "Engineered real-time demand posting, automated location matching, supply aggregation, and localized price transparency.",
            ],
            stack: ["Web Technologies", "MySQL", "Database Design"],
            contribution: "Designed the marketplace and developed the concept around its demand-driven model.",
        },
        "expense-manager": {
            num: "03",
            file: "hostel-expense-manager/README.md",
            title: "Hostel & Personal Expense Manager",
            tagline: "Student budget management app",
            type: "Web Application",
            role: "Development, UI & application flow",
            overview: "A personal expense-management application for hostel and daily personal spending, with separate tracking for each.",
            problem: "Monitoring hostel and daily personal spending as a student.",
            features: [
                ["Record & organize", "Recording and organizing expenses to help users monitor their spending."],
                ["Separate tracking", "Hostel and personal expenses tracked separately for better budget awareness."],
            ],
            build: [
                "Developed a specialized budget management app enabling students to isolate, record, and analyze hostel vs. personal daily spending.",
                "Structured relational database tables for isolated expense categorization and recurring expenditure calculations.",
            ],
            stack: ["HTML", "CSS", "JavaScript", "MySQL"],
            contribution: "Developed the application and designed the user interface and overall application flow for a practical, student-focused use case.",
        },
    };

    /* ---------- Page load ---------- */
    function initLoad() {
        const start = () => requestAnimationFrame(() => root.classList.add("is-loaded"));
        if (document.fonts && document.fonts.ready) {
            Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(start);
        } else {
            start();
        }
    }

    /* ---------- Portrait (optional photo via data-portrait) ---------- */
    function initPortrait() {
        const fig = $("#portrait");
        if (!fig) return;
        const src = (fig.dataset.portrait || "").trim();
        if (!src) return;
        const img = new Image();
        img.className = "portrait__img";
        img.alt = "Portrait of Edwer Rejoice";
        img.decoding = "async";
        img.onload = () => fig.classList.add("has-photo");
        img.src = src;
        $(".portrait__frame", fig).prepend(img);
    }

    /* ---------- Navigation ---------- */
    function initNav() {
        const nav = $("#nav");
        const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        // Active section highlighting
        const links = $$(".nav__link");
        const map = new Map(links.map((l) => [l.dataset.nav, l]));
        const groups = { resume: "contact" };
        const sections = $$("main section[id]");
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = groups[entry.target.id] || entry.target.id;
                    links.forEach((l) => l.classList.remove("is-active"));
                    const active = map.get(id);
                    if (active) active.classList.add("is-active");
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => io.observe(s));
    }

    /* ---------- Mobile menu ---------- */
    function initMenu() {
        const toggle = $("#menuToggle");
        const menu = $("#mobileMenu");
        const label = $(".nav__toggle-label", toggle);
        if (!toggle || !menu) return;

        const setOpen = (open) => {
            toggle.setAttribute("aria-expanded", String(open));
            label.textContent = open ? label.dataset.close : label.dataset.open;
            document.body.classList.toggle("is-locked", open);
            if (open) {
                menu.hidden = false;
                requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open")));
            } else {
                menu.classList.remove("is-open");
                const done = () => { menu.hidden = true; };
                if (reduceMotion.matches) done();
                else setTimeout(done, 450);
            }
        };

        toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
        $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
                setOpen(false);
                toggle.focus();
            }
        });
        window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => {
            if (e.matches) setOpen(false);
        });
    }

    /* ---------- Role typewriter ---------- */
    function initTypewriter() {
        const el = $("#roleText");
        if (!el) return;
        const roles = ["SOFTWARE DEVELOPER", "FULL-STACK DEVELOPER", "PROBLEM SOLVER"];
        const TYPE = 58, DELETE = 28, HOLD = 2000, GAP = 380;
        let i = 0;

        if (reduceMotion.matches) {
            // Static swap without typing
            setInterval(() => {
                i = (i + 1) % roles.length;
                el.textContent = roles[i];
            }, 3200);
            return;
        }

        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const run = async () => {
            await wait(1900); // let the load sequence settle
            for (; ;) {
                await wait(HOLD);
                const current = roles[i];
                for (let n = current.length; n >= 0; n--) {
                    el.textContent = current.slice(0, n);
                    await wait(DELETE);
                }
                await wait(GAP);
                i = (i + 1) % roles.length;
                const next = roles[i];
                for (let n = 1; n <= next.length; n++) {
                    el.textContent = next.slice(0, n);
                    await wait(TYPE + Math.random() * 40);
                }
            }
        };
        run();
    }

    /* ---------- Scroll reveal ---------- */
    function initReveal() {
        const items = $$(".reveal");
        if (reduceMotion.matches || !("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-in"));
            return;
        }
        // Stagger siblings that share a parent
        const groups = new Map();
        items.forEach((el) => {
            const p = el.parentElement;
            const idx = groups.get(p) || 0;
            el.style.setProperty("--d", `${Math.min(idx, 4) * 0.08}s`);
            groups.set(p, idx + 1);
        });
        const io = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
        );
        items.forEach((el) => io.observe(el));
    }

    /* ---------- Skills: ls filter ---------- */
    function initSkills() {
        const opts = $$(".lsbar__opt");
        const dirs = $$(".dir");
        const sum = $("#dirsSum");
        if (!opts.length || !dirs.length) return;

        const total = dirs.reduce((n, d) => n + $$(".dir__files li", d).length, 0);

        const apply = (filter) => {
            opts.forEach((o) => {
                const on = o.dataset.filter === filter;
                o.classList.toggle("is-on", on);
                o.setAttribute("aria-pressed", String(on));
            });
            let count = 0;
            dirs.forEach((d) => {
                const hit = filter === "all" || d.dataset.dir === filter;
                d.classList.toggle("is-dim", !hit);
                d.classList.toggle("is-hit", hit && filter !== "all");
                if (hit) count += $$(".dir__files li", d).length;
            });
            if (sum) {
                sum.innerHTML = filter === "all"
                    ? `<b>&gt;</b> ${dirs.length} directories, ${total} entries`
                    : `<b>&gt;</b> skills/${filter}/ — ${count} ${count === 1 ? "entry" : "entries"}`;
            }
        };

        opts.forEach((o) => o.addEventListener("click", () => apply(o.dataset.filter)));
        apply("all");
    }

    /* ---------- Projects: animate preview when in view (touch devices) ---------- */
    function initProjectView() {
        const projs = $$(".proj");
        if (!projs.length || finePointer.matches || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => e.target.classList.toggle("is-in-view", e.isIntersecting));
        }, { threshold: 0.4 });
        projs.forEach((p) => io.observe(p));
    }

    /* ---------- Project doc modal ---------- */
    function initProjects() {
        const doc = $("#doc");
        const panel = $(".doc__panel", doc);
        const body = $("#docBody");
        const file = $("#docFile");
        const ids = Object.keys(PROJECTS);
        let lastFocus = null;

        const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        const h2 = (t) => `<h3 class="doc__h"><span aria-hidden="true">##</span> ${esc(t)}</h3>`;

        const render = (id) => {
            const p = PROJECTS[id];
            const i = ids.indexOf(id);
            const prev = ids[(i - 1 + ids.length) % ids.length];
            const next = ids[(i + 1) % ids.length];
            return `
        <div class="doc__meta mono">
            <span class="doc__num">PROJECT ${esc(p.num)} / ${String(ids.length).padStart(2, "0")}</span>
            <span class="doc__badge">${esc(p.type)}</span>
            ${p.badge ? `<span class="doc__badge doc__badge--award">★ ${esc(p.badge)}</span>` : ""}
        </div>
        <h2 class="doc__title" id="docTitle">${esc(p.title)}</h2>
        <p class="doc__tagline">${esc(p.tagline)}</p>
        <p class="doc__sub">${esc(p.overview)}</p>

        <dl class="doc__facts">
            <div><dt class="mono">Type</dt><dd>${esc(p.type)}</dd></div>
            <div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>
            <div><dt class="mono">Stack</dt><dd>${p.stack.length} technologies</dd></div>
        </dl>

        <section class="doc__sec">${h2("Problem")}<p>${esc(p.problem)}</p></section>

        <section class="doc__sec">${h2("Key features")}
            <ol class="doc__features">${p.features.map(([t, d], n) => `
                <li><span class="doc__fnum mono">${String(n + 1).padStart(2, "0")}</span><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join("")}
            </ol>
        </section>

        <section class="doc__sec">${h2("How it was built")}
            <ul class="doc__list">${p.build.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </section>

        <section class="doc__sec">${h2("Tech stack")}
            <div class="doc__tags">${p.stack.map((t) => `<span class="mono">${esc(t)}</span>`).join("")}</div>
        </section>

        <section class="doc__sec">${h2("My role")}<p>${esc(p.contribution)}</p></section>

        ${p.outcome ? `<section class="doc__sec">${h2("Outcome")}
            <div class="doc__callout"><span class="doc__callout-icon" aria-hidden="true">★</span><p>${esc(p.outcome)}</p></div>
        </section>` : ""}

        <footer class="doc__foot">
            <p class="doc__eof mono">-- EOF --</p>
            <nav class="doc__pager" aria-label="Other projects">
                <button class="doc__pg mono" type="button" data-goto="${prev}"><span aria-hidden="true">←</span><span><small>Previous</small>${esc(PROJECTS[prev].title)}</span></button>
                <button class="doc__pg doc__pg--next mono" type="button" data-goto="${next}"><span><small>Next</small>${esc(PROJECTS[next].title)}</span><span aria-hidden="true">→</span></button>
            </nav>
        </footer>`;
        };

        const show = (id) => {
            const p = PROJECTS[id];
            if (!p) return;
            file.innerHTML = `<span class="doc__fileicon" aria-hidden="true"></span><span class="doc__path">~/projects/${esc(p.file.replace(/README\.md$/, ""))}</span><b>README.md</b>`;
            body.innerHTML = render(id);
            panel.scrollTop = 0;
            $$("[data-goto]", body).forEach((b) => b.addEventListener("click", () => {
                show(b.dataset.goto);
                panel.focus({ preventScroll: true });
            }));
        };

        const open = (id) => {
            if (!PROJECTS[id]) return;
            lastFocus = document.activeElement;
            show(id);
            doc.hidden = false;
            document.body.classList.add("is-locked");
            requestAnimationFrame(() => requestAnimationFrame(() => doc.classList.add("is-open")));
            panel.focus({ preventScroll: true });
        };

        const close = () => {
            if (doc.hidden) return;
            doc.classList.remove("is-open");
            document.body.classList.remove("is-locked");
            const done = () => {
                doc.hidden = true;
                if (lastFocus) lastFocus.focus({ preventScroll: true });
            };
            if (reduceMotion.matches) done();
            else setTimeout(done, 600);
        };

        $$(".proj__open").forEach((btn) => btn.addEventListener("click", () => open(btn.dataset.project)));
        $$("[data-close]", doc).forEach((el) => el.addEventListener("click", close));

        document.addEventListener("keydown", (e) => {
            if (doc.hidden) return;
            if (e.key === "Escape") close();
            if (e.key === "Tab") trapFocus(e, panel);
        });
    }

    function trapFocus(e, container) {
        const focusables = $$('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])', container);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === container)) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }

    /* ---------- Contact form ---------- */
    function initForm() {
        const form = $("#contactForm");
        if (!form) return;
        const status = $("#formStatus");
        // >>> Set Edwer's WhatsApp number here: country code + number, digits only (e.g. "919876543210")
        const WHATSAPP_NUMBER = "918438662846";
        const TO = "edwerrejoice@gmail.com";
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        const rules = {
            name: (v) => (v.length < 2 ? "error: name must be at least 2 characters" : ""),
            email: (v) => (!v ? "error: email is required" : !EMAIL_RE.test(v) ? "error: enter a valid email address" : ""),
            subject: (v) => (v.length < 3 ? "error: subject must be at least 3 characters" : ""),
            message: (v) => (v.length < 10 ? "error: message must be at least 10 characters" : ""),
        };

        const validateField = (input) => {
            const msg = rules[input.name](input.value.trim());
            const field = input.closest(".term__field");
            const err = $(".term__error", field);
            field.classList.toggle("is-invalid", Boolean(msg));
            input.setAttribute("aria-invalid", String(Boolean(msg)));
            err.textContent = msg;
            return !msg;
        };

        const configured = /^\d{10,15}$/.test(WHATSAPP_NUMBER) && !/^\d{2}0{10}$/.test(WHATSAPP_NUMBER);
        const waLink = $("[data-wa-link]");
        const phoneLink = $("[data-phone]");
        if (waLink) waLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
        if (phoneLink) {
            phoneLink.href = `tel:+${WHATSAPP_NUMBER}`;
            const cc = WHATSAPP_NUMBER.length > 10 ? `+${WHATSAPP_NUMBER.slice(0, WHATSAPP_NUMBER.length - 10)} ` : "";
            const n = WHATSAPP_NUMBER.slice(-10);
            $("[data-phone-text]", phoneLink).textContent = `${cc}${n.slice(0, 5)} ${n.slice(5)}`;
        }

        const inputs = $$("input, textarea", form);
        inputs.forEach((input) => {
            input.addEventListener("blur", () => { if (input.value) validateField(input); });
            input.addEventListener("input", () => {
                if (input.closest(".term__field").classList.contains("is-invalid")) validateField(input);
            });
        });

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            status.textContent = "";
            const results = inputs.map(validateField);
            if (results.includes(false)) {
                const firstBad = inputs[results.indexOf(false)];
                firstBad.focus();
                status.textContent = "";
                return;
            }

            const data = {
                name: form.name.value.trim(),
                email: form.email.value.trim(),
                subject: form.subject.value.trim(),
                message: form.message.value.trim(),
            };

            // Optional backend: set data-endpoint on the form (e.g. a Formspree URL)
            const endpoint = (form.dataset.endpoint || "").trim();
            if (endpoint) {
                status.textContent = "> sending…";
                try {
                    const res = await fetch(endpoint, {
                        method: "POST",
                        headers: { "Content-Type": "application/json", Accept: "application/json" },
                        body: JSON.stringify(data),
                    });
                    if (!res.ok) throw new Error(res.statusText);
                    status.textContent = "> message sent. thanks — I'll get back to you.";
                    form.reset();
                } catch {
                    status.textContent = `> couldn't send. please email ${TO} directly.`;
                }
                return;
            }

            // Default: open WhatsApp with the message pre-filled
            if (!configured) {
                status.textContent = `> whatsapp number not set yet. please email ${TO} directly.`;
                return;
            }
            const text =
                `Hi Edwer, I'm ${data.name}.\n\n` +
                `*Subject:* ${data.subject}\n` +
                `*Email:* ${data.email}\n\n` +
                `${data.message}`;
            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
            window.open(url, "_blank", "noopener");
            status.textContent = "> opening WhatsApp with your message ready to send.";
        });
    }

    /* ---------- Custom pointer ---------- */
    function initPointer() {
        if (!finePointer.matches || reduceMotion.matches) return;
        const dot = $(".pointer__dot");
        const ring = $(".pointer__ring");
        if (!dot || !ring) return;
        root.classList.add("has-pointer");

        let x = -100, y = -100, rx = -100, ry = -100, raf = null;
        const loop = () => {
            rx += (x - rx) * 0.2;
            ry += (y - ry) * 0.2;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : null;
        };
        window.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            x = e.clientX; y = e.clientY;
            root.classList.add("pointer-visible");
            if (!raf) raf = requestAnimationFrame(loop);
        }, { passive: true });
        document.addEventListener("pointerleave", () => root.classList.remove("pointer-visible"));
        document.addEventListener("pointerover", (e) => {
            const hit = e.target.closest("a, button, input, textarea, label");
            root.classList.toggle("pointer-hover", Boolean(hit));
        });
    }

    /* ---------- Misc ---------- */
    /* ---------- Resume downloads ---------- */
    // Always saves the PDF instead of opening it.
    // Over http(s): fetch the file and save it as a blob.
    // Opened from disk (file://): browsers block downloads and fetch there, so load the
    // PDF bytes from assets/resume/resume-data.js (scripts are allowed) and save those.
    const RESUME_DATA_SRC = "assets/resume/resume-data.js";

    const saveBlob = (blob, name) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    };

    const loadEmbeddedPdf = () => new Promise((resolve, reject) => {
        if (window.RESUME_PDF_BASE64) return resolve(window.RESUME_PDF_BASE64);
        const tag = document.createElement("script");
        tag.src = RESUME_DATA_SRC;
        tag.onload = () => (window.RESUME_PDF_BASE64 ? resolve(window.RESUME_PDF_BASE64) : reject(new Error("no data")));
        tag.onerror = reject;
        document.head.appendChild(tag);
    });

    const base64ToBlob = (b64) => {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Blob([bytes], { type: "application/pdf" });
    };

    function initDownloads() {
        $$("a[download][href$='.pdf']").forEach((link) => {
            link.addEventListener("click", async (e) => {
                e.preventDefault();
                const href = link.getAttribute("href");
                const name = link.getAttribute("download") || href.split("/").pop();
                try {
                    if (location.protocol === "file:") {
                        saveBlob(base64ToBlob(await loadEmbeddedPdf()), name);
                    } else {
                        const res = await fetch(href);
                        if (!res.ok) throw new Error(res.statusText);
                        saveBlob(await res.blob(), name);
                    }
                } catch {
                    window.open(href, "_blank", "noopener");
                }
            });
        });
    }

    /* ---------- Back to top ---------- */
    function initToTop() {
        const btn = $("#toTop");
        if (!btn) return;
        const onScroll = () => btn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        btn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
        });
    }

    function initYear() {
        const y = $("#year");
        if (y) y.textContent = String(new Date().getFullYear());
    }

    /* ---------- Boot ---------- */
    function boot() {
        initPortrait();
        initNav();
        initMenu();
        initSkills();
        initProjectView();
        initProjects();
        initForm();
        initReveal();
        initPointer();
        initYear();
        initToTop();
        initDownloads();
        initTypewriter();
        initLoad();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();