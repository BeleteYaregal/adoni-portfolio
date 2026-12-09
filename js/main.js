const SITE = window.SITE || { name: "Adoni Production", formKey: "", whatsapp: "", email: "", phone: "", city: "", social: {} };

const POSTER = "assets/dodai-poster.jpg";
const DODAI = "assets/dodai-promo.mp4";
const yt = id => "https://youtu.be/" + id;

const PROJECTS = [
    {
        title: "Dodai Motors Promo",
        cat: "commercial", g: "commercial",
        kicker: "Commercial · 01:01",
        desc: "Promotional film for Dodai electric motorbikes: street scenes, riders, battery swap and product reveal.",
        tags: ["E-Mobility", "Brand Film"],
        video: "dodai", thumb: POSTER, lead: true, book: "Promotions"
    },
    {
        title: "Akoya Properties · ShebaMiles",
        cat: "commercial", g: "akoya",
        kicker: "Akoya Properties · 01:16",
        desc: "Commercial spot highlighting Akoya Properties' Ethiopian Airlines 80th anniversary feature and ShebaMiles Platinum Partnership.",
        tags: ["Real Estate", "Commercial"],
        video: encodeURI("assets/Videos/Akoya Properties/Img 9275.mp4"),
        thumb: "assets/posters/akoya-1.jpg", pos: "center 20%", portrait: true, count: "01:16", book: "Promotions"
    },
    {
        title: "Akoya Properties · Right Value",
        cat: "commercial", g: "akoya",
        kicker: "Akoya Properties · 00:59",
        desc: "Brand message film on why Akoya Properties focuses on location, build quality and positioning instead of temporary discounts.",
        tags: ["Real Estate", "Brand Spot"],
        video: encodeURI("assets/Videos/Akoya Properties/Img 9285.mp4"),
        thumb: "assets/posters/akoya-2.jpg", pos: "center 20%", portrait: true, count: "00:59", book: "Promotions"
    },
    {
        title: "Akoya Properties · Global Living",
        cat: "commercial", g: "akoya",
        kicker: "Akoya Properties · 01:24",
        desc: "Executive presenter commercial showcasing prime investment positioning, ShebaMiles privileges and limited residential units.",
        tags: ["Real Estate", "Presenter"],
        video: encodeURI("assets/Videos/Akoya Properties/Img 9295.mp4"),
        thumb: "assets/posters/akoya-3.jpg", pos: "center 20%", portrait: true, count: "01:24", book: "Promotions"
    },
    {
        title: "Short Films",
        cat: "narrative", g: "film",
        kicker: "Short Film · 03:13",
        desc: "Campus suspense short film featuring ensemble dialogue, dynamic framing and on-camera performance.",
        tags: ["Narrative", "Acting"],
        video: encodeURI("assets/Videos/Short films/Img 8953.mp4"),
        thumb: "assets/posters/short-1.jpg", pos: "center 18%", portrait: true, count: "03:13", book: "Short film"
    },
    {
        title: "Zaren Ke Elias Gara · Podcasts",
        cat: "podcast", g: "podcast",
        kicker: "Studio Podcast · 4 Episodes",
        desc: "Multi-cam studio podcast series with balanced lighting, clean audio and tight conversational cuts across four episodes.",
        tags: ["Multi-Cam", "Editing"],
        yt: "uyDwV-eC3Co", count: "4 Episodes", book: "Podcast",
        episodes: [
            { label: "Episode 01", video: yt("uyDwV-eC3Co"), yt: "uyDwV-eC3Co" },
            { label: "Episode 02", video: yt("jmaMpSpcgOA"), yt: "jmaMpSpcgOA" },
            { label: "Episode 03", video: yt("1V-8vnTFUg0"), yt: "1V-8vnTFUg0" },
            { label: "Episode 04", video: yt("F8XOs6DwCsk"), yt: "F8XOs6DwCsk" }
        ]
    },
    {
        title: "Event Coverage · Night Live",
        cat: "Productions", g: "Productions",
        kicker: "Live Event",
        desc: "On-location evening event coverage captured across multiple angles with natural crowd atmosphere.",
        tags: ["Live Coverage", "Multi-Cam"],
        video: yt("xCDaA1YRwtc"), yt: "xCDaA1YRwtc", count: "Film", book: "Event coverage"
    },
    {
        title: "Public Holiday Celebration",
        cat: "Productions", g: "holiday",
        kicker: "Public Holiday",
        desc: "Documentary-style celebration film shot from inside the crowd, preserving movement, song and energy.",
        tags: ["Documentary", "Crowd"],
        video: yt("u-JnJ7kPNDc"), yt: "u-JnJ7kPNDc", count: "Film", book: "Event coverage"
    },
    {
        title: "Lighting & Grading Stills",
        cat: "narrative", g: "stills",
        kicker: "Frame Studies · 4 Stills",
        desc: "Low-key candlelit frames paired with timeline planning and color grading workflow stills.",
        tags: ["Lighting", "Color Grading"],
        thumb: "assets/stills/cine-1.jpg", count: "4 Stills", book: "Short film",
        gallery: [
            { img: "assets/Image/IMG_p1.JPEG", desc: "Low-key candlelight, close on the hands, the flame and the page." },
            { img: "assets/Image/IMG_p2.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p3.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p4.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p5.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p6.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p7.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p8.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p9.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p10.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p11.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p12.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p13.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p14.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p15.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p16.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p17.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p18.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
            { img: "assets/Image/IMG_p19.JPEG", desc: "Moving from the manuscript to the reader's face in warm practical light." },
        ]
    },
    {
        title: "Public Holiday · Photo Series",
        cat: "Productions", g: "holidaystills",
        kicker: "Event Stills · 3 Stills",
        desc: "Daytime ceremony, evening candlelight gathering and bonfire celebration frames captured on location.",
        tags: ["Photography", "On Location"],
        thumb: "assets/stills/event-1.jpg", count: "3 Stills", book: "Event coverage",
        gallery: [
            { label: "Daytime", img: "assets/stills/event-1.jpg", desc: "Costume, song and ceremony on a public holiday, covered on location." },
            { label: "Candlelight", img: "assets/stills/event-2.jpg", desc: "An evening gathering by candlelight, shot from inside the crowd." },
            { label: "Bonfire", img: "assets/stills/event-3.jpg", desc: "The bonfire and the crowd around it, singing and clapping." }
        ]
    },
    {
        title: "Mygym · Fitness Promotion",
        cat: "commercial", g: "fitness",
        kicker: "Fitness Promotion",
        desc: "A promotional fitness film showcasing Mygym's training, atmosphere and brand.",
        tags: ["Fitness", "Brand Promotion"],
        video: encodeURI("assets/Videos/Promotions/Mygym-Fitness-Promotions.mp4"),
        thumb: "assets/dodai-poster.jpg", portrait: false, count: "Film", book: "Promotions"
    },
    {
        title: "Yekolo Temariw · Coming Soon",
        cat: "commercial", g: "yekolo",
        kicker: "Coming Soon Promotion",
        desc: "A promotional teaser for Yekolo Temariw, presented as a cinematic coming-soon film.",
        tags: ["Teaser", "Promotion"],
        video: encodeURI("assets/Videos/Promotions/yekolo-temariw-coming-soon.MOV"),
        thumb: "assets/dodai-poster.jpg", portrait: false, count: "Film", book: "Promotions"
    }
];

const CHAPTERS = [
    { t: 0, label: "The street", img: "assets/chapters/ch-1.jpg" },
    { t: 11, label: "At Dodai", img: "assets/chapters/ch-2.jpg" },
    { t: 16, label: "The rider", img: "assets/chapters/ch-3.jpg" },
    { t: 28, label: "On the road", img: "assets/chapters/ch-4.jpg" },
    { t: 36, label: "Battery and app", img: "assets/chapters/ch-5.jpg" },
    { t: 45, label: "Night ride", img: "assets/chapters/ch-6.jpg" },
    { t: 50, label: "The reveal", img: "assets/chapters/ch-7.jpg" }
];

const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const film = $("#film");
let cur = 0, shown = [];
function mediaSequence(projectIndexes) {
    return projectIndexes.flatMap(projectIndex => {
        const p = PROJECTS[projectIndex], media = p.episodes || p.gallery;
        return (media && media.length ? media : [null]).map((_, subIndex) => ({ projectIndex, subIndex }));
    });
}
function openAt(i, subIndex = 0) { activeCollection = null; cur = i; activeMediaIndex = subIndex; openBox(PROJECTS[i], subIndex) }
function step(d) {
    const indexes = activeCollection ? activeCollection.items : (shown.length ? shown : PROJECTS.map((_, i) => i));
    const sequence = mediaSequence(indexes);
    let current = sequence.findIndex(x => x.projectIndex === cur && x.subIndex === activeMediaIndex);
    if (current < 0) current = 0;
    const next = sequence[(current + d + sequence.length) % sequence.length];
    cur = next.projectIndex; activeMediaIndex = next.subIndex;
    if (activeCollection) {
        activeCollectionIndex = activeCollection.items.indexOf(cur);
        selectCollectionItem();
    } else openAt(cur, activeMediaIndex);
}
function hoverPreview(card) {
    if (calm) return; let v;
    const off = () => { v && v.remove(); v = null; card.style.setProperty("--s", 0) };
    card.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; v = document.createElement("video"); v.src = DODAI; v.muted = v.playsInline = true; v.preload = "auto"; card.querySelector(".art").appendChild(v) });
    card.addEventListener("pointermove", e => { if (!v || !v.duration || v.seeking) return; const r = card.getBoundingClientRect(), p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); v.currentTime = p * (v.duration - .1); card.style.setProperty("--s", p) });
    card.addEventListener("pointerleave", off);
}

