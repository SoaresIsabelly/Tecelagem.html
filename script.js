// O Grande Encantamento de Proclamação da Compra

// Primeiro, reunimos todos os botões de aquisição que existem na página.
const botoesDeAquisicao = document.querySelectorAll('.botao-de-aquisicao');

// Em seguida, para cada um desses botões, lançamos um feitiço de escuta.
botoesDeAquisicao.forEach(botao => {
    // O feitiço aguarda pacientemente pelo evento 'click'.
    botao.addEventListener('click', () => {
        // Quando o clique ocorre, uma mensagem etérea é proclamada aos céus!
        proclamarAquisicao();
    });
});

/**
 * A função que evoca a mensagem de confirmação,
 * digna de um arauto real.
 */
function proclamarAquisicao() {
    alert("Vossa nobre formiga regozija-se com tal aquisição! Um mensageiro alado levará vosso pedido em breve, selado com cera de abelha e entregue ao amanhecer!");
}