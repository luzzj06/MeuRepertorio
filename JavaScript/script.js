
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener("click", function(e) {
        // Ignora links que são apenas botões de CTA sem hash para evitar erro
        if (this.getAttribute("href") === '#') return; 

        e.preventDefault();
        
        // Adiciona um pequeno offset para que o conteúdo não fique escondido atrás do header (se for fixo)
        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('header').offsetHeight || 0;
          const targetPosition = targetElement.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
          });
        }
      });
    });

    // Mensagem no console para profissionalismo
    console.log("Portfólio da Juliana Andrade - Frontend Developer Jr | Foco em Qualidade e Processos 🚀");
