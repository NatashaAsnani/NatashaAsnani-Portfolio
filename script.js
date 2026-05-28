document.addEventListener('DOMContentLoaded', function() {
    // Get all skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        const waterFill = card.querySelector('.water-fill');
        const percent = waterFill.getAttribute('data-percent');
        
        // Set custom property for target height
        waterFill.style.setProperty('--target-height', percent + '%');
        
        // Directly fill water according to percent
        waterFill.style.height = percent + '%';
        waterFill.classList.add('filled');
    });
});


// Make entire card clickable for WhatsApp
document.querySelectorAll('.service-card').forEach(card => {
    const btn = card.querySelector('.btn');
    const link = btn.getAttribute('href');
    
    card.addEventListener('click', (e) => {
        // Agar button pe click ho to double na khule
        if (e.target === btn || btn.contains(e.target)) {
            return;
        }
        window.open(link, '_blank');
    });
});