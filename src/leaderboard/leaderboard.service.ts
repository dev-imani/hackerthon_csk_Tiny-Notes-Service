import { Injectable } from '@nestjs/common';
import { ScoreDto } from './dto/score.dto';
import { LeaderboardEntryDto } from './dto/leaderboard-entry.dto';

@Injectable()
export class LeaderboardService {
  private leaderboard: LeaderboardEntryDto[] = [];

  aggregateScores(scores: ScoreDto[]): LeaderboardEntryDto[] {

    // If empty array, return empty array
    if (scores.length === 0) {
      this.leaderboard = [];
      return [];
    }

    // Aggregate scores by player
    const aggregated: { [player: string]: number } = {};

    for (const score of scores) {
      if (!aggregated[score.player]) {
        aggregated[score.player] = 0;
      }
      aggregated[score.player] += score.score;
    }

    // Convert to array and sort
    const result: LeaderboardEntryDto[] = Object.entries(aggregated)
      .map(([player, total]) => ({ player, total }))
      .sort((a, b) => {
        // Sort descending by total
        if (a.total !== b.total) {
          return b.total - a.total;
        }
        // If tied, sort alphabetically by player
        return a.player.localeCompare(b.player);
      });

    this.leaderboard = result;
    return result;
  }

  getLeaderboard(): LeaderboardEntryDto[] {
    return this.leaderboard;
  }
}
