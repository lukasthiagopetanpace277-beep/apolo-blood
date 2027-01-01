# AB2 — formato de disco virtual (proposta v0.1)

## Objetivo

AB2 é um formato de disco virtual com thin provisioning. O tamanho lógico é metadado; clusters físicos são materializados sob demanda. A extensão de arquivo é sempre `.ab2`.

## Unidade e endereçamento

- Endereço lógico: inteiro sem sinal de 128 bits.
- Capacidade lógica-alvo: até 27 QB decimais (`27 × 10^30 bytes`).
- Tamanho de cluster inicial proposto: 64 KiB, configurável por versão/formato.
- Identificador de cluster lógico: `logical_byte_offset / cluster_size`.
- Offset físico: identificador/offset limitado pelo backing store e pelo sistema de arquivos host.

**Não** converter o endereço lógico u128 diretamente para `off_t`. O mapeamento deve traduzir um ID de cluster lógico u128 para um extent físico materializado, cujo offset é limitado pelo host.

## Cabeçalho conceitual

| Campo | Finalidade |
|---|---|
| magic | Assinatura `APOLOAB2` |
| version | Versão do formato |
| header_size | Tamanho do cabeçalho |
| logical_size | Capacidade lógica u128 |
| cluster_size | Tamanho do cluster |
| flags | Thin, readonly, feature flags |
| metadata_root | Raiz da estrutura de mapeamento |
| checksum | Integridade do cabeçalho |

## Mapeamento

A implementação deve usar uma árvore multinível ou radix tree esparsa. Entradas ausentes representam clusters não alocados e devem ser lidas como zeros. Entradas presentes apontam para extents físicos. A árvore deve ser persistida de forma transacional.

## Escrita segura

1. Validar overflow e limites do intervalo lógico.
2. Dividir a operação em clusters.
3. Consultar o mapeamento.
4. Reservar quota e espaço físico antes de materializar.
5. Gravar dados em novo extent.
6. Persistir dados e metadados na ordem definida.
7. Confirmar a transação no journal.
8. Só então publicar o novo mapeamento.

Falhas devem deixar o mapeamento anterior recuperável. Escritas parciais precisam ser explicitamente reportadas.

## Pressão de armazenamento

AB2 deve monitorar quota e espaço livre do host, manter reserva configurável, interromper novas alocações antes do esgotamento e preservar dados já confirmados. Thin provisioning não garante espaço físico futuro.

## Segurança e integridade

O formato final precisa especificar checksums, limites de metadados, validação de ponteiros, proteção contra ciclos/recursão, journal replay idempotente, concorrência e comportamento em caso de corrupção. Esta proposta ainda não é uma especificação binária congelada.
