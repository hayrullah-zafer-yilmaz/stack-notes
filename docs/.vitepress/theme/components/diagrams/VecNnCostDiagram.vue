<template>
  <DiagramFrame caption="Her vektöre bakan bir aramada sorgu, koleksiyondaki N satırın her biriyle karşılaştırılır. Her karşılaştırma d çarpma ve toplama ister. Bir milyon tane 768 boyutlu vektörde bu, tek bir sorgu için 768 milyon işlem eder. Koleksiyon iki katına çıkınca iş de iki katına çıkar.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vcd3-title vcd3-desc">
      <title id="vcd3-title">Kaba kuvvet aramasının maliyeti: N çarpı d</title>
      <desc id="vcd3-desc">Solda d hücreli bir sorgu vektörü. Ortada N satır ve d sütundan oluşan bir koleksiyon tablosu; bazı satırlar gösterilmiş, aradakiler üç noktayla kısaltılmış. Her satırdan sağa bir skor çıkıyor. Sağdaki kutuda hesap var: bir sorgu için N çarpı d işlem; N bir milyon ve d 768 iken 768 milyon işlem.</desc>
      <defs>
        <marker id="vcd3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="70" y="30">sorgu q</text>
      <rect class="n-warn" x="20" y="44" width="100" height="22" rx="3" />
      <text class="t-xs t-mono t-on-warn" x="70" y="55">d sayı</text>
      <path class="l" d="M70 66 V160 H138" marker-end="url(#vcd3-ah)" />
      <text class="t-xs t-muted" x="70" y="178">her satırla</text>
      <text class="t-xs t-muted" x="70" y="192">karşılaştır</text>

      <text class="t-sm t-b" x="250" y="30">koleksiyon: N satır × d sütun</text>
      <rect class="n" x="145" y="44" width="210" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="155" y="56">#0: 0,12 −0,53 0,88 …</text>
      <rect class="n" x="145" y="74" width="210" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="155" y="86">#1: 0,07 −0,31 0,45 …</text>
      <rect class="n" x="145" y="104" width="210" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="155" y="116">#2: −0,97 0,26 0,10 …</text>
      <text class="t-lg t-muted" x="250" y="160">⋮</text>
      <rect class="n" x="145" y="190" width="210" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="155" y="202">#N−2: 0,33 0,41 −0,08 …</text>
      <rect class="n" x="145" y="220" width="210" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="155" y="232">#N−1: −0,62 0,19 0,57 …</text>

      <path class="l l-thin" d="M355 56 H392" marker-end="url(#vcd3-ah)" />
      <path class="l l-thin" d="M355 86 H392" marker-end="url(#vcd3-ah)" />
      <path class="l l-thin" d="M355 116 H392" marker-end="url(#vcd3-ah)" />
      <path class="l l-thin" d="M355 202 H392" marker-end="url(#vcd3-ah)" />
      <path class="l l-thin" d="M355 232 H392" marker-end="url(#vcd3-ah)" />
      <text class="t-xs t-mono t-start" x="398" y="56">skor 0</text>
      <text class="t-xs t-mono t-start" x="398" y="86">skor 1</text>
      <text class="t-xs t-mono t-start" x="398" y="116">skor 2</text>
      <text class="t-xs t-mono t-start" x="398" y="202">skor N−2</text>
      <text class="t-xs t-mono t-start" x="398" y="232">skor N−1</text>

      <rect class="n-accent" x="490" y="44" width="210" height="200" rx="8" />
      <text class="t-b t-on-accent" x="595" y="70">Bir sorgunun işi</text>
      <text class="t-lg t-mono t-on-accent" x="595" y="104">N × d</text>
      <text class="t-xs t-on-accent" x="595" y="136">N = 1.000.000</text>
      <text class="t-xs t-on-accent" x="595" y="154">d = 768</text>
      <text class="t-sm t-b t-on-accent" x="595" y="186">768 milyon</text>
      <text class="t-xs t-on-accent" x="595" y="206">çarpma ve toplama</text>
      <text class="t-xs t-on-accent" x="595" y="224">(tek sorgu için)</text>

      <rect class="n-warn" x="145" y="270" width="555" height="40" rx="8" />
      <text class="t-sm t-on-warn" x="422" y="290">N iki katına çıkarsa her sorgunun işi de iki katına çıkar</text>
    </svg>
  </DiagramFrame>
</template>
