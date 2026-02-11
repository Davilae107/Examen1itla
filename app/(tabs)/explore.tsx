import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, TextInput } from "react-native";

export default function MultiplicationTableScreen() {
  const [number, setNumber] = useState("");
  const [table, setTable] = useState<number[]>([]);
  const colorScheme = useColorScheme();

  const generateTable = () => {
    const num = parseInt(number);
    if (!isNaN(num)) {
      const results = Array.from({ length: 14 }, (_, i) => num * (i + 1));
      setTable(results);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Tabla de Multiplicar
        </ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colorScheme === "dark" ? "#333" : "#f0f0f0",
              color: colorScheme === "dark" ? "#fff" : "#000",
            },
          ]}
          placeholder="Ingrese un número"
          placeholderTextColor={colorScheme === "dark" ? "#999" : "#666"}
          keyboardType="numeric"
          value={number}
          onChangeText={setNumber}
        />
        <Pressable
          style={[styles.button, { backgroundColor: "#007AFF" }]}
          onPress={generateTable}
        >
          <ThemedText style={styles.buttonText}>Generar Tabla</ThemedText>
        </Pressable>
      </ThemedView>

      <ScrollView style={styles.scrollView}>
        {table.map((result, index) => (
          <ThemedView key={index} style={styles.row}>
            <ThemedText style={styles.tableText}>
              {number} × {index + 1} = {result}
            </ThemedText>
          </ThemedView>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(128, 128, 128, 0.2)",
  },
  tableText: {
    fontSize: 18,
    textAlign: "center",
  },
});
