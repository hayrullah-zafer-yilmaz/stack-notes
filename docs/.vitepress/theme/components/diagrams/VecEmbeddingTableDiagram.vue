<template>
  <DiagramFrame caption="Gömme tablosunda bakma. Tokenizer “evlerimizden” sözcüğünü dört parçaya böler; her parçanın bir kimliği vardır. Kimlik, tablonun hangi satırının okunacağını söyler ve o satır token'ın vektörü olur. Oyuncak tabloda 9 satır ve 4 sütun var; Llama 3 8B'de 128.256 satır ve 4.096 sütun vardır. Sayılar sayfadaki koddan alındı.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vca13-title vca13-desc">
      <title id="vca13-title">Token kimliğinden gömme tablosunun satırına</title>
      <desc id="vca13-desc">Solda dört parça ve kimlikleri: ev 1, ler 2, imiz 3, den 4. Her kimlikten bir çizgi, ortadaki dokuz satırlık gömme tablosunun aynı numaralı satırına gider; bu dört satır vurgulanmıştır. Vurgulu satırlardan sağa dört vektör çıkar; her birinde dört ondalıklı sayı vardır.</desc>
      <defs>
        <marker id="vca13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="90" y="22">parça → kimlik</text>
      <text class="t-sm t-b" x="370" y="22">gömme tablosu (9 × 4)</text>
      <text class="t-sm t-b" x="618" y="22">token vektörleri</text>
      <rect class="n" x="20" y="60" width="72" height="30" rx="4" />
      <text class="t-sm t-mono" x="56" y="75">ev</text>
      <path class="l" d="M92 75 H112" marker-end="url(#vca13-ah)" />
      <rect class="n-strong" x="116" y="60" width="44" height="30" rx="4" />
      <text class="t-sm t-mono" x="138" y="75">1</text>
      <path class="l l-thin" d="M160 75 H176 V72 H266" marker-end="url(#vca13-ah)" />
      <rect class="n" x="20" y="100" width="72" height="30" rx="4" />
      <text class="t-sm t-mono" x="56" y="115">ler</text>
      <path class="l" d="M92 115 H112" marker-end="url(#vca13-ah)" />
      <rect class="n-strong" x="116" y="100" width="44" height="30" rx="4" />
      <text class="t-sm t-mono" x="138" y="115">2</text>
      <path class="l l-thin" d="M160 115 H192 V96 H266" marker-end="url(#vca13-ah)" />
      <rect class="n" x="20" y="140" width="72" height="30" rx="4" />
      <text class="t-sm t-mono" x="56" y="155">imiz</text>
      <path class="l" d="M92 155 H112" marker-end="url(#vca13-ah)" />
      <rect class="n-strong" x="116" y="140" width="44" height="30" rx="4" />
      <text class="t-sm t-mono" x="138" y="155">3</text>
      <path class="l l-thin" d="M160 155 H208 V120 H266" marker-end="url(#vca13-ah)" />
      <rect class="n" x="20" y="180" width="72" height="30" rx="4" />
      <text class="t-sm t-mono" x="56" y="195">den</text>
      <path class="l" d="M92 195 H112" marker-end="url(#vca13-ah)" />
      <rect class="n-strong" x="116" y="180" width="44" height="30" rx="4" />
      <text class="t-sm t-mono" x="138" y="195">4</text>
      <path class="l l-thin" d="M160 195 H224 V144 H266" marker-end="url(#vca13-ah)" />
      <rect class="n" x="270" y="36" width="200" height="24" />
      <text class="t-xs t-mono t-muted t-start" x="280" y="48">0  &lt;bas&gt;</text>
      <text class="t-xs t-mono t-muted t-end" x="462" y="48">satır 0</text>
      <rect class="n-info" x="270" y="60" width="200" height="24" />
      <text class="t-xs t-mono t-on-info t-start" x="280" y="72">1  ev</text>
      <text class="t-xs t-mono t-on-info t-end" x="462" y="72">seçildi</text>
      <rect class="n-info" x="270" y="84" width="200" height="24" />
      <text class="t-xs t-mono t-on-info t-start" x="280" y="96">2  ler</text>
      <text class="t-xs t-mono t-on-info t-end" x="462" y="96">seçildi</text>
      <rect class="n-info" x="270" y="108" width="200" height="24" />
      <text class="t-xs t-mono t-on-info t-start" x="280" y="120">3  imiz</text>
      <text class="t-xs t-mono t-on-info t-end" x="462" y="120">seçildi</text>
      <rect class="n-info" x="270" y="132" width="200" height="24" />
      <text class="t-xs t-mono t-on-info t-start" x="280" y="144">4  den</text>
      <text class="t-xs t-mono t-on-info t-end" x="462" y="144">seçildi</text>
      <rect class="n" x="270" y="156" width="200" height="24" />
      <text class="t-xs t-mono t-muted t-start" x="280" y="168">5  okul</text>
      <text class="t-xs t-mono t-muted t-end" x="462" y="168">satır 5</text>
      <rect class="n" x="270" y="180" width="200" height="24" />
      <text class="t-xs t-mono t-muted t-start" x="280" y="192">6  a</text>
      <text class="t-xs t-mono t-muted t-end" x="462" y="192">satır 6</text>
      <rect class="n" x="270" y="204" width="200" height="24" />
      <text class="t-xs t-mono t-muted t-start" x="280" y="216">7  yüz</text>
      <text class="t-xs t-mono t-muted t-end" x="462" y="216">satır 7</text>
      <rect class="n" x="270" y="228" width="200" height="24" />
      <text class="t-xs t-mono t-muted t-start" x="280" y="240">8  lira</text>
      <text class="t-xs t-mono t-muted t-end" x="462" y="240">satır 8</text>
      <rect class="n-accent" x="530" y="48" width="176" height="34" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="618" y="65">0,07  −0,27  −0,88  0,01</text>
      <path class="l" d="M470 72 H496 V65 H526" marker-end="url(#vca13-ah)" />
      <rect class="n-accent" x="530" y="96" width="176" height="34" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="618" y="113">−0,93  −0,13  −0,86  −0,82</text>
      <path class="l" d="M470 96 H496 V113 H526" marker-end="url(#vca13-ah)" />
      <rect class="n-accent" x="530" y="144" width="176" height="34" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="618" y="161">−0,15  0,65  −0,75  −0,55</text>
      <path class="l" d="M470 120 H496 V161 H526" marker-end="url(#vca13-ah)" />
      <rect class="n-accent" x="530" y="192" width="176" height="34" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="618" y="209">0,25  0,90  0,15  −0,21</text>
      <path class="l" d="M470 144 H496 V209 H526" marker-end="url(#vca13-ah)" />
    </svg>
  </DiagramFrame>
</template>
