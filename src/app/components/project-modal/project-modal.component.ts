import {Component, EventEmitter, HostListener, Input, Output} from '@angular/core';
import {ProjectItem} from '../../models/portfolio.models';
import {ArchitectureDiagramComponent} from '../architecture-diagram/architecture-diagram.component';
import {IconComponent} from '../icon/icon.component';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [IconComponent, ArchitectureDiagramComponent],
  template: `
    @if (project; as item) {
      <div
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'modal-title-' + item.id"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020611]/80 backdrop-blur-sm"
        (click)="onBackdropClick($event)"
      >
        <div
          class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0B1528] p-6 sm:p-8 shadow-2xl"
          (click)="$event.stopPropagation()"
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-xs font-mono text-[#22D3EE]">
                {{ item.categoryLabel }}
                <span class="mx-2 text-white/25" aria-hidden="true">·</span>
                <span class="text-[#94A3B8] font-sans">{{ item.role }}</span>
              </p>
              <h3
                [id]="'modal-title-' + item.id"
                class="mt-2 font-display text-xl sm:text-2xl font-bold text-white text-balance"
              >
                {{ item.title }}
              </h3>
            </div>

            <button
              type="button"
              (click)="close.emit()"
              aria-label="Close project details"
              class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-[#CBD5E1] hover:text-white hover:border-[#22D3EE]/50 transition-colors shrink-0 cursor-pointer"
            >
              <app-icon name="close" [size]="20" />
            </button>
          </div>

          <p class="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            {{ item.summary }}
          </p>

          <!-- AI Integration Highlight (if applicable) -->
          @if (item.externalAiIntegration; as ai) {
            <div class="mt-6 rounded-xl border border-[#22D3EE]/35 bg-[#060D1A] p-5">
              <div class="flex items-center gap-2 text-xs font-mono text-[#22D3EE] mb-2">
                <app-icon name="cpu" [size]="15" />
                <span>AI Integration · {{ ai.serviceName }}</span>
              </div>
              <h4 class="font-display text-base font-semibold text-white mb-2">
                {{ ai.headline }}
              </h4>
              <div class="space-y-2">
                @for (paragraph of ai.paragraphs; track paragraph) {
                  <p class="text-sm text-[#CBD5E1] leading-relaxed">{{ paragraph }}</p>
                }
              </div>
            </div>
          }

          <!-- Architecture Visualization (if applicable) -->
          @if (item.architectureLayers && item.architectureLayers.length > 0) {
            <div class="mt-6">
              <app-architecture-diagram
                [layers]="item.architectureLayers"
                [patterns]="item.architecturePatterns ?? []"
                [externalAi]="item.externalAiIntegration"
              />
            </div>
          } @else {
            <div class="mt-6">
              <h4 class="text-xs font-mono text-[#22D3EE] mb-1.5">Technical Overview</h4>
              <p class="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {{ item.architectureOverview }}
              </p>
            </div>
          }

          <!-- Key Features / Highlights -->
          <div class="mt-6">
            <h4 class="text-xs font-mono text-[#22D3EE] mb-3">
              {{ item.featured ? 'Key Features' : 'Key Highlights' }}
            </h4>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              @for (deliverable of item.deliverables; track deliverable; let idx = $index) {
                <li class="flex items-start gap-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  <span class="font-mono text-xs text-[#22D3EE] mt-1 tabular-nums shrink-0">
                    {{ idx + 1 < 10 ? '0' + (idx + 1) : idx + 1 }}.
                  </span>
                  <span>{{ deliverable }}</span>
                </li>
              }
            </ul>
          </div>

          <!-- Screenshots Section -->
          @if (item.screenshotSlots && item.screenshotSlots.length > 0) {
            <div class="mt-6 pt-5 border-t border-white/10">
              <h4 class="text-xs font-mono text-[#22D3EE] mb-3">Application Screenshots</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                @for (slot of item.screenshotSlots; track slot.title) {
                  @if (slot.imageUrl) {
                    <div class="rounded-lg overflow-hidden border border-white/10 bg-[#060D1A] flex flex-col">
                      <div class="h-36 bg-[#040914] p-2 flex items-center justify-center border-b border-white/10">
                        <img
                          [src]="slot.imageUrl"
                          [alt]="slot.title + ' — ' + slot.caption"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          class="max-h-full max-w-full w-auto h-auto object-contain rounded"
                        />
                      </div>
                      <div class="px-3 py-2.5">
                        <p class="text-xs text-white font-semibold">{{ slot.title }}</p>
                        <p class="mt-1 text-[11px] text-[#94A3B8] leading-snug">{{ slot.caption }}</p>
                      </div>
                    </div>
                  } @else {
                    <div
                      class="rounded-lg border border-dashed border-white/15 bg-[#060D1A] p-4 flex flex-col justify-between min-h-[112px]"
                    >
                      <p class="text-xs font-semibold text-white">{{ slot.title }}</p>
                      <p class="text-[11px] text-[#94A3B8] mt-2 leading-relaxed">
                        {{ slot.caption }}
                      </p>
                    </div>
                  }
                }
              </div>
            </div>
          } @else if (item.screenshotUrl) {
            <div class="mt-6 rounded-xl overflow-hidden border border-white/10 bg-[#060D1A]">
              <img
                [src]="item.screenshotUrl"
                [alt]="item.title + ' preview'"
                referrerPolicy="no-referrer"
                class="w-full h-auto object-cover"
              />
            </div>
          }

          <!-- Tech Stack -->
          <div class="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
            @for (tech of item.technologies; track tech) {
              <span
                class="rounded-md border border-white/10 bg-[#060D1A] px-2.5 py-1 text-xs font-medium text-[#CBD5E1]"
              >
                {{ tech }}
              </span>
            }
          </div>

          <!-- Actions (Live / Repo links remain hidden unless provided) -->
          <div class="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-3">
              @if (item.liveUrl) {
                <a
                  [href]="item.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors"
                >
                  <span>Live Demo</span>
                  <app-icon name="arrow-up-right" [size]="16" />
                </a>
              }
              @if (item.repoUrl) {
                <a
                  [href]="item.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-white/15 text-white text-sm font-medium hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors"
                >
                  <span>View Source Code</span>
                  <app-icon name="arrow-up-right" [size]="16" />
                </a>
              }
            </div>

            <button
              type="button"
              (click)="close.emit()"
              class="px-4 py-2.5 min-h-[44px] rounded-lg border border-white/10 text-sm font-medium text-[#CBD5E1] hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProjectModalComponent {
  @Input() project: ProjectItem | null = null;
  @Output() readonly close = new EventEmitter<void>();

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.project) {
      this.close.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
