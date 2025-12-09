import { IsEnum, IsNotEmpty } from 'class-validator';
import { TicketStatus } from '../../common/enums/ticket-status.enum';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTicketStatusDto {
    @ApiProperty({ example: TicketStatus.IN_PROGRESS, enum: TicketStatus, description: 'New status of the ticket' })
    @IsNotEmpty()
    @IsEnum(TicketStatus)
    status: TicketStatus;
}
