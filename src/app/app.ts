import { AfterViewInit, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import {
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECT,
  PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from './data/portfolio.data';
import { ProjectCategory, ProjectItem } from './models/portfolio.models';
import { LanguageService } from './services/language.service';
import { ThemeService } from './services/theme.service';
import { ArchitectureDiagramComponent } from './components/architecture-diagram/architecture-diagram.component';
import { IconComponent } from './components/icon/icon.component';
import { RevealDirective } from './directives/reveal.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ArchitectureDiagramComponent, IconComponent, RevealDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  readonly themeService = inject(ThemeService);
  readonly langService = inject(LanguageService);

  readonly profile = PROFILE;
  readonly pillars = PILLARS;
  readonly featured = FEATURED_PROJECT;
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
  readonly skillGroups = SKILL_GROUPS;
  readonly spokenLanguages = SPOKEN_LANGUAGES;
  readonly currentYear = new Date().getFullYear();

  readonly categories: ProjectCategory[] = [
    'all',
    'web-cloud',
    'security',
    'systems-cli',
    'private',
  ];

  readonly selectedCategory = signal<ProjectCategory>('all');
  readonly featuredAdrsOpen = signal(true);
  readonly openAdrIds = signal<Set<string>>(new Set());
  readonly copiedEmail = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly activeSection = signal<string>('');

  private readonly sectionIds = [
    'architecture',
    'projects',
    'experience',
    'stack',
    'contact',
  ];
  private sectionObserver?: IntersectionObserver;
  private onScrollBound?: () => void;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const visibleMap = new Map<string, number>();

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleMap.set(id, entry.intersectionRatio);
          } else {
            visibleMap.delete(id);
          }
        }
        this.updateActiveFromVisible(visibleMap);
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        this.sectionObserver.observe(el);
      }
    }

    this.onScrollBound = () => {
      if (window.scrollY < 160) {
        this.activeSection.set('');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        this.activeSection.set('contact');
      }
    };
    window.addEventListener('scroll', this.onScrollBound, { passive: true });
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    if (this.onScrollBound) {
      window.removeEventListener('scroll', this.onScrollBound);
    }
  }

  private updateActiveFromVisible(visibleMap: Map<string, number>): void {
    if (window.scrollY < 160) {
      this.activeSection.set('');
      return;
    }
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      this.activeSection.set('contact');
      return;
    }
    for (const id of this.sectionIds) {
      if (visibleMap.has(id)) {
        this.activeSection.set(id);
        return;
      }
    }
  }

  readonly filteredProjects = computed<ProjectItem[]>(() => {
    const cat = this.selectedCategory();
    if (cat === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.categories.includes(cat));
  });

  setCategory(cat: ProjectCategory): void {
    this.selectedCategory.set(cat);
  }

  toggleFeaturedAdrs(): void {
    this.featuredAdrsOpen.update((v) => !v);
  }

  isAdrOpen(id: string): boolean {
    return this.openAdrIds().has(id);
  }

  toggleAdr(id: string): void {
    this.openAdrIds.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copiedEmail.set(true);
      setTimeout(() => this.copiedEmail.set(false), 2000);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
