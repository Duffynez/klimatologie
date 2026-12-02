// Install before Vinext's deferred router. A native fragment change on a static
// Pages route would otherwise trigger repeated requests for the same RSC file.
export function LocalFragmentNavigation({ markerId }: { markerId: string }) {
  const script = `
    (() => {
      const { pathname, search } = window.location;
      window.addEventListener("popstate", (event) => {
        if (location.pathname === pathname && location.search === search && document.getElementById(${JSON.stringify(markerId)})) {
          event.stopImmediatePropagation();
        }
      }, true);
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
