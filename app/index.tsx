import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { pilots } from "../pilots";

export default function Page() {
  return (
    <ScrollView style={styles.container}>
      {pilots.map((pilot, index) => (
        <View key={index} style={styles.card}>
          
          <Image source={pilot.image} style={styles.image} />

          <Text style={styles.name}>{pilot.name}</Text>

          <Text style={styles.team}>{pilot.team}</Text>

          <Text style={styles.country}>🌍 {pilot.country}</Text>

          <Text style={styles.description}>{pilot.description}</Text>

          <Text style={styles.stars}>
            {"⭐".repeat(pilot.stars)}
          </Text>

        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
    padding: 10
  },

  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: "center"
  },

  image: {
    width: 150,
    height: 150,
    marginBottom: 10
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff"
  },

  team: {
    color: "#ff4d4d"
  },

  country: {
    color: "#ccc"
  },

  description: {
    color: "#ddd",
    textAlign: "center",
    marginVertical: 10
  },

  stars: {
    fontSize: 18
  }
});