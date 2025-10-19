import { Image, ScrollView, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

export default function QTCInfo({ route, navigation }) {
  // 👇 Recuperamos nombre y sexo desde DatosPaciente
  const { nombre, sexo } = route.params;

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 20 }}>
        <Text style={globalStyles.title}>¿Qué es el QTc?</Text>

        {/* Imagen explicativa */}
        <Image
          source={require('../assets/qtc.png')}
          style={{ width: 250, height: 250, marginVertical: 20, resizeMode: 'contain' }}
        />

        <Text style={globalStyles.text}>
          El QT corregido (QTc) es un valor que se obtiene a partir del electrocardiograma (ECG).
          Representa el intervalo QT —el tiempo desde el inicio de la despolarización ventricular (QRS)
          hasta el final de la repolarización (onda T)— ajustado según la frecuencia cardíaca.
        </Text>

        <Text style={globalStyles.text}>
          El QT varía con la velocidad del corazón: cuando late rápido es más corto, y cuando late lento es más largo. 
          El QTc elimina esa variación y permite comparar el intervalo de manera estandarizada, 
          como si el corazón latiera a 60 latidos por minuto.
        </Text>

        <Text style={globalStyles.text}>
          Un QTc fuera de los valores normales puede indicar riesgo de arritmias ventriculares graves,
          como torsades de pointes o fibrilación ventricular, incluso asociadas a muerte súbita.
        </Text>

        <Text style={globalStyles.text}>
          Valores de referencia (aprox.):
          {'\n'}Normal: 400–440 ms
          {'\n'}Límite: Hombres 430–450 ms, Mujeres 451–470 ms
          {'\n'}Prolongado: {'>'}450 ms (H) / {'>'}470 ms (M)
          {'\n'}Corto: {'<'}340 ms
        </Text>

        <TouchableOpacity
          style={globalStyles.button}
          // 👇 Enviamos nombre y sexo a FormulaBazett
          onPress={() => navigation.navigate('FormulaBazett', { nombre, sexo })}
        >
          <Text style={globalStyles.buttonText}>Fórmula</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
