import { Controller, Get, Post, Body, Query, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ApiTags, ApiConsumes } from "@nestjs/swagger";
import { QueryAuthDto } from "./dto/query-auth.dto";
import { LoginAuthDto } from "./dto/login-auth.dto";
import { MultiAuthGuard } from "./guards/multi-auth.guard";
import { UserLoginDto } from "./dto/user-login-auth.dto";
import { CreateAuthDto } from "./dto/create-auth.dto";

@Controller("auth")
@ApiTags("Auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.login(loginAuthDto);
  }

  @Post("register")
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.registration(createAuthDto);
  }

  @UseGuards(MultiAuthGuard)
  @Get("get-auth")
  findAll(@Query() queryAuthDto: QueryAuthDto) {
    return this.authService.findAll(queryAuthDto);
  }

  @Post("user/register")
  usercreate(@Body() userLoginDto: UserLoginDto) {
    return this.authService.userRegistration(userLoginDto);
  }

  @Post("user/login")
  userLogin(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.userLogin(loginAuthDto);
  }
}
