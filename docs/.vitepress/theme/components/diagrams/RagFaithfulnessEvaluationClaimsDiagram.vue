<template>
  <DiagramFrame caption="Sadakat puanının üç adımı. Cevap iddialara bölünür, her iddia getirilen bağlamın tamamıyla karşılaştırılır ve puan, desteklenen iddiaların bütün iddialara oranıdır. Örnekteki dört iddiadan biri bağlamda yok; puan 3 / 4 = 0,75.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r13i-title r13i-desc">
      <title id="r13i-title">Cevabı iddialara bölüp bağlamla karşılaştırmak</title>
      <desc id="r13i-desc">Solda cevap kutusu. Ondan çıkan oklar dört iddia kutusuna gider: ürünleri 14 gün içinde iade edebilirsiniz, para 3 iş gününde hesabınıza geçer, iade ücretsizdir, kargo kodu sipariş sayfasındadır. Her iddianın sağında bağlamla karşılaştırmanın sonucu var: ikinci iddia desteksiz, diğer üçü destekli. Altta sadakat eşittir 3 bölü 4, yani 0,75 yazıyor.</desc>
      <defs>
        <marker id="r13i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted" x="95" y="20">1. iddialara böl</text>
      <text class="t-xs t-b t-muted" x="395" y="20">iddialar</text>
      <text class="t-xs t-b t-muted" x="620" y="20">2. bağlamla karşılaştır</text>

      <rect class="n" x="20" y="96" width="150" height="70" rx="8" />
      <text class="t-sm t-b" x="95" y="120">Cevap</text>
      <text class="t-xs t-muted" x="95" y="142">3 cümle</text>

      <path class="l l-thin" d="M170 120 L236 54" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M170 126 L236 108" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M170 136 L236 162" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M170 142 L236 216" marker-end="url(#r13i-ah)" />

      <rect class="n" x="240" y="34" width="310" height="40" rx="6" />
      <text class="t-xs" x="395" y="54">Ürünleri 14 gün içinde iade edebilirsiniz</text>
      <rect class="n" x="240" y="88" width="310" height="40" rx="6" />
      <text class="t-xs" x="395" y="108">Para 3 iş gününde hesabınıza geçer</text>
      <rect class="n" x="240" y="142" width="310" height="40" rx="6" />
      <text class="t-xs" x="395" y="162">İade ücretsizdir</text>
      <rect class="n" x="240" y="196" width="310" height="40" rx="6" />
      <text class="t-xs" x="395" y="216">Kargo kodu sipariş sayfasındadır</text>

      <path class="l l-thin" d="M550 54 H576" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M550 108 H576" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M550 162 H576" marker-end="url(#r13i-ah)" />
      <path class="l l-thin" d="M550 216 H576" marker-end="url(#r13i-ah)" />

      <rect class="n-tip" x="580" y="38" width="120" height="32" rx="6" />
      <text class="t-xs t-b t-on-tip" x="640" y="54">destekli</text>
      <rect class="n-danger" x="580" y="92" width="120" height="32" rx="6" />
      <text class="t-xs t-b t-on-danger" x="640" y="108">desteksiz</text>
      <rect class="n-tip" x="580" y="146" width="120" height="32" rx="6" />
      <text class="t-xs t-b t-on-tip" x="640" y="162">destekli</text>
      <rect class="n-tip" x="580" y="200" width="120" height="32" rx="6" />
      <text class="t-xs t-b t-on-tip" x="640" y="216">destekli</text>

      <text class="t-lg t-accent" x="395" y="272">3. sadakat = 3 / 4 = 0,75</text>
    </svg>
  </DiagramFrame>
</template>
