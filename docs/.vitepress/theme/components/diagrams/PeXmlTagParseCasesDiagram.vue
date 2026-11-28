<template>
  <DiagramFrame caption="Etiketli bir cevabı okurken karşılaşılan beş durum ve etiket_oku fonksiyonunun her birine tepkisi. İlk ikisinde içerik güvenle alınır. Son üçünde fonksiyon tahmin yürütmez, hata verir: kapanmamış etiket genellikle token sınırını, iki etiket modelin kararsızlığını, etiketin hiç olmaması da biçim talimatına uyulmadığını gösterir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="pee8-title pee8-desc">
      <title id="pee8-title">Etiketli cevabı okumanın beş durumu</title>
      <desc id="pee8-desc">Beş satır vardır. Her satırda solda örnek bir model cevabı, ortada durumun adı, sağda sonuç yer alır. Tek ve kapalı etiket ile önünde açıklama olan etiket başarıyla okunur. Kapanmamış etiket, iki etiket ve etiketin hiç olmaması hata olarak raporlanır.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">Model cevabı</text>
      <text class="t-sm t-b" x="468" y="20">durum</text>
      <text class="t-sm t-b" x="615" y="20">etiket_oku</text>
      <rect class="n-tip" x="20" y="36" width="370" height="42" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="32" y="57">&lt;cevap&gt;İade süresi 14 gündür.&lt;/cevap&gt;</text>
      <text class="t-xs t-muted" x="468" y="57">tek ve kapalı etiket</text>
      <text class="t-xs t-b t-tip" x="615" y="57">✓ içerik döner</text>
      <rect class="n-tip" x="20" y="86" width="370" height="42" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="32" y="107">Belgelere baktım. &lt;cevap&gt;14 gün&lt;/cevap&gt;</text>
      <text class="t-xs t-muted" x="468" y="107">önünde açıklama var</text>
      <text class="t-xs t-b t-tip" x="615" y="107">✓ açıklama atlanır</text>
      <rect class="n-warn" x="20" y="136" width="370" height="42" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="32" y="157">&lt;cevap&gt;İade süresi 14 gün</text>
      <text class="t-xs t-muted" x="468" y="157">kapanmamış etiket</text>
      <text class="t-xs t-b t-warn" x="615" y="157">✗ muhtemelen kesilme</text>
      <rect class="n-warn" x="20" y="186" width="370" height="42" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="32" y="207">&lt;cevap&gt;14&lt;/cevap&gt; ... &lt;cevap&gt;30&lt;/cevap&gt;</text>
      <text class="t-xs t-muted" x="468" y="207">iki etiket</text>
      <text class="t-xs t-b t-warn" x="615" y="207">✗ model kararsız</text>
      <rect class="n-danger" x="20" y="236" width="370" height="42" rx="6" />
      <text class="t-xs t-mono t-start t-on-danger" x="32" y="257">İade süresi 14 gündür.</text>
      <text class="t-xs t-muted" x="468" y="257">etiket yok</text>
      <text class="t-xs t-b t-danger" x="615" y="257">✗ biçime uyulmadı</text>
    </svg>
  </DiagramFrame>
</template>
