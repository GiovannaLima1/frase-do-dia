import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const VERSICULOS_RESERVA = [
  'Entrega o teu caminho ao Senhor; confia nele, e o mais ele fará. (Salmos 37:5)',
  'Tudo posso naquele que me fortalece. (Filipenses 4:13)',
  'O Senhor é o meu pastor, nada me faltará. (Salmos 23:1)',
  'Esforça-te, e tem bom ânimo; não pasmes, nem te espantes. (Josué 1:9)',
  'A misericórdia do Senhor é a causa de não sermos consumidos. (Lamentações 3:22)',
];

const LIVROS_BIBLIA = {
  1: 'Gênesis', 2: 'Êxodo', 3: 'Levítico', 4: 'Números', 5: 'Deuteronômio',
  6: 'Josué', 7: 'Juízes', 8: 'Rute', 9: '1 Samuel', 10: '2 Samuel',
  11: '1 Reis', 12: '2 Reis', 13: '1 Crônicas', 14: '2 Crônicas', 15: 'Esdras',
  16: 'Neemias', 17: 'Ester', 18: 'Jó', 19: 'Salmos', 20: 'Provérbios',
  21: 'Eclesiastes', 22: 'Cânticos', 23: 'Isaías', 24: 'Jeremias', 25: 'Lamentações',
  26: 'Ezequiel', 27: 'Daniel', 28: 'Oséias', 29: 'Joel', 30: 'Amós',
  31: 'Obadias', 32: 'Jonas', 33: 'Miquéias', 34: 'Naum', 35: 'Habacuque',
  36: 'Sofonias', 37: 'Ageu', 38: 'Zacarias', 39: 'Malaquias', 40: 'Mateus',
  41: 'Marcos', 42: 'Lucas', 43: 'João', 44: 'Atos', 45: 'Romanos',
  46: '1 Coríntios', 47: '2 Coríntios', 48: 'Gálatas', 49: 'Efésios', 50: 'Filipenses',
  51: 'Colossenses', 52: '1 Tessalonicenses', 53: '2 Tessalonicenses', 54: '1 Timóteo',
  55: '2 Timóteo', 56: 'Tito', 57: 'Filemom', 58: 'Hebreus', 59: 'Tiago',
  60: '1 Pedro', 61: '2 Pedro', 62: '1 João', 63: '2 João', 64: '3 João',
  65: 'Judas', 66: 'Apocalipse',
};

function limparTexto(texto) {
  return texto.replace(/<[^>]*>?/gm, '').trim();
}

function montarReferencia(dados) {
  const nomeLivro = LIVROS_BIBLIA[dados.book];
  if (nomeLivro && dados.chapter && dados.verse) {
    return `${nomeLivro} ${dados.chapter}:${dados.verse}`;
  }
  if (dados.chapter && dados.verse) {
    return `Cap. ${dados.chapter}:${dados.verse}`;
  }
  return '';
}

export async function buscarVersiculoAutomatico() {
  try {
    const resposta = await fetch('https://bolls.life/get-random-verse/ARA/');
    const dados = await resposta.json();

    if (dados && dados.text) {
      const textoLimpo = limparTexto(dados.text);
      const ref = montarReferencia(dados);
      return ref ? `${textoLimpo} (${ref})` : textoLimpo;
    }
  } catch (erro) {
    // Se falhar, usa a lista reserva abaixo
  }

  const indice = Math.floor(Math.random() * VERSICULOS_RESERVA.length);
  return VERSICULOS_RESERVA[indice];
}

export async function pedirPermissaoNotificacao() {
  const atual = await Notifications.getPermissionsAsync();
  if (atual.status === 'granted') {
    return true;
  }

  const pedido = await Notifications.requestPermissionsAsync();
  return pedido.status === 'granted';
}

export async function agendarNotificacaoTeste(texto) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Frase do Dia',
      body: texto,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
    },
  });
}

export async function agendarNotificacaoDiaria(hora, minuto, texto) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Frase do Dia',
      body: texto,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: hora,
      minute: minuto,
    },
  });
}