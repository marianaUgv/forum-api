import { Module } from '@nestjs/common';
import { QuestionProviders } from './questions.providers';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [
    ...QuestionProviders
  ]
})
export class QuestionsModule {}
