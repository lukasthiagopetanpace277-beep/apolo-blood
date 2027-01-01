# Apolo Blood website — Blood UI

O site é renderizado pela interface gráfica oficial da linguagem **Blood** (`pkg/ui` + `pkg/ui/web`) e compilado para WebAssembly.

- `view.blood`: conteúdo, layout, identidade visual e desenho geométrico em Blood.
- `index.html`: casca mínima para montar a superfície no navegador.
- `build-wasm.sh`: prepara as bibliotecas oficiais do Blood e compila a superfície WebAssembly.
- Não existe folha de estilos do projeto: `styles.css` foi removido.

## Visual e responsividade

A composição usa `ui.View`, `ui.Box`, `ui.Sizing`, `v.col`, `v.row`, `v.scroll` e o painter `v.canvas`. O núcleo 3D é desenhado em Blood como faces triangulares projetadas e órbitas vetoriais. O layout usa largura preenchida, altura ajustável e rolagem nativa para adaptar o conteúdo a telas estreitas e largas.

A biblioteca oficial `ui.web` fornece o host WebAssembly e a camada de acessibilidade do navegador. O host injeta internamente apenas as regras estruturais necessárias para posicionar a superfície e os controles acessíveis; o projeto não mantém nem usa CSS para identidade visual, layout, 3D ou animações.

## Toolchain

O CI usa o compilador Blood 0.0.28, com as fontes de `pkg/ui` fixadas no commit de lançamento `c3b7430` do repositório oficial, compatível com o compilador.

## Build local

O script espera um checkout compatível do repositório oficial Blood no argumento:

```sh
bash website/build-wasm.sh ./blood-src
```

O resultado fica em `target/apolo-site/`. O workflow GitHub Actions prepara o toolchain, compila a superfície e publica o diretório como artifact para inspeção.

O 3D atual é uma projeção geométrica desenhada pelo painter Blood; não é um motor 3D completo nem uma alegação de aceleração GPU própria.
