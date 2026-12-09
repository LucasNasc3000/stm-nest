import { IsEmail, IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

export class BossRelatedDataDTO {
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
}
