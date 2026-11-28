<template>
  <DiagramFrame caption="new List&lt;Ogrenci&gt;(sinif) yeni bir liste nesnesi üretir; bu yüzden kopyaya eklenen Can asıl listede görünmez. Ama iki listenin hücreleri aynı Ogrenci nesnelerini gösterir. Kopya üzerinden Ayşe'nin notunu değiştirmek, asıl listedeki Ayşe'yi de değiştirir.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="c406c-title c406c-desc">
      <title id="c406c-title">Koleksiyonun sığ kopyası</title>
      <desc id="c406c-desc">Solda sinif listesi iki hücreli, kopya1 listesi üç hücreli. Sağda Ayşe, Mert ve Can adlı Ogrenci nesneleri var. İki listenin ilk iki hücresi aynı Ayşe ve Mert nesnelerini gösteriyor; Can'ı yalnızca kopya1'in üçüncü hücresi gösteriyor.</desc>
      <defs>
        <marker id="c406c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c406c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="24" width="200" height="96" rx="8" />
      <text class="t-xs t-b" x="140" y="44">sinif (List&lt;Ogrenci&gt;)</text>
      <rect class="n-plain" x="56" y="56" width="168" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="71">[0]</text>
      <rect class="n-plain" x="56" y="84" width="168" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="99">[1]</text>

      <rect class="n-tip" x="40" y="150" width="200" height="124" rx="8" />
      <text class="t-xs t-b t-on-tip" x="140" y="170">kopya1 (yeni liste)</text>
      <rect class="n-plain" x="56" y="182" width="168" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="197">[0]</text>
      <rect class="n-plain" x="56" y="210" width="168" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="225">[1]</text>
      <rect class="n-plain" x="56" y="238" width="168" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="66" y="253">[2]</text>

      <circle class="dot" cx="212" cy="67" r="3" />
      <circle class="dot" cx="212" cy="95" r="3" />
      <circle class="dot" cx="212" cy="193" r="3" />
      <circle class="dot" cx="212" cy="221" r="3" />
      <circle class="dot" cx="212" cy="249" r="3" />

      <path class="l" d="M212 67 L436 54" marker-end="url(#c406c-ah)" />
      <path class="l" d="M212 95 L436 136" marker-end="url(#c406c-ah)" />
      <path class="l" d="M212 193 L436 70" marker-end="url(#c406c-ah)" />
      <path class="l" d="M212 221 L436 150" marker-end="url(#c406c-ah)" />
      <path class="l-tip" d="M212 249 L436 244" marker-end="url(#c406c-aht)" />

      <rect class="n-warn" x="440" y="36" width="220" height="48" rx="8" />
      <text class="t-xs t-b t-on-warn" x="550" y="56">Ogrenci: Ayşe</text>
      <text class="t-xs t-mono t-on-warn" x="550" y="74">Not = 100</text>
      <rect class="n" x="440" y="120" width="220" height="48" rx="8" />
      <text class="t-xs t-b" x="550" y="140">Ogrenci: Mert</text>
      <text class="t-xs t-mono" x="550" y="158">Not = 70</text>
      <rect class="n-tip" x="440" y="222" width="220" height="48" rx="8" />
      <text class="t-xs t-b t-on-tip" x="550" y="242">Ogrenci: Can</text>
      <text class="t-xs t-mono t-on-tip" x="550" y="260">Not = 90</text>

      <text class="t-xs t-muted" x="360" y="302">Liste yeni bir nesne, elemanlar paylaşılıyor</text>
    </svg>
  </DiagramFrame>
</template>
