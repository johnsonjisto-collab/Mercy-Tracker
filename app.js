const SINS_DATA = [
    {
        id: 1,
        commandment: 1,
        en: "Neglected prayer or relationship with God",
        ml: "ദൈവവുമായുള്ള ബന്ധത്തിലോ പ്രാർത്ഥനയിലോ വീഴ്ച വരുത്തി",
        category: "First Commandment",
        verses: [
            { en: "Thou shalt love the Lord thy God with all thy heart.", ml: "നിന്റെ ദൈവമായ കർത്താവിനെ നീ പൂർണ്ണഹൃദയത്തോടെ സ്നേഹിക്കണം." },
            { en: "Pray without ceasing.", ml: "ഇടവിടാതെ പ്രാർത്ഥിക്കുവിൻ." }
        ]
    },
    {
        id: 2,
        commandment: 2,
        en: "Used God's name disrespectfully or in vain",
        ml: "ദൈവനാമം വൃഥാ പ്രയോഗിച്ചു",
        category: "Second Commandment",
        verses: [
            { en: "Holy and reverend is his name.", ml: "അവിടുത്തെ നാമം പരിശുദ്ധവും ഭയഭക്തിജനകവുമാകുന്നു." }
        ]
    },
    {
        id: 3,
        commandment: 3,
        en: "Missed Mass on Sundays or Holy Days",
        ml: "ഞായറാഴ്ചകളോ കടപ്പെട്ട തിരുനാളുകളോ മുടക്കി",
        category: "Third Commandment",
        verses: [
            { en: "Remember the sabbath day, to keep it holy.", ml: "സാബത്ത്‌ ദിവസം വിശുദ്ധമായി ആചരിക്കാൻ ഓർമ്മിക്കുക." }
        ]
    },
    {
        id: 4,
        commandment: 4,
        en: "Disobeyed or disrespected parents or authorities",
        ml: "മാതാപിതാക്കളെ അനുസരിച്ചില്ല അല്ലെങ്കിൽ ബഹുമാനിച്ചില്ല",
        category: "Fourth Commandment",
        verses: [
            { en: "Honor thy father and thy mother.", ml: "നിന്റെ പിതാവിനെയും മാതാവിനെയും ബഹുമാനിക്കുക." }
        ]
    },
    {
        id: 5,
        commandment: 5,
        en: "Harbored anger, hatred, or engaged in gossip",
        ml: "ദേഷ്യമോ വിദ്വേഷമോ വെച്ചുപുലർത്തി അല്ലെങ്കിൽ പരദൂഷണം പറഞ്ഞു",
        category: "Fifth Commandment",
        verses: [
            { en: "Whosoever hateth his brother is a murderer.", ml: "സ്വന്തം സഹോദരനെ വെറുക്കുന്നവൻ കൊലപാതകിയാണ്." }
        ]
    },
    {
        id: 6,
        commandment: 6,
        en: "Engaged in impure thoughts or actions",
        ml: "അശുദ്ധമായ ചിന്തകളിലോ പ്രവർത്തികളിലോ ഏർപ്പെട്ടു",
        category: "Sixth Commandment",
        verses: [
            { en: "Blessed are the pure in heart: for they shall see God.", ml: "ഹൃദയശുദ്ധിയുള്ളവർ ഭാഗ്യവാന്മാർ; അവർ ദൈവത്തെ കാണും." }
        ]
    },
    {
        id: 7,
        commandment: 7,
        en: "Stole or damaged others' property",
        ml: "മറ്റുള്ളവരുടെ വസ്തുക്കൾ മോഷ്ടിക്കുകയോ നശിപ്പിക്കുകയോ ചെയ്തു",
        category: "Seventh Commandment",
        verses: [
            { en: "Thou shalt not steal.", ml: "മോഷ്ടിക്കരുത്." }
        ]
    },
    {
        id: 8,
        commandment: 8,
        en: "Lied or bore false witness",
        ml: "കള്ളം പറയുകയോ വ്യാജസാക്ഷ്യം പറയുകയോ ചെയ്തു",
        category: "Eighth Commandment",
        verses: [
            { en: "Lying lips are abomination to the Lord.", ml: "കള്ളം പറയുന്ന അധരങ്ങൾ കർത്താവിന് അരോചകമാണ്." }
        ]
    }
];

