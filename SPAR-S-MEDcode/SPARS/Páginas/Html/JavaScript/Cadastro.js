document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const tipoUsuario = urlParams.get('tipo');

    if (tipoUsuario === 'paciente') {
        document.getElementById('tituloLogin').textContent = 'Cadastro do Paciente';
        document.getElementById('mensagemLogin').textContent = 'Bem-vindo, paciente! Insira seus dados para criar sua conta.';
    } else if (tipoUsuario === 'medico') {
        document.getElementById('tituloLogin').textContent = 'Cadastro do Médico';
        document.getElementById('mensagemLogin').textContent = 'Bem-vindo, médico! Insira seus dados para criar sua conta.';
        document.getElementById('crmContainer').style.display = 'block';
    } else {
        document.getElementById('tituloLogin').textContent = 'Cadastro';
        document.getElementById('mensagemLogin').textContent = 'Por favor, insira seus dados para criar sua conta.';
    }

    // Ajustar o link "Já tenho uma conta" para incluir o tipo
    const linkVoltar = document.querySelector('a[href="Login.html"]');
    if (linkVoltar && tipoUsuario) {
        linkVoltar.href = `Login.html?tipo=${tipoUsuario}`;
    }

    // Toggle para visibilidade da senha
    const toggleButton = document.getElementById('toggleSenha');
    const senhaInput = document.getElementById('senha');

    toggleButton.addEventListener('click', function() {
        if (senhaInput.type === 'password') {
            senhaInput.type = 'text';
            toggleButton.innerHTML = '<img src="imagens/olho_fechado.png" alt="olho_fechado">'; // Ícone de olho fechado
        } else {
            senhaInput.type = 'password';
            toggleButton.innerHTML = '<img src="imagens/olho_aberto.png" alt="olho_aberto">'; // Ícone de olho aberto
        }
    });

    // Toggle para visibilidade da confirmação de senha
    const toggleButtonC = document.getElementById('toggleSenha_C');
    const senhaCInput = document.getElementById('senha_C');

    toggleButtonC.addEventListener('click', function() {
        if (senhaCInput.type === 'password') {
            senhaCInput.type = 'text';
            toggleButtonC.innerHTML = '<img src="imagens/olho_fechado.png" alt="olho_fechado">'; // Ícone de olho fechado
        } else {
            senhaCInput.type = 'password';
            toggleButtonC.innerHTML = '<img src="imagens/olho_aberto.png" alt="olho_aberto">'; // Ícone de olho aberto
        }
    });

    // Validação e submissão do formulário
    const form = document.getElementById('cadastroForm');
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const email = document.getElementById('Email').value;
        const usuario = document.getElementById('usuario').value;
        const senha = document.getElementById('senha').value;
        const senhaC = document.getElementById('senha_C').value;
        const crm = document.getElementById('crm').value;

        // Validações básicas
        if (!email || !usuario || !senha || !senhaC) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        if (senha !== senhaC) {
            alert('As senhas não coincidem.');
            return;
        }

        if (tipoUsuario === 'medico') {
            if (!crm) {
                alert('Por favor, preencha o campo CRM.');
                return;
            }
            if (!/^\d{8}$/.test(crm)) {
                alert('O CRM deve conter exatamente 8 dígitos numéricos.');
                return;
            }
        }

        // Simulação de cadastro bem-sucedido
        alert('Cadastro realizado com sucesso!');

        // Redirecionar para o referrer
        const referrer = document.referrer || 'Main_page.html'; // Fallback para Main_page.html se não houver referrer
        window.location.href = referrer;
    });
});
