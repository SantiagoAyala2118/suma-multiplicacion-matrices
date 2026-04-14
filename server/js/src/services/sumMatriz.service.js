export const sumMatriz = (matrixA, matrixB) => {
  const filasA = matrixA.length;
  const columnasA = matrixA[0].length;

  const filasB = matrixB.length;
  const columnasB = matrixB[0].length;

  if (filasA === filasB && columnasA === columnasB) {
    const res = matrixA.map((row, i) =>
      row.map((value, j) => value + matrixB[i][j]),
    );

    return res;
  } else {
    return null;
  }
};
