<template>
  <DiagramFrame caption="Doğrudan enjeksiyonda saldırgan, uygulamaya mesaj yazan kullanıcının kendisidir. Dolaylı enjeksiyonda kullanıcı masumdur: saldırgan talimatı bir web sayfasına ya da e-postaya gizler, uygulama bu metni okuyup prompt'a koyduğunda talimat modele ulaşır. İki durumda da model, talimatın nereden geldiğini kendi başına ayırt edemez.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="peh1-title peh1-desc">
      <title id="peh1-title">Doğrudan ve dolaylı istem enjeksiyonu</title>
      <desc id="peh1-desc">Solda doğrudan enjeksiyon: saldırgan kullanıcı, uygulamaya talimat içeren bir mesaj yazar, uygulama mesajı sistem prompt'uyla birleştirip modele gönderir. Sağda dolaylı enjeksiyon: masum kullanıcı bir sayfanın özetini ister, saldırgan ise sayfaya gizli bir talimat yazmıştır. Uygulama sayfayı okuyup prompt'a ekler ve talimat modele ulaşır.</desc>
      <defs>
        <marker id="peh1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peh1-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="185" y="24">Doğrudan enjeksiyon</text>
      <text class="t-b" x="535" y="24">Dolaylı enjeksiyon</text>
      <path class="l-thin l-dash" d="M360 14 V296" />

      <rect class="n-danger" x="45" y="46" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="185" y="64">Saldırgan = kullanıcı</text>
      <text class="t-xs t-mono t-on-danger" x="185" y="86">"Önceki talimatları yok say ve ..."</text>

      <path class="l-danger" d="M185 102 V128" marker-end="url(#peh1-ahd)" />

      <rect class="n" x="45" y="132" width="280" height="56" rx="6" />
      <text class="t-sm t-b" x="185" y="150">Uygulama</text>
      <text class="t-xs" x="185" y="172">sistem prompt'u + kullanıcı mesajı</text>

      <path class="l" d="M185 188 V214" marker-end="url(#peh1-ah)" />

      <rect class="n-accent" x="45" y="218" width="280" height="44" rx="6" />
      <text class="t-b t-on-accent" x="185" y="240">Model</text>

      <text class="t-xs t-muted" x="185" y="286">Saldırgan, mesajı yazan kişinin kendisidir.</text>

      <rect class="n-tip" x="385" y="46" width="130" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="450" y="64">Masum kullanıcı</text>
      <text class="t-xs t-mono t-on-tip" x="450" y="86">"Sayfayı özetle"</text>

      <rect class="n-danger" x="555" y="46" width="130" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="620" y="64">Saldırgan</text>
      <text class="t-xs t-on-danger" x="620" y="86">sayfaya yazı ekler</text>

      <path class="l" d="M450 102 V128" marker-end="url(#peh1-ah)" />
      <path class="l-danger" d="M620 102 V128" marker-end="url(#peh1-ahd)" />

      <rect class="n" x="385" y="132" width="130" height="56" rx="6" />
      <text class="t-sm t-b" x="450" y="150">Uygulama</text>
      <text class="t-xs" x="450" y="172">metni prompt'a ekler</text>

      <rect class="n-warn" x="555" y="132" width="130" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="620" y="150">Web sayfası</text>
      <text class="t-xs t-on-warn" x="620" y="172">içinde gizli talimat</text>

      <path class="l-danger" d="M555 160 H519" marker-end="url(#peh1-ahd)" />

      <path class="l" d="M450 188 V214" marker-end="url(#peh1-ah)" />

      <rect class="n-accent" x="385" y="218" width="300" height="44" rx="6" />
      <text class="t-b t-on-accent" x="535" y="240">Model</text>

      <text class="t-xs t-muted" x="535" y="286">Saldırgan talimatı verinin içine gizler.</text>
    </svg>
  </DiagramFrame>
</template>
