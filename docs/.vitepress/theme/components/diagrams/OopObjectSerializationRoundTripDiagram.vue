<template>
  <DiagramFrame caption="Serileştirme ve ters serileştirme. Solda bir programın belleğindeki nesne çizgesi var: Sipariş nesnesi iki kalem nesnesini referansla gösteriyor. Serileştirici çizgeyi dolaşıp düz bir JSON metni yazar; referanslar iç içe yazıma dönüşür. Sağda başka bir program aynı metinden yepyeni nesneler kurar: Veri aynıdır, kimlik aynı değildir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c408a-title c408a-desc">
      <title id="c408a-title">Nesne çizgesinden JSON metnine, metinden yeni nesnelere</title>
      <desc id="c408a-desc">Üç sütun. Solda süreç A'nın belleğinde bir Siparis kutusu ve oklarla gösterdiği iki Kalem kutusu. Ortada Serialize okuyla üretilen JSON metni. Sağda Deserialize okuyla süreç B'nin belleğinde kurulan yeni Siparis ve Kalem kutuları. Altta iki taraf arasındaki farkı anlatan bir not.</desc>
      <defs>
        <marker id="c408a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c408a-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="16" y="20" width="170" height="220" rx="8" />
      <text class="t-sm t-b" x="101" y="40">Süreç A (bellek)</text>
      <rect class="n-accent" x="41" y="60" width="120" height="36" rx="6" />
      <text class="t-sm t-on-accent" x="101" y="78">Siparis #1001</text>
      <rect class="n" x="26" y="150" width="66" height="36" rx="6" />
      <text class="t-xs" x="59" y="168">Kalem</text>
      <rect class="n" x="110" y="150" width="66" height="36" rx="6" />
      <text class="t-xs" x="143" y="168">Defter</text>
      <path class="l" d="M86 96 L64 146" marker-end="url(#c408a-ah)" />
      <path class="l" d="M116 96 L138 146" marker-end="url(#c408a-ah)" />
      <text class="t-xs t-muted" x="101" y="212">oklar: bellek adresleri</text>

      <path class="l-accent" d="M190 130 H262" marker-end="url(#c408a-ah-accent)" />
      <text class="t-xs t-mono t-accent" x="226" y="116">Serialize</text>
      <text class="t-xs t-muted" x="226" y="146">yazma</text>

      <rect class="n-strong" x="266" y="60" width="188" height="140" rx="6" />
      <text class="t-sm t-b" x="360" y="40">JSON metni</text>
      <text class="t-xs t-mono t-start" x="278" y="84">{"No":1001,</text>
      <text class="t-xs t-mono t-start" x="278" y="104"> "Kalemler":[</text>
      <text class="t-xs t-mono t-start" x="278" y="124">  {"Urun":"Kalem"},</text>
      <text class="t-xs t-mono t-start" x="278" y="144">  {"Urun":"Defter"}</text>
      <text class="t-xs t-mono t-start" x="278" y="164"> ]}</text>
      <text class="t-xs t-muted" x="360" y="212">dosya, ağ, önbellek, kuyruk</text>

      <path class="l-accent" d="M458 130 H530" marker-end="url(#c408a-ah-accent)" />
      <text class="t-xs t-mono t-accent" x="494" y="116">Deserialize</text>
      <text class="t-xs t-muted" x="494" y="146">okuma</text>

      <rect class="n-ghost" x="534" y="20" width="170" height="220" rx="8" />
      <text class="t-sm t-b" x="619" y="40">Süreç B (bellek)</text>
      <rect class="n-tip" x="559" y="60" width="120" height="36" rx="6" />
      <text class="t-sm t-on-tip" x="619" y="78">Siparis #1001</text>
      <rect class="n" x="544" y="150" width="66" height="36" rx="6" />
      <text class="t-xs" x="577" y="168">Kalem</text>
      <rect class="n" x="628" y="150" width="66" height="36" rx="6" />
      <text class="t-xs" x="661" y="168">Defter</text>
      <path class="l" d="M604 96 L582 146" marker-end="url(#c408a-ah)" />
      <path class="l" d="M634 96 L656 146" marker-end="url(#c408a-ah)" />
      <text class="t-xs t-muted" x="619" y="212">yeni nesneler, yeni kimlik</text>

      <rect class="n-plain" x="16" y="254" width="688" height="34" rx="6" />
      <text class="t-xs" x="360" y="271">Çizgedeki referanslar metinde iç içe yazıma dönüşür. Okuyan taraf bu yazımdan yepyeni nesneler kurar.</text>
    </svg>
  </DiagramFrame>
</template>
