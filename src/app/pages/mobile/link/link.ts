import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { SyncService } from '../../../services/sync.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-link',
  imports: [FormsModule],
  template: `
    <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="text-center space-y-2">
        <h2 class="text-4xl font-black font-headline text-white tracking-tighter uppercase">Tactical Link</h2>
        <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">Synchronize your session</p>
      </div>

      @if (syncService.isPaired()) {
        <div class="bg-[#0f131d] p-8 rounded-3xl border-2 border-[#5effb4]/20 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
          <div class="w-24 h-24 rounded-full bg-[#5effb4]/10 border-4 border-[#5effb4] flex items-center justify-center">
            <span class="material-icons text-[#5effb4] text-5xl">link</span>
          </div>
          <div>
            <h3 class="text-2xl font-black font-headline text-white mb-2 uppercase tracking-tighter">LINK ESTABLISHED</h3>
            <p class="text-slate-400 text-sm">Your devices are now synchronized. Tactical data is flowing.</p>
          </div>
          <div class="px-6 py-2 bg-[#151925] rounded-full border-2 border-[#444852] text-[10px] font-black text-[#5eb4ff] uppercase tracking-widest">
            Session: {{ syncService.sessionId() }}
          </div>
          <button 
            (click)="disconnect()"
            class="w-full py-4 bg-[#151925] text-red-400 font-black font-headline rounded-2xl border-2 border-red-400/30 hover:bg-red-400/10 transition-all uppercase tracking-widest"
          >
            DISCONNECT
          </button>
        </div>
      } @else {
        <div class="space-y-8">
          <!-- Mock Scanner UI -->
          <div class="aspect-square bg-[#0f131d] rounded-3xl border-4 border-[#5eb4ff]/30 relative overflow-hidden flex flex-col items-center justify-center group">
            <div class="absolute inset-0 bg-gradient-to-b from-transparent via-[#5eb4ff]/10 to-transparent animate-scan"></div>
            <div class="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-[#5eb4ff]"></div>
            <div class="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-[#5eb4ff]"></div>
            <div class="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-[#5eb4ff]"></div>
            <div class="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-[#5eb4ff]"></div>
            
            <span class="material-icons text-[#5eb4ff] text-6xl mb-4 group-hover:scale-110 transition-transform">qr_code_scanner</span>
            <p class="text-xs font-black text-white uppercase tracking-widest">Scanning for Node...</p>
          </div>

          <div class="space-y-4">
            <div class="flex items-center gap-4">
              <div class="h-px flex-1 bg-[#444852]/30"></div>
              <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">OR ENTER MANUALLY</span>
              <div class="h-px flex-1 bg-[#444852]/30"></div>
            </div>

            <div class="flex gap-3">
              <input 
                [(ngModel)]="manualSid" 
                placeholder="SESSION ID" 
                class="flex-1 bg-[#151925] border-2 border-[#444852] rounded-2xl px-6 py-4 text-white font-mono focus:border-[#5eb4ff] outline-none transition-all placeholder:text-slate-600 uppercase tracking-widest"
              >
              <button 
                (click)="pairManually()"
                class="w-14 h-14 bg-[#5eb4ff] text-[#0a0e17] rounded-2xl flex items-center justify-center shadow-[0_4px_0_0_#2aa7ff] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <span class="material-icons">link</span>
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes scan {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(100%); }
    }
    .animate-scan {
      animation: scan 2s linear infinite;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Link implements OnInit {
  syncService = inject(SyncService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  manualSid = '';

  ngOnInit() {
    // Check for session ID in URL (from QR scan)
    this.route.queryParams.subscribe(params => {
      if (params['sid']) {
        this.syncService.pairMobile(params['sid']);
      }
    });
  }

  pairManually() {
    if (this.manualSid.trim()) {
      this.syncService.pairMobile(this.manualSid.trim().toUpperCase());
    }
  }

  disconnect() {
    // Basic disconnect logic
    window.location.reload();
  }
}
