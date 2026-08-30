import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { RegisterDto, LoginDto, AuthResponseDto } from '../dto/auth.dto';
export declare class AuthService {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: Repository<User>, jwtService: JwtService);
    /**
     * Register a new user
     */
    register(registerDto: RegisterDto): Promise<AuthResponseDto>;
    /**
     * Login user
     */
    login(loginDto: LoginDto): Promise<AuthResponseDto>;
    /**
     * Validate JWT token
     */
    validateToken(token: string): Promise<any>;
    /**
     * Generate JWT token
     */
    private generateToken;
    /**
     * Get user by ID
     */
    getUserById(id: string): Promise<User | null>;
}
//# sourceMappingURL=auth.service.d.ts.map