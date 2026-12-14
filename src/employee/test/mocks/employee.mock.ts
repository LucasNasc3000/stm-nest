import { TokenPayloadDTO } from 'src/auth/dto/token-payload.dto';
import { EmployeeSituation } from 'src/common/enums/employee-situation.enum';
import { Action, Resource } from 'src/common/enums/permissions.enum';
import { PaginationByBossDTO } from 'src/employee/dto/pagination-employee-boss.dto';
import { PaginationByRoleDTO } from 'src/employee/dto/pagination-employee-role.dto';
import { PaginationExEmployeesDTO } from 'src/employee/dto/pagination-exemployees.dto';
import { PaginationByNameDTO } from 'src/employee/dto/pagination-name.dto';
import { Employee } from 'src/employee/entities/employee.entity';
import { Role } from 'src/role/entities/role.entity';
import {
  FindManyOptions,
  FindOneOptions,
  FindOptionsRelations,
  FindOptionsSelect,
  ILike,
} from 'typeorm';
import {
  ADMIN,
  ADMIN_02,
  ADMIN_EMAIL,
  ADMIN_EMAIL_02,
  ADMIN_NAME,
  ADMIN_ROLE,
} from './admins-data';
import {
  EMPLOYEE,
  EMPLOYEE_EMAIL,
  EMPLOYEE_NAME,
  GENERAL_SUPPLIES_STOCK_CLERK,
  SELLER,
} from './employees-data';

export const DEFAULT_CREATED_UPDATED_AT = '2026-09-23T16:20:33.829Z';
export const DEFAULT_PASSWORD_HASH =
  '$2b$10$Z.L6d2ydhs53krYMPhsVZe8Opcy8krSrkgkugAEy/G62nKg4zG9Xu';

function MakeFilterRelations(
  overrideRelations: FindOptionsRelations<Employee> = {},
): FindOptionsRelations<Employee> {
  return {
    boss: true,
    role: true,
    ...overrideRelations,
  };
}

function MakeFilterSelect(
  overrideSelect: FindOptionsSelect<Employee> = {},
): FindOptionsSelect<Employee> {
  return {
    boss: {
      id: true,
      email: true,
    },
    role: {
      id: true,
      name: true,
    },
    ...overrideSelect,
  };
}

const relations = MakeFilterRelations();
const select = MakeFilterSelect();

// A chave boss pode ser alterada pelo override. Se não vier nada permanecerá null
// Como é uma busca, na qual os dados já estão cadastrados, boss será do tipo Employee, não string,
// como nos métodos de criação
export function MakeEmployeeSearchMock(
  overrides: Partial<Employee> = {},
  overridesRole: Partial<Role> = {},
): Employee {
  return {
    id: ADMIN,
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    situation: EmployeeSituation.EMPLOYED,
    boss: null,
    ...overrides,
    role: {
      id: ADMIN_ROLE,
      name: 'admin',
      ...overridesRole,
    } as Role,
  } as Employee;
}

// Preencher subordinates
export function MakeEmployeeCreatePayloadMock(
  overrides: Partial<Omit<Employee, 'id'>> = {},
  overridesRole: Partial<Role> = {},
  boss: string | null,
): Partial<Omit<Employee, 'id'>> {
  return {
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    password_hash: DEFAULT_PASSWORD_HASH,
    situation: EmployeeSituation.EMPLOYED,
    boss,
    subordinates: null,
    ...overrides,
    role: {
      id: ADMIN_ROLE,
      name: 'admin',
      ...overridesRole,
    } as Role,
  } as Employee;
}

export function MakeEmployeeCreateReturnMock(
  overrides: Partial<Employee> = {},
  overridesRole: Partial<Role> = {},
  boss: string | null,
): Employee {
  return {
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    password_hash: DEFAULT_PASSWORD_HASH,
    situation: EmployeeSituation.EMPLOYED,
    boss,
    ...overrides,
    role: {
      id: ADMIN_ROLE,
      name: 'admin',
      ...overridesRole,
    } as Role,
  } as Employee;
}

