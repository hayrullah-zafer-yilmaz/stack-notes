<template>
  <DiagramFrame caption="Geç parçalamanın üç adımı. Parçalayıcı sınırları karakter konumlarıyla verir; bunlar token aralıklarına çevrilir ve başa eklenen [CLS] ilk parçaya, sona eklenen [SEP] son parçaya katılır. Model bütün token'ları bir kez kodlar, her token bütün metni görür. Son adımda her aralığın token vektörlerinin ortalaması alınır ve parça vektörü olur. Kutu genişlikleri ölçekli değildir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r06e-title r06e-desc">
      <title id="r06e-title">Karakter sınırlarından token aralıklarına ve parça vektörlerine</title>
      <desc id="r06e-desc">En üstte metin üç cümle parçasına ayrılmış: karakter 0-45, 45-87 ve 87-119. Altında 20 token'lık bir sıra: 0 numaralı CLS, 19 numaralı SEP. Token'lar 0-7, 7-14 ve 14-20 aralıklarına gruplanır. Altta bütün token'ları kaplayan tek bir model kutusu, onun altında üç ortalama kutusu: parça 1, parça 2 ve parça 3 vektörleri.</desc>
      <defs>
        <marker id="r06e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="138" y="12">karakter 0–45</text>
      <text class="t-xs t-muted" x="376" y="12">karakter 45–87</text>
      <text class="t-xs t-muted" x="597" y="12">karakter 87–119</text>
      <rect class="n-info" x="20" y="20" width="236" height="28" rx="4" />
      <text class="t-xs t-on-info" x="138" y="34">Atlas Lojistik İzmir merkezli…</text>
      <rect class="n-info" x="258" y="20" width="236" height="28" rx="4" />
      <text class="t-xs t-on-info" x="376" y="34">Şirket 2025'te filosuna 40…</text>
      <rect class="n-info" x="496" y="20" width="202" height="28" rx="4" />
      <text class="t-xs t-on-info" x="597" y="34">Filo artık 120 araçtan…</text>

      <path class="l l-dash" d="M138 48 V80" marker-end="url(#r06e-ah)" />
      <path class="l l-dash" d="M376 48 V80" marker-end="url(#r06e-ah)" />
      <path class="l l-dash" d="M597 48 V80" marker-end="url(#r06e-ah)" />
      <text class="t-xs t-muted t-start" x="604" y="66">eşleme</text>

      <rect class="n-warn" x="20" y="84" width="32" height="24" rx="3" />
      <text class="t-xs t-on-warn" x="36" y="96">CLS</text>
      <rect class="n" x="54" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="70" y="96">1</text>
      <rect class="n" x="88" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="104" y="96">2</text>
      <rect class="n" x="122" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="138" y="96">3</text>
      <rect class="n" x="156" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="172" y="96">4</text>
      <rect class="n" x="190" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="206" y="96">5</text>
      <rect class="n" x="224" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="240" y="96">6</text>
      <rect class="n" x="258" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="274" y="96">7</text>
      <rect class="n" x="292" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="308" y="96">8</text>
      <rect class="n" x="326" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="342" y="96">9</text>
      <rect class="n" x="360" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="376" y="96">10</text>
      <rect class="n" x="394" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="410" y="96">11</text>
      <rect class="n" x="428" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="444" y="96">12</text>
      <rect class="n" x="462" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="478" y="96">13</text>
      <rect class="n" x="496" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="512" y="96">14</text>
      <rect class="n" x="530" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="546" y="96">15</text>
      <rect class="n" x="564" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="580" y="96">16</text>
      <rect class="n" x="598" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="614" y="96">17</text>
      <rect class="n" x="632" y="84" width="32" height="24" rx="3" />
      <text class="t-xs" x="648" y="96">18</text>
      <rect class="n-warn" x="666" y="84" width="32" height="24" rx="3" />
      <text class="t-xs t-on-warn" x="682" y="96">SEP</text>

      <path class="l l-thin" d="M20 114 V120 H256 V114" />
      <path class="l l-thin" d="M258 114 V120 H494 V114" />
      <path class="l l-thin" d="M496 114 V120 H698 V114" />
      <text class="t-xs t-b" x="138" y="132">token 0–7</text>
      <text class="t-xs t-b" x="376" y="132">token 7–14</text>
      <text class="t-xs t-b" x="597" y="132">token 14–20</text>

      <rect class="n-accent" x="20" y="146" width="678" height="30" rx="5" />
      <text class="t-xs t-b t-on-accent" x="359" y="161">model bir kez: 20 token'ın hepsi birbirini görür</text>

      <path class="l" d="M138 176 V206" marker-end="url(#r06e-ah)" />
      <path class="l" d="M376 176 V206" marker-end="url(#r06e-ah)" />
      <path class="l" d="M597 176 V206" marker-end="url(#r06e-ah)" />

      <rect class="n-tip" x="48" y="210" width="180" height="44" rx="6" />
      <text class="t-xs t-b t-on-tip" x="138" y="225">ortalama(0–7)</text>
      <text class="t-xs t-on-tip" x="138" y="241">parça 1 vektörü</text>
      <rect class="n-tip" x="286" y="210" width="180" height="44" rx="6" />
      <text class="t-xs t-b t-on-tip" x="376" y="225">ortalama(7–14)</text>
      <text class="t-xs t-on-tip" x="376" y="241">parça 2 vektörü</text>
      <rect class="n-tip" x="507" y="210" width="180" height="44" rx="6" />
      <text class="t-xs t-b t-on-tip" x="597" y="225">ortalama(14–20)</text>
      <text class="t-xs t-on-tip" x="597" y="241">parça 3 vektörü</text>
    </svg>
  </DiagramFrame>
</template>
