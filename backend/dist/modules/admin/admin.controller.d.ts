import { PrismaService } from '../../prisma/prisma.service';
declare class ResolveDisputeDto {
    resolution: string;
}
export declare class AdminController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUsers(): unknown;
    suspendUser(id: string): unknown;
    getDisputes(): unknown;
    resolveDispute(id: string, dto: ResolveDisputeDto): unknown;
}
export {};
