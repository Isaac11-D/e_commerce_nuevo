export class CreateUserDto {
    // DTO = data transfer object :clase la cual contiene información
  name: string;
  lastname: string;
  email: string;
  phone: string;
  password: string;
  image?: string;
  notification_token?: string;
}
