import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { DATA_POLICY_PDF_URL, DATA_POLICY_URL } from "@/lib/data-policy";
import { policyIntroduction, policySections } from "./policy-content";

const title = "Política de tratamiento y protección de datos personales";

export const metadata: Metadata = {
  title: `${title} de Organic`,
  description: "Consulta cómo Organic trata los datos personales y los canales para ejercer tus derechos.",
  alternates: { canonical: DATA_POLICY_URL },
};

export default function DataPolicyPage() {
  return (
    <main className="storefront-shell min-h-screen bg-storefront-canvas px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-dark hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver al catálogo
        </Link>

        <article className="mt-3 rounded-2xl border border-rose-100 bg-white p-5 sm:p-10 lg:p-12">
          <header className="border-b border-rose-100 pb-6">
            <p className="font-semibold text-brand-dark">Organic</p>
            <h1 className="mt-2 text-3xl leading-tight font-semibold text-slate-950 sm:text-4xl">
              {title}
            </h1>
            <a
              href={DATA_POLICY_PDF_URL}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-dark underline underline-offset-4"
            >
              <FileText className="size-4" aria-hidden="true" />
              Ver documento original (PDF)
            </a>
          </header>

          <p className="mt-6 text-base leading-7">{policyIntroduction}</p>

          <nav aria-label="Contenido de la política" className="mt-7 rounded-xl bg-brand-light p-4 sm:p-6">
            <p className="text-base font-semibold text-slate-950">Contenido</p>
            <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
              {policySections.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="block py-1.5 text-sm text-brand-dark underline decoration-brand-dark/40 underline-offset-4 hover:decoration-current"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {policySections.map(({ id, title, content }) => (
            <section
              key={id}
              aria-labelledby={id}
              className="mt-8 border-t border-rose-100 pt-7 first-of-type:border-t-0 first-of-type:pt-0"
            >
              <h2 id={id} className="scroll-mt-5 text-xl font-semibold text-slate-950 sm:text-2xl">
                {title}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-7 wrap-break-word [&_a]:font-medium [&_a]:text-brand-dark [&_a]:underline [&_a]:underline-offset-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-950 [&_h4]:font-semibold [&_h4]:text-slate-950 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol[type=a]]:list-[lower-alpha] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_li>ul]:mt-2">
                {content}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
