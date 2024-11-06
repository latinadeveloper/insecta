import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { InsectModule } from './modules/insect/insect.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true, // Auto-generates schema for queries and mutations
    }),
    PrismaModule,
    InsectModule,
    // other modules like FamilyModule, SpeciesModule, etc.
  ],
})
export class AppModule {}
