import { NestFactory } from '@nestjs/core';
import { SeedModule } from './src/seed/seed.module';
import { SeedService } from './src/seed/seed.service';
import { AppModule } from './src/app.module';

async function bootstrap() {
    // We import AppModule to ensure TypeORM is configured
    const app = await NestFactory.createApplicationContext(AppModule);

    const seedService = app.select(SeedModule).get(SeedService, { strict: true });
    await seedService.run();
    await app.close();
}
bootstrap();
