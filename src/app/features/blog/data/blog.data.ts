import {
  BlogCategoryOption,
  BlogCtaContent,
  BlogHeroContent,
  BlogPost,
} from '../models/blog.model';

export const BLOG_HERO_CONTENT: BlogHeroContent = {
  eyebrow: 'Blog Técnico · BridgeByte Technologies',
  title: 'Notas de ingeniería, arquitectura práctica y aprendizajes reales en producción.',
  subtitle:
    'Artículos técnicos sobre desarrollo backend con .NET y SQL Server, automatización de flujos ETL con Python, Angular SSG y estándares de documentación.',
  metrics: [
    { label: 'Artículos publicados', value: '4' },
    { label: 'Áreas técnicas', value: '4' },
    { label: 'Enfoque', value: '100% Práctico' },
  ],
};

export const BLOG_CATEGORIES: BlogCategoryOption[] = [
  { id: 'all', label: 'Todos' },
  { id: 'backend-dotnet', label: 'Backend & .NET' },
  { id: 'data-etl', label: 'Data & ETL' },
  { id: 'frontend-angular', label: 'Angular & SSG' },
  { id: 'architecture', label: 'Arquitectura & BBEF' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'multi-tenant-dotnet-sqlserver',
    slug: 'arquitectura-multi-tenant-dotnet-sql-server',
    title: 'Diseño Multi-Tenant en .NET y SQL Server: Aislamiento de Datos sin Multiplicar Infraestructura',
    subtitle: 'Estrategias prácticas para aislar registros por organización usando contexto de inquilino y JWT',
    category: 'backend-dotnet',
    categoryLabel: 'Backend & .NET',
    publishedAt: '10 Dic 2026',
    readingTimeMinutes: 7,
    featured: true,
    summary:
      'Cómo estructurar una API en .NET y SQL Server para atender múltiples organizaciones sobre una misma instancia, evitando fugas de información entre inquilinos.',
    tags: ['C#', '.NET', 'SQL Server', 'Multi-Tenant', 'JWT', 'REST API'],
    keyTakeaways: [
      'El identificador de organización (TenantId) nunca debe confiarse solo al cuerpo de la petición; debe resolverse desde claims firmados en el token JWT.',
      'Toda consulta crítica en SQL Server debe incluir filtrado explícito por TenantId e índices compuestos para mantener el rendimiento.',
      'Centralizar la resolución del contexto de inquilino en un servicio scoped reduce errores repetitivos en controladores y repositorios.',
    ],
    sections: [
      {
        heading: 'El reto de atender múltiples organizaciones',
        paragraphs: [
          'Cuando construyes una plataforma SaaS como un sistema de administración de rentas o recursos humanos, mantener una base de datos independiente por cada cliente puede disparar los costos operativos y complicar las migraciones de esquema.',
          'La alternativa más equilibrada para muchas plataformas empresariales es un modelo de base de datos compartida con aislamiento lógico por organización (TenantId), siempre que se apliquen controles estrictos en cada capa.',
        ],
      },
      {
        heading: 'Resolución segura del Tenant desde JWT',
        paragraphs: [
          'Un error frecuente consiste en recibir el TenantId como parámetro libre en la URL o en el payload JSON. Si no se valida contra la identidad autenticada, un usuario podría manipular el identificador para consultar datos ajenos.',
          'Al incorporar el tenant_id como un claim dentro del token JWT emitido tras la autenticación, el backend extrae el contexto directamente de HttpContext.User mediante un servicio dedicado.',
        ],
        codeSnippet: {
          language: 'csharp',
          filename: 'TenantContextService.cs',
          code: `public sealed class TenantContextService(IHttpContextAccessor httpContextAccessor) : ITenantContext
{
    public Guid GetCurrentTenantId()
    {
        var claim = httpContextAccessor.HttpContext?.User.FindFirst("tenant_id")?.Value;

        if (!Guid.TryParse(claim, out var tenantId))
        {
            throw new UnauthorizedAccessException("Tenant context is missing or invalid.");
        }

        return tenantId;
    }
}`,
        },
      },
      {
        heading: 'Buenas prácticas en SQL Server',
        paragraphs: [
          'En el nivel de persistencia, conviene definir índices compuestos iniciando por TenantId en tablas transaccionales (contratos, pagos, movimientos) para evitar escaneos completos a medida que crecen los clientes.',
        ],
        bulletPoints: [
          'Incluir TenantId en llaves únicas compuestas (por ejemplo, TenantId + Folio) para que cada organización maneje su propia numeración.',
          'Validar en pruebas de integración que un token de la Organización A reciba 404 o 403 al intentar acceder a recursos de la Organización B.',
        ],
      },
    ],
    relatedRepoUrl: 'https://github.com/JCJOAQUIN/rental-management-platform',
    relatedRepoLabel: 'Ver arquitectura en RentFlow',
  },
  {
    id: 'etl-python-sqlserver-resilience',
    slug: 'flujos-etl-resilientes-python-sql-server',
    title: 'Automatización de Flujos ETL con Python y SQL Server: Validación, Limpieza e Idempotencia',
    subtitle: 'Cómo evitar registros duplicados y fallos silenciosos al consolidar datos operativos',
    category: 'data-etl',
    categoryLabel: 'Data & ETL',
    publishedAt: '02 Dic 2026',
    readingTimeMinutes: 6,
    featured: true,
    summary:
      'Lecciones aplicadas al diseñar pipelines ETL en Python y SQL Server: validación temprana de esquemas, normalización con Pandas y cargas idempotentes.',
    tags: ['Python', 'SQL Server', 'Pandas', 'ETL', 'Automatización'],
    keyTakeaways: [
      'Validar columnas requeridas y tipos de datos antes de transformar evita fallos a mitad de la carga en SQL Server.',
      'La idempotencia permite reejecutar un lote fallido sin duplicar información histórica.',
      'Registrar métricas por ejecución (filas leídas, depuradas, insertadas y rechazadas) facilita el soporte operativo.',
    ],
    sections: [
      {
        heading: 'Por qué fallan los scripts ETL improvisados',
        paragraphs: [
          'En entornos operativos reales, los archivos fuente o respuestas de servicios externos rara vez llegan perfectos: cambian nombres de columnas, aparecen valores nulos inesperados o se reenvía el mismo archivo dos veces.',
          'Un flujo ETL confiable separa claramente las etapas de Extracción, Validación/Transformación y Carga controlada en SQL Server.',
        ],
      },
      {
        heading: 'Normalización y validación previa en Python',
        paragraphs: [
          'Antes de abrir una transacción hacia la base de datos, conviene verificar que el DataFrame contenga las columnas esperadas, limpiar espacios en blanco y estandarizar fechas y tipos numéricos.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'transform.py',
          code: `REQUIRED_COLUMNS = {"codigo_registro", "fecha_operacion", "cantidad"}

def validate_and_clean(df):
    missing = REQUIRED_COLUMNS - set(df.columns)
    if missing:
        raise ValueError(f"Columnas faltantes en origen: {sorted(missing)}")

    cleaned = df.dropna(subset=["codigo_registro", "fecha_operacion"]).copy()
    cleaned["codigo_registro"] = cleaned["codigo_registro"].astype(str).str.strip().str.upper()
    cleaned["cantidad"] = cleaned["cantidad"].fillna(0).astype(float)
    return cleaned`,
        },
      },
      {
        heading: 'Cargas idempotentes con tablas staging',
        paragraphs: [
          'En lugar de insertar directamente en las tablas finales de producción, cargar primero a una tabla temporal o de staging y ejecutar una operación MERGE (o DELETE + INSERT controlado dentro de una transacción) garantiza que reintentar el proceso produzca exactamente el mismo resultado.',
        ],
      },
    ],
    relatedRepoUrl: 'https://github.com/JCJOAQUIN/etl-pipeline-python-sqlserver',
    relatedRepoLabel: 'Ver pipeline ETL en GitHub',
  },
  {
    id: 'angular-21-ssg-flowbite-hydration',
    slug: 'angular-21-ssg-tailwind-v4-flowbite-sin-errores',
    title: 'Angular 21 SSG + Tailwind CSS v4 + Flowbite: Prerenderizado Estático sin Errores de SSR',
    subtitle: 'Patrones reales para aislar APIs del navegador, configurar tokens @theme y mantener builds limpios',
    category: 'frontend-angular',
    categoryLabel: 'Angular & SSG',
    publishedAt: '24 Nov 2026',
    readingTimeMinutes: 5,
    featured: true,
    summary:
      'Guía práctica basada en Project NOVA para evitar errores de document/window en prerenderizado estático y estructurar tokens semánticos Light/Dark.',
    tags: ['Angular 21', 'Angular SSG', 'Tailwind CSS v4', 'Flowbite', 'TypeScript'],
    keyTakeaways: [
      'En Angular con prerenderizado estático (SSG), el código del constructor y ngOnInit se ejecuta también en Node.js durante npm run build.',
      'Encapsular Flowbite y manipulaciones del DOM dentro de afterNextRender evita excepciones ReferenceError: document is not defined.',
      'Definir tokens semánticos en Tailwind CSS v4 (@theme) simplifica el soporte Light y Dark sin duplicar clases utilitarias.',
    ],
    sections: [
      {
        heading: 'El problema clásico de document is not defined',
        paragraphs: [
          'Al habilitar prerenderizado estático en Angular 21, cada ruta configurada se renderiza en tiempo de compilación en un entorno Node.js donde objetos como window, document o localStorage no existen.',
          'Si un componente o librería externa intenta acceder al DOM directamente en ngOnInit, la compilación fallará al generar los archivos HTML estáticos.',
        ],
      },
      {
        heading: 'Inicialización segura con afterNextRender',
        paragraphs: [
          'Angular ofrece afterNextRender para ejecutar código exclusivamente en el navegador una vez que la vista ha sido renderizada. Este patrón es ideal para inicializar componentes interactivos de Flowbite o sincronizar el tema visual.',
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'portfolio-page.ts',
          code: `constructor() {
  afterNextRender(() => {
    this.flowbite.loadFlowbite((flowbite) => {
      flowbite.initFlowbite();
    });
  });
}`,
        },
      },
      {
        heading: 'Tokens semánticos en Tailwind CSS v4',
        paragraphs: [
          'En lugar de repetir pares como bg-white dark:bg-slate-900 en cada componente, centralizar variables CSS semánticas (bg-nova-background, bg-nova-surface, text-nova-title) mantiene la consistencia visual y facilita ajustar la paleta desde un solo archivo.',
        ],
      },
    ],
    relatedRepoUrl: 'https://github.com/JCJOAQUIN/josecarlos-website',
    relatedRepoLabel: 'Ver código de Project NOVA',
  },
  {
    id: 'bbef-documentation-first-workflow',
    slug: 'documentacion-primero-sprints-git-workflow',
    title: 'Documentation First en Proyectos Personales y Corporativos: Trazabilidad Real por Sprints',
    subtitle: 'Cómo estructurar backlogs, sprints, estándares de commits y releases sin burocracia innecesaria',
    category: 'architecture',
    categoryLabel: 'Arquitectura & BBEF',
    publishedAt: '15 Nov 2026',
    readingTimeMinutes: 5,
    featured: false,
    summary:
      'Por qué documentar objetivos, alcance y criterios de aceptación antes de escribir código acelera el desarrollo y facilita el mantenimiento a largo plazo.',
    tags: ['Arquitectura', 'BBEF', 'Git', 'Documentación', 'Metodología'],
    keyTakeaways: [
      'Un documento de Sprint ligero (objetivo, alcance, tareas y Definition of Done) evita desviaciones de alcance a mitad del desarrollo.',
      'Vincular ramas feature, commits semánticos y tags de versión crea un historial auditado y fácil de retomar semanas después.',
      'La documentación vive dentro del mismo repositorio para evolucionar junto con el código fuente.',
    ],
    sections: [
      {
        heading: 'El costo oculto de programar sin alcance definido',
        paragraphs: [
          'Tanto en equipos empresariales como en proyectos propios, empezar a codificar sin definir qué entra y qué queda fuera de una iteración suele terminar en funcionalidades incompletas o refactorizaciones improvisadas.',
          'Trabajar bajo un marco ligero como BBEF (BridgeByte Engineering Framework) permite acotar cada entregable en épicas y sprints claros.',
        ],
      },
      {
        heading: 'Flujo práctico de rama, documentación y release',
        paragraphs: [
          'Cada nueva capacidad parte de develop hacia una rama feature dedicada, define sus tareas técnicas antes de implementar y cierra actualizando el backlog y etiquetando el release correspondiente.',
        ],
        bulletPoints: [
          'Definir modelos de datos antes de construir componentes visuales.',
          'Separar commits de implementación técnica y commits de cierre documental.',
          'Validar el build de producción (npm run build) antes de integrar a develop.',
        ],
      },
    ],
  },
];

export const BLOG_CTA_CONTENT: BlogCtaContent = {
  title: '¿Quieres ver estas ideas aplicadas en proyectos reales?',
  description:
    'Explora los casos de estudio detallados en el portafolio o escríbeme si buscas apoyo en desarrollo .NET, Python ETL o aplicaciones web con Angular.',
  primaryLabel: 'Explorar portafolio',
  primaryRoute: '/portfolio',
  secondaryLabel: 'Contactar',
  secondaryRoute: '/contact',
};