const CATS = { commercial: "Promotions", promotions: "Promotions", narrative: "Short Films", podcast: "Podcasts", cinematography: "Cinematography", Productions: "Productions" };
const ICON = { commercial: "film", promotions: "film", narrative: "lens", podcast: "mic", cinematography: "lens", Productions: "cal" };
const ic = (n, c = "") => `<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

// One portfolio card per body of work. Related client videos stay together.
const COLLECTIONS = [
    { key: "promotions", title: "Dodai Motors", kicker: "Commercial Film", desc: "A promotional film for Dodai electric motorbikes, from street scenes to the product reveal.", thumb: POSTER, items: [0], tags: ["E-Mobility", "Brand Film"] },
    { key: "promotions", title: "Akoya Properties", kicker: "Brand Campaign · 3 Films", desc: "Three connected brand films for Akoya Properties, presented together in one collection.", thumb: "assets/Cover/akoya-1.jpg", portrait: true, items: [1, 2, 3], tags: ["Real Estate", "Brand Campaign"] },
    { key: "narrative", title: "Short Films", kicker: "Narrative Film", desc: "Story-led filmmaking, performance, atmosphere and visual storytelling.", thumb: "assets/Cover/charli.PNG", portrait: true, items: [4], tags: ["Narrative", "Storytelling"] },
    { key: "podcast", title: "Podcasts", kicker: "Studio Podcast · 4 Episodes", desc: "A multi-camera podcast series with four episodes collected in one place.", thumb: "assets/Cover/yante-fkr-gn-ale.jpg", items: [5], tags: ["Multi-Cam", "Studio Production"] },
    { key: "cinematography", title: "Cinematography & Lighting", kicker: "Frame Studies · 4 Stills", desc: "A closer look at lighting choices, composition, practical light and color-grading workflow.", thumb: "assets/stills/cine-1.jpg", items: [8], tags: ["Lighting", "Composition", "Color Grading"] },
    { key: "Productions", title: "Productions & Promotions", kicker: "Campaigns · Live Coverage · Films & Stills", desc: "Promotional campaigns, on-location event films and still photography in one collection.", thumb: "assets/stills/event-1.jpg", items: [6, 7, 9, 10, 11], tags: ["Promotions", "Live Events", "Photography"] }
];
let activeCollection = null, activeCollectionIndex = 0, activeMediaIndex = 0;

function render(f) {
    const g = $("#grid"); g.innerHTML = "";
    const list = COLLECTIONS.filter(c => f === "all" || c.key === f);
    shown = list.flatMap(c => c.items);
    list.forEach((c, n) => {
        const el = document.createElement("button"); el.type = "button"; el.className = "wk collection-card"; el.style.animationDelay = n * 55 + "ms";
        el.setAttribute("aria-label", "Play or explore " + c.title);
        const amount = c.items.reduce((sum, i) => sum + (PROJECTS[i].episodes ? PROJECTS[i].episodes.length : PROJECTS[i].gallery ? PROJECTS[i].gallery.length : 1), 0);
        const label = amount + (c.key === "cinematography" ? " Frames" : c.key === "podcast" ? " Episodes" : amount === 1 ? " Film" : " Films / Items");
        const art = el.querySelector?.(".art");
        el.innerHTML = `<span class="shot"><span class="art"></span><span class="cnt">${ic(c.key === "podcast" ? "mic" : c.key === "cinematography" ? "lens" : "play")}${label}</span><span class="pl">${ic("play", "f")}</span></span><span class="cap"><span class="kicker">${c.kicker}</span><span class="ttl">${c.title}</span><span class="about-p">${c.desc}</span><span class="foot"><span class="tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</span><span class="go">${ic("arrow")}</span></span></span>`;
        const a = el.querySelector(".art");
        if (c.thumb) { a.style.backgroundImage = `url("${c.thumb}")`; if (c.portrait) a.classList.add("portrait-art") }
        el.onclick = () => openCollection(c);
        g.appendChild(el);
    });
}

