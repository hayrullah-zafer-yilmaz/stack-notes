<template>
  <DiagramFrame caption="Bir rol cümlesi modelin nasıl konuştuğunu değiştirir: tonu, terimleri, cevabın derinliğini ve neye odaklandığını. Modelin ne bildiğini değiştirmez. Rol, eğitimde öğrenilmemiş bir bilgiyi eklemez ve yanlış bir olguyu doğru yapmaz; yalnızca aynı bilginin hangi yüzünün öne çıkacağını etkiler.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peb1-title peb1-desc">
      <title id="peb1-title">Bir rolün değiştirdikleri ve değiştirmedikleri</title>
      <desc id="peb1-desc">Üstte bir rol cümlesi kutusu: Sen deneyimli bir veri tabanı yöneticisisin. Aşağıya iki ok iner. Soldaki yeşil kutuda rolün değiştirebildikleri: ton ve üslup, kullanılan terimler, cevabın derinliği, odaklanılan konu, okura dair varsayımlar. Sağdaki turuncu kutuda değiştirmedikleri: modelin bildikleri, olguların doğruluğu, eğitim kesim tarihinden sonraki bilgiler, gerçek bir uzmanın sorumluluğu.</desc>
      <defs>
        <marker id="peb1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="170" y="18" width="380" height="54" rx="6" />
      <text class="t-sm t-b" x="360" y="35">Rol cümlesi</text>
      <text class="t-sm t-mono" x="360" y="56">Sen deneyimli bir veri tabanı yöneticisisin.</text>

      <path class="l" d="M300 72 V92 H190 V112" marker-end="url(#peb1-ah)" />
      <path class="l" d="M420 72 V92 H530 V112" marker-end="url(#peb1-ah)" />

      <rect class="n-tip" x="30" y="116" width="320" height="166" rx="6" />
      <text class="t-b t-on-tip" x="190" y="138">Değiştirebilir</text>
      <text class="t-xs t-on-tip" x="190" y="158">modelin nasıl konuştuğu</text>
      <text class="t-sm t-start t-on-tip" x="52" y="186">• Ton ve üslup</text>
      <text class="t-sm t-start t-on-tip" x="52" y="206">• Kullanılan terimler (indeks, sorgu planı)</text>
      <text class="t-sm t-start t-on-tip" x="52" y="226">• Cevabın derinliği ve ayrıntısı</text>
      <text class="t-sm t-start t-on-tip" x="52" y="246">• Hangi konuya odaklanıldığı</text>
      <text class="t-sm t-start t-on-tip" x="52" y="266">• Okurun ne bildiğine dair varsayım</text>

      <rect class="n-warn" x="370" y="116" width="320" height="166" rx="6" />
      <text class="t-b t-on-warn" x="530" y="138">Değiştirmez</text>
      <text class="t-xs t-on-warn" x="530" y="158">modelin ne bildiği</text>
      <text class="t-sm t-start t-on-warn" x="392" y="186">• Eğitimde öğrenilmiş bilgiler</text>
      <text class="t-sm t-start t-on-warn" x="392" y="206">• Olguların doğruluğu</text>
      <text class="t-sm t-start t-on-warn" x="392" y="226">• Kesim tarihinden sonraki gelişmeler</text>
      <text class="t-sm t-start t-on-warn" x="392" y="246">• Gerçek bir uzmanın sorumluluğu</text>
      <text class="t-sm t-start t-on-warn" x="392" y="266">• Halüsinasyon riski</text>
    </svg>
  </DiagramFrame>
</template>
