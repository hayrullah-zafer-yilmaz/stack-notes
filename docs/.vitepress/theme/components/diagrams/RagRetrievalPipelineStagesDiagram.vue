<template>
  <DiagramFrame caption="Getirme hattının adımları. Soru işlenir, iki ayrı aramaya (anahtar sözcük ve vektör) gönderilir; yetki ve üst veri filtreleri aramanın içinde uygulanır. Sonuçlar RRF ile birleştirilip tekilleştirilir, yeniden sıralayıcı adayları yeniden puanlar ve en iyi birkaç parça bağlama gider. Sayılar Anthropic'in Eylül 2024 yazısındaki denemeden alınmış bir örnektir: önce 150 aday getirildi, yeniden sıralamadan sonra 20 parça modele verildi.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r01g-title r01g-desc">
      <title id="r01g-title">Sorgudan sıralı parçalara: getirme hattının adımları</title>
      <desc id="r01g-desc">Soldan sağa: soru, sorgu işleme, iki paralel arama kutusu (anahtar sözcük ve vektör araması, ikisi de filtreli), birleştirme, yeniden sıralama ve bağlam. Birleştirmenin altında yaklaşık 150 aday, yeniden sıralamanın altında 20 parça yazar. Altta iki çizgi hedefleri gösterir: aramadan birleştirmeye kadar duyarlılık, yeniden sıralama ve bağlamda kesinlik.</desc>
      <defs>
        <marker id="r01g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="105" width="60" height="50" rx="8" />
      <text class="t-sm t-b" x="40" y="130">Soru</text>
      <path class="l" d="M70 130 H86" marker-end="url(#r01g-ah)" />

      <rect class="n-info" x="90" y="105" width="106" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="143" y="123">Sorgu işleme</text>
      <text class="t-xs t-on-info" x="143" y="141">temizle, dönüştür</text>

      <path class="l" d="M196 130 H210 V85 H222" marker-end="url(#r01g-ah)" />
      <path class="l" d="M196 130 H210 V175 H222" marker-end="url(#r01g-ah)" />

      <rect class="n-info" x="226" y="60" width="124" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="288" y="78">Anahtar sözcük</text>
      <text class="t-xs t-on-info" x="288" y="96">BM25 + filtre</text>

      <rect class="n-info" x="226" y="150" width="124" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="288" y="168">Vektör araması</text>
      <text class="t-xs t-on-info" x="288" y="186">ANN + filtre</text>

      <path class="l" d="M350 85 H364 V130 H376" marker-end="url(#r01g-ah)" />
      <path class="l" d="M350 175 H364 V130" />

      <rect class="n" x="380" y="105" width="104" height="50" rx="8" />
      <text class="t-sm t-b" x="432" y="123">Birleştirme</text>
      <text class="t-xs t-muted" x="432" y="141">RRF, tekilleştir</text>
      <text class="t-xs t-b" x="432" y="172">~150 aday</text>

      <path class="l" d="M484 130 H500" marker-end="url(#r01g-ah)" />

      <rect class="n-accent" x="504" y="105" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="564" y="123">Yeniden sıralama</text>
      <text class="t-xs t-on-accent" x="564" y="141">daha doğru model</text>
      <text class="t-xs t-b" x="564" y="172">20 parça</text>

      <path class="l" d="M624 130 H636" marker-end="url(#r01g-ah)" />

      <rect class="n-tip" x="640" y="105" width="72" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="676" y="123">Bağlam</text>
      <text class="t-xs t-on-tip" x="676" y="141">prompt'a</text>

      <path class="l-info" d="M226 225 H484" />
      <text class="t-xs t-b t-info" x="355" y="242">hedef: duyarlılık, ilgili parçayı kaçırmamak</text>
      <path class="l-accent" d="M504 225 H712" />
      <text class="t-xs t-b t-accent" x="608" y="242">hedef: tepede kesinlik</text>
    </svg>
  </DiagramFrame>
</template>