function book(i) {
    const p = PROJECTS[i];
    $("#form").elements.type.value = p.book || "Something else";
    if ($("#box").open) $("#box").close();
    $("#done").hidden = true;
    $("#contact").scrollIntoView();
}

function ytId(u) {
    const m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    return m ? m[1] : "";
}

function renderMedia(p, subIdx = 0) {
    activeMediaIndex = subIdx;
    const s = $("#screen"); s.innerHTML = ""; s.className = "screen";
    const sw = $("#d-switch"); sw.innerHTML = ""; sw.hidden = true;
    let activeUrl = p.video || "";
    let activeYt = p.yt || "";
    let activeDesc = p.desc;

    if (p.episodes) {
        const ep = p.episodes[subIdx] || p.episodes[0];
        activeUrl = ep.video; activeYt = ep.yt;
        sw.hidden = false;
        p.episodes.forEach((item, idx) => {
            const b = document.createElement("button"); b.type = "button"; b.textContent = item.label;
            b.setAttribute("aria-pressed", idx === subIdx);
            b.onclick = () => { renderMedia(p, idx); updateMediaCount() };
            sw.appendChild(b);
        });
    } else if (p.gallery) {
        const item = p.gallery[subIdx] || p.gallery[0];
        s.classList.add("has-still");
        const im = new Image(); im.src = item.img; im.alt = `${p.title} — ${item.label || `Frame ${subIdx + 1}`}`;
        s.appendChild(im);
        activeDesc = item.desc || p.desc;
        sw.hidden = false;
        p.gallery.forEach((gItem, idx) => {
            const b = document.createElement("button"); b.type = "button";
            if (gItem.label) {
                b.textContent = gItem.label;
            } else {
                b.className = "frame-icon";
                b.innerHTML = ic("lens");
                b.setAttribute("aria-label", `View frame ${idx + 1}`);
                b.title = `Frame ${idx + 1}`;
            }
            b.setAttribute("aria-pressed", idx === subIdx);
            b.onclick = () => { renderMedia(p, idx); updateMediaCount() };
            sw.appendChild(b);
        });
    }

    if (!p.gallery) {
        const isDodai = activeUrl === "dodai";
        const url = isDodai ? DODAI : activeUrl;
        const id = activeYt || ytId(url);
        if (p.portrait) s.classList.add("is-portrait");
        if (id) {
            const f = document.createElement("iframe");
            f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
            f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            f.referrerPolicy = "strict-origin-when-cross-origin";
            f.allowFullscreen = true; f.title = p.title;
            s.appendChild(f);
        } else if (url) {
            const v = document.createElement("video");
            v.src = url; v.controls = v.autoplay = v.playsInline = true; v.preload = "metadata";
            v.addEventListener("loadedmetadata", () => {
                s.classList.toggle("is-portrait", v.videoHeight > v.videoWidth);
                s.classList.toggle("is-landscape", v.videoWidth >= v.videoHeight);
            }, { once: true });
            v.addEventListener("error", () => {
                const msg = document.createElement("div"); msg.className = "media-error";
                msg.textContent = "This video could not be loaded. Check that the Videos folder is beside this website and that the file path is correct.";
                s.appendChild(msg);
            }, { once: true });
            if (p.thumb) v.poster = p.thumb;
            s.appendChild(v);
        }
    }

    $("#d-sub").textContent = activeDesc;
    if (activeUrl && activeUrl !== "dodai") {
        const a = document.createElement("a"); a.href = activeUrl; a.target = "_blank"; a.rel = "noopener"; a.textContent = " Open in new tab ↗";
        $("#d-sub").appendChild(a);
    }
}

