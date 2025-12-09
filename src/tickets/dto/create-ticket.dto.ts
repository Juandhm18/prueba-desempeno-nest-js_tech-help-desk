import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TicketPriority } from '../../common/enums/ticket-priority.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTicketDto {
    @ApiProperty({ example: 'Laptop Screen Flickering', description: 'Title of the issue' })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({ example: 'The screen flickers when I move the lid.', description: 'Detailed description of the issue' })
    @IsNotEmpty()
    @IsString()
    description: string;

    @ApiProperty({ example: 1, description: 'ID of the client' })
    @IsNotEmpty()
    @IsInt()
    clientId: number;

    @ApiProperty({ example: 2, description: 'ID of the category' })
    @IsNotEmpty()
    @IsInt()
    categoryId: number;

    @ApiProperty({ example: TicketPriority.MEDIUM, enum: TicketPriority, description: 'Priority of the ticket', required: false })
    @IsOptional()
    @IsEnum(TicketPriority)
    priority?: TicketPriority;
}
