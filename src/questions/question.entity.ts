import { User } from "src/user/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Questions {
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    title!: string

    @Column()
    body!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
    
    @ManyToOne(() => User, (user) => user.questions)
    user!: User;
}