import {Component, HostListener, Input, computed, signal} from '@angular/core';
import {
  ProjectCategoryKey,
  ProjectItem,
  ProjectScreenshotSlot,
} from '../../models/portfolio.models';
import {ArchitectureDiagramComponent} from '../architecture-diagram/architecture-diagram.component';
import {IconComponent} from '../icon/icon.component';
import {ProjectModalComponent} from '../project-modal/project-modal.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

interface ProjectFilterTab {
  key: ProjectCategoryKey;
  label: string;
}

interface LightboxState {
  slots: ProjectScreenshotSlot[];
  index: number;
  liveUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    SectionHeaderComponent,
    IconComponent,
    ProjectModalComponent,
    ArchitectureDiagramComponent,
  ],
  template: `
    <section id="projects" class="py-20 sm:py-24 bg-[#060D1A] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <div class="[&>div]:mb-0">
            <app-section-header
              sectionNumber="04"
              title="Featured Projects"
              subtitle="Full-stack .NET, Angular, enterprise financial, and AI-integrated engineering work."
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-white/10 bg-[#0B1528] self-start lg:self-auto"
          >
            @for (tab of filterTabs; track tab.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeCategory() === tab.key"
                (click)="activeCategory.set(tab.key)"
                class="px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                [class]="
                  activeCategory() === tab.key
                    ? 'bg-[#22D3EE] text-[#04101E] font-semibold'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                "
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <div class="space-y-8">
          <!-- Flagship Featured Project (SmartBudget) -->
          @for (project of featuredProjects(); track project.id) {
            <article
              class="rounded-2xl border border-[#22D3EE]/30 bg-[#0B1528] p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:border-[#22D3EE]/60"
            >
              <!-- Header & Primary Actions -->
              <div class="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
                <div class="max-w-3xl">
                  <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#22D3EE] mb-2.5">
                    <span>{{ project.categoryLabel }}</span>
                    <span class="text-white/25" aria-hidden="true">·</span>
                    <span class="text-[#94A3B8] font-sans">{{ project.role }}</span>
                  </div>

                  <h3 class="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                    {{ project.title }}
                  </h3>

                  <p class="mt-3 text-base text-[#CBD5E1] leading-relaxed">
                    {{ project.summary }}
                  </p>

                  @if (project.stackSummary) {
                    <p class="mt-3.5 text-xs sm:text-sm font-mono text-[#22D3EE] leading-relaxed">
                      {{ project.stackSummary }}
                    </p>
                  }
                </div>

                <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                  @if (project.liveUrl) {
                    <a
                      [href]="project.liveUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <app-icon name="arrow-up-right" [size]="16" />
                    </a>
                  }

                  @if (project.repoUrl) {
                    <a
                      [href]="project.repoUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#22D3EE]/45 bg-[#060D1A] text-white text-sm font-semibold hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                    >
                      <app-icon name="code" [size]="16" class="text-[#22D3EE]" />
                      <span>View Source Code</span>
                      <app-icon name="arrow-up-right" [size]="15" />
                    </a>
                  }

                  @if (project.screenshotSlots && project.screenshotSlots.length > 0) {
                    <button
                      type="button"
                      (click)="scrollToGallery()"
                      class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-white/15 bg-[#060D1A] text-white text-sm font-medium hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <app-icon name="image" [size]="16" class="text-[#22D3EE]" />
                      <span>View Screenshots</span>
                    </button>
                  }

                  <button
                    type="button"
                    (click)="selectedProject.set(project)"
                    class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-white/15 bg-[#060D1A] text-[#CBD5E1] text-sm font-medium hover:border-[#22D3EE]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Project Details</span>
                  </button>
                </div>
              </div>

              <!-- Technology Stack -->
              <div class="mt-6 flex flex-wrap items-center gap-2">
                @for (tech of project.technologies; track tech) {
                  <span
                    class="rounded-md border border-white/10 bg-[#060D1A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                  >
                    {{ tech }}
                  </span>
                }
              </div>

              <!-- Architecture + AI Integration + Key Features Grid -->
              <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <!-- Left Column: AI Highlight + Key Features -->
                <div class="lg:col-span-7 space-y-6">
                  @if (project.externalAiIntegration; as ai) {
                    <div class="rounded-xl border border-[#22D3EE]/35 bg-[#060D1A] p-5 sm:p-6">
                      <div class="flex items-center gap-2 text-xs font-mono text-[#22D3EE] mb-2">
                        <app-icon name="cpu" [size]="16" />
                        <span>AI Integration · {{ ai.serviceName }}</span>
                      </div>
                      <h4 class="font-display text-lg font-semibold text-white mb-2">
                        {{ ai.headline }}
                      </h4>
                      <div class="space-y-2">
                        @for (paragraph of ai.paragraphs; track paragraph) {
                          <p class="text-sm text-[#CBD5E1] leading-relaxed">
                            {{ paragraph }}
                          </p>
                        }
                      </div>
                    </div>
                  }

                  <div class="rounded-xl border border-white/10 bg-[#060D1A] p-5 sm:p-6">
                    <div class="flex items-center justify-between gap-4 mb-4">
                      <h4 class="font-display text-base font-semibold text-white">
                        Key Features
                      </h4>
                      <span class="text-xs font-mono text-[#22D3EE] tabular-nums">
                        {{ project.deliverables.length }} Capabilities
                      </span>
                    </div>

                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      @for (feature of project.deliverables; track feature; let idx = $index) {
                        <li class="flex items-start gap-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                          <span class="font-mono text-xs text-[#22D3EE] mt-1 tabular-nums shrink-0">
                            {{ idx + 1 < 10 ? '0' + (idx + 1) : idx + 1 }}.
                          </span>
                          <span>{{ feature }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                </div>

                <!-- Right Column: Responsive Architecture Visualization -->
                <div class="lg:col-span-5">
                  @if (project.architectureLayers && project.architectureLayers.length > 0) {
                    <app-architecture-diagram
                      [layers]="project.architectureLayers"
                      [patterns]="project.architecturePatterns ?? []"
                      [externalAi]="project.externalAiIntegration"
                    />
                  }
                </div>
              </div>

              <!-- Project Screenshots Gallery -->
              @if (project.screenshotSlots && project.screenshotSlots.length > 0) {
                <div id="smartbudget-gallery" class="mt-9 pt-7 border-t border-white/10 scroll-mt-24">
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                    <div>
                      <div class="flex items-center gap-2.5">
                        <h4 class="font-display text-lg font-semibold text-white">
                          Application Screenshots
                        </h4>
                        <span class="text-xs font-mono text-[#22D3EE] tabular-nums">
                          {{ project.screenshotSlots.length }} Screens
                        </span>
                      </div>
                      <p class="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                        Click any screenshot to inspect full-size proportions in the lightbox viewer.
                      </p>
                    </div>

                    @if (project.liveUrl) {
                      <a
                        [href]="project.liveUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#22D3EE]/50 bg-[#060D1A] text-[#22D3EE] text-sm font-semibold hover:bg-[#22D3EE] hover:text-[#04101E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                      >
                        <span>View Live Application</span>
                        <app-icon name="arrow-up-right" [size]="16" />
                      </a>
                    }
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    @for (slot of project.screenshotSlots; track slot.title; let idx = $index) {
                      @if (slot.imageUrl) {
                        <button
                          type="button"
                          (click)="openLightbox(project.screenshotSlots!, idx, project.liveUrl)"
                          [attr.aria-label]="'Open ' + slot.title + ' screenshot in lightbox'"
                          class="group text-left rounded-xl overflow-hidden border border-white/10 bg-[#060D1A] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/65 focus:outline-none focus:border-[#22D3EE] cursor-pointer"
                        >
                          <!-- Proportion-Preserving Frame (no cropping for portrait or landscape) -->
                          <div
                            class="relative w-full h-56 bg-[#040914] p-2.5 flex items-center justify-center overflow-hidden border-b border-white/10"
                          >
                            @if (!failedScreenshots().has(slot.imageUrl)) {
                              <img
                                [src]="slot.imageUrl"
                                [alt]="slot.title + ' — ' + slot.caption"
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                (error)="markScreenshotFailed(slot.imageUrl)"
                                class="max-h-full max-w-full w-auto h-auto object-contain rounded transition-transform duration-200 group-hover:scale-[1.02]"
                              />
                            } @else {
                              <div class="flex flex-col items-center justify-center text-center p-4">
                                <app-icon name="image" [size]="28" class="text-[#94A3B8] mb-2" />
                                <span class="text-xs text-[#94A3B8]">{{ slot.title }}</span>
                              </div>
                            }

                            <span
                              class="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0B1528]/90 border border-white/15 text-[#CBD5E1] group-hover:text-[#22D3EE] group-hover:border-[#22D3EE]/50 transition-colors"
                              aria-hidden="true"
                            >
                              <app-icon name="maximize" [size]="14" />
                            </span>
                          </div>

                          <div class="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-mono text-[#22D3EE] tabular-nums">
                                  0{{ idx + 1 }}
                                </span>
                                <span class="text-[11px] text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors">
                                  Expand
                                </span>
                              </div>
                              <p class="mt-1 font-display text-sm sm:text-base font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                                {{ slot.title }}
                              </p>
                              <p class="mt-1.5 text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
                                {{ slot.caption }}
                              </p>
                            </div>
                          </div>
                        </button>
                      } @else {
                        <div
                          class="rounded-xl border border-dashed border-white/15 bg-[#060D1A] p-5 flex flex-col justify-between min-h-[136px]"
                        >
                          <div class="flex items-center justify-between gap-2">
                            <p class="font-display text-sm font-semibold text-white">
                              {{ slot.title }}
                            </p>
                            <app-icon name="layers" [size]="15" class="text-[#94A3B8]" />
                          </div>
                          <p class="text-xs text-[#94A3B8] mt-3 leading-relaxed">
                            {{ slot.caption }}
                          </p>
                        </div>
                      }
                    }
                  </div>
                </div>
              }
            </article>
          }

          <!-- Secondary Projects Grid -->
          @if (otherProjects().length > 0) {
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (project of otherProjects(); track project.id) {
                <article
                  class="group rounded-xl border border-white/10 bg-[#0B1528] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/50"
                >
                  <div>
                    <div
                      class="flex items-center justify-between gap-2 text-xs font-mono text-[#22D3EE] mb-3"
                    >
                      <span>{{ project.categoryLabel }}</span>
                      <app-icon
                        [name]="project.icon ?? 'code'"
                        [size]="17"
                        class="text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors"
                      />
                    </div>

                    <h3
                      class="font-display text-xl font-semibold text-white leading-snug group-hover:text-[#22D3EE] transition-colors"
                    >
                      {{ project.title }}
                    </h3>

                    <p class="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                      {{ project.summary }}
                    </p>

                    <!-- Inline Expandable Highlights Toggle -->
                    @if (project.deliverables.length > 0) {
                      <div class="mt-4">
                        <button
                          type="button"
                          (click)="toggleHighlights(project.id)"
                          [attr.aria-expanded]="isExpanded(project.id)"
                          class="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:text-[#67E8F9] transition-colors cursor-pointer"
                        >
                          <span>{{
                            isExpanded(project.id) ? 'Hide Highlights' : 'Show Key Highlights'
                          }}</span>
                          <span
                            class="transition-transform duration-200"
                            [class]="isExpanded(project.id) ? 'rotate-180' : ''"
                          >
                            <app-icon name="chevron-down" [size]="14" />
                          </span>
                        </button>

                        @if (isExpanded(project.id)) {
                          <ul class="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                            @for (item of project.deliverables; track item) {
                              <li class="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                                <span class="font-mono text-[#22D3EE] select-none" aria-hidden="true"
                                  >—</span
                                >
                                <span>{{ item }}</span>
                              </li>
                            }
                          </ul>
                        }
                      </div>
                    }
                  </div>

                  <div class="mt-6 pt-5 border-t border-white/10 space-y-4">
                    <div class="flex flex-wrap items-center gap-2">
                      @for (tech of project.technologies; track tech) {
                        <span
                          class="rounded-md border border-white/10 bg-[#060D1A] px-2.5 py-1 text-xs font-medium text-[#CBD5E1]"
                        >
                          {{ tech }}
                        </span>
                      }
                    </div>

                    <button
                      type="button"
                      (click)="selectedProject.set(project)"
                      class="inline-flex items-center justify-between w-full px-4 py-2.5 min-h-[44px] rounded-lg border border-white/10 bg-[#060D1A] text-sm font-medium text-white hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <app-icon name="arrow-up-right" [size]="16" />
                    </button>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </div>

      <app-project-modal
        [project]="selectedProject()"
        (close)="selectedProject.set(null)"
      />

      <!-- Screenshot Lightbox Modal -->
      @if (activeLightbox(); as lb) {
        @if (lb.slots[lb.index]; as currentSlot) {
          <div
            role="dialog"
            aria-modal="true"
            [attr.aria-label]="currentSlot.title + ' screenshot preview'"
            class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#020611]/90 backdrop-blur-sm"
            (click)="closeLightbox()"
          >
            <div
              class="relative w-full max-w-5xl max-h-[94vh] rounded-2xl border border-white/15 bg-[#0B1528] p-4 sm:p-6 flex flex-col gap-4 shadow-2xl"
              (click)="$event.stopPropagation()"
            >
              <!-- Lightbox Top Bar -->
              <div class="flex items-start justify-between gap-4">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#22D3EE]">
                    <span class="tabular-nums">
                      0{{ lb.index + 1 }} / 0{{ lb.slots.length }}
                    </span>
                    <span class="text-white/25" aria-hidden="true">·</span>
                    <span>SmartBudget Application</span>
                  </div>
                  <h4 class="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                    {{ currentSlot.title }}
                  </h4>
                  <p class="mt-0.5 text-xs sm:text-sm text-[#CBD5E1]">
                    {{ currentSlot.caption }}
                  </p>
                </div>

                <button
                  type="button"
                  (click)="closeLightbox()"
                  aria-label="Close screenshot preview"
                  class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#060D1A] text-[#CBD5E1] hover:text-white hover:border-[#22D3EE]/50 transition-colors shrink-0 cursor-pointer"
                >
                  <app-icon name="close" [size]="20" />
                </button>
              </div>

              <!-- Proportion-Preserving Enlarged Screenshot -->
              <div
                class="relative flex-1 min-h-[240px] max-h-[68vh] rounded-xl border border-white/10 bg-[#040914] p-2 sm:p-4 flex items-center justify-center overflow-hidden"
              >
                @if (currentSlot.imageUrl) {
                  <img
                    [src]="currentSlot.imageUrl"
                    [alt]="currentSlot.title + ' — ' + currentSlot.caption"
                    referrerPolicy="no-referrer"
                    class="max-h-[62vh] max-w-full w-auto h-auto object-contain rounded"
                  />
                }
              </div>

              <!-- Lightbox Footer Controls -->
              <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    (click)="stepLightbox(-1)"
                    [disabled]="lb.slots.length <= 1"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-lg border border-white/15 bg-[#060D1A] text-sm font-medium text-white hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors cursor-pointer"
                  >
                    <app-icon name="chevron-left" [size]="16" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    (click)="stepLightbox(1)"
                    [disabled]="lb.slots.length <= 1"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-lg border border-white/15 bg-[#060D1A] text-sm font-medium text-white hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <app-icon name="chevron-right" [size]="16" />
                  </button>
                </div>

                <div class="flex flex-wrap items-center gap-2.5">
                  @if (lb.liveUrl) {
                    <a
                      [href]="lb.liveUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Live Application</span>
                      <app-icon name="arrow-up-right" [size]="16" />
                    </a>
                  }

                  <button
                    type="button"
                    (click)="closeLightbox()"
                    class="px-4 py-2 min-h-[44px] rounded-lg border border-white/15 text-sm font-medium text-[#CBD5E1] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
      }
    </section>
  `,
})
export class ProjectsComponent {
  private readonly _projects = signal<ProjectItem[]>([]);

