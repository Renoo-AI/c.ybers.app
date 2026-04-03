import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-desktop-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen overflow-hidden">
      <!-- Sidebar -->
      <aside class="w-64 bg-[#0f131d] border-r-4 border-[#0a0e17] flex flex-col p-4 z-40">
        <div class="mb-8 flex items-center space-x-3">
          <div class="w-10 h-10 rounded-lg bg-[#5eb4ff]/20 flex items-center justify-center border-2 border-[#5eb4ff]">
            <span class="material-icons text-[#5eb4ff]">terminal</span>
          </div>
          <div>
            <div class="text-lg font-black text-[#5eb4ff] font-headline">SENTINEL</div>
            <div class="text-[10px] uppercase tracking-widest text-slate-500">Protocol Active</div>
          </div>
        </div>

        <nav class="space-y-4 flex-1">
          <a routerLink="/desktop/dashboard" routerLinkActive="bg-[#00A3FF] text-[#0a0e17] shadow-[0_4px_0_0_#15a4ff]" class="flex items-center space-x-3 text-slate-400 p-4 rounded-[2rem] hover:text-white transition-all font-headline font-bold text-sm">
            <span class="material-icons">grid_view</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/desktop/training" routerLinkActive="bg-[#00A3FF] text-[#0a0e17] shadow-[0_4px_0_0_#15a4ff]" class="flex items-center space-x-3 text-slate-400 p-4 rounded-[2rem] hover:text-white transition-all font-headline font-bold text-sm">
            <span class="material-icons">psychology</span>
            <span>Training</span>
          </a>
          <a routerLink="/desktop/armory" routerLinkActive="bg-[#00A3FF] text-[#0a0e17] shadow-[0_4px_0_0_#15a4ff]" class="flex items-center space-x-3 text-slate-400 p-4 rounded-[2rem] hover:text-white transition-all font-headline font-bold text-sm">
            <span class="material-icons">shield</span>
            <span>Armory</span>
          </a>
          <a routerLink="/desktop/log" routerLinkActive="bg-[#00A3FF] text-[#0a0e17] shadow-[0_4px_0_0_#15a4ff]" class="flex items-center space-x-3 text-slate-400 p-4 rounded-[2rem] hover:text-white transition-all font-headline font-bold text-sm">
            <span class="material-icons">terminal</span>
            <span>Log</span>
          </a>
          <a routerLink="/desktop/link" routerLinkActive="bg-[#00A3FF] text-[#0a0e17] shadow-[0_4px_0_0_#15a4ff]" class="flex items-center space-x-3 text-slate-400 p-4 rounded-[2rem] hover:text-white transition-all font-headline font-bold text-sm">
            <span class="material-icons">qr_code_scanner</span>
            <span>Link Mobile</span>
          </a>
        </nav>

        <div class="mt-auto p-4 bg-[#151925] rounded-xl border-2 border-[#444852]/30">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-full bg-[#5eb4ff]/20 border-2 border-[#5eb4ff] flex items-center justify-center">
              <span class="material-icons text-[#5eb4ff]">smart_toy</span>
            </div>
            <div>
              <p class="text-xs font-black font-headline text-white leading-tight">SENTINEL Beta V</p>
              <p class="text-[10px] text-[#5eb4ff]/70 uppercase tracking-tighter">Protocol Active</p>
            </div>
          </div>
          <button class="w-full py-2 bg-gradient-to-br from-[#5eb4ff] to-[#15a4ff] text-[#003151] font-black text-xs rounded-lg shadow-[0_4px_0_0_#003151] hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-widest">UPGRADE</button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto bg-[#0a0e17] relative">
        <!-- Header -->
        <header class="sticky top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#0a0e17]/80 backdrop-blur-xl border-b-4 border-[#0f131d] shadow-[0_4px_0_0_#0f131d]">
          <div class="flex items-center gap-8">
            <span class="text-2xl font-black tracking-tighter text-[#00A3FF] font-headline uppercase">SENTINEL</span>
          </div>
          <div class="flex items-center gap-6">
            <div class="flex flex-col items-end">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">XP PROGRESS</span>
                <span class="text-xs font-bold text-[#00A3FF] font-headline">{{ gameService.xp() }} XP</span>
              </div>
              <div class="w-32 h-2 bg-[#202633] rounded-full overflow-hidden border-b border-white/5">
                <div class="h-full bg-gradient-to-r from-[#5eb4ff] to-[#15a4ff]" [style.width.%]="(gameService.xp() % 1000) / 10"></div>
              </div>
            </div>
            <div class="flex items-center gap-3 bg-[#151925] px-4 py-2 rounded-lg border-2 border-[#444852] shadow-[0_2px_0_0_rgba(0,0,0,0.3)]">
              <span class="text-[#5eb4ff] font-black font-headline tracking-tighter">LVL {{ gameService.currentLevelId() }}</span>
              <span class="material-icons text-slate-500">account_circle</span>
            </div>
          </div>
        </header>

        <div class="p-8">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DesktopLayout {
  gameService = inject(GameService);
}
