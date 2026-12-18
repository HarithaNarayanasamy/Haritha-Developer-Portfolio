import {Component, HostListener, signal} from '@angular/core';
import {AboutComponent} from './components/about/about.component';
import {CertificationsComponent} from './components/certifications/certifications.component';
import {ContactComponent} from './components/contact/contact.component';
import {ExperienceComponent} from './components/experience/experience.component';
import {FooterComponent} from './components/footer/footer.component';
import {HeroComponent} from './components/hero/hero.component';
import {NavbarComponent} from './components/navbar/navbar.component';
import {ProjectsComponent} from './components/projects/projects.component';
import {SkillsComponent} from './components/skills/skills.component';
import {
  ABOUT_DATA,
  CERTIFICATIONS_LIST,
  CONTACT_DATA,
  EXPERIENCE_LIST,
  HERO_DATA,
  NAV_ITEMS,
  PROJECT_LIST,
  SKILL_GROUPS,
} from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    CertificationsComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <div class="min-h-screen flex flex-col bg-[#060D1A] text-[#F8FAFC]">
      <app-navbar
        [brandName]="heroData.name"
        [navItems]="navItems"
        [activeSection]="activeSection()"
        (sectionSelect)="scrollToSection($event)"
      />

      <main class="flex-1">
        <app-hero
          [data]="heroData"
          (navigateToSection)="scrollToSection($event)"
        />
        <app-about [data]="aboutData" />
        <app-skills [skillGroups]="skillGroups" />
        <app-experience [entries]="experienceList" />
        <app-projects [projects]="projectList" />
        <app-certifications [certifications]="certificationsList" />
        <app-contact [data]="contactData" />
      </main>

      <app-footer
        [name]="heroData.name"
        [location]="heroData.location"
        [navItems]="navItems"
        [socialLinks]="contactData.socialLinks"
        (navigateToSection)="scrollToSection($event)"
      />
    </div>
  `,
})
export class AppComponent {
  readonly navItems = NAV_ITEMS;
  readonly heroData = HERO_DATA;
  readonly aboutData = ABOUT_DATA;
  readonly skillGroups = SKILL_GROUPS;
  readonly experienceList = EXPERIENCE_LIST;
  readonly projectList = PROJECT_LIST;
  readonly certificationsList = CERTIFICATIONS_LIST;
  readonly contactData = CONTACT_DATA;

  readonly activeSection = signal<string>('home');

  private readonly trackedSectionIds = [
    'home',
    'about',
    'skills',
    'experience',
    'projects',
    'certifications',
    'contact',
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollOffset = window.scrollY + 140;
    let current = 'home';

    for (const id of this.trackedSectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollOffset) {
        current = id;
      }
    }

    if (this.activeSection() !== current) {
      this.activeSection.set(current);
    }
  }

  scrollToSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }
}
