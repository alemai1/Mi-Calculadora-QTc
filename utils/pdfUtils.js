import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import Toast from 'react-native-toast-message';

export const generarPDF = async ({ nombre, sexo, fecha, hora, qtCuad, rrCuad, qtcMs, clasif }) => {
  try {
    let logoBase64 = '';

    // Cargar y convertir logo a Base64 si existe
    try {
      const asset = Asset.fromModule(require('../assets/bichito.png'));
      await asset.downloadAsync();
      const fileUri = Platform.OS === 'android' ? asset.localUri : asset.uri;
      const base64 = await FileSystem.readAsStringAsync(fileUri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      logoBase64 = `data:image/png;base64,${base64}`;
    } catch (e) {
      console.log('Logo no cargado, se generará PDF sin logo:', e);
    }

    // Construir HTML del informe
    const html = `
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f5f5f5;
              padding: 20px;
            }
            .container {
              max-width: 600px;
              margin: auto;
              background-color: #fff;
              padding: 30px;
              border-radius: 10px;
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }
            .logo {
              display: block;
              margin: 0 auto 20px auto;
              width: 100px;
              height: 100px;
            }
            h1 {
              color: #0F3D6E;
              text-align: center;
              margin-bottom: 20px;
            }
            h2 {
              color: ${clasif?.color || '#000'};
              text-align: center;
              margin-top: 10px;
            }
            .info p {
              margin: 5px 0;
              font-size: 16px;
            }
            hr {
              border: none;
              border-top: 2px solid #eee;
              margin: 20px 0;
            }
            .note {
              font-size: 14px;
              color: #555;
              margin-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            ${logoBase64 ? `<img src="${logoBase64}" class="logo" />` : ''}
            <h1>Informe QTc</h1>
            <div class="info">
              <p><strong>Paciente:</strong> ${nombre}</p>
              <p><strong>Sexo:</strong> ${sexo}</p>
              <p><strong>Fecha:</strong> ${fecha}</p>
              <p><strong>Hora:</strong> ${hora}</p>
              <p><strong>Intervalo QT:</strong> ${qtCuad} cuadraditos</p>
              <p><strong>Intervalo RR:</strong> ${rrCuad} cuadraditos</p>
            </div>
            <hr/>
            <h2>QTc: ${qtcMs} ms</h2>
            <p><strong>Clasificación:</strong> ${clasif?.label || 'N/A'}</p>
            ${clasif?.note ? `<p class="note">Nota: ${clasif.note}</p>` : ''}
          </div>
        </body>
      </html>
    `;

    // Generar PDF temporalmente
    const { uri } = await Print.printToFileAsync({ html });
    console.log("PDF generado en:", uri);

    // Guardar PDF en Descargas en Android (con precaución de permisos)
    if (Platform.OS === 'android') {
      try {
        const baseDir = FileSystem.downloadsDirectory || FileSystem.documentDirectory;
        const downloadPath = `${baseDir}Informe_QTc_${Date.now()}.pdf`;
        await FileSystem.copyAsync({ from: uri, to: downloadPath });
        Toast.show({
          type: 'success',
          text1: 'PDF guardado 📄',
          text2: FileSystem.downloadsDirectory
            ? 'Se guardó en la carpeta Descargas.'
            : 'Se guardó en la carpeta interna de la app.',
        });
      } catch (e) {
        console.log("No se pudo guardar en Descargas:", e);
        Toast.show({
          type: 'error',
          text1: 'Error al guardar',
          text2: 'No se pudo guardar en el dispositivo.',
        });
      }
    }

    // Compartir PDF si la función está disponible
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    } else {
      Toast.show({
        type: 'info',
        text1: 'PDF generado',
        text2: `Ubicación: ${uri}`,
      });
    }
  } catch (error) {
    console.error("Error generando PDF:", error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'No se pudo generar el PDF.',
    });
  }
};
