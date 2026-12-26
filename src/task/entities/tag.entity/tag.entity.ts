import { Column, Entity ,ManyToMany,PrimaryGeneratedColumn } from "typeorm";
import { TaskEntity } from "../task.entity/task.entity.js";

@Entity()
export class TagEntity {
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    name:string;

    @ManyToMany(() => TaskEntity, (task) => task.tags)
    tasks: TaskEntity[];
}
