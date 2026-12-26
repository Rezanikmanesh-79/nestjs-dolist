import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository,DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { TaskEntity } from './entities/task.entity/task.entity.js';
import { TagEntity } from './entities/tag.entity/tag.entity.js';


@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly Tasks :Repository<TaskEntity>,

    @InjectRepository(TagEntity)
    private readonly Tags:Repository<TagEntity>,


  ){}
  async create(createTaskDto: CreateTaskDto):Promise<TaskEntity> {
    const tag = await Promise.all(
      createTaskDto.tags.map(tag=>this.preloadTagsByName(tag))
    )
    const task =this.Tasks.create({
      ...createTaskDto,
      tags:tag,
    });
    return this.Tasks.save(task)
  }

  findAll() {
    return  this.Tasks.find({relations:{tags:true,}
    })
  }

  async findOne(id: number): Promise<TaskEntity | null> {
    return this.Tasks.findOne({
      where: { id },
    });
  }

  async update(id: number, updateTaskDto: UpdateTaskDto):Promise<TaskEntity | undefined> {
    const tag = updateTaskDto.tags &&  await Promise.all(updateTaskDto.tags.map(tag=>this.preloadTagsByName(tag)))
    const task = await this.Tasks.preload({
        id,
      ...updateTaskDto,
      tags:tag,
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return this.Tasks.save(task);

  }

  remove(id: number) {
    return  this.Tasks.delete({id})
  }
  private async preloadTagsByName(name: string): Promise<TagEntity> {
    const existingTag = await this.Tags.findOne({
      where: { name },
    });

    if (existingTag) {
      return existingTag;
    }

    return this.Tags.save(
      this.Tags.create({ name }),
    );
}

}
