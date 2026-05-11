import { Inject, Injectable } from '@nestjs/common';
import { DeepPartial, Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './schemas/create-user.dto';
import { DeleteResult } from 'typeorm/browser';
import { UpdateResult } from 'typeorm/browser';
import { UpdateUserDto } from './schemas/update-user.dto';

@Injectable()
export class UserService {

    constructor(
        @Inject('USER_REPOSITORY')
        private readonly userRepository: Repository<User>,
    ){}

    async findAll (): Promise<User[]> {
        return this.userRepository.find()
    }
    
    async createUser (data: CreateUserDto ): Promise<User> {
        const newUser = this.userRepository.create(data);
        return this.userRepository.save(newUser);
    }

    async updateUser (data: UpdateUserDto, id:string): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if(user){
             this.userRepository.merge(user, data);
            return this.userRepository.save(user);
        }
       return "esquecii"
    }

    async findUserbyId(id:string):Promise<User[]>{
        return this.userRepository.find({
            where: {
                id
            }
        })
    }
    async deleteUser(id:string):Promise<DeleteResult>{
        return this.userRepository.delete(id)
    }
}

