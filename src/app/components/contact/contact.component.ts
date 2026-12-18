import {Component, Input, inject, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ContactData} from '../../models/portfolio.models';
import {ResumeDownloadService} from '../../services/resume-download.service';
import {IconComponent} from '../icon/icon.component';
import {SectionHeaderComponent} from '../section-header/section-header.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, SectionHeaderComponent, IconComponent],
  template: `
    <section id="contact" class="py-20 sm:py-24 bg-[#060D1A] border-t border-white/5">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-section-header
          [sectionNumber]="data.sectionNumber"
          [title]="data.title"
          [subtitle]="data.subtitle"
        />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <!-- Left Column: Identity Details, Get In Touch CTA & Clickable Profile Cards -->
          <div class="lg:col-span-6 space-y-6">
            <!-- Primary Identity & Get In Touch Card -->
            <div class="rounded-xl border border-white/10 bg-[#0B1528] p-6 sm:p-7 space-y-5">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 class="font-display text-xl font-bold text-white">
                    {{ data.name }}
                  </h3>
                  <p class="mt-1 inline-flex items-center gap-1.5 text-sm text-[#94A3B8]">
                    <app-icon name="map-pin" [size]="15" class="text-[#22D3EE]" />
                    <span>{{ data.location }}</span>
                  </p>
                </div>

                <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    [href]="'mailto:' + data.email"
                    class="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <app-icon name="mail" [size]="16" />
                    <span>Get In Touch</span>
                  </a>

                  <a
                    [href]="data.resumeUrl"
                    [attr.download]="data.resumeFileName"
                    (click)="onDownloadResume($event)"
                    class="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#22D3EE]/45 bg-[#060D1A] text-white text-sm font-semibold hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <app-icon name="download" [size]="16" class="text-[#22D3EE]" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              <div class="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <a
                  [href]="'mailto:' + data.email"
                  class="text-sm sm:text-base font-medium text-white hover:text-[#22D3EE] transition-colors break-all"
                >
                  {{ data.email }}
                </a>

                <button
                  type="button"
                  (click)="copyEmail()"
                  aria-label="Copy email address"
                  class="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-white/10 bg-[#060D1A] text-xs font-medium text-[#CBD5E1] hover:text-white hover:border-[#22D3EE]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <app-icon [name]="emailCopied() ? 'check' : 'copy'" [size]="14" />
                  <span>{{ emailCopied() ? 'Copied' : 'Copy Email' }}</span>
                </button>
              </div>
            </div>

            <!-- Clickable Social & Professional Profile Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              @for (link of data.socialLinks; track link.label) {
                <a
                  [href]="link.url"
                  [attr.target]="link.isExternal ? '_blank' : null"
                  [attr.rel]="link.isExternal ? 'noopener noreferrer' : null"
                  class="group rounded-xl border border-white/10 bg-[#0B1528] p-4 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/55"
                >
                  <div class="flex items-center gap-3.5 min-w-0">
                    <!-- Platform Icon -->
                    <span
                      class="w-10 h-10 rounded-lg border border-white/10 bg-[#060D1A] flex items-center justify-center text-[#22D3EE] group-hover:border-[#22D3EE]/45 transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      @switch (link.platform) {
                        @case ('email') {
                          <app-icon name="mail" [size]="18" />
                        }
                        @case ('github') {
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path
                              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                            />
                          </svg>
                        }
                        @case ('linkedin') {
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path
                              d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                            />
                          </svg>
                        }
                        @case ('salesforce') {
                          <app-icon name="cloud" [size]="18" />
                        }
                        @case ('microsoft') {
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <rect x="2" y="2" width="9" height="9" fill="#F25022" />
                            <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
                            <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
                            <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
                          </svg>
                        }
                      }
                    </span>

                    <div class="min-w-0">
                      <p
                        class="font-display text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors truncate"
                      >
                        {{ link.label }}
                      </p>
                      <p class="text-xs text-[#94A3B8] truncate">
                        {{ link.handle }}
                      </p>
                    </div>
                  </div>

                  <app-icon
                    name="arrow-up-right"
                    [size]="16"
                    class="text-[#94A3B8] group-hover:text-[#22D3EE] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  />
                </a>
              }
            </div>
          </div>

          <!-- Right Column: Validated Message Form -->
          <div class="lg:col-span-6">
            <div class="rounded-xl border border-white/10 bg-[#0B1528] p-6 sm:p-8">
              @if (submittedPayload(); as submitted) {
                <div class="space-y-4">
                  <div class="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE]">
                    <app-icon name="check" [size]="18" />
                    <span>Inquiry prepared for {{ data.email }}</span>
                  </div>

                  <h3 class="font-display text-xl font-semibold text-white">
                    Thank you, {{ submitted.name }}.
                  </h3>

                  <p class="text-sm text-[#CBD5E1] leading-relaxed">
                    Your message is ready. Launch your email client to send it directly to
                    {{ data.name }}, or compose another note below.
                  </p>

                  <div class="rounded-lg border border-white/10 bg-[#060D1A] p-4 text-sm space-y-1.5">
                    <p class="text-white font-medium">{{ submitted.subject }}</p>
                    <p class="text-[#94A3B8] text-xs">{{ submitted.email }}</p>
                    <p class="text-[#CBD5E1] pt-2 whitespace-pre-line">{{ submitted.message }}</p>
                  </div>

                  <div class="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      [href]="buildMailtoUrl(submitted)"
                      class="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors"
                    >
                      <app-icon name="mail" [size]="16" />
                      <span>Send via Email App</span>
                    </a>

                    <button
                      type="button"
                      (click)="resetForm()"
                      class="px-4 py-2.5 min-h-[44px] rounded-lg border border-white/15 text-sm font-medium text-[#CBD5E1] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              } @else {
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate class="space-y-5">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label for="contact-name" class="block text-sm font-medium text-[#CBD5E1] mb-2">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        formControlName="name"
                        placeholder="Your full name"
                        class="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-white/10 bg-[#060D1A] text-white placeholder-[#64748B] text-sm focus:border-[#22D3EE] focus:outline-none transition-colors"
                      />
                      @if (showError('name')) {
                        <p class="mt-1.5 text-xs text-rose-400">
                          Please enter your name (at least 2 characters).
                        </p>
                      }
                    </div>

                    <div>
                      <label for="contact-email" class="block text-sm font-medium text-[#CBD5E1] mb-2">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        formControlName="email"
                        placeholder="you@company.com"
                        class="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-white/10 bg-[#060D1A] text-white placeholder-[#64748B] text-sm focus:border-[#22D3EE] focus:outline-none transition-colors"
                      />
                      @if (showError('email')) {
                        <p class="mt-1.5 text-xs text-rose-400">
                          Please enter a valid email address.
                        </p>
                      }
                    </div>
                  </div>

                  <div>
                    <label for="contact-subject" class="block text-sm font-medium text-[#CBD5E1] mb-2">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      formControlName="subject"
                      placeholder="Role opportunity or collaboration"
                      class="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-white/10 bg-[#060D1A] text-white placeholder-[#64748B] text-sm focus:border-[#22D3EE] focus:outline-none transition-colors"
                    />
                    @if (showError('subject')) {
                      <p class="mt-1.5 text-xs text-rose-400">
                        Please provide a brief subject line.
                      </p>
                    }
                  </div>

                  <div>
                    <label for="contact-message" class="block text-sm font-medium text-[#CBD5E1] mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      formControlName="message"
                      placeholder="Share opportunity details, collaboration ideas, or a message..."
                      class="w-full px-4 py-3 rounded-lg border border-white/10 bg-[#060D1A] text-white placeholder-[#64748B] text-sm focus:border-[#22D3EE] focus:outline-none transition-colors resize-y"
                    ></textarea>
                    @if (showError('message')) {
                      <p class="mt-1.5 text-xs text-rose-400">
                        Please enter a message (at least 10 characters).
                      </p>
                    }
                  </div>

                  <div class="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      class="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#22D3EE] text-[#04101E] text-sm font-semibold hover:bg-[#67E8F9] transition-colors cursor-pointer"
                    >
                      <app-icon name="send" [size]="16" />
                      <span>Prepare Message</span>
                    </button>

                    <span class="text-xs text-[#94A3B8]">
                      Direct email inquiry
                    </span>
                  </div>
                </form>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  @Input({required: true}) data!: ContactData;
  private readonly fb = inject(FormBuilder);
  private readonly resumeDownloader = inject(ResumeDownloadService);

  onDownloadResume(event: MouseEvent): void {
    event.preventDefault();
    void this.resumeDownloader.download(this.data.resumeUrl, this.data.resumeFileName);
  }

  readonly emailCopied = signal(false);
  readonly submitAttempted = signal(false);
  readonly submittedPayload = signal<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  showError(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.touched || this.submitAttempted());
  }

  onSubmit(): void {
    this.submitAttempted.set(true);
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.submittedPayload.set(this.contactForm.getRawValue());
  }

  resetForm(): void {
    this.submittedPayload.set(null);
    this.submitAttempted.set(false);
    this.contactForm.reset();
  }

  buildMailtoUrl(payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): string {
    const body = `From: ${payload.name} (${payload.email})\n\n${payload.message}`;
    return `mailto:${encodeURIComponent(this.data.email)}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
  }

  async copyEmail(): Promise<void> {
    const email = this.data.email;
    try {
      await navigator.clipboard.writeText(email);
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2200);
    } catch {
      this.emailCopied.set(false);
    }
  }
}
