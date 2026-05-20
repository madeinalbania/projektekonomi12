// ==========================================================================
// 1. DATA ENGINE (TË DHËNAT DEMO REALE)
// ==========================================================================
const BUDDY_DATA = [
    { emri: "Arta Kelmendi", qyteti: "Tiranë", ndihmon: ["Matematikë","Fizikë"], nevojë: ["Anglisht"], niveli: "Avancuar", rating: 4.9 },
    { emri: "Erin Hoxha", qyteti: "Tiranë", ndihmon: ["Anglisht","Histori"], nevojë: ["Matematikë"], niveli: "Mesëm", rating: 4.7 },
    { emri: "Dea Shehu", qyteti: "Durrës", ndihmon: ["Biologji","Kimi"], nevojë: ["Fizikë"], niveli: "Avancuar", rating: 4.8 },
    { emri: "Luka Marku", qyteti: "Shkodër", ndihmon: ["Informatikë","Matematikë"], nevojë: ["Biologji"], niveli: "Bazik", rating: 4.5 },
    { emri: "Sara Gjoka", qyteti: "Vlorë", ndihmon: ["Anglisht","Frëngjisht"], nevojë: ["Kimi"], niveli: "Mesëm", rating: 4.6 },
    { emri: "Noel Basha", qyteti: "Tiranë", ndihmon: ["Kimi","Biologji"], nevojë: ["Informatikë"], niveli: "Avancuar", rating: 4.9 },
    { emri: "Mia Leka", qyteti: "Elbasan", ndihmon: ["Histori","Gjeografi"], nevojë: ["Matematikë"], niveli: "Bazik", rating: 4.3 },
    { emri: "Rei Çela", qyteti: "Durrës", ndihmon: ["Fizikë","Informatikë"], nevojë: ["Anglisht"], niveli: "Mesëm", rating: 4.7 }
];

const QUIZ_DATA = [
    { q: "Çfarë përfaqëson TAM në analizën e tregut?", o: ["Tregun e arritshëm realisht", "Tregun tërësor të disponueshëm", "Kostot totale fikse", "Fitimin neto vjetor"], a: 1 },
    { q: "Nëse një startup vendos çmim shumë të ulët në fillim për të fituar klientë, cilën strategji po përdor?", o: ["Price Skimming", "Penetrim Tregu", "Kosto Marxhinale", "Monopol operative"], a: 1 },
    { q: "Cila është formula e saktë e Pikës së Barazimit (Break-Even)?", o: ["Kostot Fikse * Çmimin", "Kostot Fikse / (Çmimi - Kosto Variabile)", "Të ardhurat - Kostot Totale", "Fitimi Neto / Volumi"], a: 1 },
    { q: "Nëse çmimi i një produkti rritet dhe të ardhurat totale bien përsëri, kërkesa është:", o: ["Elastike", "Inelastike", "Krejtësisht e ngurtë", "Kosto fikse"], a: 0 },
    { q: "Kostoja e serverit për çdo përdorues të ri që shtohet në platformë quhet:", o: ["Kosto Fikse", "Kosto Oportune", "Kosto Variabile", "Kosto e mbyllur"], a: 2 },
    { q: "Çfarë tregon një Cash Flow (Fluksi i Parasë) negativ?", o: ["Biznesi ka bërë shumë fitim", "Paratë që dalin janë më shumë se paratë që hyjnë", "Abonentët janë elastikë", "Kemi arritur pikën break-even"], a: 1 },
    { q: "Efekti i Rrjetit (Network Effects) do të thotë që platforma bëhet:", o: ["Më e lirë për t'u blerë", "Më e vlefshme kur shtohen më shumë përdorues", "Më e ngadaltë në internet", "Me kosto fikse më të larta"], a: 1 },
    { q: "Kostoja e mundësisë që humbasim kur zgjedhim një alternativë biznesi quhet:", o: ["Kosto Variabile", "Kosto Fikse", "Kosto Oportune", "Kosto Marxhinale"], a: 2 },
    { q: "Në modelin e biznesit Freemium, shërbimi bazë ofrohet:", o: ["Me çmim maksimal", "Falas, por paguhet për funksione ekstra", "Vetëm për shkolla", "Në tregun TAM"], a: 1 },
    { q: "Fitimi Neto llogaritet si:", o: ["Të Ardhurat Totale + Kostot Totale", "Të Ardhurat Totale - Kostot Totale", "Kostot Fikse / Përdoruesit", "Segmentimi SOM"], a: 1 }
];

