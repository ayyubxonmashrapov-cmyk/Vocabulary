import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../../../generated/prisma/client';
import { Gender } from '../../../common/enum';
import {
  assignPermissionsToRole,
  seedPermissions,
} from '../../../common/helper/seed-permissions';
import { Crypt } from '../../../infrastructure/lib/Crypt';
import { env } from '../index';
import { retry } from 'rxjs';


const SUPERADMIN_ROLE = 'superadmin';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  // Startup natijalari: app.service.ts dagi listen callback da chiqariladi.
  // Tashqaridan faqat o'qiladi (getter), ichkarida onModuleInit da yoziladi.
  private _isExistPermissions = false;
  private _isExistSuperadmin = false;
  private _isDatabaseConnected = false;

  get isExistPermissions(): boolean {
    return this._isExistPermissions;
  }

  get isExistSuperadmin(): boolean {
    return this._isExistSuperadmin;
  }

  get isDatabaseConnected(): boolean{
    return this._isDatabaseConnected;
  }

  constructor() {
    const connectionString = env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not set');
    }

    super({ adapter: new PrismaPg({ connectionString }) });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this._isDatabaseConnected = true;
    // Seed xatosi app ni to'xtatadi (avvalgi xatti-harakat saqlangan):
    // superadmin/permissionlarsiz app noto'g'ri holatda ishlab ketmasin.
    try {
      const role = await this.ensureSuperadminRole();
      const { createdCount, ids } = await seedPermissions(this);
      await assignPermissionsToRole(this, role.id, ids);
      this._isExistPermissions = createdCount === 0;

      const superadmin = await this.user.findFirst({
        where: { roles: { some: { role: { title: SUPERADMIN_ROLE } } } },
      });
      this._isExistSuperadmin = Boolean(superadmin);
      if (!superadmin) {
        await this.createSuperadminUser(role.id);
      }
    } catch (error) {
      this.logger.error(
        'Startup seed failed (superadmin/permissions)',
        error instanceof Error ? error.stack : String(error),
      );
      throw error;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
    this._isDatabaseConnected = false;
    this.logger.log('Database is disconnected')
  }

  private async ensureSuperadminRole() {
    const role = await this.role.findUnique({
      where: { title: SUPERADMIN_ROLE },
    });
    if (role) {
      return role;
    }
    return this.role.create({
      data: { title: SUPERADMIN_ROLE, description: 'Full access' },
    });
  }

  private async createSuperadminUser(roleId: number): Promise<void> {
    // Shu username bilan user bor, lekin superadmin roli yo'q: rolni biriktiramiz.
    // Bu holat ham "Superadmin created" hisoblanadi (isExistSuperadmin = false),
    // chunki shu startgacha superadmin rolli user yo'q edi.
    const existing = await this.user.findUnique({
      where: { username: env.SUPERADMIN.USERNAME },
    });
    if (existing) {
      await this.userRole.create({ data: { userId: existing.id, roleId } });
      return;
    }

    const password = await Crypt.hashData(env.SUPERADMIN.PASSWORD);

    await this.user.create({
      data: {
        username: env.SUPERADMIN.USERNAME,
        firstName: env.SUPERADMIN.FIRST_NAME,
        lastName: env.SUPERADMIN.LAST_NAME,
        phoneNumber: env.SUPERADMIN.PHONE,
        gender: Gender.male,
        birthDate: new Date('2000-01-01'),
        password,
        roles: { create: { roleId } },
      },
    });
  }
}