export function MakeEmployeeSaveReturnMock(
  overrides: Partial<Employee> = {},
  overridesRole: Partial<Role> = {},
  boss: string | null,
): Employee {
  return {
    id: ADMIN,
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    password_hash: DEFAULT_PASSWORD_HASH,
    situation: EmployeeSituation.EMPLOYED,
    boss,
    createdAt: DEFAULT_CREATED_UPDATED_AT,
    updatedAt: DEFAULT_CREATED_UPDATED_AT,
    ...overrides,
    role: {
      id: ADMIN_ROLE,
      name: 'admin',
      ...overridesRole,
    } as Role,
  } as Employee;
}

export function MakeEmployeeCreateServiceReturnMock(
  overrides: Partial<Employee> = {},
  overridesRole: Partial<Role> = {},
  boss: string | null,
): Employee {
  return {
    id: ADMIN,
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    boss,
    ...overrides,
    role: {
      id: ADMIN_ROLE,
      name: 'admin',
      ...overridesRole,
    } as Role,
  } as Employee;
}

export function MakeUpdateAdminFindOneQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  overrides: FindOneOptions<Employee> = {},
): FindOneOptions<Employee> {
  return {
    where: {
      id: EMPLOYEE,
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
    },
    relations: {
      boss: true,
      role: {
        permissions: true,
      },
    },
    select: {
      boss: {
        id: true,
        email: true,
      },
    },
    ...overrides,
  };
}

export function MakeFindSelfMock(overrides: Partial<Employee> = {}): Employee {
  return {
    id: ADMIN,
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    situation: EmployeeSituation.EMPLOYED,
    createdAt: DEFAULT_CREATED_UPDATED_AT,
    updatedAt: DEFAULT_CREATED_UPDATED_AT,
    boss: null,
    ...overrides,
  } as Employee;
}

export function MakeFindSelfQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  overrides: FindOneOptions<Employee> = {},
): FindOneOptions<Employee> {
  return {
    where: {
      id: tokenPayloadDTOMock.sub,
      situation: EmployeeSituation.EMPLOYED,
    },
    relations: {
      boss: true,
      role: true,
    },
    select: {
      boss: {
        id: true,
        email: true,
      },
      role: {
        id: true,
        name: true,
      },
    },
    ...overrides,
  };
}

export function MakeFindByEmailQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  email: string,
  overrides: FindOneOptions<Employee> = {},
): FindOneOptions<Employee> {
  return {
    where: {
      email,
      situation: EmployeeSituation.EMPLOYED,
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
    },
    relations,
    select,
    ...overrides,
  };
}

export function MakeFindByNameQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  paginationByNameDTO: PaginationByNameDTO,
  overrides: FindManyOptions<Employee> = {},
): FindManyOptions<Employee> {
  const { value, limit, offset } = paginationByNameDTO;

  return {
    take: limit,
    skip: offset,
    order: {
      id: 'desc',
    },
    where: {
      name: ILike(`${value}%`),
      situation: EmployeeSituation.EMPLOYED,
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
    },
    relations,
    select,
    ...overrides,
  };
}

export function MakeFindByRoleQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  paginationByRoleDTO: PaginationByRoleDTO,
  overrides: FindManyOptions<Employee> = {},
): FindManyOptions<Employee> {
  const { value, limit, offset } = paginationByRoleDTO;

  return {
    take: limit,
    skip: offset,
    order: {
      id: 'desc',
    },
    where: {
      role: {
        name: value,
      },
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
      situation: EmployeeSituation.EMPLOYED,
    },
    relations,
    select,
    ...overrides,
  };
}

export function MakeFindExEmployeesQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  paginationExEmployeesDTO: PaginationExEmployeesDTO,
  overrides: FindManyOptions<Employee> = {},
): FindManyOptions<Employee> {
  const { limit, offset } = paginationExEmployeesDTO;

  return {
    take: limit,
    skip: offset,
    order: {
      id: 'desc',
    },
    where: {
      situation: EmployeeSituation.FIRED,
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
    },
    relations,
    select,
    ...overrides,
  };
}

