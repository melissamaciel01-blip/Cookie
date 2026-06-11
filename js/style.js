// Nomes usados para armazenar cookies de forma consistente
// Isso ajuda a evitar erros quando acessamos cookies em diferentes funções
const cookieNames = {
  theme: 'theme',
  visitCount: 'visitCount',
  visitorName: 'visitorName',
  authUser: 'authUser',
  accountUsername: 'accountUsername',
  accountPassword: 'accountPassword',
  language: 'language'
};

// Objetos de tradução para cada idioma suportado
// As chaves aqui são usadas por data-i18n e pela função translate()
const translations = {
  'pt-BR': {
    pageTitle: 'Exemplos de Cookies',
    pageDescription: 'Aprenda como usar cookies para salvar tema, preferências e saudações personalizadas.',
    languageLabel: 'Idioma',
    greetingTitle: 'Saudação',
    namePlaceholder: 'Digite seu nome',
    saveNameButton: 'Salvar nome',
    accountTitle: 'Conta',
    registerTab: 'Cadastrar',
    loginTab: 'Login',
    usernameLabel: 'Usuário',
    passwordLabel: 'Senha',
    confirmPasswordLabel: 'Confirmar senha',
    logoutButton: 'Sair',
    examplesTitle: 'Exemplos de cookies',
    examplesDescription: 'Abaixo você pode ver como cookies armazenam informações no navegador e são lidos no próximo acesso.',
    cookieTheme: 'Guarda o tema atual do site.',
    cookieVisitCount: 'Conta quantas vezes você entrou no site.',
    cookieVisitorName: 'Guarda o seu nome para saudação personalizada.',
    cookieAuthUser: 'Guarda o usuário autenticado.',
    cookieLanguage: 'Guarda o idioma selecionado.',
    controlsTitle: 'Controles',
    controlsDescription: 'Use os botões abaixo para ver os cookies atuais e limpar tudo.',
    showCookiesButton: 'Mostrar cookies',
    clearCookiesButton: 'Limpar cookies',
    cookieOutput: 'Nenhum cookie exibido ainda.',
    footerText: 'Site de exemplo criado para demonstrar cookies e persistência de tema.',
    themeButtonLight: 'Modo claro',
    themeButtonDark: 'Modo escuro',
    welcomeFirstVisit: 'Olá! Bem-vindo ao site de cookies.',
    welcomeReturning: 'Olá novamente! Esta é a sua visita número {count}.',
    welcomeReturningUser: 'Olá novamente, {name}! Você já visitou o site {count} vezes.',
    savedNameAlert: 'Nome salvo! A saudação será personalizada na próxima visita.',
    enterNameAlert: 'Digite um nome antes de salvar.',
    accountCreated: 'Conta criada com sucesso! Faça login para continuar.',
    accountExists: 'Já existe uma conta cadastrada. Use login ou limpe os cookies para recriar.',
    loginSuccess: 'Login realizado com sucesso!',
    loggedInAs: 'Você está logado como',
    loginFail: 'Usuário ou senha incorretos.',
    logoutSuccess: 'Você saiu da conta.',
    noCookiesStored: 'Nenhum cookie armazenado.',
    cookiesCleared: 'Cookies limpos.',
    authDescription: 'Use o formulário para cadastrar uma conta ou fazer login.'
  },
  'en-US': {
    pageTitle: 'Cookie Examples',
    pageDescription: 'Learn how cookies save theme, preferences, and personalized greetings.',
    languageLabel: 'Language',
    greetingTitle: 'Greeting',
    namePlaceholder: 'Type your name',
    saveNameButton: 'Save name',
    accountTitle: 'Account',
    registerTab: 'Register',
    loginTab: 'Login',
    usernameLabel: 'Username',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm password',
    logoutButton: 'Logout',
    examplesTitle: 'Cookie examples',
    examplesDescription: 'Below you can see how cookies store information in the browser and are read on the next visit.',
    cookieTheme: 'Stores the current site theme.',
    cookieVisitCount: 'Counts how many times you visited the site.',
    cookieVisitorName: 'Stores your name for a personalized greeting.',
    cookieAuthUser: 'Stores the authenticated user.',
    cookieLanguage: 'Stores the selected language.',
    controlsTitle: 'Controls',
    controlsDescription: 'Use the buttons below to show current cookies and clear everything.',
    showCookiesButton: 'Show cookies',
    clearCookiesButton: 'Clear cookies',
    cookieOutput: 'No cookies displayed yet.',
    footerText: 'Example site created to demonstrate cookies and theme persistence.',
    themeButtonLight: 'Light mode',
    themeButtonDark: 'Dark mode',
    welcomeFirstVisit: 'Hello! Welcome to the cookie examples site.',
    welcomeReturning: 'Hello again! This is visit number {count}.',
    welcomeReturningUser: 'Hello again, {name}! You have visited the site {count} times.',
    savedNameAlert: 'Name saved! Greeting will be personalized on the next visit.',
    enterNameAlert: 'Enter a name before saving.',
    accountCreated: 'Account created successfully! Please log in.',
    accountExists: 'An account already exists. Use login or clear cookies to register again.',
    loginSuccess: 'Login successful!',
    loggedInAs: 'You are logged in as',
    loginFail: 'Incorrect username or password.',
    logoutSuccess: 'You have been logged out.',
    noCookiesStored: 'No cookies stored.',
    cookiesCleared: 'Cookies cleared.',
    authDescription: 'Use the form to register an account or log in.'
  },
  'es-ES': {
    pageTitle: 'Ejemplos de cookies',
    pageDescription: 'Aprende cómo guardar tema, preferencias y saludos personalizados con cookies.',
    languageLabel: 'Idioma',
    greetingTitle: 'Saludo',
    namePlaceholder: 'Escribe tu nombre',
    saveNameButton: 'Guardar nombre',
    accountTitle: 'Cuenta',
    registerTab: 'Registrar',
    loginTab: 'Iniciar sesión',
    usernameLabel: 'Usuario',
    passwordLabel: 'Contraseña',
    confirmPasswordLabel: 'Confirmar contraseña',
    logoutButton: 'Cerrar sesión',
    examplesTitle: 'Ejemplos de cookies',
    examplesDescription: 'A continuación puedes ver cómo las cookies guardan información en el navegador y se leen en la siguiente visita.',
    cookieTheme: 'Guarda el tema actual del sitio.',
    cookieVisitCount: 'Cuenta cuántas veces has visitado el sitio.',
    cookieVisitorName: 'Guarda tu nombre para un saludo personalizado.',
    cookieAuthUser: 'Guarda el usuario autenticado.',
    cookieLanguage: 'Guarda el idioma seleccionado.',
    controlsTitle: 'Controles',
    controlsDescription: 'Usa los botones de abajo para ver las cookies actuales y borrar todo.',
    showCookiesButton: 'Mostrar cookies',
    clearCookiesButton: 'Borrar cookies',
    cookieOutput: 'Ninguna cookie mostrada todavía.',
    footerText: 'Sitio de ejemplo creado para demostrar cookies y persistencia de tema.',
    themeButtonLight: 'Modo claro',
    themeButtonDark: 'Modo oscuro',
    welcomeFirstVisit: '¡Hola! Bienvenido al sitio de ejemplos de cookies.',
    welcomeReturning: '¡Hola de nuevo! Esta es la visita número {count}.',
    welcomeReturningUser: '¡Hola de nuevo, {name}! Has visitado el sitio {count} veces.',
    savedNameAlert: 'Nombre guardado. El saludo se personalizará en la siguiente visita.',
    enterNameAlert: 'Escribe un nombre antes de guardar.',
    accountCreated: 'Cuenta creada con éxito. Inicia sesión para continuar.',
    accountExists: 'Ya existe una cuenta registrada. Usa login o borra cookies para volver a registrar.',
    loginSuccess: 'Inicio de sesión exitoso.',
    loggedInAs: 'Has iniciado sesión como',
    loginFail: 'Usuario o contraseña incorrectos.',
    logoutSuccess: 'Has cerrado sesión.',
    noCookiesStored: 'No hay cookies almacenadas.',
    cookiesCleared: 'Cookies borradas.',
    authDescription: 'Usa el formulario para registrar una cuenta o iniciar sesión.'
  }
};

