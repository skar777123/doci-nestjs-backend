import { Module } from '@nestjs/common';
import { AluminiController } from './alumini.controller';
import { AluminiService } from './alumini.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Alumini, AluminiSchema } from './alumini.schema';

@Module({
    imports: [
      MongooseModule.forFeature([
        {
          name: Alumini.name,
          schema: AluminiSchema,
        },
      ]),
    ],
  controllers: [AluminiController],
  providers: [AluminiService]
})
export class AluminiModule {}
