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
import { offer } from "../lib/offer-pt";

// Only the new Meta Pixel receives browser events. TrackUp still records visits
// and checkout attribution, but its separate Meta Pixel dispatch is disabled.
const metaPixelId = "1105926305850452";
const trackedOffers = Object.values(offer).map(({ checkoutUrl, price }) => ({
  url: checkoutUrl,
  price,
}));

const metaPixelScript = `(function(w,d){
  "use strict";
  var id=${JSON.stringify(metaPixelId)};
  if(w.__mecautomovelMetaPixel===id)return;
  w.__mecautomovelMetaPixel=id;
  if(!w.fbq){
    var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};
    if(!w._fbq)w._fbq=n;
    n.push=n;n.loaded=true;n.version="2.0";n.queue=[];
    var t=d.createElement("script");t.async=true;t.src="https://connect.facebook.net/en_US/fbevents.js";
    d.head.appendChild(t);
  }
  w.fbq("init",id);
  w.fbq("trackSingle",id,"PageView");
  w.fbq("trackSingle",id,"ViewContent",{content_type:"product"});
  var offers=${JSON.stringify(trackedOffers)}.map(function(o){return {url:new URL(o.url),price:o.price};});
  d.addEventListener("click",function(e){
    if(e.defaultPrevented||e.button!==0)return;
    var a=e.target&&e.target.closest&&e.target.closest("a[href]");
    if(!a)return;
    var u;
    try{u=new URL(a.href);}catch(_){return;}
    var selected=offers.find(function(o){
      return u.origin===o.url.origin&&u.pathname===o.url.pathname&&
        u.searchParams.get("off")===o.url.searchParams.get("off");
    });
    if(selected)w.fbq("trackSingle",id,"InitiateCheckout",{value:selected.price,currency:"EUR",num_items:1});
  },true);
})(window,document);`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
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
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Formação em Mecânica Automóvel" },
      { name: "description", content: "Formação online em mecânica automóvel, com mais de 80 videoaulas práticas." },
      { name: "author", content: "Formação em Mecânica Automóvel" },
      { property: "og:title", content: "Formação em Mecânica Automóvel" },
      { property: "og:description", content: "Formação online em mecânica automóvel, com mais de 80 videoaulas práticas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-PT">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: metaPixelScript }} />
        <script async src="https://painelpessoallow.lovable.app/trackup-site.js?product=a72d2d30-9dcc-451a-8c65-bd32fe3222c7&pixel_events=off"></script>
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
