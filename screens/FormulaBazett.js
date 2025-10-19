import { Image, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

export default function FormulaBazett({ route, navigation }) {
  // 👇 Recuperamos los datos del paciente que vienen desde QTCInfo
  const { nombre, sexo } = route.params;

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 20 }}>
        <Text style={globalStyles.title}>Fórmula de Bazett</Text>

        {/* Imagen de la fórmula */}
        <Image
          source={require('../assets/formula.png')}
          style={{ width: 250, height: 250, marginVertical: 20, resizeMode: 'contain' }}
        />

        <Text style={globalStyles.text}>
          Para calcular el QTc se utiliza la fórmula de Bazett:
        </Text>

        <Text style={globalStyles.text}>
          QTc = QT / √RR
        </Text>

        <Text style={globalStyles.text}>
          - QT: intervalo desde el inicio del QRS hasta el final de la onda T, en segundos.
          {'\n'}- RR: intervalo entre dos ondas R consecutivas, en segundos.
          {'\n'}- Resultado final se expresa en milisegundos (ms) para la práctica clínica.
        </Text>

        <Text style={globalStyles.text}>
          Ejemplo:
          {'\n'}QT = 0.36 s
          {'\n'}RR = 0.80 s
          {'\n'}√RR = 0.894
          {'\n'}QTc = 0.36 / 0.894 = 0.402 s → 402 ms
        </Text>

        <Text style={globalStyles.text}>
          Ventajas: práctica y sencilla. Limitaciones: puede sobreestimar o subestimar el QTc en frecuencias muy altas o bajas.
        </Text>

        <TouchableOpacity
          style={globalStyles.button}
          // 👇 Ahora pasamos también nombre y sexo
          onPress={() => navigation.navigate('Bazett', { nombre, sexo })}
        >
          <Text style={globalStyles.buttonText}>Siguiente</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
