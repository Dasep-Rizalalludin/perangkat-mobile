// App.tsx
import React from "react";
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from "react-native";

export default function App() {
  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1529070538774-1843cb3265df" }} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>SELAMAT DATANG{"\n"}Salam Hangat Dariku !</Text>
        <Text style={styles.subtitle}>
          Life’s too short to stay in one place. Find your next favorite city, 
          beach, or mountain and let’s get moving!
        </Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Mulai</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.3)", // supaya teks tetap jelas
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#ddd",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#00C89E",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
});
