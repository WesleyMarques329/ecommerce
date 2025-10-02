import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { join } from "path";
import * as express from "express";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilita CORS (importante para frontend acessar)
  app.enableCors();

  // ✅ Servir a pasta "uploads" de forma pública
  app.use("/uploads", express.static(join(__dirname, "..", "uploads")));

  await app.listen(4000);
  console.log("🚀 Backend rodando em http://localhost:4000");
  console.log("📂 Arquivos disponíveis em http://localhost:4000/uploads/");
}
bootstrap();
