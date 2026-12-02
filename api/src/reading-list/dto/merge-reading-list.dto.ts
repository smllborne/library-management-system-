import { ArrayUnique, IsArray, IsInt, Min } from 'class-validator';

export class MergeReadingListDto {
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  bookIds: number[];
}
