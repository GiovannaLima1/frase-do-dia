import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';

export default function TelaHorario({
  versiculo,
  hora,
  minuto,
  aviso,
  onMudarHora,
  onMudarMinuto,
  onSalvar,
  onVoltar,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>AGENDAMENTO</Text>
      <Text style={styles.titulo}>Horário do Lembrete</Text>
      <Text style={styles.subtitulo}>
        Escolha a hora para receber o versículo diariamente.
      </Text>

      <View style={styles.cartao}>
        <Text style={styles.labelCartao}>Versículo selecionado</Text>
        <Text style={styles.textoVersiculo}>"{versiculo}"</Text>
      </View>

      <View style={styles.linha}>
        <TextInput
          style={styles.campo}
          keyboardType="numeric"
          maxLength={2}
          value={hora}
          onChangeText={onMudarHora}
          placeholder="07"
        />
        <Text style={styles.separador}>:</Text>
        <TextInput
          style={styles.campo}
          keyboardType="numeric"
          maxLength={2}
          value={minuto}
          onChangeText={onMudarMinuto}
          placeholder="30"
        />
      </View>

      {aviso ? <Text style={styles.aviso}>{aviso}</Text> : null}

      <TouchableOpacity
        style={styles.botaoPrincipal}
        onPress={onSalvar}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoPrincipalTexto}>Salvar horário</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoOutline}
        onPress={onVoltar}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoOutlineTexto}>Voltar para Início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    justifyContent: 'center',
    backgroundColor: '#f6f7f4',
  },
  tag: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
    color: '#1e5631',
    marginBottom: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#18221b',
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: '#5c6b60',
    marginTop: 4,
    marginBottom: 20,
  },
  cartao: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  labelCartao: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#5c6b60',
    textAlign: 'center',
    marginBottom: 6,
  },
  textoVersiculo: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    color: '#1f2922',
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  campo: {
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#1e5631',
    borderRadius: 14,
    width: 74,
    paddingVertical: 12,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#18221b',
  },
  separador: {
    fontSize: 26,
    fontWeight: '700',
    marginHorizontal: 12,
    color: '#18221b',
  },
  aviso: {
    textAlign: 'center',
    marginBottom: 14,
    fontWeight: '600',
    fontSize: 14,
    color: '#1e5631',
  },
  botaoPrincipal: {
    backgroundColor: '#1e5631',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoPrincipalTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  botaoOutline: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5ce',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
  },
  botaoOutlineTexto: {
    color: '#1f2922',
    fontSize: 15,
    fontWeight: '600',
  },
});