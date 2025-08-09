import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
// Importa otras pantallas aquí

const Stack = createNativeStackNavigator();

export default function App() {
  // TAREA 4 y 5: Aquí necesitarás el AuthContext para decidir qué stack de navegación mostrar
  const user = null; // Placeholder

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            {/* Otras pantallas de la app */}
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            {/* Pantalla de Registro */}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
