const godsData = [
    {
        name:"Zeus", symbol:"⚡", color:"#3a2a00", textColor:"#f5e6b0",
        modernAnalogy:"The Kernel / Root User: Zeus controls all permissions and schedules the 'divine' processes. Every other god's domain is a subprocess he can terminate or reassign at will.",
        description:"As the supreme architect of the cosmos, Zeus establishes ultimate order and distributes processing power across the divine network. He does not rule by sheer force alone but by delegating specific domains to maintain a perfectly balanced system architecture.",
        quotes:[
            { text:"He apportioned their privileges among the gods, and indicated their various domains.", source:"Hesiod, Theogony", analysis:"This highlights Zeus's transition from a conqueror to an administrator of cosmic law." },
            { text:"The Father of gods and men, at whose thunder the wide earth trembles.", source:"Homer, Iliad", analysis:"The title 'Father' denotes his structural authority over the hierarchy rather than biological paternity." },
            { text:"At whose thunder the wide earth trembles.", source:"Homer, Iliad", analysis:"His atmospheric power was viewed as the ultimate enforcement mechanism of divine justice." }
        ],
        imageUrl:"./images/zeus.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Poseidon", symbol:"🔱", color:"#001f3f", textColor:"#a8d8ea",
        modernAnalogy:"An Unhandled Exception / Network Storm: volatile and unpredictable, Poseidon is capable of crashing any system's forward progress the moment he is disrespected.",
        description:"Poseidon embodies the raw and untamed volatility of nature that constantly threatens human progress. He represents the unpredictable forces and sudden system crashes that ancient mariners had to navigate and appease.",
        quotes:[
            { text:"Mover of the earth and the barren sea.", source:"Homeric Hymn", analysis:"The Greeks recognized the ocean and earthquakes as part of the same destabilizing natural force." },
            { text:"Rousing the storms of every wind, he wrapped land and sea alike in clouds.", source:"Homer, Odyssey", analysis:"His domain represents the chaotic environmental variables that civilization must constantly struggle against." },
            { text:"The earth-shaker made the high mountains tremble.", source:"Homer, Iliad", analysis:"This emphasizes his raw, uncontainable physical power that operates outside of rational negotiation." }
        ],
        imageUrl:"./images/poseidon.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Athena", symbol:"🦉", color:"#1a2a1a", textColor:"#c8e6c9",
        modernAnalogy:"A Highly Optimized Compiler: Athena transforms raw human intent into strategic, efficient execution, stripping away emotional noise and finding the shortest path to victory.",
        description:"Athena transforms human intent into strategic and efficient execution. Rather than relying on brute strength, she acts as a divine catalyst who strips away emotional noise to find the most optimal path to victory.",
        quotes:[
            { text:"Pallas Athena put on the tunic of Zeus, and armed herself for grievous war.", source:"Homer, Iliad", analysis:"Her use of Zeus's armor symbolizes warfare executed with divine authorization and strategic intellect." },
            { text:"I will go to Ithaca, to put courage in his heart.", source:"Homer, Odyssey", analysis:"Athena's intervention is psychological, optimizing human potential rather than fighting their battles directly." },
            { text:"Guardian of the city, terrifying and great.", source:"Homeric Hymn", analysis:"She represents the organized, defensive militarism required to maintain a civilized society." }
        ],
        imageUrl:"./images/athena.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Hera", symbol:"👑", color:"#2a0020", textColor:"#e8b4d0",
        modernAnalogy:"Governance & Protocol: Hera enforces the 'social' API and manages the state of divine alliances. She does not break rules; she weaponizes them.",
        description:"Often misunderstood as merely a jealous spouse, Hera serves as the fierce protector of alliances and social protocols. She governs the immutable rules of divine society and ensures that the structural integrity of Olympus remains uncompromised.",
        quotes:[
            { text:"Hera of the golden throne, queen among the immortals.", source:"Homeric Hymn", analysis:"Her royal status is innate and co-equal in dignity to Zeus, representing the sanctity of the household." },
            { text:"The august spouse of Zeus, filled with anger, smiling the while she beat her about the ears.", source:"Homer, Iliad", analysis:"Her wrath is typically a calculated response to violations of divine protocol and marriage vows." },
            { text:"She who oversees the fulfillment of marriage.", source:"Orphic Hymn", analysis:"She acts as the guarantor of social contracts that ensure the stable continuation of human society." }
        ],
        imageUrl:"./images/hera.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Hades", symbol:"🗝️", color:"#0d0d0d", textColor:"#b0bec5",
        modernAnalogy:"Garbage Collection / Memory Deallocation: Hades manages all 'dead' memory, ensuring the system does not leak resources back into the living heap.",
        description:"Hades operates strictly as the inescapable administrator of the underworld rather than an active tormentor. He manages the allocation of departed souls and ensures a permanent firewall exists between the realms of the living and the dead.",
        quotes:[
            { text:"Ruler of Many, host of many guests.", source:"Homeric Hymn to Demeter", analysis:"The euphemism 'host' reflects the absolute certainty of death and his role as the final receiver of all mortals." },
            { text:"The nether world fell to Hades by the lot, the misty darkness.", source:"Homer, Iliad", analysis:"His domain is an administrative sector of the cosmos, devoid of the moral punishment associated with modern concepts of hell." },
            { text:"Hades, who judges the dead below, with his staff leading the souls of men.", source:"Aeschylus, Suppliant Women", analysis:"He enforces the finality of mortality, ensuring the system memory of the living world is eventually cleared." }
        ],
        imageUrl:"./images/hades.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Apollo", symbol:"🏹", color:"#2a1500", textColor:"#ffe0a0",
        modernAnalogy:"The API / Documentation: Apollo provides the authoritative bridge between divine intent and human understanding. His oracle is the spec; ignoring it causes undefined behavior.",
        description:"Apollo bridges the gap between divine knowledge and human comprehension through prophecy and structure. He acts as the ultimate interface for truth, bringing both illumination and sudden destruction depending on how his laws are interpreted.",
        quotes:[
            { text:"Terrible was the clanging of his silver bow as he moved in his anger.", source:"Homer, Iliad", analysis:"His arrows bring sudden plague, demonstrating how divine perfection can be lethal to mortal systems." },
            { text:"I am the prophet of my father Zeus.", source:"Aeschylus, Eumenides", analysis:"He serves as the singular interface through which the unknowable will of Zeus is translated to humanity." },
            { text:"I will sing of the far-shooter; as he goes through the house of Zeus, the gods tremble before him.", source:"Homeric Hymn", analysis:"The title 'far-shooter' emphasizes his emotional and physical detachment from the human suffering he causes." }
        ],
        imageUrl:"./images/apollo.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Ares", symbol:"⚔️", color:"#1a0000", textColor:"#ff8a80",
        modernAnalogy:"A Race Condition / Kernel Panic: Ares is chaotic, unscheduled violence that corrupts shared state and leaves the system in an unrecoverable halt.",
        description:"Ares personifies the chaotic and bloodthirsty reality of close combat that the ancient Greeks both relied upon and deeply feared. He introduces unscheduled violence and total corruption of shared state into any conflict he touches.",
        quotes:[
            { text:"Scourge of men, tamer of horses:he made straight for Diomedes with his spear.", source:"Homer, Iliad", analysis:"Ares represents the unfiltered, visceral horror of the battlefield, completely distinct from tactical strategy." },
            { text:"Ares, the most hateful of all gods to me, for always strife and wars and battles are dear to you.", source:"Homer, Iliad", analysis:"Even the Greeks viewed the unchecked violence he embodied as a corrupted state of being." },
            { text:"Ares, exceeding in strength, charioteer of war, golden-helmed, doughty in heart.", source:"Homeric Hymn", analysis:"He is celebrated purely for his physical momentum and capacity to shatter defensive lines." }
        ],
        imageUrl:"./images/ares.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    },
    {
        name:"Artemis", symbol:"🦌", color:"#0a1a0a", textColor:"#b2dfdb",
        modernAnalogy:"Encapsulation / Firewall: Artemis protects private wilderness and enforces strict access boundaries. Unauthorized intrusion triggers an immediate, lethal response.",
        description:"Artemis governs the untouched wilderness and enforces strict boundaries regarding who can access her protected domains. She embodies the necessary isolation of nature and responds to any unauthorized intrusion with immediate and lethal precision.",
        quotes:[
            { text:"Artemis of the wild, mistress of animals.", source:"Homer, Iliad", analysis:"She presides over the liminal spaces outside the city walls, enforcing the boundaries of the untamed ecosystem." },
            { text:"Like the archer Artemis going over the mountains, who rejoices in the chase.", source:"Homer, Odyssey", analysis:"Her joy lies in the pursuit and the maintenance of the food chain, separate from human domesticity." },
            { text:"I sing of Artemis, sister of the far-shooter, the pure maiden, slayer of stags.", source:"Homeric Hymn", analysis:"Like her brother, she brings sudden death, acting as a force of natural culling." }
        ],
        imageUrl:"./images/artemis.jpg",
        imageCredit:"Wikimedia Commons, Public Domain"
    }
];

const State = {
    CURRENT:'home',
    SELECTED:null,

    navigate(view, godName = null) {
        this.CURRENT = view;
        this.SELECTED = godName;
        render();
    }
};

function render() {
    const homeView = document.getElementById('home-view');
    const godView  = document.getElementById('god-view');

    if (State.CURRENT === 'home') {
        godView.classList.add('hidden');
        homeView.classList.remove('hidden');
        renderHome(homeView);
    } else {
        homeView.classList.add('hidden');
        godView.classList.remove('hidden');
        renderGod(godView, godsData.find(g => g.name === State.SELECTED));
    }
}

function renderHome(container) {
    container.innerHTML = '';
    godsData.forEach(god => {
        const card = document.createElement('div');
        card.className = 'god-card fade-in';
        card.onclick = () => State.navigate('god', god.name);
        card.innerHTML = `
            <div class="card-symbol">${god.symbol}</div>
            <div class="card-name">${god.name}</div>
            <div class="card-analogy">${god.modernAnalogy.split(':')[0].trim()}</div>
        `;
        container.appendChild(card);
    });
}

function renderGod(container, god) {
    if (!god) return;

    container.style.backgroundColor = god.color;
    container.style.color = god.textColor;
    container.style.borderColor = god.textColor;

    const quotesHTML = god.quotes.map(q => `
        <figure class="quote-block">
            <blockquote>"${q.text}"</blockquote>
            <figcaption class="source">— ${q.source}</figcaption>
            <p class="quote-analysis">${q.analysis}</p>
        </figure>
    `).join('');

    container.innerHTML = `
        <div class="text-content fade-in">
            <h2>${god.symbol} ${god.name}</h2>
            <p class="analogy-label">⚙️ Modern Analogy</p>
            <p class="analogy-text">${god.modernAnalogy}</p>
            <div class="quotes-container">${quotesHTML}</div>
            <p class="analysis">${god.description}</p>
        </div>
        <div class="image-content fade-in" style="animation-delay:0.1s">
            <img src="${god.imageUrl}" alt="Art representing ${god.name}">
            <small>Image:${god.imageCredit}</small>
        </div>
    `;

    const img = container.querySelector('img');
    img.addEventListener('error', () => {
        const fallback = document.createElement('div');
        fallback.className = 'img-fallback';
        fallback.style.background = `radial-gradient(circle, ${god.color} 0%, #000 100%)`;
        fallback.style.border = `4px double ${god.textColor}`;
        fallback.innerHTML = `<span>${god.symbol}</span>`;
        img.replaceWith(fallback);
    }, { once:true });
}

const quizQuestions = [
    {
        q:"When a crisis erupts, your first instinct is to...",
        options:[
            { text:"Take command and delegate roles immediately", god:"Zeus" },
            { text:"Devise the most efficient strategy to contain it", god:"Athena" },
            { text:"Erupt:let your fury make the situation known", god:"Ares" },
            { text:"Accept that some outcomes are simply inevitable", god:"Hades" }
        ]
    },
    {
        q:"Your ideal domain of power would be...",
        options:[
            { text:"The open, unpredictable ocean", god:"Poseidon" },
            { text:"The courts of law and the web of social order", god:"Hera" },
            { text:"A pristine wilderness, free of intruders", god:"Artemis" },
            { text:"The oracle's chamber, where knowledge is power", god:"Apollo" }
        ]
    },
    {
        q:"A rival challenges you publicly. You respond by...",
        options:[
            { text:"Crushing them with the full weight of your authority", god:"Zeus" },
            { text:"Out-maneuvering them strategically:no anger needed", god:"Athena" },
            { text:"Meeting them head-on with overwhelming, raw force", god:"Ares" },
            { text:"Saying nothing:you will simply outlast them", god:"Hades" }
        ]
    },
    {
        q:"What motivates you most deeply?",
        options:[
            { text:"Maintaining a stable, ordered system for all", god:"Hera" },
            { text:"The pursuit of truth and perfect, clear knowledge", god:"Apollo" },
            { text:"Protecting your sovereign territory from all outsiders", god:"Artemis" },
            { text:"The raw thrill of chaos, conquest, and the surge", god:"Poseidon" }
        ]
    },
    {
        q:"Others would name your shadow side as...",
        options:[
            { text:"Autocratic:you confuse authority with infallibility", god:"Zeus" },
            { text:"Corrosive jealousy:slights are never truly forgiven", god:"Hera" },
            { text:"Explosive rage:you destroy what you cannot control", god:"Ares" },
            { text:"Cold detachment:you retreat until others lose you entirely", god:"Hades" }
        ]
    }
];

const Quiz = {
    scores:{},
    step:0,

    start() {
        this.scores = {};
        this.step = 0;
        godsData.forEach(g => { this.scores[g.name] = 0; });
        document.getElementById('quiz-modal').classList.remove('hidden');
        this.render();
    },

    close() {
        document.getElementById('quiz-modal').classList.add('hidden');
    },

    answer(god) {
        this.scores[god]++;
        this.step++;
        if (this.step < quizQuestions.length) {
            this.render();
        } else {
            this.finish();
        }
    },

    render() {
        const q = quizQuestions[this.step];
        const progress = `${this.step + 1} / ${quizQuestions.length}`;
        document.getElementById('quiz-content').innerHTML = `
            <p class="quiz-progress">Question ${progress}</p>
            <div class="quiz-progress-bar">
                <div class="quiz-progress-fill" style="width:${(this.step / quizQuestions.length) * 100}%"></div>
            </div>
            <h3 class="quiz-question">${q.q}</h3>
            <div class="quiz-options">
                ${q.options.map(o => `
                    <button class="quiz-option" onclick="Quiz.answer('${o.god}')">${o.text}</button>
                `).join('')}
            </div>
        `;
    },

    finish() {
        const patron = Object.entries(this.scores).sort((a, b) => b[1] - a[1])[0][0];
        const god = godsData.find(g => g.name === patron);
        this.close();
        State.navigate('god', patron);
        setTimeout(() => {
            const godView = document.getElementById('god-view');
            const banner = document.createElement('div');
            banner.className = 'oracle-result fade-in';
            banner.style.color = god.textColor;
            banner.innerHTML = `🔮 The Oracle has spoken:your patron deity is <strong>${god.name} ${god.symbol}</strong>`;
            godView.prepend(banner);
        }, 100);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-home').addEventListener('click', () => State.navigate('home'));
    document.getElementById('btn-quiz').addEventListener('click', () => Quiz.start());
    document.getElementById('btn-fates').addEventListener('click', () => {
        const randomGod = godsData[Math.floor(Math.random() * godsData.length)];
        State.navigate('god', randomGod.name);
    });
    document.getElementById('quiz-close').addEventListener('click', () => Quiz.close());
    document.getElementById('quiz-overlay').addEventListener('click', e => {
        if (e.target === e.currentTarget) Quiz.close();
    });
    render();
});
