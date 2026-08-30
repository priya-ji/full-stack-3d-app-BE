import {
  IsString,
  IsOptional,
  IsUUID,
  MaxLength,
  MinLength,
  IsArray,
} from 'class-validator';

export class CreateAssetDto {
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsUUID()
  categoryId: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  tagIds?: string[];

  @IsOptional()
  @IsString()
  filePath?: string;

  @IsOptional()
  @IsString()
  fileFormat?: string;
}
