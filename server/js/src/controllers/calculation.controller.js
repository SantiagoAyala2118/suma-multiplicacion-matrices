import { sumMatriz } from "../services/sumMatriz.service.js";
import { multMatriz } from "../services/multMatriz.service.js";

export const calcularMatriz = async (req, res) => {
  try {
    const { matrixA, matrixB, operation } = req.body;
    const matrizResultante =
      operation === "sum"
        ? sumMatriz(matrixA, matrixB)
        : multMatriz(matrixA, matrixB);

    if (matrizResultante) {
      return res.status(200).json({
        ok: true,
        data: matrizResultante,
      });
    } else {
      return res.status(400).json({
        ok: false,
        msg: "Hubo un problema sumando o multiplicando las matrices",
      });
    }
  } catch (err) {
    console.error("Error sumando las matrices", err);
    return res.status(500).json({
      ok: false,
      msg: "Error sumando las matrices",
    });
  }
};
