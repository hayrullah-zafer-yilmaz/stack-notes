<template>
  <DiagramFrame caption="Yorum yazmadan önce sorulacak üç soru. Kodu tekrar eden yorumun yerine kodu açıklayıcı yapın, yoruma alınmış eski kodu silin; kodun söyleyemediği nedeni, kısıtı ya da uyarıyı ise mutlaka yazın.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="c3-title c3-desc">
      <title id="c3-title">Yorum yazmalı mıyım? Karar akışı</title>
      <desc id="c3-desc">Akış "Yorum yazmak üzeresiniz" kutusuyla başlar. Birinci soru: yorum kodun ne yaptığını mı tekrarlıyor? Evetse kodu iyi adlar ve küçük fonksiyonlarla açıklayıcı yapın. Hayırsa ikinci soru: bir nedeni, kısıtı ya da uyarıyı mı anlatıyor? Evetse yazın, en değerli yorum türüdür. Hayırsa üçüncü soru: yoruma alınmış eski kod mu? Evetse silin, eski hali sürüm kontrolünde durur. Hayırsa belge yorumu, araç yönergesi, lisans ya da TODO olarak kendi biçimiyle yazın.</desc>
      <defs>
        <marker id="c3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="80" y="16" width="240" height="36" rx="18" />
      <text class="t-b" x="200" y="34">Yorum yazmak üzeresiniz</text>
      <path class="l" d="M200 52 V70" marker-end="url(#c3-ah)" />

      <rect class="n" x="20" y="74" width="360" height="48" rx="6" />
      <text class="t" x="200" y="98">Yorum, kodun ne yaptığını mı tekrarlıyor?</text>
      <path class="l" d="M380 98 H436" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted" x="408" y="88">evet</text>
      <rect class="n-warn" x="440" y="74" width="260" height="48" rx="6" />
      <text class="t-sm t-on-warn" x="570" y="91">Kodu açıklayıcı yapın: iyi adlar,</text>
      <text class="t-sm t-on-warn" x="570" y="107">küçük fonksiyonlar; yorumu atın</text>

      <path class="l" d="M200 122 V146" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted t-start" x="208" y="134">hayır</text>

      <rect class="n" x="20" y="150" width="360" height="48" rx="6" />
      <text class="t" x="200" y="166">Bir nedeni, kısıtı ya da uyarıyı mı</text>
      <text class="t" x="200" y="184">anlatıyor? (kod bunu söyleyemez)</text>
      <path class="l" d="M380 174 H436" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted" x="408" y="164">evet</text>
      <rect class="n-tip" x="440" y="150" width="260" height="48" rx="6" />
      <text class="t-b t-on-tip" x="570" y="174">Yazın: en değerli yorum türü</text>

      <path class="l" d="M200 198 V222" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted t-start" x="208" y="210">hayır</text>

      <rect class="n" x="20" y="226" width="360" height="48" rx="6" />
      <text class="t" x="200" y="250">Yoruma alınmış eski kod mu?</text>
      <path class="l" d="M380 250 H436" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted" x="408" y="240">evet</text>
      <rect class="n-danger" x="440" y="226" width="260" height="48" rx="6" />
      <text class="t-sm t-on-danger" x="570" y="243">Silin; eski hali sürüm</text>
      <text class="t-sm t-on-danger" x="570" y="259">kontrolünde (Git) zaten durur</text>

      <path class="l" d="M200 274 V298" marker-end="url(#c3-ah)" />
      <text class="t-xs t-muted t-start" x="208" y="286">hayır</text>

      <rect class="n-info" x="20" y="302" width="680" height="44" rx="6" />
      <text class="t-on-info" x="360" y="324">Belge yorumu (JSDoc), araç yönergesi, lisans ya da TODO ise kendi biçimiyle yazın</text>
    </svg>
  </DiagramFrame>
</template>
