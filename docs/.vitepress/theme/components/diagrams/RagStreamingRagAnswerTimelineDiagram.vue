<template>
  <DiagramFrame caption="Aynı RAG isteğinin akışsız ve akışlı zaman çizelgesi (ölçekli değildir). Getirme ve yeniden sıralama iki durumda da aynı sürer. Akışsız cevapta kullanıcı, son token üretilene kadar boş bir ekran görür. Akışlı cevapta kaynak listesi getirme biter bitmez, ilk sözcük ise model ilk token'ı ürettiği anda gösterilebilir. Toplam süre değişmez; değişen, kullanıcının ilk şeyi görme anıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r12c-title r12c-desc">
      <title id="r12c-title">Akışsız ve akışlı cevabın zaman çizelgesi</title>
      <desc id="r12c-desc">İki satır vardır. Her satır dört bölümden oluşur: getirme, yeniden sıralama, ilk token'ı bekleme ve üretim. Üstteki akışsız satırda üretim bölümü kesikli çerçevelidir ve cevap ancak en sağda, bir kerede görünür. Alttaki akışlı satırda kaynak listesi yeniden sıralamanın sonunda, ilk sözcük ilk token'da gösterilir ve üretim boyunca token'lar ekrana akar.</desc>

      <text class="t-sm t-b t-start" x="20" y="80">Akışsız</text>
      <rect class="n" x="110" y="64" width="60" height="32" rx="4" />
      <text class="t-xs" x="140" y="80">getirme</text>
      <rect class="n" x="170" y="64" width="80" height="32" rx="4" />
      <text class="t-xs" x="210" y="73">yeniden</text>
      <text class="t-xs" x="210" y="87">sıralama</text>
      <rect class="n-info" x="250" y="64" width="80" height="32" rx="4" />
      <text class="t-xs t-on-info" x="290" y="80">ilk token</text>
      <rect class="n-ghost" x="330" y="64" width="360" height="32" rx="4" />
      <text class="t-xs t-muted" x="510" y="80">üretim: kullanıcı boş ekran görüyor</text>
      <circle class="dot-accent" cx="690" cy="80" r="5" />
      <text class="t-xs t-b t-accent t-end" x="690" y="112">cevap burada, bir kerede görünür</text>

      <text class="t-sm t-b t-start" x="20" y="168">Akışlı</text>
      <rect class="n" x="110" y="152" width="60" height="32" rx="4" />
      <text class="t-xs" x="140" y="168">getirme</text>
      <rect class="n" x="170" y="152" width="80" height="32" rx="4" />
      <text class="t-xs" x="210" y="161">yeniden</text>
      <text class="t-xs" x="210" y="175">sıralama</text>
      <rect class="n-info" x="250" y="152" width="80" height="32" rx="4" />
      <text class="t-xs t-on-info" x="290" y="168">ilk token</text>
      <rect class="n-accent" x="330" y="152" width="360" height="32" rx="4" />
      <text class="t-xs t-on-accent" x="510" y="168">üretim: token'lar ekrana akıyor</text>

      <circle class="dot-accent" cx="250" cy="152" r="5" />
      <text class="t-xs t-b t-accent" x="250" y="136">kaynak listesi gösterilebilir</text>
      <circle class="dot-accent" cx="330" cy="184" r="5" />
      <text class="t-xs t-b t-accent" x="330" y="202">ilk sözcük görünür</text>

      <text class="t-xs t-muted" x="400" y="234">Toplam süre iki satırda da aynıdır; şekil ölçekli değildir.</text>
    </svg>
  </DiagramFrame>
</template>
