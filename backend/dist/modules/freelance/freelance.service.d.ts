import { PrismaService } from '../../prisma/prisma.service';
export declare class CreateFreelanceJobDto {
    title: string;
    description: string;
    categoryId: string;
    budgetMin: number;
    budgetMax: number;
    pricingType?: string;
    deadlineDays: number;
    skills: string[];
    locationPreference?: string;
    experienceLevel?: string;
    attachments?: string[];
}
export declare class CreateBidDto {
    amount: number;
    timelineDays: number;
    coverLetter: string;
}
export declare class FreelanceService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createJob(clientId: string, dto: CreateFreelanceJobDto): unknown;
    findJobs(query: {
        q?: string;
        category?: string;
        page?: number;
        limit?: number;
    }): unknown;
    findJobById(id: string): unknown;
    submitBid(freelancerId: string, gigId: string, dto: CreateBidDto): unknown;
    acceptBid(bidId: string, clientId: string): unknown;
    getMyBids(freelancerId: string): unknown;
    getContract(id: string): unknown;
    approveMilestone(milestoneId: string, clientId: string): unknown;
}
