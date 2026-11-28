<template>
  <DiagramFrame caption="new Konser { Sanatci = … } satırının başlatma sırası. Bellek önce sıfırlanır. Sonra türeyen sınıfın alan başlatıcıları, taban sınıfın çağrısından önce çalışır; ardından taban sınıfın alan başlatıcıları ve yapıcı gövdesi, sonra türeyen sınıfın yapıcı gövdesi gelir. Nesne başlatıcı en sondadır: Yapıcı bittikten sonra, sonuç değişkene atanmadan önce çalışır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf5-title opf5-desc">
      <title id="opf5-title">Kalıtım varken başlatma sırası</title>
      <desc id="opf5-desc">Soldan sağa beş kutu: 1. Konser alan başlatıcıları, 2. Etkinlik alan başlatıcıları, 3. Etkinlik yapıcı gövdesi, 4. Konser yapıcı gövdesi, 5. nesne başlatıcı. Kutuların üstünde bellek sıfırlanır yazan bir şerit var. Konser adımları bir renkte, Etkinlik adımları başka bir renkte, nesne başlatıcı üçüncü bir renktedir. Üçüncü adımın altında bir uyarı: burada çağrılan sanal bir metot, Konser'in yapıcı gövdesinde atanacak alanları henüz varsayılan değerinde görür.</desc>
      <defs>
        <marker id="opf5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="16" width="684" height="30" rx="6" />
      <text class="t-sm" x="362" y="31">0. örnekleme: bellek ayrılır, bütün alanlar 0, false ya da null</text>

      <path class="l" d="M82 46 V66" marker-end="url(#opf5-ah)" />

      <rect class="n-accent" x="20" y="70" width="124" height="76" rx="6" />
      <text class="t-sm t-b t-on-accent" x="82" y="88">1. Konser</text>
      <text class="t-xs t-on-accent" x="82" y="108">alan</text>
      <text class="t-xs t-on-accent" x="82" y="124">başlatıcıları</text>

      <path class="l" d="M144 108 H156" marker-end="url(#opf5-ah)" />
      <rect class="n-info" x="160" y="70" width="124" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="222" y="88">2. Etkinlik</text>
      <text class="t-xs t-on-info" x="222" y="108">alan</text>
      <text class="t-xs t-on-info" x="222" y="124">başlatıcıları</text>

      <path class="l" d="M284 108 H296" marker-end="url(#opf5-ah)" />
      <rect class="n-info" x="300" y="70" width="124" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="362" y="88">3. Etkinlik</text>
      <text class="t-xs t-on-info" x="362" y="108">yapıcı</text>
      <text class="t-xs t-on-info" x="362" y="124">gövdesi</text>

      <path class="l" d="M424 108 H436" marker-end="url(#opf5-ah)" />
      <rect class="n-accent" x="440" y="70" width="124" height="76" rx="6" />
      <text class="t-sm t-b t-on-accent" x="502" y="88">4. Konser</text>
      <text class="t-xs t-on-accent" x="502" y="108">yapıcı</text>
      <text class="t-xs t-on-accent" x="502" y="124">gövdesi</text>

      <path class="l" d="M564 108 H576" marker-end="url(#opf5-ah)" />
      <rect class="n-tip" x="580" y="70" width="124" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="642" y="88">5. Nesne</text>
      <text class="t-xs t-on-tip" x="642" y="108">başlatıcı:</text>
      <text class="t-xs t-mono t-on-tip" x="642" y="124">Sanatci = …</text>

      <path class="l l-thin" d="M20 164 V170 H564 V164" />
      <text class="t-xs t-muted" x="180" y="184">new Konser() yapıcı çağrısının içinde</text>
      <path class="l l-thin" d="M580 164 V170 H704 V164" />
      <text class="t-xs t-muted" x="642" y="184">yapıcı döndükten sonra</text>

      <path class="l-warn l-dash" d="M362 146 V214" />
      <rect class="n-warn" x="200" y="218" width="324" height="58" rx="6" />
      <text class="t-xs t-b t-on-warn" x="362" y="236">3. adımda sanal metot çağırmak tehlikeli</text>
      <text class="t-xs t-on-warn" x="362" y="252">override, Konser'in 4. adımda atayacağı</text>
      <text class="t-xs t-on-warn" x="362" y="266">alanları hala varsayılan değerinde görür</text>

      <rect class="n-accent" x="560" y="222" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="580" y="229">türeyen sınıf</text>
      <rect class="n-info" x="560" y="244" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="580" y="251">taban sınıf</text>
      <rect class="n-tip" x="560" y="266" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="580" y="273">çağıranın kodu</text>
    </svg>
  </DiagramFrame>
</template>
