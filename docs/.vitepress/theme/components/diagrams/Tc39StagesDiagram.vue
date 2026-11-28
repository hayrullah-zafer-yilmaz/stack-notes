<template>
  <DiagramFrame caption="TC39 öneri süreci: bir fikir Aşama 0'dan başlar, her aşamada komitenin oy birliğiyle (consensus) bir sonrakine geçer. Aşama 4'e ulaşan öneri, sonraki yıllık ECMAScript baskısına girer.">
    <svg viewBox="0 0 720 444" role="img" aria-labelledby="tc-title tc-desc">
      <title id="tc-title">TC39 öneri aşamaları: 0, 1, 2, 2.7, 3 ve 4</title>
      <desc id="tc-desc">Altı satır. Her satırda solda aşama numarası, sağda aşamanın adı ve giriş ölçütü yazar. Aşama 0 fikir, Aşama 1 öneri, Aşama 2 taslak, Aşama 2.7 ilke olarak onaylı, Aşama 3 aday, Aşama 4 tamamlandı.</desc>
      <defs>
        <marker id="tc-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="120" height="54" rx="6" />
      <text class="t-b" x="80" y="47">Aşama 0</text>
      <rect class="n-plain" x="160" y="20" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="39">Fikir (Strawperson)</text>
      <text class="t-sm t-muted t-start" x="176" y="58">Henüz resmi bir öneri değil; bir TC39 üyesinin komiteye getirdiği fikir.</text>
      <path class="l" d="M80 74 V88" marker-end="url(#tc-ah)" />

      <rect class="n" x="20" y="90" width="120" height="54" rx="6" />
      <text class="t-b" x="80" y="117">Aşama 1</text>
      <rect class="n-plain" x="160" y="90" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="109">Öneri (Proposal)</text>
      <text class="t-sm t-muted t-start" x="176" y="128">Sorun ve çözüm taslağı yazılı; bir şampiyon (champion) öneriyi üstlenmiş.</text>
      <path class="l" d="M80 144 V158" marker-end="url(#tc-ah)" />

      <rect class="n" x="20" y="160" width="120" height="54" rx="6" />
      <text class="t-b" x="80" y="187">Aşama 2</text>
      <rect class="n-plain" x="160" y="160" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="179">Taslak (Draft)</text>
      <text class="t-sm t-muted t-start" x="176" y="198">Sözdizimi ve anlam şartname diliyle yazıldı; ayrıntılar hala değişebilir.</text>
      <path class="l" d="M80 214 V228" marker-end="url(#tc-ah)" />

      <rect class="n-strong" x="20" y="230" width="120" height="54" rx="6" />
      <text class="t-b" x="80" y="257">Aşama 2.7</text>
      <rect class="n-plain" x="160" y="230" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="249">İlke olarak onaylı (Approved in principle)</text>
      <text class="t-sm t-muted t-start" x="176" y="268">Şartname metni tamam ve gözden geçirildi; Test262 testleri yazılıyor.</text>
      <path class="l" d="M80 284 V298" marker-end="url(#tc-ah)" />

      <rect class="n-info" x="20" y="300" width="120" height="54" rx="6" />
      <text class="t-b t-on-info" x="80" y="327">Aşama 3</text>
      <rect class="n-plain" x="160" y="300" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="319">Aday (Candidate)</text>
      <text class="t-sm t-muted t-start" x="176" y="338">Testler hazır; motorlar uygulamaya başlar, değişiklik artık nadirdir.</text>
      <path class="l" d="M80 354 V368" marker-end="url(#tc-ah)" />

      <rect class="n-tip" x="20" y="370" width="120" height="54" rx="6" />
      <text class="t-b t-on-tip" x="80" y="397">Aşama 4</text>
      <rect class="n-plain" x="160" y="370" width="540" height="54" rx="6" />
      <text class="t-b t-start" x="176" y="389">Tamamlandı (Finished)</text>
      <text class="t-sm t-muted t-start" x="176" y="408">İki uyumlu uygulama + Test262 + editör onayı; sonraki yıllık baskıya girer.</text>
    </svg>
  </DiagramFrame>
</template>