const PRAYERS = {
    actOfContrition: {
        en: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because I dread the loss of heaven and the pains of hell, but most of all because they offend Thee, my God, Who art all good and deserving of all my love. I firmly resolve, with the help of Thy grace, to confess my sins, to do penance, and to amend my life. Amen.",
        ml: "എന്റെ ദൈവമേ, ഏറ്റവും നല്ലവനും എല്ലാറ്റിനും ഉപരിയായി സ്നേഹിക്കപ്പെടുവാൻ യോഗ്യനുമായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ പൂർണ്ണ ഹൃദയത്തോടെ ഞാൻ മനസ്തപിക്കുകയും പാപങ്ങളെ വെറുക്കുകയും ചെയ്യുന്നു. എന്റെ പാപങ്ങളാൽ എന്റെ ആത്മാവിനെ അശുദ്ധമാക്കിയതിനാലും സ്വർഗ്ഗം നഷ്ടപ്പെടുത്തി നരകത്തിന് അർഹനായി തീർന്നതിനാലും ഞാൻ ഖേദിക്കുന്നു. അങ്ങയുടെ പ്രസാദവരസഹായത്താൽ പാപസാഹചര്യങ്ങൾ ഉപേക്ഷിക്കുമെന്നും മേലിൽ പാപം ചെയ്യുകയില്ലെന്നും ദൃഢമായി ഞാൻ പ്രതിജ്ഞ ചെയ്യുന്നു. ആമ്മേൻ."
    },
    priestAdvice: {
        en: {
            general: "Go in peace, and the Lord be with you. Your sins are forgiven.",
            repentance: "God's mercy is greater than any sin. Focus on daily prayer to stay strong.",
            habitual: "To overcome habitual sins, avoid the near occasions of sin and seek strength in the Eucharist."
        },
        ml: {
            general: "സമാധാനത്തോടെ പോകുക, കർത്താവ് നിങ്ങളോടുകൂടെ ഉണ്ടായിരിക്കട്ടെ. നിങ്ങളുടെ പാപങ്ങൾ പൊറുക്കപ്പെട്ടിരിക്കുന്നു.",
            repentance: "ദൈവത്തിന്റെ കരുണ ഏതൊരു പാപത്തെക്കാളും വലുതാണ്. ശക്തമായി നിലകൊള്ളാൻ ദിവസേനയുള്ള പ്രാർത്ഥനയിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുക.",
            habitual: "സ്ഥിരം പാപങ്ങളെ അതിജീവിക്കാൻ, പാപസാഹചര്യങ്ങൾ ഒഴിവാക്കുകയും വിശുദ്ധ കുർബാനയിൽ ശക്തി തേടുകയും ചെയ്യുക."
        }
    }
};

class MercyTracker {
    constructor() {
        this.user = JSON.parse(localStorage.getItem('mercy_user')) || { name: '', language: 'en' };
        this.sins = JSON.parse(localStorage.getItem('mercy_sins')) || {};
        this.notes = localStorage.getItem('mercy_notes') || '';
        this.init();
    }

    init() {
        if (!this.user.name) {
            this.renderOnboarding();
        } else {
            this.renderDashboard();
        }

        // Hide splash screen after initialization
        setTimeout(() => {
            const splash = document.querySelector('.splash-screen');
            if (splash) splash.style.opacity = '0';
            setTimeout(() => splash?.remove(), 500);
        }, 1500);
    }

    save() {
        localStorage.setItem('mercy_user', JSON.stringify(this.user));
        localStorage.setItem('mercy_sins', JSON.stringify(this.sins));
        localStorage.setItem('mercy_notes', this.notes);
    }

    renderOnboarding() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="onboarding p-8 flex flex-col items-center justify-center h-screen">
                <h2 class="text-2xl font-bold mb-4 text-gold">Welcome to Mercy Tracker</h2>
                <p class="mb-6 text-center">Prepare your soul with the help of God's Word.</p>
                <input type="text" id="user-name" placeholder="Enter your name" class="w-full p-4 border rounded-lg mb-4">
                <button id="start-btn" class="bg-gold text-white p-4 w-full rounded-lg font-bold">START JOURNEY</button>
            </div>
        `;

        document.getElementById('start-btn').addEventListener('click', () => {
            const name = document.getElementById('user-name').value;
            if (name) {
                this.user.name = name;
                this.save();
                this.renderDashboard();
            }
        });
    }

    renderDashboard() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <nav class="nav-bar">
                <span class="font-bold text-gold">Peace be with you, ${this.user.name}</span>
                <div class="nav-actions">
                    <button id="share-btn" class="bg-blue-600 text-white p-2 rounded text-sm mr-2">Share</button>
                    <button id="lang-toggle" class="text-sm font-bold bg-gray-100 p-2 rounded">${this.user.language === 'en' ? 'മലയാളം' : 'English'}</button>
                    <button id="confession-btn" class="ml-2 bg-red-800 text-white p-2 rounded text-sm">Confession</button>
                </div>
            </nav>
            <div class="sins-list pb-20">
                ${SINS_DATA.map(sin => this.createSinCard(sin)).join('')}
            </div>
        `;