  @Input({required: true})
  set projects(value: ProjectItem[]) {
    this._projects.set(value ?? []);
  }

  readonly activeCategory = signal<ProjectCategoryKey>('all');
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly activeLightbox = signal<LightboxState | null>(null);
  readonly failedScreenshots = signal<Set<string>>(new Set());
  private readonly expandedIds = signal<Set<string>>(new Set(['proj-financial-live']));

  readonly filterTabs: ProjectFilterTab[] = [
    {key: 'all', label: 'All'},
    {key: 'fullstack', label: 'Full Stack'},
    {key: 'api', label: 'Enterprise & Data'},
    {key: 'ai', label: 'AI & Automation'},
  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    const list = this._projects();
    if (category === 'all') {
      return list;
    }
    return list.filter((item) => item.category === category);
  });

  readonly featuredProjects = computed(() =>
    this.filteredProjects().filter((item) => item.featured),
  );

  readonly otherProjects = computed(() =>
    this.filteredProjects().filter((item) => !item.featured),
  );

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    const lb = this.activeLightbox();
    if (!lb) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      this.stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      this.stepLightbox(1);
    }
  }

  scrollToGallery(): void {
    const galleryEl = document.getElementById('smartbudget-gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  openLightbox(slots: ProjectScreenshotSlot[], index: number, liveUrl?: string): void {
    const validSlots = slots.filter((slot) => Boolean(slot.imageUrl));
    if (validSlots.length === 0) {
      return;
    }
    const targetSlot = slots[index];
    const mappedIndex = targetSlot ? Math.max(0, validSlots.indexOf(targetSlot)) : 0;
    this.activeLightbox.set({
      slots: validSlots,
      index: mappedIndex,
      liveUrl,
    });
  }

  stepLightbox(delta: number): void {
    this.activeLightbox.update((lb) => {
      if (!lb || lb.slots.length === 0) {
        return lb;
      }
      const nextIndex = (lb.index + delta + lb.slots.length) % lb.slots.length;
      return {...lb, index: nextIndex};
    });
  }

  closeLightbox(): void {
    this.activeLightbox.set(null);
  }

  markScreenshotFailed(url: string): void {
    this.failedScreenshots.update((current) => {
      const next = new Set(current);
      next.add(url);
      return next;
    });
  }

  isExpanded(id: string): boolean {
    return this.expandedIds().has(id);
  }

  toggleHighlights(id: string): void {
    this.expandedIds.update((current) => {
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
