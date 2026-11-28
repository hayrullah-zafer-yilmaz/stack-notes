<template>
  <DiagramFrame caption="Aynı paragraf üç farklı yerden indekse girdiğinde getirici ilk üç sırayı üç kopyaya verir ve bağlam aynı bilgiyi üç kez taşır. Kopyalar veri alımında tek bir kayda indirilip bütün konumları üst veride saklanınca, aynı üç sıra üç farklı bilgiye açılır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r04k-title r04k-desc">
      <title id="r04k-title">Kopyalar ilk k sonucu nasıl işgal eder?</title>
      <desc id="r04k-desc">Solda tekilleştirmeden önceki ilk üç sonuç: üçü de aynı yıllık izin paragrafının kopyası, farklı konumlardan. Sağda tekilleştirmeden sonraki ilk üç sonuç: yıllık izin paragrafı üç konumuyla birlikte tek kayıt, en az on gün kesintisiz kullanım kuralı ve iki hafta önce talep kuralı. Altta bağlamın içeriği: solda aynı bilgi üç kez, sağda üç farklı bilgi.</desc>
      <defs>
        <marker id="r04k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="170" y="22">Önce: ilk 3</text>
      <rect class="n-warn" x="20" y="40" width="300" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="170" y="56">14 ile 26 iş günü</text>
      <text class="t-xs t-mono t-on-warn" x="170" y="72">intranet/izin.pdf</text>
      <rect class="n-warn" x="20" y="94" width="300" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="170" y="110">14 ile 26 iş günü</text>
      <text class="t-xs t-mono t-on-warn" x="170" y="126">paylasim/izin-kopya.pdf</text>
      <rect class="n-warn" x="20" y="148" width="300" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="170" y="164">14 ile 26 iş günü</text>
      <text class="t-xs t-mono t-on-warn" x="170" y="180">eposta/ik-duyuru-17</text>

      <path class="l" d="M330 116 H386" marker-end="url(#r04k-ah)" />
      <text class="t-xs t-muted" x="358" y="100">tekilleştir</text>

      <text class="t-sm t-b" x="550" y="22">Sonra: ilk 3</text>
      <rect class="n-tip" x="400" y="40" width="300" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="550" y="56">14 ile 26 iş günü</text>
      <text class="t-xs t-on-tip" x="550" y="72">3 konum üst veride</text>
      <rect class="n-info" x="400" y="94" width="300" height="44" rx="6" />
      <text class="t-xs t-on-info" x="550" y="110">en az 10 iş günü kesintisiz</text>
      <text class="t-xs t-mono t-on-info" x="550" y="126">intranet/izin.pdf#s3</text>
      <rect class="n-info" x="400" y="148" width="300" height="44" rx="6" />
      <text class="t-xs t-on-info" x="550" y="164">talep en az iki hafta önce</text>
      <text class="t-xs t-mono t-on-info" x="550" y="180">intranet/izin.pdf#s4</text>

      <rect class="n-ghost" x="20" y="212" width="300" height="40" rx="6" />
      <text class="t-xs t-danger" x="170" y="232">bağlam: aynı bilgi 3 kez, token israfı</text>
      <rect class="n-ghost" x="400" y="212" width="300" height="40" rx="6" />
      <text class="t-xs t-tip" x="550" y="232">bağlam: 3 farklı bilgi</text>
    </svg>
  </DiagramFrame>
</template>
