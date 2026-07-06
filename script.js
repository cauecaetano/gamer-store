$(document).ready(function() {

    // --- FUNCIONALIDADES DA HOME (index.html) ---

    // 1. Mostrar/Esconder botão "Voltar ao topo" usando JQuery ao scrollar
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });

    // 2. Evento de Clique para scroll suave até o topo
    $('#backToTop').click(function() {
        $('html, body').animate({scrollTop : 0}, 600);
        return false;
    });

    // 3. Feedback visual (JQuery) ao clicar no botão de compra dos cards
    $('.btn-compra').click(function() {
        let produtoNome = $(this).closest('.card-body').find('.card-title').text();
        alert('🎮 Excelente escolha! "' + produtoNome + '" foi adicionado ao seu carrinho.');
    });


    // --- FUNCIONALIDADES DO LOGIN (login.html) ---

    // 4. Mostrar/Ocultar senha no campo de login usando JavaScript puro / JQuery
    $('#btnTogglePassword').click(function() {
        const passwordInput = $('#password');
        const eyeIcon = $('#eyeIcon');
        
        if (passwordInput.attr('type') === 'password') {
            passwordInput.attr('type', 'text');
            eyeIcon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            passwordInput.attr('type', 'password');
            eyeIcon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });

    // 5. Validação JavaScript/JQuery do Formulário de Login
    $('#formLogin').submit(function(event) {
        event.preventDefault(); // Previne o envio padrão do formulário
        
        let email = $('#email').val().trim();
        let password = $('#password').val().trim();
        let alertBox = $('#loginAlert');

        // Remove estados antigos de erro
        alertBox.addClass('d-none').text('');

        // Validação simples dos campos
        if (email === "" || password === "") {
            alertBox.removeClass('d-none').text('⚠️ Por favor, preencha todos os campos obrigatórios para logar.');
            return false;
        }

        if (password.length < 6) {
            alertBox.removeClass('d-none').text('⚠️ A senha deve conter pelo menos 6 caracteres.');
            return false;
        }

        // Simulação de Sucesso se passar na validação
        alert('🚀 Login efetuado com sucesso! Carregando sua conta gamer...');
        window.location.href = 'index.html'; 
    });

    // 6. Cliques nos links extras da tela de login (Apenas ilustração de evento)
    $('#linkEsqueci').click(function(e) {
        e.preventDefault();
        alert('Análise efetuada! Um link de recuperação foi enviado para sua caixa de entrada.');
    });

    $('#linkCriar').click(function(e) {
        e.preventDefault();
        alert('Redirecionando para a criação de um novo perfil de jogador...');
    });
});