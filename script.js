// ===== Mobile nav toggle =====
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Terminal typing animation =====
const lines = [
  '$ npm install ทำ ลาย ล้าง',
  '$ git commit -m "ปัญญา"',
  '$ design -- . . -- . .'
];

const terminalBody = document.getElementById('terminal-body');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeLines(target, textLines) {
  if (prefersReducedMotion) {
    target.textContent = textLines.join('\n');
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  target.innerHTML = '';

  function typeChar() {
    if (lineIndex >= textLines.length) {
      target.insertAdjacentHTML('beforeend', '<span class="cursor"></span>');
      return;
    }

    const currentLine = textLines[lineIndex];

    if (charIndex === 0) {
      target.insertAdjacentHTML('beforeend', `<div class="line line-${lineIndex}"></div>`);
    }

    const lineEl = target.querySelector(`.line-${lineIndex}`);
    lineEl.textContent = currentLine.slice(0, charIndex + 1);

    charIndex += 1;

    if (charIndex < currentLine.length) {
      setTimeout(typeChar, 35);
    } else {
      lineIndex += 1;
      charIndex = 0;
      setTimeout(typeChar, 400);
    }
  }

  typeChar();
}

typeLines(terminalBody, lines);

// ===== Contact form: send to Formspree =====
const form = document.getElementById('contact-form');

// ===== Toggle password visibility =====
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

togglePassword.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  togglePassword.textContent = isHidden ? '1' : '0';
});

const formNote = document.getElementById('form-note');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  formNote.style.color = 'var(--cyan)';
  formNote.textContent = 'กำลังส่ง...';


  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formNote.textContent = 'ส่งข้อความแล้ว ขอบคุณครับ เราจะติดต่อกลับเร็วๆ นี้';
      form.reset();
    } else {
      throw new Error('Form submission failed');
    }
  } catch (err) {
    formNote.style.color = 'var(--pink)';
    formNote.textContent = 'ส่งข้อความไม่สำเร็จ ลองใหม่อีกครั้ง หรืออีเมลมาที่ enzobusinessforwork@gmail.com';
  } finally {
    submitBtn.disabled = false;
  }

  
});