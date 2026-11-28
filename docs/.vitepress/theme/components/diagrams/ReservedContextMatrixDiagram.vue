<template>
  <DiagramFrame caption="Bir sözcüğün değişken adı (bağlama adı) olarak kullanılıp kullanılamayacağı, kodun bulunduğu bağlama göre değişir. Modüller ve sınıf gövdeleri her zaman katı moddadır. async ve üreteç sütunları, gevşek kodda yazılmış bir fonksiyonun gövdesini gösterir; fonksiyon katı moddaysa katı kod sütunundaki kısıtlar da eklenir. ~ işareti, let için var ile ad olabildiğini ama let, const ve class ile asla bildirilemediğini gösterir.">
    <svg viewBox="0 0 720 418" role="img" aria-labelledby="b7-title b7-desc">
      <title id="b7-title">Bağlama göre ayrılmış sözcükler tablosu</title>
      <desc id="b7-desc">Satırlarda sözcük grupları, sütunlarda bağlamlar vardır: gevşek kod, katı kod, modül, async fonksiyon içi ve üreteç içi. if, class, return: Gevşek kod hayır, Katı kod hayır, Modül hayır, async içi hayır, Üreteç içi hayır. enum: Gevşek kod hayır, Katı kod hayır, Modül hayır, async içi hayır, Üreteç içi hayır. implements, private: Gevşek kod evet, Katı kod hayır, Modül hayır, async içi evet, Üreteç içi evet. let: Gevşek kod kısmen, Katı kod hayır, Modül hayır, async içi kısmen, Üreteç içi kısmen. static: Gevşek kod evet, Katı kod hayır, Modül hayır, async içi evet, Üreteç içi evet. yield: Gevşek kod evet, Katı kod hayır, Modül hayır, async içi evet, Üreteç içi hayır. await: Gevşek kod evet, Katı kod evet, Modül hayır, async içi hayır, Üreteç içi evet. eval, arguments: Gevşek kod evet, Katı kod hayır, Modül hayır, async içi evet, Üreteç içi evet. async, of, get, set: Gevşek kod evet, Katı kod evet, Modül evet, async içi evet, Üreteç içi evet.</desc>

      <text class="t-xs t-muted t-start" x="20" y="42">Sözcük ↓ / bağlam →</text>
      <rect class="n-strong" x="232" y="20" width="90" height="40" rx="5" />
      <text class="t-xs t-b" x="277" y="33">Gevşek kod</text>
      <text class="t-xs t-muted t-mono" x="277" y="49">sloppy</text>
      <rect class="n-strong" x="326" y="20" width="90" height="40" rx="5" />
      <text class="t-xs t-b" x="371" y="33">Katı kod</text>
      <text class="t-xs t-muted t-mono" x="371" y="49">strict</text>
      <rect class="n-strong" x="420" y="20" width="90" height="40" rx="5" />
      <text class="t-xs t-b" x="465" y="33">Modül</text>
      <text class="t-xs t-muted t-mono" x="465" y="49">module</text>
      <rect class="n-strong" x="514" y="20" width="90" height="40" rx="5" />
      <text class="t-xs t-b" x="559" y="33">async içi</text>
      <text class="t-xs t-muted t-mono" x="559" y="49">async fn</text>
      <rect class="n-strong" x="608" y="20" width="90" height="40" rx="5" />
      <text class="t-xs t-b" x="653" y="33">Üreteç içi</text>
      <text class="t-xs t-muted t-mono" x="653" y="49">function*</text>
      <text class="t-xs t-mono t-start" x="24" y="79">if, class, return …</text>
      <rect class="n-danger" x="236" y="67" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="277" y="79">✗</text>
      <rect class="n-danger" x="330" y="67" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="79">✗</text>
      <rect class="n-danger" x="424" y="67" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="79">✗</text>
      <rect class="n-danger" x="518" y="67" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="559" y="79">✗</text>
      <rect class="n-danger" x="612" y="67" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="653" y="79">✗</text>
      <text class="t-xs t-mono t-start" x="24" y="113">enum</text>
      <rect class="n-danger" x="236" y="101" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="277" y="113">✗</text>
      <rect class="n-danger" x="330" y="101" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="113">✗</text>
      <rect class="n-danger" x="424" y="101" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="113">✗</text>
      <rect class="n-danger" x="518" y="101" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="559" y="113">✗</text>
      <rect class="n-danger" x="612" y="101" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="653" y="113">✗</text>
      <text class="t-xs t-mono t-start" x="24" y="147">implements, private …</text>
      <rect class="n-tip" x="236" y="135" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="147">✓</text>
      <rect class="n-danger" x="330" y="135" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="147">✗</text>
      <rect class="n-danger" x="424" y="135" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="147">✗</text>
      <rect class="n-tip" x="518" y="135" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="559" y="147">✓</text>
      <rect class="n-tip" x="612" y="135" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="653" y="147">✓</text>
      <text class="t-xs t-mono t-start" x="24" y="181">let</text>
      <rect class="n-warn" x="236" y="169" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-warn" x="277" y="181">~</text>
      <rect class="n-danger" x="330" y="169" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="181">✗</text>
      <rect class="n-danger" x="424" y="169" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="181">✗</text>
      <rect class="n-warn" x="518" y="169" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-warn" x="559" y="181">~</text>
      <rect class="n-warn" x="612" y="169" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-warn" x="653" y="181">~</text>
      <text class="t-xs t-mono t-start" x="24" y="215">static</text>
      <rect class="n-tip" x="236" y="203" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="215">✓</text>
      <rect class="n-danger" x="330" y="203" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="215">✗</text>
      <rect class="n-danger" x="424" y="203" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="215">✗</text>
      <rect class="n-tip" x="518" y="203" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="559" y="215">✓</text>
      <rect class="n-tip" x="612" y="203" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="653" y="215">✓</text>
      <text class="t-xs t-mono t-start" x="24" y="249">yield</text>
      <rect class="n-tip" x="236" y="237" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="249">✓</text>
      <rect class="n-danger" x="330" y="237" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="249">✗</text>
      <rect class="n-danger" x="424" y="237" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="249">✗</text>
      <rect class="n-tip" x="518" y="237" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="559" y="249">✓</text>
      <rect class="n-danger" x="612" y="237" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="653" y="249">✗</text>
      <text class="t-xs t-mono t-start" x="24" y="283">await</text>
      <rect class="n-tip" x="236" y="271" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="283">✓</text>
      <rect class="n-tip" x="330" y="271" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="371" y="283">✓</text>
      <rect class="n-danger" x="424" y="271" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="283">✗</text>
      <rect class="n-danger" x="518" y="271" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="559" y="283">✗</text>
      <rect class="n-tip" x="612" y="271" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="653" y="283">✓</text>
      <text class="t-xs t-mono t-start" x="24" y="317">eval, arguments</text>
      <rect class="n-tip" x="236" y="305" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="317">✓</text>
      <rect class="n-danger" x="330" y="305" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="371" y="317">✗</text>
      <rect class="n-danger" x="424" y="305" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-danger" x="465" y="317">✗</text>
      <rect class="n-tip" x="518" y="305" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="559" y="317">✓</text>
      <rect class="n-tip" x="612" y="305" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="653" y="317">✓</text>
      <text class="t-xs t-mono t-start" x="24" y="351">async, of, get, set …</text>
      <rect class="n-tip" x="236" y="339" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="277" y="351">✓</text>
      <rect class="n-tip" x="330" y="339" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="371" y="351">✓</text>
      <rect class="n-tip" x="424" y="339" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="465" y="351">✓</text>
      <rect class="n-tip" x="518" y="339" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="559" y="351">✓</text>
      <rect class="n-tip" x="612" y="339" width="82" height="24" rx="5" />
      <text class="t-sm t-b t-on-tip" x="653" y="351">✓</text>
      <rect class="n-tip" x="20" y="381" width="18" height="18" rx="4" />
      <text class="t-xs t-start" x="46" y="390">ad olabilir</text>
      <rect class="n-danger" x="150" y="381" width="18" height="18" rx="4" />
      <text class="t-xs t-start" x="176" y="390">SyntaxError</text>
      <rect class="n-warn" x="290" y="381" width="18" height="18" rx="4" />
      <text class="t-xs t-start" x="316" y="390">kısmen: var let olur, let let olmaz</text>
    </svg>
  </DiagramFrame>
</template>
