import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Logo } from "../components/Logo";

function TelaSistema({
  codigo,
  titulo,
  texto,
  children,
}: {
  codigo: string;
  titulo: string;
  texto: string;
  children: ReactNode;
}) {
  return (
    <main className="tema-escuro malha flex min-h-dvh flex-col bg-petroleo text-claro">
      <div className="mx-auto flex w-full max-w-[1320px] grow flex-col px-5 py-8 sm:px-8">
        <a href="/" className="self-start text-manga" aria-label="Zuco Tecnologia, início">
          <Logo className="h-5 w-auto" />
        </a>
        <div className="flex grow flex-col items-start justify-center gap-6 py-16">
          <p className="t-rotulo text-manga">{codigo}</p>
          <h1 className="t-secao max-w-[14ch]">{titulo}</h1>
          <p className="t-apoio max-w-[40ch] text-nevoa/80">{texto}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5">{children}</div>
        </div>
      </div>
    </main>
  );
}

const linkMono =
  "t-rotulo inline-flex min-h-10 items-center text-claro underline decoration-claro/30 underline-offset-[6px] transition-colors duration-150 ease-zuco hover:decoration-manga";

function NotFoundComponent() {
  return (
    <TelaSistema
      codigo="erro 404 · zuco.sys"
      titulo="Página não encontrada."
      texto="Esta página não existe ou mudou de lugar."
    >
      <Link to="/" className="btn btn-manga">
        Voltar ao início
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </Link>
    </TelaSistema>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <TelaSistema
      codigo="erro · zuco.sys"
      titulo="Esta página não carregou."
      texto="Algo deu errado do nosso lado. Tente de novo ou volte para o início."
    >
      <a href="/" className="btn btn-manga">
        Voltar ao início
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className={linkMono}
      >
        tentar de novo
      </button>
    </TelaSistema>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    // Só o que vale para qualquer tela. Título, descrição, og e twitter moram no head() da rota "/".
    // Nunca colocar og:image aqui.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0C2B30" },
      { name: "author", content: "Zuco Tecnologia" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@400;500;700&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
