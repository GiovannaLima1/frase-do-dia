import React, { useState, useEffect } from 'react';
import { ActivityIndicator } from 'react-native';
import {
  buscarVersiculoAutomatico,
  pedirPermissaoNotificacao,
  agendarNotificacaoTeste,
  agendarNotificacaoDiaria,
} from './mensagens';
import TelaInicio from './TelaInicio';
import TelaHorario from './TelaHorario';
import TelaLista from './TelaLista';

export default function App() {
  const [tela, setTela] = useState('inicio');
  const [versiculo, setVersiculo] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [hora, setHora] = useState('07');
  const [minuto, setMinuto] = useState('30');
  const [aviso, setAviso] = useState('');
  const [permissaoNegada, setPermissaoNegada] = useState(false);

  async function verificarPermissao() {
    const ok = await pedirPermissaoNotificacao();
    setPermissaoNegada(!ok);
    if (!ok) {
      setAviso('Permissão negada. Ative as notificações nas configurações.');
    }
    return ok;
  }

  async function atualizarVersiculo() {
    setAviso('');
    setCarregando(true);
    const novoTexto = await buscarVersiculoAutomatico();
    setVersiculo(novoTexto);
    setCarregando(false);
  }

  useEffect(() => {
    verificarPermissao();
    atualizarVersiculo();
  }, []);

  async function testarAgora() {
    const ok = await verificarPermissao();
    if (!ok || !versiculo) return;
    await agendarNotificacaoTeste(versiculo);
    setAviso('Notificação agendada para daqui a 5 segundos.');
  }

  async function salvarHorario() {
    const ok = await verificarPermissao();
    if (!ok || !versiculo) return;

    const h = Number(hora);
    const m = Number(minuto);

    if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
      setAviso('Digite hora (0 a 23) e minuto (0 a 59) válidos.');
      return;
    }

    await agendarNotificacaoDiaria(h, m, versiculo);
    setAviso(`Lembrete salvo para ${hora}:${minuto}.`);
  }

  if (carregando && !versiculo) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  if (tela === 'horario') {
    return (
      <TelaHorario
        versiculo={versiculo}
        hora={hora}
        minuto={minuto}
        aviso={aviso}
        onMudarHora={setHora}
        onMudarMinuto={setMinuto}
        onSalvar={salvarHorario}
        onVoltar={() => {
          setAviso('');
          setTela('inicio');
        }}
      />
    );
  }

  if (tela === 'lista') {
    return (
      <TelaLista
        versiculo={versiculo}
        carregando={carregando}
        onBuscarNovo={atualizarVersiculo}
        onVoltar={() => {
          setAviso('');
          setTela('inicio');
        }}
      />
    );
  }

  return (
    <TelaInicio
      tituloApp="Frase do Dia"
      versiculo={versiculo}
      carregando={carregando}
      aviso={aviso}
      permissaoNegada={permissaoNegada}
      onProximo={atualizarVersiculo}
      onTestar={testarAgora}
      onPedirPermissao={verificarPermissao}
      onIrHorario={() => {
        setAviso('');
        setTela('horario');
      }}
      onIrLista={() => {
        setAviso('');
        setTela('lista');
      }}
    />
  );
}