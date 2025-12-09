import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
    @ApiProperty({ example: 'Hardware', description: 'Name of the category' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'Issues related to physical equipment', description: 'Description of the category', required: false })
    @IsOptional()
    @IsString()
    description?: string;
}
