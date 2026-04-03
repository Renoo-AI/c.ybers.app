import { ChangeDetectionStrategy, Component, ElementRef, ViewChild, AfterViewInit, inject } from '@angular/core';
import { SyncService } from '../../../services/sync.service';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-link',
  imports: [],
  template: `
    <div class="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="text-center space-y-4">
        <h1 class="text-6xl font-black font-headline text-white tracking-tighter uppercase">Node Pairing</h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Establish a secure tactical link with your Mobile Companion. Scan the QR code below to synchronize your session.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- QR Code Container -->
        <div class="bg-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(94,180,255,0.3)] relative group">
          <div class="absolute inset-0 bg-[#5eb4ff]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <canvas #qrCanvas class="w-full aspect-square relative z-10"></canvas>
          
          @if (syncService.isPaired()) {
            <div class="absolute inset-0 bg-[#0a0e17]/90 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center text-center p-8 z-20 animate-in fade-in duration-500">
              <div class="w-20 h-20 rounded-full bg-[#5effb4]/20 border-4 border-[#5effb4] flex items-center justify-center mb-6">
                <span class="material-icons text-[#5effb4] text-4xl">link</span>
              </div>
              <h3 class="text-2xl font-black font-headline text-white mb-2 uppercase tracking-tighter">LINK ESTABLISHED</h3>
              <p class="text-slate-400 text-sm">Your devices are now synchronized. Tactical data is flowing.</p>
            </div>
          }
        </div>

        <!-- Instructions -->
        <div class="space-y-8">
          <div class="space-y-6">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-[#5eb4ff]/10 border-2 border-[#5eb4ff] flex items-center justify-center flex-shrink-0">
                <span class="text-[#5eb4ff] font-black font-headline">01</span>
              </div>
              <div>
                <h4 class="text-lg font-black text-white uppercase tracking-widest mb-1">Open Mobile App</h4>
                <p class="text-slate-500 text-sm">Launch the SENTINEL companion on your mobile device.</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-[#5eb4ff]/10 border-2 border-[#5eb4ff] flex items-center justify-center flex-shrink-0">
                <span class="text-[#5eb4ff] font-black font-headline">02</span>
              </div>
              <div>
                <h4 class="text-lg font-black text-white uppercase tracking-widest mb-1">Navigate to Link</h4>
                <p class="text-slate-500 text-sm">Go to the 'Link' tab and activate the Tactical Scanner.</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-[#5eb4ff]/10 border-2 border-[#5eb4ff] flex items-center justify-center flex-shrink-0">
                <span class="text-[#5eb4ff] font-black font-headline">03</span>
              </div>
              <div>
                <h4 class="text-lg font-black text-white uppercase tracking-widest mb-1">Scan QR Code</h4>
                <p class="text-slate-500 text-sm">Point your camera at the QR code on this screen.</p>
              </div>
            </div>
          </div>

          <div class="p-6 bg-[#0f131d] rounded-2xl border-2 border-[#151925] flex items-center justify-between">
            <div>
              <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Session ID</p>
              <p class="text-xl font-black font-headline text-[#5eb4ff] tracking-widest">{{ syncService.sessionId() }}</p>
            </div>
            <button class="p-2 text-slate-500 hover:text-white transition-colors">
              <span class="material-icons">content_copy</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Link implements AfterViewInit {
  @ViewChild('qrCanvas') qrCanvas!: ElementRef<HTMLCanvasElement>;

  syncService = inject(SyncService);

  constructor() {
    this.syncService.initDesktopSession();
  }

  ngAfterViewInit() {
    this.generateQR();
  }

  async generateQR() {
    const sessionId = this.syncService.sessionId();
    if (sessionId && this.qrCanvas) {
      // Create a URL that mobile can parse
      const url = `${window.location.origin}/mobile/link?sid=${sessionId}`;
      try {
        await QRCode.toCanvas(this.qrCanvas.nativeElement, url, {
          width: 400,
          margin: 2,
          color: {
            dark: '#0a0e17',
            light: '#ffffff'
          }
        });
      } catch (err) {
        console.error('QR Generation Error:', err);
      }
    }
  }
}
