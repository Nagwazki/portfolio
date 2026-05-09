        // تهيئة خلفية Vanta
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof VANTA !== 'undefined') {
                VANTA.NET({
                    el: "#vanta-bg",
                    mouseControls: true,
                    touchControls: true,
                    gyroControls: false,
                    minHeight: 200.00,
                    minWidth: 200.00,
                    scale: 1.00,
                    scaleMobile: 1.00,
                    color: 0xd93535,
                    backgroundColor: 0x0d0617
                });
            }
        }); 

        // تمرير ناعم (Smooth Scrolling)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                // التنقل بين الروابط
                document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
                this.classList.add('active');

                const href = this.getAttribute('href');
                if (href) {
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });

        // إرسال النموذج عبر واتساب
        function handleSubmit(e) {
            e.preventDefault();
            
            const form = e.target;
            const nameInput = form.querySelector('input[type="text"]');
            const emailInput = form.querySelector('input[type="email"]');
            const messageInput = form.querySelector('textarea');

            if (!nameInput || !emailInput || !messageInput) return;

            const phoneNumber = "201225127569"; 
            const fullMessage = `Name: ${nameInput.value}\nEmail: ${emailInput.value}\nMessage: ${messageInput.value}`;
            const encodedMessage = encodeURIComponent(fullMessage);
            const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            window.open(url, '_blank'); // أفضل استخدام open لفتح واتساب في تبويب جديد
            form.reset();
        }
        window.handleSubmit = handleSubmit;

        // مراقب الحركات عند التمرير (Intersection Observer)
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    target.style.opacity = '1';
                    target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // تفعيل الحركات للـ Skills
        document.querySelectorAll('.skill-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            observer.observe(card);
        });

        // جلب المشاريع ديناميكياً
        fetch("./projects.json")
  .then(res => res.json())
  .then((projects) => {
    const container = document.getElementById("projects-container");
    if (!container) return;
    
    let projectsHTML = ""; 
    projects.forEach(project => {
      const techBadges = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join("");
      const demoLink = project.demo ? `<a href="${project.demo}" target="_blank" class="btn-live"><i class="fas fa-external-link-alt"></i> Live</a>` : "";

      projectsHTML += `
        <div class="project-card">
          <img src="${project.image}" alt="${project.title}">
          <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-stack">${techBadges}</div>
            <div class="project-links">
              ${demoLink}
              <a href="${project.github}" target="_blank" class="btn-github"><i class="fab fa-github"></i> GitHub</a>
            </div>
          </div>
        </div>
      `;
    });
    container.innerHTML = projectsHTML;
    // تفعيل الحركات للمشاريع الجديدة
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
  });
