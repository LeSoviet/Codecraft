import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProgressScreen = () => {
  // TAREA 14: Muestra estadísticas de progreso
  // TAREA 15: (Bonus) Muestra un gráfico
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Progreso</Text>
      <Text>Próximamente...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});

export default ProgressScreen;
