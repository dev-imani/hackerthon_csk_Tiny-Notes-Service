import { Controller, Post, Get, Body } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';
import { ScoreDto } from './dto/score.dto';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  @Post()
  aggregateScores(@Body() scores: ScoreDto[]) {
    return this.leaderboardService.aggregateScores(scores);
  }

  @Get()
  getLeaderboard() {
    return this.leaderboardService.getLeaderboard();
  }
}
