import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });

  await app.listen(3001);
  const logger = new Logger('NestApp');
  logger.log(`🚀 App rodando em: ${await app.getUrl()}`);

  // Se for Express, imprime rotas
  const server: any = app.getHttpAdapter();
  if (server instanceof ExpressAdapter) {
    const router = server.getInstance()._router;
    if (router?.stack) {
      const routes = router.stack
        .filter((layer) => layer.route)
        .map((layer) => {
          const path = layer.route.path;
          const method = Object.keys(layer.route.methods)[0].toUpperCase();
          return `${method} ${path}`;
        });
      logger.log('Rotas registradas:\n' + routes.join('\n'));
    }
  }
}
bootstrap();
