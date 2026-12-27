import Script from "next/script";

// In every page's <head>: Google Play first on Android, and Plausible.
export function SiteHead() {
  return (
    <>
      {/* Before the first paint, so the store badges never move: Google Play first on Android. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `if(/android/i.test(navigator.userAgent))document.documentElement.classList.add("android")`,
        }}
      />
      <Script defer src="https://plausible.io/js/pa-5EjBdQUI9pVbymcQPSSkB.js" strategy="afterInteractive" />
      <Script id="plausible-init" strategy="afterInteractive">
        {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init({customProperties:function(){var f=new URLSearchParams(location.search).get("from");return f?{from:f.slice(0,40)}:{}}})`}
      </Script>
    </>
  );
}
