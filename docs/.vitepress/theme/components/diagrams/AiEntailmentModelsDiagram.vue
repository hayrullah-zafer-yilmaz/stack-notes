<template>
  <DiagramFrame caption="Model denetimi: dört modelin her biri, Yağmur ve Islak önermelerine bir değer atamasıdır. Solda bilgi tabanının tek modeli, Islak'ın doğru olduğu kesikli alanın içindedir; bu yüzden bilgi tabanı Islak'ı gerektirir. Sağda bilgi tabanının iki modelinden biri, Yağmur'un doğru olduğu alanın dışında kalır. Bu model bir karşı örnektir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzd2-title yzd2-desc">
      <title id="yzd2-title">Gerektirme ve karşı örnek</title>
      <desc id="yzd2-desc">İki panel. Sol panelde (Yağmur → Islak) ∧ Yağmur bilgi tabanı yalnızca Yağmur D, Islak D modelinde doğrudur ve bu model Islak'ın doğru olduğu üst satırın içindedir. Sağ panelde (Yağmur → Islak) ∧ Islak bilgi tabanı iki modelde doğrudur; Yağmur Y, Islak D modeli Yağmur'un doğru olduğu sol sütunun dışında kalır ve kırmızıyla işaretlidir.</desc>

      <text class="t-b" x="185" y="22">Bilgi tabanı 1</text>
      <text class="t-sm t-mono" x="185" y="42">(Yağmur → Islak) ∧ Yağmur</text>
      <text class="t-xs t-muted" x="185" y="62">sorgu: Islak</text>

      <rect class="n-ghost" x="43" y="82" width="284" height="68" rx="10" />

      <rect class="n-accent" x="55" y="92" width="120" height="48" rx="6" />
      <text class="t-sm t-on-accent" x="115" y="107">Yağmur: D</text>
      <text class="t-sm t-on-accent" x="115" y="125">Islak: D</text>
      <rect class="n" x="195" y="92" width="120" height="48" rx="6" />
      <text class="t-sm" x="255" y="107">Yağmur: Y</text>
      <text class="t-sm" x="255" y="125">Islak: D</text>
      <rect class="n" x="55" y="160" width="120" height="48" rx="6" />
      <text class="t-sm" x="115" y="175">Yağmur: D</text>
      <text class="t-sm" x="115" y="193">Islak: Y</text>
      <rect class="n" x="195" y="160" width="120" height="48" rx="6" />
      <text class="t-sm" x="255" y="175">Yağmur: Y</text>
      <text class="t-sm" x="255" y="193">Islak: Y</text>

      <rect class="n-tip" x="35" y="226" width="300" height="46" rx="6" />
      <text class="t-b t-on-tip" x="185" y="242">KB₁, Islak'ı gerektirir</text>
      <text class="t-xs t-on-tip" x="185" y="260">KB'nin tek modeli sorgu alanının içinde</text>

      <text class="t-b" x="535" y="22">Bilgi tabanı 2</text>
      <text class="t-sm t-mono" x="535" y="42">(Yağmur → Islak) ∧ Islak</text>
      <text class="t-xs t-muted" x="535" y="62">sorgu: Yağmur</text>

      <rect class="n-ghost" x="395" y="82" width="140" height="136" rx="10" />

      <rect class="n-accent" x="405" y="92" width="120" height="48" rx="6" />
      <text class="t-sm t-on-accent" x="465" y="107">Yağmur: D</text>
      <text class="t-sm t-on-accent" x="465" y="125">Islak: D</text>
      <rect class="n-danger" x="545" y="92" width="120" height="48" rx="6" />
      <text class="t-sm t-on-danger" x="605" y="107">Yağmur: Y</text>
      <text class="t-sm t-on-danger" x="605" y="125">Islak: D</text>
      <rect class="n" x="405" y="160" width="120" height="48" rx="6" />
      <text class="t-sm" x="465" y="175">Yağmur: D</text>
      <text class="t-sm" x="465" y="193">Islak: Y</text>
      <rect class="n" x="545" y="160" width="120" height="48" rx="6" />
      <text class="t-sm" x="605" y="175">Yağmur: Y</text>
      <text class="t-sm" x="605" y="193">Islak: Y</text>

      <rect class="n-danger" x="385" y="226" width="300" height="46" rx="6" />
      <text class="t-b t-on-danger" x="535" y="242">KB₂, Yağmur'u gerektirmez</text>
      <text class="t-xs t-on-danger" x="535" y="260">Kırmızı model: KB doğru, sorgu yanlış</text>

      <rect class="n-accent" x="40" y="298" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="68" y="305">bilgi tabanının doğru olduğu model</text>
      <rect class="n-ghost" x="300" y="298" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="328" y="305">sorgunun doğru olduğu modeller</text>
      <rect class="n-danger" x="545" y="298" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="573" y="305">karşı örnek</text>
    </svg>
  </DiagramFrame>
</template>
