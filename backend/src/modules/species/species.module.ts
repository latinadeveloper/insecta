import { Module } from '@nestjs/common';
import { SpeciesResolver } from './species.resolver';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [SpeciesResolver, PrismaService],
})
export class SpeciesModule {}
