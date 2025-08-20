# O'COFFEE - Suporte TI
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Suporte TI - O'COFFEE</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Suporte TI - O'COFFEE</h1>
        <p>Preencha o formulário para abrir um chamado:</p>
        <form id="form-chamado">
            <label for="nome">Nome:</label>
            <input type="text" id="nome" name="nome" required>

            <label for="email">E-mail:</label>
            <input type="email" id="email" name="email" required>

            <label for="departamento">Departamento:</label>
            <input type="text" id="departamento" name="departamento" required>

            <label for="descricao">Descrição do problema:</label>
            <textarea id="descricao" name="descricao" required></textarea>

            <button type="submit">Enviar Chamado</button>
        </form>
        <div id="mensagem"></div>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>
    <script src="script.js"></script>
</body>
</html>
