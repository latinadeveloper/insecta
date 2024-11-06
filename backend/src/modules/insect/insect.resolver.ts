import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Insect } from './insect.model';
// import { Location } from '../location/location.model';
import { PrismaService } from '../../prisma/prisma.service';

@Resolver(() => Insect)
export class InsectResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => [Insect])
  async insects() {
    return this.prisma.insect.findMany({
      include: {
        species: { include: { family: true } },
        location: true,
      },
    });
  }

  // locations for D3 visualization
  // @Query(() => [Location])
  // async locations() {
  //   return this.prisma.location.findMany({
  //     select: {
  //       id: true,
  //       latitude: true,
  //       longitude: true,
  //       description: true,
  //     },
  //   });
  // }

  @Mutation(() => Insect)
  async createInsect(
    @Args('species_id', { type: () => Int }) species_id: number,
    @Args('collection_id', { type: () => Int }) collection_id: number,
    @Args('location_id', { type: () => Int }) location_id: number,
    @Args('collected_at') collected_at: Date,
    @Args('nickname', { nullable: true }) nickname?: string,
  ) {
    return this.prisma.insect.create({
      data: {
        species_id,
        collection_id,
        location_id,
        collected_at,
        nickname,
      },
    });
  }
}
