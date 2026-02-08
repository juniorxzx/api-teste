import { Module } from '@nestjs/common';
import { PetShopService } from './pet-shop.service';
import { PetShopController } from './pet-shop.controller';
import { PrismaModule } from 'src/infra/prisma/prisma.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [PrismaModule, HttpModule],
  controllers: [PetShopController],
  providers: [PetShopService],
})
export class PetShopModule {}
