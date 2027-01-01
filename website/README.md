# Apolo Blood website

A aplicação do site é escrita em **Blood**. A árvore da página, o conteúdo, a navegação e os componentes ficam em `main.blood`, compilados com `blood-web` (`pkg/web` + `pkg/web/build`). Não há JavaScript ou TypeScript escrito pelo projeto.

- `main.blood`: página e componentes em Blood.
- `styles.css`: tema, layout responsivo, perspectiva/transformações 3D e suporte a movimento reduzido.
- `package.blood`: dependências Blood com revisão fixa.

## Build

O framework está fixado na revisão `8c85c3e72a82c64792a0ede1a312526b9948f596`. O projeto está em fase experimental e exige a versão de Blood compatível com essa revisão.

```sh
cd website
blood check --all-errors
blood build apolo_site.main -o ../target/apolo-site-builder
../target/apolo-site-builder
```

O site estático gerado será colocado em `target/apolo-site/`. Sirva essa pasta com um servidor HTTP estático.

O cubo e os elementos orbitais são declarados na árvore visual criada por Blood. CSS aplica perspectiva, transformações, easing e respeito a `prefers-reduced-motion`. Esta primeira cena é uma apresentação 3D por CSS, não uma cena WebGL acelerada por GPU. Um renderer WebGL2 controlado por Blood pode ser acrescentado numa etapa posterior.
