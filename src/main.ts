// import { NestFactory } from "@nestjs/core";
// import { AppModule } from "./app.module";
// import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   // Swagger setup
//   const config = new DocumentBuilder()
//     .setTitle("API")
//     .setDescription("API to get live share prices and movements")
//     .setVersion("1.0")
//     .addBearerAuth()
//     .addSecurityRequirements("bearer")
//     .addTag("shares")
//     .build();

//   const document = SwaggerModule.createDocument(app, config);
//   SwaggerModule.setup("api", app, document); // Swagger UI at http://localh ost:3000/api

//   await app.listen(process.env.PORT ?? 3030);
// }
// bootstrap();

import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import fetch from "node-fetch";

// === Global fetch timeout wrapper (5s timeout) ===
globalThis.fetch = (url, options) =>
  Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Global fetch timeout")), 5000),
    ),
  ]) as any;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle("API")
    .setDescription("API to get live share prices and movements")
    .setVersion("1.0")
    .addBearerAuth()
    .addSecurityRequirements("bearer")
    .addTag("shares")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api", app, document); // Swagger UI at http://localhost:3000/api

  await app.listen(process.env.PORT ?? 3030);
}
bootstrap();