// ==========================================================================
// 2. STATE APP MANAGEMENT & STATE STORAGE
// ==========================================================================
let currentQuizIndex = 0;
let quizScore = 0;

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initAuth();
    initNavigation();
    initFilters();
    initCountUp();
    initBreakEven();
    initFinancialProjections();
    initBizTabs();
    initQuiz();
    initBonusFeatures();
    
    // Render Fillestar i kartave të Buddy-ve
    renderBuddies(BUDDY_DATA);
});

// Systemi i Notifikimeve Toast
function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3500);
}

// ==========================================================================
// 3. THEME MANAGER (DARK / LIGHT MODE)
// ==========================================================================
function initTheme() {
    const btn = document.getElementById("theme-toggle-btn");
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    btn.innerText = savedTheme === "light" ? "🌙" : "☀️";

    btn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        btn.innerText = newTheme === "light" ? "🌙" : "☀️";
        showToast(`U ndryshua në modalitetin ${newTheme === "light" ? "dritë" : "errësirë"}!`);
    });
}

// ==========================================================================
// 4. AUTH ENGINE (SIMULIM AUTENTIKIMI ME LOCALSTORAGE)
// ==========================================================================
function initAuth() {
    const modal = document.getElementById("auth-modal");
    const closeBtn = document.getElementById("close-modal-btn");
    const form = document.getElementById("auth-form");
    
    // Triggers nga Landing Page
    document.getElementById("nav-login-btn").addEventListener("click", () => openModal("Hyr në Llogari"));
    document.getElementById("nav-register-btn").addEventListener("click", () => openModal("Krijo Llogarinë Tënde"));
    document.getElementById("hero-cta-btn").addEventListener("click", () => openModal("Regjistrohu Falas"));
    
    document.querySelectorAll(".register-trigger").forEach(btn => {
        btn.addEventListener("click", () => openModal("Zgjidh këtë Plan"));
    });

    closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("auth-name").value.trim();
        const email = document.getElementById("auth-email").value.trim();
        const pass = document.getElementById("auth-password").value;
        
        let valid = true;
        
        if(!email.includes("@")) {
            document.getElementById("email-error").classList.remove("hidden");
            valid = false;
        } else {
            document.getElementById("email-error").classList.add("hidden");
        }
        
        if(pass.length < 6) {
            document.getElementById("pass-error").classList.remove("hidden");
            valid = false;
        } else {
            document.getElementById("pass-error").classList.add("hidden");
        }
        
        if(valid) {
            localStorage.setItem("sb_user_name", name || "Student");
            localStorage.setItem("sb_user_email", email);
            showToast(`Mirëseerdhe ${name}! Seksioni yt u konfigurua.`);
            modal.classList.add("hidden");
            switchToDashboard();
        }
    });

    document.getElementById("logout-btn").addEventListener("click", () => {
        localStorage.removeItem("sb_user_name");
        localStorage.removeItem("sb_user_email");
        showToast("U çlogove me sukses!");
        switchToLanding();
    });

    // Kontrollo nëse përdoruesi ishte i loguar më parë
    if(localStorage.getItem("sb_user_name")) {
        switchToDashboard();
    }
}

function openModal(title) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("auth-modal").classList.remove("hidden");
}

function switchToDashboard() {
    document.getElementById("landing-page").classList.add("hidden");
    document.getElementById("dashboard-page").classList.remove("hidden");
    
    const name = localStorage.getItem("sb_user_name") || "Student";
    document.getElementById("user-display-name").innerText = name;
    document.getElementById("user-avatar-placeholder").innerText = name.charAt(0).toUpperCase();
}

function switchToLanding() {
    document.getElementById("dashboard-page").classList.add("hidden");
    document.getElementById("landing-page").classList.remove("hidden");
}

// ==========================================================================
// 5. NAVIGATION HUB (DASHBOARD SIDEBAR PANELS)
// ==========================================================================
function initNavigation() {
    const menuItems = document.querySelectorAll(".menu-item");
    const panels = document.querySelectorAll(".dashboard-panel");

    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            menuItems.forEach(i => i.classList.remove("active"));
            panels.forEach(p => p.classList.add("hidden"));
            
            item.classList.add("active");
            const target = item.getAttribute("data-target");
            document.getElementById(target).classList.remove("hidden");
        });
    });
}

