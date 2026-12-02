// services-section.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
}

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-section.html',
})
export class ServicesSectionComponent {
  readonly services: ServiceItem[] = [
    {
      id: 'backend-apis',
      tag: '01 · Arquitectura & Backend',
      title: 'APIs escalables y sistemas empresariales',
      description:
        'Diseño y desarrollo de servicios backend robustos, seguros y mantenibles para procesos críticos de negocio, control operativo e integración entre plataformas.',
      highlights: [
        'APIs RESTful con autenticación JWT y control de acceso por roles',
        'Optimización de consultas y acceso a datos con Dapper y Entity Framework',
        'Migración y modernización de sistemas heredados hacia arquitecturas limpias',
      ],
      stack: ['C#', '.NET 8', 'PHP / Laravel', 'SQL Server', 'REST APIs'],
    },
    {
      id: 'fullstack-web',
      tag: '02 · Desarrollo Web Full Stack',
      title: 'Aplicaciones web modernas y paneles operativos',
      description:
        'Construcción de interfaces rápidas, responsivas y claras conectadas de extremo a extremo con lógica de negocio bien estructurada.',
      highlights: [
        'Aplicaciones SPA y SSR con arquitectura modular en Angular',
        'Dashboards administrativos, control de asistencia y gestión documental',
        'Diseño UI consistente con soporte nativo para modo claro y oscuro',
      ],
      stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Docker'],
    },
    {
      id: 'etl-data',
      tag: '03 · Datos & Automatización',
      title: 'Flujos ETL y procesamiento automatizado',
      description:
        'Extracción, limpieza y transformación automatizada de datos desde múltiples fuentes para eliminar tareas manuales repetitivas y garantizar información confiable.',
      highlights: [
        'Ingesta automatizada desde archivos Excel, CSV y APIs de proveedores',
        'Limpieza, validación y normalización de datos con Python y Pandas',
        'Carga estructurada en SQL Server y procedimientos almacenados listos para reporte',
      ],
      stack: ['Python', 'Pandas', 'SQL Server', 'pyodbc', 'ETL'],
    },
  ];
}