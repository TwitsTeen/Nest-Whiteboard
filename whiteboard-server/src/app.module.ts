import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsGateway } from './events/events.gateway';
import { WhiteboardService } from './whiteboard/whiteboard.service';
import { Whiteboard } from './whiteboard/whiteboard.entity'; 

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'whiteboard.db', 
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // TODO: delete for prod
      logging: false,
    }),
    TypeOrmModule.forFeature([Whiteboard]),
  ],
  controllers: [AppController],
  providers: [AppService, EventsGateway, WhiteboardService],
})
export class AppModule {}