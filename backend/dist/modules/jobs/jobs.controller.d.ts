import { CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { JobsService } from './jobs.service';
import { CreateJobDto, QueryJobsDto } from './dto/create-job.dto';
export declare class JobsController {
    private readonly svc;
    constructor(svc: JobsService);
    findAll(query: QueryJobsDto): unknown;
    myJobs(user: CurrentUserPayload): unknown;
    getCategories(): unknown;
    findOne(id: string): unknown;
    create(user: CurrentUserPayload, dto: CreateJobDto): unknown;
    update(id: string, user: CurrentUserPayload, dto: Partial<CreateJobDto>): unknown;
    remove(id: string, user: CurrentUserPayload): unknown;
}
