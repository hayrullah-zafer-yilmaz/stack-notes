<template>
  <DiagramFrame caption="Akıl yürüten modellerde düşünme token'ları da çıktı sınırından düşer ve çıktı olarak faturalanır. Birinci istekte 4.000 token'lık sınır, 2.500 token'lık düşünmeye ve 900 token'lık cevaba yeter. İkinci istekte sınır 2.000 token'dır; model daha düşünürken sınıra çarpar ve görünür hiçbir cevap üretilmez. Sayılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lmh9-title lmh9-desc">
      <title id="lmh9-title">Düşünme token'larının çıktı sınırını tüketmesi</title>
      <desc id="lmh9-desc">İki yatay çubuk vardır. Üstteki 4.000 token'lık sınırda 2.500 token düşünme, 900 token görünür cevap ve 600 token kullanılmamış alan vardır; durum tamamlandı olarak işaretlidir. Alttaki 2.000 token'lık sınırın tamamı düşünmeyle dolmuştur, sonunda kırmızı bir kesim çizgisi vardır ve görünür cevap yok yazar.</desc>

      <text class="t-sm t-b t-start" x="40" y="26">Çıktı sınırı 4.000 token</text>
      <rect class="n-warn" x="40" y="38" width="350" height="40" rx="4" />
      <text class="t-sm t-on-warn" x="215" y="58">düşünme · 2.500 (kullanıcı görmez)</text>
      <rect class="n-tip" x="390" y="38" width="126" height="40" rx="4" />
      <text class="t-sm t-on-tip" x="453" y="58">cevap · 900</text>
      <rect class="n-ghost" x="516" y="38" width="84" height="40" rx="4" />
      <text class="t-xs t-muted" x="558" y="58">boş · 600</text>
      <text class="t-sm t-tip t-b t-start" x="612" y="58">tamamlandı</text>

      <text class="t-sm t-b t-start" x="40" y="116">Çıktı sınırı 2.000 token</text>
      <rect class="n-warn" x="40" y="128" width="280" height="40" rx="4" />
      <text class="t-sm t-on-warn" x="180" y="148">düşünme · 2.000 (yarım kaldı)</text>
      <path class="l-danger" d="M320 120 V176" />
      <text class="t-sm t-danger t-b t-start" x="332" y="140">sınıra çarptı</text>
      <text class="t-xs t-danger t-start" x="332" y="158">görünür cevap yok, ama 2.000 token faturalanır</text>

      <text class="t-xs t-muted t-start" x="40" y="200">OpenAI Responses API bu durumda status: incomplete ve reason: max_output_tokens döndürür.</text>
    </svg>
  </DiagramFrame>
</template>
