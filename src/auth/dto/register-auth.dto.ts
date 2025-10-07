import { IsEmail, isEmail, IsNotEmpty,isNotEmpty, IsNumberString, IsString, isString, MinLength, minLength } from 'class-validator'; 

export class RegisterAuthDto {
    @IsString({ message: 'El nombre debe ser texto' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
    name: string;

    @IsString({ message: 'El apellido debe ser texto' })
    @IsNotEmpty({ message: 'El apellido no puede estar vacío' })
    lastname: string;

    @IsEmail({}, { message: 'El formato del correo no es válido' })
    @IsNotEmpty({ message: 'El correo no puede estar vacío' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'La contraseña no puede estar vacía' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    password: string;

    @IsNumberString({}, { message: 'El teléfono debe contener solo números' })
    @IsNotEmpty({ message: 'El teléfono no puede estar vacío' })
    phone: string;
    rolesIds: any;
}