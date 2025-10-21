import Link from 'next/link';
export default function Home() {
  return (
    <div className="space-y-12">
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <h1 className="section-title">Conectamos você aos <span className="text-brand-600">melhores profissionais</span></h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-prose">Receba orçamentos, compare propostas e transforme seus projetos em realidade com profissionais qualificados.</p>
          <div className="flex gap-3">
            <Link href="/solicitar-orcamento" className="btn-primary">Solicitar Orçamento</Link>
            <Link href="/profissionais" className="btn border border-gray-300/80 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10">Conhecer Profissionais</Link>
          </div>
          <ul className="text-sm text-gray-500 dark:text-gray-400 grid sm:grid-cols-3 gap-2">
            <li>✓ 100% Gratuito</li><li>✓ Profissionais verificados</li><li>✓ Resposta em 24h</li>
          </ul>
        </div>
        <div className="card p-8 text-center">
          <img src="/logo-light.svg" alt="" className="h-32 mx-auto block dark:hidden" />
          <img src="/logo-dark.svg" alt="" className="h-32 mx-auto hidden dark:block" />
          <p className="mt-4 text-gray-500 dark:text-gray-400">Do orçamento à solução, em um só lugar.</p>
        </div>
      </section>
    </div>
  );
}
