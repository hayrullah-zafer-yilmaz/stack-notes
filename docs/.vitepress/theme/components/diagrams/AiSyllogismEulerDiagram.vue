<template>
  <DiagramFrame caption="Euler daireleri: “Bütün insanlar ölümlüdür”, İnsanlar dairesinin bütünüyle Ölümlüler dairesinin içinde olması demektir. Solda Sokrates insanlar dairesinin içindedir; ölümlüler dışına çıkamaz, sonuç zorunludur. Sağda Karabaş ölümlüdür ama insanlar dairesinin dışında durabilir; ölümlü olmaktan insan olmaya gidilemez.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzd5-title yzd5-desc">
      <title id="yzd5-title">Geçerli ve geçersiz kıyas, Euler daireleriyle</title>
      <desc id="yzd5-desc">İki panel. Her ikisinde büyük bir Ölümlüler dairesinin içinde küçük bir İnsanlar dairesi var. Solda Sokrates noktası İnsanlar dairesinin içindedir ve çıkarım geçerlidir. Sağda Karabaş noktası Ölümlüler dairesinin içinde ama İnsanlar dairesinin dışındadır ve çıkarım geçersizdir.</desc>

      <circle class="n" cx="180" cy="140" r="115" />
      <text class="t-sm t-b" x="180" y="50">Ölümlüler</text>
      <circle class="n-info" cx="180" cy="162" r="62" />
      <text class="t-sm t-on-info" x="180" y="124">İnsanlar</text>
      <circle class="dot-accent" cx="180" cy="172" r="6" />
      <text class="t-xs t-on-info" x="180" y="192">Sokrates</text>

      <rect class="n-tip" x="40" y="270" width="280" height="46" rx="6" />
      <text class="t-b t-on-tip" x="180" y="286">Geçerli ✓</text>
      <text class="t-xs t-on-tip" x="180" y="304">Sokrates dışarıda kalamaz: sonuç zorunlu</text>

      <circle class="n" cx="540" cy="140" r="115" />
      <text class="t-sm t-b" x="540" y="50">Ölümlüler</text>
      <circle class="n-info" cx="510" cy="168" r="62" />
      <text class="t-sm t-on-info" x="510" y="130">İnsanlar</text>
      <circle class="dot-accent" cx="610" cy="104" r="6" />
      <text class="t-xs" x="610" y="124">Karabaş</text>

      <rect class="n-danger" x="400" y="270" width="280" height="46" rx="6" />
      <text class="t-b t-on-danger" x="540" y="286">Geçersiz ✗</text>
      <text class="t-xs t-on-danger" x="540" y="304">Karabaş ölümlü ama insan olmayabilir</text>
    </svg>
  </DiagramFrame>
</template>
