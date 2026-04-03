import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GameService } from '../../../services/game.service';

@Component({
  selector: 'app-store',
  imports: [],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="text-center space-y-2">
        <h2 class="text-4xl font-black font-headline text-white tracking-tighter uppercase">Upgrade Vault</h2>
        <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">Enhance your tactical assistant</p>
      </div>

      <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] flex items-center justify-between mb-8">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-[#ffb45e]/10 flex items-center justify-center border-2 border-[#ffb45e]/30">
            <span class="material-icons text-[#ffb45e]">toll</span>
          </div>
          <div>
            <h3 class="text-xs font-black text-slate-500 uppercase tracking-widest">SENTINEL BITS</h3>
            <p class="text-2xl font-black font-headline text-white">{{ gameService.bits() }}</p>
          </div>
        </div>
        <button class="px-4 py-2 bg-[#151925] rounded-xl border-2 border-[#444852] text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest">EARN MORE</button>
      </div>

      <div class="grid grid-cols-1 gap-6">
        @for (skin of skins; track skin.id) {
          <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] flex items-center gap-6 relative overflow-hidden group">
            <div class="w-24 h-24 rounded-2xl bg-[#5eb4ff]/10 border-2 border-[#5eb4ff]/30 overflow-hidden relative">
              <div class="absolute inset-0 bg-gradient-to-br from-transparent to-[#5eb4ff]/20"></div>
              <img [src]="skin.image" class="w-full h-full object-cover relative z-10">
            </div>

            <div class="flex-1 space-y-2">
              <h4 class="text-xl font-black font-headline text-white tracking-tighter uppercase">{{ skin.name }}</h4>
              <p class="text-xs text-slate-500 leading-relaxed">{{ skin.description }}</p>
              
              <div class="flex items-center gap-4 pt-2">
                @if (isUnlocked(skin.id)) {
                  @if (isEquipped(skin.id)) {
                    <span class="px-4 py-2 bg-[#5effb4]/10 text-[#5effb4] rounded-xl border border-[#5effb4]/30 text-[10px] font-black uppercase tracking-widest">EQUIPPED</span>
                  } @else {
                    <button 
                      (click)="gameService.setSkin(skin.id)"
                      class="px-4 py-2 bg-[#151925] text-white rounded-xl border-2 border-[#444852] hover:border-[#5eb4ff] transition-all text-[10px] font-black uppercase tracking-widest"
                    >
                      EQUIP
                    </button>
                  }
                } @else {
                  <button 
                    (click)="gameService.buyUpgrade(skin.id, skin.cost)"
                    [disabled]="gameService.bits() < skin.cost"
                    class="px-6 py-2 bg-[#5eb4ff] text-[#0a0e17] font-black font-headline rounded-xl shadow-[0_4px_0_0_#2aa7ff] hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-widest text-[10px] disabled:opacity-50 disabled:grayscale disabled:shadow-none disabled:translate-y-0"
                  >
                    BUY • {{ skin.cost }} BITS
                  </button>
                }
              </div>
            </div>

            @if (isUnlocked(skin.id)) {
              <div class="absolute top-4 right-4">
                <span class="material-icons text-[#5effb4] text-sm">verified</span>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Store {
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

  constructor(public gameService: GameService) {}

  isUnlocked(id: string) {
    return this.gameService.unlockedSkins().includes(id);
  }

  isEquipped(id: string) {
    return this.gameService.currentSkin() === id;
  }
}
