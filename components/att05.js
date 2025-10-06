
import React from "react";
import { TouchableOpacity, View, Image, Text, StyleSheet, Alert } from "react-native";

function ItemLista({ titulo, descricao, imagem }) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => Alert.alert(`Você clicou em ${titulo}`)}
    >
      <Image source={{ uri: imagem }} style={styles.icon} />
      <View>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function Lista() {
  return (
    <View style={styles.container}>
      <ItemLista
        titulo="React Native"
        descricao="Aprendendo a criar apps"
        imagem="https://reactnative.dev/img/tiny_logo.png"
      />
      <ItemLista
        titulo="JavaScript"
        descricao="A base de tudo!"
        imagem="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
      />
      <ItemLista
        titulo="C#"
        descricao="Minha primeira linguagem"
        imagem="https://cdn-icons-png.flaticon.com/512/6132/6132221.png"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 10,
  },
  icon: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  titulo: { fontWeight: "bold", fontSize: 16 },
  descricao: { color: "#666" },
});
