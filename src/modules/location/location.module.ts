import { Module } from '@nestjs/common';
import { LocationResolver } from './location.resolver';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  providers: [LocationResolver, PrismaService],
})
export class LocationModule {}
