
import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BotaoCurtir() {
  const [curtido, setCurtido] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.botao, curtido && styles.curtido]}
      onPress={() => setCurtido(!curtido)}
    >
      <Text style={styles.texto}>{curtido ? "Curtido!" : "Curtir"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  curtido: { backgroundColor: "green" },
  texto: { color: "#fff", fontWeight: "bold" },
});
