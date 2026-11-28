<template>
  <DiagramFrame caption="Sayfadaki kodun ikinci turunda uzaktan.md belgesinin bir cümlesi değişti. İçerik kimlikleri sayesinde değişmeyen cümle aynı kimliği korur ve yeniden gömülmez; yalnızca değişen cümlenin eski kaydı silinir ve yeni hali gömülür. Bütün tur 2 gömme çağrısıyla biter; her şeyi baştan yazmak 7 çağrı tutardı.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r06j-title r06j-desc">
      <title id="r06j-title">Parça düzeyinde karşılaştırma</title>
      <desc id="r06j-desc">Solda defterdeki iki eski parça, sağda yeni metnin iki parçası. Birinci satırda eski parça a41134f3, haftada iki gün cümlesidir ve silinir; yeni parça 73f5e537, haftada üç gün cümlesidir ve gömülür. İkinci satırda iki tarafta da aynı kimlik dda991b2 ve aynı cümle vardır; aradaki ok gömme yapılmadığını söyler. Altta toplamlar yazar.</desc>
      <defs>
        <marker id="r06j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="150" y="24">önceki tur (defterde)</text>
      <text class="t-sm t-b" x="570" y="24">bu tur (yeni metin)</text>

      <rect class="n-danger" x="20" y="40" width="260" height="46" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="150" y="55">a41134f3…</text>
      <text class="t-xs t-on-danger" x="150" y="73">Haftada iki gün uzaktan çalışılabilir.</text>
      <rect class="n-warn" x="440" y="40" width="260" height="46" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="570" y="55">73f5e537…</text>
      <text class="t-xs t-on-warn" x="570" y="73">Haftada üç gün uzaktan çalışılabilir.</text>
      <text class="t-xs t-b t-danger" x="360" y="56">← kimlik kayboldu: sil</text>
      <text class="t-xs t-b t-warn" x="360" y="76">yeni kimlik: göm, yaz →</text>

      <rect class="n-tip" x="20" y="110" width="260" height="46" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="150" y="125">dda991b2…</text>
      <text class="t-xs t-on-tip" x="150" y="143">Günler yöneticiyle planlanır.</text>
      <rect class="n-tip" x="440" y="110" width="260" height="46" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="570" y="125">dda991b2…</text>
      <text class="t-xs t-on-tip" x="570" y="143">Günler yöneticiyle planlanır.</text>
      <path class="l-tip" d="M282 140 H438" marker-end="url(#r06j-ah)" />
      <text class="t-xs t-b t-tip" x="360" y="128">aynı kimlik, gömme yok</text>

      <path class="l l-thin l-dash" d="M20 176 H700" />
      <text class="t-xs t-start" x="20" y="198">uzaktan.md: 1 gömme çağrısı (belgenin tamamı 2 parça)</text>
      <text class="t-xs t-b t-start" x="20" y="222">2. turun toplamı: 2 gömme çağrısı; 7 parçayı baştan yazmak 7 çağrı tutardı</text>
    </svg>
  </DiagramFrame>
</template>
