// Gerenciar tema dark/light mode
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Verificar preferência salva no localStorage
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateToggleButton(savedTheme);

// Evento de clique no botão
themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateToggleButton(newTheme);
});

// Atualizar texto/ícone do botão
function updateToggleButton(theme) {
  if (theme === 'dark') {
    themeToggle.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    themeToggle.innerHTML = '<i data-lucide="moon"></i>';
  }
  // Renderizar ícone Lucide
  lucide.createIcons();
}
