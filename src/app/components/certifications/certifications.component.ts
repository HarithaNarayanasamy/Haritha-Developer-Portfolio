import {Component, Input, computed, signal} from '@angular/core';
import {CertificationFilterKey, CertificationItem} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

interface CertificationFilterTab {
  key: CertificationFilterKey;
  label: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  template: `
    <section id="certifications" class="py-20 sm:py-24 bg-[#0B1528] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <div class="[&>div]:mb-0">
            <app-section-header
              sectionNumber="05"
              title="Certifications & Achievements"
              subtitle="Verified credentials across Microsoft Learn, HackerRank, Great Learning, and Qtree."
            />
          </div>

          <!-- Platform Filter Tabs -->
          <div
            role="tablist"
            aria-label="Filter certifications by platform"
            class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-white/10 bg-[#060D1A] self-start lg:self-auto"
          >
            @for (tab of filterTabs; track tab.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === tab.key"
                (click)="activeFilter.set(tab.key)"
                class="px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                [class]="
                  activeFilter() === tab.key
                    ? 'bg-[#22D3EE] text-[#04101E] font-semibold'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                "
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <div class="space-y-10">
          <!-- 1. Microsoft Learn Group (Featured Prominent Credential) -->
          @if (microsoftCerts().length > 0) {
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span
                  class="w-7 h-7 rounded-md border border-white/10 bg-[#060D1A] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="9" height="9" fill="#F25022" />
                    <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
                    <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
                    <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
                  </svg>
                </span>
                <h3 class="font-display text-lg font-semibold text-white">Microsoft</h3>
              </div>

              <div class="grid grid-cols-1 gap-6">
                @for (cert of microsoftCerts(); track cert.id) {
                  <a
                    [href]="cert.verificationUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group block rounded-2xl border border-[#22D3EE]/40 bg-[#060D1A] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/75"
                  >
                    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div class="space-y-3">
                        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#22D3EE]">
                          <span>{{ cert.issuer }}</span>
                          @for (tag of cert.highlights ?? []; track tag) {
                            <span class="text-white/25" aria-hidden="true">·</span>
                            <span class="text-[#CBD5E1] font-sans font-medium">{{ tag }}</span>
                          }
                        </div>

                        <h4
                          class="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#22D3EE] transition-colors text-balance"
                        >
                          {{ cert.title }}
                        </h4>

                        <div class="flex flex-wrap items-center gap-2 pt-1">
                          @for (tag of cert.highlights ?? []; track tag) {
                            <span
                              class="rounded-md border border-white/10 bg-[#0B1528] px-3 py-1 text-xs font-medium text-[#F8FAFC]"
                            >
                              {{ tag }}
                            </span>
                          }
                        </div>
                      </div>

                      <div class="shrink-0">
                        <span
                          class="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold group-hover:bg-[#67E8F9] transition-colors whitespace-nowrap"
                        >
                          <span>View Certificate</span>
                          <app-icon name="arrow-up-right" [size]="16" />
                        </span>
                      </div>
                    </div>
                  </a>
                }
              </div>
            </div>
          }

          <!-- 2. HackerRank Group -->
          @if (hackerrankCerts().length > 0) {
            <div>
              <div class="flex items-center justify-between gap-4 mb-4">
                <div class="flex items-center gap-3">
                  <span
                    class="w-7 h-7 rounded-md border border-white/10 bg-[#060D1A] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <polygon
                        points="12 2 21 7 21 17 12 22 3 17 3 7"
                        stroke="#2EC866"
                        stroke-width="2"
                      />
                      <path d="M9 8v8M15 8v8M9 12h6" stroke="#2EC866" stroke-width="2" />
                    </svg>
                  </span>
                  <h3 class="font-display text-lg font-semibold text-white">HackerRank</h3>
                </div>
                <span class="text-xs font-mono text-[#94A3B8] tabular-nums">
                  {{ hackerrankCerts().length }} Certificates
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                @for (cert of hackerrankCerts(); track cert.id) {
                  <a
                    [href]="cert.verificationUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group rounded-xl border border-white/10 bg-[#060D1A] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/55"
                  >
                    <div>
                      <div class="flex items-center justify-between gap-3 mb-3">
                        <span class="text-xs font-mono text-[#22D3EE]">
                          {{ cert.issuer }}
                        </span>
                        <app-icon
                          name="award"
                          [size]="17"
                          class="text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors"
                        />
                      </div>

                      <h4
                        class="font-display text-lg font-semibold text-white group-hover:text-[#22D3EE] transition-colors leading-snug"
                      >
                        {{ cert.title }}
                      </h4>
                    </div>

                    <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <span class="text-sm font-medium text-[#CBD5E1] group-hover:text-white transition-colors">
                        View Certificate
                      </span>
                      <app-icon
                        name="arrow-up-right"
                        [size]="16"
                        class="text-[#22D3EE] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </a>
                }
              </div>
            </div>
          }

          <!-- 3. Great Learning Group -->
          @if (greatLearningCerts().length > 0) {
            <div>
              <div class="flex items-center justify-between gap-4 mb-4">
                <div class="flex items-center gap-3">
                  <span
                    class="w-7 h-7 rounded-md border border-white/10 bg-[#060D1A] flex items-center justify-center text-[#22D3EE] shrink-0"
                    aria-hidden="true"
                  >
                    <app-icon name="award" [size]="15" />
                  </span>
                  <h3 class="font-display text-lg font-semibold text-white">Great Learning</h3>
                </div>
                <span class="text-xs font-mono text-[#94A3B8] tabular-nums">
                  {{ greatLearningCerts().length }}
                  {{ greatLearningCerts().length === 1 ? 'Certificate' : 'Certificates' }}
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                @for (cert of greatLearningCerts(); track cert.id) {
                  <a
                    [href]="cert.verificationUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group rounded-xl border border-white/10 bg-[#060D1A] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/55"
                  >
                    <div>
                      <div class="flex items-center justify-between gap-3 mb-3">
                        <span class="text-xs font-mono text-[#22D3EE]">
                          {{ cert.issuer }}
                        </span>
                        <app-icon
                          name="award"
                          [size]="17"
                          class="text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors"
                        />
                      </div>

                      <h4
                        class="font-display text-lg font-semibold text-white group-hover:text-[#22D3EE] transition-colors leading-snug"
                      >
                        {{ cert.title }}
                      </h4>
                    </div>

                    <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <span class="text-sm font-medium text-[#CBD5E1] group-hover:text-white transition-colors">
                        View Certificate
                      </span>
                      <app-icon
                        name="arrow-up-right"
                        [size]="16"
                        class="text-[#22D3EE] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </a>
                }
              </div>
            </div>
          }

          <!-- 4. Qtree Institution Certification (No online verification link) -->
          @if (qtreeCerts().length > 0) {
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span
                  class="w-7 h-7 rounded-md border border-white/10 bg-[#060D1A] flex items-center justify-center text-[#22D3EE] shrink-0"
                  aria-hidden="true"
                >
                  <app-icon name="code" [size]="15" />
                </span>
                <h3 class="font-display text-lg font-semibold text-white">Qtree</h3>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                @for (cert of qtreeCerts(); track cert.id) {
                  <article
                    class="rounded-xl border border-white/10 bg-[#060D1A] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/45"
                  >
                    <div>
                      <div class="flex items-center justify-between gap-3 mb-3">
                        <span class="text-xs font-mono text-[#22D3EE]">
                          {{ cert.issuer }}
                        </span>
                        <app-icon name="award" [size]="17" class="text-[#94A3B8]" />
                      </div>

                      <h4 class="font-display text-lg font-semibold text-white leading-snug">
                        {{ cert.title }}
                      </h4>
                    </div>

                    <div class="mt-6 pt-4 border-t border-white/10">
                      <span class="text-xs text-[#94A3B8]">
                        Issuing Institution: {{ cert.issuer }}
                      </span>
                    </div>
                  </article>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class CertificationsComponent {
  private readonly _certifications = signal<CertificationItem[]>([]);

  @Input({required: true})
  set certifications(value: CertificationItem[]) {
    this._certifications.set(value ?? []);
  }

  readonly activeFilter = signal<CertificationFilterKey>('all');

  readonly filterTabs: CertificationFilterTab[] = [
    {key: 'all', label: 'All'},
    {key: 'microsoft', label: 'Microsoft'},
    {key: 'hackerrank', label: 'HackerRank'},
    {key: 'greatlearning', label: 'Great Learning'},
    {key: 'qtree', label: 'Qtree'},
  ];

  private readonly visibleCerts = computed(() => {
    const filter = this.activeFilter();
    const list = this._certifications();
    if (filter === 'all') {
      return list;
    }
    return list.filter((cert) => cert.platform === filter);
  });

  readonly microsoftCerts = computed(() =>
    this.visibleCerts().filter((cert) => cert.platform === 'microsoft'),
  );

  readonly hackerrankCerts = computed(() =>
    this.visibleCerts().filter((cert) => cert.platform === 'hackerrank'),
  );

  readonly greatLearningCerts = computed(() =>
    this.visibleCerts().filter((cert) => cert.platform === 'greatlearning'),
  );

  readonly qtreeCerts = computed(() =>
    this.visibleCerts().filter((cert) => cert.platform === 'qtree'),
  );
}
