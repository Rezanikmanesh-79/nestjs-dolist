import { Module } from '@nestjs/common';
import { TaskService } from './task.service.js';
import { TaskController } from './task.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity/task.entity.js';
import { TagEntity } from './entities/tag.entity/tag.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([TaskEntity,TagEntity])],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
