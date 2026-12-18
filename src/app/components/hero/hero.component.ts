import {Component, EventEmitter, Input, Output, inject, signal} from '@angular/core';
import {HeroData} from '../../models/portfolio.models';
import {ResumeDownloadService} from '../../services/resume-download.service';
import {IconComponent} from '../icon/icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section id="home" class="relative pt-14 pb-16 sm:pt-20 sm:pb-24 bg-[#060D1A]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <!-- Left Column: Typography & Primary Action -->
          <div class="lg:col-span-7 flex flex-col justify-center animate-enter">
            <div class="flex items-center gap-2 text-sm text-[#94A3B8] mb-5">
              <app-icon name="map-pin" [size]="15" class="text-[#22D3EE]" />
              <span>{{ data.location }}</span>
            </div>

            <h1
              class="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance"
            >
              {{ data.name }}
            </h1>

            <p
              class="mt-4 font-display text-lg sm:text-xl font-semibold text-[#22D3EE] leading-snug text-balance"
            >
              {{ data.headline }}
            </p>

            <p
              class="mt-6 text-base sm:text-[17px] text-[#CBD5E1] leading-[1.7] max-w-2xl tracking-[0.005em]"
            >
              {{ data.introduction }}
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                (click)="navigateToSection.emit('projects')"
                class="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{{ data.primaryCtaLabel }}</span>
                <app-icon name="arrow-right" [size]="16" />
              </button>

              <a
                [href]="data.resumeUrl"
                [attr.download]="data.resumeFileName"
                (click)="onDownloadResume($event)"
                class="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#22D3EE]/45 bg-[#0B1528] text-white text-sm font-semibold hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <app-icon name="download" [size]="16" class="text-[#22D3EE]" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                (click)="navigateToSection.emit('contact')"
                class="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-white/15 bg-[#0B1528] text-white text-sm font-medium hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{{ data.secondaryCtaLabel }}</span>
              </button>
            </div>
          </div>

          <!-- Right Column: Architectural Visual -->
          <div class="lg:col-span-5 animate-enter-delay-1">
            <div
              class="relative h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B1528]"
            >
              @if (!imageError()) {
                <img
                  [src]="data.visualUrl"
                  [alt]="data.visualAlt"
                  referrerPolicy="no-referrer"
                  (error)="imageError.set(true)"
                  class="w-full h-full object-cover lg:h-full"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-[#060D1A]/60 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                ></div>
              } @else {
                <!-- Intentional Architectural Fallback -->
                <div
                  class="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B1528] to-[#060D1A] text-center"
                >
                  <app-icon name="layers" [size]="36" class="text-[#22D3EE] mb-3" />
                  <p class="font-display text-base font-semibold text-white">
                    {{ data.name }}
                  </p>
                  <p class="mt-1 text-xs text-[#94A3B8]">
                    .NET Full Stack Architecture
                  </p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Full-Width Experience & Location Summary Strip -->
        <div
          class="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-enter-delay-2"
        >
          @for (item of data.highlights; track item.label) {
            <div class="rounded-xl border border-white/10 bg-[#0B1528] px-6 py-5">
              <div class="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                {{ item.value }}
              </div>
              <div class="mt-1 text-sm font-medium text-[#22D3EE]">
                {{ item.label }}
              </div>
              <div class="mt-1 text-xs text-[#94A3B8]">
                {{ item.context }}
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  @Input({required: true}) data!: HeroData;
  @Output() readonly navigateToSection = new EventEmitter<string>();

  private readonly resumeDownloader = inject(ResumeDownloadService);
  readonly imageError = signal(false);

  onDownloadResume(event: MouseEvent): void {
    event.preventDefault();
    void this.resumeDownloader.download(this.data.resumeUrl, this.data.resumeFileName);
  }
}
