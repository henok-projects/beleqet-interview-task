import { CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { UpdateUserDto, CreateCompanyDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly svc;
    constructor(svc: UsersService);
    profile(u: CurrentUserPayload): unknown;
    update(u: CurrentUserPayload, dto: UpdateUserDto): unknown;
    getCompany(u: CurrentUserPayload): unknown;
    createCompany(u: CurrentUserPayload, dto: CreateCompanyDto): unknown;
    notifications(u: CurrentUserPayload): unknown;
    markRead(id: string, u: CurrentUserPayload): unknown;
}