function openBox(p, subIdx = 0) {
    film.pause(); activeCollection = null; activeMediaIndex = subIdx;
    $("#d-collection").innerHTML = ""; $("#d-collection").hidden = true;
    const list = shown.length ? shown : PROJECTS.map((_, i) => i), k = list.indexOf(cur);
    $("#d-kind").innerHTML = ic(ICON[p.cat] || "film") + (CATS[p.cat] || "Selected Work");
    $("#d-title").textContent = p.title;
    $("#d-count").textContent = k >= 0 && list.length > 1 ? String(k + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0") : "";
    renderMedia(p, subIdx);
    updateMediaCount();
    if (!$("#box").open) $("#box").showModal();
    document.body.style.overflow = "hidden";
}

function openCollection(collection) {
    film.pause(); activeCollection = collection; activeCollectionIndex = 0; activeMediaIndex = 0; shown = collection.items.slice(); cur = shown[0];
    const bar = $("#d-collection"); bar.innerHTML = ""; bar.hidden = collection.items.length < 2;
    collection.items.forEach((projectIndex, index) => {
        const b = document.createElement("button"); b.type = "button"; b.textContent = PROJECTS[projectIndex].title.replace("Akoya Properties · ", "").replace("Public Holiday · ", "");
        b.setAttribute("aria-pressed", index === 0 ? "true" : "false");
        b.onclick = () => { activeCollectionIndex = index; activeMediaIndex = 0; selectCollectionItem() }; bar.appendChild(b);
    });
    $("#d-kind").innerHTML = ic(ICON[collection.key] || "film") + (CATS[collection.key] || "Selected Work");
    $("#d-title").textContent = collection.title;
    selectCollectionItem();
    if (!$("#box").open) $("#box").showModal();
    document.body.style.overflow = "hidden";
}

function selectCollectionItem() {
    const collection = activeCollection; if (!collection) return;
    const idx = collection.items[activeCollectionIndex]; cur = idx;
    const p = PROJECTS[idx];
    $("#d-kind").innerHTML = ic(ICON[collection.key] || "film") + (CATS[collection.key] || "Selected Work");
    $("#d-title").textContent = collection.title;
    $("#d-count").textContent = collection.items.length > 1 ? String(activeCollectionIndex + 1).padStart(2, "0") + " / " + String(collection.items.length).padStart(2, "0") : "";
    [...$("#d-collection").children].forEach((b, i) => b.setAttribute("aria-pressed", i === activeCollectionIndex ? "true" : "false"));
    renderMedia(p, activeMediaIndex);
    updateMediaCount();
}

function updateMediaCount() {
    const indexes = activeCollection ? activeCollection.items : (shown.length ? shown : PROJECTS.map((_, i) => i));
    const sequence = mediaSequence(indexes);
    const current = sequence.findIndex(x => x.projectIndex === cur && x.subIndex === activeMediaIndex);
    $("#d-count").textContent = sequence.length > 1 ? String(Math.max(0, current) + 1).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0") : "";
}

$("#box").addEventListener("close", () => { if ($("#box").open) return; $("#screen").innerHTML = ""; $("#d-switch").innerHTML = ""; $("#d-collection").innerHTML = ""; activeCollection = null; activeMediaIndex = 0; document.body.style.overflow = "" });
$("#close").onclick = () => $("#box").close();
$("#box").onclick = e => { if (e.target.id === "box") e.target.close() };
$("#reel").onclick = () => { shown = []; cur = 0; openAt(0) };
$("#prev").onclick = () => step(-1); $("#next").onclick = () => step(1);
(() => {
    let x0 = null; const s = $("#screen");
    s.addEventListener("touchstart", e => { x0 = e.touches[0].clientX }, { passive: true });
    s.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50 && !s.querySelector("video,iframe")) step(dx < 0 ? 1 : -1) }, { passive: true });
})();
$("#box").addEventListener("keydown", e => { if (e.target.tagName === "VIDEO") return; if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1) });

