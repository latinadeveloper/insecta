import { Module } from '@nestjs/common';
import { InsectResolver } from './insect.resolver';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [InsectResolver, PrismaService],
})
export class InsectModule {}
