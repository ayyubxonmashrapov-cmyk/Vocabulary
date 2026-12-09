import { Module } from '@nestjs/common';
import { PrismaModule } from './core/config';
import { AuthModule } from './module/auth/auth.module';
import { UserModule } from './module/user/user.module';
import { RoleModule } from './module/role/role.module';
import { PermissionModule } from './module/permission/permission.module';
import { UserRoleModule } from './module/user-role/user-role.module';
import { RolePermissionModule } from './module/role-permission/role-permission.module';
import { UserPermissionModule } from './module/user-permission/user-permission.module';
import { LanguageModule } from './module/language/language.module';
import { PartOfSpeechModule } from './module/part-of-speech/part-of-speech.module';
import { PropertyCategoryModule } from './module/property-category/property-category.module';
import { PosPropertyCategoryModule } from './module/pos-property-category/pos-property-category.module';
import { PropertyModule } from './module/property/property.module';
import { DictionaryModule } from './module/dictionary/dictionary.module';
import { WordModule } from './module/word/word.module';
import { MeaningModule } from './module/meaning/meaning.module';
import { MeaningPropertyModule } from './module/meaning-property/meaning-property.module';
import { ExampleModule } from './module/example/example.module';
import { PronunciationCategoryModule } from './module/pronunciation-category/pronunciation-category.module';
import { PronunciationModule } from './module/pronunciation/pronunciation.module';
import { ActivityModule } from './module/activity/activity.module';
import { WordListModule } from './module/word-list/word-list.module';
import { StudyModule } from './module/study/study.module';
import { DiscoveryModule } from './module/discovery/discovery.module';
import { WordRelationModule } from './module/word-relation/word-relation.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    RoleModule,
    PermissionModule,
    UserRoleModule,
    RolePermissionModule,
    UserPermissionModule,
    LanguageModule,
    PartOfSpeechModule,
    PropertyCategoryModule,
    PosPropertyCategoryModule,
    PropertyModule,
    DictionaryModule,
    WordModule,
    MeaningModule,
    MeaningPropertyModule,
    ExampleModule,
    PronunciationCategoryModule,
    PronunciationModule,
    // Learner features (Phase 0) — feature agentlar bu faylni tahrirlamaydi
    ActivityModule,
    WordListModule,
    StudyModule,
    DiscoveryModule,
    WordRelationModule,
  ],
})
export class AppModule {}
