import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Whiteboard, Stroke } from './whiteboard.entity';

@Injectable()
export class WhiteboardService {
  constructor(
    @InjectRepository(Whiteboard)
    private whiteboardRepo: Repository<Whiteboard>,
  ) {}

  async getOrCreateWhiteboard(roomId: string): Promise<Whiteboard> {
    let board = await this.whiteboardRepo.findOne({ where: { roomId } });
    if (!board) {
      board = this.whiteboardRepo.create({ roomId, strokes: [] });
      await this.whiteboardRepo.save(board);
    }
    return board;
  }

  async addStroke(roomId: string, stroke: Stroke): Promise<void> {
    const board = await this.getOrCreateWhiteboard(roomId);
    board.strokes.push(stroke);
    await this.whiteboardRepo.save(board);
  }

  async getStrokes(roomId: string): Promise<Stroke[]> {
    const board = await this.getOrCreateWhiteboard(roomId);
    return board.strokes;
  }
}