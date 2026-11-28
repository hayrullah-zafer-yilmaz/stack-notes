<template>
  <DiagramFrame caption="Aynı dört karşılaştırma, Equals'ın üç farklı yazımıyla. Yalnızca is ile yazılan Equals'ta düz nokta renkli noktaya eşit, renkli nokta düz noktaya eşit değildir: simetri bozulur. Düz nokta için ayrı bir kol eklemek simetriyi düzeltir, ama kırmızı ile mavi nokta düz noktaya eşitken birbirine eşit olmaz: geçişlilik bozulur. GetType() karşılaştırması ve kayıtların EqualityContract özelliği farklı türleri hiç eşit saymaz ve sözleşmeyi korur.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c403c-title c403c-desc">
      <title id="c403c-title">Kalıtımda Equals'ın üç yazımı</title>
      <desc id="c403c-desc">Bir tablo. Satırlar: nokta.Equals(kirmizi), kirmizi.Equals(nokta), nokta.Equals(mavi), kirmizi.Equals(mavi). Sütunlar: is ile (True, False, True, False; simetri bozuk), is ve Nokta kolu (True, True, True, False; geçişlilik bozuk), GetType() ya da record (dört False; sözleşme korunur).</desc>

      <rect class="n-strong" x="250" y="20" width="146" height="50" rx="6" />
      <text class="t-sm t-b" x="323" y="38">is ile</text>
      <text class="t-xs t-danger" x="323" y="56">simetri bozuk</text>
      <rect class="n-strong" x="404" y="20" width="146" height="50" rx="6" />
      <text class="t-sm t-b" x="477" y="38">is + Nokta kolu</text>
      <text class="t-xs t-warn" x="477" y="56">geçişlilik bozuk</text>
      <rect class="n-strong" x="558" y="20" width="146" height="50" rx="6" />
      <text class="t-sm t-b" x="631" y="38">GetType() / record</text>
      <text class="t-xs t-tip" x="631" y="56">sözleşme korunur</text>

      <text class="t-xs t-mono t-end" x="236" y="98">nokta.Equals(kirmizi)</text>
      <text class="t-xs t-mono t-end" x="236" y="138">kirmizi.Equals(nokta)</text>
      <text class="t-xs t-mono t-end" x="236" y="178">nokta.Equals(mavi)</text>
      <text class="t-xs t-mono t-end" x="236" y="218">kirmizi.Equals(mavi)</text>

      <rect class="n-danger" x="250" y="84" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="323" y="98">True</text>
      <rect class="n-danger" x="250" y="124" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="323" y="138">False</text>
      <rect class="n" x="250" y="164" width="146" height="28" rx="4" />
      <text class="t-xs t-mono" x="323" y="178">True</text>
      <rect class="n" x="250" y="204" width="146" height="28" rx="4" />
      <text class="t-xs t-mono" x="323" y="218">False</text>

      <rect class="n" x="404" y="84" width="146" height="28" rx="4" />
      <text class="t-xs t-mono" x="477" y="98">True</text>
      <rect class="n-warn" x="404" y="124" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="477" y="138">True</text>
      <rect class="n-warn" x="404" y="164" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="477" y="178">True</text>
      <rect class="n-warn" x="404" y="204" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="477" y="218">False</text>

      <rect class="n-tip" x="558" y="84" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="631" y="98">False</text>
      <rect class="n-tip" x="558" y="124" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="631" y="138">False</text>
      <rect class="n-tip" x="558" y="164" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="631" y="178">False</text>
      <rect class="n-tip" x="558" y="204" width="146" height="28" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="631" y="218">False</text>

      <text class="t-xs t-muted" x="360" y="250">kirmizi ve mavi: (1, 2) noktasının iki renkli hali; nokta: renksiz (1, 2)</text>
    </svg>
  </DiagramFrame>
</template>
