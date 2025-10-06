
import React from "react";
import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native";

export default function BotaoFeedback() {
  return (
    <TouchableOpacity
      style={styles.botao}
      activeOpacity={0.6}
      onPress={() => Alert.alert("Botão Pressionado!")}
    >
      <Text style={styles.texto}>Pressione-me</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  texto: { color: "#fff", fontWeight: "bold" },
});
