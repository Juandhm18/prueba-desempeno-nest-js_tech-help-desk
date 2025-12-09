import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTechnicianDto {
    @ApiProperty({ example: 'Alice Engineer', description: 'Name of the technician' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'Hardware Repair', description: 'Specialty of the technician' })
    @IsNotEmpty()
    @IsString()
    specialty: string;

    @ApiProperty({ example: true, description: 'Is technician available?', required: false })
    @IsOptional()
    @IsBoolean()
    availability?: boolean;
}
