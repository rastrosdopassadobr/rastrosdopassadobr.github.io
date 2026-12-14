// Configuração da página de venda do e-book. Este é o único arquivo que precisa mudar quando o checkout existir.
//
// checkout: link do checkout da Kiwify (ex.: 'https://pay.kiwify.com.br/AbCdEf1'). Vazio = vendas ainda fechadas:
//           os botões levam a #checkout-pendente, que mostra um aviso discreto.
// preco e parcela: copie do checkout da Kiwify (a parcela inclui o acréscimo que a plataforma cobra do comprador).
window.LOJA = {
  checkout: 'https://pay.kiwify.com.br/vrt3kRj',
  preco: 'R$ 24,90',
  parcela: 'ou 5× de R$ 5,51',
};
