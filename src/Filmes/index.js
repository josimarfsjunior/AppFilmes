import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';

import Detalhes from '../Detalhes';

export default function Filmes({ data }) {
  const [visibleModel, setVisibleModel] = useState(false);

  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.titulo}>{data.nome}</Text>

        <Image source={{ uri: data.foto }} style={styles.capa} />

        <View style={styles.areaBotao}>
          <TouchableOpacity
            style={styles.botao}
            onPress={() => setVisibleModel(true)}
          >
            <Text style={styles.tituloBotao}>Leia Mais</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal transparent={true} animationType="slide" visible={visibleModel}>
        <Detalhes filme={data} voltar={() => setVisibleModel(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f10505',
    marginTop: 45,
    //margin: 15,
    elevation: 3,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  titulo: {
    padding: 15,
    fontSize: 20,
    fontWeight: '500',
    color: '#FFF',
  },
  capa: {
    height: 250,
    zIndex: 2,
  },
  areaBotao: {
    alignItems: 'flex-end',
    marginTop: -50,
    zIndex: 9,
  },
  botao: {
    width: 100,
    backgroundColor: '#f10505',
    opacity: 1,
    padding: 8,
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  tituloBotao: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
  },
});
