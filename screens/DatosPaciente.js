import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

export default function DatosPaciente({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [sexo, setSexo] = useState('Hombre');

  // Función para formatear la fecha en dd/mm/yyyy
  const getFecha = () => {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0'); // enero = 0
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
  };

  // Función para formatear la hora en hh:mm (24h)
  const getHora = () => {
    const ahora = new Date();
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    return `${horas}:${minutos}`;
  };

  const fecha = getFecha();
  const hora = getHora();

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ alignItems:'center' }}>
        <Text style={globalStyles.title}>Datos del Paciente</Text>

        <Text style={globalStyles.text}>Fecha: {fecha}</Text>
        <Text style={globalStyles.text}>Hora: {hora}</Text>

        <Text style={[globalStyles.subtitle, {marginTop:10}]}>Sexo</Text>
        <View style={{ flexDirection: 'row', marginVertical: 6 }}>
          <TouchableOpacity 
            onPress={()=>setSexo('Hombre')} 
            style={{
              marginHorizontal:10, 
              padding:8, 
              borderWidth:1, 
              borderRadius:8, 
              backgroundColor: sexo==='Hombre'? '#2563EB':'#fff'
            }}>
            <Text style={{ color: sexo==='Hombre'? '#fff':'#000' }}>Hombre</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={()=>setSexo('Mujer')} 
            style={{
              marginHorizontal:10, 
              padding:8, 
              borderWidth:1, 
              borderRadius:8, 
              backgroundColor: sexo==='Mujer'? '#2563EB':'#fff'
            }}>
            <Text style={{ color: sexo==='Mujer'? '#fff':'#000' }}>Mujer</Text>
          </TouchableOpacity>
        </View>

        <Text style={globalStyles.subtitle}>Nombre del Paciente</Text>
        <TextInput
          style={{
            borderWidth:1, 
            borderColor:'#0F3D6E', 
            width:'80%', 
            padding:8, 
            borderRadius:8, 
            marginBottom:12
          }}
          placeholder="Ingrese nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => navigation.navigate('QTCInfo', { nombre, sexo })}
        >
          <Text style={globalStyles.buttonText}>QTc</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
