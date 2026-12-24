// Mesure d'audience Umami auto-hébergée (stats.clairdev.com), sans cookie.
// L'identifiant du site est public. `data-domains` rend le script inerte hors
// production ; les paramètres d'URL ne sont pas transmis.
// Le filtre écarte l'admin et doit précéder le script distant (`defer`).
const BEFORE_SEND = `window.bdcBeforeSend=function(type,payload){try{if(/^\\/admin(\\/|$)/.test(new URL(payload.url,location.href).pathname))return null}catch(e){}return payload};`;

export function UmamiAnalytics() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BEFORE_SEND }} />
      <script
        defer
        src="https://stats.clairdev.com/script.js"
        data-website-id="80f07f78-da48-4b75-be65-80b267f6d1da"
        data-domains="laboitedechocolat.clairdev.com"
        data-before-send="bdcBeforeSend"
        data-exclude-search="true"
        data-exclude-hash="true"
        data-do-not-track="true"
      />
    </>
  );
}
