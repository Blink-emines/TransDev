import { View, Text, StyleSheet } from "react-native";

export default function ImprimerieDashboard() {  // ← Must have "export default"
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Imprimerie Dashboard</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});