// ==========================================================================
// 6. LIVE SEARCH & FILTERING FOR BUDDY CARDS
// ==========================================================================
function initFilters() {
    const nameInput = document.getElementById("search-name-input");
    const subjectSelect = document.getElementById("filter-subject");
    const citySelect = document.getElementById("filter-city");
    const levelSelect = document.getElementById("filter-level");

    const runFilters = () => {
        const nameVal = nameInput.value.toLowerCase();
        const subVal = subjectSelect.value;
        const cityVal = citySelect.value;
        const levelVal = levelSelect.value;

        const filtered = BUDDY_DATA.filter(item => {
            const matchesName = item.emri.toLowerCase().includes(nameVal);
            const matchesSub = subVal === "all" || item.nevojë.includes(subVal) || item.ndihmon.includes(subVal);
            const matchesCity = cityVal === "all" || item.qyteti === cityVal;
            const matchesLevel = levelVal === "all" || item.niveli === levelVal;
            
            return matchesName && matchesSub && matchesCity && matchesLevel;
        });

        renderBuddies(filtered);
    };

    nameInput.addEventListener("input", runFilters);
    subjectSelect.addEventListener("change", runFilters);
    citySelect.addEventListener("change", runFilters);
    levelSelect.addEventListener("change", runFilters);
}

