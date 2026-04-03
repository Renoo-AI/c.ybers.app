import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';

@Component({
  selector: 'app-armory',
  imports: [],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="text-center space-y-4">
        <h1 class="text-6xl font-black font-headline text-white tracking-tighter uppercase">Tactical Armory</h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Upgrade your tactical assistant with advanced signal processing and high-visibility skins.
        </p>
      </div>

      <div class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925] flex items-center justify-between mb-8">
        <div class="flex items-center gap-6">
          <div class="w-16 h-16 rounded-2xl bg-[#ffb45e]/10 flex items-center justify-center border-2 border-[#ffb45e]/30">
            <span class="material-icons text-[#ffb45e] text-4xl">toll</span>
          </div>
          <div>
            <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest">SENTINEL BITS</h3>
            <p class="text-4xl font-black font-headline text-white">{{ gameService.bits() }}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Current Skin</p>
          <p class="text-xl font-black font-headline text-[#5eb4ff] uppercase tracking-tighter">{{ gameService.currentSkin() }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        @for (skin of skins; track skin.id) {
          <div class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#151925] flex flex-col items-center text-center space-y-6 relative overflow-hidden group transition-all hover:border-[#5eb4ff]/50">
            <div class="w-48 h-48 rounded-2xl bg-[#5eb4ff]/10 border-2 border-[#5eb4ff]/30 overflow-hidden relative group-hover:scale-105 transition-transform">
              <div class="absolute inset-0 bg-gradient-to-br from-transparent to-[#5eb4ff]/20"></div>
              <img [src]="skin.image" [alt]="skin.name + ' Skin'" class="w-full h-full object-cover relative z-10">
            </div>

            <div class="space-y-2">
              <h4 class="text-2xl font-black font-headline text-white tracking-tighter uppercase">{{ skin.name }}</h4>
              <p class="text-sm text-slate-500 leading-relaxed">{{ skin.description }}</p>
            </div>

            <div class="w-full pt-4">
              @if (isUnlocked(skin.id)) {
                @if (isEquipped(skin.id)) {
                  <div class="w-full py-4 bg-[#5effb4]/10 text-[#5effb4] rounded-xl border-2 border-[#5effb4]/30 font-black font-headline uppercase tracking-widest text-sm">
                    EQUIPPED
                  </div>
                } @else {
                  <button 
                    (click)="gameService.setSkin(skin.id)"
                    class="w-full py-4 bg-[#151925] text-white rounded-xl border-2 border-[#444852] hover:border-[#5eb4ff] transition-all font-black font-headline uppercase tracking-widest text-sm"
                  >
                    EQUIP SKIN
                  </button>
                }
              } @else {
                <button 
                  (click)="gameService.buyUpgrade(skin.id, skin.cost)"
                  [disabled]="gameService.bits() < skin.cost"
                  class="w-full py-4 bg-[#5eb4ff] text-[#0a0e17] font-black font-headline rounded-xl shadow-[0_6px_0_0_#2aa7ff] hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-widest text-sm disabled:opacity-50 disabled:grayscale disabled:shadow-none disabled:translate-y-0"
                >
                  UNLOCK • {{ skin.cost }} BITS
                </button>
              }
            </div>

            @if (isUnlocked(skin.id)) {
              <div class="absolute top-6 right-6">
                <span class="material-icons text-[#5effb4]">verified</span>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Armory {
  gameService = inject(GameService);

  skins = [
    { 
      id: 'default', 
      name: 'Standard Protocol', 
      description: 'The base tactical assistant skin. Clean, efficient, and reliable.', 
      cost: 0, 
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY' 
    },
    { 
      id: 'neon', 
      name: 'Neon Overdrive', 
      description: 'High-visibility tactical skin with enhanced signal processing.', 
      cost: 500, 
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY' 
    },
    { 
      id: 'gold', 
      name: 'Elite Executive', 
      description: 'Premium gold-plated tactical skin for the most successful agents.', 
      cost: 2000, 
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY' 
    }
  ];

  isUnlocked(id: string) {
    return this.gameService.unlockedSkins().includes(id);
  }

  isEquipped(id: string) {
    return this.gameService.currentSkin() === id;
  }
}
