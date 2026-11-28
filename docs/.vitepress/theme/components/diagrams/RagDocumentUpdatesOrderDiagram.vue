<template>
  <DiagramFrame caption="Kaynakta önce v3, sonra v4 yayımlandı; kuyruk ise v4'ü önce, v3'ü sonra teslim etti. Son geleni yazan bir indeksleyici indeksi v3'e, yani eski içeriğe geri götürür ve bir sonraki değişikliğe kadar orada bırakır. Belgenin indeksteki sürümünü saklayıp yalnızca daha yeni sürümü yazan bir indeksleyici gecikmiş v3'ü atlar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r06n-title r06n-desc">
      <title id="r06n-title">Sıra dışı gelen güncelleme olayları</title>
      <desc id="r06n-desc">Üst satırda kaynakta yayımlanma sırası: v3, sonra v4. İkinci satırda indeksleyiciye varış sırası: v4, sonra gecikmeli v3; iki ok çaprazlanır. Altta iki sonuç. Solda denetimsiz indeksleyici: indeks v4'ten v3'e geriye gider. Sağda karşılaştırıp yazan indeksleyici: v3, v4'ten eski olduğu için atlanır ve indeks v4'te kalır.</desc>
      <defs>
        <marker id="r06n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-end" x="120" y="34">kaynakta</text>
      <rect class="n-plain" x="140" y="22" width="120" height="24" rx="4" />
      <text class="t-xs" x="200" y="34">v3 yayımlandı</text>
      <rect class="n-plain" x="290" y="22" width="120" height="24" rx="4" />
      <text class="t-xs" x="350" y="34">v4 yayımlandı</text>

      <text class="t-xs t-b t-end" x="120" y="104">indeksleyicide</text>
      <rect class="n-plain" x="380" y="92" width="120" height="24" rx="4" />
      <text class="t-xs" x="440" y="104">v4 geldi</text>
      <rect class="n-warn" x="530" y="92" width="170" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="615" y="104">v3 geldi (gecikmeli)</text>

      <path class="l" d="M200 46 L600 90" marker-end="url(#r06n-ah)" />
      <path class="l" d="M350 46 L430 90" marker-end="url(#r06n-ah)" />
      <text class="t-xs t-muted t-start" x="430" y="62">kuyruk sırayı korumadı</text>

      <path class="l-axis" d="M140 132 H700" />
      <text class="t-xs t-muted t-end" x="700" y="148">zaman →</text>

      <rect class="n-danger" x="20" y="160" width="330" height="62" rx="6" />
      <text class="t-sm t-b t-on-danger" x="185" y="180">son gelen kazanır</text>
      <text class="t-xs t-on-danger" x="185" y="200">indeks: v4 → v3, eski içerik geri döndü</text>
      <rect class="n-tip" x="370" y="160" width="330" height="62" rx="6" />
      <text class="t-sm t-b t-on-tip" x="535" y="180">karşılaştır ve yaz</text>
      <text class="t-xs t-on-tip" x="535" y="200">v3 ≤ v4: atla, indeks v4'te kalır</text>

      <text class="t-xs t-muted" x="360" y="240">belgenin indeksteki sürümü defterde tutulur; yalnızca daha yeni sürüm yazılır</text>
    </svg>
  </DiagramFrame>
</template>