        this.attachDashboardEvents();
    }

    createSinCard(sin) {
        const count = this.sins[sin.id] || 0;
        const verse = sin.verses[count % sin.verses.length];
        const showVerse = count > 0;

        return `
            <div class="sin-card" data-id="${sin.id}">
                <div class="sin-header">
                    <div class="sin-title-group">
                        <span class="sin-name">${sin.en}</span>
                        <span class="sin-name-ml">${sin.ml}</span>
                    </div>
                    <span class="counter-badge">${count}</span>
                </div>
                <div class="word-of-god" style="display: ${showVerse ? 'block' : 'none'}">
                    <p class="mb-2">"${this.user.language === 'en' ? verse.en : verse.ml}"</p>
                    <p class="text-xs text-right opacity-70">- Catholic Bible</p>
                </div>
            </div>
        `;
    }

    attachDashboardEvents() {
        document.querySelectorAll('.sin-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.id;
                this.sins[id] = (this.sins[id] || 0) + 1;
                this.save();
                this.renderDashboard();
            });
        });

        document.getElementById('lang-toggle').addEventListener('click', () => {
            this.user.language = this.user.language === 'en' ? 'ml' : 'en';
            this.save();
            this.renderDashboard();
        });

        document.getElementById('share-btn').addEventListener('click', async () => {
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Mercy Tracker',
                        text: 'Check out Mercy Tracker - A Catholic Sin Tracker and Confession Assistant.',
                        url: window.location.href
                    });
                } catch (err) {
                    console.error('Error sharing:', err);
                }
            } else {
                alert('Sharing is not supported on this browser. You can copy the URL: ' + window.location.href);
            }
        });

        document.getElementById('confession-btn').addEventListener('click', () => {
            this.renderConfession();
        });
    }

    renderConfession() {
        const app = document.getElementById('app');
        const totalSins = Object.values(this.sins).reduce((a, b) => a + b, 0);

        app.innerHTML = `
            <div class="confession-view p-6 bg-white min-height-screen">
                <button id="back-btn" class="mb-4 text-gold font-bold">← Back</button>
                <h2 class="text-2xl font-bold mb-6 border-b pb-2">Examination of Conscience</h2>
                
                <div class="summary mb-8">
                    <p class="mb-2">Total Sins tracked: <span class="font-bold text-red-800">${totalSins}</span></p>
                    <button id="pdf-btn" class="bg-gray-800 text-white p-3 rounded w-full font-bold">Download PDF for Confession</button>
                </div>

                <div class="notes-section mb-8">
                    <h3 class="font-bold mb-2">Detailed Sins & Notes</h3>
                    <textarea id="confession-notes" class="w-full p-4 border rounded-lg h-32" placeholder="Write any detailed sins or specific notes for your confession...">${this.notes}</textarea>
                </div>

                <div class="advice-section mb-8">
                    <h3 class="font-bold mb-2">Spiritual Advice (Priest's Counsel)</h3>
                    <div class="p-4 bg-blue-50 italic rounded border-l-4 border-blue-600">
                        <p class="mb-2">${this.user.language === 'en' ? PRAYERS.priestAdvice.en.general : PRAYERS.priestAdvice.ml.general}</p>
                        <p>${totalSins > 10 ? (this.user.language === 'en' ? PRAYERS.priestAdvice.en.habitual : PRAYERS.priestAdvice.ml.habitual) : (this.user.language === 'en' ? PRAYERS.priestAdvice.en.repentance : PRAYERS.priestAdvice.ml.repentance)}</p>
                    </div>
                </div>

                <div class="prayer-section mb-8">
                    <h3 class="font-bold mb-2">Act of Contrition</h3>
                    <p class="p-4 bg-gray-50 italic rounded border-l-4 border-gold">
                        ${this.user.language === 'en' ? PRAYERS.actOfContrition.en : PRAYERS.actOfContrition.ml}
                    </p>
                </div>

                <button id="complete-confession" class="w-full p-4 bg-gold text-white font-bold rounded-lg mt-10">I HAVE COMPLETED CONFESSION</button>
            </div>
        `;

        document.getElementById('back-btn').addEventListener('click', () => this.renderDashboard());
        document.getElementById('pdf-btn').addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            doc.setFontSize(22);
            doc.text("Mercy Tracker - Confession List", 20, 20);
            doc.setFontSize(14);
            doc.text(`Name: ${this.user.name}`, 20, 30);
            doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 40);

            doc.setFontSize(16);
            doc.text("Sins tracked:", 20, 55);

            let y = 65;
            SINS_DATA.forEach(sin => {
                const count = this.sins[sin.id] || 0;
                if (count > 0) {
                    doc.setFontSize(12);
                    doc.text(`${sin.en}: ${count} times`, 25, y);
                    y += 10;
                }
            });

            if (this.notes) {
                y += 10;
                doc.setFontSize(16);
                doc.text("Detailed Notes:", 20, y);
                y += 10;
                doc.setFontSize(12);
                const splitNotes = doc.splitTextToSize(this.notes, 160);
                doc.text(splitNotes, 25, y);
            }

            doc.save(`Confession_${this.user.name}.pdf`);
        });

        document.getElementById('confession-notes').addEventListener('input', (e) => {
            this.notes = e.target.value;
            this.save();
        });

        document.getElementById('complete-confession').addEventListener('click', () => {
            if (confirm("Are you sure? This will reset your current sin list.")) {
                this.sins = {};
                this.notes = '';
                this.save();
                this.renderDashboard();
            }
        });
    }
}

new MercyTracker();
