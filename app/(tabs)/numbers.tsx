import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput } from "react-native";

export default function NumbersScreen() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [results, setResults] = useState<{
    max: number;
    min: number;
    avg: number;
  } | null>(null);
  const colorScheme = useColorScheme();

  const calculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    const n3 = parseFloat(num3);

    if (!isNaN(n1) && !isNaN(n2) && !isNaN(n3)) {
      const max = Math.max(n1, n2, n3);
      const min = Math.min(n1, n2, n3);
      const avg = (n1 + n2 + n3) / 3;

      setResults({ max, min, avg });
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Análisis de Números
      </ThemedText>

      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.label}>Número 1:</ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colorScheme === "dark" ? "#333" : "#f0f0f0",
              color: colorScheme === "dark" ? "#fff" : "#000",
            },
          ]}
          placeholder="Ingrese el primer número"
          placeholderTextColor={colorScheme === "dark" ? "#999" : "#666"}
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
        />
      </ThemedView>

      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.label}>Número 2:</ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colorScheme === "dark" ? "#333" : "#f0f0f0",
              color: colorScheme === "dark" ? "#fff" : "#000",
            },
          ]}
          placeholder="Ingrese el segundo número"
          placeholderTextColor={colorScheme === "dark" ? "#999" : "#666"}
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />
      </ThemedView>

      <ThemedView style={styles.inputContainer}>
        <ThemedText style={styles.label}>Número 3:</ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colorScheme === "dark" ? "#333" : "#f0f0f0",
              color: colorScheme === "dark" ? "#fff" : "#000",
            },
          ]}
          placeholder="Ingrese el tercer número"
          placeholderTextColor={colorScheme === "dark" ? "#999" : "#666"}
          keyboardType="numeric"
          value={num3}
          onChangeText={setNum3}
        />
      </ThemedView>

      <Pressable
        style={[styles.button, { backgroundColor: "#007AFF" }]}
        onPress={calculate}
      >
        <ThemedText style={styles.buttonText}>Calcular</ThemedText>
      </Pressable>

      {results && (
        <ThemedView style={styles.resultsContainer}>
          <ThemedView style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>Mayor:</ThemedText>
            <ThemedText style={styles.resultValue}>{results.max}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>Menor:</ThemedText>
            <ThemedText style={styles.resultValue}>{results.min}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>Promedio:</ThemedText>
            <ThemedText style={styles.resultValue}>
              {results.avg.toFixed(2)}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "600",
  },
  input: {
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultsContainer: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "rgba(0, 122, 255, 0.1)",
  },
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  resultValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007AFF",
  },
});
