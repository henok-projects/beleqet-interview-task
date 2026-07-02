import { CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto, UpdateApplicationStatusDto } from './dto/create-application.dto';
export declare class ApplicationsController {
    private readonly svc;
    constructor(svc: ApplicationsService);
    submit(user: CurrentUserPayload, dto: CreateApplicationDto): unknown;
    myApplications(user: CurrentUserPayload): unknown;
    byJob(jobId: string, user: CurrentUserPayload): unknown;
    findOne(id: string): unknown;
    updateStatus(id: string, dto: UpdateApplicationStatusDto, user: CurrentUserPayload): unknown;
}
