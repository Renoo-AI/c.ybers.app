import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-mobile-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex flex-col h-screen bg-[#0a0e17] text-[#ebedfb] font-body overflow-hidden">
      <!-- Top Bar -->
      <header class="bg-[#0a0e17]/80 backdrop-blur-2xl border-b-4 border-[#727581] shadow-[0_16px_32px_rgba(0,0,0,0.6)] flex justify-between items-center px-6 py-4 sticky top-0 z-50">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full border-2 border-[#5eb4ff] overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY" alt="Agent Avatar" class="w-full h-full object-cover">
          </div>
          <h1 class="text-2xl font-black text-[#00A3FF] tracking-tighter font-headline uppercase">SENTINEL</h1>
        </div>
        <div class="px-4 py-1.5 rounded-full bg-[#202633] border-2 border-[#727581]/30 flex items-center gap-2">
          <span class="font-headline font-bold text-[#00A3FF] tracking-tight uppercase text-xs">LVL {{ gameService.currentLevelId() }} • {{ gameService.xp() }} XP</span>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 overflow-y-auto p-6 pb-32">
        <router-outlet></router-outlet>
      </main>

      <!-- Bottom Nav -->
      <nav class="fixed bottom-0 w-full z-50 flex justify-around items-center pb-8 pt-4 px-4 bg-[#202633]/60 backdrop-blur-lg border-t-4 border-[#727581] rounded-t-[2rem]">
        <a routerLink="/mobile/home" routerLinkActive="bg-gradient-to-br from-[#5eb4ff] to-[#2aa7ff] text-white shadow-[0_0_15px_rgba(94,180,255,0.5)]" class="flex flex-col items-center justify-center text-[#727581] px-5 py-2 rounded-[1.5rem] transition-all active:scale-90 duration-300">
          <span class="material-icons">person</span>
          <span class="font-headline text-[10px] font-bold uppercase tracking-widest">User</span>
        </a>
        <a routerLink="/mobile/map" routerLinkActive="bg-gradient-to-br from-[#5eb4ff] to-[#2aa7ff] text-white shadow-[0_0_15px_rgba(94,180,255,0.5)]" class="flex flex-col items-center justify-center text-[#727581] px-5 py-2 rounded-[1.5rem] transition-all active:scale-90 duration-300">
          <span class="material-icons">map</span>
          <span class="font-headline text-[10px] font-bold uppercase tracking-widest">Map</span>
        </a>
        <a routerLink="/mobile/chat" routerLinkActive="bg-gradient-to-br from-[#5eb4ff] to-[#2aa7ff] text-white shadow-[0_0_15px_rgba(94,180,255,0.5)]" class="flex flex-col items-center justify-center text-[#727581] px-5 py-2 rounded-[1.5rem] transition-all active:scale-90 duration-300">
          <span class="material-icons">chat_bubble</span>
          <span class="font-headline text-[10px] font-bold uppercase tracking-widest">Chat</span>
        </a>
        <a routerLink="/mobile/store" routerLinkActive="bg-gradient-to-br from-[#5eb4ff] to-[#2aa7ff] text-white shadow-[0_0_15px_rgba(94,180,255,0.5)]" class="flex flex-col items-center justify-center text-[#727581] px-5 py-2 rounded-[1.5rem] transition-all active:scale-90 duration-300">
          <span class="material-icons">storefront</span>
          <span class="font-headline text-[10px] font-bold uppercase tracking-widest">Store</span>
        </a>
      </nav>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MobileLayout {
  gameService = inject(GameService);
}
