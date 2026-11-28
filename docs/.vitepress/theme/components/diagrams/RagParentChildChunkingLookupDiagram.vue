<template>
  <DiagramFrame caption="Sayfadaki örnekte soru, çocuk indeksinde en çok 'Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.' cümlesine benzedi. Bu cümle tek başına 'bu süre'nin ne olduğunu söylemez. Çocuğun üst verisindeki ebeveyn kimliğiyle (e0) belge deposundan Yıllık izin bölümünün tamamı okunur; modele bu metin gider ve ilk cümlesi sürenin yıllık izin olduğunu ve 14 günden başladığını söyler.">
    <svg viewBox="0 0 720 296" role="img" aria-labelledby="r05p-title r05p-desc">
      <title id="r05p-title">Çocukla bulmak, ebeveynle cevaplamak</title>
      <desc id="r05p-desc">Üstte soru kutusu: Beş yılını dolduran kaç gün izin alır? Aşağı bir okla bulunan çocuk: e0/c1, Beş yılını dolduranlarda bu süre 20 iş gününe çıkar; yanında bu süre neyin süresi notu. İkinci bir okla ebeveyn kutusu: e0, Yıllık izin bölümünün metni, 14 iş günü yıllık izin cümlesiyle başlıyor.</desc>
      <defs>
        <marker id="r05p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="24" width="300" height="32" rx="4" />
      <text class="t-sm" x="170" y="40">Beş yılını dolduran kaç gün izin alır?</text>

      <path class="l" d="M170 58 V92" marker-end="url(#r05p-ah)" />
      <text class="t-xs t-muted t-start" x="182" y="76">1. çocuk indeksinde en benzer çocuğu bul</text>

      <rect class="n-accent" x="20" y="96" width="430" height="34" rx="4" />
      <text class="t-xs t-on-accent t-start" x="30" y="113">e0/c1 · Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.</text>
      <text class="t-xs t-b t-warn t-start" x="462" y="113">bu süre neyin süresi?</text>

      <path class="l" d="M170 132 V168" marker-end="url(#r05p-ah)" />
      <text class="t-xs t-muted t-start" x="182" y="150">2. ebeveyn kimliğiyle (e0) belge deposundan oku</text>

      <rect class="n-tip" x="20" y="172" width="680" height="80" rx="4" />
      <text class="t-sm t-b t-on-tip t-start" x="32" y="192">e0 · Yıllık izin: modele giden metin (230 karakter)</text>
      <text class="t-xs t-on-tip t-start" x="32" y="214">Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe</text>
      <text class="t-xs t-on-tip t-start" x="32" y="234">çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir. Yarım gün izin de kullanılabilir. …</text>

      <text class="t-xs t-muted" x="360" y="280">Aramayı küçük çocuk kazanır; modele, cevabın bağlamını taşıyan ebeveyn gider.</text>
    </svg>
  </DiagramFrame>
</template>
