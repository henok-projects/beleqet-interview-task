import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, RefreshDto, VerifyEmailDto, ForgotPasswordDto, ResetPasswordDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): unknown;
    login(dto: LoginDto): unknown;
    refresh(dto: RefreshDto): unknown;
    logout(req: Express.Request & {
        user: {
            userId: string;
        };
    }): any;
    me(req: Express.Request & {
        user: {
            userId: string;
            email: string;
            role: string;
        };
    }): any;
    verifyEmail(dto: VerifyEmailDto): unknown;
    forgotPassword(dto: ForgotPasswordDto): unknown;
    resetPassword(dto: ResetPasswordDto): unknown;
}
