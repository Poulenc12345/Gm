// Stocker les réponses sélectionnées
const selectedAnswers = new Array(11).fill(null); // Index 1-10 pour les questions

// Initialisation après chargement du DOM
document.addEventListener('DOMContentLoaded', function() {
    // Ajouter les écouteurs d'événements aux options
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.addEventListener('click', function() {
            const questionNumber = parseInt(this.getAttribute('data-question'));
            selectOption(this, questionNumber);
        });
    });
    
    // Ajouter les écouteurs d'événements aux boutons
    document.getElementById('reset-btn').addEventListener('click', resetExercise);
    document.getElementById('whatsapp-btn').addEventListener('click', sendViaWhatsApp);
    
    // Scroll au chargement
    setTimeout(function() {
        window.scrollTo(0, 0);
    }, 100);
});

function selectOption(optionElement, questionNumber) {
    // Retirer la sélection précédente pour cette question
    const questionDiv = optionElement.closest('.question');
    const allOptions = questionDiv.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.remove('selected'));
    
    // Ajouter la sélection à l'option cliquée
    optionElement.classList.add('selected');
    
    // Stocker la réponse (A ou B)
    const selectedLetter = optionElement.querySelector('.option-letter').textContent;
    selectedAnswers[questionNumber] = selectedLetter;
}

function resetExercise() {
    // Réinitialiser toutes les sélections visuelles
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.remove('selected'));
    
    // Réinitialiser le tableau des réponses
    for (let i = 1; i <= 10; i++) {
        selectedAnswers[i] = null;
    }
    
    // Réinitialiser le nom
    document.getElementById("student-name").value = "";
    
    // Revenir en haut de la page
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function sendViaWhatsApp() {
    const studentName = document.getElementById("student-name").value.trim();
    
    if (!studentName) {
        alert("Veuillez entrer votre nom avant d'envoyer les réponses.");
        return;
    }
    
    // Vérifier si toutes les questions ont été répondues
    let allAnswered = true;
    let unansweredQuestions = [];
    
    for (let i = 1; i <= 10; i++) {
        if (selectedAnswers[i] === null) {
            allAnswered = false;
            unansweredQuestions.push(i);
        }
    }
    
    // Construire le message WhatsApp
    let message = "*Exercice corrigé : Voix passive*%0A%0A";
    message += "*Élève:* " + studentName + "%0A%0A";
    message += "*Réponses:*%0A";
    
    // Ajouter chaque réponse au message
    for (let i = 1; i <= 10; i++) {
        const answer = selectedAnswers[i];
        message += i + ". " + (answer ? answer : '(non répondu)') + "%0A";
    }
    
    // Si certaines questions n'ont pas été répondues, demander confirmation
    if (!allAnswered) {
        const confirmSend = confirm("Les questions suivantes n'ont pas été répondues : " + unansweredQuestions.join(', ') + ". Voulez-vous quand même envoyer les réponses?");
        if (!confirmSend) return;
    }
    
    // Ouvrir WhatsApp avec le message
    const whatsappUrl = "https://wa.me/?text=" + message;
    window.open(whatsappUrl, '_blank');
}