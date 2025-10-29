import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class MultiAuthGuard {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      return (await new (AuthGuard("jwt"))().canActivate(context)) as boolean;
    } catch (error) {
      try {
        const abc = (await new (AuthGuard("custom-jwt"))().canActivate(
          context,
        )) as boolean;
        return abc;
      } catch (err) {
        throw new UnauthorizedException("Session was expired please login");
      }
    }
  }
}
