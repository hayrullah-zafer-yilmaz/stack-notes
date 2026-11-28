<template>
  <DiagramFrame caption="Kullanıcıya gösterilen bir cevap ve kaynakları. Cümlelerin sonundaki numaralar aşağıdaki kartlara karşılık gelir; aynı belgenin birden çok parçası tek kartta toplanır. Her kartta başlık, sürüm tarihi, sayfa, kısa bir alıntı ve belgenin ilgili yerini açan bağlantı vardır. İç kimlikler (parça kimliği gibi) kullanıcıya gösterilmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r03d-title r03d-desc">
      <title id="r03d-title">Kaynak kartlarıyla bir cevap paneli</title>
      <desc id="r03d-desc">Üstte cevap kutusu: üç cümle, sonlarında köşeli parantez içinde 1, 2 ve 1 numaraları. Altta iki kaynak kartı. Birinci kart: İade ve Değişim Politikası, 2026-09-01, sayfa 1 ve 2, bir alıntı ve belgeyi aç bağlantısı. İkinci kart: Kargo SSS, 2026-05-12, bir alıntı ve sayfayı aç bağlantısı.</desc>

      <rect class="n" x="20" y="16" width="680" height="118" rx="10" />
      <text class="t-xs t-b t-muted t-start" x="40" y="36">CEVAP</text>
      <text class="t-sm t-start" x="40" y="62">Ürünü 14 gün içinde ücretsiz iade edebilirsiniz. [1]</text>
      <text class="t-sm t-start" x="40" y="86">Kargo ücreti 500 TL üzerinde alınmaz. [2]</text>
      <text class="t-sm t-start" x="40" y="110">İade kargosu ücretsizdir; hasarlı ürünü 48 saat içinde bildirin. [1]</text>

      <text class="t-xs t-b t-muted t-start" x="20" y="156">KAYNAKLAR</text>

      <rect class="n-info" x="20" y="168" width="330" height="118" rx="10" />
      <text class="t-sm t-b t-on-info t-start" x="36" y="190">[1] İade ve Değişim Politikası</text>
      <text class="t-xs t-on-info t-start" x="36" y="212">Sürüm 2026-09-01 · s. 1, 2</text>
      <text class="t-xs t-on-info t-start" x="36" y="234">"Ürünler teslimattan sonra 14 gün içinde</text>
      <text class="t-xs t-on-info t-start" x="36" y="250">ücretsiz iade edilebilir."</text>
      <text class="t-xs t-b t-info t-start" x="36" y="272">Belgeyi aç (s. 1) →</text>

      <rect class="n-info" x="370" y="168" width="330" height="118" rx="10" />
      <text class="t-sm t-b t-on-info t-start" x="386" y="190">[2] Kargo SSS</text>
      <text class="t-xs t-on-info t-start" x="386" y="212">Sürüm 2026-05-12</text>
      <text class="t-xs t-on-info t-start" x="386" y="234">"Kargo ücreti 500 TL üzeri</text>
      <text class="t-xs t-on-info t-start" x="386" y="250">siparişlerde alınmaz."</text>
      <text class="t-xs t-b t-info t-start" x="386" y="272">Sayfada alıntıyı göster →</text>
    </svg>
  </DiagramFrame>
</template>
