import { InputType, Field } from '@nestjs/graphql';
import { BehaviorType, Status } from '../anecdotal.entity';

@InputType()
export class CreateAnecdotalInput {
  @Field()
  studentName: string;

  @Field()
  teacherName: string;

  @Field(() => BehaviorType)
  behaviorType: BehaviorType;

  @Field()
  description: string;

  @Field(() => Status)
  status: Status;

  @Field()
  grade: string;

  @Field()
  subject: string;

  @Field({ nullable: true })
  location?: string;
}

@InputType()
export class UpdateAnecdotalInput {
  @Field({ nullable: true })
  studentName?: string;

  @Field({ nullable: true })
  teacherName?: string;

  @Field(() => BehaviorType, { nullable: true })
  behaviorType?: BehaviorType;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Status, { nullable: true })
  status?: Status;

  @Field({ nullable: true })
  grade?: string;

  @Field({ nullable: true })
  subject?: string;

  @Field({ nullable: true })
  location?: string;
}

@InputType()
export class FilterAnecdotalInput {
  @Field({ nullable: true })
  studentName?: string;

  @Field(() => BehaviorType, { nullable: true })
  behaviorType?: BehaviorType;

  @Field(() => Status, { nullable: true })
  status?: Status;

  @Field({ nullable: true })
  grade?: string;

  @Field({ nullable: true })
  subject?: string;
}
