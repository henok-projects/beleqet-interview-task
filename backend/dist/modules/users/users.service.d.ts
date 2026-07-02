import { PrismaService } from '../../prisma/prisma.service';
import { UpdateUserDto, CreateCompanyDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): unknown;
    update(id: string, dto: UpdateUserDto): unknown;
    createCompany(userId: string, dto: CreateCompanyDto): unknown;
    getCompany(userId: string): unknown;
    getNotifications(userId: string): unknown;
    markNotificationRead(notificationId: string, userId: string): unknown;
}
