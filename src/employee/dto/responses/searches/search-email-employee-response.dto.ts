import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
  ValidateNested,
} from 'class-validator';
import { EmployeeSituation } from 'src/common/enums/employee-situation.enum';
import { BossRelatedDataDTO } from './boss-related-data.dto';
import { RoleRelatedDataDTO } from './role-related-data.dto';

export class SearchByEmailResponseDTO {
  @IsNotEmpty({
    message: 'Campo "id" não preenchido',
  })
  @IsUUID(4, {
    message: 'Id deve ser um uuid',
  })
  readonly id: string;

  @IsNotEmpty({
    message: 'Campo "email" não preenchido',
  })
  @IsString({
    message: 'campo "email" deve estar em formato de texto',
  })
  @IsEmail()
  @Length(13, 50, {
    message: 'O campo "email" deve ter no mínimo 13 e no máximo 50 caracteres',
  })
  readonly email: string;

  @IsNotEmpty({
    message: 'Campo "nome" não preenchido',
  })
  @IsString({
    message: 'campo "nome" deve estar em formato de texto',
  })
  @Length(0, 125, {
    message: 'campo "nome" deve ter no máximo 125 caracteres',
  })
  readonly name: string;

  @IsNotEmpty({
    message: 'Campo "situation" não preenchido',
  })
  @IsEnum(EmployeeSituation, {
    message: 'Situação do funcionário inválida',
  })
  readonly situation: EmployeeSituation;

  @IsNotEmpty({
    message: 'Campo "createdAt" não preenchido',
  })
  @IsString()
  readonly createdAt: Date;

  @IsNotEmpty({
    message: 'Campo "updatedAt" não preenchido',
  })
  @IsString()
  readonly updatedAt: Date;

  @IsNotEmpty({
    message: 'Campo "boss" não preenchido',
  })
  @ValidateNested({ each: true })
  @Type(() => BossRelatedDataDTO)
  readonly boss: BossRelatedDataDTO;

  @IsNotEmpty({
    message: 'Campo "role" não preenchido',
  })
  @ValidateNested({ each: true })
  @Type(() => RoleRelatedDataDTO)
  readonly role: RoleRelatedDataDTO;
}
