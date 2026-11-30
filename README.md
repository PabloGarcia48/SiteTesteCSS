# Home da carteira estudantil

Página para celular com `assets/homePageModelo1.png` como fundo, preservando as curvas, os logos e os botões da referência. Ocupa toda a largura da tela, sem layout específico para computador. Os 18 px superiores do modelo são recortados via CSS para esconder o notch. Foto, QR e dados acompanham o recorte e são elementos HTML opacos sobrepostos nas posições correspondentes; a foto usada é `assets/SheilaImage.jpg`.

Abra `index.html` com a extensão **Live Server** do VS Code (clique com o botão direito e selecione **Open with Live Server**). Não há dependências para instalar.

## Alterar o conteúdo

- **Dados:** edite o objeto `data` no início de `app.js` (nome, instituição, curso, CPF, datas e número da CIE). Use `AAAA-MM-DD` para as datas.
- **Foto:** substitua `assets/SheilaImage.jpg` ou altere o caminho `photo` em `app.js`.
- **Layout e aparência:** edite `index.html` e `styles.css`. As posições em porcentagem acompanham a proporção original de 540 × 1130.
- **Tipografia dos dados:** Roboto local em `assets/Roboto-Regular.ttf` e `assets/Roboto-Medium.ttf`, com nome e rótulos em peso 500 e valores em peso 400. Licença em `assets/Roboto-LICENSE.txt`.
- **Fundo:** `assets/homePageModelo1.png`. A foto, o QR e os dados existentes nessa referência ficam cobertos pelos elementos da página.

A home não possui formulário de edição nem armazenamento no navegador. Alterações antigas salvas no navegador não são utilizadas.

O botão **Certificado** abre `certificado.html`, que exibe `assets/ModeloCertificado.png` na largura da tela. A seta no topo retorna à home. Para alterar o modelo do certificado, substitua essa imagem.

O ícone de menu na home abre `menu.html`, que exibe `assets/TelaMenuSanduiche.png`. A seta superior e a opção **Página inicial** retornam à home; as demais opções são apenas visuais. Apple Wallet está desabilitado. O QR Code é funcional: abre `validador.html`, uma página demonstrativa de consulta que usa os mesmos dados e foto do objeto `data` da home, sem afirmar validade oficial. Também é possível tocar no QR para abrir a página.

O QR usa a URL atual do site. Para escanear em outro aparelho com Live Server, abra o site pelo IP do computador na rede local, em vez de `localhost` ou `127.0.0.1`, e mantenha ambos na mesma rede. Quando hospedado, o QR passa a usar o endereço da hospedagem. Opcionalmente, defina `validatorUrl` em `app.js` com a URL pública completa de `validador.html`. Não coloque o endereço do validador oficial nesse campo: ele não usa os dados locais.

A biblioteca de QR Code está em `assets/qrcode.js` (qrcode-generator 1.4.4, licença MIT), sem chamadas a serviços externos para gerar o código. Este modelo não emite documentos e não possui validade documental.

Verificação de sintaxe: `npm run check`.


## Página de consulta

`validador.html` e `validador.css` seguem a estrutura das quatro capturas `SiteValidadeCarteira1-4.png` até `SiteValidadeCarteira4-4.PNG`: cabeçalho fixo, título, cartão de identificação, dados, área de certificado, registro e rodapé. Os elementos do navegador e a barra de status do iPhone não fazem parte do layout.

A página mantém identificação demonstrativa, sem afirmar CIE válida, emissão por entidade ou verificação de certificado. O quadro PEM em `validador.html` exibe o conteúdo fornecido, sem verificar autenticidade ou vínculo com os dados exibidos. Usa os dados de `app.js`, mascara o CPF e mostra horário de Brasília. As opções de contraste e tamanho da fonte são funcionais. Fontes IBM Plex Sans locais nos assets, com licença correspondente.
