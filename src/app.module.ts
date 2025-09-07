import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { FacultyModule } from './faculty/faculty.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { StudentModule } from './student/student.module';
import { AluminiModule } from './alumini/alumini.module';
import { CourseModule } from './course/course.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        uri: config.get<string>('DB'),
      }),
    }),
    FacultyModule,
    StudentModule,
    AluminiModule,
    CourseModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
