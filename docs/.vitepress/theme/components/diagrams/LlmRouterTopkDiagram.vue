<template>
  <DiagramFrame caption="Yönlendirici bir token için 8 uzmana birer puan verir, softmax bu puanları toplamı 1 olan olasılıklara çevirir. Top-2 yönlendirmede en yüksek iki olasılık (U2 ve U5) seçilir ve kendi toplamlarına bölünerek yeniden ölçeklenir. Sayılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lml3-title lml3-desc">
      <title id="lml3-title">Top-2 yönlendirme: softmax olasılıkları ve seçilen uzmanların ağırlıkları</title>
      <desc id="lml3-desc">Sekiz çubuklu bir grafik. Olasılıklar U1 0,100, U2 0,497, U3 0,041, U4 0,018, U5 0,247, U6 0,030, U7 0,011, U8 0,055. U2 ve U5 vurgulanmıştır. Sağda bu iki olasılık toplamları olan 0,744'e bölünür: U2'nin ağırlığı 0,67, U5'in ağırlığı 0,33 olur. Diğer altı uzmanın toplam 0,256'lık payı atılır.</desc>
      <defs>
        <marker id="lml3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="250" y="24">Bir token için yönlendirici olasılıkları</text>
      <text class="t-xs t-muted" x="250" y="44">softmax çıktısı, toplamı 1</text>

      <rect class="n" x="50" y="216" width="36" height="34" />
      <text class="t-xs" x="68" y="208">0,100</text>
      <rect class="n-accent" x="102" y="81" width="36" height="169" />
      <text class="t-xs t-b t-accent" x="120" y="73">0,497</text>
      <rect class="n" x="154" y="236" width="36" height="14" />
      <text class="t-xs" x="172" y="228">0,041</text>
      <rect class="n" x="206" y="244" width="36" height="6" />
      <text class="t-xs" x="224" y="236">0,018</text>
      <rect class="n-accent" x="258" y="166" width="36" height="84" />
      <text class="t-xs t-b t-accent" x="276" y="158">0,247</text>
      <rect class="n" x="310" y="240" width="36" height="10" />
      <text class="t-xs" x="328" y="232">0,030</text>
      <rect class="n" x="362" y="246" width="36" height="4" />
      <text class="t-xs" x="380" y="238">0,011</text>
      <rect class="n" x="414" y="231" width="36" height="19" />
      <text class="t-xs" x="432" y="223">0,055</text>

      <path class="l-axis" d="M40 250 H462" />
      <text class="t-sm" x="68" y="266">U1</text>
      <text class="t-sm t-b t-accent" x="120" y="266">U2</text>
      <text class="t-sm" x="172" y="266">U3</text>
      <text class="t-sm" x="224" y="266">U4</text>
      <text class="t-sm t-b t-accent" x="276" y="266">U5</text>
      <text class="t-sm" x="328" y="266">U6</text>
      <text class="t-sm" x="380" y="266">U7</text>
      <text class="t-sm" x="432" y="266">U8</text>
      <text class="t-xs t-muted" x="250" y="288">vurgulu çubuklar: seçilen 2 uzman (top-2)</text>

      <path class="l" d="M472 160 H494" marker-end="url(#lml3-ah)" />

      <text class="t-b" x="600" y="80">Seçilen 2 uzman</text>
      <rect class="n-accent" x="500" y="100" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="117">U2: 0,497 ÷ 0,744</text>
      <text class="t-xs t-on-accent" x="600" y="136">ağırlık 0,67</text>
      <rect class="n-accent" x="500" y="162" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="179">U5: 0,247 ÷ 0,744</text>
      <text class="t-xs t-on-accent" x="600" y="198">ağırlık 0,33</text>
      <text class="t-xs t-muted" x="600" y="232">Diğer 6 uzmanın payı</text>
      <text class="t-xs t-muted" x="600" y="248">(toplam 0,256) atılır</text>
    </svg>
  </DiagramFrame>
</template>
