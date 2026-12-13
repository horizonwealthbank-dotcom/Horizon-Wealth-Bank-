
document.addEventListener('DOMContentLoaded', function () {

  // DEMONSTRATION LOGIN DETAILS
  const DEMO_USERNAME = 'Sharon Ann Little';
  const DEMO_PASSWORD = 'Hw!7Qv#29Lm@X4pR8zK$6n';

  const loginScreen = document.getElementById('login-screen');
  const dashboard = document.getElementById('dashboard');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('toggle-password');

  // Start with the login screen visible.
  loginScreen.hidden = false;
  dashboard.hidden = true;

  // SHOW OR HIDE PASSWORD
  togglePassword.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';

    passwordInput.type = isHidden ? 'text' : 'password';
    togglePassword.textContent = isHidden ? 'Hide' : 'Show';
  });

  // LOGIN
  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document
      .getElementById('username')
      .value
      .trim()
      .toLowerCase();

    const password = passwordInput.value;

    if (
      username === DEMO_USERNAME.toLowerCase() &&
      password === DEMO_PASSWORD
    ) {
      loginError.textContent = '';

      loginScreen.hidden = true;
      dashboard.hidden = false;

      loginForm.reset();
      passwordInput.type = 'password';
      togglePassword.textContent = 'Show';

      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });

    } else {
      loginError.textContent =
        'The username or password is incorrect. Please try again.';

      passwordInput.value = '';
      passwordInput.focus();
    }
  });

  // LOGOUT
  document
    .getElementById('logout-button')
    .addEventListener('click', function () {

      dashboard.hidden = true;
      loginScreen.hidden = false;

      loginForm.reset();
      loginError.textContent = '';

      document
        .getElementById('transfer-alert')
        .classList.add('hidden');

      document
        .getElementById('withdrawal-alert')
        .classList.add('hidden');

      document
        .getElementById('transfer-form')
        .reset();

      document
        .getElementById('withdrawal-form')
        .reset();

      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });
    });

  // SIDEBAR NAVIGATION
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {

      navLinks.forEach(function (item) {
        item.classList.remove('active');
      });

      link.classList.add('active');
    });
  });

  // FORMAT AMOUNTS FOR DEMONSTRATION
  function formatDemoAmount(value) {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(value);
  }

  // TRANSFER FORM
  const transferForm = document.getElementById('transfer-form');

  transferForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const recipient = document
      .getElementById('recipient-name')
      .value
      .trim();

    const account = document
      .getElementById('recipient-account')
      .value
      .trim();

    const amount = Number(
      document.getElementById('transfer-amount').value
    );

    const method = document
      .getElementById('transfer-method').value;

    if (
      recipient === '' ||
      account === '' ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      alert('Please enter all the required demonstration details.');
      return;
    }

    const summary = document.getElementById('transfer-summary');

    summary.textContent =
      'Request details — Recipient: ' +
      recipient +
      ' | Account entered: ' +
      account +
      ' | Amount: ' +
      formatDemoAmount(amount) +
      ' | Method: ' +
      method +
      '.';

    const alertBox = document.getElementById('transfer-alert');

    alertBox.classList.remove('hidden');

    alertBox.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });

  // WITHDRAWAL FORM
  const withdrawalForm = document.getElementById('withdrawal-form');

  withdrawalForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const amount = Number(
      document.getElementById('withdrawal-amount').value
    );

    const method = document
      .getElementById('withdrawal-method').value;

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Please enter a valid  withdrawal amount.');
      return;
    }

    const summary = document.getElementById('withdrawal-summary');

    summary.textContent =
      'Request details — Amount: ' +
      formatDemoAmount(amount) +
      ' | Method: ' +
      method +
      '.';

    const alertBox = document.getElementById('withdrawal-alert');

    alertBox.classList.remove('hidden');

    alertBox.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });

  console.log(
    'Horizon Wealth demonstration loaded successfully.'
  );

});
