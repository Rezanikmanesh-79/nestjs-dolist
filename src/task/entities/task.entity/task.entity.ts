import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TagEntity } from '../tag.entity/tag.entity.js';

@Entity()
export class TaskEntity {
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    title:string

    @Column()
    description:string

    @Column()
    status:boolean

    @ManyToMany(() => TagEntity, (tag) => tag.tasks)
    @JoinTable()
    tags: TagEntity[];
}