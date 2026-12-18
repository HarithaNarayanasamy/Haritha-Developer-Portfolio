import {Component, Input, computed, signal} from '@angular/core';
import {SkillCategoryKey, SkillGroup} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

interface SkillFilterTab {
  key: SkillCategoryKey;
  label: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  template: `
    <section id="skills" class="py-20 sm:py-24 bg-[#060D1A] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-10 sm:mb-12">
          <div class="[&>div]:mb-0">
            <app-section-header
              sectionNumber="02"
              title="Technical Skills"
              subtitle="Full-stack engineering toolkit spanning .NET backend services, Angular interfaces, databases, architecture patterns, AI, and cloud tooling."
            />
          </div>

          <!-- Interactive Category Filter Tabs -->
          <div
            role="tablist"
            aria-label="Filter skills by category"
            class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-white/10 bg-[#0B1528] self-start xl:self-auto"
          >
            @for (tab of filterTabs; track tab.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeCategory() === tab.key"
                (click)="activeCategory.set(tab.key)"
                class="px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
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

        <!-- Organized Skill Category Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (group of filteredGroups(); track group.id) {
            <article
              class="group rounded-xl border border-white/10 bg-[#0B1528] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/50"
            >
              <div>
                <div class="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p class="text-xs font-mono text-[#22D3EE] mb-1">
                      {{ group.categoryLabel }}
                    </p>
                    <h3 class="font-display text-xl font-semibold text-white">
                      {{ group.title }}
                    </h3>
                  </div>

                  <div
                    class="w-10 h-10 rounded-lg border border-white/10 bg-[#060D1A] flex items-center justify-center text-[#22D3EE] group-hover:border-[#22D3EE]/40 transition-colors shrink-0"
                  >
                    <app-icon [name]="group.icon" [size]="18" />
                  </div>
                </div>

                <p class="text-sm text-[#94A3B8] leading-relaxed">
                  {{ group.summary }}
                </p>
              </div>

              <!-- Technology Items Grid (No percentages, no static pill capsules) -->
              <div class="mt-6 pt-5 border-t border-white/10">
                <ul class="grid grid-cols-2 gap-2.5">
                  @for (skill of group.items; track skill) {
                    <li
                      class="rounded-lg border border-white/10 bg-[#060D1A] px-3 py-2 text-xs sm:text-[13px] font-medium text-[#F8FAFC] flex items-center gap-2 transition-colors duration-150 hover:border-[#22D3EE]/40"
                    >
                      <app-icon [name]="group.icon" [size]="13" class="text-[#22D3EE]" />
                      <span class="truncate">{{ skill }}</span>
                    </li>
                  }
                </ul>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  private readonly _skillGroups = signal<SkillGroup[]>([]);

  @Input({required: true})
  set skillGroups(value: SkillGroup[]) {
    this._skillGroups.set(value ?? []);
  }

  readonly activeCategory = signal<SkillCategoryKey>('all');

  readonly filterTabs: SkillFilterTab[] = [
    {key: 'all', label: 'All'},
    {key: 'backend', label: 'Backend'},
    {key: 'frontend', label: 'Frontend'},
    {key: 'database', label: 'Database'},
    {key: 'architecture', label: 'Architecture'},
    {key: 'ai', label: 'AI'},
    {key: 'cloud', label: 'Cloud & Tools'},
  ];

  readonly filteredGroups = computed(() => {
    const category = this.activeCategory();
    const groups = this._skillGroups();
    if (category === 'all') {
      return groups;
    }
    return groups.filter((group) => group.category === category);
  });
}
