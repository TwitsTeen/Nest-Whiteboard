import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { WhiteboardService } from './../whiteboard/whiteboard.service';
import { Stroke } from './../whiteboard/whiteboard.entity';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private whiteboardService: WhiteboardService) {} 

  @SubscribeMessage('joinRoom')
  async handleJoinRoom(
    @MessageBody() roomId: string,
    @ConnectedSocket() client: Socket,
  ): Promise<void> {
    client.join(roomId);
    console.log(`User ${client.id} joined room ${roomId}`);

    // Send full board state to the new user
    const strokes = await this.whiteboardService.getStrokes(roomId);
    client.emit('roomState', strokes);
  }

  @SubscribeMessage('drawingEnd')
  async handleDrawingEnd(
    @MessageBody() stroke: Stroke,
    @ConnectedSocket() client: Socket,
  ): Promise<void> {
    console.log(`Received stroke in room ${stroke.roomId}`);
    
    // Save to DB
    await this.whiteboardService.addStroke(stroke.roomId, stroke);
    
    // Broadcast to others in room
    this.server.to(stroke.roomId).emit('stroke', stroke);
  }
}