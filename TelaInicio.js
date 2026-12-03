import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function TelaInicio({
  tituloApp,
  versiculo,
  carregando,
  aviso,
  permissaoNegada,
  onProximo,
  onTestar,
  onPedirPermissao,
  onIrHorario,
  onIrLista,
}) {
  return (
    <View style={styles.container}>
            <Text style={styles.titulo}>{tituloApp || 'Frase do Dia'}</Text>
      <Text style={styles.subtitulo}>
        Uma palavra para acompanhar o seu dia com calma e foco.
      </Text>

      <View style={styles.cartao}>
        {carregando ? (
          <ActivityIndicator size="large" color="#1e5631" />
        ) : (
          <Text style={styles.textoVersiculo}>"{versiculo}"</Text>
        )}
      </View>

      {permissaoNegada ? (
        <View style={styles.alertaBox}>
          <Text style={styles.alertaTexto}>
            As notificações estão bloqueadas. Ative nas configurações do aparelho
            para receber lembretes.
          </Text>
          <TouchableOpacity
            style={styles.botaoAlerta}
            onPress={onPedirPermissao}
            activeOpacity={0.8}
          >
            <Text style={styles.botaoAlertaTexto}>Pedir permissão</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {aviso ? <Text style={styles.aviso}>{aviso}</Text> : null}

      <TouchableOpacity
        style={[styles.botaoPrincipal, carregando && styles.botaoDesativado]}
        onPress={onProximo}
        disabled={carregando}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoPrincipalTexto}>Buscar novo versículo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoSecundario, carregando && styles.botaoDesativado]}
        onPress={onTestar}
        disabled={carregando}
        activeOpacity={0.8}
      >
        <Text style={styles.botaoSecundarioTexto}>Testar notificação (5s)</Text>
      </TouchableOpacity>

      <View style={styles.linhaBotoes}>
        <TouchableOpacity
          style={[styles.botaoOutline, styles.metade]}
          onPress={onIrHorario}
          activeOpacity={0.8}
        >
          <Text style={styles.botaoOutlineTexto}>Horário</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botaoOutline, styles.metade]}
          onPress={onIrLista}
          activeOpacity={0.8}
        >
          <Text style={styles.botaoOutlineTexto}>Versículo</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 28,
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
    marginBottom: 16,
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
  alertaBox: {
    backgroundColor: '#fff6db',
    borderWidth: 1,
    borderColor: '#f3d27a',
    padding: 14,
    borderRadius: 14,
    marginBottom: 14,
  },
  alertaTexto: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#664d03',
    marginBottom: 10,
  },
  botaoAlerta: {
    backgroundColor: '#996f00',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoAlertaTexto: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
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
  botaoSecundario: {
    backgroundColor: '#e4ede7',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoSecundarioTexto: {
    color: '#1e5631',
    fontSize: 15,
    fontWeight: '600',
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
  },
  metade: {
    flex: 1,
  },
  botaoOutline: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5ce',
    paddingVertical: 12,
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