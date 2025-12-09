import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClientDto {
    @ApiProperty({ example: 'Acme Corp', description: 'Name of the client entity' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'Acme International Ltd.', description: 'Company name' })
    @IsNotEmpty()
    @IsString()
    company: string;

    @ApiProperty({ example: 'support@acme.com', description: 'Contact email' })
    @IsNotEmpty()
    @IsEmail()
    contactEmail: string;
}
