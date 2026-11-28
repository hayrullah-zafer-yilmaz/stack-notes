<template>
  <DiagramFrame caption="Ayrıştırıcı bir ( gördüğünde görevini çoğu zaman önündeki token'a bakarak belirler. new Ad( ve ?.( da birinci kurala girer: önlerinde çağrılacak bir ifade vardır. Dördüncü sorunun cevabı ancak kapanan ) okunduktan sonra belli olur; bu yüzden motor parantezin içini önce iki anlama da uyan bir “örtü” (cover) kuralıyla okur, => görünce yeniden yorumlar.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="e3-title e3-desc">
      <title id="e3-title">Parantezin görevini belirleyen sorular</title>
      <desc id="e3-desc">Bir karar akışı. Ayrıştırıcı bir parantez gördü. Birinci soru: hemen önünde bir ifade bitti mi? Evetse fonksiyon çağrısı. Hayırsa ikinci soru: önünde if, while, for, switch, catch ya da with var mı? Evetse deyim başlığı. Hayırsa üçüncü soru: önünde function adı ya da metot adı var mı? Evetse parametre listesi. Hayırsa dördüncü soru: kapanan parantezin ardından ok işareti geliyor mu? Evetse ok fonksiyonu parametreleri, hayırsa gruplama.</desc>
      <defs>
        <marker id="e3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="e3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="400" height="40" rx="6" />
      <text class="t-b" x="220" y="36">Ayrıştırıcı bir ( gördü</text>
      <path class="l" d="M220 56 V76" marker-end="url(#e3-ah)" />

      <rect class="n" x="20" y="80" width="400" height="48" rx="6" />
      <text class="t-sm t-b" x="220" y="96">1. Hemen önünde bir ifade bitti mi?</text>
      <text class="t-xs t-mono t-muted" x="220" y="114">topla(   dizi[0](   f()(   new Date(</text>
      <path class="l-accent" d="M420 104 H466" marker-end="url(#e3-ah-accent)" />
      <text class="t-xs t-accent" x="443" y="94">evet</text>
      <rect class="n-accent" x="470" y="84" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="585" y="104">Çağrı: argüman listesi</text>
      <path class="l" d="M220 128 V146" marker-end="url(#e3-ah)" />
      <text class="t-xs t-muted t-start" x="228" y="138">hayır</text>

      <rect class="n" x="20" y="150" width="400" height="48" rx="6" />
      <text class="t-sm t-b" x="220" y="166">2. Önünde if, while, for, switch, catch, with var mı?</text>
      <text class="t-xs t-mono t-muted" x="220" y="184">if (   while (   for (   catch (</text>
      <path class="l-accent" d="M420 174 H466" marker-end="url(#e3-ah-accent)" />
      <text class="t-xs t-accent" x="443" y="164">evet</text>
      <rect class="n-info" x="470" y="154" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-info" x="585" y="174">Deyim başlığı</text>
      <path class="l" d="M220 198 V216" marker-end="url(#e3-ah)" />
      <text class="t-xs t-muted t-start" x="228" y="208">hayır</text>

      <rect class="n" x="20" y="220" width="400" height="48" rx="6" />
      <text class="t-sm t-b" x="220" y="236">3. Önünde function adı ya da metot adı var mı?</text>
      <text class="t-xs t-mono t-muted" x="220" y="254">function topla(   selamla() { }</text>
      <path class="l-accent" d="M420 244 H466" marker-end="url(#e3-ah-accent)" />
      <text class="t-xs t-accent" x="443" y="234">evet</text>
      <rect class="n-tip" x="470" y="224" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="585" y="244">Parametre listesi</text>
      <path class="l" d="M220 268 V286" marker-end="url(#e3-ah)" />
      <text class="t-xs t-muted t-start" x="228" y="278">hayır</text>

      <rect class="n" x="20" y="290" width="400" height="48" rx="6" />
      <text class="t-sm t-b" x="220" y="306">4. Kapanan ) ardından =&gt; geliyor mu?</text>
      <text class="t-xs t-mono t-muted" x="220" y="324">(a, b) =&gt; a + b</text>
      <path class="l-accent" d="M420 314 H466" marker-end="url(#e3-ah-accent)" />
      <text class="t-xs t-accent" x="443" y="304">evet</text>
      <rect class="n-tip" x="470" y="294" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="585" y="314">Ok fonksiyonu parametreleri</text>
      <path class="l" d="M220 338 V356" marker-end="url(#e3-ah)" />
      <text class="t-xs t-muted t-start" x="228" y="348">hayır</text>

      <rect class="n-warn" x="20" y="360" width="400" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="220" y="376">Gruplama operatörü</text>
      <text class="t-xs t-mono t-on-warn" x="220" y="393">(2 + 3) * 4</text>
    </svg>
  </DiagramFrame>
</template>
