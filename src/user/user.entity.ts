import { Answers } from "src/answers/answers.entity"
import { Questions } from "src/questions/question.entity"
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm"

@Entity()
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column()
    email!: string

    @Column()
    name!: string

    @Column()
    password!: string

    @CreateDateColumn()
    createdAt!: Date
    
    @UpdateDateColumn()
    updatedAt!: Date

    @OneToMany(() => Questions, (question) => question.user)
    questions!: Questions[];

    @OneToMany(() => Answers, (answers) => answers.user)
    answers!: Answers[];
}