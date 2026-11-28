<template>
  <DiagramFrame caption="Ağırlık ile mesafe yer değiştirerek verildiğinde iki tasarımın sonucu. İki parametre de int olduğunda derleyici farkı göremez; program çalışır ve yanlış ücret hesaplar. Her değer kendi türünü taşıdığında aynı hata derleme anında CS1503 ile yakalanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c502b-title c502b-desc">
      <title id="c502b-title">Yer değiştiren iki argüman: int ile ve küçük türlerle</title>
      <desc id="c502b-desc">Solda, parametreleri int agirlikGram ve int mesafeKm olan Kargo yapıcısı: new Kargo(mesafe, agirlik) çağrısında 40 değeri agirlikGram'a, 1200 değeri mesafeKm'ye gider; türler uyduğu için program derlenir ve 78 TL yerine 170 TL hesaplar. Sağda, parametreleri Agirlik ve Mesafe türünde olan Kargo yapıcısı: new Kargo(new Mesafe(40), new Agirlik(1200)) çağrısında türler uymaz ve derleyici CS1503 hatası verir.</desc>
      <defs>
        <marker id="c502b-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c502b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="10" y="12" width="340" height="276" rx="8" />
      <text class="t-sm t-b t-on-warn" x="180" y="36">iki parametre de int</text>
      <rect class="n-plain" x="26" y="50" width="308" height="28" rx="4" />
      <text class="t-xs t-mono" x="180" y="68">new Kargo(mesafe, agirlik)</text>

      <rect class="n-plain" x="40" y="98" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="105" y="116">mesafe = 40</text>
      <rect class="n-plain" x="190" y="98" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="255" y="116">agirlik = 1200</text>

      <path class="l-warn" d="M105 126 L105 156" marker-end="url(#c502b-ahw)" />
      <path class="l-warn" d="M255 126 L255 156" marker-end="url(#c502b-ahw)" />

      <rect class="n-plain" x="40" y="160" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="105" y="178">int agirlikGram</text>
      <rect class="n-plain" x="190" y="160" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="255" y="178">int mesafeKm</text>

      <text class="t-xs t-on-warn" x="180" y="214">int, int'e uyar: derlenir ve çalışır</text>
      <text class="t-sm t-b t-on-warn" x="180" y="242">ücret 170 TL (doğrusu 78 TL)</text>
      <text class="t-xs t-on-warn" x="180" y="268">hata sessizdir</text>

      <rect class="n-tip" x="370" y="12" width="340" height="276" rx="8" />
      <text class="t-sm t-b t-on-tip" x="540" y="36">her değerin kendi türü var</text>
      <rect class="n-plain" x="386" y="50" width="308" height="28" rx="4" />
      <text class="t-xs t-mono" x="540" y="68">new Kargo(new Mesafe(40), new Agirlik(1200))</text>

      <rect class="n-plain" x="400" y="98" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="465" y="116">Mesafe(40)</text>
      <rect class="n-plain" x="550" y="98" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="615" y="116">Agirlik(1200)</text>

      <path class="l-danger l-dash" d="M465 126 L465 156" marker-end="url(#c502b-ahd)" />
      <path class="l-danger l-dash" d="M615 126 L615 156" marker-end="url(#c502b-ahd)" />
      <text class="t-xs t-b t-on-tip t-start" x="473" y="145">uymaz</text>
      <text class="t-xs t-b t-on-tip t-start" x="623" y="145">uymaz</text>

      <rect class="n-plain" x="400" y="160" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="465" y="178">Agirlik agirlik</text>
      <rect class="n-plain" x="550" y="160" width="130" height="28" rx="4" />
      <text class="t-xs t-mono" x="615" y="178">Mesafe mesafe</text>

      <text class="t-xs t-on-tip" x="540" y="214">Mesafe, Agirlik'e dönüşemez</text>
      <text class="t-sm t-b t-mono t-on-tip" x="540" y="242">error CS1503</text>
      <text class="t-xs t-on-tip" x="540" y="268">hata derleme anında yakalanır</text>
    </svg>
  </DiagramFrame>
</template>
