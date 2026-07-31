import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function Detalhes(props) {
  return (
    <View style={styles.container}>
      <View style={styles.modalContainer}>
        <TouchableOpacity style={styles.btnVoltar} onPress={props.voltar}>
          <Text style={{ color: '#FFF', fontSize: 18, fontWeight: 'bold' }}>
            Voltar
          </Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>{props.filme.nome}</Text>
        <Text style={styles.sinopse}>Sinopse:</Text>
        <Text style={styles.textoSinopse}>{props.filme.sinopse}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 10,
    marginRight: 10,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '90%',
    height: '80%',
    backgroundColor: '#403b3b',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  btnVoltar: {
    backgroundColor: '#f10505',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 10,
  },
  titulo: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 25,
    fontWeight: 'bold',
    padding: 10,
  },
  sinopse: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    marginLeft: 10,
  },
  textoSinopse: {
    color: '#FFF',
    fontSize: 17,
    marginLeft: 10,
    marginRight: 10,
    textAlign: 'justify',
  },
});
