import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
  // TAREA 9: Lee y muestra la lista de entrenamientos desde Firestore

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Entrenamientos</Text>
      {/* Aquí irá la lista de entrenamientos */}
      <Button 
        title="Añadir Entrenamiento"
        onPress={() => navigation.navigate('AddWorkout')}
      />
      {/* TAREA 6: Botón de Cerrar Sesión */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});

export default HomeScreen;
