<template>
  <DiagramFrame caption="Bir nesneyi tanımlayan üç özellik. Durum nesnenin o anda bildikleridir, davranış yapabildikleridir, kimlik ise onu aynı değerleri taşıyan başka bir nesneden ayıran şeydir. Salondaki termostat ile yatak odasındaki termostat aynı sınıftan gelir, ama iki ayrı nesnedir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opd1-title opd1-desc">
      <title id="opd1-title">Nesnenin üç yüzü: durum, davranış ve kimlik</title>
      <desc id="opd1-desc">Üstte salon nesnesi kutusu var. Ondan üç kutuya çizgi iniyor. Soldaki durum kutusunda Oda, _hedefSicaklik ve _acik değerleri, ortadaki davranış kutusunda HedefiArtir, Kapat ve Durum metotları, sağdaki kimlik kutusunda bu nesnenin bellekteki tek nesne olduğu ve yatakOdasi nesnesinin ayrı bir nesne olduğu yazıyor.</desc>

      <rect class="n-strong" x="200" y="16" width="320" height="48" rx="6" />
      <text class="t-sm t-b" x="360" y="36">salon nesnesi</text>
      <text class="t-xs t-muted" x="360" y="54">Termostat sınıfından üretildi</text>

      <path class="l" d="M300 64 V80 H120 V96" />
      <path class="l" d="M360 64 V96" />
      <path class="l" d="M420 64 V80 H600 V96" />

      <rect class="n-accent" x="20" y="96" width="200" height="184" rx="6" />
      <text class="t-b t-on-accent" x="120" y="122">Durum</text>
      <text class="t-xs t-on-accent" x="120" y="142">şu an ne biliyor?</text>
      <text class="t-xs t-mono t-start t-on-accent" x="40" y="182">Oda = Salon</text>
      <text class="t-xs t-mono t-start t-on-accent" x="40" y="210">_hedefSicaklik = 23</text>
      <text class="t-xs t-mono t-start t-on-accent" x="40" y="238">_acik = true</text>

      <rect class="n-info" x="260" y="96" width="200" height="184" rx="6" />
      <text class="t-b t-on-info" x="360" y="122">Davranış</text>
      <text class="t-xs t-on-info" x="360" y="142">ne yapabiliyor?</text>
      <text class="t-xs t-mono t-start t-on-info" x="280" y="182">HedefiArtir()</text>
      <text class="t-xs t-mono t-start t-on-info" x="280" y="210">Kapat()</text>
      <text class="t-xs t-mono t-start t-on-info" x="280" y="238">Durum()</text>

      <rect class="n-tip" x="500" y="96" width="200" height="184" rx="6" />
      <text class="t-b t-on-tip" x="600" y="122">Kimlik</text>
      <text class="t-xs t-on-tip" x="600" y="142">hangisi?</text>
      <text class="t-xs t-start t-on-tip" x="518" y="182">bellekteki tek bir nesne</text>
      <text class="t-xs t-start t-on-tip" x="518" y="210">yatakOdasi ayrı bir nesne</text>
      <text class="t-xs t-start t-on-tip" x="518" y="238">değerler aynı olsa bile</text>
    </svg>
  </DiagramFrame>
</template>
