import cuentas from "../data/cuentas.js";
import { parseBalance } from "./balanceParser.js";

export const getCuentas = (req, res) => {
  try {
    const { id, client, gender } = req.query;

    // Endpoint con filtros
    if (id || client || gender) {
      let results = [];
      let found = false;

      if (id) {
        // Busqueda por ID de cliente
        const account = cuentas.find((c) => c.id === id);
        if (account) {
          return res.status(200).json({
            found: true,
            account: account,
          });
        }
      } else if (client) {
        // Búsqueda por Cliente
        // Para una búsqueda más real, usaríamos filter y buscaríamos con .includes()
        const cliente = client.toLowerCase();
        results = cuentas.filter((c) =>
          c.client.toLowerCase().includes(cliente)
        );
      } else if (gender) {
        // Busqueda por genero
        const genero = gender.toLowerCase();
        results = cuentas.filter(
          (c) => c.gender.toLowerCase() === genero
        );
      }

      found = results.length > 0;
      // Se corrigio el error de ortografia en varias ocasiones (finded -> found)
      // Si no se encuentra nada
      if (!found) {
        return res.status(404).json({ found: false });
      }

      // Si se encuentra solo 1 resultado
      if (results.length === 1) {
        return res.status(200).json({
          found: true,
          account: results[0],
        });
      }

      // Si se encuentran varios resultados
      return res.status(200).json({
        found: true,
        data: results,
      });
    }

    // Endpoint sin filtros
    res.status(200).json({
      count: cuentas.length,
      data: cuentas,
    });
  } catch (error) {
    console.error("Error en getCuentas:", error.message);
    res.status(500).json({ message: "Error del servidor" });
  }
};

export const getCuentaById = (req, res) => {
  try {
    const { id } = req.params;
    const cuenta = cuentas.find((c) => c.id === id); // Se filtra por ID

    // Se corrigio el error de ortografia en varias ocasiones (finded -> found)
    if (!cuenta) {
      return res.status(404).json({
        found: false,
        account: null,
      });
    }

    res.status(200).json({
      found: true,
      account: cuenta,
    });
  } catch (error) {
    console.error("Error en getCuentaById:", error.message);
    res.status(500).json({ message: "Error del servidor" });
  }
};

export const getCuentasBalance = (req,res) => {
  try {
    const cuentasActivas = cuentas.filter((c) => c.isActive === true); // Se filtra por activo
    
    if (cuentasActivas.length === 0) {
      return res.status(200).json({
        status: false,
        accountBalance: 0
      });
    }

    // Se suman todos los balances
    const balanceTotal = cuentasActivas.reduce((sum, cuenta) => {
      return sum + parseBalance(cuenta.balance);
    }, 0);

    res.status(200).json({
      status: true,
      accountBalance: parseFloat(balanceTotal.toFixed(2)),
    });
  } catch (error) {
    console.error("Error en getCuentasBalance:", error.message);
    res.status(500).json({ message: "Error del servidor" });
  }
};