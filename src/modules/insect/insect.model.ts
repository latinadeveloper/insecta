import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Species } from '../species/species.model';
import { Family } from '../family/family.model';
import { Location } from '../location/location.model';

@ObjectType()
export class Insect {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  species_id: number;

  @Field(() => Int)
  collection_id: number;

  @Field(() => Int)
  location_id: number;

  @Field()
  collected_at: Date;

  @Field(() => Species)
  species: Species;

  @Field(() => Family)
  family: Family;

  @Field(() => Location)
  location: Location;

  @Field({ nullable: true })
  nickname?: string;
}
