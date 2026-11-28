<template>
  <DiagramFrame caption="Anahtar sözcükler ile ayrılmış sözcükler iki kesişen kümedir. Ortadaki sözcükler hem dilde görevlidir hem de ad olarak kullanılamaz. Soldakiler görevli ama her yerde ad olabilir; sağdakilerin ise henüz görevi yoktur, yalnızca ileride kullanılmak üzere ayrılmıştır. En alttaki adlar hiçbir kümede değildir ama kendine özgü kısıtları ve tuzakları vardır.">
    <svg viewBox="0 0 720 408" role="img" aria-labelledby="b6-title b6-desc">
      <title id="b6-title">Anahtar sözcükler ve ayrılmış sözcükler kümeleri</title>
      <desc id="b6-desc">Üç sütun yan yana durur. Üstteki köşeli ayraç sol ve orta sütunu anahtar sözcükler olarak, alttaki köşeli ayraç orta ve sağ sütunu ayrılmış sözcükler olarak işaretler. Sol sütun: yalnızca anahtar sözcük olanlar, as, async, from, get, set, of, meta, target. Orta sütun: her ikisi olanlar, if, class, return gibi her zaman ayrılmış sözcükler ve bağlama göre ayrılan await, yield, let, static. Sağ sütun: yalnızca ayrılmış olanlar, enum ve katı modda implements, interface, package, private, protected, public. En altta kesikli bir kutu: undefined, NaN, Infinity küresel özelliktir; arguments ve eval katı modda kısıtlıdır.</desc>

      <path class="l-accent" d="M20 46 V36 H470 V46" />
      <text class="t-sm t-b t-accent" x="245" y="22">Anahtar sözcükler (keyword): dilde görevi var</text>

      <rect class="n-accent" x="20" y="56" width="220" height="215" rx="8" />
      <text class="t-sm t-b t-on-accent" x="130" y="76">Yalnızca anahtar sözcük</text>
      <text class="t-xs t-on-accent" x="130" y="94">her yerde ad olabilir</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="126">as · async · from</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="144">get · set · of</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="162">meta · target</text>
      <text class="t-xs t-on-accent" x="130" y="204">let async = 1   ✓</text>
      <text class="t-xs t-on-accent" x="130" y="222">for (x of of)   ✓</text>

      <rect class="n-strong" x="250" y="56" width="220" height="215" rx="8" />
      <text class="t-sm t-b" x="360" y="76">Her ikisi</text>
      <text class="t-xs t-muted" x="360" y="94">görevli ve ad olamaz</text>
      <text class="t-xs t-mono" x="360" y="114">break case catch class const</text>
      <text class="t-xs t-mono" x="360" y="128">continue debugger default</text>
      <text class="t-xs t-mono" x="360" y="142">delete do else export extends</text>
      <text class="t-xs t-mono" x="360" y="156">false finally for function if</text>
      <text class="t-xs t-mono" x="360" y="170">import in instanceof new null</text>
      <text class="t-xs t-mono" x="360" y="184">return super switch this throw</text>
      <text class="t-xs t-mono" x="360" y="198">true try typeof var void</text>
      <text class="t-xs t-mono" x="360" y="212">while with</text>
      <text class="t-xs t-b" x="360" y="236">bağlama göre ayrılanlar:</text>
      <text class="t-xs t-mono" x="360" y="254">await · yield · let · static</text>

      <rect class="n-warn" x="480" y="56" width="220" height="215" rx="8" />
      <text class="t-sm t-b t-on-warn" x="590" y="76">Yalnızca ayrılmış</text>
      <text class="t-xs t-on-warn" x="590" y="94">dilde henüz görevi yok</text>
      <text class="t-xs t-b t-on-warn" x="590" y="122">her zaman:</text>
      <text class="t-xs t-mono t-on-warn" x="590" y="140">enum</text>
      <text class="t-xs t-b t-on-warn" x="590" y="172">yalnızca katı modda:</text>
      <text class="t-xs t-mono t-on-warn" x="590" y="190">implements · interface</text>
      <text class="t-xs t-mono t-on-warn" x="590" y="208">package · private</text>
      <text class="t-xs t-mono t-on-warn" x="590" y="226">protected · public</text>

      <path class="l-warn" d="M250 280 V290 H700 V280" />
      <text class="t-sm t-b t-warn" x="475" y="306">Ayrılmış sözcükler (reserved word): ad olamaz</text>

      <rect class="n-ghost" x="20" y="322" width="680" height="74" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="342">İkisi de değil, ama dikkat:</text>
      <text class="t-xs t-start" x="36" y="364"><tspan class="t-mono">undefined · NaN · Infinity</tspan> küresel nesnenin salt okunur özellikleri, gölgelenebilir</text>
      <text class="t-xs t-start" x="36" y="380"><tspan class="t-mono">arguments · eval</tspan> katı modda bağlama adı olamaz, atanamaz</text>
    </svg>
  </DiagramFrame>
</template>
