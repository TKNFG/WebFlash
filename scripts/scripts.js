document.addEventListener('DOMContentLoaded', () => {
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
    });

    window.scrollToContact = () => {
        const section = document.getElementById("contact");
        window.scrollTo({ top: section.offsetTop - 80, behavior: "smooth" });
    };

    window.enviarFormulario = () => {
        const nombre = document.getElementById("nombre").value;
        const email = document.getElementById("email").value;
        const mensaje = document.getElementById("mensaje").value;
        const btn = document.getElementById("submitBtn");
        const resp = document.getElementById("respuesta");
        
        if (!nombre || !email || !mensaje) {
            resp.innerHTML = "❌ Por favor, rellena todos los campos.";
            resp.style.color = "#ff4d4d";
            return;
        }

        btn.innerHTML = "Flash sending...";
        btn.disabled = true;

        setTimeout(() => {
            resp.innerHTML = "✅ ¡Enviado con éxito! Te contactaremos pronto.";
            resp.style.color = "#00b09b";
            btn.innerHTML = "Enviar mensaje ahora";
            btn.disabled = false;
            
            document.querySelectorAll('input, textarea').forEach(i => i.value = "");
        }, 1500);
    };
});