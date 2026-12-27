import { Component, input } from '@angular/core';
import { DiagramId } from '../../models/portfolio.models';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div class="diagram-wrap" appReveal>
      @switch (diagramId()) {
        @case ('horarios') {
          <svg viewBox="0 0 760 190" role="img" aria-label="Horarios FCFM Serverless AWS Architecture">
            <defs>
              <marker id="arrow-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" />
              </marker>
            </defs>

            <!-- Step 1: Client -->
            <g class="svg-step svg-s1">
              <rect x="12" y="58" width="142" height="72" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="83" y="86" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">React 19 SPA</text>
              <text x="83" y="106" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">SHA-256 Header</text>
              <line x1="154" y1="94" x2="196" y2="94" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arrow-h)" />
            </g>

            <!-- Step 2: CloudFront -->
            <g class="svg-step svg-s2">
              <rect x="200" y="52" width="156" height="84" rx="8" fill="var(--primary-soft)" stroke="var(--primary-border)" />
              <text x="278" y="82" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="600">CloudFront CDN</text>
              <text x="278" y="101" text-anchor="middle" fill="var(--ink-body)" font-size="11" font-family="var(--font-mono)">HTTPS · ACM TLS</text>
              <text x="278" y="119" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">OAC (SigV4)</text>
              <path d="M 356 76 L 408 46" stroke="var(--primary)" stroke-width="1.6" fill="none" marker-end="url(#arrow-h)" />
              <path d="M 356 112 L 408 142" stroke="var(--primary)" stroke-width="1.6" fill="none" marker-end="url(#arrow-h)" />
            </g>

            <!-- Step 3: S3 & Lambda API -->
            <g class="svg-step svg-s3">
              <rect x="412" y="14" width="166" height="64" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="495" y="40" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">Amazon S3 (Privado)</text>
              <text x="495" y="59" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">dist/ + catalogos/*.json</text>

              <rect x="412" y="110" width="166" height="66" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="495" y="137" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">Lambda FastAPI</text>
              <text x="495" y="156" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">AWS_IAM · 4.24 MB</text>
            </g>

            <!-- Step 4: EventBridge & U-Campus -->
            <g class="svg-step svg-s4">
              <line x1="612" y1="46" x2="582" y2="46" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arrow-h)" />
              <rect x="614" y="14" width="134" height="64" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" stroke-dasharray="4 3" />
              <text x="681" y="40" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">EventBridge</text>
              <text x="681" y="59" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">Cron + Scraper</text>

              <line x1="612" y1="143" x2="582" y2="143" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 3" />
              <rect x="614" y="110" width="134" height="66" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="681" y="137" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">U-Campus FCFM</text>
              <text x="681" y="156" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">TTL Cache ~360ms</text>
            </g>
          </svg>
        }

        @case ('piscineros') {
          <svg viewBox="0 0 640 132" role="img" aria-label="Piscineros Azure Full-Stack Architecture">
            <defs>
              <marker id="arrow-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" />
              </marker>
            </defs>

            <g class="svg-step svg-s1">
              <rect x="10" y="34" width="138" height="64" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="79" y="61" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">Angular 22</text>
              <text x="79" y="80" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">Admin Panel</text>
              <line x1="148" y1="66" x2="188" y2="66" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arrow-p)" />
            </g>

            <g class="svg-step svg-s2">
              <rect x="192" y="26" width="170" height="80" rx="8" fill="var(--primary-soft)" stroke="var(--primary-border)" />
              <text x="277" y="54" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="600">.NET 8 REST API</text>
              <text x="277" y="73" text-anchor="middle" fill="var(--ink-body)" font-size="11" font-family="var(--font-mono)">Azure App Service</text>
              <text x="277" y="91" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-mono)">OWASP + Revocable JWT</text>
              <line x1="362" y1="50" x2="404" y2="38" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-p)" />
              <line x1="362" y1="82" x2="404" y2="94" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-p)" />
            </g>

            <g class="svg-step svg-s3">
              <rect x="408" y="12" width="108" height="48" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="462" y="40" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="500">Azure SQL</text>
              <rect x="408" y="72" width="108" height="48" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="462" y="100" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="500">Blob Storage</text>
            </g>

            <g class="svg-step svg-s4">
              <rect x="530" y="34" width="100" height="64" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" stroke-dasharray="4 3" />
              <text x="580" y="61" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">GH Actions</text>
              <text x="580" y="79" text-anchor="middle" fill="var(--primary)" font-size="10" font-family="var(--font-mono)">OIDC Deploy</text>
            </g>
          </svg>
        }

        @case ('inventory') {
          <svg viewBox="0 0 640 96" role="img" aria-label="IT Asset Lifecycle State Machine">
            <defs>
              <marker id="arrow-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)" />
              </marker>
            </defs>

            <g class="svg-step svg-s1">
              <rect x="8" y="24" width="104" height="46" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="60" y="51" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">1. Asignado</text>
              <line x1="112" y1="47" x2="136" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-i)" />
            </g>

            <g class="svg-step svg-s2">
              <rect x="140" y="24" width="104" height="46" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="192" y="51" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">2. Enviado</text>
              <line x1="244" y1="47" x2="268" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-i)" />
            </g>

            <g class="svg-step svg-s3">
              <rect x="272" y="24" width="104" height="46" rx="7" fill="var(--primary-soft)" stroke="var(--primary-border)" />
              <text x="324" y="51" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="600">3. PDF Firma</text>
              <line x1="376" y1="47" x2="400" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-i)" />
            </g>

            <g class="svg-step svg-s4">
              <rect x="404" y="24" width="104" height="46" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
              <text x="456" y="51" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">4. Entregado</text>
              <line x1="508" y1="47" x2="532" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrow-i)" />
              <rect x="536" y="24" width="96" height="46" rx="7" fill="var(--bg-surface-2)" stroke="var(--border-strong)" stroke-dasharray="4 3" />
              <text x="584" y="51" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">5. Devuelto</text>
            </g>
          </svg>
        }
      }
    </div>
  `,
  styles: [
    `
      .diagram-wrap {
        width: 100%;
        overflow-x: auto;
        padding: 0.75rem;
        border-radius: var(--radius-md);
        background-color: var(--bg-canvas);
        border: 1px solid var(--border);
        opacity: 1 !important;
        transform: none !important;
      }

      svg {
        display: block;
        width: 100%;
        height: auto;
      }

      @media (max-width: 520px) {
        svg {
          min-width: 460px;
        }
      }

      .svg-step {
        opacity: 0;
        transform: translateY(8px);
        transition:
          opacity 520ms cubic-bezier(0.22, 1, 0.36, 1),
          transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .diagram-wrap.is-visible .svg-step {
        opacity: 1;
        transform: translateY(0);
      }

      .diagram-wrap.is-visible .svg-s1 { transition-delay: 580ms; }
      .diagram-wrap.is-visible .svg-s2 { transition-delay: 740ms; }
      .diagram-wrap.is-visible .svg-s3 { transition-delay: 900ms; }
      .diagram-wrap.is-visible .svg-s4 { transition-delay: 1060ms; }
    `,
  ],
})
export class ArchitectureDiagramComponent {
  readonly diagramId = input.required<DiagramId>();
}
