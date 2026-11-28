<template>
  <DiagramFrame caption="İki katmanlı bir yönlendirici. Gelen istek önce ucuz ve öngörülebilir kurallardan geçer. Hiçbir kural eşleşmezse küçük bir model isteği sınıflandırır ve bir güven bilgisi verir. Her etiket kendi prompt'una, araçlarına ve modeline gider. Sınıflandırıcı emin değilse istek güçlü bir modele ya da bir insana bırakılır.">
    <svg viewBox="0 0 720 326" role="img" aria-labelledby="pef10-title pef10-desc">
      <title id="pef10-title">Kural ve küçük modelle prompt yönlendirme</title>
      <desc id="pef10-desc">Solda istek kutusu önce kurallar kutusuna gider. Kural eşleşmezse aşağıdaki küçük model kutusuna iner. İki kutudan çıkan oklar dikey bir hatta birleşir ve sağdaki beş hedefe dağılır: iade prompt'u, teknik prompt'u, kargo prompt'u, genel prompt'u ve emin olunmayan durumlar için güçlü model ya da insan.</desc>
      <defs>
        <marker id="pef10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="132" width="100" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="70" y="157">İstek</text>

      <rect class="n-strong" x="150" y="132" width="140" height="50" rx="6" />
      <text class="t-sm t-b" x="220" y="150">1. Kurallar</text>
      <text class="t-xs t-muted" x="220" y="168">anahtar sözcük</text>

      <rect class="n-strong" x="150" y="232" width="140" height="50" rx="6" />
      <text class="t-sm t-b" x="220" y="250">2. Küçük model</text>
      <text class="t-xs t-muted" x="220" y="268">etiket ve güven</text>

      <path class="l" d="M120 157 H148" marker-end="url(#pef10-ah)" />
      <path class="l" d="M220 182 V230" marker-end="url(#pef10-ah)" />
      <text class="t-xs t-muted t-start" x="228" y="206">eşleşme yok</text>

      <path class="l" d="M290 157 H340" />
      <path class="l" d="M290 257 H340" />
      <path class="l" d="M340 42 V290" />
      <path class="l" d="M340 42 H378" marker-end="url(#pef10-ah)" />
      <path class="l" d="M340 104 H378" marker-end="url(#pef10-ah)" />
      <path class="l" d="M340 166 H378" marker-end="url(#pef10-ah)" />
      <path class="l" d="M340 228 H378" marker-end="url(#pef10-ah)" />
      <path class="l" d="M340 290 H378" marker-end="url(#pef10-ah)" />

      <rect class="n-accent" x="380" y="20" width="320" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="540" y="35">İade prompt'u</text>
      <text class="t-xs t-on-accent" x="540" y="53">iade politikası bağlamıyla</text>

      <rect class="n-accent" x="380" y="82" width="320" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="540" y="97">Teknik prompt'u</text>
      <text class="t-xs t-on-accent" x="540" y="115">araç: hata kaydı arama</text>

      <rect class="n-accent" x="380" y="144" width="320" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="540" y="159">Kargo prompt'u</text>
      <text class="t-xs t-on-accent" x="540" y="177">araç: gönderi takibi</text>

      <rect class="n" x="380" y="206" width="320" height="44" rx="6" />
      <text class="t-sm t-b" x="540" y="221">Genel prompt'u</text>
      <text class="t-xs t-muted" x="540" y="239">küçük ve ucuz model</text>

      <rect class="n-warn" x="380" y="268" width="320" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="540" y="283">Emin değil</text>
      <text class="t-xs t-on-warn" x="540" y="301">güçlü model ya da insan</text>
    </svg>
  </DiagramFrame>
</template>
