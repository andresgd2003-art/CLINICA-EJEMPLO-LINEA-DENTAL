import './style.css'

// Service Data
const servicesData = {
    general: {
        title: "Odontología General",
        description: "La base de una sonrisa saludable comienza aquí. Nuestros servicios de odontología general están diseñados para prevenir problemas, tratar afecciones comunes y mantener tu salud bucal en óptimas condiciones a largo plazo.",
        image: "/images/service_general_dentistry.jpg",
        icon: "ti-dental",
        color: "text-sky-500",
        bg: "bg-sky-50",
        benefits: [
            "Limpiezas profundas y prevención de caries",
            "Detección temprana de problemas bucales",
            "Tratamientos de conducto sin dolor",
            "Empastes estéticos del color del diente"
        ]
    },
    cosmetic: {
        title: "Odontología Cosmética",
        description: "Transformamos tu sonrisa para que refleje tu mejor versión. Utilizamos técnicas avanzadas y materiales de alta calidad para mejorar la estética de tus dientes, dándote la confianza que mereces.",
        image: "/images/service_cosmetic_dentistry.jpg",
        icon: "ti-sparkles",
        color: "text-purple-500",
        bg: "bg-purple-50",
        benefits: [
            "Blanqueamiento dental profesional",
            "Carillas de porcelana de aspecto natural",
            "Diseño de sonrisa digital",
            "Corrección de imperfecciones menores"
        ]
    },
    ortho: {
        title: "Ortodoncia",
        description: "Alineamos tus dientes no solo por estética, sino por funcionalidad. Ofrecemos opciones modernas y discretas para pacientes de todas las edades, asegurando una mordida correcta y una sonrisa armoniosa.",
        image: "/images/service_orthodontics.jpg",
        icon: "ti-braces",
        color: "text-pink-500",
        bg: "bg-pink-50",
        benefits: [
            "Brackets tradicionales y estéticos",
            "Alineadores invisibles (tipo Invisalign)",
            "Corrección de problemas de mordida",
            "Tratamientos para niños y adultos"
        ]
    },
    implants: {
        title: "Implantes Dentales",
        description: "La solución más avanzada para reemplazar dientes perdidos. Nuestros implantes se sienten, se ven y funcionan como dientes naturales, devolviéndote la capacidad de comer, hablar y sonreír con total seguridad.",
        image: "/images/service_implants.jpg",
        icon: "ti-tool",
        color: "text-teal-500",
        bg: "bg-teal-50",
        benefits: [
            "Solución permanente y duradera",
            "Preservación del hueso maxilar",
            "Apariencia y sensación 100% natural",
            "Mejora significativa en la calidad de vida"
        ]
    }
};

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const toggleBtn = document.querySelector('[data-collapse-toggle="navbar-sticky"]');
    const navbarMenu = document.getElementById('navbar-sticky');

    if (toggleBtn && navbarMenu) {
        toggleBtn.addEventListener('click', () => {
            navbarMenu.classList.toggle('hidden');
            const expanded = navbarMenu.classList.contains('hidden') ? 'false' : 'true';
            toggleBtn.setAttribute('aria-expanded', expanded);
        });
    }

    // Modal Logic
    const modal = document.getElementById('service-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalPanel = document.getElementById('modal-panel');
    const modalCloseBtn = document.getElementById('modal-close');
    const serviceCards = document.querySelectorAll('[data-service-id]');

    // Elements to populate
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalImage = document.getElementById('modal-image');
    const modalIcon = document.getElementById('modal-icon');
    const modalIconContainer = document.getElementById('modal-icon-container');
    const modalBenefits = document.getElementById('modal-benefits');

    function openModal(serviceId) {
        const data = servicesData[serviceId];
        if (!data) return;

        // Populate data
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.description;
        modalImage.src = data.image;
        modalImage.alt = data.title;

        // Reset and set icon classes
        modalIcon.className = `text-2xl ti ${data.icon}`;
        modalIconContainer.className = `w-12 h-12 rounded-xl flex items-center justify-center text-white ${data.color.replace('text-', 'bg-')}`; // Using bg color derived from text color logic or just hardcode bg classes in data if needed. 
        // Actually, let's use the bg property from data for the container background, and text-white for icon
        modalIconContainer.className = `w-12 h-12 rounded-xl flex items-center justify-center text-white ${data.color.replace('text-', 'bg-')}`;

        // Populate benefits
        modalBenefits.innerHTML = data.benefits.map(benefit => `
            <li class="flex items-start gap-2">
                <i class="ti ti-check text-green-500 mt-1"></i>
                <span>${benefit}</span>
            </li>
        `).join('');

        // Show modal
        modal.classList.remove('hidden');
        // Small delay for animation
        setTimeout(() => {
            modalBackdrop.classList.remove('opacity-0');
            modalPanel.classList.remove('opacity-0', 'scale-95');
            modalPanel.classList.add('opacity-100', 'scale-100');
        }, 10);
    }

    function closeModal() {
        modalBackdrop.classList.add('opacity-0');
        modalPanel.classList.remove('opacity-100', 'scale-100');
        modalPanel.classList.add('opacity-0', 'scale-95');

        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300); // Match transition duration
    }

    // Event Listeners
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const serviceId = card.getAttribute('data-service-id');
            openModal(serviceId);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
});
