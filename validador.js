document.getElementById('status-expiry').textContent = document.getElementById('expiry-date').textContent;
const cpfElement = document.getElementById('cpf');
const cpfDigits = cpfElement.textContent.replace(/\D/g, '');
if (cpfDigits.length === 11) cpfElement.textContent = `CPF ${cpfDigits.slice(0, 3)}.***.***-${cpfDigits.slice(-2)}`;

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit',
});
function updateClock() { document.getElementById('clock').textContent = timeFormatter.format(new Date()); }
updateClock();
setInterval(updateClock, 1000);
document.getElementById('query-time').textContent = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short',
}).format(new Date());
document.getElementById('model-host').textContent = window.location.host || 'arquivo local';
for (const [id, className] of [['contrast-toggle', 'high-contrast'], ['font-toggle', 'large-font']]) {
  document.getElementById(id).addEventListener('click', event => {
    const enabled = document.documentElement.classList.toggle(className);
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
  });
}
