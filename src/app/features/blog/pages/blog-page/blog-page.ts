import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { initFlowbite } from 'flowbite';
import {
  BLOG_CATEGORIES,
  BLOG_CTA_CONTENT,
  BLOG_HERO_CONTENT,
  BLOG_POSTS,
} from '../../data/blog.data';
import { BlogCategory, BlogPost } from '../../models/blog.model';
import { BlogArticleModalComponent } from '../../components/blog-article-modal/blog-article-modal';
import { BlogCtaComponent } from '../../components/blog-cta/blog-cta';
import { BlogFiltersComponent } from '../../components/blog-filters/blog-filters';
import { BlogGridComponent } from '../../components/blog-grid/blog-grid';
import { BlogHeroComponent } from '../../components/blog-hero/blog-hero';

@Component({
  selector: 'app-blog-page',
  standalone: true,
  imports: [
    BlogHeroComponent,
    BlogFiltersComponent,
    BlogGridComponent,
    BlogArticleModalComponent,
    BlogCtaComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-nova-background text-nova-text">
      <app-blog-hero [content]="heroContent" />

      <section
        aria-label="Catálogo y lectura de artículos técnicos"
        class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <app-blog-filters
          [categories]="categories"
          [selectedCategory]="selectedCategory()"
          [searchQuery]="searchQuery()"
          [resultsCount]="filteredPosts().length"
          [totalCount]="posts.length"
          (categoryChange)="onCategoryChange($event)"
          (searchChange)="onSearchChange($event)"
          (resetFilters)="onResetFilters()"
        />

        <div class="mt-8">
          <app-blog-grid
            [posts]="filteredPosts()"
            (selectPost)="onSelectPost($event)"
            (clearFilters)="onResetFilters()"
          />
        </div>
      </section>

      <app-blog-cta [content]="ctaContent" />

      <app-blog-article-modal
        [post]="selectedPost()"
        (closeModal)="onClosePostModal()"
      />
    </div>
  `,
})
export class BlogPageComponent implements OnInit {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly heroContent = BLOG_HERO_CONTENT;
  readonly categories = BLOG_CATEGORIES;
  readonly posts = BLOG_POSTS;
  readonly ctaContent = BLOG_CTA_CONTENT;

  readonly selectedCategory = signal<BlogCategory>('all');
  readonly searchQuery = signal<string>('');
  readonly selectedPost = signal<BlogPost | null>(null);

  readonly filteredPosts = computed<BlogPost[]>(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.posts.filter((post) => {
      const matchesCategory = category === 'all' || post.category === category;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableText = [
        post.title,
        post.subtitle,
        post.summary,
        post.categoryLabel,
        ...post.tags,
        ...post.keyTakeaways,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  });

  constructor() {
    afterNextRender(() => {
      initFlowbite();
    });
  }

  ngOnInit(): void {
    const pageTitle = 'Blog Técnico · José Carlos Joaquín | Project NOVA';
    const pageDescription =
      'Artículos prácticos sobre backend con .NET y SQL Server, pipelines ETL en Python, Angular 21 SSG y estándares de ingeniería BBEF.';

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: pageDescription });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
  }

  onCategoryChange(category: BlogCategory): void {
    this.selectedCategory.set(category);
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  onResetFilters(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  onSelectPost(post: BlogPost): void {
    this.selectedPost.set(post);
  }

  onClosePostModal(): void {
    this.selectedPost.set(null);
  }
}