function renderBuddies(data) {
    const container = document.getElementById("buddy-grid-container");
    container.innerHTML = "";

    if(data.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
                <p style="font-size: 18px;">😕 Asnjë Buddy nuk u gjet me këto filtra.</p>
                <p style="font-size: 14px; margin-top: 4px;">Provo të ndryshosh kriteret e kërkimit ose qytetit.</p>
            </div>
        `;
        return;
    }

    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "buddy-card";
        
        const initial = item.emri.charAt(0);
        const jepBadges = item.ndihmon.map(b => `<span class="badge badge-success">${b}</span>`).join(" ");
        const kerkonBadges = item.nevojë.map(b => `<span class="badge badge-warning">${b}</span>`).join(" ");

        card.innerHTML = `
            <div class="buddy-user-info">
                <div class="avatar-circle av-s">${initial}</div>
                <div>
                    <h4>${item.emri}</h4>
                    <p style="font-size: 12px; color: var(--text-secondary);">${item.qyteti} • Niveli ${item.niveli}</p>
                </div>
            </div>
            <div class="buddy-meta-tags">
                <div><span style="font-size: 12px; font-weight: 600;">Ndihmon në:</span> <div class="mt-2">${jepBadges}</div></div>
                <div class="mt-2"><span style="font-size: 12px; font-weight: 600;">Ka nevojë për:</span> <div class="mt-2">${kerkonBadges}</div></div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 12px; border-top: 1px solid var(--border);">
                <span class="rating-stars">★ ${item.rating.toFixed(1)}</span>
                <button class="btn-primary btn-sm action-connect-btn">Lidhu →</button>
            </div>
        `;
        container.appendChild(card);
    });

    // Event listeners për butonat e lidhjes
    container.querySelectorAll(".action-connect-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            showToast("Kërkesa për shkëmbim studimi P2P u dërgua me sukses!");
            btn.innerText = "Në Pritje ⏳";
            btn.style.backgroundColor = "var(--text-secondary)";
            btn.disabled = true;
        });
    });
}

// ==========================================================================
// 7. COUNTER ANIMS (INTERSECTION OBSERVER PËR STATISTIKAT)
// ==========================================================================
function initCountUp() {
    const statsSection = document.getElementById("problem");
    const numbers = document.querySelectorAll(".stat-number");
    
    let animated = false;

    const startAnimation = () => {
        numbers.forEach(num => {
            const target = parseInt(num.getAttribute("data-target"));
            let current = 0;
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            if(target === 0) {
                num.innerText = "0";
                return;
            }

            const timer = setInterval(() => {
                current += 1;
                if(num.getAttribute("data-target") === "35") {
                    num.innerText = current + "€";
                } else {
                    num.innerText = current + "%";
                }
                
                if (current >= target) {
                    if(num.getAttribute("data-target") === "35") num.innerText = target + "€";
                    else num.innerText = target + "%";
                    clearInterval(timer);
                }
            }, stepTime);
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting && !animated) {
                startAnimation();
                animated = true;
            }
        });
    }, { threshold: 0.3 });

    if(statsSection) observer.observe(statsSection);
}

// ==========================================================================
// 8. INTERACTIVE BREAK-EVEN CALCULATOR LOGIC
// ==========================================================================
function initBreakEven() {
    const slider = document.getElementById("be-slider");
    const countText = document.getElementById("be-subscriber-count");
    const costText = document.getElementById("be-cost-text");
    const revText = document.getElementById("be-revenue-text");
    const costBar = document.getElementById("be-cost-bar");
    const revBar = document.getElementById("be-revenue-bar");
    const alertBox = document.getElementById("be-status-alert");

    const TFC = 130; // Total Fixed Cost
    const VC_PER_UNIT = 0.50; // Variable Cost per unit
    const PRICE = 5.00; // Price per unit
    const BREAK_EVEN_POINT = 29;

    const updateCalculator = () => {
        const qty = parseInt(slider.value);
        countText.innerText = qty;

        const totalCost = TFC + (qty * VC_PER_UNIT);
        const totalRevenue = qty * PRICE;
        const profit = totalRevenue - totalCost;

        costText.innerText = totalCost.toFixed(2) + "€";
        revText.innerText = totalRevenue.toFixed(2) + "€";

        // Lartësitë e grafikëve (Max lartësi për mbulim vizual)
        const maxGraphicValue = 500;
        costBar.style.height = Math.min((totalCost / maxGraphicValue) * 100, 100) + "%";
        revBar.style.height = Math.min((totalRevenue / maxGraphicValue) * 100, 100) + "%";

        // Kontrolli i pikës së barazimit dhe statusit
        if(qty >= BREAK_EVEN_POINT) {
            alertBox.className = "status-badge-box alert-success";
            alertBox.innerHTML = `🎉 Biznes fitimprurës! Zona e fitimit neto: <strong>+${profit.toFixed(2)}€ / muaj</strong>. Pika e barazimit u tejkalua.`;
        } else {
            alertBox.className = "status-badge-box alert-danger";
            alertBox.innerHTML = `Biznes me humbje. Duhen edhe të paktën <strong>${BREAK_EVEN_POINT - qty}</strong> abonentë Premium për të arritur Break-Even (29 abonentë).`;
        }
    };

    if(slider) {
        slider.addEventListener("input", updateCalculator);
        updateCalculator(); // rreshtim fillestar
    }
}

// ==========================================================================
// 9. FINANCIAL PROJECTIONS GRAPH & CASH FLOW GENERATOR
// ==========================================================================
function initFinancialProjections() {
    const chartContainer = document.getElementById("financial-growth-chart");
    const tableBody = document.querySelector("#cashflow-table tbody");
    
    if(!chartContainer || !tableBody) return;

    const muajt = ["Jan", "Shk", "Mar", "Pril", "Maj", "Qer", "Kor", "Gush", "Sht", "Tet", "Nën", "Dhjet"];
    // Rritje eksponenciale-realiste e abonentëve përgjatë 12 muajve të vitit të parë
    const abonentetSipasMuajve = [10, 18, 25, 32, 45, 60, 75, 90, 115, 140, 175, 210];
    
    const TFC = 130;
    const VC_UNIT = 0.50;
    const PRICE = 5.00;

    chartContainer.innerHTML = "";
    tableBody.innerHTML = "";

    abonentetSipasMuajve.forEach((subs, index) => {
        const revenue = subs * PRICE;
        const cost = TFC + (subs * VC_UNIT);
        const netProfit = revenue - cost;

        // 1. Ndërtimi i kolonave të grafikut vertikal CSS
        const col = document.createElement("div");
        col.className = "month-column";

        // Përqindjet e lartësisë për grafikun vizual
        const maxVal = 1100; 
        const revHeight = (revenue / maxVal) * 100;
        const costHeight = (cost / maxVal) * 100;

        col.innerHTML = `
            <div class="bars-dual-wrapper">
                <div class="v-bar cost" style="height: ${costHeight}%;" title="Kosto: ${cost}€"></div>
                <div class="v-bar rev" style="height: ${revHeight}%;" title="Të ardhura: ${revenue}€"></div>
            </div>
            <span class="month-name">${muajt[index]}</span>
        `;
        chartContainer.appendChild(col);

        // 2. Plotësimi i rreshtave të tabelës Cash Flow
        const row = document.createElement("tr");
        const profitColor = netProfit >= 0 ? "var(--accent)" : "#EF4444";
        
        row.innerHTML = `
            <td><strong>${muajt[index]}</strong></td>
            <td>${subs}</td>
            <td>${revenue.toFixed(0)} €</td>
            <td>${cost.toFixed(0)} €</td>
            <td style="color: ${profitColor}; font-weight: 600;">${netProfit.toFixed(0)} €</td>
        `;
        tableBody.appendChild(row);
    });
}

// ==========================================================================
// 10. TAB SYSTEM FOR THE BUSINESS PLAN SECTION
// ==========================================================================
function initBizTabs() {
    const tabs = document.querySelectorAll(".biz-tab-btn");
    const contents = document.querySelectorAll(".biz-tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.add("hidden"));

            tab.classList.add("active");
            const targetId = tab.getAttribute("data-tab");
            document.getElementById(targetId).classList.remove("hidden");
        });
    });
}

// ==========================================================================
// 11. INTERACTIVE ECONOMIC ACADEMIC QUIZ ENGINE
// ==========================================================================
function initQuiz() {
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const qText = document.getElementById("quiz-question-text");
    const optionsContainer = document.getElementById("quiz-options-container");
    const progressText = document.getElementById("quiz-progress-text");
    
    if(!qText || !optionsContainer) return;

    const currentData = QUIZ_DATA[currentQuizIndex];
    qText.innerText = `${currentQuizIndex + 1}. ${currentData.q}`;
    progressText.innerText = `Pyetja ${currentQuizIndex + 1} nga ${QUIZ_DATA.length}`;
    
    optionsContainer.innerHTML = "";
    currentData.o.forEach((option, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn";
        btn.innerText = option;
        
        btn.addEventListener("click", () => {
            // Kontrollo përgjigjen
            if(idx === currentData.a) {
                btn.classList.add("correct-ans");
                quizScore += 10;
                document.getElementById("quiz-score-live").innerText = `Pikët: ${quizScore}`;
                showToast("Saktë! +10 Pikë Ekonomike.");
            } else {
                btn.classList.add("wrong-ans");
                // trego të saktën
                optionsContainer.children[currentData.a].classList.add("correct-ans");
                showToast("Përgjigje e gabuar. Rilexo konceptin.");
            }

            // Blloko butonat pas klikimit
            Array.from(optionsContainer.children).forEach(b => b.disabled = true);

            // Kalo te pyetja tjetër me vonesë prej 2 sekondash
            setTimeout(() => {
                currentQuizIndex++;
                if(currentQuizIndex < QUIZ_DATA.length) {
                    renderQuizQuestion();
                } else {
                    finishQuiz();
                }
            }, 2000);
        });

        optionsContainer.appendChild(btn);
    });
}

function finishQuiz() {
    const box = document.getElementById("quiz-box");
    let vleresimi = "Mund të përmirësohesh! Rilexo librin.";
    if(quizScore >= 80) vleresimi = "Shkëlqyeshëm! Ke nota maksimale në Ekonomi! 🏆";
    else if(quizScore >= 50) vleresimi = "Shumë mirë! I kupton konceptet bazë financiare.";

    box.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h4>Kuici Përfundoi!</h4>
            <p style="font-size: 32px; font-weight: 800; color: var(--primary); margin: 12px 0;">${quizScore} / 100 Pikë</p>
            <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 20px;">${vleresimi}</p>
            <button class="btn-primary btn-sm" onclick="resetQuiz()">Provo Përsëri</button>
        </div>
    `;
}

window.resetQuiz = function() {
    currentQuizIndex = 0;
    quizScore = 0;
    document.getElementById("quiz-score-live").innerText = `Pikët: 0`;
    // Rivendos strukturën fillestare të kuicit
    const container = document.getElementById("panel-marketing-plan");
    // Pasi ndryshohet innerHTML, thjesht ri-thërrasim funksionin e parë
    location.reload(); // Mënyra më e pastër për të risjellë gjendjen pa prishur referencat DOM
};

// ==========================================================================
// 12. BONUS ADVANCED ECONOMIC SIMULATIONS (ELASTICITY)
// ==========================================================================
function initBonusFeatures() {
    const elBtn = document.getElementById("btn-elasticity-test");
    const elResult = document.getElementById("elasticity-result");

    if(!elBtn) return;

    elBtn.addEventListener("click", () => {
        // Çmimi 1 = 5, Çmimi 2 = 10 (Rritje 100%)
        // Abonentët 1 = 210, Abonentët 2 = 40 (Rënie 80.9%)
        // Elasticiteti = % Ndryshimi Sasisë / % Ndryshimi Çmimit
        const elasticity = 0.81 / 1.00; 

        elResult.classList.remove("hidden");
        elResult.className = "status-badge-box alert-success text-small mt-2";
        elResult.innerHTML = `
            <strong>Koeficienti i Elasticitetit (Ed): ${elasticity.toFixed(2)}</strong><br>
            Kërkesa është <strong>Inelastike (Ed < 1)</strong>. Nxënësit e konsiderojnë StudyBuddy shërbim thelbësor arsimor, prandaj rritja e çmimit nuk e shkatërron totalisht numrin e abonentëve.
        `;
    });

    // Simulimi i butonit "Bashkohu" te paneli i sesioneve
    document.querySelectorAll(".join-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            showToast("Po lidheni me serverin P2P të StudyBuddy... Dhoma është gati!");
            btn.innerText = "Në Sesion 🟢";
            btn.style.backgroundColor = "var(--accent)";
        });
    });
}