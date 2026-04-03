import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';
import { LEVELS } from '../../../data/levels';

@Component({
  selector: 'app-map',
  imports: [],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="text-center space-y-2">
        <h2 class="text-4xl font-black font-headline text-white tracking-tighter uppercase">Progress Tree</h2>
        <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">Sector: Foundations to Elite</p>
      </div>

      <div class="relative py-12">
        <!-- Connecting Line -->
        <div class="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#5eb4ff] via-[#5effb4] to-[#ffb45e] opacity-20"></div>

        <div class="space-y-16 relative z-10">
          @for (level of levels; track level.id) {
            <div class="flex flex-col items-center group">
              <!-- Level Node -->
              <div 
                [class.bg-[#5effb4]]="isSolved(level.id)" 
                [class.bg-[#00A3FF]]="isCurrent(level.id)"
                [class.bg-[#202633]]="!isSolved(level.id) && !isCurrent(level.id)"
                class="w-16 h-16 rounded-full border-4 border-[#0a0e17] shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-500 relative"
                [class.scale-125]="isCurrent(level.id)"
                [class.shadow-[0_0_30px_rgba(94,180,255,0.6)]]="isCurrent(level.id)"
              >
                @if (isSolved(level.id)) {
                  <span class="material-icons text-[#0a0e17] text-2xl font-black">check</span>
                } @else if (isCurrent(level.id)) {
                  <span class="material-icons text-white text-2xl animate-pulse">bolt</span>
                } @else {
                  <span class="text-slate-500 font-black font-headline text-lg">{{ level.id }}</span>
                }

                <!-- Tooltip/Label -->
                <div class="absolute left-20 bg-[#151925] px-4 py-2 rounded-xl border-2 border-[#444852] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  <p class="text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest">{{ level.sector }}</p>
                  <p class="text-xs font-bold text-white">{{ level.title }}</p>
                </div>
              </div>

              <!-- Sector Label -->
              @if (level.id % 15 === 1) {
                <div class="absolute -left-4 bg-[#0a0e17] px-4 py-1 rounded-full border-2 border-[#5eb4ff]/30 text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest -rotate-90 origin-left translate-y-8">
                  {{ level.sector }}
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Map {
  gameService = inject(GameService);
  levels = LEVELS;

  isSolved(id: number) {
    return this.gameService.solvedLevels().includes(id);
  }

  isCurrent(id: number) {
    return this.gameService.currentLevelId() === id;
  }
}
