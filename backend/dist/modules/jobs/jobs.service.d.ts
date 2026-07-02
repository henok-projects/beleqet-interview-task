import { PrismaService } from '../../prisma/prisma.service';
import { CreateJobDto, QueryJobsDto } from './dto/create-job.dto';
export declare class JobsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(employerId: string, dto: CreateJobDto): unknown;
    getCategories(): unknown;
    findAll(query: QueryJobsDto): unknown;
    findOne(id: string): unknown;
    update(id: string, employerId: string, dto: Partial<CreateJobDto>): unknown;
    remove(id: string, employerId: string): unknown;
    findByCompany(employerId: string): unknown;
}
