// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Menu Mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fecha o menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header transparente/sólido no scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        }
    });
    
    // Animação dos números das estatísticas
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + (element.dataset.suffix || '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Observador de interseção para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animação de fade-in para elementos
                if (entry.target.classList.contains('service-card') || 
                    entry.target.classList.contains('fleet-card') || 
                    entry.target.classList.contains('value-item')) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    entry.target.style.transition = 'all 0.6s ease-out';
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                }
                
                // Animação dos contadores
                if (entry.target.classList.contains('stat-number')) {
                    const finalValue = parseInt(entry.target.textContent);
                    entry.target.dataset.suffix = entry.target.textContent.replace(/[0-9]/g, '');
                    animateCounter(entry.target, 0, finalValue, 2000);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa elementos para animação
    document.querySelectorAll('.service-card, .fleet-card, .value-item, .stat-number').forEach(el => {
        observer.observe(el);
    });
    
    // Formulário de contato
    const contactForm = document.querySelector('.contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coleta os dados do formulário
        const formData = new FormData(contactForm);
        const data = {
            nome: contactForm.querySelector('input[type="text"]').value,
            telefone: contactForm.querySelector('input[type="tel"]').value,
            email: contactForm.querySelector('input[type="email"]').value,
            servico: contactForm.querySelector('select').value,
            data: contactForm.querySelector('input[type="date"]').value,
            hora: contactForm.querySelector('input[type="time"]').value,
            detalhes: contactForm.querySelector('textarea').value
        };
        
        // Validação básica
        if (!data.nome || !data.telefone || !data.email || !data.servico) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        // Simula envio do formulário (aqui você conectaria com seu backend)
        showNotification('Solicitação enviada com sucesso! Entraremos em contato em breve.', 'success');
        
        // Limpa o formulário
        contactForm.reset();
        
        // Em um cenário real, você enviaria os dados para seu servidor:
        /*
        fetch('/api/contato', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            showNotification('Solicitação enviada com sucesso!', 'success');
            contactForm.reset();
        })
        .catch(error => {
            showNotification('Erro ao enviar solicitação. Tente novamente.', 'error');
        });
        */
    });
    
    // Sistema de notificações
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Estilos da notificação
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: all 0.3s ease;
            max-width: 350px;
        `;
        
        document.body.appendChild(notification);
        
        // Anima a entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Botão de fechar
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            margin-left: 10px;
        `;
        
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Remove automaticamente após 5 segundos
        setTimeout(() => {
            closeNotification(notification);
        }, 5000);
    }
    
    function closeNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    // Scroll to top suave
    const createScrollToTopButton = () => {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'scroll-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--secondary-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
        `;
        
        button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        document.body.appendChild(button);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                button.style.opacity = '1';
                button.style.visibility = 'visible';
            } else {
                button.style.opacity = '0';
                button.style.visibility = 'hidden';
            }
        });
    };
    
    createScrollToTopButton();
    
    // Lazy loading para imagens
    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Máscara para telefone
    const phoneInput = document.querySelector('input[type="tel"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{4,5})(\d{4})$/, '$1-$2');
            e.target.value = value;
        });
    }
    
    // Validação em tempo real do email
    const emailInput = document.querySelector('input[type="email"]');
    if (emailInput) {
        emailInput.addEventListener('blur', function(e) {
            const email = e.target.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                e.target.style.borderColor = '#e74c3c';
                showNotification('Por favor, insira um e-mail válido.', 'error');
            } else {
                e.target.style.borderColor = '#e0e0e0';
            }
        });
    }
    
    // Preloader (se necessário)
    const preloader = document.createElement('div');
    preloader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        ">
            <div style="
                width: 50px;
                height: 50px;
                border: 5px solid #ecf0f1;
                border-top: 5px solid #3498db;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(preloader);
    
    // Remove o preloader após o carregamento
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                if (preloader.parentNode) {
                    preloader.parentNode.removeChild(preloader);
                }
            }, 500);
        }, 1000);
    });
    
    // Console log personalizado para desenvolvimento
    console.log(`
    🚗 CR Transportes Website
    ========================
    Versão: 1.0.0
    Desenvolvido com: HTML5, CSS3, JavaScript
    
    Funcionalidades ativas:
    ✓ Menu mobile responsivo
    ✓ Scroll suave
    ✓ Animações de entrada
    ✓ Formulário de contato
    ✓ Notificações
    ✓ Validação em tempo real
    ✓ Máscaras de entrada
    ✓ Lazy loading
    ✓ Scroll to top
    
    Para suporte: es.crtransportes@gmail.com
    `);
});

// Funções auxiliares globais
window.CRTransportes = {
    // Função para abrir WhatsApp com mensagem pré-definida
    openWhatsApp: function(service = '') {
        let message = `Olá! Gostaria de solicitar um orçamento para transporte executivo.`;
        if (service) {
            message += ` Serviço: ${service}.`;
        }
        const phone = '5527981283557'; // Substitua pelo número real
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    },
    
    // Função para solicitar orçamento rápido
    quickQuote: function(serviceType) {
        const section = document.getElementById('contato');
        const serviceSelect = section.querySelector('select');
        
        // Preenche automaticamente o tipo de serviço
        if (serviceSelect) {
            serviceSelect.value = serviceType;
        }
        
        // Rola até o formulário
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Destaca o formulário
        const form = section.querySelector('.contact-form');
        form.style.transform = 'scale(1.02)';
        form.style.boxShadow = '0 20px 40px rgba(52, 152, 219, 0.2)';
        
        setTimeout(() => {
            form.style.transform = 'scale(1)';
            form.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        }, 1000);
    }
};