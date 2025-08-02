// Date pentru membrii echipei
const teamMembers = [
    {
        id: 1,
        name: "Ana Popescu",
        role: "Lead Developer",
        description: "Pasionată de dezvoltarea web și tehnologii moderne.",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=300&h=300&fit=crop&crop=face",
        bio: "Ana are peste 8 ani de experiență în dezvoltarea web și este specializată în React, Node.js și arhitectura de sisteme. Ea conduce echipa noastră de dezvoltare și se asigură că toate proiectele respectă cele mai înalte standarde de calitate.",
        skills: ["React", "Node.js", "TypeScript", "MongoDB", "AWS", "Leadership"],
        social: {
            linkedin: "https://linkedin.com/in/ana-popescu",
            github: "https://github.com/ana-popescu",
            email: "ana@company.com"
        }
    },
    {
        id: 2,
        name: "Mihai Ionescu",
        role: "UI/UX Designer",
        description: "Creează experiențe digitale memorabile și intuitive.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
        bio: "Mihai este un designer cu ochi pentru detalii și o pasiune pentru crearea de interfețe frumoase și funcționale. Cu peste 6 ani de experiență, el transformă ideile complexe în soluții simple și elegante.",
        skills: ["Figma", "Adobe Creative Suite", "Prototyping", "User Research", "Design Systems", "HTML/CSS"],
        social: {
            linkedin: "https://linkedin.com/in/mihai-ionescu",
            twitter: "https://twitter.com/mihai_designer",
            email: "mihai@company.com"
        }
    },
    {
        id: 3,
        name: "Elena Georgescu",
        role: "Full Stack Developer",
        description: "Specialist în dezvoltarea aplicațiilor web complete.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
        bio: "Elena este o dezvoltatoare versatilă care lucrează atât pe frontend cât și pe backend. Ea are experiență vastă cu multiple tehnologii și este cunoscută pentru abilitățile ei de rezolvare a problemelor complexe.",
        skills: ["Vue.js", "Python", "Django", "PostgreSQL", "Docker", "CI/CD"],
        social: {
            linkedin: "https://linkedin.com/in/elena-georgescu",
            github: "https://github.com/elena-georgescu",
            email: "elena@company.com"
        }
    },
    {
        id: 4,
        name: "Andrei Marinescu",
        role: "DevOps Engineer",
        description: "Optimizează și automatizează procesele de dezvoltare.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
        bio: "Andrei se ocupă de infrastructura și automatizarea proceselor. Cu experiența sa în cloud computing și containerizare, el se asigură că aplicațiile noastre rulează eficient și sigur.",
        skills: ["AWS", "Kubernetes", "Docker", "Terraform", "Jenkins", "Monitoring"],
        social: {
            linkedin: "https://linkedin.com/in/andrei-marinescu",
            github: "https://github.com/andrei-marinescu",
            email: "andrei@company.com"
        }
    },
    {
        id: 5,
        name: "Ioana Vasilescu",
        role: "Product Manager",
        description: "Coordonează echipa și gestionează proiectele cu atenție la detalii.",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face",
        bio: "Ioana are o viziune strategică asupra produselor și se asigură că toate proiectele sunt livrate la timp și în conformitate cu cerințele clienților. Ea facilitează comunicarea între echipe și stakeholderi.",
        skills: ["Project Management", "Agile", "Scrum", "Analytics", "Strategy", "Communication"],
        social: {
            linkedin: "https://linkedin.com/in/ioana-vasilescu",
            twitter: "https://twitter.com/ioana_pm",
            email: "ioana@company.com"
        }
    },
    {
        id: 6,
        name: "Cristian Stoica",
        role: "Mobile Developer",
        description: "Dezvoltă aplicații mobile native și cross-platform.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
        bio: "Cristian este specializat în dezvoltarea aplicațiilor mobile pentru iOS și Android. Cu experiența sa în React Native și Flutter, el creează aplicații mobile performante și user-friendly.",
        skills: ["React Native", "Flutter", "iOS", "Android", "Firebase", "API Integration"],
        social: {
            linkedin: "https://linkedin.com/in/cristian-stoica",
            github: "https://github.com/cristian-stoica",
            email: "cristian@company.com"
        }
    }
];

// Funcție pentru randarea membrilor echipei
function renderTeamMembers() {
    const teamGrid = document.getElementById('teamGrid');
    
    teamMembers.forEach(member => {
        const memberCard = createMemberCard(member);
        teamGrid.appendChild(memberCard);
    });
}

