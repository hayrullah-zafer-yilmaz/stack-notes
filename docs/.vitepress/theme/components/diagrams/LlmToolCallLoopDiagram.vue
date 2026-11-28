<template>
  <DiagramFrame caption="Araç çağırmada model hiçbir şeyi kendisi çalıştırmaz. Hangi aracı hangi argümanlarla çağırmak istediğini yapılandırılmış bir JSON olarak yazar. Aracı uygulamanız çalıştırır ve sonucu modele geri verir. Model son cevabı bu sonuca dayanarak yazar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmi2-title lmi2-desc">
      <title id="lmi2-title">Araç çağırma döngüsü</title>
      <desc id="lmi2-desc">İki sütun vardır: solda uygulamanız, sağda LLM. Birinci adımda uygulama soruyu ve araç tanımlarını modele gönderir. İkinci adımda model araç adı ve argümanlarını içeren bir JSON döndürür. Üçüncü adımda uygulama izin listesini ve argümanları denetleyip aracı çalıştırır ve sonucu gönderir. Dördüncü adımda model son cevabı düz metin olarak yazar.</desc>
      <defs>
        <marker id="lmi2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmi2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-lg" x="160" y="20">Uygulamanız</text>
      <text class="t-lg" x="560" y="20">LLM</text>
      <path class="l l-thin l-dash" d="M360 36 V290" />

      <rect class="n" x="20" y="40" width="280" height="54" rx="6" />
      <text class="t-b" x="160" y="58">1. Soru + araç tanımları</text>
      <text class="t-xs t-mono t-muted" x="160" y="78">hava_durumu(sehir: string)</text>

      <rect class="n-accent" x="420" y="100" width="280" height="54" rx="6" />
      <text class="t-b t-on-accent" x="560" y="118">2. Araç çağrısı (JSON)</text>
      <text class="t-xs t-mono t-on-accent" x="560" y="138">{"arac": "hava_durumu", ...}</text>

      <rect class="n-warn" x="20" y="160" width="280" height="54" rx="6" />
      <text class="t-b t-on-warn" x="160" y="178">3. Denetle, aracı çalıştır</text>
      <text class="t-xs t-on-warn" x="160" y="198">izin listesi, argümanlar · sonuç: 24</text>

      <rect class="n-tip" x="420" y="220" width="280" height="54" rx="6" />
      <text class="t-b t-on-tip" x="560" y="238">4. Son cevap (metin)</text>
      <text class="t-xs t-on-tip" x="560" y="258">İzmir'de hava 24 derece.</text>

      <path class="l" d="M300 76 L416 118" marker-end="url(#lmi2-ah)" />
      <path class="l-accent" d="M420 136 L304 178" marker-end="url(#lmi2-ah-accent)" />
      <path class="l" d="M300 196 L416 238" marker-end="url(#lmi2-ah)" />
    </svg>
  </DiagramFrame>
</template>
