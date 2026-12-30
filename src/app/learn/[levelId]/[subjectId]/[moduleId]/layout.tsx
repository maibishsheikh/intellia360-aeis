import { catalogue } from '@/data/catalogue';

/**
 * Static export needs every dynamic route to declare its params. The module
 * page already does; the quiz and simulate children are client components, so
 * the params are declared here for them. Renders its children unchanged.
 */
export function generateStaticParams() {
  return catalogue.modules
    .filter((m) => m.availability === 'available')
    .map((m) => ({ levelId: m.levelId, subjectId: m.subjectId, moduleId: m.slug }));
}

export default function ModuleLayout({ children }: { children: React.ReactNode }) {
  return children;
}
