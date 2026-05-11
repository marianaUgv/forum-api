import {IsEmail, IsNotEmpty, IsString, MinLength} from 'class-validator'

export class CreateUserDto {
    @IsString({ message: 'O nome deve ser uma string.' })
    @IsNotEmpty({ message: 'O nome não pode estar vazio.' })
    name: string;

    @IsEmail({}, { message: 'Forneça um endereço de e-mail válido.' })
    @IsNotEmpty({ message: 'O e-mail não pode estar vazio.' })
    email: string;

    @IsString()
    @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres.' })
    password: string;
}