import { IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AssignTicketDto {
    @ApiProperty({ example: 5, description: 'ID of the technician to assign' })
    @IsNotEmpty()
    @IsInt()
    technicianId: number;
}
