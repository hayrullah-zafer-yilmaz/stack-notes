<template>
  <DiagramFrame caption="Bir belgenin on parçası için on bağlam çağrısı. Her çağrının prompt'u aynı belgeyle başlar. Prompt önbelleği açıksa belge ilk çağrıda 1,25 kat fiyatla önbelleğe yazılır, sonraki dokuz çağrıda 0,1 kat fiyatla okunur; yalnızca talimat ve parça her seferinde tam fiyatla gider. Çarpanlar Aralık 2026 tarihli Claude belgelerinden alındı ve modele göre değişebilir. Parçaları art arda, önbellek süresi dolmadan işlemek gerekir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r06d-title r06d-desc">
      <title id="r06d-title">Bağlam üretiminde prompt önbelleği</title>
      <desc id="r06d-desc">Beş satır: 1. çağrı, 2. çağrı, 3. çağrı, üç nokta ve 10. çağrı. Her satırda uzun bir belge çubuğu ve arkasında kısa bir talimat ile parça çubuğu var. 1. çağrıda belge çubuğu önbelleğe yazma rengindedir ve yanında 1,25 kat yazar; diğer çağrılarda önbellekten okuma rengindedir ve yanında 0,1 kat yazar. Altta toplam: önbelleksiz 88.500, önbellekli eşdeğer 25.700 girdi token'ı.</desc>

      <text class="t-xs t-b t-muted" x="290" y="16">belge, 8.000 token (önbelleklenen başlangıç)</text>
      <text class="t-xs t-b t-muted" x="520" y="16">talimat + parça</text>

      <text class="t-xs t-b t-start" x="20" y="40">1. çağrı</text>
      <rect class="n-warn" x="110" y="28" width="360" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="290" y="40">önbelleğe yazılır</text>
      <rect class="n" x="474" y="28" width="90" height="24" rx="4" />
      <text class="t-xs" x="519" y="40">850</text>
      <text class="t-xs t-b t-warn t-start" x="578" y="40">belge × 1,25</text>

      <text class="t-xs t-b t-start" x="20" y="74">2. çağrı</text>
      <rect class="n-tip" x="110" y="62" width="360" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="290" y="74">önbellekten okunur</text>
      <rect class="n" x="474" y="62" width="90" height="24" rx="4" />
      <text class="t-xs" x="519" y="74">850</text>
      <text class="t-xs t-b t-tip t-start" x="578" y="74">belge × 0,1</text>

      <text class="t-xs t-b t-start" x="20" y="108">3. çağrı</text>
      <rect class="n-tip" x="110" y="96" width="360" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="290" y="108">önbellekten okunur</text>
      <rect class="n" x="474" y="96" width="90" height="24" rx="4" />
      <text class="t-xs" x="519" y="108">850</text>
      <text class="t-xs t-b t-tip t-start" x="578" y="108">belge × 0,1</text>

      <text class="t-sm t-muted" x="290" y="136">…</text>

      <text class="t-xs t-b t-start" x="20" y="162">10. çağrı</text>
      <rect class="n-tip" x="110" y="150" width="360" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="290" y="162">önbellekten okunur</text>
      <rect class="n" x="474" y="150" width="90" height="24" rx="4" />
      <text class="t-xs" x="519" y="162">850</text>
      <text class="t-xs t-b t-tip t-start" x="578" y="162">belge × 0,1</text>

      <path class="l l-thin l-dash" d="M20 190 H700" />
      <text class="t-xs t-start" x="20" y="210">önbelleksiz: 10 × (8.000 + 850) = 88.500 girdi token'ı</text>
      <text class="t-xs t-b t-tip t-start" x="20" y="230">önbellekli eşdeğer: 8.000 × 1,25 + 9 × 8.000 × 0,1 + 10 × 850 = 25.700 (%29)</text>
    </svg>
  </DiagramFrame>
</template>