export function MakeFindByBossQuery(
  tokenPayloadDTOMock: TokenPayloadDTO,
  paginationByBossDTO: PaginationByBossDTO,
  overrides: FindManyOptions<Employee> = {},
): FindManyOptions<Employee> {
  const { limit, offset } = paginationByBossDTO;

  return {
    take: limit,
    skip: offset,
    order: {
      id: 'desc',
    },
    where: {
      boss: {
        id: tokenPayloadDTOMock.adminId,
      },
      situation: EmployeeSituation.EMPLOYED,
    },
    relations,
    select,
    ...overrides,
  };
}

export const EmployeeUpdateAdminRoleAndAdminFields = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: '2026-10-17T15:14:28.395Z',
  role: {
    id: GENERAL_SUPPLIES_STOCK_CLERK,
    name: 'general supplies stock clerk',
  },
  boss: {
    id: ADMIN,
    email: ADMIN_EMAIL,
    name: ADMIN_NAME,
    situation: EmployeeSituation.EMPLOYED,
    createdAt: DEFAULT_CREATED_UPDATED_AT,
    updatedAt: DEFAULT_CREATED_UPDATED_AT,
  },
} as any as Employee;

export const EmployeeUpdateAdminInternalSearch = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: '2026-10-16T23:26:09.501Z',
  boss: {
    id: ADMIN_02,
    email: ADMIN_EMAIL_02,
  },
  role: {
    id: SELLER,
    name: 'seller',
    permissions: [
      { action: Action.CREATE, resource: Resource.SALES },
      { action: Action.READ, resource: Resource.SALES },
      { action: Action.UPDATE, resource: Resource.SALES },
    ],
  },
} as any as Employee;

export const EmployeeAdminFindSelfMock = {
  id: ADMIN,
  email: ADMIN_EMAIL,
  name: ADMIN_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: null,
} as any as Employee;

export const EmployeeFindSelfMock = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: {
    id: ADMIN,
    email: ADMIN_EMAIL,
  },
} as any as Employee;

export const EmployeeAdminFindSelfMockResult = {
  id: ADMIN,
  email: ADMIN_EMAIL,
  name: ADMIN_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: null,
} as any as Employee;

export const EmployeeFindSelfMockResult = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: {
    id: ADMIN,
    email: ADMIN_EMAIL,
  },
} as any as Employee;

export const EmployeeFindByEmailMock = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: {
    id: ADMIN,
    email: ADMIN_EMAIL,
  },
  role: {
    id: GENERAL_SUPPLIES_STOCK_CLERK,
    name: 'general supplies stock clerk',
  },
} as any as Employee;

const EmployeeFindManyMockBasisObject = {
  id: EMPLOYEE,
  email: EMPLOYEE_EMAIL,
  name: EMPLOYEE_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
  boss: {
    id: ADMIN,
    email: ADMIN_EMAIL,
  },
  role: {
    id: SELLER,
    name: 'seller',
  },
} as any as Employee;

const EmployeeFindManyMockBasisArray = [EmployeeFindManyMockBasisObject];

export const EmployeeFindManyMock: [Employee[], number] = [
  EmployeeFindManyMockBasisArray,
  1,
];

export const EmployeeFindManyResultMock: [number, ...Employee[]] = [
  1,
  ...EmployeeFindManyMockBasisArray,
];

export const EmployeeGenericMockForInternalOperations = {
  id: ADMIN,
  email: ADMIN_EMAIL,
  name: ADMIN_NAME,
  password_hash: DEFAULT_PASSWORD_HASH,
  situation: EmployeeSituation.EMPLOYED,
  createdAt: DEFAULT_CREATED_UPDATED_AT,
  updatedAt: DEFAULT_CREATED_UPDATED_AT,
} as any as Employee;
