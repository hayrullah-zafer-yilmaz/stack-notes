<template>
  <DiagramFrame caption="Yapılandırılmış bir prompt, her biri tek bir iş yapan bölümlerden oluşur. Talimat bölümleri modele ne yapacağını söyler. Girdi bölümü ise işlenecek veridir ve talimat gibi okunmamalıdır. Çıktı biçimi bölümü, cevabı okuyacak programla yapılan sözleşmedir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="pee1-title pee1-desc">
      <title id="pee1-title">Yapılandırılmış prompt'un bölümleri ve işleri</title>
      <desc id="pee1-desc">Solda alt alta altı bölüm vardır: Rol, Görev, Kurallar, Bağlam, Girdi ve Çıktı biçimi. Her bölümden sağa bir çizgi çıkar ve o bölümün işini anlatan kutuya bağlanır. Girdi bölümü veri olduğu için ayrı renktedir, çıktı biçimi bölümü de ayrı renkte bir sözleşme olarak gösterilir.</desc>

      <text class="t-lg" x="190" y="26">Prompt</text>
      <text class="t-lg" x="540" y="26">Bölümün tek işi</text>

      <rect class="n" x="40" y="44" width="300" height="40" rx="6" />
      <text class="t-b t-mono" x="190" y="64">### Rol</text>
      <rect class="n" x="40" y="92" width="300" height="40" rx="6" />
      <text class="t-b t-mono" x="190" y="112">### Görev</text>
      <rect class="n" x="40" y="140" width="300" height="40" rx="6" />
      <text class="t-b t-mono" x="190" y="160">### Kurallar</text>
      <rect class="n" x="40" y="188" width="300" height="40" rx="6" />
      <text class="t-b t-mono" x="190" y="208">### Bağlam</text>
      <rect class="n-warn" x="40" y="236" width="300" height="40" rx="6" />
      <text class="t-b t-mono t-on-warn" x="190" y="256">### Girdi</text>
      <rect class="n-tip" x="40" y="284" width="300" height="40" rx="6" />
      <text class="t-b t-mono t-on-tip" x="190" y="304">### Çıktı biçimi</text>

      <path class="l l-thin" d="M340 64 H400" />
      <path class="l l-thin" d="M340 112 H400" />
      <path class="l l-thin" d="M340 160 H400" />
      <path class="l l-thin" d="M340 208 H400" />
      <path class="l l-thin" d="M340 256 H400" />
      <path class="l l-thin" d="M340 304 H400" />

      <rect class="n-plain" x="400" y="44" width="280" height="40" rx="6" />
      <text class="t-sm" x="540" y="64">kimin gözünden ve hangi tonda</text>
      <rect class="n-plain" x="400" y="92" width="280" height="40" rx="6" />
      <text class="t-sm" x="540" y="112">ne yapılacak, tek cümleyle</text>
      <rect class="n-plain" x="400" y="140" width="280" height="40" rx="6" />
      <text class="t-sm" x="540" y="160">sınırlar, yasaklar, kenar durumlar</text>
      <rect class="n-plain" x="400" y="188" width="280" height="40" rx="6" />
      <text class="t-sm" x="540" y="208">modelin bilmesi gereken arka plan</text>
      <rect class="n-warn" x="400" y="236" width="280" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="540" y="256">işlenecek veri, talimat değil</text>
      <rect class="n-tip" x="400" y="284" width="280" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="540" y="304">cevabın şekli, programla sözleşme</text>
    </svg>
  </DiagramFrame>
</template>
