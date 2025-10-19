import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message'; // 👈 importar toast

// Importar pantallas
import Bazett from './screens/Bazett';
import Calculadora from './screens/Calculadora';
import DatosPaciente from './screens/DatosPaciente';
import FormulaBazett from './screens/FormulaBazett';
import Portada from './screens/Portada';
import QTCInfo from './screens/QTCInfo';
import Resultado from './screens/Resultado';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Portada"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Portada" component={Portada} />
        <Stack.Screen name="DatosPaciente" component={DatosPaciente} />
        <Stack.Screen name="QTCInfo" component={QTCInfo} />
        <Stack.Screen name="FormulaBazett" component={FormulaBazett} />
        <Stack.Screen name="Bazett" component={Bazett} />
        <Stack.Screen name="Calculadora" component={Calculadora} />
        <Stack.Screen name="Resultado" component={Resultado} />
      </Stack.Navigator>

      {/* 👇 componente global de toast */}
      <Toast position="bottom" visibilityTime={3000} />
    </NavigationContainer>
  );
}
