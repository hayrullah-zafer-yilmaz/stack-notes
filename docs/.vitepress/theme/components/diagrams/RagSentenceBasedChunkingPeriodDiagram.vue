<template>
  <DiagramFrame caption="Türkçede nokta yalnızca cümle sonunda kullanılmaz. Soldaki örneklerde noktadan sonra boşluk gelmez; noktadan sonra boşluk arayan bir kural onları zaten bölmez. Sağdaki örneklerde noktadan sonra boşluk gelir ve bölücünün noktanın görevini bilmesi gerekir. 4. Levent ile 20. Fark aynı biçimdedir (rakam, nokta, büyük harf), ama biri bölünmemeli, öbürü bölünmeli.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="r05k-title r05k-desc">
      <title id="r05k-title">Bir nokta, birçok görev</title>
      <desc id="r05k-desc">Solda noktadan sonra boşluk gelmeyen dört örnek: 09.30 saat, 29.5.1453 tarih, 1.500 binlik ayırıcı, 3.5 sürüm numarası. Sağda noktadan sonra boşluk gelen altı örnek, noktanın görevi ve doğru karar: onaylar. Rapor cümle sonu, böl; Dr. Selin kısaltma, bölme; 15. maddesine sıra sayısı, bölme; vb. yollarla kısaltma, bölme; 4. Levent sıra sayısı, bölme; 20. Fark cümle sonu, böl. Son iki örnek vurgulu: aynı biçim, farklı karar.</desc>

      <text class="t-sm t-b" x="130" y="24">Sonra boşluk yok: kolay</text>
      <rect class="n-ghost" x="20" y="40" width="220" height="236" rx="6" />

      <rect class="n-plain" x="36" y="58" width="86" height="30" rx="4" />
      <text class="t-sm t-mono" x="79" y="73">09.30</text>
      <text class="t-xs t-start" x="132" y="73">saat</text>

      <rect class="n-plain" x="36" y="110" width="86" height="30" rx="4" />
      <text class="t-sm t-mono" x="79" y="125">29.5.1453</text>
      <text class="t-xs t-start" x="132" y="125">tarih</text>

      <rect class="n-plain" x="36" y="162" width="86" height="30" rx="4" />
      <text class="t-sm t-mono" x="79" y="177">1.500</text>
      <text class="t-xs t-start" x="132" y="177">binlik ayırıcı</text>

      <rect class="n-plain" x="36" y="214" width="86" height="30" rx="4" />
      <text class="t-sm t-mono" x="79" y="229">3.5</text>
      <text class="t-xs t-start" x="132" y="229">sürüm numarası</text>

      <text class="t-xs t-muted" x="130" y="298">kural bunları zaten bölmez</text>

      <text class="t-sm t-b" x="480" y="24">Sonra boşluk var: zor</text>
      <rect class="n-ghost" x="260" y="40" width="440" height="236" rx="6" />
      <text class="t-xs t-muted" x="341" y="56">örnek</text>
      <text class="t-xs t-muted t-start" x="420" y="56">noktanın görevi</text>
      <text class="t-xs t-muted" x="642" y="56">doğru karar</text>

      <rect class="n-plain" x="276" y="68" width="130" height="26" rx="4" />
      <text class="t-sm t-mono" x="341" y="81">onaylar. Rapor</text>
      <text class="t-xs t-start" x="420" y="81">cümle sonu</text>
      <rect class="n-tip" x="600" y="68" width="84" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="642" y="81">böl</text>

      <rect class="n-plain" x="276" y="102" width="130" height="26" rx="4" />
      <text class="t-sm t-mono" x="341" y="115">Dr. Selin</text>
      <text class="t-xs t-start" x="420" y="115">kısaltma</text>
      <rect class="n-warn" x="600" y="102" width="84" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="642" y="115">bölme</text>

      <rect class="n-plain" x="276" y="136" width="130" height="26" rx="4" />
      <text class="t-sm t-mono" x="341" y="149">15. maddesine</text>
      <text class="t-xs t-start" x="420" y="149">sıra sayısı</text>
      <rect class="n-warn" x="600" y="136" width="84" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="642" y="149">bölme</text>

      <rect class="n-plain" x="276" y="170" width="130" height="26" rx="4" />
      <text class="t-sm t-mono" x="341" y="183">vb. yollarla</text>
      <text class="t-xs t-start" x="420" y="183">kısaltma</text>
      <rect class="n-warn" x="600" y="170" width="84" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="642" y="183">bölme</text>

      <rect class="n-accent" x="276" y="204" width="130" height="26" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="341" y="217">4. Levent</text>
      <text class="t-xs t-start" x="420" y="217">sıra sayısı</text>
      <rect class="n-warn" x="600" y="204" width="84" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="642" y="217">bölme</text>

      <rect class="n-accent" x="276" y="238" width="130" height="26" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="341" y="251">20. Fark</text>
      <text class="t-xs t-start" x="420" y="251">cümle sonu</text>
      <rect class="n-tip" x="600" y="238" width="84" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="642" y="251">böl</text>

      <text class="t-xs t-accent" x="480" y="298">4. Levent ve 20. Fark: aynı biçim, farklı karar</text>
    </svg>
  </DiagramFrame>
</template>
