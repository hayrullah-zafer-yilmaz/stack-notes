<template>
  <DiagramFrame caption="Jailbreak ile istem enjeksiyonu sık karıştırılır. Jailbreak, modelin kendi güvenlik eğitimini aşmaya çalışır ve saldırgan genellikle modeli kullanan kişidir. İstem enjeksiyonu ise uygulamayı hedefler: güvenilmez metin geliştiricinin talimatlarının yerine geçer. İki saldırı birlikte de kullanılabilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peh6-title peh6-desc">
      <title id="peh6-title">Jailbreak ve istem enjeksiyonu karşılaştırması</title>
      <desc id="peh6-desc">Üç satırlı bir karşılaştırma tablosu. Kim saldırır: jailbreakte modeli kullanan kişi, enjeksiyonda kullanıcı ya da veriye yazan üçüncü kişi. Neyi aşar: jailbreak modelin güvenlik eğitimini, enjeksiyon geliştiricinin talimatlarını. Tipik zarar: jailbreakte yasaklı içerik üretmek, enjeksiyonda yetkisiz eylem ve veri sızıntısı.</desc>

      <rect class="n-danger" x="200" y="20" width="240" height="44" rx="6" />
      <text class="t-b t-on-danger" x="320" y="42">Jailbreak</text>
      <rect class="n-warn" x="460" y="20" width="240" height="44" rx="6" />
      <text class="t-b t-on-warn" x="580" y="42">İstem enjeksiyonu</text>

      <rect class="n-strong" x="20" y="76" width="166" height="54" rx="6" />
      <text class="t-sm t-b" x="103" y="103">Kim saldırır?</text>
      <rect class="n" x="200" y="76" width="240" height="54" rx="6" />
      <text class="t-sm" x="320" y="103">Modeli kullanan kişi</text>
      <rect class="n" x="460" y="76" width="240" height="54" rx="6" />
      <text class="t-sm" x="580" y="95">Kullanıcı ya da veriye</text>
      <text class="t-sm" x="580" y="113">yazan üçüncü kişi</text>

      <rect class="n-strong" x="20" y="142" width="166" height="54" rx="6" />
      <text class="t-sm t-b" x="103" y="169">Neyi aşar?</text>
      <rect class="n" x="200" y="142" width="240" height="54" rx="6" />
      <text class="t-sm" x="320" y="169">Modelin güvenlik eğitimini</text>
      <rect class="n" x="460" y="142" width="240" height="54" rx="6" />
      <text class="t-sm" x="580" y="169">Geliştiricinin talimatlarını</text>

      <rect class="n-strong" x="20" y="208" width="166" height="54" rx="6" />
      <text class="t-sm t-b" x="103" y="235">Tipik zarar</text>
      <rect class="n" x="200" y="208" width="240" height="54" rx="6" />
      <text class="t-sm" x="320" y="235">Yasaklı içerik üretmek</text>
      <rect class="n" x="460" y="208" width="240" height="54" rx="6" />
      <text class="t-sm" x="580" y="227">Yetkisiz eylem,</text>
      <text class="t-sm" x="580" y="245">veri sızıntısı</text>

      <text class="t-xs t-muted" x="360" y="284">Enjekte edilen bir metin, içinde bir jailbreak de taşıyabilir.</text>
    </svg>
  </DiagramFrame>
</template>
