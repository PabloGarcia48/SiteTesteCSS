// Edite os dados da home aqui. Para trocar a foto, substitua o asset ou seu caminho.
const data = {
  name: 'Sheila Daiane Martins Padilha',
  institution: 'Universidade Feevale',
  course: 'Relações Públicas',
  cpf: '01270017004',
  birthDate: '1987-05-22',
  expiryDate: '2027-03-31',
  cie: '62KSW5',
  photo: 'assets/SheilaImage.jpg',
  // Opcional: URL pública completa da página quando o site for hospedado.
  validatorUrl: 'https://pablogarcia48.github.io/SiteTesteCSS/validador.html',
};

const byId = id => document.getElementById(id);

function dateLabel(value) {
  const parts = value.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value;
}
function render() {
  const fields = { 'student-name': 'name', institution: 'institution', course: 'course', cpf: 'cpf', cie: 'cie' };
  for (const [id, key] of Object.entries(fields)) {
    if (byId(id)) byId(id).textContent = data[key];
  }
  if (byId('birth-date')) byId('birth-date').textContent = dateLabel(data.birthDate);
  byId('expiry-date').textContent = dateLabel(data.expiryDate);
  byId('student-photo').src = data.photo;
  byId('student-photo').alt = `Foto de ${data.name}`;
}

// O QR contém apenas a URL da página; os dados vêm do objeto acima.
function renderQrCode() {
  const image = byId('qr-image');
  if (!image) return;
  const destination = data.validatorUrl || new URL('validador.html', window.location.href).href;
  const qr = qrcode(0, 'M');
  qr.addData(destination);
  qr.make();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qr.createSvgTag({ cellSize: 6, margin: 24, scalable: true }))}`;
  byId('qr-link').href = destination;
}
render();
renderQrCode();
