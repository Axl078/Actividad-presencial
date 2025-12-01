import app  from './app.js';
import "dotenv/config.js";

app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
});