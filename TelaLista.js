import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function TelaLista({
  versiculo,
  carregando,
  onBuscarNovo,
  onVoltar,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>CONSULTA</Text>
      <Text style={styles.titulo}>Versículo Atual</Text>
      <Text style={styles.subtitulo}>
        Busque um novo versículo aleatório a qualquer momento.
      </Text>

      <View style={styles.cartao}>
        {carregando ? (
          <ActivityIndicator size="large" color="#1e5631" />
        ) : (
          <Text style={styles.textoVersiculo}>"{versiculo}"</Text>
        )}
      </View>

      <TouchableOpacity
        style={[styles.botaoPrincipal, carregando && styles.botaoDesativado]}
        onPress={onBuscarNovo}
        disabled={carregando}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoPrincipalTexto}>Buscar outro versículo</Text>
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
    padding: 22,
    borderRadius: 18,
    marginBottom: 18,
    minHeight: 120,
    justifyContent: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#1e5631',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  textoVersiculo: {
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    color: '#1f2922',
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
  botaoDesativado: {
    opacity: 0.6,
  },
});