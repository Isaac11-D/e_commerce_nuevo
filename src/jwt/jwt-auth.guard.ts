import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
// Se asegura que la clase 'JwtAuthGuard' es exportada
export class JwtAuthGuard extends AuthGuard('jwt') {}