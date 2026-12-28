import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../../../generated/prisma/client';
import { Gender, Roles } from '../../../common/enum';
import {
  assignPermissionsToRole,
  seedPermissions,
} from '../../../common/helper/seed-permissions';
import { Crypt } from '../../../infrastructure/lib/Crypt';
import { env } from '../index';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    // DATABASE_URL mavjudligi startupda env validatsiyasida tekshiriladi
    super({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.logger.log('Database is connected');
    try {
      const role = await this.ensureSuperadminRole();
      const { createdCount, ids } = await seedPermissions(this);
      const assignedCount = await assignPermissionsToRole(this, role.id, ids);
      this.logger.log(
        createdCount === 0
          ? `Permissions already exist (${ids.length})`
          : `Permissions created: ${createdCount} new, ${ids.length} total`,
      );
      if (assignedCount > 0) {
        this.logger.log(
          `${assignedCount} permission(s) assigned to ${Roles.SUPERADMIN} role`,
        );
      }

      const superadmin = await this.user.findFirst({
        where: { roles: { some: { role: { title: Roles.SUPERADMIN } } } },
      });
      if (superadmin) {
        this.logger.log('Superadmin already exists');
      } else {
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
    this.logger.log('Database is disconnected');
  }

  private async ensureSuperadminRole() {
    const role = await this.role.findUnique({
      where: { title: Roles.SUPERADMIN },
    });
    if (role) {
      return role;
    }
    return this.role.create({
      data: { title: Roles.SUPERADMIN, description: 'Full access' },
    });
  }

  /**
   * Superadmin hali yo'q bo'lgandagina chaqiriladi.
   * Mavjud akkauntga username mos kelgani uchun superadmin roli BERILMAYDI —
   * aks holda shu username bilan ro'yxatdan o'tgan har kim superadmin bo'lib qoladi.
   */
  private async createSuperadminUser(roleId: number): Promise<void> {
    const { USERNAME, PASSWORD } = env.SUPERADMIN;
    if (!PASSWORD) {
      this.logger.warn(
        `SUPERADMIN_PASSWORD is not set: superadmin user "${USERNAME}" was NOT created. ` +
          'Set SUPERADMIN_PASSWORD and restart to seed the superadmin.',
      );
      return;
    }

    const existing = await this.user.findUnique({
      where: { username: USERNAME },
      select: { id: true },
    });
    if (existing) {
      this.logger.error(
        `Username "${USERNAME}" is already taken by a non-superadmin account (id=${existing.id}); ` +
          `${Roles.SUPERADMIN} role was NOT granted. ` +
          'Set a different SUPERADMIN_USERNAME or assign the role manually.',
      );
      return;
    }

    const password = await Crypt.hashData(PASSWORD);

    await this.user.create({
      data: {
        username: USERNAME,
        firstName: env.SUPERADMIN.FIRST_NAME,
        lastName: env.SUPERADMIN.LAST_NAME,
        phoneNumber: env.SUPERADMIN.PHONE,
        gender: Gender.male,
        birthDate: new Date('2000-01-01'),
        password,
        roles: { create: { roleId } },
      },
    });
    this.logger.log(`Superadmin user "${USERNAME}" created`);
  }
}
