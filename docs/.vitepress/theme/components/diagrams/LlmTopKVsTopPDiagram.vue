<template>
  <DiagramFrame caption="Aynı iki bağlamda top-k ve top-p. Top-k her durumda tam 3 kelime tutar. Top-p ise dağılıma bakar: model eminken yalnızca Ankara'yı, seçenekler birbirine yakınken yedi kahvaltılığı tutar. Her iki bağlamda da anlamsız aday (mavi, kaya) dışarıda kalır.">
    <svg viewBox="0 0 720 304" role="img" aria-labelledby="lmg10-title lmg10-desc">
      <title id="lmg10-title">Sivri ve düz dağılımlarda top-k ile top-p karşılaştırması</title>
      <desc id="lmg10-desc">Dört sıra kelime kutusu. Başkent bağlamında top-k = 3 Ankara, İstanbul ve İzmir'i, top-p = 0.9 yalnızca Ankara'yı tutar. Kahvaltı bağlamında top-k = 3 peynir, zeytin ve simit'i, top-p = 0.9 kaya dışındaki yedi kelimeyi tutar. Tutulan kelimeler dolu, kesilenler kesikli kenarlı kutulardadır.</desc>
      <text class="t-sm t-b t-start t-accent" x="10" y="18">“Türkiye'nin başkenti …” (sivri dağılım)</text>
      <text class="t-sm t-b t-start" x="10" y="44">top-k = 3</text>
      <text class="t-xs t-muted t-start" x="10" y="62">3 kelime</text>
      <rect class="n-tip" x="150" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="183" y="52">Ankara</text>
      <rect class="n-tip" x="221" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="254" y="52">İstanbul</text>
      <rect class="n-tip" x="292" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="325" y="52">İzmir</text>
      <rect class="n-ghost" x="363" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="396" y="52">Bursa</text>
      <rect class="n-ghost" x="434" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="467" y="52">Konya</text>
      <rect class="n-ghost" x="505" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="538" y="52">Paris</text>
      <rect class="n-ghost" x="576" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="609" y="52">elma</text>
      <rect class="n-ghost" x="647" y="32" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="680" y="52">mavi</text>
      <text class="t-sm t-b t-start" x="10" y="92">top-p = 0.9</text>
      <text class="t-xs t-muted t-start" x="10" y="110">1 kelime</text>
      <rect class="n-tip" x="150" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="183" y="100">Ankara</text>
      <rect class="n-ghost" x="221" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="254" y="100">İstanbul</text>
      <rect class="n-ghost" x="292" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="325" y="100">İzmir</text>
      <rect class="n-ghost" x="363" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="396" y="100">Bursa</text>
      <rect class="n-ghost" x="434" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="467" y="100">Konya</text>
      <rect class="n-ghost" x="505" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="538" y="100">Paris</text>
      <rect class="n-ghost" x="576" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="609" y="100">elma</text>
      <rect class="n-ghost" x="647" y="80" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="680" y="100">mavi</text>
      <text class="t-sm t-b t-start t-accent" x="10" y="152">“Kahvaltıda … yedim” (düz dağılım)</text>
      <text class="t-sm t-b t-start" x="10" y="178">top-k = 3</text>
      <text class="t-xs t-muted t-start" x="10" y="196">3 kelime</text>
      <rect class="n-tip" x="150" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="183" y="186">peynir</text>
      <rect class="n-tip" x="221" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="254" y="186">zeytin</text>
      <rect class="n-tip" x="292" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="325" y="186">simit</text>
      <rect class="n-ghost" x="363" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="396" y="186">yumurta</text>
      <rect class="n-ghost" x="434" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="467" y="186">menemen</text>
      <rect class="n-ghost" x="505" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="538" y="186">bal</text>
      <rect class="n-ghost" x="576" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="609" y="186">domates</text>
      <rect class="n-ghost" x="647" y="166" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="680" y="186">kaya</text>
      <text class="t-sm t-b t-start" x="10" y="226">top-p = 0.9</text>
      <text class="t-xs t-muted t-start" x="10" y="244">7 kelime</text>
      <rect class="n-tip" x="150" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="183" y="234">peynir</text>
      <rect class="n-tip" x="221" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="254" y="234">zeytin</text>
      <rect class="n-tip" x="292" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="325" y="234">simit</text>
      <rect class="n-tip" x="363" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="396" y="234">yumurta</text>
      <rect class="n-tip" x="434" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="467" y="234">menemen</text>
      <rect class="n-tip" x="505" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="538" y="234">bal</text>
      <rect class="n-tip" x="576" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="609" y="234">domates</text>
      <rect class="n-ghost" x="647" y="214" width="66" height="40" rx="6" />
      <text class="t-xs t-muted" x="680" y="234">kaya</text>
      <rect class="n-tip" x="150" y="276" width="30" height="18" rx="4" />
      <text class="t-xs t-start" x="188" y="285">seçime girer</text>
      <rect class="n-ghost" x="300" y="276" width="30" height="18" rx="4" />
      <text class="t-xs t-start" x="338" y="285">kesilir</text>
    </svg>
  </DiagramFrame>
</template>
