<template>
  <DiagramFrame caption="Silinen bir belgenin RAG sisteminde bulunabileceği yerler. Sayfadaki kod iki indeksi, eski indeksi, kayıt defterini, gömme önbelleğini ve cevap önbelleğini temizliyor. Yedekler, loglar ve değerlendirme kümeleri hattın dışında kalan kopyalardır; onlar için ayrı bir süreç ve saklama süresi gerekir. Gösterge iki grubu ayırır. Kaynak sistemdeki silme hattın işi değildir ama bütün sürecin başlangıcıdır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r06o-title r06o-desc">
      <title id="r06o-title">Silinen bir belgenin kopyaları</title>
      <desc id="r06o-desc">Ortada silinen belge kutusu. Üstünde kaynak sistem. Solda dört kutu: vektör indeksi, anahtar sözcük indeksi, eski indeks ve kayıt defteri. Sağda dört kutu: gömme önbelleği, cevap ve anlamsal önbellek, yedekler ve anlık görüntüler, loglar ve izleme kayıtları. Altta değerlendirme kümeleri. Ortadaki kutudan her birine bir çizgi gider. Sol taraftaki kutular ile gömme önbelleği ve cevap önbelleği kodla temizlenir; yedekler, loglar ve değerlendirme kümeleri ayrı süreç ister.</desc>

      <path class="l l-thin" d="M360 125 V72" />
      <path class="l l-thin" d="M270 140 L222 50" />
      <path class="l l-thin" d="M270 146 L222 110" />
      <path class="l l-thin" d="M270 154 L222 170" />
      <path class="l l-thin" d="M270 162 L222 230" />
      <path class="l l-thin" d="M450 140 L498 50" />
      <path class="l l-thin" d="M450 146 L498 110" />
      <path class="l l-thin" d="M450 154 L498 170" />
      <path class="l l-thin" d="M450 162 L498 230" />
      <path class="l l-thin" d="M360 175 V228" />

      <rect class="n-strong" x="270" y="125" width="180" height="50" rx="8" />
      <text class="t-sm t-b" x="360" y="143">silinen belge</text>
      <text class="t-xs t-mono" x="360" y="161">masraf.md</text>

      <rect class="n-plain" x="270" y="30" width="180" height="40" rx="6" />
      <text class="t-xs t-b" x="360" y="44">kaynak sistem</text>
      <text class="t-xs t-muted" x="360" y="60">silme buradan başlar</text>

      <rect class="n-tip" x="20" y="30" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="120" y="44">vektör indeksi</text>
      <text class="t-xs t-on-tip" x="120" y="60">vektörler ve yükteki metin</text>
      <rect class="n-tip" x="20" y="90" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="120" y="104">anahtar sözcük indeksi</text>
      <text class="t-xs t-on-tip" x="120" y="120">metin ve ters indeks</text>
      <rect class="n-tip" x="20" y="150" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="120" y="164">eski indeks</text>
      <text class="t-xs t-on-tip" x="120" y="180">mavi-yeşil, geri dönüş yedeği</text>
      <rect class="n-tip" x="20" y="210" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="120" y="224">kayıt defteri</text>
      <text class="t-xs t-on-tip" x="120" y="240">parça kimlikleri, özetler</text>

      <rect class="n-tip" x="500" y="30" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="600" y="44">gömme önbelleği</text>
      <text class="t-xs t-on-tip" x="600" y="60">(model, metin özeti) → vektör</text>
      <rect class="n-tip" x="500" y="90" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-tip" x="600" y="104">cevap ve anlamsal önbellek</text>
      <text class="t-xs t-on-tip" x="600" y="120">cevaplar ve atıflar</text>
      <rect class="n-warn" x="500" y="150" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="164">yedekler, anlık görüntüler</text>
      <text class="t-xs t-on-warn" x="600" y="180">saklama süresi, geri yükleme</text>
      <rect class="n-warn" x="500" y="210" width="200" height="40" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="224">loglar, izleme kayıtları</text>
      <text class="t-xs t-on-warn" x="600" y="240">prompt'lar, getirilen parçalar</text>

      <rect class="n-warn" x="270" y="230" width="180" height="40" rx="6" />
      <text class="t-xs t-b t-on-warn" x="360" y="244">değerlendirme kümeleri</text>
      <text class="t-xs t-on-warn" x="360" y="260">sorular, altın cevaplar</text>

      <rect class="n-tip" x="120" y="292" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="140" y="298">sayfadaki kod temizler</text>
      <rect class="n-warn" x="340" y="292" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="360" y="298">ayrı süreç ve saklama süresi gerekir</text>
    </svg>
  </DiagramFrame>
</template>
