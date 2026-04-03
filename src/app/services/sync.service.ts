import { Injectable, signal, inject } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { GameService } from './game.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SyncService {
  private gameService = inject(GameService);
  private socket: Socket;
  sessionId = signal<string | null>(null);
  isPaired = signal<boolean>(false);
  isMobile = signal<boolean>(false);

  // Events for UI to listen to
  hintRequested$ = new Subject<number>();
  levelSolved$ = new Subject<number>();

  constructor() {
    this.socket = io(); // Connect to the same host

    this.socket.on('connect', () => {
      console.log('Connected to sync server');
    });

    this.socket.on('paired', (data: { sessionId: string }) => {
      this.sessionId.set(data.sessionId);
      this.isPaired.set(true);
      console.log('Node Paired:', data.sessionId);
    });

    this.socket.on('hint_request', (levelId: number) => {
      console.log('Hint requested for level:', levelId);
      this.hintRequested$.next(levelId);
    });

    this.socket.on('level_solved', (levelId: number) => {
      console.log('Level solved on other device:', levelId);
      this.gameService.processLevelComplete(levelId);
      this.levelSolved$.next(levelId);
    });
  }

  initDesktopSession() {
    this.isMobile.set(false);
    const id = Math.random().toString(36).substring(2, 10).toUpperCase();
    this.sessionId.set(id);
    this.socket.emit('join_room', id);
  }

  pairMobile(id: string) {
    this.isMobile.set(true);
    this.sessionId.set(id);
    this.socket.emit('join_room', id);
    this.isPaired.set(true);
  }

  requestHint(levelId: number) {
    if (this.isPaired()) {
      this.socket.emit('request_hint', { sessionId: this.sessionId(), levelId });
    }
  }

  notifyLevelSolved(levelId: number) {
    if (this.isPaired()) {
      this.socket.emit('solve_level', { sessionId: this.sessionId(), levelId });
    }
  }
}
