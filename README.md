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

## Login e rastreamento

- No **primeiro acesso**, o aplicativo pede para criar o usuário **administrador** e mostra um **código de recuperação**. Anote esse código: ele é a única forma de recuperar a senha do administrador.
- Em **Ajustes > Usuários**, o administrador cadastra os outros tesoureiros como **Operador** (lança, edita, anexa notas e gera relatórios) ou **Administrador** (também cancela lançamentos, mexe nos ajustes e cadastra usuários).
- Cada lançamento guarda **quem registrou** e **quem alterou**. Lançamentos não são apagados: são **cancelados com motivo** e continuam visíveis em "Lançamentos cancelados".
- A aba **Histórico** mostra tudo o que foi feito, com data, hora e usuário: lançamentos, alterações, cancelamentos, acessos, tentativas de senha errada, backups e relatórios.
- O aplicativo sai sozinho depois de 20 minutos sem uso.

Os usuários ficam guardados no aparelho, junto com os dados. Ao restaurar um backup em outro aparelho, os usuários e o histórico vão junto.

## Onde ficam os dados

Os dados e os anexos ficam **guardados no próprio aparelho**, no navegador de quem usa. Nada é enviado para o GitHub nem para outro servidor. O código do aplicativo é público, mas os dados financeiros da igreja não são.

Por isso:

- faça **backup com frequência** (Ajustes > Backup) e guarde o arquivo em um lugar seguro, como o Google Drive da igreja;
- para passar os dados para outro tesoureiro ou outro aparelho, baixe o backup em um e restaure no outro;
- não use o modo anônimo do navegador, pois ele apaga os dados ao fechar.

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
- `manifest.json`, `sw.js`, ícones (`icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`) e logos (`logo-emblema*.png`): instalação na tela inicial e funcionamento offline
- `.nojekyll`: faz o GitHub Pages servir os arquivos como estão

## Licença

MIT: pode usar, copiar e adaptar livremente para a sua igreja.
