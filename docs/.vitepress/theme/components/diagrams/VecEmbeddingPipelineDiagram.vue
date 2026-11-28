<template>
  <DiagramFrame caption="Gömme modeli bir kara kutu gibi düşünülebilir: içine bir metin girer, dışına sabit uzunlukta bir sayı listesi çıkar. Metin kısa da olsa uzun da olsa vektörün boyu aynıdır. Anlamca yakın iki cümlenin vektörleri birbirine benzer, konusu farklı cümleninki ayrışır. Sayılar temsilidir; gerçek modeller her metne yüzlerce ya da binlerce sayı verir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vca1-title vca1-desc">
      <title id="vca1-title">Metinden gömme vektörüne</title>
      <desc id="vca1-desc">Solda üç metin kutusu: Kedim mama bekliyor, Köpeğim acıktı, Otobüs gecikti. Üçü de ortadaki gömme modeli kutusuna girer. Sağda her metin için aynı uzunlukta bir sayı listesi çıkar. İlk iki listenin ilk sayıları birbirine yakın, üçüncü liste farklıdır. Altta her vektörün 384 sayıdan oluştuğu yazar.</desc>
      <defs>
        <marker id="vca1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="190" height="40" rx="6" />
      <text class="t-sm" x="115" y="60">"Kedim mama bekliyor"</text>
      <rect class="n" x="20" y="110" width="190" height="40" rx="6" />
      <text class="t-sm" x="115" y="130">"Köpeğim acıktı"</text>
      <rect class="n" x="20" y="180" width="190" height="40" rx="6" />
      <text class="t-sm" x="115" y="200">"Otobüs gecikti"</text>

      <path class="l" d="M210 60 H236 V118 H252" marker-end="url(#vca1-ah)" />
      <path class="l" d="M210 130 H252" marker-end="url(#vca1-ah)" />
      <path class="l" d="M210 200 H236 V142 H252" marker-end="url(#vca1-ah)" />

      <rect class="n-accent" x="256" y="90" width="140" height="80" rx="8" />
      <text class="t-b t-on-accent" x="326" y="120">Gömme modeli</text>
      <text class="t-xs t-on-accent" x="326" y="142">kara kutu</text>

      <path class="l" d="M396 118 H412 V60 H428" marker-end="url(#vca1-ah)" />
      <path class="l" d="M396 130 H428" marker-end="url(#vca1-ah)" />
      <path class="l" d="M396 142 H412 V200 H428" marker-end="url(#vca1-ah)" />

      <rect class="n-info" x="432" y="40" width="268" height="40" rx="6" />
      <text class="t-sm t-mono t-on-info" x="566" y="60">[0,81  0,12  −0,35  …  0,07]</text>
      <rect class="n-info" x="432" y="110" width="268" height="40" rx="6" />
      <text class="t-sm t-mono t-on-info" x="566" y="130">[0,77  0,18  −0,29  …  0,02]</text>
      <rect class="n-warn" x="432" y="180" width="268" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="566" y="200">[−0,22  0,90  0,41  …  −0,63]</text>

      <text class="t-xs t-tip" x="566" y="95">iki benzer cümle: benzer sayılar</text>
      <text class="t-xs t-warn" x="566" y="165">farklı konu: farklı sayılar</text>

      <path class="l l-thin" d="M432 236 V244 H700 V236" />
      <text class="t-sm t-b" x="566" y="260">her vektör aynı boyda: örneğin 384 sayı</text>
      <text class="t-xs t-muted" x="115" y="250">girdi: herhangi uzunlukta metin</text>
    </svg>
  </DiagramFrame>
</template>
