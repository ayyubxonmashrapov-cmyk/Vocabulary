import { ExecutionContext, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { PrismaService } from '../../core/config';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { IAccessRequest } from '../../common/helper/effective-permissions';
import { UserPermissionController } from '../user-permission/user-permission.controller';
import { UserPermissionService } from '../user-permission/user-permission.service';
import { UserRoleController } from './user-role.controller';
import { UserRoleService } from './user-role.service';

jest.mock('../../core/config', () => ({ PrismaService: class {} }));
jest.mock('../../common/guard/jwt-auth.guard', () => ({
  AuthGuard: class {},
}));
jest.mock('./user-role.service', () => ({ UserRoleService: class {} }));
jest.mock('../user-permission/user-permission.service', () => ({
  UserPermissionService: class {},
}));

describe('reading user roles and overrides', () => {
  let app: INestApplication<App>;
  let permissions: { resource: string; action: string }[];
  let roles: string[];

  const paths = [
    '/user-roles',
    '/user-roles/1/1',
    '/user-permissions',
    '/user-permissions/1/1',
  ];

  beforeEach(async () => {
    permissions = [];
    roles = [];
    const service = { findAll: () => ({}), findOne: () => ({}) };
    const db = {
      user: {
        findUnique: () =>
          Promise.resolve({
            roles: roles.map((title) => ({ role: { title } })),
          }),
      },
      permission: { findMany: () => Promise.resolve(permissions) },
      userPermission: { findMany: () => Promise.resolve([]) },
    };
    const module = await Test.createTestingModule({
      controllers: [UserRoleController, UserPermissionController],
      providers: [
        { provide: UserRoleService, useValue: service },
        { provide: UserPermissionService, useValue: service },
        { provide: PrismaService, useValue: db },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({
        canActivate: (ctx: ExecutionContext) => {
          const req = ctx.switchToHttp().getRequest<IAccessRequest>();
          req.user = { sub: 1, username: 'ali', roles: [] };
          return true;
        },
      })
      .compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterEach(() => app.close());

  it.each(paths)('GET %s is forbidden without users:read', (path) =>
    request(app.getHttpServer()).get(path).expect(403),
  );

  it.each(paths)('GET %s is allowed with users:read', (path) => {
    permissions = [{ resource: 'users', action: 'read' }];
    return request(app.getHttpServer()).get(path).expect(200);
  });

  it.each(paths)('GET %s is allowed for superadmin', (path) => {
    roles = ['superadmin'];
    return request(app.getHttpServer()).get(path).expect(200);
  });
});