document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const go = () => render(b.dataset.f);
    document.startViewTransition && !calm ? document.startViewTransition(go) : go();
});
render("all");

document.querySelectorAll("[data-name]").forEach(e => e.textContent = SITE.name);
const crow = (icon, label, val, href) => {
    if (!val) return;
    const a = document.createElement(href ? "a" : "div"); a.className = "crow";
    if (href) { a.href = href; if (/^http/.test(href)) { a.target = "_blank"; a.rel = "noopener" } }
    a.innerHTML = `<span class="ico">${ic(icon)}</span><span><small>${label}</small><b></b></span>${href ? `<span class="go">${ic("arrow")}</span>` : ""}`;
    a.querySelector("b").textContent = val; $("#clist").appendChild(a);
    const f = document.createElement(href ? "a" : "span"); if (href) f.href = href; f.textContent = val; $("#f-contact").appendChild(f);
};
const wa = SITE.whatsapp ? SITE.whatsapp.replace(/\D/g, "") : "";
crow("mail", "E-mail", SITE.email, SITE.email && "mailto:" + SITE.email);
crow("phone", "Phone", SITE.phone, SITE.phone && "tel:" + SITE.phone.replace(/\s/g, ""));
crow("chat", "WhatsApp", wa && "+" + wa, wa && "https://wa.me/" + wa);
crow("pin", "Based in", SITE.city, null);
const SOC = { Instagram: "camera", YouTube: "yt", TikTok: "music", LinkedIn: "link" };
Object.entries(SITE.social).forEach(([k, u]) => {
    if (!u) return; crow(SOC[k] || "link", k, u.replace(/^https?:\/\/(www\.)?/, ""), u);
    const s = document.createElement("a"); s.href = u; s.target = "_blank"; s.rel = "noopener"; s.setAttribute("aria-label", k); s.innerHTML = ic(SOC[k] || "link"); $("#fsocial").appendChild(s);
});
$("#clist").hidden = !$("#clist").children.length; $("#fsocial").hidden = !$("#fsocial").children.length;
$("#year").textContent = new Date().getFullYear();
const words = ["Videography", "Zenebe Firew Real Estate", "Visual Storytelling", "Commercial Films", "Short Films", "Event Coverage"].map(w => `<span>${w}</span>`).join("");
$("#ticker").innerHTML = words + words;

