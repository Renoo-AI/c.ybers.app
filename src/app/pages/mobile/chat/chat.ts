import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { GameService } from '../../../services/game.service';
import { SyncService } from '../../../services/sync.service';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  id: number;
  sender: 'user' | 'byte';
  text: string;
  time: string;
}

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  template: `
    <div class="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <!-- Byte Status -->
      <div class="bg-[#0f131d] p-6 rounded-3xl border-2 border-[#151925] flex items-center gap-4 mb-8">
        <div class="w-16 h-16 rounded-full bg-[#5eb4ff]/10 border-2 border-[#5eb4ff] overflow-hidden relative">
          <div class="absolute inset-0 bg-[#5eb4ff]/20 animate-pulse"></div>
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjKSQLPnKEt7l28EAmpK0CAhL-D_ZuYuCovrSb5SPSeRlFNDjF-KB-8h91-4DwUNOj52l6C5DrQehYkAB1g-vfGf6Vbw7iaLnlkwiK_uxoK7oQJf8SkI9CiQgILiY6jVRRINMbAOjmHST9CrhYwo0AWkJ9C-5J6MCy9MOpJaQum8hddnOvj6gUfo0IwI7eGnRfhdgJYcGgZIPVy9b9RaYmmLqlTQQPn2dXHF5fc6TN6nFcrdp2bAT8QdhgGpxpKaLDm47Lc5gQ8_HY" alt="Byte Avatar" class="w-full h-full object-cover relative z-10">
        </div>
        <div>
          <h3 class="text-xl font-black font-headline text-white tracking-tighter uppercase">BYTE</h3>
          <p class="text-[10px] text-[#5eb4ff] font-bold uppercase tracking-widest">Tactical Assistant • ONLINE</p>
        </div>
      </div>

      <!-- Chat History -->
      <div class="flex-1 space-y-4 mb-8 overflow-y-auto">
        @for (msg of messages(); track msg.id) {
          <div class="flex" [class.justify-end]="msg.sender === 'user'">
            <div 
              [class.bg-[#151925]]="msg.sender === 'byte'"
              [class.bg-[#5eb4ff]]="msg.sender === 'user'"
              [class.text-white]="msg.sender === 'byte'"
              [class.text-[#0a0e17]]="msg.sender === 'user'"
              [class.rounded-tl-none]="msg.sender === 'byte'"
              [class.rounded-tr-none]="msg.sender === 'user'"
              class="max-w-[80%] p-4 rounded-2xl border-2 border-[#444852]/30 shadow-lg animate-in zoom-in duration-300"
            >
              <p class="text-sm font-bold leading-relaxed">{{ msg.text }}</p>
              <span class="text-[8px] uppercase tracking-widest opacity-50 mt-2 block">{{ msg.time }}</span>
            </div>
          </div>
        }
      </div>

      <!-- Quick Actions -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <button 
          (click)="requestHint()"
          class="p-4 bg-[#151925] rounded-2xl border-2 border-[#444852] hover:border-[#ffb45e] transition-all flex flex-col items-center gap-2 group"
        >
          <span class="material-icons text-[#ffb45e] group-hover:scale-110 transition-transform">lightbulb</span>
          <span class="text-[10px] font-black text-white uppercase tracking-widest">Request Hint</span>
        </button>
        <button 
          class="p-4 bg-[#151925] rounded-2xl border-2 border-[#444852] hover:border-[#5eb4ff] transition-all flex flex-col items-center gap-2 group"
        >
          <span class="material-icons text-[#5eb4ff] group-hover:scale-110 transition-transform">terminal</span>
          <span class="text-[10px] font-black text-white uppercase tracking-widest">System Status</span>
        </button>
      </div>

      <!-- Input Area -->
      <div class="flex gap-3">
        <input 
          [(ngModel)]="userInput" 
          (keyup.enter)="sendMessage()"
          placeholder="Type a command..." 
          class="flex-1 bg-[#151925] border-2 border-[#444852] rounded-2xl px-6 py-4 text-white font-mono focus:border-[#5eb4ff] outline-none transition-all placeholder:text-slate-600"
        >
        <button 
          (click)="sendMessage()"
          class="w-14 h-14 bg-[#5eb4ff] text-[#0a0e17] rounded-2xl flex items-center justify-center shadow-[0_4px_0_0_#2aa7ff] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <span class="material-icons">send</span>
        </button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Chat {
  gameService = inject(GameService);
  private syncService = inject(SyncService);

  userInput = '';
  messages = signal<ChatMessage[]>([
    { id: 1, sender: 'byte', text: 'Awaiting commands, Agent. The system is vulnerable.', time: '10:00 AM' }
  ]);

  sendMessage() {
    if (!this.userInput.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'user',
      text: this.userInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    this.messages.update(m => [...m, msg]);
    this.userInput = '';

    // Mock Byte response
    setTimeout(() => {
      this.messages.update(m => [...m, {
        id: Date.now() + 1,
        sender: 'byte',
        text: "I'm processing your request. The tactical data is being analyzed.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  }

  requestHint() {
    const levelId = this.gameService.currentLevelId();
    this.messages.update(m => [...m, {
      id: Date.now(),
      sender: 'user',
      text: `Requesting hint for Level ${levelId}...`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);

    this.syncService.requestHint(levelId);

    setTimeout(() => {
      this.messages.update(m => [...m, {
        id: Date.now() + 1,
        sender: 'byte',
        text: "Tactical hint sent to your Desktop Dashboard. Check the screen.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  }
}
