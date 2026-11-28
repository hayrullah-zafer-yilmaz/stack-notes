<template>
  <DiagramFrame caption="Modelin cevabı programınıza girmeden önce dört adımdan geçer. Normalleştirme zararsız farkları (boşluk, büyük harf, Unicode biçimi) siler. Ayrıştırma metni veriye çevirir. Doğrulama verinin kurallara uyup uymadığına bakar. İki kapıdan birinde takılan cevap sessizce kullanılmaz: ya yeniden istenir ya da bir insana gönderilir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="pee4-title pee4-desc">
      <title id="pee4-title">Model cevabını işleme hattı</title>
      <desc id="pee4-desc">Soldan sağa beş kutu oklarla bağlıdır: ham cevap, normalleştir, ayrıştır, doğrula ve kullan. Ayrıştır ve doğrula kutularından aşağı inen oklar, yeniden iste ya da insana gönder yazan bir uyarı kutusuna gider.</desc>
      <defs>
        <marker id="pee4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pee4-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="120" height="76" rx="6" />
      <text class="t-sm t-b" x="80" y="68">Ham cevap</text>
      <text class="t-xs t-mono t-muted" x="80" y="92">" İADE.\n"</text>

      <rect class="n" x="160" y="40" width="120" height="76" rx="6" />
      <text class="t-sm t-b" x="220" y="60">Normalleştir</text>
      <text class="t-xs t-muted" x="220" y="84">boşluk, NFC,</text>
      <text class="t-xs t-muted" x="220" y="100">Türkçe küçük harf</text>

      <rect class="n-info" x="300" y="40" width="120" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="60">Ayrıştır</text>
      <text class="t-xs t-on-info" x="360" y="84">etiket, satır</text>
      <text class="t-xs t-on-info" x="360" y="100">ya da JSON</text>

      <rect class="n-info" x="440" y="40" width="120" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="500" y="60">Doğrula</text>
      <text class="t-xs t-on-info" x="500" y="84">izinli değerler,</text>
      <text class="t-xs t-on-info" x="500" y="100">zorunlu alanlar</text>

      <rect class="n-tip" x="580" y="40" width="120" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="640" y="68">Kullan</text>
      <text class="t-xs t-mono t-on-tip" x="640" y="92">"iade"</text>

      <path class="l" d="M140 78 H158" marker-end="url(#pee4-ah)" />
      <path class="l" d="M280 78 H298" marker-end="url(#pee4-ah)" />
      <path class="l" d="M420 78 H438" marker-end="url(#pee4-ah)" />
      <path class="l" d="M560 78 H578" marker-end="url(#pee4-ah)" />

      <path class="l-warn" d="M360 116 V176" marker-end="url(#pee4-ah-warn)" />
      <path class="l-warn" d="M500 116 V176" marker-end="url(#pee4-ah-warn)" />
      <text class="t-xs t-warn t-end" x="352" y="150">ayrışmadı</text>
      <text class="t-xs t-warn t-start" x="508" y="150">kurala uymadı</text>

      <rect class="n-warn" x="280" y="180" width="300" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="430" y="198">Yeniden iste ya da insana gönder</text>
      <text class="t-xs t-on-warn" x="430" y="218">deneme sayısı sınırlı</text>
    </svg>
  </DiagramFrame>
</template>
