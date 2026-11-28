<template>
  <DiagramFrame caption="Özel yapıcıya giden yollar. Sınıfın dışındaki new ifadesi, dışarıdan türetme ve new() kısıtı derleme anında durur (CS0122, CS0310). Sınıfın içindeki statik metotlar, öteki yapıcılar ve iç içe türler yapıcıyı çağırabilir. Yansıma ise erişim kuralını çalışma anında aşar.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c506a-title c506a-desc">
      <title id="c506a-title">Özel yapıcıyı kim çağırabilir?</title>
      <desc id="c506a-desc">Solda sınıfın dışında üç kırmızı kutu: new PlakaKodu(6) için CS0122, class X : PlakaKodu için CS0122 ve where T : new() için CS0310. Üçünün çizgisi de sınıfın sınırında duruyor. Sağdaki büyük kutu sınıfın içi: statik fabrika metodu Al(kod), this(...) ile başka bir yapıcı ve iç içe tür, oklarla private PlakaKodu(int kod) yapıcısına ulaşıyor. Sol alttaki yansıma kutusundan çıkan kesikli ok sınıfın sınırını geçip yine özel yapıcıya ulaşıyor.</desc>
      <defs>
        <marker id="c506a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c506a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="125" y="24">sınıfın dışı</text>

      <rect class="n-danger" x="20" y="40" width="210" height="48" rx="8" />
      <text class="t-xs t-mono t-on-danger" x="125" y="56">new PlakaKodu(6)</text>
      <text class="t-xs t-b t-on-danger" x="125" y="74">CS0122</text>

      <rect class="n-danger" x="20" y="100" width="210" height="48" rx="8" />
      <text class="t-xs t-mono t-on-danger" x="125" y="116">class X : PlakaKodu</text>
      <text class="t-xs t-b t-on-danger" x="125" y="134">CS0122</text>

      <rect class="n-danger" x="20" y="160" width="210" height="48" rx="8" />
      <text class="t-xs t-mono t-on-danger" x="125" y="176">where T : new()</text>
      <text class="t-xs t-b t-on-danger" x="125" y="194">CS0310</text>

      <path class="l-danger" d="M230 64 L280 64" />
      <path class="l-danger" d="M280 54 L280 74" />
      <path class="l-danger" d="M230 124 L280 124" />
      <path class="l-danger" d="M280 114 L280 134" />
      <path class="l-danger" d="M230 184 L280 184" />
      <path class="l-danger" d="M280 174 L280 194" />

      <rect class="n-warn" x="20" y="236" width="210" height="56" rx="8" />
      <text class="t-xs t-b t-on-warn" x="125" y="254">yansıma</text>
      <text class="t-xs t-mono t-on-warn" x="125" y="274">nonPublic: true</text>

      <rect class="n-strong" x="290" y="20" width="410" height="290" rx="10" />
      <text class="t-sm t-b" x="495" y="40">PlakaKodu sınıfının içi</text>

      <rect class="n-tip" x="310" y="60" width="170" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="395" y="77">statik fabrika metodu</text>
      <text class="t-xs t-mono t-on-tip" x="395" y="96">Al(kod)</text>

      <rect class="n-tip" x="310" y="128" width="170" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="395" y="145">başka bir yapıcı</text>
      <text class="t-xs t-mono t-on-tip" x="395" y="164">: this(...)</text>

      <rect class="n-tip" x="310" y="196" width="170" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="395" y="213">iç içe tür</text>
      <text class="t-xs t-on-tip" x="395" y="232">Kurucu, alt sınıf</text>

      <rect class="n-accent" x="520" y="120" width="165" height="64" rx="8" />
      <text class="t-xs t-b t-on-accent" x="602" y="141">private yapıcı</text>
      <text class="t-xs t-mono t-on-accent" x="602" y="163">PlakaKodu(int kod)</text>

      <path class="l-tip" d="M480 86 L517 130" marker-end="url(#c506a-aht)" />
      <path class="l-tip" d="M480 154 L517 152" marker-end="url(#c506a-aht)" />
      <path class="l-tip" d="M480 222 L517 174" marker-end="url(#c506a-aht)" />

      <path class="l-warn l-dash" d="M230 264 L602 264 L602 187" marker-end="url(#c506a-ahw)" />
      <text class="t-xs t-muted" x="420" y="284">erişim kuralını çalışma anında aşar</text>
    </svg>
  </DiagramFrame>
</template>
