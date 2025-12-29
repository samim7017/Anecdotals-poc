import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

export enum BehaviorType {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  NEUTRAL = 'NEUTRAL'
}

export enum Status {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  REVIEWED = 'REVIEWED'
}

registerEnumType(BehaviorType, {
  name: 'BehaviorType',
});

registerEnumType(Status, {
  name: 'Status',
});

@ObjectType()
@Entity('anecdotals')
export class Anecdotal {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  studentName: string;

  @Field()
  @Column()
  teacherName: string;

  @Field(() => BehaviorType)
  @Column({
    type: 'enum',
    enum: BehaviorType,
    default: BehaviorType.NEUTRAL
  })
  behaviorType: BehaviorType;

  @Field()
  @Column('text')
  description: string;

  @Field(() => Status)
  @Column({
    type: 'enum',
    enum: Status,
    default: Status.DRAFT
  })
  status: Status;

  @Field()
  @Column()
  grade: string;

  @Field()
  @Column()
  subject: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  location: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}
