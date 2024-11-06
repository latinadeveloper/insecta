import { Resolver, Query, Mutation, Args, Float } from '@nestjs/graphql';
import { Location } from './location.model';
import { PrismaService } from '../../prisma/prisma.service';

@Resolver(() => Location)
export class LocationResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => [Location])
  async locations() {
    return this.prisma.location.findMany();
  }

  @Mutation(() => Location)
  async createLocation(
    @Args('latitude', { type: () => Float }) latitude: number,
    @Args('longitude', { type: () => Float }) longitude: number,
    @Args('description', { nullable: true }) description?: string,
  ) {
    return this.prisma.location.create({
      data: {
        latitude,
        longitude,
        description,
      },
    });
  }
}
