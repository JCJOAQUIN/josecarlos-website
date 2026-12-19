import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { HomePage } from './features/home/pages/home-page/home-page';
// Importa aquí tus demás páginas conforme las vayas creando:
import { PortfolioPage } from './features/portfolio/pages/portfolio-page/portfolio-page';
import { ServicesPageComponent } from './features/services/pages/services-page/services-page';
import { AboutPage } from './features/about/pages/about-page/about-page';
import { BlogPageComponent } from './features/blog/pages/blog-page/blog-page';
import { ResumePageComponent } from './features/resume/pages/resume-page/resume-page';
import { ContactPageComponent} from './features/contact/pages/contact-page/contact-page';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        component: HomePage,
      },
      { 
        path: 'about', 
        component: AboutPage
      },
      { path: 'portfolio', component: PortfolioPage },
      { path: 'services', component: ServicesPageComponent },
      { path: 'blog', component: BlogPageComponent },
      { path: 'resume', component: ResumePageComponent },
      { path: 'contact', component: ContactPageComponent },
    ],
  },
];