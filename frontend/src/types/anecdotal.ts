export enum BehaviorType {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  NEUTRAL = 'NEUTRAL',
}

export enum Status {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  REVIEWED = 'REVIEWED',
}

export interface Anecdotal {
  id: number;
  studentName: string;
  teacherName: string;
  behaviorType: BehaviorType;
  description: string;
  status: Status;
  grade: string;
  subject: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilterInput {
  studentName?: string;
  behaviorType?: BehaviorType;
  status?: Status;
  grade?: string;
  subject?: string;
}
