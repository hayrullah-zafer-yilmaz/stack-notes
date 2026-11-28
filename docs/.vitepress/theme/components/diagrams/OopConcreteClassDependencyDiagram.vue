<template>
  <DiagramFrame caption="Solda SiparisServisi, kullandığı göndericiyi kendi içinde new ile üretir; somut SmtpGonderici sınıfı koda kazınmıştır, test de gerçek sunucuya bağlanır. Sağda SiparisServisi yalnızca soyut EpostaGonderici'yi tanır ve göndericiyi yapıcıdan alır. Gerçek programda SmtpGonderici, testte SahteGonderici verilir; SiparisServisi'nin kodu değişmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c312b-title c312b-desc">
      <title id="c312b-title">Somut sınıfa bağlanmak ve soyutlamaya bağlanmak</title>
      <desc id="c312b-desc">İki bölme. Sol bölme, somut sınıfa bağlı: SiparisServisi kutusundan aşağı kırmızı bir ok SmtpGonderici kutusuna gider, ok new ile kendisi üretir diye etiketli; altta bir uyarı kutusu testte de gerçek sunucuya bağlanır ve gönderici değişirse SiparisServisi de değişir der. Sağ bölme, soyutlamaya bağlı: SiparisServisi kutusundan aşağı bir ok soyut EpostaGonderici kutusuna gider; altta SmtpGonderici ve SahteGonderici kutularından yukarı, EpostaGonderici'ye türer okları çıkar.</desc>
      <defs>
        <marker id="c312b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c312b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c312b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="24">Somut sınıfa bağlı</text>
      <text class="t-sm t-b" x="540" y="24">Soyutlamaya bağlı</text>
      <path class="l l-thin l-dash" d="M360 12 V290" />

      <rect class="n-strong" x="60" y="40" width="240" height="50" rx="6" />
      <text class="t-sm t-mono t-b" x="180" y="60">SiparisServisi</text>
      <text class="t-xs t-mono" x="180" y="78">_gonderici = new SmtpGonderici()</text>

      <path class="l-danger" d="M180 90 V128" marker-end="url(#c312b-ahd)" />
      <text class="t-xs t-danger t-start" x="190" y="113">new ile kendisi üretir</text>

      <rect class="n-danger" x="60" y="132" width="240" height="40" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="180" y="152">SmtpGonderici</text>

      <rect class="n-warn" x="40" y="206" width="280" height="64" rx="6" />
      <text class="t-xs t-on-warn" x="180" y="228">testte de gerçek sunucuya bağlanır</text>
      <text class="t-xs t-on-warn" x="180" y="246">gönderici değişirse SiparisServisi</text>
      <text class="t-xs t-on-warn" x="180" y="262">de değişmek zorunda kalır</text>
      <path class="l-warn l-dash" d="M180 172 V206" />

      <rect class="n-strong" x="420" y="40" width="240" height="50" rx="6" />
      <text class="t-xs t-mono t-b" x="540" y="60">SiparisServisi(EpostaGonderici g)</text>
      <text class="t-xs" x="540" y="78">göndericiyi yapıcıdan alır</text>

      <path class="l-accent" d="M540 90 V128" marker-end="url(#c312b-aha)" />
      <text class="t-xs t-accent t-start" x="550" y="113">yalnızca soyutu tanır</text>

      <rect class="n-ghost" x="420" y="132" width="240" height="40" rx="6" />
      <text class="t-sm t-mono" x="540" y="152">abstract EpostaGonderici</text>

      <rect class="n-tip" x="384" y="222" width="150" height="48" rx="6" />
      <text class="t-xs t-mono t-b t-on-tip" x="459" y="242">SmtpGonderici</text>
      <text class="t-xs t-on-tip" x="459" y="260">gerçek programda</text>

      <rect class="n-tip" x="550" y="222" width="150" height="48" rx="6" />
      <text class="t-xs t-mono t-b t-on-tip" x="625" y="242">SahteGonderici</text>
      <text class="t-xs t-on-tip" x="625" y="260">testte</text>

      <path class="l" d="M459 222 V176" marker-end="url(#c312b-ah)" />
      <path class="l" d="M625 222 V176" marker-end="url(#c312b-ah)" />
      <text class="t-xs t-muted" x="542" y="200">türer</text>
    </svg>
  </DiagramFrame>
</template>
