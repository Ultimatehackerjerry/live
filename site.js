const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const dropdowns = [...nav.querySelectorAll('details')];

function closeNav() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  dropdowns.forEach((item) => { item.open = false; });
}

menu.addEventListener('click', () => {
  if (nav.classList.contains('open')) closeNav();
  else {
    nav.classList.add('open');
    menu.setAttribute('aria-expanded', 'true');
  }
});
dropdowns.forEach((item) => item.addEventListener('toggle', () => {
  if (item.open) dropdowns.filter((other) => other !== item).forEach((other) => { other.open = false; });
}));
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeNav();
});

async function submit(path, data) {
  const response = await fetch(path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data), signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Please try again.');
  return result;
}

document.querySelectorAll('[data-entry]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const result = await submit(form.getAttribute('action'), Object.fromEntries(new FormData(form)));
      form.reset();
      status.textContent = result.message;
    } catch (error) {
      status.textContent = error.name === 'Error' ? error.message : 'Could not send this submission. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
});

const toggle = document.querySelector('#chat-toggle');
const panel = document.querySelector('#chat-panel');
const close = document.querySelector('#chat-close');
const log = document.querySelector('#chat-log');
const actions = document.querySelector('#chat-actions');
const form = document.querySelector('#chat-form');
const input = document.querySelector('#chat-input');
const send = form.querySelector('button');
const serviceChoices = [
  ['testing', 'Vulnerability assessment & testing'], ['web', 'Web application security'], ['network', 'Network & endpoint testing'],
  ['configuration', 'Awareness & configuration reviews'], ['forensics', 'Forensics & incident response'], ['threat', 'Threat modelling'],
  ['crypto', 'Cryptocurrency tracing'], ['asset', 'Asset tracing'], ['other', 'Other / not sure'],
];
const questions = [
  ['name', 'May we have your name so we know who we’re assisting?', 'text', 100, 'name'],
  ['email', 'What email address should we use to follow up?', 'email', 254, 'email'],
  ['phone', 'What phone number can our team reach you on if needed?', 'tel', 35, 'tel'],
  ['company', 'What company or organisation are you contacting us on behalf of?', 'text', 120, 'organization'],
];
let lead = null;
let step = -1;
let busy = false;

function openChat(open) {
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close AI support' : 'Open AI support');
  if (open) (form.hidden ? close : input).focus();
  else toggle.focus();
}
toggle.addEventListener('click', () => openChat(panel.hidden));
close.addEventListener('click', () => openChat(false));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!panel.hidden) openChat(false);
  else {
    const expanded = dropdowns.find((item) => item.open && item.contains(document.activeElement));
    if (expanded) {
      expanded.open = false;
      expanded.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      closeNav();
      menu.focus();
    }
  }
});

function line(text, visitor = false) {
  const message = document.createElement('p');
  message.textContent = text;
  if (visitor) message.className = 'visitor';
  log.append(message);
  log.scrollTop = log.scrollHeight;
  return message;
}
function action(label, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', handler);
  actions.append(button);
  return button;
}
function contactLink(href = '/contact', label = 'Contact our team') {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  actions.append(link);
}
function resetLead() {
  lead = null;
  step = -1;
  input.type = 'text';
  input.autocomplete = 'off';
  input.maxLength = 850;
  input.placeholder = 'Type a message…';
  input.value = '';
  input.setAttribute('aria-label', 'Your message');
  form.hidden = false;
  actions.replaceChildren();
  action('Request a quote', startLead);
  contactLink();
}
function startLead() {
  if (busy) return;
  lead = {};
  step = -1;
  line('We’ll use your details to respond to your enquiry. Please leave out credentials and case evidence.');
  line('Which service can we help you with?');
  form.hidden = true;
  actions.replaceChildren();
  serviceChoices.forEach(([key, label], index) => {
    const choice = action(label, () => {
      lead.service = key;
      actions.replaceChildren();
      form.hidden = false;
      nextField();
    });
    if (index === 0) choice.focus();
  });
  action('Cancel', cancelLead);
  contactLink('/privacy', 'Privacy Policy');
}
function cancelLead() {
  if (busy) return;
  resetLead();
  line('We didn’t send your details. You can contact our team directly if you prefer.');
  input.focus();
}
function nextField() {
  step += 1;
  const [key, question, kind, max, autocomplete] = questions[step];
  line(question);
  input.setAttribute('aria-label', key);
  input.type = kind;
  input.maxLength = max;
  input.autocomplete = autocomplete;
  input.placeholder = `Enter your ${key}…`;
  actions.replaceChildren();
  action('Skip this detail', () => {
    cancelLead();
    line('We need all four fields to submit this form, but you can use WhatsApp or email without completing it.');
  });
  action('Cancel', cancelLead);
  input.focus();
}

document.querySelector('[data-chat-lead]').addEventListener('click', startLead);
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message || busy) return;
  if (lead) {
    const [key] = questions[step];
    if (key === 'phone' && (!/^[+\d(). -]+$/.test(message) || message.replace(/\D/g, '').length < 7)) {
      line('That doesn’t look like a valid phone number. Please check it before sending.');
      return;
    }
    lead[key] = message;
    input.value = '';
    if (step < questions.length - 1) return nextField();
    form.hidden = true;
    line('Your quote request is ready. We haven’t sent it yet.');
    actions.replaceChildren();
    action('Submit quote request', sendLead);
    action('Cancel', cancelLead);
    actions.querySelector('button').focus();
    return;
  }
  input.value = '';
  line(message, true);
  const pending = line('Checking…');
  busy = true;
  send.disabled = true;
  try {
    const result = await submit('/api/chat', { message });
    pending.textContent = result.text;
    if (result.offerQuote) {
      actions.replaceChildren();
      action('Start quote request', startLead);
      contactLink();
    }
  } catch (error) {
    pending.textContent = error.name === 'Error' ? error.message : 'We couldn’t answer right now. Please try again or contact our team.';
  } finally {
    busy = false;
    send.disabled = false;
    log.scrollTop = log.scrollHeight;
  }
});

async function sendLead() {
  if (busy || !lead) return;
  busy = true;
  const pending = line('Sending your request…');
  try {
    const result = await submit('/api/lead', lead);
    pending.textContent = result.message;
    resetLead();
    if (!panel.hidden) input.focus();
  } catch (error) {
    pending.textContent = error.name === 'Error' ? error.message : 'We couldn’t send your quote request. Please try again or contact our team.';
  } finally {
    busy = false;
    log.scrollTop = log.scrollHeight;
  }
}
