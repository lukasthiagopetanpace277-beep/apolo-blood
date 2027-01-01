# Apolo Blood — arquitetura inicial

## Estado

O repositório começa como protótipo. A landing page é uma apresentação estática com uma cena WebGL pequena. O modelo de cena em Blood registra estado e intenção de transição; o browser/WebGL é um adaptador de renderização. Isso evita afirmar que Blood já oferece uma API de WebGL/browser pronta.

## Responsabilidades

- **Blood:** orquestração, estado declarativo, ciclo de vida, configuração e API.
- **C:** AB2, I/O, mapeamento, memória e execução nativa de baixo nível.
- **Python:** automação, validação, diagnósticos e ferramentas auxiliares.
- **Web adapter:** HTML/CSS/JavaScript/WebGL para renderização no navegador.

## Ordem de implementação

1. Contratos Blood/C e testes de conversão de endereços.
2. Especificação binária AB2 e protótipo POSIX.
3. Testes de integridade, interrupção e falta de espaço.
4. Integração do AB2 ao Blood Core.
5. Engines de memória e CPU.

## Limites

Um endereço lógico de 128 bits pode representar offsets até 27 QB, mas isso não implica que um sistema de arquivos, API de host ou controlador convidado suporte tal capacidade. O backing físico e os offsets de I/O do host permanecem limitados pelos respectivos sistemas. O formato deve mapear IDs lógicos de cluster para extents físicos menores, sem converter o endereço lógico inteiro em um offset de arquivo do host.
