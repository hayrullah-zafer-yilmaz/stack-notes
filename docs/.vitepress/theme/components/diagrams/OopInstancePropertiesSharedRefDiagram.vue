<template>
  <DiagramFrame caption="Solda iki ürün nesnesi, yapıcıya verilen aynı listeyi kendi özelliklerinde saklıyor: Referanslar ayrı, liste ortak. Kaleme eklenen etiket defterde de görünür. Sağda her nesne listenin bir kopyasını alıyor; artık her ürünün kendi listesi var.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="c306c-title c306c-desc">
      <title id="c306c-title">Paylaşılan liste ve kopyalanan liste</title>
      <desc id="c306c-desc">İki bölüm. Solda kalem ve defter nesnelerinin Etiketler özelliklerinden çıkan oklar aynı listeye gider: yeni, indirimde. Sağda aynı iki nesnenin _etiketler alanları ayrı listelere gider: kalem için yeni, indirimde; defter için yalnızca yeni.</desc>
      <defs>
        <marker id="c306c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-danger" x="180" y="22">paylaşılan liste</text>
      <text class="t-sm t-b t-tip" x="545" y="22">her nesnenin kendi listesi</text>
      <path class="l-dash" d="M360 34 V196" />

      <rect class="n" x="20" y="44" width="150" height="56" rx="6" />
      <text class="t-xs t-b" x="95" y="64">kalem</text>
      <text class="t-xs t-mono" x="95" y="86">Etiketler</text>
      <rect class="n" x="20" y="130" width="150" height="56" rx="6" />
      <text class="t-xs t-b" x="95" y="150">defter</text>
      <text class="t-xs t-mono" x="95" y="172">Etiketler</text>
      <rect class="n-danger" x="215" y="90" width="130" height="50" rx="6" />
      <text class="t-xs t-b t-on-danger" x="280" y="109">List</text>
      <text class="t-xs t-on-danger" x="280" y="127">yeni, indirimde</text>
      <path class="l-danger" d="M170 82 L211 104" marker-end="url(#c306c-ah)" />
      <path class="l-danger" d="M170 168 L211 128" marker-end="url(#c306c-ah)" />

      <rect class="n" x="380" y="44" width="150" height="56" rx="6" />
      <text class="t-xs t-b" x="455" y="64">kalem</text>
      <text class="t-xs t-mono" x="455" y="86">_etiketler</text>
      <rect class="n" x="380" y="130" width="150" height="56" rx="6" />
      <text class="t-xs t-b" x="455" y="150">defter</text>
      <text class="t-xs t-mono" x="455" y="172">_etiketler</text>
      <rect class="n-tip" x="575" y="47" width="130" height="50" rx="6" />
      <text class="t-xs t-b t-on-tip" x="640" y="66">List</text>
      <text class="t-xs t-on-tip" x="640" y="84">yeni, indirimde</text>
      <rect class="n-tip" x="575" y="133" width="130" height="50" rx="6" />
      <text class="t-xs t-b t-on-tip" x="640" y="152">List</text>
      <text class="t-xs t-on-tip" x="640" y="170">yeni</text>
      <path class="l-tip" d="M530 82 L571 76" marker-end="url(#c306c-ah)" />
      <path class="l-tip" d="M530 168 L571 162" marker-end="url(#c306c-ah)" />
    </svg>
  </DiagramFrame>
</template>
