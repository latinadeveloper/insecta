import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Family } from './family.model';
import { PrismaService } from '../../prisma/prisma.service';

@Resolver(() => Family)
export class FamilyResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => [Family])
  async families() {
    return this.prisma.family.findMany({ include: { species: true } });
  }

  @Mutation(() => Family)
  async createFamily(
    @Args('name') name: string,
    @Args('description', { nullable: true }) description?: string,
  ) {
    return this.prisma.family.create({
      data: {
        name,
        description,
      },
    });
  }
}
