document.addEventListener('DOMContentLoaded', () => {

    // ==========================
    // MENU MOBILE
    // ==========================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');

            const icon = menuToggle.querySelector('i');

            if (icon) {
                icon.className = navMenu.classList.contains('open')
                    ? 'fas fa-times'
                    : 'fas fa-bars';
            }
        });
    }

    // Fecha menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu?.classList.contains('open')) {
                navMenu.classList.remove('open');

                const icon = menuToggle?.querySelector('i');

                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            }
        });
    });

    // ==========================
    // SCROLL SPY
    // ==========================
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {

        let currentSectionId = '';
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {
                currentSectionId = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');

            if (
                link.getAttribute('href') === `#${currentSectionId}`
            ) {
                link.classList.add('active');
            }
        });
    });

    // ==========================
    // ACCORDION
    // ==========================
    const accordionItems =
        document.querySelectorAll('.accordion-item');

    // deixa o primeiro aberto
    if (accordionItems.length > 0) {
        accordionItems[0].classList.add('active');
    }

    document
        .querySelectorAll('.accordion-header')
        .forEach(header => {

            header.addEventListener('click', () => {

                const item =
                    header.closest('.accordion-item');

                const isActive =
                    item.classList.contains('active');

                // fecha todos
                accordionItems.forEach(i => {
                    i.classList.remove('active');
                });

                // abre o clicado
                if (!isActive) {
                    item.classList.add('active');
                }
            });

    });

    // ==========================
    // MEUS PROJETOS
    // ==========================
   document
.querySelectorAll(".project-link").outerHTML
.forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const url =
            link.dataset.url;

        window.open(
            url,
            "_blank"
        );

    });

});

   // ==========================
    // contato
    // ==========================
   emailjs.init("maHNsSoJiXXjLLuwI");

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    try {

        const response = await emailjs.send(
            "service_pz46kiq",
            "template_t3em507",
            {
                visitor_email: email
            }
        );

        console.log(response);

        alert("Mensagem enviada!");

        form.reset();

    } catch (error) {

        console.error(error);

        alert("Erro ao enviar.");

    }

});

});

