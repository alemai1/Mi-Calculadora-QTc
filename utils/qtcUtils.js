// utils/qtcUtils.js

export function calcularQTc(qtCuad, rrCuad) {
  const qtSeg = qtCuad * 0.04;
  const rrSeg = rrCuad * 0.04;
  const qtcSeg = qtSeg / Math.sqrt(rrSeg);
  const qtcMs = Math.round(qtcSeg * 1000);
  return qtcMs;
}

export function clasificarQTc(sexo, qtcMs) {
  let result = { label: '', color: '#000', note: '' };

  if (sexo === 'Hombre') {
    if (qtcMs <= 340) { result.label = 'QTc corto'; result.color = '#2563EB'; }
    else if (qtcMs >= 350 && qtcMs <= 450) { result.label = 'Normal'; result.color = '#16A34A'; }
    else if (qtcMs >= 440 && qtcMs <= 470) { 
      result.label = 'Borderline'; result.color = '#F59E0B'; 
      result.note = 'Este valor se encuentra en una zona de cruce: puede interpretarse como normal o limítrofe según el contexto clínico';
    }
    else if (qtcMs > 450 && qtcMs <= 500) { result.label = 'Prolongado'; result.color = '#DC2626'; }
    else if (qtcMs > 500) { result.label = 'Clínicamente significativo'; result.color = '#7F1D1D'; }
  } else if (sexo === 'Mujer') {
    if (qtcMs <= 340) { result.label = 'QTc corto'; result.color = '#2563EB'; }
    else if (qtcMs >= 360 && qtcMs <= 460) { result.label = 'Normal'; result.color = '#16A34A'; }
    else if (qtcMs >= 450 && qtcMs <= 470) { 
      result.label = 'Borderline'; result.color = '#F59E0B';
      result.note = 'Este valor se encuentra en una zona de cruce: puede interpretarse como normal o limítrofe según el contexto clínico';
    }
    else if (qtcMs > 470 && qtcMs <= 500) { result.label = 'Prolongado'; result.color = '#DC2626'; }
    else if (qtcMs > 500) { result.label = 'Clínicamente significativo'; result.color = '#7F1D1D'; }
  }

  return result;
}
