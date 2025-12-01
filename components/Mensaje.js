import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Mensaje({ texto, tipo }) {
  return (
    <View
      style={[
        styles.container,
        tipo === "error" && styles.error,
        tipo === "success" && styles.success,
        tipo === "info" && styles.info,
      ]}
    >
      <Text style={styles.text}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
  },
  error: {
    backgroundColor: "#ffcccc",
    borderLeftWidth: 6,
    borderColor: "#cc0000",
  },
  success: {
    backgroundColor: "#ccffcc",
    borderLeftWidth: 6,
    borderColor: "#009900",
  },
  info: {
    backgroundColor: "#e6e6ff",
    borderLeftWidth: 6,
    borderColor: "#3333cc",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
