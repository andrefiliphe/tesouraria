# Igreja Batista dos Milagres - Tesouraria

Aplicativo web gratuito para a tesouraria de igrejas: entradas (dízimos, ofertas, campanhas), saídas por categoria, saldo por conta, custos fixos, anexos de notas e faturas, e relatório em PDF com fotos dos comprovantes e análise das contas.

Funciona no celular e no computador, direto no navegador, sem instalar nada. Também pode ser adicionado à tela inicial do celular como um aplicativo.

## O que ele faz

- **Lançamentos**: registra entradas e saídas com data, categoria, conta, forma de pagamento e membro ou fornecedor.
- **Fotografar nota fiscal**: abre a câmera do celular e guarda a foto junto com o lançamento. Com uma chave da API do Claude, lê a nota e preenche valor, data, fornecedor e categoria sozinho.
- **Anexar PDF ou imagem**: faturas de água, luz, internet, cartão de crédito, boletos e comprovantes de PIX.
- **Custos fixos**: mostra quanto da arrecadação já está comprometido, quais contas do mês estão pagas ou atrasadas e por quantos meses o saldo cobre as despesas fixas.
- **Relatórios**: entradas e saídas por categoria, evolução de 12 meses, resumo pronto para WhatsApp, CSV para Excel.
- **Relatório em PDF**: movimentação por conta, entradas e saídas por categoria e detalhadas, custos fixos, lançamentos cancelados, análise com sugestões e campo para assinaturas. As notas e comprovantes vão no **Anexo I**, duas por página, cada uma com a descrição do lançamento a que se refere.
- **Backup**: baixa um arquivo com todos os dados e anexos, para guardar em segurança ou passar para outro aparelho.

## Login, acesso e onde ficam os dados

Os dados ficam no **Firebase (Google) do projeto "Tesouraria IB Milagres"**, na conta Google do administrador, com o banco de dados em São Paulo. Todos os usuários liberados veem as mesmas informações, em tempo real, de qualquer celular ou computador.

- **Primeiro acesso do administrador:** abra o app, toque em "Primeiro acesso: criar minha senha", use o e-mail do administrador e confirme "Sou o administrador". Esse e-mail passa a ser o **administrador principal**.
- **Liberar outras pessoas:** em **Ajustes > Usuários**, o administrador informa nome, e-mail e perfil (**Operador** ou **Administrador**). A pessoa abre o app, toca em "Primeiro acesso: criar minha senha" com esse e-mail e já entra. Quem não foi liberado não vê nada, mesmo que crie uma senha.
- **Operador:** registra e edita lançamentos, anexa notas e gera relatórios. **Administrador:** também cancela lançamentos, mexe nos ajustes, nas despesas fixas e nos usuários.
- **Rastreamento:** cada lançamento guarda quem registrou e quem alterou. Lançamentos não são apagados: são cancelados com motivo. A aba **Histórico** mostra tudo o que foi feito, com data, hora e usuário. O histórico e os anexos não podem ser alterados nem apagados por ninguém (regras em `firestore.rules`).
- **Esqueci minha senha:** a própria pessoa pede o link na tela de login, ou o administrador envia pelo botão "Enviar link de senha".
- **Sem internet:** o app continua funcionando e envia tudo quando a conexão voltar.
- **Backup:** em Ajustes > Backup, baixe periodicamente uma cópia completa (com anexos) e guarde onde preferir.

## Leitura automática de notas

Ao fotografar uma nota ou anexar um PDF, o aplicativo lê o documento **no próprio aparelho, de graça**, e preenche valor, data, fornecedor, categoria e forma de pagamento. Sempre confira os campos antes de registrar. A primeira leitura de foto baixa o leitor de texto e demora alguns segundos.

Opcionalmente, com uma chave da API do Claude, da Anthropic, a leitura de fotos difíceis fica mais precisa e a análise das contas é escrita pelo Claude. Esse uso tem custo, cobrado na conta da API.

1. Crie uma conta em [console.anthropic.com](https://console.anthropic.com), adicione créditos e gere uma chave em **API Keys**.
2. No aplicativo, abra **Ajustes > Leitura automática de notas**, cole a chave e toque em **Salvar chave**.

A chave fica guardada só naquele aparelho. **Nunca coloque a chave em arquivos do GitHub.**

## Como publicar de graça no GitHub Pages

1. Crie uma conta gratuita em [github.com](https://github.com).
2. Clique em **New repository**, dê o nome `tesouraria`, marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** (ou **Add file > Upload files**), arraste todos os arquivos desta pasta e clique em **Commit changes**.
4. Vá em **Settings > Pages**. Em **Branch**, escolha `main` e a pasta `/ (root)` e clique em **Save**.
5. Aguarde um ou dois minutos. O endereço do aplicativo aparece no topo da página: `https://SEU-USUARIO.github.io/tesouraria/`.

## Instalar na tela inicial do celular

O app pode ser instalado como um aplicativo, com a logo da igreja como ícone, e funciona até sem internet depois de instalado.

- **Android (Chrome):** abra o endereço e toque no botão **Instalar app**, no topo. Se ele não aparecer, use o menu ⋮ do Chrome > **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone (Safari):** abra o endereço no Safari, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**. O botão **Instalar app** do topo mostra esse passo a passo.

## Arquivos

- `index.html`: o aplicativo completo
- `firestore.rules`: regras de segurança do banco de dados (cópia das que estão publicadas no Firebase)
- `manifest.json`, `sw.js`, ícones (`icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`) e logos (`logo-emblema*.png`): instalação na tela inicial e funcionamento offline
- `.nojekyll`: faz o GitHub Pages servir os arquivos como estão

## Licença

MIT: pode usar, copiar e adaptar livremente para a sua igreja.