// Referências aos elementos HTML usados no script
const themeToggle = document.getElementById('themeToggle');
const greeting = document.getElementById('greeting');
const nameInput = document.getElementById('nameInput');
const saveNameButton = document.getElementById('saveNameButton');
const showCookiesButton = document.getElementById('showCookiesButton');
const clearCookiesButton = document.getElementById('clearCookiesButton');
const cookieOutput = document.getElementById('cookieOutput');
const languageSelect = document.getElementById('languageSelect');
const registerTab = document.getElementById('registerTab');
const loginTab = document.getElementById('loginTab');
const authForm = document.getElementById('authForm');
const authSubmitButton = document.getElementById('authSubmitButton');
const logoutButton = document.getElementById('logoutButton');
const authMessage = document.getElementById('authMessage');
const accountUsername = document.getElementById('accountUsername');
const accountPassword = document.getElementById('accountPassword');
const confirmPasswordRow = document.getElementById('confirmPasswordRow');
const accountPasswordConfirm = document.getElementById('accountPasswordConfirm');

// Estado atual do modo de autenticação e do idioma selecionado
let currentMode = 'register';
let currentLanguage = 'pt-BR';

// Cria ou atualiza um cookie com nome, valor e tempo de expiração
function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  return document.cookie.split('; ').reduce((acc, cookieString) => {
    const [cookieName, ...cookieValue] = cookieString.split('=');
    if (cookieName === encodeURIComponent(name)) {
      return decodeURIComponent(cookieValue.join('='));
    }
    return acc;
  }, '');
}

