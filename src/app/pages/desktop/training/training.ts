import { ChangeDetectionStrategy, Component, signal, ElementRef, ViewChild, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';
import { SyncService } from '../../../services/sync.service';
import { FormsModule } from '@angular/forms';
import { animate } from 'motion';

@Component({
  selector: 'app-training',
  imports: [FormsModule],
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <!-- Left: Challenge Info -->
      <div class="lg:col-span-8 space-y-8">
        <div class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925] shadow-2xl relative overflow-hidden">
          <div class="flex items-center justify-between mb-8">
            <div class="flex items-center gap-3">
              <span class="px-3 py-1 rounded-full bg-[#5eb4ff]/10 border border-[#5eb4ff]/30 text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest">Sector: {{ gameService.currentLevel().sector }}</span>
              <span class="text-slate-500 text-xs font-bold uppercase tracking-widest">Level {{ gameService.currentLevel().id }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-icons text-[#ffb45e] text-sm">toll</span>
              <span class="text-[#ffb45e] font-black font-headline text-sm">{{ gameService.currentLevel().bits_reward }} BITS</span>
            </div>
          </div>

          <h1 class="text-4xl font-black font-headline text-white mb-6 tracking-tighter uppercase">
            {{ gameService.currentLevel().title }}
          </h1>

          <div class="bg-[#0a0e17] p-6 rounded-2xl border border-white/5 mb-8">
            <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span class="material-icons text-[#5eb4ff] text-sm">description</span>
              Mission Objective
            </h3>
            <p class="text-lg text-slate-300 leading-relaxed">
              {{ gameService.currentLevel().objective }}
            </p>
          </div>

          <!-- Flag Input -->
          <div class="space-y-4">
            <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span class="material-icons text-[#5effb4] text-sm">flag</span>
              Submit Flag
            </h3>
            <div class="flex gap-4">
              <input 
                [(ngModel)]="flagInput" 
                (keyup.enter)="submitFlag()"
                placeholder="THM{...}" 
                class="flex-1 bg-[#151925] border-2 border-[#444852] rounded-xl px-6 py-4 text-white font-mono focus:border-[#5eb4ff] outline-none transition-all placeholder:text-slate-600"
              >
              <button 
                (click)="submitFlag()"
                class="px-8 py-4 bg-[#5effb4] text-[#0a0e17] font-black font-headline rounded-xl shadow-[0_6px_0_0_#2aa7ff] hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-widest"
              >
                SUBMIT
              </button>
            </div>
            @if (feedback()) {
              <p class="text-sm font-bold animate-in zoom-in duration-300" [class.text-[#5effb4]]="isCorrect()" [class.text-red-400]="!isCorrect()">
                {{ feedback() }}
              </p>
            }
          </div>
        </div>

        <!-- Terminal Output (Mock) -->
        <div class="bg-[#0a0e17] rounded-2xl border-2 border-[#151925] p-6 font-mono text-sm overflow-hidden shadow-inner">
          <div class="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
            <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-green-500/50"></div>
            <span class="ml-2 text-slate-600 text-[10px] uppercase tracking-widest">SENTINEL_TERMINAL_V1.0</span>
          </div>
          <div class="space-y-1 text-slate-400">
            <p><span class="text-[#5eb4ff]">agent&#64;sentinel:~$</span> nmap -sV 10.10.12.45</p>
            <p>Starting Nmap 7.80 ( https://nmap.org ) at 2026-04-03 10:00 UTC</p>
            <p>Nmap scan report for 10.10.12.45</p>
            <p>Host is up (0.00045s latency).</p>
            <p>Not shown: 998 closed ports</p>
            <p>PORT   STATE SERVICE VERSION</p>
            <p>80/tcp open  http    Apache httpd 2.4.41 ((Ubuntu))</p>
            <p>22/tcp open  ssh     OpenSSH 8.2p1 Ubuntu 4ubuntu0.1</p>
            <p><span class="text-[#5eb4ff]">agent&#64;sentinel:~$</span> _</p>
          </div>
        </div>
      </div>

      <!-- Right: Byte Mascot & Hints -->
      <div class="lg:col-span-4 space-y-8">
        <!-- Byte Mascot Container -->
        <div #byteContainer class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925] flex flex-col items-center justify-center text-center relative overflow-hidden group min-h-[400px]">
          <div class="absolute inset-0 bg-gradient-to-b from-[#5eb4ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <!-- Byte Avatar -->
          <div #byteAvatar class="w-48 h-48 mb-8 relative">
            <div class="absolute inset-0 bg-[#5eb4ff]/20 rounded-full blur-3xl animate-pulse"></div>
            <img 
              [src]="getByteAvatar()" 
              alt="Byte Mascot"
              class="w-full h-full object-contain relative z-10 drop-shadow-[0_0_20px_rgba(94,180,255,0.4)]"
            >
          </div>

          <div class="relative z-10">
            <h3 class="text-xl font-black font-headline text-white mb-2 tracking-tighter uppercase">BYTE</h3>
            <p class="text-xs text-[#5eb4ff] font-bold uppercase tracking-widest mb-4">Tactical Assistant</p>
            
            <!-- Speech Bubble -->
            <div #speechBubble class="bg-[#151925] p-4 rounded-2xl border-2 border-[#444852] text-sm text-slate-300 relative animate-in zoom-in duration-500">
              <div class="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#151925] border-l-2 border-t-2 border-[#444852] rotate-45"></div>
              {{ byteMessage() }}
            </div>
          </div>
        </div>

        <!-- Hints List -->
        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925]">
          <h3 class="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <span class="material-icons text-[#ffb45e] text-lg">lightbulb</span>
            Active Hints
          </h3>
          <div class="space-y-4">
            @for (hint of activeHints(); track hint; let i = $index) {
              <div class="p-4 bg-[#0a0e17] rounded-xl border border-[#ffb45e]/20 animate-in slide-in-from-right-4 duration-500" [style.animation-delay.ms]="i * 100">
                <p class="text-xs text-slate-400 italic leading-relaxed">"{{ hint }}"</p>
              </div>
            } @empty {
              <div class="text-center py-8 text-slate-600 text-xs italic">
                Request hints from your Mobile Companion to see them here.
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Training {
  @ViewChild('byteAvatar') byteAvatar!: ElementRef;
  @ViewChild('speechBubble') speechBubble!: ElementRef;

  gameService = inject(GameService);
  private syncService = inject(SyncService);

  flagInput = '';
  feedback = signal<string | null>(null);
  isCorrect = signal<boolean>(false);
  byteMessage = signal<string>("Awaiting commands, Agent. The system is vulnerable.");
  activeHints = signal<string[]>([]);

  constructor() {
    // Listen for hint requests from mobile
    this.syncService.hintRequested$.subscribe(levelId => {
      if (levelId === this.gameService.currentLevelId()) {
        this.revealNextHint();
      }
    });

    // Listen for level solves from other device
    this.syncService.levelSolved$.subscribe(() => {
      this.onLevelSolvedExternally();
    });
  }

  getByteAvatar() {
    const skin = this.gameService.currentSkin();
    if (skin === 'neon') return 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY';
    if (skin === 'gold') return 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY';
    return 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY';
  }

  submitFlag() {
    const currentLevel = this.gameService.currentLevel();
    if (this.flagInput.trim() === currentLevel.flag) {
      this.isCorrect.set(true);
      this.feedback.set("ACCESS GRANTED. SECTOR SECURED.");
      this.byteMessage.set("Excellent work, Agent! The data is ours.");
      this.gameService.processLevelComplete(currentLevel.id);
      this.syncService.notifyLevelSolved(currentLevel.id);
      this.animateByteSuccess();
      this.flagInput = '';
      this.activeHints.set([]);
    } else {
      this.isCorrect.set(false);
      this.feedback.set("INVALID CREDENTIALS. ACCESS DENIED.");
      this.byteMessage.set("That's not it, Agent. Try another angle.");
      this.animateByteFailure();
    }
  }

  revealNextHint() {
    const currentLevel = this.gameService.currentLevel();
    const currentHints = this.activeHints();
    if (currentHints.length < currentLevel.hints.length) {
      const nextHint = currentLevel.hints[currentHints.length];
      this.activeHints.update(h => [...h, nextHint]);
      this.byteMessage.set("I've found a vulnerability. Check the hint log.");
      this.animateByteHint();
    } else {
      this.byteMessage.set("I've given you everything I have, Agent. You're on your own.");
    }
  }

  onLevelSolvedExternally() {
    this.isCorrect.set(true);
    this.feedback.set("REMOTE ACCESS DETECTED. SECTOR SECURED.");
    this.byteMessage.set("Mobile link confirmed. Level solved remotely.");
    this.animateByteSuccess();
    this.activeHints.set([]);
  }

  animateByteSuccess() {
    animate(this.byteAvatar.nativeElement, { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }, { duration: 0.5 });
  }

  animateByteFailure() {
    animate(this.byteAvatar.nativeElement, { x: [0, -10, 10, -10, 10, 0] }, { duration: 0.4 });
  }

  animateByteHint() {
    animate(this.byteAvatar.nativeElement, { y: [0, -20, 0] }, { duration: 0.5 });
  }
}
