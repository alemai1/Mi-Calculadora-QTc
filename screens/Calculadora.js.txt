import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { calcularQTc, clasificarQTc } from '../utils/qtcUtils';

export default function Calculadora({ route, navigation }) {
  // 👇 recibimos params desde la navegación
  const { sexo = 'Hombre', nombre = 'Paciente' } = route?.params || {};

  const [qtCuadraditos, setQtCuadraditos] = useState('');
  const [rrCuadraditos, setRrCuadraditos] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    if (!qtCuadraditos || !rrCuadraditos) {
      Alert.alert('Error', 'Ingrese ambos valores de cuadraditos.');
      return;
    }

    const qtcMs = calcularQTc(parseFloat(qtCuadraditos), parseFloat(rrCuadraditos));
    const clasif = clasificarQTc(sexo, qtcMs);
    setResultado({ qtcMs, clasif });
  };

  const irAResultado = () => {
    if (!resultado) {
      Alert.alert('Error', 'Primero calcula el QTc.');
      return;
    }
    // 👇 navegación hacia Resultado con params
    navigation.navigate("Resultado", {
      nombre,
      sexo,
      qtC_ms: resultado.qtcMs,
      categoria: resultado.clasif.label,
      color: resultado.clasif.color,
      qtCuad: qtCuadraditos,
      rrCuad: rrCuadraditos,
      clasif: resultado.clasif,
    });
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ padding: 20, alignItems: 'center' }}>
        <Text style={globalStyles.title}>Calculadora QTc</Text>

        <Text style={globalStyles.text}>Intervalo QT (cuadraditos pequeños)</Text>
        <TextInput
          style={globalStyles.input}
          keyboardType="numeric"
          value={qtCuadraditos}
          onChangeText={setQtCuadraditos}
          placeholder="Ej: 10"
        />

        <Text style={globalStyles.text}>Intervalo RR (cuadraditos pequeños)</Text>
        <TextInput
          style={globalStyles.input}
          keyboardType="numeric"
          value={rrCuadraditos}
          onChangeText={setRrCuadraditos}
          placeholder="Ej: 20"
        />

        <TouchableOpacity style={globalStyles.button} onPress={calcular}>
          <Text style={globalStyles.buttonText}>Calcular QTc</Text>
        </TouchableOpacity>

        {resultado && (
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={[globalStyles.title, { color: resultado.clasif.color }]}>
              QTc: {resultado.qtcMs} ms
            </Text>
            <Text style={[globalStyles.text, { color: resultado.clasif.color }]}>
              Categoría: {resultado.clasif.label}
            </Text>
          </View>
        )}

        <TouchableOpacity style={globalStyles.button} onPress={irAResultado}>
          <Text style={globalStyles.buttonText}>Ver Resultado / Generar Informe</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
