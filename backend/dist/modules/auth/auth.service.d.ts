import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { Queue } from 'bull';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    private readonly config;
    private readonly notificationsQueue;
    private readonly logger;
    constructor(prisma: PrismaService, jwt: JwtService, config: ConfigService, notificationsQueue: Queue);
    register(dto: RegisterDto): unknown;
    validateUser(email: string, password: string): unknown;
    login(user: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: string;
    }): unknown;
    refresh(token: string): unknown;
    logout(userId: string): any;
    sendVerificationEmail(userId: string): any;
    verifyEmail(token: string): unknown;
    forgotPassword(email: string): unknown;
    resetPassword(token: string, newPassword: string): unknown;
    private issueTokens;
}
