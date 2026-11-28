<template>
  <DiagramFrame caption="Sayfadaki örneğin varlık grafı. Aynı paragrafta geçen iki varlık bir kenarla bağlıdır ve kenarın üstünde kaynağı olan paragraf yazar. Tohum düğüm Ayşe Demir'dir; vurgulu yol p1, p2 ve p3 üzerinden İzmir'e gider. 'yönetici' düğümü üç paragrafta geçen genel bir düğümdür ve cevapla ilgisi olmayan Mobil ekibini ve izin taleplerini tohuma iki adım yaklaştırır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r08q-title r08q-desc">
      <title id="r08q-title">Örnek varlık grafı ve cevap yolu</title>
      <desc id="r08q-desc">Üst sırada soldan sağa Ayşe Demir, Veri Platformu, Kerem Aydın ve İzmir düğümleri p1, p2 ve p3 etiketli vurgulu kenarlarla bağlı. Ortada yönetici düğümü; Veri Platformu ve Kerem Aydın'a p2 ile, Mobil ve Selin Koç'a p5 ile, izin talebi düğümüne p7 ile bağlı. İzin talebi İK'ya p8 ile bağlı. Alt sırada Ayşe Yılmaz, Mobil, Selin Koç ve Ankara; solda İstanbul. Ayşe Yılmaz, Mobil ve İstanbul birbirine p4 ile, Mobil ile Selin Koç p5 ile, Selin Koç ile Ankara p6 ile bağlı.</desc>

      <path class="l-accent" d="M120 50 H180" />
      <text class="t-xs t-b t-accent" x="150" y="42">p1</text>
      <path class="l-accent" d="M280 50 H340" />
      <text class="t-xs t-b t-accent" x="310" y="42">p2</text>
      <path class="l-accent" d="M440 50 H500" />
      <text class="t-xs t-b t-accent" x="470" y="42">p3</text>

      <path class="l l-thin" d="M250 63 L285 137" />
      <text class="t-xs t-muted t-end" x="262" y="104">p2</text>
      <path class="l l-thin" d="M370 63 L315 137" />
      <text class="t-xs t-muted t-start" x="348" y="104">p2</text>
      <path class="l l-thin" d="M350 150 H430" />
      <text class="t-xs t-muted" x="390" y="142">p7</text>
      <path class="l l-thin" d="M530 150 H590" />
      <text class="t-xs t-muted" x="560" y="142">p8</text>

      <path class="l l-thin" d="M70 163 V237" />
      <text class="t-xs t-muted t-start" x="76" y="204">p4</text>
      <path class="l l-thin" d="M120 250 H180" />
      <text class="t-xs t-muted" x="150" y="242">p4</text>
      <path class="l l-thin" d="M195 237 L105 163" />
      <text class="t-xs t-muted" x="160" y="190">p4</text>
      <path class="l l-thin" d="M245 237 L285 163" />
      <text class="t-xs t-muted t-end" x="258" y="204">p5</text>
      <path class="l l-thin" d="M375 237 L315 163" />
      <text class="t-xs t-muted t-start" x="352" y="204">p5</text>
      <path class="l l-thin" d="M280 250 H340" />
      <text class="t-xs t-muted" x="310" y="242">p5</text>
      <path class="l l-thin" d="M440 250 H500" />
      <text class="t-xs t-muted" x="470" y="242">p6</text>

      <rect class="n-accent" x="20" y="37" width="100" height="26" rx="13" />
      <text class="t-xs t-b t-on-accent" x="70" y="50">Ayşe Demir</text>
      <rect class="n" x="180" y="37" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="230" y="50">Veri Platformu</text>
      <rect class="n" x="340" y="37" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="390" y="50">Kerem Aydın</text>
      <rect class="n-tip" x="500" y="37" width="100" height="26" rx="13" />
      <text class="t-xs t-b t-on-tip" x="550" y="50">İzmir</text>

      <rect class="n" x="20" y="137" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="70" y="150">İstanbul</text>
      <rect class="n-warn" x="250" y="137" width="100" height="26" rx="13" />
      <text class="t-xs t-b t-on-warn" x="300" y="150">yönetici</text>
      <text class="t-xs t-b t-warn t-end" x="244" y="154">genel düğüm</text>
      <rect class="n" x="430" y="137" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="480" y="150">izin talebi</text>
      <rect class="n" x="590" y="137" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="640" y="150">İK</text>

      <rect class="n" x="20" y="237" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="70" y="250">Ayşe Yılmaz</text>
      <rect class="n" x="180" y="237" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="230" y="250">Mobil</text>
      <rect class="n" x="340" y="237" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="390" y="250">Selin Koç</text>
      <rect class="n" x="500" y="237" width="100" height="26" rx="13" />
      <text class="t-xs t-b" x="550" y="250">Ankara</text>
    </svg>
  </DiagramFrame>
</template>
