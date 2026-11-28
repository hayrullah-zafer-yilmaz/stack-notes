<template>
  <DiagramFrame caption="Shazam tarzı ses parmak izi. Spektrogramda çevresinden güçlü olan tepe noktaları seçilir ve bir takımyıldız haritası oluşur. Her çapa noktası, önündeki hedef bölgedeki noktalarla eşlenir; her çift iki frekans ve bir zaman farkıyla bir özete çevrilir. Doğru şarkıda birçok özet aynı zaman kaymasıyla eşleşir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcb5-title vcb5-desc">
      <title id="vcb5-title">Takımyıldız haritası ve nokta çiftlerinden özetler</title>
      <desc id="vcb5-desc">Solda zaman ve frekans eksenleri üzerinde dağınık tepe noktaları. Bir çapa noktası vurgulanmış ve önündeki kesikli bir dikdörtgen hedef bölgeyi gösteriyor. Çapadan bölgedeki üç noktaya çizgiler çıkıyor. Sağda üç adım yazılı: tepe noktalarını seç, çiftlerden frekans 1, frekans 2 ve zaman farkı özetleri üret, özetleri veritabanında arayıp aynı zaman kaymasında çok eşleşen şarkıyı seç.</desc>

      <path class="l-axis" d="M40 240 H370" />
      <path class="l-axis" d="M40 240 V24" />
      <text class="t-xs t-muted" x="205" y="258">zaman →</text>
      <text class="t-xs t-muted t-start" x="48" y="24">frekans</text>

      <rect class="n-ghost" x="160" y="36" width="110" height="196" rx="4" />
      <text class="t-xs t-muted" x="215" y="222">hedef bölge</text>
      <circle class="dot" cx="60" cy="200" r="4" />
      <circle class="dot" cx="75" cy="95" r="4" />
      <circle class="dot" cx="95" cy="170" r="4" />
      <circle class="dot" cx="140" cy="60" r="4" />
      <circle class="dot" cx="160" cy="215" r="4" />
      <circle class="dot" cx="280" cy="80" r="4" />
      <circle class="dot" cx="300" cy="190" r="4" />
      <circle class="dot" cx="320" cy="140" r="4" />
      <circle class="dot" cx="340" cy="60" r="4" />
      <circle class="dot" cx="270" cy="215" r="4" />
      <circle class="dot" cx="105" cy="120" r="4" />
      <circle class="dot" cx="200" cy="45" r="4" />
      <path class="l-accent" d="M125 150 L180 90" />
      <path class="l-accent" d="M125 150 L215 180" />
      <path class="l-accent" d="M125 150 L245 120" />
      <circle class="dot-accent" cx="180" cy="90" r="5" />
      <circle class="dot-accent" cx="215" cy="180" r="5" />
      <circle class="dot-accent" cx="245" cy="120" r="5" />
      <circle class="dot-accent" cx="125" cy="150" r="7" />
      <text class="t-xs t-accent" x="125" y="170">çapa</text>

      <rect class="n" x="400" y="28" width="300" height="56" rx="6" />
      <text class="t-sm t-b" x="550" y="46">1. Tepe noktalarını seç</text>
      <text class="t-xs t-muted" x="550" y="66">gürültüye dayanıklı, seyrek bir harita</text>
      <rect class="n-accent" x="400" y="100" width="300" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="550" y="118">2. Çiftlerden özet üret</text>
      <text class="t-xs t-mono t-on-accent" x="550" y="138">(frekans 1, frekans 2, Δt) → özet</text>
      <rect class="n-tip" x="400" y="172" width="300" height="72" rx="6" />
      <text class="t-sm t-b t-on-tip" x="550" y="190">3. Veritabanında ara</text>
      <text class="t-xs t-on-tip" x="550" y="210">çok sayıda özet aynı zaman</text>
      <text class="t-xs t-on-tip" x="550" y="226">kaymasıyla eşleşirse: doğru şarkı</text>
    </svg>
  </DiagramFrame>
</template>
