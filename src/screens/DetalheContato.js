import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';
import Communications from 'react-native-communications';

export default function DetalheContato({ route }) {
  const { contato } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Contato</Text>

      <Image source={contato.imagem} style={styles.avatar} />

      <View style={styles.info}>
        <Text style={styles.nome}>{contato.nome}</Text>
        <Text style={styles.departamento}>{contato.departamento}</Text>
        <Text style={styles.email}>{contato.email}</Text>

        <View style={styles.botoes}>
          <Button
            title="Ligar"
            onPress={() => Communications.phonecall(contato.email, true)}
            color="#2e86de"
          />
          <Button
            title="Enviar SMS"
            onPress={() => Communications.text(contato.email, 'Olá!')}
            color="#27ae60"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#34495e' },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  info: { alignItems: 'center' },
  nome: { fontSize: 22, fontWeight: 'bold', color: '#2c3e50' },
  departamento: { fontSize: 16, color: '#7f8c8d', marginBottom: 8 },
  email: { fontSize: 14, color: '#95a5a6', marginBottom: 20 },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    gap: 10,
  },
});