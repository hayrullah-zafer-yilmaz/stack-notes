<template>
  <DiagramFrame caption="Yapay zeka ile problem çözmenin dört adımı. Üstteki kutular adımları, alttaki kesikli kutular bu sayfadaki sınav takvimi örneğinde her adımda ne yapıldığını gösterir. Değerlendirme kötü çıkarsa döngü tanımlama adımına geri döner.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="yzf7-title yzf7-desc">
      <title id="yzf7-title">Problem çözmenin dört adımlı döngüsü</title>
      <desc id="yzf7-desc">Soldan sağa dört kutu: tanımla, temsil et, teknik seç, değerlendir. Her kutunun altında sınav örneğine ait kesikli bir kutu vardır. Değerlendir kutusundan tanımla kutusuna, altta dolaşan turuncu kesikli bir ok döner ve yeniden tanımlama yapıldığını gösterir.</desc>
      <defs>
        <marker id="yzf7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzf7-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="20" width="155" height="86" rx="6" />
      <text class="t-b t-on-accent" x="97" y="44">1. Tanımla</text>
      <text class="t-xs t-on-accent" x="97" y="68">hedef, koşullar,</text>
      <text class="t-xs t-on-accent" x="97" y="84">başarım ölçütü</text>

      <rect class="n-accent" x="195" y="20" width="155" height="86" rx="6" />
      <text class="t-b t-on-accent" x="272" y="44">2. Temsil et</text>
      <text class="t-xs t-on-accent" x="272" y="68">durumlar, kısıtlar,</text>
      <text class="t-xs t-on-accent" x="272" y="84">olgular, kurallar</text>

      <rect class="n-accent" x="370" y="20" width="155" height="86" rx="6" />
      <text class="t-b t-on-accent" x="447" y="44">3. Teknik seç</text>
      <text class="t-xs t-on-accent" x="447" y="68">arama, CSP, planlama,</text>
      <text class="t-xs t-on-accent" x="447" y="84">kurallar, öğrenme</text>

      <rect class="n-accent" x="545" y="20" width="155" height="86" rx="6" />
      <text class="t-b t-on-accent" x="622" y="44">4. Değerlendir</text>
      <text class="t-xs t-on-accent" x="622" y="68">doğru mu, iyi mi,</text>
      <text class="t-xs t-on-accent" x="622" y="84">hızlı mı?</text>

      <path class="l" d="M175 63 H191" marker-end="url(#yzf7-ah)" />
      <path class="l" d="M350 63 H366" marker-end="url(#yzf7-ah)" />
      <path class="l" d="M525 63 H541" marker-end="url(#yzf7-ah)" />

      <path class="l l-thin l-dash" d="M97 106 V130" />
      <path class="l l-thin l-dash" d="M272 106 V130" />
      <path class="l l-thin l-dash" d="M447 106 V130" />
      <path class="l l-thin l-dash" d="M622 106 V130" />

      <rect class="n-ghost" x="20" y="130" width="155" height="52" rx="6" />
      <text class="t-xs" x="97" y="148">Tarih salıda; tercihen</text>
      <text class="t-xs" x="97" y="164">aynı gün tek sınav</text>

      <rect class="n-ghost" x="195" y="130" width="155" height="52" rx="6" />
      <text class="t-xs" x="272" y="148">değişken: sınav</text>
      <text class="t-xs" x="272" y="164">alan: oturum</text>

      <rect class="n-ghost" x="370" y="130" width="155" height="52" rx="6" />
      <text class="t-xs" x="447" y="148">geri izleme</text>
      <text class="t-xs" x="447" y="164">(kısıt sağlama)</text>

      <rect class="n-ghost" x="545" y="130" width="155" height="52" rx="6" />
      <text class="t-xs" x="622" y="148">1 öğrenciye aynı gün</text>
      <text class="t-xs" x="622" y="164">iki sınav düşüyor</text>

      <path class="l-warn l-dash" d="M622 182 V214 H97 V186" marker-end="url(#yzf7-ah-warn)" />
      <text class="t-xs t-warn" x="360" y="232">değerlendirme kötü çıkınca yeniden tanımla: çarşamba oturumu eklenir</text>
    </svg>
  </DiagramFrame>
</template>
