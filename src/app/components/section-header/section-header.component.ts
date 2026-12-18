import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div class="max-w-3xl mb-10 sm:mb-12">
      <div class="flex items-center gap-3 text-sm font-mono text-[#22D3EE] mb-2">
        <span class="tabular-nums">{{ sectionNumber }}.</span>
        <span class="h-px w-8 bg-[#22D3EE]/40" aria-hidden="true"></span>
      </div>
      <h2
        class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
      >
        {{ title }}
      </h2>
      @if (subtitle) {
        <p class="mt-3 text-base text-[#94A3B8] leading-relaxed">
          {{ subtitle }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  @Input({required: true}) sectionNumber!: string;
  @Input({required: true}) title!: string;
  @Input() subtitle = '';
}
