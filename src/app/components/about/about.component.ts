import {Component, Input} from '@angular/core';
import {AboutData} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  template: `
    <section id="about" class="py-20 sm:py-24 bg-[#0B1528] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-section-header
          [sectionNumber]="data.sectionNumber"
          [title]="data.title"
          [subtitle]="data.subtitle"
        />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <!-- Biography Prose -->
          <div class="lg:col-span-7 space-y-4">
            @for (paragraph of data.paragraphs; track paragraph) {
              <p class="text-base text-[#CBD5E1] leading-[1.7] tracking-[0.005em]">
                {{ paragraph }}
              </p>
            }

            <div
              class="pt-5 mt-6 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#94A3B8]"
            >
              <span class="inline-flex items-center gap-2 text-white font-medium">
                <app-icon name="map-pin" [size]="15" class="text-[#22D3EE]" />
                <span>{{ data.location }}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>1.8 Years Professional + 1 Year .NET Internship</span>
            </div>
          </div>

          <!-- Core Focus Areas (Hairline-separated structural list) -->
          <div
            class="lg:col-span-5 rounded-xl border border-white/10 bg-[#060D1A] divide-y divide-white/10"
          >
            @for (area of data.focusAreas; track area.index) {
              <div class="p-6 transition-colors duration-200 hover:bg-white/[0.02]">
                <div class="flex items-baseline gap-3">
                  <span class="font-mono text-sm font-medium text-[#22D3EE] tabular-nums">
                    {{ area.index }}
                  </span>
                  <h3 class="font-display text-lg font-semibold text-white">
                    {{ area.title }}
                  </h3>
                </div>
                <p class="mt-2 text-sm text-[#94A3B8] leading-relaxed pl-8">
                  {{ area.description }}
                </p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  @Input({required: true}) data!: AboutData;
}
