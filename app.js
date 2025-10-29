import express from "express";
const app = express();
const PORT = 3000; 
import clientes from "./routes/clientes.js";
import empleados from "./routes/empleados.js";
import mascotas from "./routes/mascotas.js";

app.use("/clientes", clientes);
app.use("/empleados", empleados);
app.use("/mascotas", mascotas);


app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    console.log(`http://127.0.0.1:${PORT}`);
    console.log(`http://[::]:${PORT}`);
})