// Funcție pentru crearea unui card de membru
function createMemberCard(member) {
    const card = document.createElement('div');
    card.className = 'team-member';
    card.setAttribute('data-member-id', member.id);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Vezi detaliile pentru ${member.name}`);
    
    const socialLinksHTML = Object.entries(member.social).map(([platform, url]) => {
        const iconClass = getSocialIcon(platform);
        return `<a href="${url}" class="social-link ${platform}" aria-label="${platform}" target="_blank" rel="noopener noreferrer">
                    <i class="${iconClass}"></i>
                </a>`;
    }).join('');
    
    card.innerHTML = `
        <div class="member-image">
            <img src="${member.image}" alt="${member.name}" loading="lazy">
        </div>
        <div class="member-info">
            <h3>${member.name}</h3>
            <p class="member-role">${member.role}</p>
            <p class="member-description">${member.description}</p>
            <div class="social-links">
                ${socialLinksHTML}
            </div>
        </div>
    `;
    
    // Adaugă event listener pentru modal
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.social-link')) {
            showMemberModal(member);
        }
    });
    
    // Suport pentru keyboard navigation
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!e.target.closest('.social-link')) {
                showMemberModal(member);
            }
        }
    });
    
    return card;
}

// Funcție pentru obținerea iconiței sociale
function getSocialIcon(platform) {
    const icons = {
        linkedin: 'fab fa-linkedin-in',
        twitter: 'fab fa-twitter',
        github: 'fab fa-github',
        email: 'fas fa-envelope'
    };
    return icons[platform] || 'fas fa-link';
}

// Funcție pentru afișarea modalului
function showMemberModal(member) {
    const modal = document.getElementById('memberModal');
    const modalBody = document.getElementById('modalBody');
    
    const skillsHTML = member.skills.map(skill => 
        `<span class="skill-tag">${skill}</span>`
    ).join('');
    
    const socialLinksHTML = Object.entries(member.social).map(([platform, url]) => {
        const iconClass = getSocialIcon(platform);
        return `<a href="${url}" class="social-link ${platform}" aria-label="${platform}" target="_blank" rel="noopener noreferrer">
                    <i class="${iconClass}"></i>
                </a>`;
    }).join('');
    
    modalBody.innerHTML = `
        <div class="modal-member-image">
            <img src="${member.image}" alt="${member.name}">
        </div>
        <div class="modal-member-info">
            <h2>${member.name}</h2>
            <p class="modal-member-role">${member.role}</p>
            <div class="modal-member-bio">
                <p>${member.bio}</p>
            </div>
            <div class="modal-skills">
                <h4>Competențe</h4>
                <div class="skills-list">
                    ${skillsHTML}
                </div>
            </div>
            <div class="social-links">
                ${socialLinksHTML}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Focus pe modal pentru accessibility
    modal.focus();
}

// Funcție pentru închiderea modalului
function closeMemberModal() {
    const modal = document.getElementById('memberModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners pentru modal
document.addEventListener('DOMContentLoaded', function() {
    // Randează membrii echipei
    renderTeamMembers();
    
    // Event listener pentru închiderea modalului
    const closeBtn = document.getElementById('closeModal');
    const modal = document.getElementById('memberModal');
    
    closeBtn.addEventListener('click', closeMemberModal);
    
    // Închide modalul când se face click în afara conținutului
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeMemberModal();
        }
    });
    
    // Închide modalul cu tasta Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeMemberModal();
        }
    });
    
    // Animații pentru scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observă toate cardurile membrilor pentru animații
    document.querySelectorAll('.team-member').forEach(member => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px)';
        member.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(member);
    });
    
    // Lazy loading pentru imagini
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// Funcții utilitare pentru performanță
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimizare pentru resize
const handleResize = debounce(() => {
    // Recalculează layout-ul dacă este necesar
    const teamGrid = document.getElementById('teamGrid');
    if (teamGrid) {
        teamGrid.style.transition = 'none';
        setTimeout(() => {
            teamGrid.style.transition = '';
        }, 100);
    }
}, 250);

window.addEventListener('resize', handleResize);

// Suport pentru prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
    document.documentElement.style.setProperty('--transition-duration', '0.01ms');
}

// Analytics simple (opțional)
function trackInteraction(action, element) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': 'Team Component',
            'event_label': element
        });
    }
}

// Export pentru utilizare în alte module (dacă este necesar)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        teamMembers,
        renderTeamMembers,
        showMemberModal,
        closeMemberModal
    };
}
