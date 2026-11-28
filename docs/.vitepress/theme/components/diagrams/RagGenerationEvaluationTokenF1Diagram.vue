<template>
  <DiagramFrame caption="Token F1 yalnızca ortak sözcükleri sayar. Doğru cevap ile anlamı tersine çeviren yanlış cevap, referansla aynı dört sözcüğü paylaşır ve ikisi de 0,73 alır. Fark son sözcükte, olumsuzluk ekindedir; sözcük sayımı onu göremez.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r13g-title r13g-desc">
      <title id="r13g-title">Token F1 olumsuzluğu göremez</title>
      <desc id="r13g-desc">Üstte referans cevabın dört sözcüğü: teslimattan, sonra, 14, gün. Altında iki cevap. Birinci cevap "teslimattan sonra 14 gün içinde iade edebilirsiniz", ikinci cevap "teslimattan sonra 14 gün içinde iade edilemez". İki cevapta da ilk dört sözcük referansla eşleşiyor, son üç sözcük eşleşmiyor. İki cevap için de kesinlik 4 bölü 7, duyarlılık 4 bölü 4 ve F1 0,73.</desc>

      <text class="t-xs t-b t-muted t-start" x="20" y="30">referans</text>
      <rect class="n-tip" x="110" y="16" width="90" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="155" y="30">teslimattan</text>
      <rect class="n-tip" x="206" y="16" width="60" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="236" y="30">sonra</text>
      <rect class="n-tip" x="272" y="16" width="36" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="290" y="30">14</text>
      <rect class="n-tip" x="314" y="16" width="44" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="336" y="30">gün</text>

      <text class="t-xs t-b t-muted t-start" x="20" y="96">doğru</text>
      <rect class="n-tip" x="110" y="82" width="90" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="155" y="96">teslimattan</text>
      <rect class="n-tip" x="206" y="82" width="60" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="236" y="96">sonra</text>
      <rect class="n-tip" x="272" y="82" width="36" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="290" y="96">14</text>
      <rect class="n-tip" x="314" y="82" width="44" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="336" y="96">gün</text>
      <rect class="n" x="364" y="82" width="60" height="28" rx="6" />
      <text class="t-xs t-muted" x="394" y="96">içinde</text>
      <rect class="n" x="430" y="82" width="44" height="28" rx="6" />
      <text class="t-xs t-muted" x="452" y="96">iade</text>
      <rect class="n" x="480" y="82" width="100" height="28" rx="6" />
      <text class="t-xs t-muted" x="530" y="96">edebilirsiniz</text>
      <text class="t-sm t-b" x="650" y="96">F1 = 0,73</text>

      <text class="t-xs t-b t-muted t-start" x="20" y="146">yanlış</text>
      <rect class="n-tip" x="110" y="132" width="90" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="155" y="146">teslimattan</text>
      <rect class="n-tip" x="206" y="132" width="60" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="236" y="146">sonra</text>
      <rect class="n-tip" x="272" y="132" width="36" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="290" y="146">14</text>
      <rect class="n-tip" x="314" y="132" width="44" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="336" y="146">gün</text>
      <rect class="n" x="364" y="132" width="60" height="28" rx="6" />
      <text class="t-xs t-muted" x="394" y="146">içinde</text>
      <rect class="n" x="430" y="132" width="44" height="28" rx="6" />
      <text class="t-xs t-muted" x="452" y="146">iade</text>
      <rect class="n-danger" x="480" y="132" width="100" height="28" rx="6" />
      <text class="t-xs t-on-danger" x="530" y="146">edilemez</text>
      <text class="t-sm t-b" x="650" y="146">F1 = 0,73</text>

      <text class="t-xs t-muted t-start" x="110" y="190">ortak sözcük: 4   kesinlik = 4 / 7   duyarlılık = 4 / 4</text>
      <text class="t-xs t-muted t-start" x="110" y="210">F1 = 2 × kesinlik × duyarlılık / (kesinlik + duyarlılık) ≈ 0,73</text>
      <text class="t-xs t-b t-danger t-start" x="110" y="232">anlamı değiştiren "-emez" eki puana hiç yansımıyor</text>
    </svg>
  </DiagramFrame>
</template>
