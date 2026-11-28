<template>
  <DiagramFrame caption="Basamak toplama döngüsünün bellekte bıraktığı izler. Her tur aynı iki değişkenin üzerine yeni değer yazar: sayi bir basamak kısalır, toplam o basamak kadar büyür. Döngü bittiğinde yalnızca son durum kalır; önceki değerler silinmiştir.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="opa4-title opa4-desc">
      <title id="opa4-title">Döngünün her turunda değişen durum</title>
      <desc id="opa4-desc">Soldan sağa beş kutu var: başlangıç, 1. tur, 2. tur, 3. tur ve 4. tur. Başlangıçta sayi 4728, toplam 0. Birinci turda 8 eklenir: sayi 472, toplam 8. İkinci turda 2 eklenir: sayi 47, toplam 10. Üçüncü turda 7 eklenir: sayi 4, toplam 17. Dördüncü turda 4 eklenir: sayi 0, toplam 21. Son kutu vurgulanmıştır.</desc>
      <defs>
        <marker id="opa4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm" x="360" y="22">while (sayi &gt; 0) döngüsünün her turu aynı iki hücrenin üzerine yazar</text>

      <rect class="n" x="10" y="44" width="116" height="116" rx="6" />
      <text class="t-sm t-b" x="68" y="64">Başlangıç</text>
      <rect class="n-plain" x="22" y="82" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="68" y="96">sayi = 4728</text>
      <rect class="n-plain" x="22" y="118" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="68" y="132">toplam = 0</text>

      <path class="l" d="M127 113 H154" marker-end="url(#opa4-ah)" />
      <text class="t-xs t-mono t-accent" x="140" y="100">+8</text>

      <rect class="n" x="156" y="44" width="116" height="116" rx="6" />
      <text class="t-sm t-b" x="214" y="64">1. tur</text>
      <rect class="n-plain" x="168" y="82" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="214" y="96">sayi = 472</text>
      <rect class="n-plain" x="168" y="118" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="214" y="132">toplam = 8</text>

      <path class="l" d="M273 113 H300" marker-end="url(#opa4-ah)" />
      <text class="t-xs t-mono t-accent" x="286" y="100">+2</text>

      <rect class="n" x="302" y="44" width="116" height="116" rx="6" />
      <text class="t-sm t-b" x="360" y="64">2. tur</text>
      <rect class="n-plain" x="314" y="82" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="360" y="96">sayi = 47</text>
      <rect class="n-plain" x="314" y="118" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="360" y="132">toplam = 10</text>

      <path class="l" d="M419 113 H446" marker-end="url(#opa4-ah)" />
      <text class="t-xs t-mono t-accent" x="432" y="100">+7</text>

      <rect class="n" x="448" y="44" width="116" height="116" rx="6" />
      <text class="t-sm t-b" x="506" y="64">3. tur</text>
      <rect class="n-plain" x="460" y="82" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="506" y="96">sayi = 4</text>
      <rect class="n-plain" x="460" y="118" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="506" y="132">toplam = 17</text>

      <path class="l" d="M565 113 H592" marker-end="url(#opa4-ah)" />
      <text class="t-xs t-mono t-accent" x="578" y="100">+4</text>

      <rect class="n-tip" x="594" y="44" width="116" height="116" rx="6" />
      <text class="t-sm t-b t-on-tip" x="652" y="64">4. tur</text>
      <rect class="n-plain" x="606" y="82" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="652" y="96">sayi = 0</text>
      <rect class="n-plain" x="606" y="118" width="92" height="28" rx="4" />
      <text class="t-xs t-mono" x="652" y="132">toplam = 21</text>

      <text class="t-xs t-muted" x="360" y="186">sayi 0 olunca koşul yanlış olur ve döngü biter; ekranda yalnızca son toplam görünür</text>
    </svg>
  </DiagramFrame>
</template>
