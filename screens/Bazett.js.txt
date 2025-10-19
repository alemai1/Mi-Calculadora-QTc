import { Image, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

export default function Bazett({ route, navigation }) {
  // 👇 Recuperamos los datos del paciente que llegan desde FormulaBazett
  const { nombre, sexo } = route.params;

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 20 }}>
        <Text style={globalStyles.title}>Fórmula Bazett</Text>

        {/* Imagen de Bazett */}
        <Image
          source={require('../assets/bazett.png')}
          style={{ width: 250, height: 250, marginVertical: 20, resizeMode: 'contain' }}
        />

        <Text style={globalStyles.subtitle}>Indicaciones</Text>

        <Text style={globalStyles.text}>
          * Tips de medición: Mide en DII o V5, donde la onda T sea más clara.
          {'\n'}* Mide el intervalo QT desde el inicio del QRS hasta el final de la onda T.
          {'\n'}* Cuenta los cuadraditos en el eje horizontal (cada cuadradito = 0.04 s) para QT y RR.
          {'\n'}* Intervalo RR: mide desde la R anterior hasta la R del mismo ciclo cardiaco.
          {'\n'}* Pasa los cuadraditos a segundos multiplicando por 0.04.
          {'\n'}* Aplica la fórmula: QTc = QT / √RR (con QT y RR en segundos).
        </Text>

        <Text style={globalStyles.text}>
          En la calculadora solo deberás ingresar la cantidad de cuadraditos, y la app calculará automáticamente el QTc final en milisegundos.
        </Text>

        <TouchableOpacity
          style={globalStyles.button}
          // 👇 Ahora pasamos también nombre y sexo a Calculadora
          onPress={() => navigation.navigate('Calculadora', { nombre, sexo })}
        >
          <Text style={globalStyles.buttonText}>Calculadora</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
