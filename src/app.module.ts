import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TaskModule } from './task/task.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TaskModule,
    TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:6666,
      username:'postgres',
      password:'pass123',
      database:'ToList',
      autoLoadEntities:true,
      synchronize:true
    })

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
