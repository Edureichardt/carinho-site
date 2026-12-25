# O Reino dos Lírios — Edu & Mi

Edição medieval romântica — expansão da Ala Encantada do site, com React e Vite. Inclui 23 fotos originais, contador desde 22/08/2026, galeria com filtros, favoritos, três segredos, carta e player do YouTube. Favoritos e segredos são locais ao navegador, sem servidor.

## Ala Encantada (Capítulo V)

Homenagem ao filme O Castelo Animado: ilustrações vetoriais próprias de um castelo ambulante e Calcifer, quatro destinos mágicos, três enigmas, altar de runas e baú com mensagem exclusiva. São sete novos selos, separados dos três segredos originais. O progresso e os mundos visitados são guardados no navegador. Não foram acrescentadas dependências.

## Executar
Use Node 22.12+ (ou versão compatível com o Vite do projeto original).

```bash
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite. Para publicar no Vercel, use `npm run build` e diretório de saída `dist`.

## Trilha sonora
O vídeo configurado em `src/App.jsx` é `qwhBxg0DpgI`, fornecido no pedido. O player oficial fica disponível durante a navegação, com repetição e tentativa de reprodução ao abrir os portões. Alguns navegadores exigem clicar no play do player; se o proprietário restringir a incorporação, use o link para o YouTube. Não há download nem redistribuição do áudio. As fontes externas são opcionais (há fontes locais de sistema como alternativa).

## Substituição
Faça backup do projeto antigo antes de copiar os arquivos. O ZIP contém a nova implementação e as fotos; as antigas telas, jogos, áudios e dist não estão incluídos. As imagens originais não foram alteradas. Nenhum arquivo do projeto publicado foi modificado remotamente.

## Verificação
Sintaxe JSX analisada com o parser TypeScript, integridade das 23 imagens verificadas e fluxo dos sete novos selos testado com hooks simulados. A instalação de dependências não funcionou no ambiente de criação, portanto o build e a reprodução real do vídeo precisam ser testados localmente.

## Expansão — Encantos e Crepúsculo (Capítulos VI e VII)

Mantém os cinco capítulos da versão Ala Encantada, sem alterar os arquivos de imagens, player, enigmas e componentes anteriores. Acrescenta dois capítulos e dois links de navegação. O ateliê de Sophie, Cabeça de Nabo, estrelas cadentes, café da manhã com Calcifer, maçã de Forks, ciclo lunar, quiz de cinco perguntas e ingressos de cinema dão oito selos extras. Os selos concluídos usam a mesma chave de armazenamento local dos dez anteriores; as tentativas parciais dos novos minijogos são reiniciadas ao recarregar. O relicário final é independente dos baús anteriores. As novas ilustrações são SVG/CSS, sem assets de filmes nem dependências adicionais. A nova interface inclui media queries para telas pequenas e redução de movimento.

Validação desta expansão: parser JSX, teste de todos os oito selos (incluindo respostas incorretas e abertura do relicário com hooks simulados), comparação dos arquivos da versão anterior e integridade do ZIP. Não foi possível executar o build ou um teste visual em navegador neste ambiente, pois as dependências do projeto não estão instaladas.

## Edição Portais dos Mundos

Baseada na edição de sete capítulos Encantos e Crepúsculo. Remove o capítulo VIII repetitivo da edição Magia Viva e seus controles flutuantes de texto. Mantém os sete capítulos, selos anteriores, fotos e trilha. O Calcifer compacto (52 px no celular e 66 px no desktop) usa Pointer Events para arrastar com mouse ou dedo, reage ao toque sem texto e pode ser movido com as setas quando focado. Não há seletor de personagens flutuante. Os portais nos capítulos V e VII alternam o tema global para O Castelo Animado ou Crepúsculo, com paisagens, paletas e partículas próprias. O tema fica salvo no navegador; o botão Reino na navegação retorna à identidade original. Nenhuma nova dependência. As ilustrações são próprias em SVG/CSS. A sintaxe dos arquivos JSX e CSS foi conferida; o build Vite e os gestos em navegador real não foram executados neste ambiente.

## Especial de Natal — A Noite dos Mil Encantos (2026)

Evento temporário de 25/12/2026, a partir de 00:00 no horário de Brasília (UTC−03:00), até 26/12/2026 às 00:00, sem renovação anual. A janela é calculada pelo relógio do dispositivo; o evento sai da tela automaticamente ao expirar, inclusive quando a página permanece aberta, e não exige outro deploy. Ao voltar a uma aba em segundo plano a janela é conferida novamente.

Convite na entrada, neve decorativa, atalho para o evento, contagem regressiva, árvore com seis enfeites interativos e estrela, globo de neve com fotos existentes e presente com carta especial. O progresso das luzes é independente dos segredos anteriores. A música, as imagens originais, os sete capítulos, os portais e o Calcifer continuam disponíveis. Os efeitos natalinos substituem temporariamente as partículas dos outros mundos.

Publicação: substituir os arquivos pelo ZIP completo (faça um backup antes), executar `npm ci` e `npm run build`. O diretório de saída continua sendo `dist`. Se usar o ZIP de patch, extrair na raiz da versão Portais dos Mundos enviada em 25/12/2026, substituindo os arquivos de mesmo nome. Não há novas dependências. Depois das 00h, não é necessário remover o patch.

Validação desta edição: build Vite concluído, três testes automatizados de janela e contador (`node --test tests/christmas-time.test.mjs`), testes de navegador Chromium em 1440, 390 e 320 px, entrada direta, árvore, globo, presente, ausência de erros de JavaScript e simulação da virada da meia-noite sem recarregar a página. A trilha via YouTube foi preservada, mas sua reprodução externa não foi testada.

## Atualização de fotos — À beira-mar

As 10 fotos recebidas em 25/12/2026 foram adicionadas sem modificar seus bytes originais. A galeria permanente reúne agora 33 imagens, com um filtro exclusivo "À beira-mar", legendas próprias, ampliação e favoritos. O globo de Natal inclui as 10 fotos novas e as sete anteriores (17 ao todo), com contador e navegação de volta. O álbum permanente continua disponível depois das 00h. Os sete capítulos, os portais, o player e a janela do evento permanecem como antes. O ZIP de patch é cumulativo: funciona tanto sobre a edição Portais dos Mundos original de 25/12 quanto sobre a primeira atualização de Natal.

Validação: build aprovado, três testes de prazo aprovados, 17 imagens no globo, 10 no filtro novo e 33 na galeria total; favoritos, ampliação, ausência de erro, largura de tela e disponibilidade após o fim do Natal verificados em Chromium a 390 e 1440 px.
