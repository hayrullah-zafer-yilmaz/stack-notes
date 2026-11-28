<template>
  <DiagramFrame caption="Standart bir model cevaba hemen başlar. Akıl yürüten model önce uzun bir düşünce bölümü üretir: ara adımlar, denemeler, kontroller. Bu bölüm de sıradan token'lardan oluşur, bağlam penceresinde yer kaplar ve çıktı token'ı olarak ücretlendirilir. Pek çok ticari API ham düşünceyi göstermez ya da yalnızca özetini verir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lma10-title lma10-desc">
      <title id="lma10-title">Standart model ile akıl yürüten modelin çıktı yapısı</title>
      <desc id="lma10-desc">Üst satırda standart model: prompt kutusundan hemen kısa bir cevap kutusuna ok. Alt satırda akıl yürüten model: prompt, ardından uzun ve kesikli çerçeveli düşünce token'ları kutusu, sonra cevap. Altta zaman ve token sayısının sağa doğru arttığını gösteren bir eksen.</desc>
      <defs>
        <marker id="lma10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Standart model</text>
      <rect class="n" x="20" y="36" width="100" height="44" rx="6" />
      <text class="t-sm" x="70" y="58">Prompt</text>
      <path class="l" d="M120 58 H146" marker-end="url(#lma10-ah)" />
      <rect class="n-tip" x="150" y="36" width="110" height="44" rx="6" />
      <text class="t-sm t-on-tip" x="205" y="58">Cevap</text>

      <text class="t-sm t-b t-start" x="20" y="112">Akıl yürüten model</text>
      <rect class="n" x="20" y="126" width="100" height="56" rx="6" />
      <text class="t-sm" x="70" y="154">Prompt</text>
      <path class="l" d="M120 154 H146" marker-end="url(#lma10-ah)" />
      <rect class="n-warn l-dash" x="150" y="126" width="410" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="355" y="144">Düşünce token'ları</text>
      <text class="t-xs t-on-warn" x="355" y="166">ara adımlar, denemeler, kontroller · yüzlerce ile binlerce token</text>
      <path class="l" d="M560 154 H586" marker-end="url(#lma10-ah)" />
      <rect class="n-tip" x="590" y="126" width="110" height="56" rx="6" />
      <text class="t-sm t-on-tip" x="645" y="154">Cevap</text>

      <path class="l-axis" d="M20 216 H690" marker-end="url(#lma10-ah)" />
      <text class="t-xs t-muted t-start" x="20" y="234">üretilen token sayısı, bekleme süresi ve ücret →</text>
    </svg>
  </DiagramFrame>
</template>
