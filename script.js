// ===== DONNÉES =====
let userProgress = {
    points: 0,
    completedExercises: [],
    badges: [],
    courseProgress: {
        html: 0,
        css: 0,
        js: 0
    }
};

// Charger la progression depuis localStorage
function loadProgress() {
    const saved = localStorage.getItem('mrbdevweb_progress');
    if (saved) {
        userProgress = JSON.parse(saved);
        updateProgressUI();
    }
}

// Sauvegarder la progression
function saveProgress() {
    localStorage.setItem('mrbdevweb_progress', JSON.stringify(userProgress));
    updateProgressUI();
}

// ===== NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    initExercises();
    initEditor();
    
    // Navigation smooth scroll
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId.substring(1));
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Burger menu
    const burger = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (burger) {
        burger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
});

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ===== COURS =====
const coursesData = {
    html: {
        title: 'HTML - Langage de balisage',
        lessons: [
            {
                title: 'Introduction au HTML',
                content: `
                    <h2>Qu'est-ce que le HTML ?</h2>
                    <p>HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web.</p>
                    
                    <h3>Structure de base</h3>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;Ma première page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Bonjour le monde!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    
                    <h3>Les balises de base</h3>
                    <ul>
                        <li><strong>&lt;h1&gt; à &lt;h6&gt;</strong> : Titres (h1 le plus important)</li>
                        <li><strong>&lt;p&gt;</strong> : Paragraphe</li>
                        <li><strong>&lt;a href="..."&gt;</strong> : Lien</li>
                        <li><strong>&lt;img src="..."&gt;</strong> : Image</li>
                        <li><strong>&lt;div&gt;</strong> : Conteneur bloc</li>
                        <li><strong>&lt;span&gt;</strong> : Conteneur en ligne</li>
                    </ul>
                    
                    <h3>Exemple pratique</h3>
                    <pre><code>&lt;h1&gt;Mon site web&lt;/h1&gt;
&lt;p&gt;Bienvenue sur mon site&lt;/p&gt;
&lt;a href="https://google.com"&gt;Aller sur Google&lt;/a&gt;
&lt;img src="image.jpg" alt="Description"&gt;</code></pre>
                `
            },
            {
                title: 'Formulaires HTML',
                content: `
                    <h2>Les formulaires en HTML</h2>
                    <p>Les formulaires permettent de collecter des données de l'utilisateur.</p>
                    
                    <h3>Exemple de formulaire</h3>
                    <pre><code>&lt;form&gt;
    &lt;label&gt;Nom :&lt;/label&gt;
    &lt;input type="text" placeholder="Ton nom"&gt;
    
    &lt;label&gt;Email :&lt;/label&gt;
    &lt;input type="email" placeholder="ton@email.com"&gt;
    
    &lt;label&gt;Message :&lt;/label&gt;
    &lt;textarea placeholder="Ton message"&gt;&lt;/textarea&gt;
    
    &lt;button type="submit"&gt;Envoyer&lt;/button&gt;
&lt;/form&gt;</code></pre>
                    
                    <h3>Types d'inputs</h3>
                    <ul>
                        <li><code>text</code> : Texte simple</li>
                        <li><code>email</code> : Adresse email</li>
                        <li><code>password</code> : Mot de passe</li>
                        <li><code>number</code> : Nombre</li>
                        <li><code>checkbox</code> : Case à cocher</li>
                        <li><code>radio</code> : Bouton radio</li>
                    </ul>
                `
            }
        ]
    },
    css: {
        title: 'CSS - Feuilles de style',
        lessons: [
            {
                title: 'Introduction au CSS',
                content: `
                    <h2>Qu'est-ce que le CSS ?</h2>
                    <p>CSS (Cascading Style Sheets) permet de styliser les pages HTML.</p>
                    
                    <h3>Les sélecteurs</h3>
                    <pre><code>/* Sélecteur d'élément */
h1 {
    color: blue;
}

/* Sélecteur de classe */
.ma-classe {
    font-size: 20px;
}

/* Sélecteur d'ID */
#mon-id {
    background: yellow;
}</code></pre>
                    
                    <h3>Propriétés courantes</h3>
                    <ul>
                        <li><code>color</code> : Couleur du texte</li>
                        <li><code>background</code> : Couleur de fond</li>
                        <li><code>font-size</code> : Taille de police</li>
                        <li><code>padding</code> : Espacement intérieur</li>
                        <li><code>margin</code> : Espacement extérieur</li>
                        <li><code>border</code> : Bordure</li>
                    </ul>
                `
            },
            {
                title: 'Flexbox et Grid',
                content: `
                    <h2>Layouts modernes avec Flexbox et Grid</h2>
                    
                    <h3>Flexbox</h3>
                    <pre><code>.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}</code></pre>
                    
                    <h3>Grid</h3>
                    <pre><code>.grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
}</code></pre>
                    
                    <h3>Responsive Design</h3>
                    <pre><code>@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}</code></pre>
                `
            }
        ]
    },
    js: {
        title: 'JavaScript - Programmation',
        lessons: [
            {
                title: 'Introduction au JavaScript',
                content: `
                    <h2>Qu'est-ce que JavaScript ?</h2>
                    <p>JavaScript est un langage de programmation qui rend les pages web interactives.</p>
                    
                    <h3>Variables</h3>
                    <pre><code>let nom = "Mr.B";
const age = 25;
var ville = "Dakar";</code></pre>
                    
                    <h3>Fonctions</h3>
                    <pre><code>function direBonjour(nom) {
    return "Bonjour " + nom;
}

console.log(direBonjour("Mr.B"));</code></pre>
                    
                    <h3>Événements</h3>
                    <pre><code>document.querySelector('button').addEventListener('click', function() {
    alert('Bouton cliqué !');
});</code></pre>
                `
            },
            {
                title: 'DOM Manipulation',
                content: `
                    <h2>Manipuler le DOM</h2>
                    <p>Le DOM (Document Object Model) permet d'interagir avec la page HTML.</p>
                    
                    <h3>Sélectionner des éléments</h3>
                    <pre><code>// Par ID
const element = document.getElementById('mon-id');

// Par classe
const elements = document.querySelectorAll('.ma-classe');

// Par balise
const paragraphes = document.getElementsByTagName('p');</code></pre>
                    
                    <h3>Modifier le contenu</h3>
                    <pre><code>element.textContent = "Nouveau texte";
element.innerHTML = "&lt;strong&gt;Texte en gras&lt;/strong&gt;";
element.style.color = "red";</code></pre>
                    
                    <h3>Créer des éléments</h3>
                    <pre><code>const newDiv = document.createElement('div');
newDiv.textContent = "Nouveau div";
document.body.appendChild(newDiv);</code></pre>
                `
            }
        ]
    }
};

