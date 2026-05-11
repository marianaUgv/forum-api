import { DataSource } from 'typeorm';
import { Answers } from './answers.entity';


export const AnswerProviders = [
  {
    provide: 'ANSWER_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Answers),
    inject: ['DATA_SOURCE'],
  },
];

