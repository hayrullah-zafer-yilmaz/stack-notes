<template>
  <DiagramFrame caption="İki listenin RRF ile birleştirilmesi (k = 60); listeler sayfadaki koddan gelir. Puanların ölçekleri çok farklıdır (BM25'te 3 ile 12 arası, kosinüste 0,70 ile 0,83 arası), RRF ise yalnızca sıralara bakar. b2 iki listede de üst sıralarda olduğu için birinci olur. b7 BM25'te birinci olsa da vektör listesinde dördüncüdür, b4 ise iki listede de ilk beştedir; ikisi b5'in önüne geçer.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf9-title vcf9-desc">
      <title id="vcf9-title">BM25 ve vektör listelerinin RRF ile birleştirilmesi</title>
      <desc id="vcf9-desc">Solda BM25 listesi: b7, b2, b5, b9, b4. Ortada vektör listesi: b2, b4, b8, b7, b1. Sağda RRF ile birleşmiş liste: b2, b7, b4, b5, b8. Her iki listede geçen b2, b7 ve b4 renkle işaretlenmiştir. Altta b2'nin puan hesabı yazar: 1 bölü 62 artı 1 bölü 61 eşittir 0,0325.</desc>
      <defs>
        <marker id="vcf9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="110" y="20">BM25 listesi</text>
      <text class="t-sm t-b" x="330" y="20">Vektör listesi</text>
      <text class="t-sm t-b" x="590" y="20">RRF sonucu</text>

      <text class="t-xs t-muted t-end" x="34" y="52">1.</text>
      <text class="t-xs t-muted t-end" x="34" y="90">2.</text>
      <text class="t-xs t-muted t-end" x="34" y="128">3.</text>
      <text class="t-xs t-muted t-end" x="34" y="166">4.</text>
      <text class="t-xs t-muted t-end" x="34" y="204">5.</text>

      <rect class="n-info" x="40" y="36" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-info" x="110" y="52">b7   12,4</text>
      <rect class="n-accent" x="40" y="74" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="110" y="90">b2   9,8</text>
      <rect class="n" x="40" y="112" width="140" height="32" rx="4" />
      <text class="t-sm t-mono" x="110" y="128">b5   7,1</text>
      <rect class="n" x="40" y="150" width="140" height="32" rx="4" />
      <text class="t-sm t-mono" x="110" y="166">b9   6,9</text>
      <rect class="n-tip" x="40" y="188" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="110" y="204">b4   3,2</text>

      <rect class="n-accent" x="260" y="36" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="330" y="52">b2   0,83</text>
      <rect class="n-tip" x="260" y="74" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="330" y="90">b4   0,81</text>
      <rect class="n" x="260" y="112" width="140" height="32" rx="4" />
      <text class="t-sm t-mono" x="330" y="128">b8   0,79</text>
      <rect class="n-info" x="260" y="150" width="140" height="32" rx="4" />
      <text class="t-sm t-mono t-on-info" x="330" y="166">b7   0,74</text>
      <rect class="n" x="260" y="188" width="140" height="32" rx="4" />
      <text class="t-sm t-mono" x="330" y="204">b1   0,70</text>

      <path class="l" d="M420 128 H486" marker-end="url(#vcf9-ah)" />
      <text class="t-xs t-muted" x="453" y="114">1 / (60 + sıra)</text>
      <text class="t-xs t-muted" x="453" y="144">topla</text>

      <rect class="n-accent" x="500" y="36" width="180" height="32" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="590" y="52">b2   0,0325</text>
      <rect class="n-info" x="500" y="74" width="180" height="32" rx="4" />
      <text class="t-sm t-mono t-on-info" x="590" y="90">b7   0,0320</text>
      <rect class="n-tip" x="500" y="112" width="180" height="32" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="590" y="128">b4   0,0315</text>
      <rect class="n" x="500" y="150" width="180" height="32" rx="4" />
      <text class="t-sm t-mono" x="590" y="166">b5   0,0159</text>
      <rect class="n" x="500" y="188" width="180" height="32" rx="4" />
      <text class="t-sm t-mono" x="590" y="204">b8   0,0159</text>

      <rect class="n-strong" x="40" y="242" width="640" height="44" rx="6" />
      <text class="t-sm t-mono" x="360" y="257">b2 = 1/(60+2) + 1/(60+1) = 0,0161 + 0,0164 = 0,0325</text>
      <text class="t-sm t-mono" x="360" y="275">b5 = 1/(60+3) = 0,0159  (yalnızca bir listede)</text>
    </svg>
  </DiagramFrame>
</template>
