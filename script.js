/* 1) MENU NO TELEMÓVEL */
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.getElementById('menu');

// A classe "com-js" diz ao CSS que já pode esconder o menu em ecrãs pequenos.
document.documentElement.classList.add('com-js');

// O botão só aparece em ecrãs pequenos.
const ecraPequeno = window.matchMedia('(max-width: 920px)');
function mostrarBotaoMenu() {
  botaoMenu.hidden = !ecraPequeno.matches;
}
mostrarBotaoMenu();
ecraPequeno.addEventListener('change', mostrarBotaoMenu);

function abrirMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', String(abrir));
}

botaoMenu.addEventListener('click', function () {
  abrirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
});

menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () { abrirMenu(false); });
});

// A tecla Escape fecha o menu e devolve o foco ao botão.
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
    abrirMenu(false);
    botaoMenu.focus();
  }
});