/* Contact form */
const form = $("#form"), st = $("#status");
const inquiry = () => { const d = Object.fromEntries(new FormData(form)); return { d, text: `Name: ${d.name}\nEmail: ${d.email}\nProject: ${d.type}\nDate: ${d.date || "Flexible"}\n\n${d.msg}` } };
if (SITE.whatsapp) { const w = $("#wa"); w.hidden = false; w.href = "#"; w.onclick = e => { if (!form.reportValidity()) { e.preventDefault(); return } w.href = `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(inquiry().text)}` } }
form.onsubmit = async e => {
    e.preventDefault();
    const { d, text } = inquiry(), btn = $("#send");
    if (!SITE.formKey) { st.textContent = "Your message is ready, but the contact form is not connected yet. Please use the contact details below."; return }
    btn.disabled = true; btn.textContent = "Sending…"; st.textContent = "";
    try {
        const r = await fetch("https://api.web3forms.com/submit", {
            method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: SITE.formKey, subject: "Portfolio inquiry: " + d.type, from_name: d.name, replyto: d.email, botcheck: !!d.botcheck, name: d.name, email: d.email, project: d.type, date: d.date || "Flexible", message: d.msg })
        });
        const j = await r.json(); if (!j.success) throw 0;
        form.reset(); $("#done").hidden = false;
    } catch (x) {
        let ok = false; try { await navigator.clipboard.writeText(text); ok = true } catch (y) { }
        st.textContent = "The inquiry did not send. Check your connection and try again." + (ok ? " A copy is on your clipboard." : "") + (SITE.email ? " You can also write to " + SITE.email + "." : "");
    }
    btn.disabled = false; btn.innerHTML = 'Send message<span class="ar">' + ic("arrow") + '</span>';
};
$("#again").onclick = () => $("#done").hidden = true;
form.addEventListener("pointermove", e => { const r = form.getBoundingClientRect(); form.style.setProperty("--x", e.clientX - r.left + "px"); form.style.setProperty("--y", e.clientY - r.top + "px") });


