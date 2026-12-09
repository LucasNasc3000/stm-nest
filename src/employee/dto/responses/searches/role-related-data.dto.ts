import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

export class RoleRelatedDataDTO {
  @IsNotEmpty({
    message: 'Campo "id" não preenchido',
  })
  @IsUUID(4, {
    message: 'Id deve ser um uuid',
  })
  readonly id: string;

  @IsNotEmpty({
    message: 'Campo "nome" não preenchido',
  })
  @IsString({
    message: 'Campo nome deve estar no formato de texto',
  })
  @Length(0, 100, {
    message: 'Campo "nome" não deve ter mais de 100 caracteres',
  })
  readonly name: string;
}
