import { Module } from '@nestjs/common';
import { FamilyResolver } from './family.resolver';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [FamilyResolver, PrismaService],
})
export class FamilyModule {}
