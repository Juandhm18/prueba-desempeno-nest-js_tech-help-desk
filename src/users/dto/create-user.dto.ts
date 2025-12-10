import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../common/enums/role.enum';

export class CreateUserDto {
    @ApiProperty({ example: 'Juan', description: 'The name of the user' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'juan@example.com', description: 'The email of the user' })
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'securePassword123', description: 'The password of the user (min 6 chars)' })
    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: Role.CLIENT, enum: Role, description: 'The role of the user' })
    @IsNotEmpty()
    @IsEnum(Role)
    role: Role;

    @ApiProperty({ example: 'Tech Corp', description: 'Company name (Required for CLIENT role)', required: false })
    @IsString()
    @IsOptional()
    company?: string;

    @ApiProperty({ example: 'Network Security', description: 'Specialty (Required for TECHNICIAN role)', required: false })
    @IsString()
    @IsOptional()
    specialty?: string;
}
