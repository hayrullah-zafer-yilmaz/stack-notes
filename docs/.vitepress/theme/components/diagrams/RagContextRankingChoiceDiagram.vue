<template>
  <DiagramFrame caption="Hangi dizilişin uygun olduğu sorunun türüne bağlıdır. Tek bir bilgiyi soran sorularda ölçüt ilgidir. Adım adım işlemlerde ve bölünmüş tablolarda belgenin kendi sırası, sürüm ve değişiklik sorularında tarih, karşılaştırma sorularında kaynak öne çıkar. Hangisinin daha iyi olduğunu kendi modelinizde ve soru kümenizde ölçün.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r02r-title r02r-desc">
      <title id="r02r-title">Soru türüne göre bağlam sıralama stratejisi</title>
      <desc id="r02r-desc">Solda dört soru türü, sağda her birinin sıralama stratejisi. Tek bilgiyi soran soru: puan sırası ya da kenarlara dizme. Adım adım işlem ya da tablo: belge sırası. Ne değişti, hangisi geçerli: tarih sırası ve tarih etiketi. İki şeyi karşılaştıran soru: kaynağa göre gruplama.</desc>
      <defs>
        <marker id="r02r-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="20" width="250" height="52" rx="8" />
      <text class="t-sm t-b" x="135" y="50">Tek bilgiyi soran soru</text>
      <path class="l" d="M260 46 H296" marker-end="url(#r02r-ah)" />
      <rect class="n-info" x="300" y="20" width="410" height="52" rx="8" />
      <text class="t-sm t-b t-on-info" x="505" y="41">Puan sırası ya da kenarlara dizme</text>
      <text class="t-xs t-on-info" x="505" y="61">en iyi parça başa ya da sona; hangisi, modelinizde ölçün</text>

      <rect class="n" x="10" y="86" width="250" height="52" rx="8" />
      <text class="t-sm t-b" x="135" y="116">Adım adım işlem ya da tablo</text>
      <path class="l" d="M260 112 H296" marker-end="url(#r02r-ah)" />
      <rect class="n-info" x="300" y="86" width="410" height="52" rx="8" />
      <text class="t-sm t-b t-on-info" x="505" y="107">Belge sırası</text>
      <text class="t-xs t-on-info" x="505" y="127">aynı belgenin parçaları yan yana, belgedeki sırasıyla</text>

      <rect class="n" x="10" y="152" width="250" height="52" rx="8" />
      <text class="t-sm t-b" x="135" y="182">Ne değişti, hangisi geçerli?</text>
      <path class="l" d="M260 178 H296" marker-end="url(#r02r-ah)" />
      <rect class="n-info" x="300" y="152" width="410" height="52" rx="8" />
      <text class="t-sm t-b t-on-info" x="505" y="173">Tarih sırası ve tarih etiketi</text>
      <text class="t-xs t-on-info" x="505" y="193">eskiden yeniye; her parçada yürürlük tarihi</text>

      <rect class="n" x="10" y="218" width="250" height="52" rx="8" />
      <text class="t-sm t-b" x="135" y="248">İki şeyi karşılaştıran soru</text>
      <path class="l" d="M260 244 H296" marker-end="url(#r02r-ah)" />
      <rect class="n-info" x="300" y="218" width="410" height="52" rx="8" />
      <text class="t-sm t-b t-on-info" x="505" y="239">Kaynağa göre grupla</text>
      <text class="t-xs t-on-info" x="505" y="259">birinin parçaları bir arada, ötekinin parçaları bir arada</text>
    </svg>
  </DiagramFrame>
</template>
