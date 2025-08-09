import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { TextInput } from 'react-native-gesture-handler';

const WorkoutSchema = Yup.object().shape({
  name: Yup.string().required('El nombre es obligatorio'),
});

const AddWorkoutScreen = ({ navigation }) => {
  // TAREA 8: Implementa la lógica para guardar el nuevo entrenamiento en Firestore
  const handleAddWorkout = (values) => {
    console.log(values);
    // Lógica de Firestore aquí...
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Añadir Entrenamiento</Text>
      <Formik
        initialValues={{ name: '', exercises: [] }}
        validationSchema={WorkoutSchema}
        onSubmit={handleAddWorkout}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <View>
            <TextInput
              style={styles.input}
              onChangeText={handleChange('name')}
              onBlur={handleBlur('name')}
              value={values.name}
              placeholder="Nombre del Entrenamiento (ej. Día de Pecho)"
            />
            {errors.name && <Text style={styles.error}>{errors.name}</Text>}
            
            {/* Aquí se podrían añadir campos para los ejercicios */}

            <Button onPress={handleSubmit} title="Guardar" />
          </View>
        )}
      </Formik>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 12, padding: 8, borderRadius: 4 },
  error: { color: 'red', marginBottom: 8 },
});

export default AddWorkoutScreen;
