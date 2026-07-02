import { CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { WalletService, WithdrawDto } from './wallet.service';
export declare class WalletController {
    private readonly svc;
    constructor(svc: WalletService);
    getWallet(u: CurrentUserPayload): unknown;
    withdraw(u: CurrentUserPayload, dto: WithdrawDto): unknown;
}
