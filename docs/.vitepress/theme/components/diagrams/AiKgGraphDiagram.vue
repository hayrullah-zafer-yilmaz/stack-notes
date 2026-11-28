<template>
  <DiagramFrame caption="Sayfadaki üçlü listesinin bir bölümü graf olarak çizilmiştir. Her ok bir üçlüdür: okun çıktığı düğüm özne, okun etiketi yüklem, okun vardığı düğüm nesnedir. Kesikli kutular tek bir varlığı değil, bir sınıfı (türü) gösterir.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="yzc3-title yzc3-desc">
      <title id="yzc3-title">Küçük bir bilgi grafı</title>
      <desc id="yzc3-desc">Orhan Pamuk ve Aziz Sancar düğümlerinden "tür" okları insan sınıfına gider. Orhan Pamuk'tan İstanbul'a, Aziz Sancar'dan Savur'a "doğum yeri" okları vardır. İstanbul ve Savur "ülke" oklarıyla Türkiye'ye, Türkiye "başkent" okuyla Ankara'ya bağlanır. İstanbul'dan şehir sınıfına bir "tür" oku gider.</desc>
      <defs>
        <marker id="yzc3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="50" y="50" width="140" height="40" rx="6" />
      <text class="t-b t-on-accent" x="120" y="70">Orhan Pamuk</text>

      <rect class="n-accent" x="50" y="270" width="140" height="40" rx="6" />
      <text class="t-b t-on-accent" x="120" y="290">Aziz Sancar</text>

      <rect class="n-ghost" x="75" y="162" width="90" height="36" rx="18" />
      <text class="t-sm" x="120" y="180">insan</text>

      <rect class="n" x="305" y="50" width="110" height="40" rx="6" />
      <text class="t-b" x="360" y="70">İstanbul</text>

      <rect class="n" x="305" y="270" width="110" height="40" rx="6" />
      <text class="t-b" x="360" y="290">Savur</text>

      <rect class="n-ghost" x="555" y="52" width="90" height="36" rx="18" />
      <text class="t-sm" x="600" y="70">şehir</text>

      <rect class="n" x="505" y="162" width="110" height="36" rx="6" />
      <text class="t-b" x="560" y="180">Türkiye</text>

      <rect class="n" x="510" y="302" width="100" height="36" rx="6" />
      <text class="t-b" x="560" y="320">Ankara</text>

      <path class="l" d="M120 90 V158" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="130" y="125">tür</text>
      <path class="l" d="M120 270 V202" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="130" y="236">tür</text>

      <path class="l" d="M190 70 H301" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted" x="246" y="60">doğum yeri</text>
      <path class="l" d="M190 290 H301" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted" x="246" y="280">doğum yeri</text>

      <path class="l" d="M415 70 H551" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted" x="484" y="60">tür</text>

      <path class="l" d="M390 90 L528 160" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="470" y="112">ülke</text>
      <path class="l" d="M390 270 L528 200" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="470" y="250">ülke</text>

      <path class="l" d="M560 198 V298" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="570" y="250">başkent</text>

      <rect class="n-accent" x="20" y="350" width="14" height="14" rx="3" />
      <text class="t-xs t-muted t-start" x="42" y="357">varlık (kişi)</text>
      <rect class="n" x="140" y="350" width="14" height="14" rx="3" />
      <text class="t-xs t-muted t-start" x="162" y="357">varlık (yer)</text>
      <rect class="n-ghost" x="260" y="350" width="14" height="14" rx="7" />
      <text class="t-xs t-muted t-start" x="282" y="357">sınıf</text>
      <path class="l" d="M340 357 H380" marker-end="url(#yzc3-ah)" />
      <text class="t-xs t-muted t-start" x="390" y="357">ilişki (yüklem): özneden nesneye</text>
    </svg>
  </DiagramFrame>
</template>
