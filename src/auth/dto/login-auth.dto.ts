import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginAuthDto {
  @IsNotEmpty() // estos decoradoson de la importación de class-va
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;

}