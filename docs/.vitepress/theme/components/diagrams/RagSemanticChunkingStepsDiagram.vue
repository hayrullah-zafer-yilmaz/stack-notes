<template>
  <DiagramFrame caption="Kırılma noktası yöntemiyle anlamsal parçalama. Metin cümlelere bölünür; istenirse her cümle komşularıyla birlikte bir pencere olarak alınır. Her cümle ya da pencere vektöre çevrilir, art arda gelenler arasındaki uzaklık ölçülür ve eşiği aşan uzaklıklardan bölünür. Eşik çoğunlukla göreli bir yüzdeliktir. Son olarak parçalar ayrıca vektöre çevrilip indekslenir; bu yüzden gömme hesabı iki kez yapılır.">
    <svg viewBox="0 0 720 200" role="img" aria-labelledby="r05j-title r05j-desc">
      <title id="r05j-title">Anlamsal parçalamanın adımları</title>
      <desc id="r05j-desc">Soldan sağa beş kutu: cümlelere böl, pencere oluştur, vektöre çevir, ardışık uzaklığı ölç, eşiği aşan yerden böl. Altında eşik seçeneklerini ve ek maliyeti anlatan iki not var: eşik göreli yüzdelik ya da mutlak değer olabilir; her cümle ve son parçalar ayrı ayrı vektöre çevrildiği için gömme hesabı iki kez yapılır.</desc>
      <defs>
        <marker id="r05j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="118" height="56" rx="6" />
      <text class="t-sm t-b" x="79" y="50">1. Cümlelere</text>
      <text class="t-sm t-b" x="79" y="68">böl</text>
      <path class="l" d="M138 58 H152" marker-end="url(#r05j-ah)" />

      <rect class="n" x="156" y="30" width="118" height="56" rx="6" />
      <text class="t-sm t-b" x="215" y="50">2. Pencere</text>
      <text class="t-xs t-muted" x="215" y="68">tampon = 0 ya da 1</text>
      <path class="l" d="M274 58 H288" marker-end="url(#r05j-ah)" />

      <rect class="n-info" x="292" y="30" width="118" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="351" y="50">3. Vektöre</text>
      <text class="t-sm t-b t-on-info" x="351" y="68">çevir</text>
      <path class="l" d="M410 58 H424" marker-end="url(#r05j-ah)" />

      <rect class="n-info" x="428" y="30" width="118" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="487" y="50">4. Ardışık</text>
      <text class="t-sm t-b t-on-info" x="487" y="68">uzaklık</text>
      <path class="l" d="M546 58 H560" marker-end="url(#r05j-ah)" />

      <rect class="n-accent" x="564" y="30" width="136" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="632" y="50">5. Eşiği aşan</text>
      <text class="t-sm t-b t-on-accent" x="632" y="68">yerden böl</text>

      <rect class="n-ghost" x="428" y="110" width="272" height="72" rx="6" />
      <text class="t-xs t-b t-start" x="440" y="128">Eşik</text>
      <text class="t-xs t-start" x="440" y="146">göreli: uzaklıkların yüzdeliği (95, 80)</text>
      <text class="t-xs t-start" x="440" y="164">mutlak: sabit uzaklık (örn. 0,3)</text>

      <rect class="n-ghost" x="20" y="110" width="390" height="72" rx="6" />
      <text class="t-xs t-b t-start" x="32" y="128">Ek maliyet</text>
      <text class="t-xs t-start" x="32" y="146">her cümle (ya da pencere) ayrıca vektöre çevrilir;</text>
      <text class="t-xs t-start" x="32" y="164">son parçalar indeks için bir kez daha çevrilir</text>
    </svg>
  </DiagramFrame>
</template>
