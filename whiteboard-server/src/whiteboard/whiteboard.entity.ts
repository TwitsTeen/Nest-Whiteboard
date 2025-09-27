import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export class Stroke {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  width: number;
  roomId: string;
}

@Entity()
export class Whiteboard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true }) 
  roomId: string;

  @Column('simple-json', { default: '[]' })
  strokes: Stroke[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}