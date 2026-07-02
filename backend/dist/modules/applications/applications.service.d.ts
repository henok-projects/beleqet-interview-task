import { Queue } from 'bull';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
export declare class ApplicationsService {
    private readonly prisma;
    private readonly eventEmitter;
    private readonly applicationQueue;
    private readonly analyticsQueue;
    private readonly logger;
    constructor(prisma: PrismaService, eventEmitter: EventEmitter2, applicationQueue: Queue, analyticsQueue: Queue);
    submit(userId: string, dto: CreateApplicationDto): unknown;
    findByUser(userId: string): unknown;
    findByJob(jobId: string, employerId: string): unknown;
    findOne(id: string): unknown;
    updateStatus(id: string, status: string, employerId: string): unknown;
}
