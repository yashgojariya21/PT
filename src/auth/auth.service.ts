import { BadRequestException, Injectable } from "@nestjs/common";
import { isEmailExists } from "src/helper/isEmailExist";
import { PrismaService } from "src/prisma/prisma.service";
import { QueryAuthDto } from "./dto/query-auth.dto";
import { LoginAuthDto } from "./dto/login-auth.dto";
import { PASSWORD } from "src/helper/password";
import { JwtService } from "@nestjs/jwt";
import { UserLoginDto } from "./dto/user-login-auth.dto";
import { CreateAuthDto } from "./dto/create-auth.dto";

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto;

    const user = await this.prisma.user.findUnique({
      where: { email, isActive: true },
    });
    if (!user) {
      throw new BadRequestException("Email or password invalid");
    }
    const pass = PASSWORD.DEFAULT_PASSWORD;

    const isMatch = password === pass;
    if (!isMatch) {
      throw new BadRequestException("Email or password invalid");
    }

    const payload = {
      sub: user.id,
      name: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role ?? "super admin",
    };

    const IsToken = this.jwtService.sign(payload);

    const decoded = this.jwtService.decode(IsToken) as { exp?: number };
    const expiresIn = decoded?.exp
      ? decoded.exp - Math.floor(Date.now() / 1000)
      : null;

    return {
      token: IsToken,
      ExpireIn: expiresIn,
      user: user,
    };
  }

  async registration(createAuthDto: CreateAuthDto) {
    const { fullName, phoneCode, phone, role } = createAuthDto;

    let email = createAuthDto.email?.trim();
    email = email.toLowerCase();

    if (await isEmailExists(email)) {
      throw new BadRequestException("this email are already registered");
    }

    const user = await this.prisma.user.create({
      data: {
        fullName: fullName,
        phoneCode,
        phone,
        email,
        role,
      },
    });
    return user;
  }

  async findAll(queryAuthDto: QueryAuthDto) {
    const [getData, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where: queryAuthDto,
      }),
      this.prisma.user.count({ where: queryAuthDto }),
    ]);
    return { total, data: getData };
  }

  async validateUser(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user) {
      return { user };
    }
    const login = await this.prisma.login.findUnique({ where: { email } });
    if (login) {
      return { login };
    }
    return null;
  }

  async userRegistration(userLoginDto: UserLoginDto) {
    const { firstName, middleName, lastName, phoneCode, phone } = userLoginDto;

    let email = userLoginDto.email?.trim();
    email = email.toLowerCase();

    if (await isEmailExists(email)) {
      throw new BadRequestException("this email are already registered");
    }

    const fullName = middleName
      ? firstName + " " + middleName + " " + lastName
      : firstName + " " + lastName;

    const user = await this.prisma.login.create({
      data: {
        firstName,
        middleName,
        lastName,
        fullName: fullName,
        phoneCode,
        phone,
        email,
        role: "user",
      },
    });
    return user;
  }

  async userLogin(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto;

    const login = await this.prisma.login.findUnique({
      where: { email },
    });

    if (!login) {
      throw new BadRequestException("Email or password invalid");
    }

    await this.prisma.login.update({
      where: { id: login.id },
      data: { isActive: true },
    });

    const pass = PASSWORD.DEFAULT_PASSWORD;

    const isMatch = password === pass;
    if (!isMatch) {
      throw new BadRequestException("Email or password invalid");
    }

    const payload = {
      sub: login.id,
      name: login.fullName,
      email: login.email,
      phone: login.phone,
      role: login.role,
    };

    const IsToken = this.jwtService.sign(payload);

    const decoded = this.jwtService.decode(IsToken) as { exp?: number };
    const expiresIn = decoded?.exp
      ? decoded.exp - Math.floor(Date.now() / 1000)
      : null;

    return {
      token: IsToken,
      ExpireIn: expiresIn,
      user: login,
    };
  }
}
