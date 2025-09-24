import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { OrdensServicoModule } from './ordens-servico/ordens-servico.module';

@Module({
  imports: [
    // Carrega variáveis de ambiente do .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Conexão com PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'postgres',
      port: parseInt(process.env.DB_PORT ?? '5432', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'senha123',
      database: process.env.DB_NAME || 'logistica_db',
      entities: [__dirname + '/**/*.entity.{ts,js}'],
      synchronize: true, // cuidado: não usar em produção
    }),

    // Módulos da aplicação
    UsersModule,

    AuthModule,

    OrdensServicoModule,
    OrdensServicoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
