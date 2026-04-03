import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';

@Component({
  selector: 'app-log',
  imports: [],
  template: `
    <div class="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-5xl font-black font-headline text-white tracking-tighter uppercase">Agent Log</h1>
          <p class="text-slate-500 text-sm font-bold uppercase tracking-widest">Mission History & Tactical Data</p>
        </div>
        <button 
          (click)="gameService.resetProgress()"
          class="px-6 py-3 bg-[#151925] text-slate-500 font-black font-headline rounded-xl border-2 border-[#444852] hover:text-red-400 hover:border-red-400/30 transition-all uppercase tracking-widest text-xs"
        >
          RESET ALL DATA
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profile Summary -->
        <div class="lg:col-span-1 space-y-8">
          <div class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925] flex flex-col items-center text-center space-y-6">
            <div class="w-32 h-32 rounded-full border-4 border-[#5eb4ff] p-1 shadow-[0_0_30px_rgba(94,180,255,0.3)]">
              <div class="w-full h-full rounded-full overflow-hidden bg-[#202633]">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY" alt="Agent Avatar" class="w-full h-full object-cover">
              </div>
            </div>
            <div>
              <h2 class="text-2xl font-black font-headline text-white tracking-tighter uppercase">Agent 001</h2>
              <p class="text-xs text-[#5eb4ff] font-bold uppercase tracking-widest">Tactical Operative</p>
            </div>
            <div class="w-full grid grid-cols-2 gap-4">
              <div class="bg-[#151925] p-4 rounded-2xl border border-white/5">
                <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest">XP</p>
                <p class="text-xl font-black font-headline text-white">{{ gameService.xp() }}</p>
              </div>
              <div class="bg-[#151925] p-4 rounded-2xl border border-white/5">
                <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest">BITS</p>
                <p class="text-xl font-black font-headline text-white">{{ gameService.bits() }}</p>
              </div>
            </div>
          </div>

          <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] space-y-4">
            <h3 class="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
              <span class="material-icons text-[#5eb4ff] text-sm">analytics</span>
              Sector Mastery
            </h3>
            <div class="space-y-4">
              @for (sector of ['Foundations', 'Logic', 'Vulns', 'Elite']; track sector) {
                <div class="space-y-1">
                  <div class="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span class="text-slate-500">{{ sector }}</span>
                    <span class="text-[#5eb4ff]">25%</span>
                  </div>
                  <div class="w-full h-1.5 bg-[#202633] rounded-full overflow-hidden">
                    <div class="h-full bg-[#5eb4ff]" [style.width.%]="25"></div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Mission Log -->
        <div class="lg:col-span-2 bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925]">
          <h3 class="text-sm font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
            <span class="material-icons text-[#5effb4] text-lg">list_alt</span>
            Mission History
          </h3>
          
          <div class="space-y-4">
            @for (levelId of gameService.solvedLevels().reverse(); track levelId) {
              <div class="flex items-center justify-between p-6 bg-[#0a0e17] rounded-2xl border border-white/5 group hover:border-[#5eb4ff]/30 transition-all">
                <div class="flex items-center gap-6">
                  <div class="w-12 h-12 rounded-xl bg-[#5effb4]/10 flex items-center justify-center border-2 border-[#5effb4]/30">
                    <span class="material-icons text-[#5effb4]">verified</span>
                  </div>
                  <div>
                    <h4 class="text-lg font-black text-white uppercase tracking-tighter">Level {{ levelId }} Secured</h4>
                    <p class="text-xs text-slate-500 uppercase tracking-widest">Timestamp: 2026-04-03 10:00 UTC</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm font-black font-headline text-[#5effb4]">+100 XP</p>
                  <p class="text-[10px] text-slate-500 uppercase tracking-widest">+50 BITS</p>
                </div>
              </div>
            } @empty {
              <div class="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-30">
                <span class="material-icons text-6xl">folder_off</span>
                <p class="text-sm font-black uppercase tracking-widest">No mission data recorded.</p>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Log {
  gameService = inject(GameService);
}
