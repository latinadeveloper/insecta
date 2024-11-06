import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Species } from '../species/species.model';

@ObjectType()
export class Family {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [Species], { nullable: 'itemsAndList' })
  species?: Species[];
}
