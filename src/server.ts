import express, { Request, Response, NextFunction } from "express";
import { routes } from "./routes";
import { errorHandling } from "./middleware/error-handling";

const app = express();
const PORT = 3333;

// Middleware para interpretar JSON
app.use(express.json());
app.use(routes)
app.use(errorHandling)

// Rota simples GET
app.get("/", (request: Request, response: Response, next: NextFunction) => {
  response.send("Servidor Express funcionando!");
});

// Rota POST para exemplo
app.post("/dados", (request: Request, response: Response) => {
  const body = request.body;
  response.json({ recebido: body });
});



// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em ${PORT}`);
});