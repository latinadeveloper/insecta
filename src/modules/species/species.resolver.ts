import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Species } from './species.model';
import { PrismaService } from '../../prisma/prisma.service';

@Resolver(() => Species)
export class SpeciesResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => [Species])
  async speciesList() {
    return this.prisma.species.findMany({ include: { family: true } });
  }

  @Mutation(() => Species)
  async createSpecies(
    @Args('name') name: string,
    @Args('family_id', { type: () => Int }) family_id: number,
    @Args('description', { nullable: true }) description?: string,
  ) {
    return this.prisma.species.create({
      data: {
        name,
        family_id,
        description,
      },
    });
  }
}
