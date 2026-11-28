<template>
  <DiagramFrame caption="İleri kontrollü geri izlemenin üç renkle ilk dalı. Soldaki kutular sırayla yapılan atamaları, sağdaki satırlar bu atamaların komşuların alanlarını nasıl küçülttüğünü gösterir. Karadeniz'e yeşil verilmek istendiğinde Doğu Anadolu'nun alanı boşalır ve arama geri döner.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="yzf2-title yzf2-desc">
      <title id="yzf2-title">İleri kontrol ile üç renkli boyamanın ilk dalı</title>
      <desc id="yzf2-desc">Yukarıdan aşağı altı kutu: başlangıç, Marmara eşittir K, Ege eşittir Y, Akdeniz eşittir K, İç Anadolu eşittir M ve reddedilen Karadeniz eşittir Y. Her kutunun sağında alan değişiklikleri yazar. Son kutudan Akdeniz kutusuna kesikli kırmızı bir geri dönüş oku çıkar. En altta, Akdeniz için mavinin de İç Anadolu'nun alanını boşalttığını söyleyen bir not vardır.</desc>
      <defs>
        <marker id="yzf2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzf2-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="50" y="16" width="200" height="40" rx="6" />
      <text class="t-b" x="150" y="36">Başlangıç</text>
      <text class="t-sm t-muted t-start" x="280" y="36">Her bölgenin alanı {K, Y, M} · K kırmızı, Y yeşil, M mavi</text>

      <rect class="n" x="50" y="72" width="200" height="40" rx="6" />
      <text class="t-b" x="150" y="92">Marmara = K</text>
      <text class="t-sm t-start" x="280" y="92">Ege, İç Anadolu, Karadeniz → {Y, M}</text>

      <rect class="n" x="50" y="128" width="200" height="40" rx="6" />
      <text class="t-b" x="150" y="148">Ege = Y</text>
      <text class="t-sm t-start" x="280" y="148">Akdeniz → {K, M} · İç Anadolu → {M}</text>

      <rect class="n" x="50" y="184" width="200" height="40" rx="6" />
      <text class="t-b" x="150" y="204">Akdeniz = K</text>
      <text class="t-sm t-start" x="280" y="204">Doğu Anadolu, Güneydoğu → {Y, M}</text>

      <rect class="n-accent" x="50" y="240" width="200" height="40" rx="6" />
      <text class="t-b t-on-accent" x="150" y="260">İç Anadolu = M</text>
      <text class="t-sm t-start" x="280" y="260">Karadeniz → {Y} · Doğu Anadolu → {Y}</text>

      <rect class="n-danger" x="50" y="296" width="200" height="40" rx="6" />
      <text class="t-b t-on-danger" x="150" y="316">Karadeniz = Y denenir</text>
      <text class="t-sm t-danger t-start" x="280" y="316">Doğu Anadolu → { } · alan boşaldı, renk reddedilir</text>

      <path class="l" d="M150 56 V68" marker-end="url(#yzf2-ah)" />
      <path class="l" d="M150 112 V124" marker-end="url(#yzf2-ah)" />
      <path class="l" d="M150 168 V180" marker-end="url(#yzf2-ah)" />
      <path class="l" d="M150 224 V236" marker-end="url(#yzf2-ah)" />
      <path class="l" d="M150 280 V292" marker-end="url(#yzf2-ah)" />

      <path class="l-danger l-dash" d="M50 316 H28 V204 H46" marker-end="url(#yzf2-ah-danger)" />
      <text class="t-xs t-danger" x="16" y="260" transform="rotate(-90 16 260)">geri dön</text>

      <rect class="n-warn" x="50" y="354" width="650" height="50" rx="6" />
      <text class="t-sm t-on-warn" x="375" y="371">Karadeniz'in ve İç Anadolu'nun başka rengi kalmadığı için Akdeniz'e dönülür.</text>
      <text class="t-sm t-on-warn" x="375" y="389">Akdeniz = M denenir: İç Anadolu → { } olur, bu renk de reddedilir.</text>
    </svg>
  </DiagramFrame>
</template>
