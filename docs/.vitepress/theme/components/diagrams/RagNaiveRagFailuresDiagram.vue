<template>
  <DiagramFrame caption="Basit RAG'in tipik hataları hattın dört yerinde ortaya çıkar. Her sütunda üstte adım, ortada o adımda görülen hata, altta bu bölümde hatayı düzelten teknik var. Hataların çoğu sessizdir: model yine de akıcı ve kendinden emin bir cevap üretir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r09n-title r09n-desc">
      <title id="r09n-title">Basit RAG'in hataları ve onları düzelten teknikler</title>
      <desc id="r09n-desc">Dört sütun. İndeksleme: sabit boy cümleyi böler, eski sürüm de indekstedir; düzeltme cümle tabanlı parçalama ve üst veriyle sürüm filtresi. Getirme: eş anlamlı sözcük kaçar, her zaman k parça gelir; düzeltme sorguyu yeniden yazma, hibrit getirme ve eşik. Bağlama ekleme: ilgisiz parçalar girer, doğru parça ortada kalır; düzeltme yeniden sıralama, sıkıştırma ve kenarlara dizme. Üretim: cevap yoksa uydurur, bağlama dayanmaz; düzeltme bilgi yok demek ve atıf ile dayanak denetimi.</desc>
      <defs>
        <marker id="r09n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="160" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="100" y="50">1. İndeksleme</text>
      <rect class="n-info" x="193" y="30" width="160" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="273" y="50">2. Getirme</text>
      <rect class="n-info" x="366" y="30" width="160" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="446" y="50">3. Bağlama ekleme</text>
      <rect class="n-info" x="539" y="30" width="160" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="619" y="50">4. Üretim</text>
      <path class="l" d="M180 50 H189" marker-end="url(#r09n-ah)" />
      <path class="l" d="M353 50 H362" marker-end="url(#r09n-ah)" />
      <path class="l" d="M526 50 H535" marker-end="url(#r09n-ah)" />

      <rect class="n-danger" x="20" y="90" width="160" height="60" rx="8" />
      <text class="t-xs t-on-danger" x="100" y="110">sabit boy cümleyi böler</text>
      <text class="t-xs t-on-danger" x="100" y="130">eski sürüm de indekste</text>
      <rect class="n-danger" x="193" y="90" width="160" height="60" rx="8" />
      <text class="t-xs t-on-danger" x="273" y="110">eş anlamlı sözcük kaçar</text>
      <text class="t-xs t-on-danger" x="273" y="130">her zaman k parça gelir</text>
      <rect class="n-danger" x="366" y="90" width="160" height="60" rx="8" />
      <text class="t-xs t-on-danger" x="446" y="110">ilgisiz parçalar girer</text>
      <text class="t-xs t-on-danger" x="446" y="130">doğru parça ortada kalır</text>
      <rect class="n-danger" x="539" y="90" width="160" height="60" rx="8" />
      <text class="t-xs t-on-danger" x="619" y="110">cevap yoksa uydurur</text>
      <text class="t-xs t-on-danger" x="619" y="130">bağlama dayanmaz</text>

      <path class="l" d="M100 150 V176" marker-end="url(#r09n-ah)" />
      <path class="l" d="M273 150 V176" marker-end="url(#r09n-ah)" />
      <path class="l" d="M446 150 V176" marker-end="url(#r09n-ah)" />
      <path class="l" d="M619 150 V176" marker-end="url(#r09n-ah)" />

      <rect class="n-tip" x="20" y="180" width="160" height="60" rx="8" />
      <text class="t-xs t-on-tip" x="100" y="200">cümle tabanlı parçalama</text>
      <text class="t-xs t-on-tip" x="100" y="220">üst veri, sürüm filtresi</text>
      <rect class="n-tip" x="193" y="180" width="160" height="60" rx="8" />
      <text class="t-xs t-on-tip" x="273" y="200">sorguyu yeniden yazma</text>
      <text class="t-xs t-on-tip" x="273" y="220">hibrit getirme, eşik</text>
      <rect class="n-tip" x="366" y="180" width="160" height="60" rx="8" />
      <text class="t-xs t-on-tip" x="446" y="200">yeniden sıralama</text>
      <text class="t-xs t-on-tip" x="446" y="220">sıkıştırma, kenara dizme</text>
      <rect class="n-tip" x="539" y="180" width="160" height="60" rx="8" />
      <text class="t-xs t-on-tip" x="619" y="200">bilgi yok demek</text>
      <text class="t-xs t-on-tip" x="619" y="220">atıf ve dayanak denetimi</text>

      <text class="t-xs t-danger t-start" x="20" y="266">orta sıra: basit RAG'in hatası</text>
      <text class="t-xs t-tip t-end" x="699" y="266">alt sıra: bu bölümde düzelten teknik</text>
    </svg>
  </DiagramFrame>
</template>
