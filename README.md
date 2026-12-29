# 🐾 Mundo Pet — Agendamento de Petshop

Aplicação para organizar atendimentos de um petshop, com cadastro de serviços, consulta por data e visualização dos agendamentos separados por período.

Projeto desenvolvido como desafio da Rocketseat, utilizando HTML, CSS e JavaScript, com foco em praticar manipulação do DOM, formulários e lógica de programação.

## Funcionalidades

- Cadastro de atendimentos com nome do tutor, pet, telefone, serviço, data e horário.
- Organização automática dos agendamentos em Manhã, Tarde e Noite.
- Exibição dos atendimentos em ordem de horário.
- Filtragem da agenda pela data selecionada.
- Remoção de agendamentos.
- Prevenção de dois atendimentos na mesma data e horário.
- Bloqueio de datas anteriores ao dia atual e de horários fora das faixas de atendimento.
- Máscara de telefone e validação de 10 ou 11 dígitos, incluindo DDD.
- Validação de campos obrigatórios e de textos preenchidos somente com espaços.
- Modal com foco inicial no nome do tutor, fechamento pelo botão ou pela tecla Esc e fundo desfocado.
- Layout responsivo para desktop e dispositivos móveis.
- Persistência dos agendamentos com localStorage.

## Tecnologias

- **HTML5:** estrutura semântica, formulários, dialog e template.
- **CSS3:** Flexbox, Grid, variáveis CSS e media queries.
- **JavaScript:** eventos, manipulação do DOM, validações e gerenciamento dos agendamentos.
- **Day.js:** obtenção e formatação da data atual.
- **localStorage:** armazenamento dos dados no navegador.

## Horários de atendimento

| Período | Horários permitidos |
| --- | --- |
| Manhã | 09:00 às 12:00 |
| Tarde | 13:00 às 18:00 |
| Noite | 19:00 às 21:00 |

Os horários inicial e final de cada faixa são aceitos. Um mesmo horário pode ser utilizado em datas diferentes.

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/carlosleonello/Agendamento_Petshop.git
   ```

2. Entre na pasta:

   ```bash
   cd Agendamento_Petshop
   ```

3. Abra o projeto no Visual Studio Code.
4. Execute o `index.html` utilizando o Live Server ou outro servidor HTTP local.

O Day.js e as fontes são carregados por serviços externos, portanto é necessária conexão com a internet para carregar esses recursos.

## Como utilizar

1. Escolha a data no calendário da agenda.
2. Clique em **Novo agendamento**.
3. Preencha os campos e clique em **Agendar**.
4. O atendimento aparecerá no período correspondente quando sua data estiver selecionada na agenda.
5. Para excluir, clique em **Remover agendamento**.

## Armazenamento dos dados

Os agendamentos são salvos no localStorage e recuperados ao atualizar ou reabrir a aplicação no mesmo navegador e endereço de acesso.

Os dados não são compartilhados entre dispositivos ou navegadores. Limpar os dados do site também remove os agendamentos armazenados.

## Conceitos praticados

- Captura de dados de formulários com FormData.
- Criação de elementos a partir de um template HTML.
- Manipulação de arrays com filter, sort, some, findIndex e splice.
- Expressões regulares para tratamento do telefone.
- Mensagens de validação com setCustomValidity e reportValidity.
- Conversão de dados com JSON.stringify e JSON.parse.
- Organização do código em funções para cadastro, renderização, remoção e armazenamento.

## Layout

Interface desenvolvida a partir do layout disponibilizado no desafio da Rocketseat.

[Visualizar layout no Figma](https://www.figma.com/design/ZdaehCT70BowhEp3DYWM68/Agendamento-de-petshop--Community-?node-id=3-377)

## Autor

Desenvolvido por **Carlos Leonello**.

- [GitHub](https://github.com/carlosleonello)
- [LinkedIn](https://www.linkedin.com/in/carlos-leonello/)
