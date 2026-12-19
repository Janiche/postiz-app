import {
  ArrayMaxSize,
  IsArray,
  IsDefined,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PostScoreDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  label: string;

  @IsNumber()
  value: number;

  @IsNumber()
  @IsPositive()
  max: number;

  // below it the score is shown as failing
  @IsOptional()
  @IsNumber()
  min?: number;
}

// The scores another tool gave a post: they replace the ones it gave before,
// an empty list removes them
export class PostScoresDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  source: string;

  @IsDefined()
  @IsArray()
  @ArrayMaxSize(20)
  @Type(() => PostScoreDto)
  @ValidateNested({ each: true })
  scores: PostScoreDto[];
}
