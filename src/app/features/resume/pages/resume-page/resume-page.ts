import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  afterNextRender,
  inject,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { initFlowbite } from 'flowbite';
import {
  RESUME_CERTIFICATIONS,
  RESUME_CTA_CONTENT,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_HERO_CONTENT,
  RESUME_SKILL_GROUPS,
  RESUME_COURSES,
} from '../../data/resume.data';
import { ResumeCredentialsComponent } from '../../components/resume-credentials/resume-credentials';
import { ResumeCtaComponent } from '../../components/resume-cta/resume-cta';
import { ResumeExperienceComponent } from '../../components/resume-experience/resume-experience';
import { ResumeHeroComponent } from '../../components/resume-hero/resume-hero';

@Component({
  selector: 'app-resume-page',
  standalone: true,
  imports: [
    ResumeHeroComponent,
    ResumeExperienceComponent,
    ResumeCredentialsComponent,
    ResumeCtaComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-nova-background text-nova-text">
      <app-resume-hero [content]="heroContent" />

      <section
        aria-label="Experiencia profesional"
        class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <app-resume-experience [experiences]="experiences" />
      </section>

      <app-resume-credentials
        [skillGroups]="skillGroups"
        [education]="education"
        [certifications]="certifications"
        [courses]="courses"
      />

      <app-resume-cta [content]="ctaContent" />
    </div>
  `,
})
export class ResumePageComponent implements OnInit {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly heroContent = RESUME_HERO_CONTENT;
  readonly experiences = RESUME_EXPERIENCE;
  readonly skillGroups = RESUME_SKILL_GROUPS;
  readonly education = RESUME_EDUCATION;
  readonly certifications = RESUME_CERTIFICATIONS;
  readonly ctaContent = RESUME_CTA_CONTENT;
  readonly courses = RESUME_COURSES;

  constructor() {
    afterNextRender(() => {
      initFlowbite();
    });
  }

  ngOnInit(): void {
    const pageTitle = 'Currículum y Credenciales · José Carlos Joaquín | Project NOVA';
    const pageDescription =
      'Trayectoria profesional, experiencia en .NET, SQL Server, Python ETL y Angular, formación académica y certificaciones de José Carlos Joaquín Vázquez.';

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:type', content: 'profile' });
  }
}