import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Family } from '../family/family.model';

@ObjectType()
export class Species {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Family)
  family: Family;
}
