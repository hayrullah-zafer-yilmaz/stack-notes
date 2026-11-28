<template>
  <DiagramFrame caption="Yukarı dönüşüm, türetilmiş sınıftan taban sınıfa doğrudur; örtüktür ve her zaman başarılı olur. Aşağı dönüşüm, taban sınıftan türetilmiş sınıfa doğrudur; açıkça yazılır ve çalışma anında denetlenir. Sağdaki tablo, Hesap türündeki bir h değişkeni için üç yazımın sonucunu gösterir: nesne gerçekten bir VadeliHesap ise üçü de başarılı olur; yalnızca bir Hesap ise dönüşüm istisna fırlatır, as null döndürür, is false döndürür.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c314b-title c314b-desc">
      <title id="c314b-title">Yukarı dönüşüm, aşağı dönüşüm ve üç yazımın sonuçları</title>
      <desc id="c314b-desc">Solda üstte Hesap, altta VadeliHesap kutusu. Soldaki yeşil ok VadeliHesap'tan Hesap'a yukarı çıkar: yukarı dönüşüm, örtük, her zaman güvenli. Sağdaki turuncu ok Hesap'tan VadeliHesap'a iner: aşağı dönüşüm, açık, çalışma anında denetlenir. Sağda üç satırlık tablo. Sütunlar: h gerçekte VadeliHesap, h gerçekte yalnızca Hesap. Satır 1, (VadeliHesap)h: dönüşür; InvalidCastException. Satır 2, h as VadeliHesap: nesneyi döndürür; null döndürür. Satır 3, h is VadeliHesap v: true ve v atanır; false.</desc>
      <defs>
        <marker id="c314b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c314b-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="40" y="36" width="220" height="44" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="150" y="62">Hesap</text>
      <rect class="n-accent" x="40" y="196" width="220" height="44" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="150" y="222">VadeliHesap</text>

      <path class="l-tip" d="M60 196 V84" marker-end="url(#c314b-aht)" />
      <text class="t-xs t-tip t-start" x="70" y="112">yukarı dönüşüm:</text>
      <text class="t-xs t-tip t-start" x="70" y="128">örtük, her zaman güvenli</text>

      <path class="l-warn" d="M250 80 V192" marker-end="url(#c314b-ahw)" />
      <text class="t-xs t-warn t-end" x="242" y="158">aşağı dönüşüm: açık,</text>
      <text class="t-xs t-warn t-end" x="242" y="174">çalışma anında denetlenir</text>

      <path class="l l-thin l-dash" d="M290 16 V260" />

      <text class="t-xs t-b" x="494" y="34">h gerçekte</text>
      <text class="t-xs t-b t-mono" x="494" y="50">VadeliHesap</text>
      <text class="t-xs t-b" x="638" y="34">h gerçekte</text>
      <text class="t-xs t-b t-mono" x="638" y="50">yalnızca Hesap</text>

      <text class="t-xs t-mono t-start" x="304" y="89">(VadeliHesap)h</text>
      <rect class="n-tip" x="426" y="70" width="136" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="494" y="89">dönüşür</text>
      <rect class="n-danger" x="570" y="70" width="136" height="34" rx="6" />
      <text class="t-xs t-on-danger" x="638" y="89">InvalidCastException</text>

      <text class="t-xs t-mono t-start" x="304" y="137">h as VadeliHesap</text>
      <rect class="n-tip" x="426" y="118" width="136" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="494" y="137">nesneyi döndürür</text>
      <rect class="n-warn" x="570" y="118" width="136" height="34" rx="6" />
      <text class="t-xs t-on-warn" x="638" y="137">null döndürür</text>

      <text class="t-xs t-mono t-start" x="304" y="185">h is VadeliHesap v</text>
      <rect class="n-tip" x="426" y="166" width="136" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="494" y="185">true, v atanır</text>
      <rect class="n-info" x="570" y="166" width="136" height="34" rx="6" />
      <text class="t-xs t-on-info" x="638" y="185">false, v atanmaz</text>

      <text class="t-xs t-muted" x="500" y="232">Dönüşüm nesneyi değiştirmez;</text>
      <text class="t-xs t-muted" x="500" y="248">yalnızca ona hangi türden bakıldığını değiştirir.</text>
      <text class="t-xs t-muted" x="360" y="278">Hesap h = vadeli; satırı yukarı dönüşümdür: VadeliHesap nesnesine Hesap gözüyle bakılır.</text>
    </svg>
  </DiagramFrame>
</template>
