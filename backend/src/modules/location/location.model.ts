import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class Location {
  @Field(() => Int)
  id: number;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field({ nullable: true })
  description?: string;
}
