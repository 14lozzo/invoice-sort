# SORT by ROGUE — Invoice Sort

Aplicação web local-first para organizar faturas PDF ou imagens por fornecedor (NIF prioritário, nome normalizado como alternativa). Sem servidor de processamento e sem API de OCR externa. O PDF.js, Tesseract, os modelos de português e inglês e as restantes bibliotecas são servidos pelo próprio site.

## Publicação no GitHub Pages
1. No GitHub, abrir **Settings → Pages**.
2. Em **Build and deployment**, escolher **GitHub Actions**.
3. Em **Actions → Deploy SORT to GitHub Pages**, executar o workflow manualmente se necessário.
4. Acessar o endereço de Pages apresentado pelo GitHub.

## Desenvolvimento
Requer Node.js 22+.
```sh
npm ci
npm test
npm run dev
npm run build
npm run preview
```
O build produz uma versão estática em `dist/`. O build copia os próprios modelos OCR e recursos PDF das dependências instaladas. Não abrir os ficheiros por file://; utilizar um servidor HTTP(S).

## Como utilizar
- Importar vários PDF, PNG, JPG, WEBP ou BMP, por seleção ou drag and drop.
- Extrair dados do QR fiscal português, do texto de PDF ou OCR local. A leitura de texto usa heurísticas e deve ser revista.
- Confirmar o nome/NIF do emitente, número, data e montantes em **A validar**. É possível introduzir manualmente dados não reconhecidos. PDF com várias faturas devem ser separados previamente.
- Consultar grupos de fornecedores, filtrar por ano/mês, estado e pesquisar.
- Exportar ZIP com pastas por fornecedor, separação de itens a validar/duplicados e resumo Excel, ou exportar apenas o Excel.
- Duplicados por SHA-256 ou NIF/número são sinalizados, nunca removidos automaticamente. Os totais excluem duplicados e documentos anulados.
- Definições: NIF do cliente, para reduzir ambiguidades da leitura de texto.
- A base de dados IndexedDB é específica deste navegador e origem. Não há sincronização entre dispositivos. Exportar o ZIP antes de limpar os dados do navegador; não é uma solução de arquivo fiscal certificado. Não guardar informação confidencial num computador partilhado.

## QR fiscal
Campos conforme especificações técnicas da Autoridade Tributária portuguesa: A (emitente), B (adquirente), D (tipo), E (estado), F (data), G (identificação), H (ATCUD), N (impostos) e O (valor com impostos). O QR não contém necessariamente o nome do fornecedor; este é lido do texto ou preenchido manualmente. Os montantes extraídos não substituem validação contabilística.

## Licenças
As bibliotecas utilizadas mantêm as próprias licenças (ver dependências em package.json).
