<template>
  <DiagramFrame caption="Aynı hesap bütçesi (yaklaşık 5,76 × 10²³ FLOP), iki farklı paylaştırma. Gopher (2021) bütçeyi büyük bir modele, Chinchilla (2022) dört kat küçük bir modele ve dört kat fazla veriye harcadı. Chinchilla MMLU testinde %60,0'dan %67,5'e çıktı ve kullanımı da daha ucuzdu. Çubuk uzunlukları her sütunda kendi en büyük değerine göre ölçeklenmiştir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmd6-title lmd6-desc">
      <title id="lmd6-title">Gopher ve Chinchilla: aynı hesap, farklı model ve veri boyutu</title>
      <desc id="lmd6-desc">İki satır ve iki sütun. Gopher satırında parametre çubuğu 280 milyar ile dolu, token çubuğu 300 milyar ile kısadır. Chinchilla satırında parametre çubuğu 70 milyar ile kısa, token çubuğu 1,4 trilyon ile doludur. MMLU sonuçları Gopher için yüzde 60,0, Chinchilla için yüzde 67,5'tir.</desc>

      <text class="t-sm t-b" x="270" y="22">Parametre sayısı</text>
      <text class="t-sm t-b" x="550" y="22">Eğitim token'ı</text>

      <text class="t-b t-start" x="20" y="64">Gopher</text>
      <text class="t-xs t-muted t-start" x="20" y="84">MMLU %60,0</text>
      <rect class="n-info" x="140" y="50" width="260" height="40" rx="4" />
      <text class="t-sm t-b t-on-info t-end" x="390" y="70">280 milyar</text>
      <rect class="n-info" x="420" y="50" width="56" height="40" rx="4" />
      <text class="t-sm t-start" x="484" y="70">300 milyar</text>

      <text class="t-b t-start" x="20" y="134">Chinchilla</text>
      <text class="t-xs t-muted t-start" x="20" y="154">MMLU %67,5</text>
      <rect class="n-tip" x="140" y="120" width="65" height="40" rx="4" />
      <text class="t-sm t-start" x="213" y="140">70 milyar</text>
      <rect class="n-tip" x="420" y="120" width="260" height="40" rx="4" />
      <text class="t-sm t-b t-on-tip t-end" x="670" y="140">1,4 trilyon</text>

      <rect class="n-ghost" x="140" y="186" width="540" height="46" rx="6" />
      <text class="t-xs" x="410" y="201">Kaba hesapla (6 · N · D): Gopher ≈ 5,0 × 10²³, Chinchilla ≈ 5,9 × 10²³ FLOP</text>
      <text class="t-xs t-muted" x="410" y="219">Makalenin ayrıntılı sayımıyla ikisi aynı bütçedir: ≈ 5,76 × 10²³ FLOP</text>
    </svg>
  </DiagramFrame>
</template>
