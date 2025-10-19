import { Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

export default function Portada({ navigation }) {
  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={{ alignItems: 'center', marginTop: 60 }}>
        <Text style={globalStyles.title}>QTc Bazett Calc</Text>

        {/* Imagen debajo del nombre */}
        <Image
          source={require('../assets/portada.png')}
          style={{ width: 200, height: 200, marginVertical: 20, resizeMode: 'contain' }}
        />

        <Text style={{ textAlign:'center', marginBottom: 20, color:'#000', fontSize:16 }}>
          Calculadora de QT corregido con fórmula de Bazett (adultos)
        </Text>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => navigation.navigate('DatosPaciente')}
        >
          <Text style={globalStyles.buttonText}>Iniciar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
