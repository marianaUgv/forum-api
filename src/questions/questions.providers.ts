import { DataSource } from 'typeorm';
import { Questions } from './question.entity';


export const QuestionProviders = [
  {
    provide: 'QUESTION_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Questions),
    inject: ['DATA_SOURCE'],
  },
];

