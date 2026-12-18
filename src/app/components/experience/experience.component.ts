import {Component, Input, signal} from '@angular/core';
import {ExperienceEntry} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  template: `
    <section id="experience" class="py-20 sm:py-24 bg-[#0B1528] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-section-header
          sectionNumber="03"
          title="Professional Experience"
          subtitle="Vertical career timeline spanning full-stack .NET enterprise development and foundational internship training."
        />

        <!-- Vertical Timeline Container -->
        <div class="relative pl-7 sm:pl-10">
          <!-- Continuous Vertical Timeline Rail -->
          <div
            class="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-white/15"
            aria-hidden="true"
          ></div>

          <div class="space-y-8">
            @for (entry of entries; track entry.id) {
              <div class="relative">
                <!-- Timeline Node Marker -->
                <div
                  class="absolute -left-7 sm:-left-10 top-7 w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 border-[#22D3EE] bg-[#0B1528] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span class="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#22D3EE]"></span>
                </div>

                <!-- Experience Card -->
                <article
                  class="rounded-xl border border-white/10 bg-[#060D1A] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/45"
                >
                  <!-- Unboxed Metadata Line -->
                  <div
                    class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono text-[#22D3EE]"
                  >
                    <span class="inline-flex items-center gap-1.5 tabular-nums font-medium">
                      <app-icon name="calendar" [size]="14" />
                      <span>{{ entry.period }}</span>
                    </span>
                    <span class="text-white/25" aria-hidden="true">·</span>
                    <span class="tabular-nums text-[#CBD5E1]">{{ entry.duration }}</span>
                    <span class="text-white/25" aria-hidden="true">·</span>
                    <span class="font-sans text-[#94A3B8]">{{ entry.employmentType }}</span>
                  </div>

                  <div
                    class="mt-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                  >
                    <div>
                      <h3 class="font-display text-xl sm:text-2xl font-bold text-white">
                        {{ entry.organization }}
                      </h3>
                      <p class="mt-1 font-display text-base sm:text-lg font-medium text-[#CBD5E1]">
                        {{ entry.role }}
                      </p>
                      <div class="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#94A3B8]">
                        <app-icon name="map-pin" [size]="14" class="text-[#22D3EE]" />
                        <span>{{ entry.location }}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="toggleExpand(entry.id)"
                      [attr.aria-expanded]="isExpanded(entry.id)"
                      class="inline-flex items-center gap-2 self-start px-3.5 py-2 min-h-[40px] rounded-lg border border-white/10 bg-[#0B1528] text-xs font-medium text-[#CBD5E1] hover:text-white hover:border-[#22D3EE]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{{
                        isExpanded(entry.id) ? 'Hide Responsibilities' : 'Show Responsibilities'
                      }}</span>
                      <span
                        class="transition-transform duration-200"
                        [class]="isExpanded(entry.id) ? 'rotate-180' : ''"
                      >
                        <app-icon name="chevron-down" [size]="15" />
                      </span>
                    </button>
                  </div>

                  <p class="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {{ entry.summary }}
                  </p>

                  @if (isExpanded(entry.id)) {
                    <div class="mt-6 pt-5 border-t border-white/10 space-y-5">
                      <div>
                        <h4 class="text-xs font-mono text-[#22D3EE] mb-3">
                          Key Responsibilities
                        </h4>
                        <ul class="space-y-2.5">
                          @for (item of entry.highlights; track item) {
                            <li class="flex items-start gap-3 text-sm text-[#CBD5E1] leading-relaxed">
                              <span
                                class="font-mono text-[#22D3EE] mt-0.5 select-none"
                                aria-hidden="true"
                                >—</span
                              >
                              <span>{{ item }}</span>
                            </li>
                          }
                        </ul>
                      </div>

                      <div
                        class="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#94A3B8]"
                      >
                        <span class="font-medium text-white">Technologies:</span>
                        @for (tech of entry.technologies; track tech; let last = $last) {
                          <span>{{ tech }}</span>
                          @if (!last) {
                            <span class="text-white/25" aria-hidden="true">·</span>
                          }
                        }
                      </div>
                    </div>
                  }
                </article>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  @Input({required: true}) entries: ExperienceEntry[] = [];
  private readonly collapsedIds = signal<Set<string>>(new Set());

  isExpanded(id: string): boolean {
    return !this.collapsedIds().has(id);
  }

  toggleExpand(id: string): void {
    this.collapsedIds.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
}