function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

// Retorna todos os cookies salvos no navegador como uma lista de strings
function getAllCookies() {
  return document.cookie.split('; ').filter(Boolean).map(cookieString => {
    const [cookieName, ...cookieValue] = cookieString.split('=');
    return `${decodeURIComponent(cookieName)}=${decodeURIComponent(cookieValue.join('='))}`;
  });
}

// Localiza o texto correspondente ao idioma atual e aplica substituições
function translate(key, replacements = {}) {
  const value = translations[currentLanguage]?.[key] || translations['pt-BR'][key] || '';
  return Object.keys(replacements).reduce((text, token) => text.replace(`{${token}}`, replacements[token]), value);
}

// Atualiza os textos da página para o idioma selecionado
function translatePage() {
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = translate(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = translate(key);
  });
  nameInput.placeholder = translate('namePlaceholder');
  themeToggle.textContent = currentThemeText();
  authSubmitButton.textContent = translate(currentMode === 'register' ? 'registerTab' : 'loginTab');
  logoutButton.textContent = translate('logoutButton');
}

// Retorna o texto do botão de tema com base no tema atual salvo no cookie
function currentThemeText() {
  const theme = getCookie(cookieNames.theme) || 'light';
  return theme === 'dark' ? translate('themeButtonLight') : translate('themeButtonDark');
}

// Aplica o tema claro/escuro ao body usando classe CSS
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
  themeToggle.textContent = currentThemeText();
}

// Lê o tema salvo no cookie e aplica automaticamente na página
function loadTheme() {
  const savedTheme = getCookie(cookieNames.theme) || 'light';
  applyTheme(savedTheme);
}

// Define o idioma atual, salva em cookie e atualiza a interface
function setLanguage(lang) {
  currentLanguage = lang;
  setCookie(cookieNames.language, lang, 365);
  translatePage();
}

// Atualiza a mensagem de saudação exibida ao usuário
function updateGreeting() {
  const authUser = getCookie(cookieNames.authUser);
  const savedName = getCookie(cookieNames.visitorName);
  const visitCount = Number(getCookie(cookieNames.visitCount) || '0');
  const nextCount = visitCount + 1;

  if (visitCount === 0) {
    greeting.textContent = translate('welcomeFirstVisit');
  } else {
    if (authUser) {
      greeting.textContent = translate('welcomeReturningUser', { name: authUser, count: visitCount });
    } else if (savedName) {
      greeting.textContent = translate('welcomeReturningUser', { name: savedName, count: visitCount });
    } else {
      greeting.textContent = translate('welcomeReturning', { count: nextCount });
    }
  }

  // Atualiza o contador de visitas no cookie
  setCookie(cookieNames.visitCount, nextCount.toString(), 365);
  updateAuthStatus();
}

// Atualiza a interface de autenticação dependendo se o usuário está logado
function updateAuthStatus() {
  const authUser = getCookie(cookieNames.authUser);
  if (authUser) {
    authMessage.textContent = `${translate('loggedInAs')} ${authUser}`;
    logoutButton.classList.remove('hidden');
    authSubmitButton.classList.add('hidden');
    registerTab.classList.add('hidden');
    loginTab.classList.add('hidden');
  } else {
    authMessage.textContent = translate('authDescription');
    logoutButton.classList.add('hidden');
    authSubmitButton.classList.remove('hidden');
    registerTab.classList.remove('hidden');
    loginTab.classList.remove('hidden');
  }
}

