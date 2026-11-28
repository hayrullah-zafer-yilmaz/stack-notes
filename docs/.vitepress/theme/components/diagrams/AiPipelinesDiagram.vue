<template>
  <DiagramFrame caption="Aynı görev, bir e-postanın istenmeyen ileti (spam) olup olmadığına karar vermek, üç yaklaşımla. Alttaki açıklamada görüldüğü gibi bazı kutuları insan hazırlar, bazıları veriden öğrenilir. Her yeni yaklaşım, insanın elle yaptığı işin bir parçasını öğrenmeye devretti.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yza7-title yza7-desc">
      <title id="yza7-title">Kural tabanlı, klasik makine öğrenmesi ve derin öğrenme hatları</title>
      <desc id="yza7-desc">Üç satır. Kural tabanlı: e-posta metni, insanın yazdığı kurallar, spam mı kararı. Klasik makine öğrenmesi: e-posta metni, insanın seçtiği özellikler, öğrenilen model, karar. Derin öğrenme: e-posta metni, özelliklerin ve kararın birlikte öğrenildiği katmanlar, karar.</desc>
      <defs>
        <marker id="yza7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="10" y="58">Kural tabanlı</text>
      <text class="t-sm t-b t-start" x="10" y="140">Klasik makine</text>
      <text class="t-sm t-b t-start" x="10" y="156">öğrenmesi</text>
      <text class="t-sm t-b t-start" x="10" y="238">Derin öğrenme</text>

      <rect class="n" x="140" y="30" width="96" height="56" rx="6" />
      <text class="t-sm" x="188" y="50">E-posta</text>
      <text class="t-sm" x="188" y="66">metni</text>
      <rect class="n-info" x="250" y="30" width="340" height="56" rx="6" />
      <text class="t-b t-on-info" x="420" y="50">İnsanın yazdığı kurallar</text>
      <text class="t-xs t-on-info" x="420" y="68">"bedava" ve "hemen tıkla" geçiyorsa spam</text>
      <rect class="n" x="606" y="30" width="100" height="56" rx="6" />
      <text class="t-sm" x="656" y="58">Spam mı?</text>
      <path class="l" d="M236 58 H246" marker-end="url(#yza7-ah)" />
      <path class="l" d="M590 58 H602" marker-end="url(#yza7-ah)" />

      <rect class="n" x="140" y="120" width="96" height="56" rx="6" />
      <text class="t-sm" x="188" y="140">E-posta</text>
      <text class="t-sm" x="188" y="156">metni</text>
      <rect class="n-info" x="250" y="120" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="330" y="140">İnsanın seçtiği</text>
      <text class="t-sm t-b t-on-info" x="330" y="156">özellikler</text>
      <rect class="n-tip" x="430" y="120" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="510" y="140">Öğrenilen model</text>
      <text class="t-xs t-on-tip" x="510" y="158">ağırlıklar veriden</text>
      <rect class="n" x="606" y="120" width="100" height="56" rx="6" />
      <text class="t-sm" x="656" y="148">Spam mı?</text>
      <path class="l" d="M236 148 H246" marker-end="url(#yza7-ah)" />
      <path class="l" d="M410 148 H426" marker-end="url(#yza7-ah)" />
      <path class="l" d="M590 148 H602" marker-end="url(#yza7-ah)" />

      <rect class="n" x="140" y="210" width="96" height="56" rx="6" />
      <text class="t-sm" x="188" y="230">E-posta</text>
      <text class="t-sm" x="188" y="246">metni</text>
      <rect class="n-tip" x="250" y="210" width="340" height="56" rx="6" />
      <text class="t-b t-on-tip" x="420" y="230">Öğrenilen katmanlar</text>
      <text class="t-xs t-on-tip" x="420" y="248">özellikler ve karar birlikte öğrenilir</text>
      <rect class="n" x="606" y="210" width="100" height="56" rx="6" />
      <text class="t-sm" x="656" y="238">Spam mı?</text>
      <path class="l" d="M236 238 H246" marker-end="url(#yza7-ah)" />
      <path class="l" d="M590 238 H602" marker-end="url(#yza7-ah)" />

      <rect class="n-info" x="200" y="282" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="218" y="288">insan hazırlar</text>
      <rect class="n-tip" x="340" y="282" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="358" y="288">veriden öğrenilir</text>
    </svg>
  </DiagramFrame>
</template>