document.querySelectorAll(".filters button").forEach(b => { const f = b.dataset.f, s = document.createElement("sup"); s.textContent = COLLECTIONS.filter(c => f === "all" || c.key === f).length; b.appendChild(s) });

/* Custom Dodai player */
const player = $("#player"), seek = $("#seek"), glow = $("#glow").getContext("2d");
const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const toggle = () => film.paused ? film.play().catch(() => { }) : film.pause();
const toggleMute = () => { film.muted = !film.muted; $("#mute").textContent = film.muted ? "Unmute" : "Mute"; $("#mute").setAttribute("aria-label", film.muted ? "Unmute audio" : "Mute audio") };
const toggleFull = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (player.requestFullscreen) player.requestFullscreen(); else if (film.webkitEnterFullscreen) film.webkitEnterFullscreen() };
[film, $("#big"), $("#pp")].forEach(e => e.onclick = toggle);
function paint() { try { glow.drawImage(film, 0, 0, 32, 18) } catch (e) { } if (!film.paused) requestAnimationFrame(paint) }
const still = new Image(); still.onload = () => glow.drawImage(still, 0, 0, 32, 18); still.src = film.poster;
film.onloadedmetadata = () => { if (film.duration) { seek.max = film.duration; $("#time").textContent = fmt(film.currentTime) + " / " + fmt(film.duration) } };
film.onplay = () => { player.classList.add("playing"); $("#pp").textContent = "Pause"; $("#pp").setAttribute("aria-label", "Pause video"); paint() };
film.onpause = () => { player.classList.remove("playing"); $("#pp").textContent = "Play"; $("#pp").setAttribute("aria-label", "Play video") };
film.onseeked = paint;
film.ontimeupdate = () => {
    const t = film.currentTime, dur = film.duration || 61;
    seek.max = dur; seek.value = t;
    $("#time").textContent = fmt(t) + " / " + fmt(dur);
    let k = 0; CHAPTERS.forEach((c, i) => { if (t >= c.t - .1) k = i });
    [...$("#chapters").children].forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-current", i === k ? "true" : "false") });
};
seek.oninput = () => film.currentTime = +seek.value;
$("#mute").onclick = toggleMute;
$("#full").onclick = toggleFull;
player.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === " " || e.key.toLowerCase() === "k") { e.preventDefault(); toggle() }
    else if (e.key.toLowerCase() === "m") toggleMute();
    else if (e.key.toLowerCase() === "f") toggleFull();
});
CHAPTERS.forEach((c, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = i ? "" : "on";
    if (!i) b.setAttribute("aria-current", "true");
    b.innerHTML = `<img src="${c.img}" alt="" loading="lazy">${fmt(c.t)} · ${c.label}`;
    b.onclick = () => { film.currentTime = c.t; film.play().catch(() => { }); };
    $("#chapters").appendChild(b);
});
new IntersectionObserver(([x]) => { if (!x.isIntersecting && !document.fullscreenElement) film.pause() }).observe(player);

