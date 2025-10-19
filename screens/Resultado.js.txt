import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { generarPDF } from '../utils/pdfUtils'; // 👈 usamos la función PDF

export default function Resultado({ route, navigation }) {
  const { nombre, sexo, qtC_ms, categoria, color } = route.params;

  // Mensaje explicativo según categoría
  let mensaje = '';
  switch (categoria) {
    case 'QTc corto':
      mensaje = 'Valor bajo, revisar posibles causas clínicas.';
      break;
    case 'Normal':
      mensaje = 'QTc dentro de rangos normales.';
      break;
    case 'Borderline':
      mensaje = 'Este valor está en zona de cruce: puede considerarse normal o limítrofe según contexto clínico.';
      break;
    case 'Prolongado':
      mensaje = 'QTc prolongado, evaluar riesgo de arritmias ventriculares.';
      break;
    case 'Clínicamente significativo':
      mensaje = 'QTc muy prolongado, alto riesgo de arritmias graves. Requiere atención médica inmediata.';
      break;
    default:
      mensaje = '';
  }

  // Fecha y hora en formato dd/mm/yyyy hh:mm con zona horaria Asunción
  const obtenerFechaHora = () => {
    const fechaActual = new Date();
    const fecha = fechaActual.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const hora = fechaActual.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'America/Asuncion', // 📌 hora local segura
    });
    return { fecha, hora };
  };

  const { fecha, hora } = obtenerFechaHora();

  // Generar PDF con los datos actuales
  const handlePDF = async () => {
    try {
      await generarPDF({
        nombre,
        sexo,
        fecha,
        hora,
        qtCuad: '-', // 👈 placeholder
        rrCuad: '-', // 👈 placeholder
        qtcMs: qtC_ms,
        clasif: { label: categoria, color, note: mensaje },
      });
    } catch (error) {
      console.error("Error al generar PDF:", error);
      Alert.alert("Error", "No se pudo generar el PDF.");
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ padding: 20, alignItems: 'center' }}>
        
        {/* Encabezado con logo */}
        <View style={{ alignItems: 'center', marginBottom: 10 }}>
          <Image 
            source={require('../assets/bichito.png')} 
            style={{ width: 80, height: 80, marginBottom: 5 }}
            resizeMode="contain"
          />
          <Text style={globalStyles.title}>Informe QTc</Text>
        </View>

        {/* Datos del paciente */}
        <View style={{ marginVertical: 10, alignItems: 'center' }}>
          <Text style={globalStyles.text}>Paciente: {nombre}</Text>
          <Text style={globalStyles.text}>Sexo: {sexo}</Text>
          <Text style={[globalStyles.text, { fontSize: 12, color: '#555' }]}>
            Fecha: {fecha} - Hora: {hora}
          </Text>
        </View>

        {/* Resultado */}
        <View style={{ marginVertical: 20, alignItems: 'center' }}>
          <Text style={[globalStyles.title, { color }]}>{qtC_ms} ms</Text>
          <Text style={[globalStyles.text, { color }]}>{categoria}</Text>
        </View>

        {/* Mensaje explicativo */}
        <Text style={globalStyles.text}>{mensaje}</Text>

        {/* Aviso */}
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 12, textAlign: 'center', color: '#555' }}>
            ⚠ Este cálculo es orientativo y no reemplaza evaluación médica profesional
          </Text>
        </View>

        {/* Botones */}
        <TouchableOpacity 
          style={[globalStyles.button, { marginTop: 30 }]} 
          onPress={handlePDF}
        >
          <Text style={globalStyles.buttonText}>Generar Informe PDF</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[globalStyles.button, { marginTop: 10 }]} 
          onPress={() => navigation.navigate("Portada")}
        >
          <Text style={globalStyles.buttonText}>Nueva Evaluación</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
