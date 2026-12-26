import { IsString, IsBoolean, IsArray } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly description: string;

  @IsBoolean()
  readonly status: boolean;

  @IsArray()
  @IsString({ each: true })
  readonly tags: string[];
}