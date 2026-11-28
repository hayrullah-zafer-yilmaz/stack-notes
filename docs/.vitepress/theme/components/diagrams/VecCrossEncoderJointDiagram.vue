<template>
  <DiagramFrame caption="Çapraz kodlayıcı tek bir kodlayıcıdır. Sorgu ve belge, aralarında ayırıcı token'la tek bir girdi dizisi olarak verilir; dikkat katmanlarında her sorgu token'ı her belge token'ına bakabilir. Çıktıda vektör değil, [CLS] konumundan hesaplanan tek bir ilgi puanı vardır. Puanı her yeni sorgu için yeniden hesaplamak gerekir, çünkü belge tek başına hiçbir zaman kodlanmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf15-title vcf15-desc">
      <title id="vcf15-title">Çapraz kodlayıcı: sorgu ve belge tek girdide</title>
      <desc id="vcf15-desc">En üstte bir token dizisi: CLS, sorgunun üç token'ı, SEP, belgenin dört token'ı ve SEP. Dizi tek bir büyük Transformer kodlayıcı kutusuna girer; kutunun içinde sorgu ve belge token'ları arasında çapraz çizgiler dikkati temsil eder. Kutudan yalnızca CLS konumunun çıktısı bir puan başına gider ve tek bir ilgi puanı çıkar.</desc>
      <defs>
        <marker id="vcf15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="14" y="20" width="50" height="30" rx="3" />
      <text class="t-xs t-mono" x="39" y="35">[CLS]</text>
      <rect class="n-accent" x="68" y="20" width="96" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="116" y="35">İstanbul'dan</text>
      <rect class="n-accent" x="168" y="20" width="80" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="208" y="35">Ankara'ya</text>
      <rect class="n-accent" x="252" y="20" width="62" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="283" y="35">otobüs</text>
      <rect class="n-strong" x="318" y="20" width="50" height="30" rx="3" />
      <text class="t-xs t-mono" x="343" y="35">[SEP]</text>
      <rect class="n-info" x="372" y="20" width="84" height="30" rx="3" />
      <text class="t-xs t-mono t-on-info" x="414" y="35">Ankara'dan</text>
      <rect class="n-info" x="460" y="20" width="84" height="30" rx="3" />
      <text class="t-xs t-mono t-on-info" x="502" y="35">İstanbul'a</text>
      <rect class="n-info" x="548" y="20" width="62" height="30" rx="3" />
      <text class="t-xs t-mono t-on-info" x="579" y="35">otobüs</text>
      <rect class="n-info" x="614" y="20" width="56" height="30" rx="3" />
      <text class="t-xs t-mono t-on-info" x="642" y="35">sefer…</text>
      <rect class="n-strong" x="674" y="20" width="40" height="30" rx="3" />
      <text class="t-xs t-mono" x="694" y="35">[SEP]</text>

      <text class="t-xs t-accent" x="190" y="64">sorgu</text>
      <text class="t-xs t-info" x="520" y="64">belge</text>

      <path class="l" d="M360 72 V90" marker-end="url(#vcf15-ah)" />
      <rect class="n-info" x="40" y="94" width="640" height="110" rx="10" />
      <text class="t-sm t-b t-on-info" x="360" y="114">Tek Transformer kodlayıcı (BERT tarzı)</text>
      <text class="t-xs t-on-info" x="360" y="132">her katmanda her token, iki metnin bütün token'larına bakar</text>
      <circle class="dot" cx="116" cy="168" r="5" />
      <circle class="dot" cx="208" cy="168" r="5" />
      <circle class="dot" cx="283" cy="168" r="5" />
      <circle class="dot" cx="414" cy="168" r="5" />
      <circle class="dot" cx="502" cy="168" r="5" />
      <circle class="dot" cx="579" cy="168" r="5" />
      <path class="l-warn l-thin" d="M116 168 Q309 140 502 168" />
      <path class="l-warn l-thin" d="M208 168 Q311 145 414 168" />
      <path class="l-tip l-thin" d="M283 168 Q431 140 579 168" />
      <path class="l l-thin l-dash" d="M116 168 Q265 190 414 168" />
      <path class="l l-thin l-dash" d="M208 168 Q355 192 502 168" />

      <path class="l" d="M64 204 V226" marker-end="url(#vcf15-ah)" />
      <text class="t-xs t-muted t-start" x="72" y="216">[CLS] çıktısı</text>
      <rect class="n-tip" x="20" y="230" width="200" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="120" y="250">Puan başı (doğrusal katman)</text>
      <path class="l" d="M220 250 H262" marker-end="url(#vcf15-ah)" />
      <rect class="n-strong" x="266" y="230" width="190" height="40" rx="6" />
      <text class="t-sm t-b" x="361" y="250">ilgi puanı: tek bir sayı</text>
      <text class="t-xs t-muted t-start" x="470" y="244">vektör yok, indekslenecek</text>
      <text class="t-xs t-muted t-start" x="470" y="260">bir şey yok</text>
    </svg>
  </DiagramFrame>
</template>
