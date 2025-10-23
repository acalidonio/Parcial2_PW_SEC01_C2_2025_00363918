import express from "express";
import { getCuentasBalance, getCuentaById, getCuentas } from "./controlador.js";

const router = express.Router();

// Se determinan las rutas
router.get("/cuentasBalance", getCuentasBalance);
router.get("/cuenta/:id", getCuentaById);
router.get("/cuentas", getCuentas);

export default router;
