import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { JwtModule } from "@nestjs/jwt";
import { CustomJwtStrategy } from "./strategies/custom.jwt.strategy";

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || "default_jwt_secret",
      signOptions: { expiresIn: "4h" },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, CustomJwtStrategy],
})
export class AuthModule {}
