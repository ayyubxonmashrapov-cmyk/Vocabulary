import { Global, Module } from '@nestjs/common';
import { ActivityService } from './activity.service';

/** Global: ActivityService har qanday modulda import qilmasdan inject qilinadi. */
@Global()
@Module({
  providers: [ActivityService],
  exports: [ActivityService],
})
export class ActivityModule {}
