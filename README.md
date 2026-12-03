# Frase do Dia

Aplicativo mobile desenvolvido em React Native no Expo Snack para a disciplina de Desenvolvimento Mobile (Prof. Dionésio), utilizando o recurso nativo de **notificações locais** (`expo-notifications`).

## O que o aplicativo faz
- Exibe versículos bíblicos aleatórios com referência (buscados online via API `bolls.life` com fallback local de segurança caso haja falha de conexão ou erro na requisição).
- Permite navegar entre 3 telas principais (`Início`, `Horário` e `Consulta de Versículo`).
- Envia notificação local de teste agendada para 5 segundos e permite agendar lembretes diários no horário escolhido pelo usuário.
- Trata o caso de permissão de notificação negada, exibindo aviso na tela e oferecendo opção para solicitar a permissão novamente.

## Estrutura do projeto
- `App.js`: gerencia o estado global do app (tela ativa, versículo atual, carregamento, horário, avisos e permissão de notificação) e coordena a navegação entre as telas.
- `mensagens.js`: configura o `expo-notifications`, solicita permissão, agenda notificações de teste e diárias e busca os versículos aleatórios com referência.
- `TelaInicio.js`: tela principal com visual moderno, ícones discretos de fundo, cartão do versículo, alertas/avisos e ações principais.
- `TelaHorario.js`: tela para definir hora e minuto e salvar o lembrete diário.
- `TelaLista.js`: tela de consulta para visualizar o versículo atual e buscar outro versículo.

## Tecnologias utilizadas
- React Native / Expo Snack
- `expo-notifications`
- `expo-constants`

## Link do projeto no Expo Snack
https://snack.expo.dev/@limagiovanna1/inicio-do-dia

## Como instalar e rodar

### Opção 1: Direto no Expo Snack (sem instalar nada no computador)
1. Acesse o link do projeto no Expo Snack: `https://snack.expo.dev/@limagiovanna1/inicio-do-dia`.
2. Teste na prévia **Web** ou abra a aba **My Device** e escaneie o QR Code com o aplicativo **Expo Go** no celular (recomendado para testar notificações reais no dispositivo).
3. Confira o painel de **Logs** na parte inferior do Snack para verificar que o app abre e executa sem erros.

### Opção 2: Rodar localmente no computador
1. Baixe ou clone este repositório no seu computador:
   ```bash
   git clone [https://github.com/GiovannaLima1/SEU-REPOSITORIO.git](https://github.com/GiovannaLima1/SEU-REPOSITORIO.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd SEU-REPOSITORIO
   ```
3. Instale as dependências:
   ```bash
   npm install
   npx expo install expo-notifications expo-constants
   ```
4. Inicie o servidor do Expo:
   ```bash
   npx expo start
   ```
5. Abra o QR Code exibido no terminal ou navegador usando o aplicativo **Expo Go** no seu smartphone (ou rode em emulador Android/iOS).

## Entrega acadêmica
- **Professor:** Prof. Dionésio (`prof.dionesio@gmail.com`)
- **Assunto do e-mail:** `Trabalho React Native - Nome do aluno - Turma`
- **Tecnologia escolhida:** Notificações (`expo-notifications`)
