<template>
  <DiagramFrame caption="Örnek metnin 200 karakter sınırıyla özyinelemeli bölünmesi. Metin önce boş satırlardan beş bölüme ayrıldı; dördü sınırın altında kaldı ve doğrudan parça oldu. 233 karakterlik Hastalık izni bölümü satır sonundan bölündü; başlık satırı tek başına bir parça oldu. 216 karakterlik gövde sözcüklerden bölünüp yeniden birleştirildi ve 192 karakterlik bir parça ile 24 karakterlik bir kuyruk bıraktı.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="r05g-title r05g-desc">
      <title id="r05g-title">Örnek metnin özyinelemeli bölünme ağacı</title>
      <desc id="r05g-desc">En üstte 712 karakterlik örnek metin. Altında boş satırla bölünen beş bölüm: başlık 28, Yıllık izin 176, Yarım gün 68, Hastalık izni 233 ve Uzaktan çalışma 198 karakter. Hastalık izni sınırı aştığı için turuncu; altında satır sonuyla bölünen başlık satırı 16 ve gövde 216 karakter. Gövde de turuncu; altında sözcüklerle bölünen 192 karakterlik parça ve 24 karakterlik kuyruk. Yeşil kutular parçaları, turuncu kutular yeniden bölünen bölümleri gösterir.</desc>

      <rect class="n-strong" x="290" y="10" width="140" height="38" rx="6" />
      <text class="t-sm t-b" x="360" y="23">Örnek metin</text>
      <text class="t-xs" x="360" y="38">712 karakter</text>

      <path class="l l-thin" d="M360 48 L80 84 M360 48 L220 84 M360 48 L360 84 M360 48 L500 84 M360 48 L640 84" />
      <text class="t-xs t-muted t-start" x="20" y="64">1. "\n\n" ile böl</text>

      <rect class="n-tip" x="20" y="84" width="120" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="80" y="97">Başlık</text>
      <text class="t-xs t-on-tip" x="80" y="113">28 → parça 0</text>
      <rect class="n-tip" x="160" y="84" width="120" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="220" y="97">Yıllık izin</text>
      <text class="t-xs t-on-tip" x="220" y="113">176 → parça 1</text>
      <rect class="n-tip" x="300" y="84" width="120" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="360" y="97">Yarım gün</text>
      <text class="t-xs t-on-tip" x="360" y="113">68 → parça 2</text>
      <rect class="n-warn" x="440" y="84" width="120" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="500" y="97">Hastalık izni</text>
      <text class="t-xs t-on-warn" x="500" y="113">233 &gt; 200</text>
      <rect class="n-tip" x="580" y="84" width="120" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="640" y="97">Uzaktan çalışma</text>
      <text class="t-xs t-on-tip" x="640" y="113">198 → parça 6</text>

      <path class="l l-thin" d="M500 124 L455 156 M500 124 L585 156" />
      <text class="t-xs t-muted t-start" x="20" y="144">2. "\n" ile böl (yalnız sınırı aşan bölüm)</text>

      <rect class="n-tip" x="400" y="156" width="110" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="455" y="169">Başlık satırı</text>
      <text class="t-xs t-on-tip" x="455" y="185">16 → parça 3</text>
      <rect class="n-warn" x="530" y="156" width="110" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="585" y="169">Gövde</text>
      <text class="t-xs t-on-warn" x="585" y="185">216 &gt; 200</text>

      <path class="l l-thin" d="M585 196 L525 228 M585 196 L650 228" />
      <text class="t-xs t-muted t-start" x="20" y="216">3. " " ile böl, sözcükleri 200'e kadar birleştir</text>

      <rect class="n-tip" x="470" y="228" width="110" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="525" y="241">Sözcükler</text>
      <text class="t-xs t-on-tip" x="525" y="257">192 → parça 4</text>
      <rect class="n-tip" x="600" y="228" width="100" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="650" y="241">Kuyruk</text>
      <text class="t-xs t-on-tip" x="650" y="257">24 → parça 5</text>

      <rect class="n-tip" x="20" y="284" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="40" y="291">parça (sınırın altında)</text>
      <rect class="n-warn" x="200" y="284" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="220" y="291">sınırı aştı, bir sonraki ayraçla yeniden bölündü</text>
    </svg>
  </DiagramFrame>
</template>