function openCourse(courseType) {
    const course = coursesData[courseType];
    const modal = document.getElementById('courseModal');
    const content = document.getElementById('courseContent');
    
    let html = `<h1>${course.title}</h1>`;
    
    course.lessons.forEach((lesson, index) => {
        html += `
            <div class="lesson fade-in" style="animation-delay: ${index * 0.1}s">
                <h2>${index + 1}. ${lesson.title}</h2>
                ${lesson.content}
            </div>
        `;
    });
    
    content.innerHTML = html;
    modal.style.display = 'block';
    
    // Marquer comme vu et augmenter progression
    if (!userProgress.courseProgress[courseType]) {
        userProgress.courseProgress[courseType] = 0;
    }
    userProgress.courseProgress[courseType] = Math.min(100, userProgress.courseProgress[courseType] + 20);
    saveProgress();
}

function closeCourseModal() {
    document.getElementById('courseModal').style.display = 'none';
}

// ===== ÉDITEUR DE CODE =====
function initEditor() {
    const tabs = document.querySelectorAll('.tab-btn');
    const editors = document.querySelectorAll('.code-editor');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetEditor = this.getAttribute('data-tab');
            
            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update editors
            editors.forEach(e => e.classList.remove('active'));
            document.getElementById(targetEditor).classList.add('active');
        });
    });
}

