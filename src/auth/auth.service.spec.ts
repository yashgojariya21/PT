import { Test, TestingModule } from "@nestjs/testing";
import { AuthService } from "./auth.service";
import { PrismaService } from "../prisma/prisma.service";
import { JwtService } from "@nestjs/jwt";
import { BadRequestException } from "@nestjs/common";

describe("AuthService", () => {
  let service: AuthService;
  let prismaService: PrismaService;
  let jwtService: JwtService;

  const mockPrismaService = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
    },
    login: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn(),
    decode: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("login", () => {
    it("should login successfully", async () => {
      const mockUser = { id: "1", email: "test@test.com", fullName: "Test User", phone: "123", role: "admin" };
      const mockToken = "mock-token";
      
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue(mockToken);
      mockJwtService.decode.mockReturnValue({ exp: Math.floor(Date.now() / 1000) + 3600 });

      const result = await service.login({ email: "test@test.com", password: process.env.DEFAULT_PASSWORD });
      
      expect(result.token).toBe(mockToken);
      expect(result.user).toBe(mockUser);
    });

    it("should throw error for invalid user", async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);
      
      await expect(service.login({ email: "invalid@test.com", password: "wrong" }))
        .rejects.toThrow(BadRequestException);
    });
  });

  describe("registration", () => {
    it("should register user successfully", async () => {
      const mockUser = { id: "1", fullName: "Test User", email: "test@test.com" };
      
      jest.doMock("../helper/isEmailExist", () => ({ isEmailExists: jest.fn().mockResolvedValue(false) }));
      mockPrismaService.user.create.mockResolvedValue(mockUser);

      const result = await service.registration({
        fullName: "Test User",
        email: "test@test.com",
        phoneCode: "+1",
        phone: "123456789",
        role: "user"
      });
      
      expect(result).toBe(mockUser);
    });
  });
});
