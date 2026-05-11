import { Questions } from "src/questions/question.entity";
import { User } from "src/user/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Answers {
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    body!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date

    @ManyToOne(() => User, (user) => user.questions)
    user!: User;

    @ManyToOne(() => Questions, (question) => question.user)
    questions!: Questions[];
}