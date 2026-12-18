import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NavItem, SocialLink} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IconComponent],
  template: `
    <footer class="border-t border-white/10 bg-[#060D1A] py-10">
      <div
        class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div class="space-y-1">
          <p class="font-display text-sm font-medium text-white">
            &copy; 2026 {{ name }}. All Rights Reserved.
          </p>
          <p class="text-xs text-[#94A3B8]">
            .NET Full Stack Developer · {{ location }}
          </p>
        </div>

        <nav aria-label="Footer Navigation" class="flex flex-wrap items-center gap-x-5 gap-y-2">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              (click)="onNavigate($event, item.id)"
              class="text-xs text-[#94A3B8] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-3 shrink-0">
          <!-- GitHub, LinkedIn, and Email Footer Icons -->
          @for (link of footerSocialLinks(); track link.platform) {
            <a
              [href]="link.url"
              [attr.target]="link.isExternal ? '_blank' : null"
              [attr.rel]="link.isExternal ? 'noopener noreferrer' : null"
              [attr.aria-label]="link.label"
              [title]="link.label"
              class="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-[#0B1528] text-[#CBD5E1] hover:text-[#22D3EE] hover:border-[#22D3EE]/50 transition-colors"
            >
              @switch (link.platform) {
                @case ('github') {
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                }
                @case ('linkedin') {
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                    />
                  </svg>
                }
                @case ('email') {
                  <app-icon name="mail" [size]="17" />
                }
              }
            </a>
          }

          <button
            type="button"
            (click)="onNavigate($event, 'home')"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-white/10 text-xs font-medium text-[#CBD5E1] hover:text-white hover:border-[#22D3EE]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <app-icon name="arrow-up" [size]="14" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  @Input({required: true}) name!: string;
  @Input({required: true}) location!: string;
  @Input({required: true}) navItems: NavItem[] = [];
  @Input() socialLinks: SocialLink[] = [];
  @Output() readonly navigateToSection = new EventEmitter<string>();

  footerSocialLinks(): SocialLink[] {
    return this.socialLinks.filter(
      (link) =>
        link.platform === 'github' ||
        link.platform === 'linkedin' ||
        link.platform === 'email',
    );
  }

  onNavigate(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navigateToSection.emit(sectionId);
  }
}
