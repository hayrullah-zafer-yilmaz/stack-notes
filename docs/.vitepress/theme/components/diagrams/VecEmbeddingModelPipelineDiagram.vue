<template>
  <DiagramFrame caption="Bir metin gömme modelinin içi. Metin token'lara bölünür, kodlayıcı her token için bir vektör üretir, havuzlama bu vektörleri tek bir vektöre indirir ve çoğu model sonucu birim uzunluğa getirir. Çıkan vektörün uzunluğu metnin uzunluğundan bağımsızdır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcb13-title vcb13-desc">
      <title id="vcb13-title">Metinden tek bir gömme vektörüne</title>
      <desc id="vcb13-desc">Üst satırda soldan sağa: metin kutusu, token'lara bölünmüş dört parça ve kodlayıcı kutusu. Kodlayıcıdan aşağı bir ok iner. Alt satırda: her token için bir vektörü temsil eden dört dikey şerit, havuzlama kutusu, normalleştirme kutusu ve tek bir vektör kutusu. Kutular oklarla bağlıdır.</desc>
      <defs>
        <marker id="vcb13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="170" height="56" rx="6" />
      <text class="t-xs t-muted" x="105" y="58">metin</text>
      <text class="t-sm t-mono" x="105" y="78">Kargom gelmedi</text>
      <path class="l" d="M190 68 H222" marker-end="url(#vcb13-ah)" />

      <text class="t-xs t-muted" x="345" y="28">token'lar (temsili bölme)</text>
      <rect class="n-info" x="228" y="50" width="54" height="36" rx="4" />
      <rect class="n-info" x="288" y="50" width="54" height="36" rx="4" />
      <rect class="n-info" x="348" y="50" width="54" height="36" rx="4" />
      <rect class="n-info" x="408" y="50" width="54" height="36" rx="4" />
      <text class="t-xs t-mono t-on-info" x="255" y="68">Kar</text>
      <text class="t-xs t-mono t-on-info" x="315" y="68">gom</text>
      <text class="t-xs t-mono t-on-info" x="375" y="68">gel</text>
      <text class="t-xs t-mono t-on-info" x="435" y="68">medi</text>
      <path class="l" d="M462 68 H494" marker-end="url(#vcb13-ah)" />

      <rect class="n-accent" x="500" y="40" width="200" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="60">kodlayıcı</text>
      <text class="t-xs t-on-accent" x="600" y="80">Transformer, her token'a bakar</text>

      <path class="l" d="M600 96 V120 H110 V146" marker-end="url(#vcb13-ah)" />

      <text class="t-xs t-muted" x="110" y="270">token başına bir vektör</text>
      <rect class="n" x="40" y="152" width="26" height="100" rx="3" />
      <rect class="n" x="74" y="152" width="26" height="100" rx="3" />
      <rect class="n" x="108" y="152" width="26" height="100" rx="3" />
      <rect class="n" x="142" y="152" width="26" height="100" rx="3" />
      <path class="l" d="M180 202 H222" marker-end="url(#vcb13-ah)" />

      <rect class="n-tip" x="228" y="168" width="150" height="68" rx="6" />
      <text class="t-sm t-b t-on-tip" x="303" y="190">havuzlama</text>
      <text class="t-xs t-on-tip" x="303" y="210">ortalama ya da [CLS]</text>
      <path class="l" d="M378 202 H404" marker-end="url(#vcb13-ah)" />

      <rect class="n" x="410" y="168" width="130" height="68" rx="6" />
      <text class="t-sm t-b" x="475" y="190">normalleştirme</text>
      <text class="t-xs t-muted" x="475" y="210">uzunluk = 1</text>
      <path class="l" d="M540 202 H566" marker-end="url(#vcb13-ah)" />

      <rect class="n-accent" x="572" y="152" width="34" height="100" rx="3" />
      <text class="t-sm t-b t-start" x="616" y="194">tek vektör</text>
      <text class="t-xs t-muted t-start" x="616" y="214">d sayı</text>
    </svg>
  </DiagramFrame>
</template>
