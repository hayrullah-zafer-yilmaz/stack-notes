<template>
  <DiagramFrame caption="İstemci–sunucu modeli: tarayıcı (istemci) bir HTTP isteği gönderir, sunucu bir HTTP yanıtı döndürür. Client-side JavaScript kullanıcının cihazında, server-side kod uzak makinede çalışır. İstemcideki kod kullanıcıya açıktır; sunucudaki kod ve gizli bilgiler sunucuda kalır.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="cs-title cs-desc">
      <title id="cs-title">İstemci ve sunucu arasında HTTP isteği ve yanıtı</title>
      <desc id="cs-desc">Solda istemci kutusu: HTML'i ayrıştırma, CSS ile çizim, client-side JavaScript, olaylar ve fetch, tarayıcı depolaması. Sağda sunucu kutusu: isteği karşılama, server-side kod, veritabanı, kimlik doğrulama, gizli anahtarlar. Ortada soldan sağa HTTP isteği, sağdan sola HTTP yanıtı okları.</desc>
      <defs>
        <marker id="cs-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="cs-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="250" height="300" rx="6" />
      <text class="t-lg" x="145" y="44">İstemci (client)</text>
      <text class="t-sm t-muted" x="145" y="66">Kullanıcının tarayıcısı</text>
      <rect class="n-plain" x="36" y="84" width="218" height="36" rx="6" />
      <text class="t-sm" x="145" y="102">HTML'i ayrıştırma, DOM</text>
      <rect class="n-plain" x="36" y="128" width="218" height="36" rx="6" />
      <text class="t-sm" x="145" y="146">CSS ile sayfayı çizme</text>
      <rect class="n-accent" x="36" y="172" width="218" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="145" y="190">Client-side JavaScript</text>
      <rect class="n-plain" x="36" y="216" width="218" height="36" rx="6" />
      <text class="t-sm" x="145" y="234">Olaylar, doğrulama, fetch</text>
      <rect class="n-plain" x="36" y="260" width="218" height="36" rx="6" />
      <text class="t-sm" x="145" y="278">localStorage, IndexedDB</text>

      <rect class="n" x="450" y="20" width="250" height="300" rx="6" />
      <text class="t-lg" x="575" y="44">Sunucu (server)</text>
      <text class="t-sm t-muted" x="575" y="66">Uzak makine / bulut</text>
      <rect class="n-plain" x="466" y="84" width="218" height="36" rx="6" />
      <text class="t-sm" x="575" y="102">HTTP isteğini karşılama</text>
      <rect class="n-info" x="466" y="128" width="218" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="575" y="146">Server-side kod (Node.js…)</text>
      <rect class="n-plain" x="466" y="172" width="218" height="36" rx="6" />
      <text class="t-sm" x="575" y="190">Veritabanı erişimi</text>
      <rect class="n-plain" x="466" y="216" width="218" height="36" rx="6" />
      <text class="t-sm" x="575" y="234">Kimlik doğrulama</text>
      <rect class="n-plain" x="466" y="260" width="218" height="36" rx="6" />
      <text class="t-sm" x="575" y="278">Gizli anahtarlar, iş kuralları</text>

      <path class="l-accent" d="M270 140 H444" marker-end="url(#cs-ah-accent)" />
      <text class="t-sm t-b t-accent" x="360" y="122">HTTP isteği</text>
      <text class="t-sm t-mono" x="360" y="158">GET /api/urunler</text>

      <path class="l" d="M450 240 H276" marker-end="url(#cs-ah)" />
      <text class="t-sm t-b" x="360" y="222">HTTP yanıtı</text>
      <text class="t-sm t-mono" x="360" y="258">200 OK · JSON</text>

      <text class="t-sm t-muted" x="145" y="342">Kod kullanıcıya görünür</text>
      <text class="t-sm t-muted" x="575" y="342">Kod kullanıcıya görünmez</text>
    </svg>
  </DiagramFrame>
</template>
