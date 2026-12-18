import {Component, EventEmitter, HostListener, Input, Output, signal} from '@angular/core';
import {NavItem} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [IconComponent],
  template: `
    <header
      class="sticky top-0 z-40 transition-colors duration-200 border-b"
      [class]="
        isScrolled()
          ? 'bg-[#060D1A]/95 backdrop-blur-md border-white/10'
          : 'bg-[#060D1A]/80 backdrop-blur-sm border-white/5'
      "
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <!-- Zone 1: Single-line Brand Wordmark -->
        <a
          href="#home"
          (click)="navigateTo($event, 'home')"
          class="font-display text-lg font-bold tracking-tight text-white hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
        >
          {{ brandName }}
        </a>

        <!-- Zone 2: Desktop Navigation Links -->
        <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-7">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              (click)="navigateTo($event, item.id)"
              class="relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              [class]="
                activeSection === item.id
                  ? 'text-[#22D3EE]'
                  : 'text-[#CBD5E1] hover:text-white'
              "
            >
              {{ item.label }}
              <span
                class="absolute left-0 right-0 bottom-0 h-0.5 bg-[#22D3EE] transition-transform duration-200 origin-left"
                [class]="activeSection === item.id ? 'scale-x-100' : 'scale-x-0'"
                aria-hidden="true"
              ></span>
            </a>
          }
        </nav>

        <!-- Zone 3: Primary Action + Mobile Menu Trigger -->
        <div class="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            (click)="navigateTo($event, 'contact')"
            class="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#22D3EE] text-[#04101E] hover:bg-[#67E8F9] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Contact
          </a>

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-white hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
          >
            <app-icon [name]="mobileMenuOpen() ? 'close' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>

      <!-- Responsive Mobile Menu Drawer -->
      @if (mobileMenuOpen()) {
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          class="md:hidden border-t border-white/10 bg-[#0B1528] px-4 py-4 space-y-1"
        >
          <a
            href="#home"
            (click)="navigateTo($event, 'home')"
            class="flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors"
            [class]="
              activeSection === 'home'
                ? 'bg-[#22D3EE]/10 text-[#22D3EE]'
                : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
            "
          >
            <span>Home</span>
          </a>
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              (click)="navigateTo($event, item.id)"
              class="flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors"
              [class]="
                activeSection === item.id
                  ? 'bg-[#22D3EE]/10 text-[#22D3EE]'
                  : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
              "
            >
              <span>{{ item.label }}</span>
            </a>
          }
          <div class="pt-2">
            <a
              href="#contact"
              (click)="navigateTo($event, 'contact')"
              class="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent {
  @Input({required: true}) brandName!: string;
  @Input({required: true}) navItems: NavItem[] = [];
  @Input() activeSection = 'home';
  @Output() readonly sectionSelect = new EventEmitter<string>();

  readonly mobileMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 16);
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  navigateTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.mobileMenuOpen.set(false);
    this.sectionSelect.emit(sectionId);
  }
}