function runCode() {
    const html = document.getElementById('html-editor').value;
    const css = document.getElementById('css-editor').value;
    const js = document.getElementById('js-editor').value;
    
    const preview = document.getElementById('preview');
    const previewDoc = preview.contentDocument || preview.contentWindow.document;
    
    const fullCode = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${css}</style>
        </head>
        <body>
            ${html}
            <script>
                try {
                    ${js}
                } catch(e) {
                    document.body.innerHTML += '<p style="color: red; padding: 20px;">Erreur: ' + e.message + '</p>';
                }
            <\/script>
        </body>
        </html>
    `;
    
    previewDoc.open();
    previewDoc.write(fullCode);
    previewDoc.close();
}

function clearCode() {
    if (confirm('Effacer tout le code ?')) {
        document.getElementById('html-editor').value = '';
        document.getElementById('css-editor').value = '';
        document.getElementById('js-editor').value = '';
        document.getElementById('preview').src = '';
    }
}

// ===== EXERCICES =====
const exercisesData = [
    {
        id: 1,
        title: 'Créer un titre',
        description: 'Crée un titre h1 avec le texte "Bonjour"',
        difficulty: 'easy',
        points: 10,
        type: 'html',
        solution: '<h1>Bonjour</h1>',
        check: (code) => code.includes('<h1>') && code.includes('Bonjour')
    },
    {
        id: 2,
        title: 'Ajouter un paragraphe',
        description: 'Crée un paragraphe avec ton nom',
        difficulty: 'easy',
        points: 10,
        type: 'html',
        solution: '<p>Ton nom</p>',
        check: (code) => code.includes('<p>') && code.includes('</p>')
    },
    {
        id: 3,
        title: 'Créer un lien',
        description: 'Crée un lien vers Google',
        difficulty: 'easy',
        points: 15,
        type: 'html',
        solution: '<a href="https://google.com">Google</a>',
        check: (code) => code.includes('<a') && code.includes('href')
    },
    {
        id: 4,
        title: 'Changer la couleur',
        description: 'Change la couleur d\'un texte en bleu avec CSS',
        difficulty: 'easy',
        points: 15,
        type: 'css',
        solution: 'color: blue;',
        check: (code) => code.includes('color') && (code.includes('blue') || code.includes('#'))
    },
    {
        id: 5,
        title: 'Centrer du texte',
        description: 'Centre du texte avec text-align',
        difficulty: 'easy',
        points: 15,
        type: 'css',
        solution: 'text-align: center;',
        check: (code) => code.includes('text-align') && code.includes('center')
    },
    {
        id: 6,
        title: 'Créer un bouton stylé',
        description: 'Crée un bouton avec padding et background',
        difficulty: 'medium',
        points: 20,
        type: 'css',
        solution: 'button { padding: 10px; background: blue; }',
        check: (code) => code.includes('padding') && code.includes('background')
    },
    {
        id: 7,
        title: 'Afficher une alerte',
        description: 'Affiche une alerte avec JavaScript',
        difficulty: 'easy',
        points: 15,
        type: 'js',
        solution: 'alert("Hello");',
        check: (code) => code.includes('alert')
    },
    {
        id: 8,
        title: 'Déclarer une variable',
        description: 'Déclare une variable "nom" avec ton nom',
        difficulty: 'easy',
        points: 15,
        type: 'js',
        solution: 'let nom = "Mr.B";',
        check: (code) => (code.includes('let') || code.includes('const') || code.includes('var')) && code.includes('nom')
    },
    {
        id: 9,
        title: 'Créer une fonction',
        description: 'Crée une fonction qui affiche "Bonjour"',
        difficulty: 'medium',
        points: 20,
        type: 'js',
        solution: 'function direBonjour() { console.log("Bonjour"); }',
        check: (code) => code.includes('function') && code.includes('Bonjour')
    },
    {
        id: 10,
        title: 'Changer le texte d\'un élément',
        description: 'Change le texte d\'un élément avec getElementById',
        difficulty: 'medium',
        points: 25,
        type: 'js',
        solution: 'document.getElementById("id").textContent = "Nouveau texte";',
        check: (code) => code.includes('getElementById') && code.includes('textContent')
    },
    {
        id: 11,
        title: 'Flexbox layout',
        description: 'Crée un conteneur flex centré',
        difficulty: 'medium',
        points: 25,
        type: 'css',
        solution: 'display: flex; justify-content: center; align-items: center;',
        check: (code) => code.includes('flex') && code.includes('justify-content')
    },
    {
        id: 12,
        title: 'Événement click',
        description: 'Ajoute un événement click à un bouton',
        difficulty: 'hard',
        points: 30,
        type: 'js',
        solution: 'document.querySelector("button").addEventListener("click", function() {});',
        check: (code) => code.includes('addEventListener') && code.includes('click')
    },
    {
        id: 13,
        title: 'Formulaire complet',
        description: 'Crée un formulaire avec input et button',
        difficulty: 'hard',
        points: 30,
        type: 'html',
        solution: '<form><input type="text"><button>Envoyer</button></form>',
        check: (code) => code.includes('<form>') && code.includes('<input') && code.includes('<button>')
    },
    {
        id: 14,
        title: 'Animation CSS',
        description: 'Crée une animation avec @keyframes',
        difficulty: 'hard',
        points: 35,
        type: 'css',
        solution: '@keyframes slide { from { left: 0; } to { left: 100px; } }',
        check: (code) => code.includes('@keyframes') && code.includes('from') && code.includes('to')
    },
    {
        id: 15,
        title: 'Boucle for',
        description: 'Crée une boucle for de 1 à 10',
        difficulty: 'hard',
        points: 35,
        type: 'js',
        solution: 'for(let i = 1; i <= 10; i++) { console.log(i); }',
        check: (code) => code.includes('for') && code.includes('let') && code.includes('console.log')
    }
];

function initExercises() {
    const container = document.getElementById('exercisesList');
    
    exercisesData.forEach((exercise, index) => {
        const isCompleted = userProgress.completedExercises.includes(exercise.id);
        
        const card = document.createElement('div');
        card.className = 'exercise-card fade-in';
        card.style.animationDelay = `${index * 0.05}s`;
        card.onclick = () => openExercise(exercise.id);
        
        card.innerHTML = `
            <div class="exercise-header">
                <div class="exercise-number">${exercise.id}</div>
                <div class="exercise-difficulty difficulty-${exercise.difficulty}">
                    ${exercise.difficulty === 'easy' ? '🟢 Facile' : exercise.difficulty === 'medium' ? '🟡 Moyen' : '🔴 Difficile'}
                </div>
            </div>
            <h3 class="exercise-title">${exercise.title}</h3>
            <p class="exercise-desc">${exercise.description}</p>
            <div class="exercise-points">
                ⭐ ${exercise.points} points
            </div>
            ${isCompleted ? '<div class="exercise-status status-completed">✅ Terminé</div>' : ''}
        `;
        
        container.appendChild(card);
    });
}

function openExercise(exerciseId) {
    const exercise = exercisesData.find(ex => ex.id === exerciseId);
    const modal = document.getElementById('exerciseModal');
    const content = document.getElementById('exerciseContent');
    
    const isCompleted = userProgress.completedExercises.includes(exercise.id);
    
    content.innerHTML = `
        <h2>Exercice ${exercise.id}: ${exercise.title}</h2>
        <p style="color: var(--gray); margin-bottom: 1rem;">${exercise.description}</p>
        <div style="margin-bottom: 1rem;">
            <span class="exercise-difficulty difficulty-${exercise.difficulty}">
                ${exercise.difficulty === 'easy' ? '🟢 Facile' : exercise.difficulty === 'medium' ? '🟡 Moyen' : '🔴 Difficile'}
            </span>
            <span style="margin-left: 1rem; color: var(--warning); font-weight: 600;">
                ⭐ ${exercise.points} points
            </span>
        </div>
        
        <h3>Ton code ${exercise.type.toUpperCase()}</h3>
        <textarea id="exerciseCode" class="code-editor active" style="display: block; min-height: 200px;" placeholder="Écris ton code ici..."></textarea>
        
        <div style="margin-top: 1rem; display: flex; gap: 1rem;">
            <button class="btn-run" onclick="checkExercise(${exercise.id})">
                Vérifier
            </button>
            <button class="btn-clear" onclick="showSolution(${exercise.id})">
                Voir la solution
            </button>
        </div>
        
        <div id="exerciseResult" style="margin-top: 1rem;"></div>
        
        ${isCompleted ? '<div class="exercise-status status-completed" style="margin-top: 1rem;">✅ Exercice déjà terminé</div>' : ''}
    `;
    
    modal.style.display = 'block';
}

function checkExercise(exerciseId) {
    const exercise = exercisesData.find(ex => ex.id === exerciseId);
    const code = document.getElementById('exerciseCode').value.trim();
    const resultDiv = document.getElementById('exerciseResult');
    
    if (!code) {
        resultDiv.innerHTML = '<p style="color: var(--warning); padding: 1rem; background: rgba(245, 158, 11, 0.1); border-radius: 8px;">⚠️ Écris du code d\'abord !</p>';
        return;
    }
    
    const isCorrect = exercise.check(code);
    
    if (isCorrect) {
        resultDiv.innerHTML = '<p style="color: var(--success); padding: 1rem; background: rgba(16, 185, 129, 0.1); border-radius: 8px;">✅ Bravo ! Exercice réussi !</p>';
        
        // Ajouter les points si pas déjà fait
        if (!userProgress.completedExercises.includes(exercise.id)) {
            userProgress.completedExercises.push(exercise.id);
            userProgress.points += exercise.points;
            
            // Mettre à jour la progression du cours
            const courseType = exercise.type === 'html' ? 'html' : exercise.type === 'css' ? 'css' : 'js';
            userProgress.courseProgress[courseType] = Math.min(100, userProgress.courseProgress[courseType] + 10);
            
            checkBadges();
            saveProgress();
            
            // Animation de succès
            setTimeout(() => {
                closeExerciseModal();
                alert(`🎉 +${exercise.points} points ! Total: ${userProgress.points}`);
                initExercises();
            }, 1500);
        }
    } else {
        resultDiv.innerHTML = '<p style="color: var(--danger); padding: 1rem; background: rgba(239, 68, 68, 0.1); border-radius: 8px;">❌ Pas tout à fait... Réessaye !</p>';
    }
}

function showSolution(exerciseId) {
    const exercise = exercisesData.find(ex => ex.id === exerciseId);
    document.getElementById('exerciseCode').value = exercise.solution;
}

function closeExerciseModal() {
    document.getElementById('exerciseModal').style.display = 'none';
}

// ===== BADGES =====
function checkBadges() {
    // Premier Pas
    if (userProgress.completedExercises.length >= 1 && !userProgress.badges.includes('first-step')) {
        unlockBadge('first-step');
    }
    
    // Maître HTML
    const htmlExercises = exercisesData.filter(ex => ex.type === 'html');
    const completedHTML = htmlExercises.filter(ex => userProgress.completedExercises.includes(ex.id));
    if (completedHTML.length === htmlExercises.length && !userProgress.badges.includes('html-master')) {
        unlockBadge('html-master');
    }
    
    // Artiste CSS
    const cssExercises = exercisesData.filter(ex => ex.type === 'css');
    const completedCSS = cssExercises.filter(ex => userProgress.completedExercises.includes(ex.id));
    if (completedCSS.length === cssExercises.length && !userProgress.badges.includes('css-artist')) {
        unlockBadge('css-artist');
    }
    
    // Ninja JS
    const jsExercises = exercisesData.filter(ex => ex.type === 'js');
    const completedJS = jsExercises.filter(ex => userProgress.completedExercises.includes(ex.id));
    if (completedJS.length === jsExercises.length && !userProgress.badges.includes('js-ninja')) {
        unlockBadge('js-ninja');
    }
    
    // Perfectionniste
    if (userProgress.completedExercises.length === exercisesData.length && !userProgress.badges.includes('perfectionist')) {
        unlockBadge('perfectionist');
    }
}

function unlockBadge(badgeName) {
    userProgress.badges.push(badgeName);
    const badgeElement = document.querySelector(`[data-badge="${badgeName}"]`);
    if (badgeElement) {
        badgeElement.classList.remove('locked');
        badgeElement.classList.add('unlocked');
    }
    alert(`🎖️ Nouveau badge débloqué : ${badgeName} !`);
}

// ===== MISE À JOUR UI PROGRESSION =====
function updateProgressUI() {
    // Points
    document.getElementById('totalPoints').textContent = userProgress.points;
    
    // Exercices
    document.getElementById('completedExercises').textContent = `${userProgress.completedExercises.length} / ${exercisesData.length}`;
    
    // Niveau
    let level = 'Débutant';
    if (userProgress.points >= 300) level = 'Avancé';
    else if (userProgress.points >= 150) level = 'Intermédiaire';
    document.getElementById('currentLevel').textContent = level;
    
    // Barres de progression
    ['html', 'css', 'js'].forEach(course => {
        const progress = userProgress.courseProgress[course] || 0;
        document.getElementById(`${course}Progress`).textContent = `${progress}%`;
        document.getElementById(`${course}Bar`).style.width = `${progress}%`;
    });
    
    // Badges
    userProgress.badges.forEach(badge => {
        const badgeElement = document.querySelector(`[data-badge="${badge}"]`);
        if (badgeElement) {
            badgeElement.classList.remove('locked');
            badgeElement.classList.add('unlocked');
        }
    });
}

// Fermer les modals en cliquant à l'extérieur
window.onclick = function(event) {
    const courseModal = document.getElementById('courseModal');
    const exerciseModal = document.getElementById('exerciseModal');
    
    if (event.target === courseModal) {
        courseModal.style.display = 'none';
    }
    if (event.target === exerciseModal) {
        exerciseModal.style.display = 'none';
    }
}

// Reset progression (pour le développement)
function resetProgress() {
    if (confirm('Réinitialiser toute ta progression ?')) {
        localStorage.removeItem('mrbdevweb_progress');
        location.reload();
    }
}
