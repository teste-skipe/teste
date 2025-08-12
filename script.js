
function toggleMenu() {
    var ul = document.querySelector("nav ul");
    ul.classList.toggle("show");
  }


document.getElementById('compartilharBtn').addEventListener('click', function() {
  // Obtém o link do site
  var linkDoSite = window.location.href;

  // Cria um elemento de input para armazenar temporariamente o link
  var inputElement = document.createElement('input');
  inputElement.value = linkDoSite;

  // Adiciona o elemento de input ao corpo do documento
  document.body.appendChild(inputElement);

  // Seleciona o conteúdo do input
  inputElement.select();

  // Copia o conteúdo selecionado para a área de transferência
  document.execCommand('copy');

  // Remove o elemento de input temporário
  document.body.removeChild(inputElement);

  // Alerta o usuário que o link foi copiado
  alert('Link copiado para a área de transferência: ' + linkDoSite);
});