
import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function Galeria() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha Galeria</Text>
      <View style={styles.galeria}>
        <Image source={{ uri: "https://picsum.photos/200" }} style={styles.img} />
        <Image source={{ uri: "https://picsum.photos/201" }} style={styles.img} />
        <Image source={{ uri: "https://picsum.photos/202" }} style={styles.img} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  galeria: { flexDirection: "row" },
  img: { width: 100, height: 100, margin: 5, borderRadius: 10 },
});
