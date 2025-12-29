import { DataSource } from 'typeorm';
import { Anecdotal, BehaviorType, Status } from '../anecdotals/anecdotal.entity';
import { databaseConfig } from './database.config';

const sampleData = [
  {
    studentName: 'Emma Johnson',
    teacherName: 'Ms. Sarah Williams',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Emma demonstrated excellent leadership during the group project. She helped struggling classmates and kept everyone on task.',
    status: Status.SUBMITTED,
    grade: '8th',
    subject: 'Science',
    location: 'Room 203',
  },
  {
    studentName: 'Liam Chen',
    teacherName: 'Mr. Robert Davis',
    behaviorType: BehaviorType.NEGATIVE,
    description: 'Liam was disruptive during class discussion, making off-topic comments and distracting other students.',
    status: Status.REVIEWED,
    grade: '7th',
    subject: 'Math',
    location: 'Room 105',
  },
  {
    studentName: 'Sophia Martinez',
    teacherName: 'Ms. Jennifer Lee',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Sophia volunteered to help organize the class library and stayed after school to complete the task.',
    status: Status.SUBMITTED,
    grade: '6th',
    subject: 'English',
    location: 'Library',
  },
  {
    studentName: 'Noah Anderson',
    teacherName: 'Mr. Michael Brown',
    behaviorType: BehaviorType.NEUTRAL,
    description: 'Noah participated in class but seemed distracted. May need to check in about what\'s going on.',
    status: Status.DRAFT,
    grade: '8th',
    subject: 'History',
    location: 'Room 301',
  },
  {
    studentName: 'Olivia Taylor',
    teacherName: 'Ms. Sarah Williams',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Olivia showed remarkable improvement in her lab technique and helped others set up their experiments safely.',
    status: Status.SUBMITTED,
    grade: '8th',
    subject: 'Science',
    location: 'Lab A',
  },
  {
    studentName: 'Ethan Wilson',
    teacherName: 'Mr. Robert Davis',
    behaviorType: BehaviorType.NEGATIVE,
    description: 'Ethan was caught using his phone during the exam. Phone was confiscated and parent contact is needed.',
    status: Status.SUBMITTED,
    grade: '7th',
    subject: 'Math',
    location: 'Room 105',
  },
  {
    studentName: 'Ava Garcia',
    teacherName: 'Ms. Jennifer Lee',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Ava wrote an exceptional essay on "To Kill a Mockingbird" showing deep understanding of themes.',
    status: Status.REVIEWED,
    grade: '9th',
    subject: 'English',
    location: 'Room 210',
  },
  {
    studentName: 'Mason Rodriguez',
    teacherName: 'Mr. Michael Brown',
    behaviorType: BehaviorType.NEUTRAL,
    description: 'Mason completed all assignments on time but doesn\'t participate much in class discussions.',
    status: Status.DRAFT,
    grade: '7th',
    subject: 'History',
    location: 'Room 301',
  },
  {
    studentName: 'Isabella White',
    teacherName: 'Ms. Emily Thompson',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Isabella created an outstanding art project and volunteered to help set up the school art show.',
    status: Status.SUBMITTED,
    grade: '6th',
    subject: 'Art',
    location: 'Art Studio',
  },
  {
    studentName: 'Lucas Harris',
    teacherName: 'Mr. David Martinez',
    behaviorType: BehaviorType.NEGATIVE,
    description: 'Lucas showed poor sportsmanship during PE, arguing with the referee and not following game rules.',
    status: Status.SUBMITTED,
    grade: '8th',
    subject: 'Physical Education',
    location: 'Gymnasium',
  },
  {
    studentName: 'Mia Clark',
    teacherName: 'Ms. Sarah Williams',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Mia asked thoughtful questions during the lesson and showed genuine curiosity about the solar system.',
    status: Status.DRAFT,
    grade: '7th',
    subject: 'Science',
    location: 'Room 203',
  },
  {
    studentName: 'James Lewis',
    teacherName: 'Mr. Robert Davis',
    behaviorType: BehaviorType.NEUTRAL,
    description: 'James is improving in math but still struggles with word problems. Recommended for tutoring.',
    status: Status.REVIEWED,
    grade: '6th',
    subject: 'Math',
    location: 'Room 105',
  },
  {
    studentName: 'Charlotte Walker',
    teacherName: 'Ms. Jennifer Lee',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Charlotte consistently participates in class discussions with insightful comments and shows empathy for different perspectives.',
    status: Status.SUBMITTED,
    grade: '9th',
    subject: 'English',
    location: 'Room 210',
  },
  {
    studentName: 'Benjamin Hall',
    teacherName: 'Mr. Michael Brown',
    behaviorType: BehaviorType.NEGATIVE,
    description: 'Benjamin was late to class three times this week without valid excuses. Need to discuss punctuality.',
    status: Status.DRAFT,
    grade: '8th',
    subject: 'History',
    location: 'Room 301',
  },
  {
    studentName: 'Amelia Young',
    teacherName: 'Ms. Emily Thompson',
    behaviorType: BehaviorType.POSITIVE,
    description: 'Amelia demonstrated exceptional creativity and attention to detail in her sculpture project.',
    status: Status.REVIEWED,
    grade: '7th',
    subject: 'Art',
    location: 'Art Studio',
  },
];

async function seed() {
  const dataSource = new DataSource({
    ...databaseConfig,
    type: 'mysql',
  } as any);

  try {
    await dataSource.initialize();
    console.log('Database connection established');

    const anecdotalRepository = dataSource.getRepository(Anecdotal);

    // Clear existing data
    await anecdotalRepository.clear();
    console.log('Cleared existing anecdotals');

    // Insert sample data
    for (const data of sampleData) {
      const anecdotal = anecdotalRepository.create(data);
      await anecdotalRepository.save(anecdotal);
    }

    console.log(`Successfully seeded ${sampleData.length} anecdotal records`);
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await dataSource.destroy();
  }
}

seed();
