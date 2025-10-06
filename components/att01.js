
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function CartaoApresentacao() {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: "https://i.pravatar.cc/200" }}
        style={styles.foto}
      />
      <View style={styles.info}>
        <Text style={styles.nome}>Guilherme Guedert</Text>
        <Text style={styles.cargo}>Desenvolvedor Mobile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
    borderRadius: 15,
  },
  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  info: { alignItems: "center" },
  nome: { fontSize: 18, fontWeight: "bold" },
  cargo: { fontSize: 14, color: "#666" },
});
