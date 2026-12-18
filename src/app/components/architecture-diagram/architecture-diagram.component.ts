import {Component, Input} from '@angular/core';
import {ArchitectureLayer, ExternalAiIntegration} from '../../models/portfolio.models';
import {IconComponent} from '../icon/icon.component';

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="rounded-xl border border-white/10 bg-[#060D1A] p-5 sm:p-6">
      <div class="flex items-center justify-between gap-2 mb-5">
        <div class="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
          <app-icon name="layers" [size]="15" />
          <span>System Architecture</span>
        </div>
        <span class="text-xs text-[#94A3B8]">Layered Flow</span>
      </div>

      <div class="space-y-2">
        @for (layer of layers; track layer.name; let i = $index; let last = $last) {
          <!-- Layer Row (shows external Gemini AI branch alongside ASP.NET Core 8 Web API) -->
          @if (externalAi && layer.name === externalAi.integratedInto) {
            <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
              <div
                class="md:col-span-7 rounded-lg border border-white/15 bg-[#0B1528] px-4 py-3 transition-colors duration-150 hover:border-[#22D3EE]/50"
              >
                <p class="font-display text-sm font-semibold text-white">
                  {{ layer.name }}
                </p>
                <p class="text-xs text-[#94A3B8] mt-0.5">{{ layer.subtitle }}</p>
              </div>

              <!-- Horizontal / Vertical Bidirectional Connector to External AI -->
              <div
                class="md:col-span-5 flex items-center gap-2"
              >
                <div
                  class="hidden md:flex items-center text-[#22D3EE] text-xs font-mono shrink-0"
                  aria-hidden="true"
                >
                  <span>↔</span>
                </div>
                <div
                  class="w-full rounded-lg border border-[#22D3EE]/45 bg-[#22D3EE]/[0.07] px-3.5 py-2.5"
                >
                  <div class="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
                    <app-icon name="cpu" [size]="14" />
                    <span>External AI Service</span>
                  </div>
                  <p class="font-display text-sm font-semibold text-white mt-0.5">
                    {{ externalAi.serviceName }}
                  </p>
                </div>
              </div>
            </div>
          } @else {
            <div
              class="rounded-lg border border-white/10 bg-[#0B1528] px-4 py-3 transition-colors duration-150 hover:border-[#22D3EE]/40"
            >
              <div class="flex items-center justify-between gap-3">
                <p class="font-display text-sm font-semibold text-white">
                  {{ layer.name }}
                </p>
                <span class="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                  0{{ i + 1 }}
                </span>
              </div>
              <p class="text-xs text-[#94A3B8] mt-0.5">{{ layer.subtitle }}</p>
            </div>
          }

          @if (!last) {
            <div class="flex justify-center md:justify-start md:pl-8 py-0.5" aria-hidden="true">
              <span class="text-[#22D3EE] text-sm font-mono leading-none">↓</span>
            </div>
          }
        }
      </div>

      @if (patterns.length > 0) {
        <div class="mt-5 pt-4 border-t border-white/10">
          <p class="text-xs font-mono text-[#22D3EE] mb-2">Architecture Patterns</p>
          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#CBD5E1]">
            @for (pattern of patterns; track pattern; let last = $last) {
              <span>{{ pattern }}</span>
              @if (!last) {
                <span class="text-white/25" aria-hidden="true">·</span>
              }
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class ArchitectureDiagramComponent {
  @Input({required: true}) layers: ArchitectureLayer[] = [];
  @Input() patterns: string[] = [];
  @Input() externalAi?: ExternalAiIntegration;
}
