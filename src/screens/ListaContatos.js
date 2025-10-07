import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';

const contatos = [
  {
    id: '1',
    nome: 'Marcelo Ramos',
    departamento: 'Diretoria',
    imagem: require('../../assets/diretor.png'),
    email: 'marcelo.ramos@empresa.com',
  },
  {
    id: '2',
    nome: 'Douglas Araújo',
    departamento: 'Jurídico',
    imagem: require('../../assets/juridico.png'),
    email: 'douglas.araujo@empresa.com',
  },
  {
    id: '3',
    nome: 'Rodrigo Maciel',
    departamento: 'Financeiro',
    imagem: require('../../assets/financeiro.png'),
    email: 'rodrigo.maciel@empresa.com',
  },
];

export default function ListaContatos({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalhe', { contato: item })}
    >
      <Image source={item.imagem} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.departamento}>{item.departamento}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contatos</Text>
      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#34495e' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  info: { flex: 1 },
  nome: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  departamento: { fontSize: 14, color: '#7f8c8d' },
});