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

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="scoreup-card-shell-white max-w-md w-full">
        <div className="scoreup-card-inner p-10 text-center">
          <h1 className="text-7xl font-bold text-black-primary">404</h1>
          <h2 className="mt-4 text-xl font-semibold text-black-primary">Sahifa topilmadi</h2>
          <p className="mt-2 text-sm text-black-light">
            Siz qidirayotgan sahifa mavjud emas yoki ko&apos;chirilgan.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="custom-primary-gradient inline-flex h-12 items-center justify-center rounded-full border border-primary px-6 text-sm font-medium text-white"
            >
              Bosh sahifaga qaytish
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="scoreup-card-shell-white max-w-md w-full">
        <div className="scoreup-card-inner p-10 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-black-primary">
            This page didn&apos;t load
          </h1>
          <p className="mt-2 text-sm text-black-light">
            Something went wrong on our end. You can try refreshing or head back home.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => {
                router.invalidate();
                reset();
              }}
              className="custom-primary-gradient inline-flex h-11 items-center justify-center rounded-full border border-primary px-5 text-sm font-medium text-white"
            >
              Try again
            </button>
            <a
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-medium text-black-primary transition-colors hover:bg-background"
            >
              Go home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Azamat Klaviatura" },
      { name: "description", content: "Lotin yozuvini yangi alifboga avtomatik almashtiruvchi dastur" },
      { name: "author", content: "Azamat Raximov" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "google-site-verification", content: "u-1Bgf1m9f35imoJgOV6JKgt0agcqjuzGJJUi3S-OO4" },
      { name: "yandex-verification", content: "3aba594e794a28ef" },
      { property: "og:title", content: "Azamat Klaviatura" },
      { property: "og:description", content: "Lotin yozuvini yangi alifboga avtomatik almashtiruvchi dastur" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Urbanist:wght@400;500;600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLM-friendly summary" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <head>
        <HeadContent />
      </head>
      <body>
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
      <Outlet />
    </QueryClientProvider>
  );
}
