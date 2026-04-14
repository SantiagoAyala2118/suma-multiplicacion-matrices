export const multMatriz = (matrixA, matrixB) => {
  const filasA = matrixA.length;
  const columnasA = matrixA[0].length;

  const filasB = matrixB.length;
  const columnasB = matrixB[0].length;

  const res = [];

  if (columnasA !== filasB) {
    return null;
  }
  for (let i = 0; i < filasA; i++) {
    let fila = [];
    for (let j = 0; j < columnasB; j++) {
      let suma = 0;
      for (let k = 0; k < columnasA; k++) {
        suma += matrixA[i][k] * matrixB[k][j];
      }
      fila.push(suma);
    }
    res.push(fila);
  }
  return res;
};
