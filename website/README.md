# Apolo Blood website — Blood UI

O site é implementado em **Blood** (`pkg/ui` + `pkg/ui/web`) e compilado para WebAssembly.

- `view.blood`: conteúdo, layout, identidade visual e desenho geométrico em Blood.
- `package.blood`: dependências da interface Blood.
- `build-wasm.sh`: prepara as bibliotecas oficiais, compila o WebAssembly e gera o bootstrap web de saída.
- Não há `index.html` no código-fonte nem folha CSS do projeto.

## Por que aparece um HTML no resultado?

Navegadores precisam de um documento de entrada para carregar WebAssembly e iniciar o host. Por isso, o build gera automaticamente `target/apolo-site/index.html`. Esse arquivo é um artefato de distribuição, não uma fonte editável do site. Todo o conteúdo, layout, identidade visual e desenho da interface permanecem em Blood. Os módulos JavaScript copiados são o host oficial de `ui.web`, não lógica visual escrita para o Apolo Blood.

## Visual e responsividade

A composição usa `ui.View`, `ui.Box`, `ui.Sizing`, `v.col`, `v.row`, `v.scroll` e o painter `v.canvas`. O núcleo 3D é desenhado em Blood como faces triangulares projetadas e órbitas vetoriais. O layout usa largura preenchida, altura ajustável e rolagem nativa para adaptar o conteúdo a telas estreitas e largas.

A biblioteca oficial `ui.web` fornece o host WebAssembly e a camada de acessibilidade do navegador. O projeto não mantém CSS próprio para identidade visual, layout, 3D ou animações.

## Toolchain

O CI usa o compilador Blood 0.0.28, com as fontes de `pkg/ui` fixadas no commit `c3b7430` do repositório oficial.

## Build local

```sh
bash website/build-wasm.sh ./blood-src
```

O resultado fica em `target/apolo-site/`. O workflow GitHub Actions compila a superfície e publica o diretório como artifact.

O 3D atual é uma projeção geométrica desenhada pelo painter Blood; não é um motor 3D completo nem uma alegação de aceleração GPU própria.
