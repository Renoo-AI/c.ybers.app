import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Stats Card -->
        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925] shadow-xl">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-xl bg-[#5eb4ff]/10 flex items-center justify-center border-2 border-[#5eb4ff]/30">
              <span class="material-icons text-[#5eb4ff]">military_tech</span>
            </div>
            <div>
              <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest">Total XP</h3>
              <p class="text-3xl font-black font-headline text-white">{{ gameService.xp() }}</p>
            </div>
          </div>
          <div class="w-full h-1 bg-[#202633] rounded-full overflow-hidden">
            <div class="h-full bg-[#5eb4ff]" [style.width.%]="(gameService.xp() % 1000) / 10"></div>
          </div>
        </div>

        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925] shadow-xl">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-xl bg-[#ffb45e]/10 flex items-center justify-center border-2 border-[#ffb45e]/30">
              <span class="material-icons text-[#ffb45e]">toll</span>
            </div>
            <div>
              <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest">SENTINEL BITS</h3>
              <p class="text-3xl font-black font-headline text-white">{{ gameService.bits() }}</p>
            </div>
          </div>
          <p class="text-[10px] text-slate-500 uppercase tracking-tighter">Currency for Armory Upgrades</p>
        </div>

        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925] shadow-xl">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-xl bg-[#5effb4]/10 flex items-center justify-center border-2 border-[#5effb4]/30">
              <span class="material-icons text-[#5effb4]">task_alt</span>
            </div>
            <div>
              <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest">Solved Levels</h3>
              <p class="text-3xl font-black font-headline text-white">{{ gameService.solvedLevels().length }} / 60</p>
            </div>
          </div>
          <div class="w-full h-1 bg-[#202633] rounded-full overflow-hidden">
            <div class="h-full bg-[#5effb4]" [style.width.%]="(gameService.solvedLevels().length / 60) * 100"></div>
          </div>
        </div>
      </div>

      <!-- Current Mission -->
      <div class="bg-gradient-to-br from-[#0f131d] to-[#0a0e17] p-8 rounded-3xl border-2 border-[#5eb4ff]/20 shadow-2xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
          <span class="material-icons text-[12rem]">terminal</span>
        </div>
        
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-6">
            <span class="px-3 py-1 rounded-full bg-[#5eb4ff]/10 border border-[#5eb4ff]/30 text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest">Active Mission</span>
            <span class="text-slate-500 text-xs font-bold uppercase tracking-widest">Sector: {{ gameService.currentLevel().sector }}</span>
          </div>
          
          <h2 class="text-5xl font-black font-headline text-white mb-4 tracking-tighter uppercase">
            {{ gameService.currentLevel().title }}
          </h2>
          
          <p class="text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
            {{ gameService.currentLevel().objective }}
          </p>

          <div class="flex items-center gap-4">
            <a routerLink="/desktop/training" class="px-8 py-4 bg-[#00A3FF] text-[#0a0e17] font-black font-headline rounded-xl shadow-[0_6px_0_0_#15a4ff] hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-widest text-lg">
              ENTER ARENA
            </a>
            <button class="px-8 py-4 bg-[#151925] text-white font-black font-headline rounded-xl border-2 border-[#444852] hover:bg-[#1c2231] transition-all uppercase tracking-widest text-lg">
              MISSION BRIEF
            </button>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925]">
          <h3 class="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <span class="material-icons text-[#5eb4ff] text-lg">history</span>
            Recent Solves
          </h3>
          <div class="space-y-4">
            @for (levelId of gameService.solvedLevels().slice(-3).reverse(); track levelId) {
              <div class="flex items-center justify-between p-4 bg-[#0a0e17] rounded-xl border border-white/5">
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-lg bg-[#5effb4]/10 flex items-center justify-center border border-[#5effb4]/30">
                    <span class="material-icons text-[#5effb4] text-sm">check_circle</span>
                  </div>
                  <div>
                    <p class="text-sm font-bold text-white">Level {{ levelId }} Completed</p>
                    <p class="text-[10px] text-slate-500 uppercase tracking-widest">Sector: Logic</p>
                  </div>
                </div>
                <span class="text-[#5effb4] font-black font-headline">+100 XP</span>
              </div>
            } @empty {
              <div class="text-center py-12 text-slate-500 italic">No missions completed yet.</div>
            }
          </div>
        </div>

        <div class="bg-[#0f131d] p-6 rounded-2xl border-2 border-[#151925]">
          <h3 class="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <span class="material-icons text-[#ffb45e] text-lg">bolt</span>
            Quick Actions
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <button class="p-4 bg-[#151925] rounded-xl border-2 border-[#444852] hover:border-[#5eb4ff] transition-all text-left group">
              <span class="material-icons text-[#5eb4ff] mb-2 group-hover:scale-110 transition-transform">qr_code</span>
              <p class="text-xs font-black text-white uppercase tracking-widest">Pair Device</p>
            </button>
            <button class="p-4 bg-[#151925] rounded-xl border-2 border-[#444852] hover:border-[#ffb45e] transition-all text-left group">
              <span class="material-icons text-[#ffb45e] mb-2 group-hover:scale-110 transition-transform">shopping_cart</span>
              <p class="text-xs font-black text-white uppercase tracking-widest">Armory</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard {
  gameService = inject(GameService);
}
