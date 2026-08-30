import { AuthService } from '../services/auth.service';
import { RegisterDto, LoginDto } from '../dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    /**
     * Register new user
     */
    register(registerDto: RegisterDto): Promise<import("../dto/auth.dto").AuthResponseDto>;
    /**
     * Login user
     */
    login(loginDto: LoginDto): Promise<import("../dto/auth.dto").AuthResponseDto>;
    /**
     * Get current user profile
     */
    getProfile(req: any): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("../entities/user.entity").UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=auth.controller.d.ts.map