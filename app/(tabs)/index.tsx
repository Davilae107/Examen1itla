import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.content}>
        <Image
          source={require("@/assets/images/icon.png")}
          style={styles.profileImage}
        />
        <ThemedText type="title" style={styles.name}>
          Luis Emilio
        </ThemedText>
        <ThemedText type="title" style={styles.name}>
          Davila Pichardo
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Examen 1 - Desarrollo de Apps Móviles
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    gap: 16,
    padding: 20,
  },
  profileImage: {
    height: 200,
    width: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
    opacity: 0.7,
  },
});
