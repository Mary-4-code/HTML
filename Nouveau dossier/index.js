const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
const button = document.getElementById('submitButton');

// Ajout de l'animation shake directement dans le <head>
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-12px); }
        40%, 80% { transform: translateX(12px); }
    }
`;
document.head.appendChild(shakeStyle);

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nom    = document.getElementById('nom').value.trim();
    const prenom = document.getElementById('prenom').value.trim();
    const email  = document.getElementById('email').value.trim();

    // Animation du bouton
    button.style.transform = 'scale(0.94)';
    setTimeout(() => button.style.transform = '', 150);

    // Vérification
    if (nom && prenom && email && email.includes('@') && email.includes('.')) {
        message.textContent = 'Votre demande est bien envoyée !';
        message.style.color = 'green';
        form.reset();
    } else {
        message.textContent = 'Informations incorrectes';
        message.style.color = 'red';
        form.style.animation = 'shake 0.5s ease';
        setTimeout(() => form.style.animation = '', 500);
    }
});