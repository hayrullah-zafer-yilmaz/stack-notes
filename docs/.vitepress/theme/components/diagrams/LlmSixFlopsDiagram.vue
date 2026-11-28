<template>
  <DiagramFrame caption="Bir token, bir parametre: eğitimde yaklaşık 6 işlem, çıkarımda yaklaşık 2 işlem. İleri geçişte her parametre bir kez çarpılır ve sonuç bir kez toplanır (2 işlem). Geri geçiş, ileri geçişin yaklaşık iki katı iş yapar (4 işlem). Model kullanılırken yalnızca ileri geçiş çalışır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lmd4-title lmd4-desc">
      <title id="lmd4-title">Eğitimde token ve parametre başına 6 işlem</title>
      <desc id="lmd4-desc">Üstte eğitim satırı: ileri geçişin iki işlemi (çarp, topla) ve dört işlemlik geri geçiş kutusu; toplam token başına 6N işlem. Altta çıkarım satırı: yalnızca ileri geçişin iki işlemi; toplam token başına 2N işlem.</desc>

      <text class="t-b t-start" x="20" y="40">Eğitim</text>
      <text class="t-xs t-muted t-start" x="20" y="60">öğrenirken</text>

      <rect class="n-info" x="140" y="20" width="70" height="56" rx="4" />
      <text class="t-sm t-on-info" x="175" y="48">çarp</text>
      <rect class="n-info" x="216" y="20" width="70" height="56" rx="4" />
      <text class="t-sm t-on-info" x="251" y="48">topla</text>
      <rect class="n-warn" x="292" y="20" width="298" height="56" rx="4" />
      <text class="t-sm t-on-warn" x="441" y="48">geri geçiş: 4 işlem</text>
      <text class="t-b" x="650" y="48">6N</text>

      <text class="t-xs t-info" x="213" y="94">ileri geçiş: 2 işlem</text>
      <text class="t-xs t-warn" x="441" y="94">gradyanları hesaplamak için</text>

      <text class="t-b t-start" x="20" y="150">Çıkarım</text>
      <text class="t-xs t-muted t-start" x="20" y="170">kullanırken</text>

      <rect class="n-info" x="140" y="130" width="70" height="56" rx="4" />
      <text class="t-sm t-on-info" x="175" y="158">çarp</text>
      <rect class="n-info" x="216" y="130" width="70" height="56" rx="4" />
      <text class="t-sm t-on-info" x="251" y="158">topla</text>
      <rect class="n-ghost" x="292" y="130" width="298" height="56" rx="4" />
      <text class="t-xs t-muted" x="441" y="158">geri geçiş yok</text>
      <text class="t-b" x="650" y="158">2N</text>

      <text class="t-xs t-muted" x="360" y="212">N = parametre sayısı · değerler token başına işlem (FLOP) sayısıdır</text>
    </svg>
  </DiagramFrame>
</template>
