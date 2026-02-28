import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class ScoreDto {
  @IsString()
  @IsNotEmpty()
  player: string;

  @IsNumber()
  score: number;
}
