const EMAILJS_SERVICE_ID = 'service_jofc9p8';
const EMAILJS_TEMPLATE_ID = 'template_uvtjool';
const EMAILJS_USER_ID = '9vy7_zWzgZ-HvE6NJ';

window.onload = function() {
    emailjs.init(EMAILJS_USER_ID);

    document.getElementById('chamadoForm').addEventListener('submit', function(event) {
        event.preventDefault();

        const form = this;
        const msgStatus = document.getElementById('msgStatus');

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
        .then(function() {
            msgStatus.style.color = 'green';
            msgStatus.textContent = 'Chamado enviado com sucesso! Você receberá confirmação em seu e-mail.';
            form.reset();
        }, function(error) {
            msgStatus.style.color = 'red';
            msgStatus.textContent = 'Erro ao enviar chamado. Tente novamente.';
            console.error('EmailJS Error:', error);
        });
    });
};