// Alterna a aba entre cadastro e login
function switchAuthMode(mode) {
  currentMode = mode;
  registerTab.classList.toggle('active', mode === 'register');
  loginTab.classList.toggle('active', mode === 'login');
  confirmPasswordRow.classList.toggle('hidden', mode !== 'register');
  authSubmitButton.textContent = translate(mode === 'register' ? 'registerTab' : 'loginTab');
}

// Registra uma nova conta salvando usuário e senha em cookies
function handleRegister() {
  const username = accountUsername.value.trim();
  const password = accountPassword.value;
  const confirmPassword = accountPasswordConfirm.value;
  if (!username || !password) {
    authMessage.textContent = translate('enterNameAlert');
    return;
  }
  if (password !== confirmPassword) {
    authMessage.textContent = translate('loginFail');
    return;
  }
  if (getCookie(cookieNames.accountUsername)) {
    authMessage.textContent = translate('accountExists');
    return;
  }
  setCookie(cookieNames.accountUsername, username, 365);
  setCookie(cookieNames.accountPassword, password, 365);
  authMessage.textContent = translate('accountCreated');
  accountUsername.value = '';
  accountPassword.value = '';
  accountPasswordConfirm.value = '';
}

// Faz login comparando os dados digitados com os cookies salvos
function handleLogin() {
  const username = accountUsername.value.trim();
  const password = accountPassword.value;
  const storedUsername = getCookie(cookieNames.accountUsername);
  const storedPassword = getCookie(cookieNames.accountPassword);
  if (username === storedUsername && password === storedPassword && username) {
    setCookie(cookieNames.authUser, username, 365);
    authMessage.textContent = translate('loginSuccess');
    accountUsername.value = '';
    accountPassword.value = '';
    accountPasswordConfirm.value = '';
    updateAuthStatus();
    updateGreeting();
    return;
  }
  authMessage.textContent = translate('loginFail');
}

// Escolhe se deve registrar ou fazer login, com base na aba ativa
function handleAuthSubmit() {
  if (currentMode === 'register') {
    handleRegister();
  } else {
    handleLogin();
  }
}

// Faz logout removendo o cookie de usuário autenticado
function logout() {
  deleteCookie(cookieNames.authUser);
  authMessage.textContent = translate('logoutSuccess');
  updateAuthStatus();
  updateGreeting();
}

// Salva o nome do visitante em cookie para personalizar a saudação
function saveName() {
  const name = nameInput.value.trim();
  if (!name) {
    alert(translate('enterNameAlert'));
    return;
  }
  setCookie(cookieNames.visitorName, name, 365);
  updateGreeting();
  alert(translate('savedNameAlert'));
}

// Exibe todos os cookies atuais no campo de saída
function showCookies() {
  const allCookies = getAllCookies();
  if (!allCookies.length) {
    cookieOutput.textContent = translate('noCookiesStored');
    return;
  }
  cookieOutput.textContent = allCookies.join('\n');
}

// Remove todos os cookies visíveis e recarrega a página
function clearCookies() {
  const allCookies = getAllCookies();
  allCookies.forEach(cookiePair => {
    const [cookieName] = cookiePair.split('=');
    deleteCookie(cookieName);
  });
  cookieOutput.textContent = translate('cookiesCleared');
  authMessage.textContent = translate('cookiesCleared');
  greeting.textContent = translate('cookiesCleared');
  setTimeout(() => {
    location.reload();
  }, 500);
}

themeToggle.addEventListener('click', () => {
  const currentTheme = getCookie(cookieNames.theme) || 'light';
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setCookie(cookieNames.theme, nextTheme, 365);
  applyTheme(nextTheme);
});

// Conecta os botões e controles do HTML às funções JavaScript
saveNameButton.addEventListener('click', saveName);
showCookiesButton.addEventListener('click', showCookies);
clearCookiesButton.addEventListener('click', clearCookies);
registerTab.addEventListener('click', () => switchAuthMode('register'));
loginTab.addEventListener('click', () => switchAuthMode('login'));
authSubmitButton.addEventListener('click', handleAuthSubmit);
logoutButton.addEventListener('click', logout);
languageSelect.addEventListener('change', event => setLanguage(event.target.value));

// Inicializa a página depois que o HTML estiver carregado
window.addEventListener('DOMContentLoaded', () => {
  const savedLanguage = getCookie(cookieNames.language) || 'pt-BR';
  currentLanguage = savedLanguage;
  languageSelect.value = currentLanguage;
  translatePage();
  loadTheme();
  updateGreeting();
  const savedName = getCookie(cookieNames.visitorName);
  if (savedName) {
    nameInput.value = savedName;
  }
  updateAuthStatus();
});
