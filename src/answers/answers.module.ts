import { Module } from '@nestjs/common';
import { AnswerProviders } from './answers.providers';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [
    ...AnswerProviders
  ]
})
export class AnswersModule {}
