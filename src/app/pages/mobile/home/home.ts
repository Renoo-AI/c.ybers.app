import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';

@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <!-- Profile Card -->
      <div class="bg-gradient-to-br from-[#0f131d] to-[#0a0e17] p-8 rounded-[2.5rem] border-2 border-[#151925] shadow-2xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
          <span class="material-icons text-[10rem]">military_tech</span>
        </div>

        <div class="relative z-10 flex flex-col items-center text-center space-y-6">
          <div class="w-32 h-32 rounded-full border-4 border-[#5eb4ff] p-1 shadow-[0_0_30px_rgba(94,180,255,0.3)]">
            <div class="w-full h-full rounded-full overflow-hidden bg-[#202633]">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY" alt="Agent Avatar" class="w-full h-full object-cover">
            </div>
          </div>

          <div>
            <h2 class="text-3xl font-black font-headline text-white tracking-tighter uppercase">Agent 001</h2>
            <p class="text-xs text-[#5eb4ff] font-bold uppercase tracking-widest">Tactical Operative • Beta V</p>
          </div>

          <div class="w-full space-y-2">
            <div class="flex justify-between items-center px-2">
              <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">XP PROGRESS</span>
              <span class="text-xs font-bold text-[#5eb4ff] font-headline">{{ gameService.xp() }} XP</span>
            </div>
            <div class="w-full h-3 bg-[#202633] rounded-full overflow-hidden border-b border-white/5">
              <div class="h-full bg-gradient-to-r from-[#5eb4ff] to-[#15a4ff]" [style.width.%]="(gameService.xp() % 1000) / 10"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] flex flex-col items-center justify-center text-center space-y-2">
          <span class="material-icons text-[#ffb45e] text-3xl">toll</span>
          <p class="text-2xl font-black font-headline text-white">{{ gameService.bits() }}</p>
          <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest">BITS</p>
        </div>
        <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] flex flex-col items-center justify-center text-center space-y-2">
          <span class="material-icons text-[#5effb4] text-3xl">task_alt</span>
          <p class="text-2xl font-black font-headline text-white">{{ gameService.solvedLevels().length }}</p>
          <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest">SOLVED</p>
        </div>
      </div>

      <!-- Recent Solves -->
      <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925]">
        <h3 class="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <span class="material-icons text-[#5eb4ff] text-lg">history</span>
          Recent Solves
        </h3>
        <div class="space-y-4">
          @for (levelId of gameService.solvedLevels().slice(-3).reverse(); track levelId) {
            <div class="flex items-center justify-between p-4 bg-[#0a0e17] rounded-2xl border border-white/5">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-xl bg-[#5effb4]/10 flex items-center justify-center border border-[#5effb4]/30">
                  <span class="material-icons text-[#5effb4] text-sm">check_circle</span>
                </div>
                <div>
                  <p class="text-sm font-bold text-white">Level {{ levelId }}</p>
                  <p class="text-[8px] text-slate-500 uppercase tracking-widest">Completed</p>
                </div>
              </div>
              <span class="text-[#5effb4] font-black font-headline text-xs">+100 XP</span>
            </div>
          } @empty {
            <div class="text-center py-8 text-slate-600 text-xs italic">No missions completed yet.</div>
          }
        </div>
      </div>

      <button 
        (click)="gameService.resetProgress()"
        class="w-full py-4 bg-[#151925] text-slate-500 font-black font-headline rounded-2xl border-2 border-[#444852] hover:text-red-400 hover:border-red-400/30 transition-all uppercase tracking-widest text-xs"
      >
        RESET PROGRESS
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {
  gameService = inject(GameService);
}
