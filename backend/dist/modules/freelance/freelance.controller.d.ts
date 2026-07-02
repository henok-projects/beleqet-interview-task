import { CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { FreelanceService, CreateFreelanceJobDto, CreateBidDto } from './freelance.service';
export declare class FreelanceController {
    private readonly svc;
    constructor(svc: FreelanceService);
    findJobs(q: {
        q?: string;
        category?: string;
        page?: number;
        limit?: number;
    }): unknown;
    findJob(id: string): unknown;
    createJob(u: CurrentUserPayload, dto: CreateFreelanceJobDto): unknown;
    submitBid(id: string, u: CurrentUserPayload, dto: CreateBidDto): unknown;
    acceptBid(id: string, u: CurrentUserPayload): unknown;
    myBids(u: CurrentUserPayload): unknown;
    contract(id: string): unknown;
    approveMilestone(id: string, u: CurrentUserPayload): unknown;
}
