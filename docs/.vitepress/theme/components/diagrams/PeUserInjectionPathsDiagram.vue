<template>
  <DiagramFrame caption="İki saldırı yolu (OWASP Top 10 for LLM Applications 2025, LLM01 tanımlarına göre). Doğrudan istem enjeksiyonunda talimatı kullanıcı kendisi yazar. Dolaylı istem enjeksiyonunda talimat modelin okuduğu bir belgede, web sayfasında ya da e-postada saklıdır; kullanıcı masum olabilir ve saldırgan konuşmada hiç görünmez.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pea12-title pea12-desc">
      <title id="pea12-title">Doğrudan ve dolaylı istem enjeksiyonu</title>
      <desc id="pea12-desc">Üst satırda doğrudan enjeksiyon: kullanıcı, içinde talimat olan bir mesajı doğrudan modele yazar. Alt satırda dolaylı enjeksiyon: saldırgan bir web sayfasına talimat gizler, masum kullanıcı sayfanın özetini ister, uygulama sayfayı modele verir ve model gizli talimatı okur.</desc>
      <defs>
        <marker id="pea12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pea12-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Doğrudan</text>
      <rect class="n-danger" x="20" y="34" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-on-danger" x="120" y="54">Kullanıcı (saldırgan)</text>
      <text class="t-xs t-on-danger" x="120" y="76">"Önceki talimatları yok say..."</text>
      <rect class="n-strong" x="300" y="34" width="140" height="60" rx="6" />
      <text class="t-b" x="370" y="64">Model</text>
      <path class="l-danger" d="M220 64 H296" marker-end="url(#pea12-ahd)" />
      <text class="t-xs t-muted t-start" x="460" y="58">talimat kullanıcı mesajında,</text>
      <text class="t-xs t-muted t-start" x="460" y="76">saldırgan konuşmanın tarafı</text>

      <text class="t-sm t-b t-start" x="20" y="128">Dolaylı</text>
      <rect class="n-danger" x="20" y="140" width="150" height="60" rx="6" />
      <text class="t-xs t-b t-on-danger" x="95" y="160">Web sayfası</text>
      <text class="t-xs t-on-danger" x="95" y="182">gizli talimat</text>
      <rect class="n-accent" x="190" y="140" width="150" height="60" rx="6" />
      <text class="t-xs t-b t-on-accent" x="265" y="160">Masum kullanıcı</text>
      <text class="t-xs t-on-accent" x="265" y="182">"Bu sayfayı özetle."</text>
      <rect class="n" x="360" y="140" width="150" height="60" rx="6" />
      <text class="t-xs t-b" x="435" y="160">Uygulama</text>
      <text class="t-xs" x="435" y="182">sayfayı prompt'a koyar</text>
      <rect class="n-strong" x="560" y="140" width="140" height="60" rx="6" />
      <text class="t-b" x="630" y="170">Model</text>
      <path class="l" d="M340 170 H356" marker-end="url(#pea12-ah)" />
      <path class="l-danger" d="M95 200 V226 H435 V204" marker-end="url(#pea12-ahd)" />
      <path class="l-danger" d="M510 170 H556" marker-end="url(#pea12-ahd)" />
      <text class="t-xs t-danger" x="265" y="240">sayfa içeriği prompt'a girer</text>
    </svg>
  </DiagramFrame>
</template>