/* Services accordion */
const idx = f => PROJECTS.map((p, i) => f(p) ? i : -1).filter(i => i >= 0), byG = (...g) => idx(p => g.includes(p.g));
const SERVICES = [
    ["Promotional Video Production", "Concept, filming and delivery for brand campaigns, real estate promotions and product launches.", byG("commercial", "akoya")],
    ["Cinematography", "Lighting, framing and camera movement chosen to serve the story.", byG("film", "stills")],
    ["Directing & On-Camera Talent", "Shaping performance, pace and tone on set — behind the lens or in front of it.", byG("film", "akoya")],
    ["Studio Podcasts", "Multi-cam studio production with clean lighting, balanced sound and tight conversational edits.", byG("podcast")],
    ["Color Grading", "Consistent, filmic grading across commercial spots, narrative cuts and stills.", byG("stills", "commercial")],
    ["Multi-Cam Event Coverage", "Public holidays and live events covered from inside the crowd across multiple angles.", byG("event", "holiday", "holidaystills")]
];
SERVICES.forEach(([n, d, ids], i) => {
    const e = document.createElement("div"); e.className = "svc" + (i ? "" : " open");
    e.innerHTML = `<button type="button" aria-expanded="${!i}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${n}</span><span class="pm">${ic("plus")}</span></button><div class="body"><div><p>${d}</p><div class="links">${ids.map(k => `<button type="button" data-p="${k}">${PROJECTS[k].title}${ic("arrow")}</button>`).join("")}</div></div></div>`;
    e.firstElementChild.onclick = () => { const o = !e.classList.contains("open"); document.querySelectorAll(".svc").forEach(s => { s.classList.remove("open"); s.firstElementChild.setAttribute("aria-expanded", false) }); e.classList.toggle("open", o); e.firstElementChild.setAttribute("aria-expanded", o) };
    e.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { shown = ids; openAt(+b.dataset.p) });
    $("#svc").appendChild(e);
});

document.querySelectorAll("[data-me]").forEach(i => i.src = $("#hero-photo").src);
const heroCounts = { commercial: COLLECTIONS.filter(c => c.key === "promotions").reduce((sum, c) => sum + c.items.length, 0), Productions: COLLECTIONS.filter(c => c.key === "Productions" || c.key === "podcast").length };
document.querySelectorAll("[data-cnt]").forEach(e => e.textContent = heroCounts[e.dataset.cnt] ?? 0);
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
    const requested = b.dataset.go;
    const target = requested === "commercial" ? "promotions" : (requested === "events" && !document.querySelector('.filters button[data-f="events"]') ? "all" : requested);
    document.querySelector(`.filters button[data-f="${target}"]`)?.click();
    document.getElementById("work").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
});

$("#book").onclick = () => book(cur);
const links = [...document.querySelectorAll("nav a")];
function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
    let on = null; links.forEach(a => { if ($(a.getAttribute("href")).getBoundingClientRect().top < innerHeight * .4) on = a });
    links.forEach(a => a.classList.toggle("on", a === on));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const bar = $("#top-bar"), menu = $("#menu");
addEventListener("scroll", () => bar.classList.toggle("solid", scrollY > 30), { passive: true });
function setMenu(o) {
    bar.classList.toggle("open", o);
    menu.setAttribute("aria-expanded", String(o));
    menu.setAttribute("aria-label", o ? "Close navigation" : "Open navigation");
}
menu.onclick = () => setMenu(!bar.classList.contains("open"));
document.querySelectorAll("nav a").forEach(a => a.onclick = () => setMenu(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false) });
document.addEventListener("pointerdown", e => { if (bar.classList.contains("open") && !bar.contains(e.target)) setMenu(false) });

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("pre"); io.unobserve(x.target) } }), { threshold: .08 });
    document.querySelectorAll(".reveal").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el) } });
}
