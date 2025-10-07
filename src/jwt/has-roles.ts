import { SetMetadata } from "@nestjs/common";
import { jwtRole } from "./jwt-roles";

export const HasRoles=(...roles:jwtRole[])=>SetMetadata('roles',roles)
