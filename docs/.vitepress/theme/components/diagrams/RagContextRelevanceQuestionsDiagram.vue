<template>
  <DiagramFrame caption="Aynı getirilen bağlama üç farklı soru sorulabilir. Bağlam ilgisi gürültüyü, bağlam kesinliği sırayı, bağlam duyarlılığı ya da yeterliliği ise eksik bilgiyi yakalar. Yalnızca ilk ikisi referans olmadan hesaplanabilir; üçüncüsü bir referans cevap ya da cevabın gerektirdiği bilgiyi bilen bir hakem ister.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r13k-title r13k-desc">
      <title id="r13k-title">Bağlam ilgisi, bağlam kesinliği ve bağlam yeterliliği</title>
      <desc id="r13k-desc">Üç sütun. Bağlam ilgisi: parçalar soruyla ilgili mi; referans gerekmez; gürültüyü yakalar, eksik bilgiyi kaçırır. Bağlam kesinliği: ilgili parçalar üstte mi; referans ya da cevap gerekir; sırayı yakalar. Bağlam duyarlılığı ve yeterliliği: cevap için gereken her şey bağlamda mı; referans ya da güçlü bir hakem gerekir; eksik bilgiyi yakalar.</desc>

      <rect class="n-info" x="20" y="20" width="220" height="64" rx="8" />
      <text class="t-sm t-b t-on-info" x="130" y="42">Bağlam ilgisi</text>
      <text class="t-xs t-on-info" x="130" y="64">parçalar soruyla ilgili mi?</text>

      <rect class="n-info" x="250" y="20" width="220" height="64" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="42">Bağlam kesinliği</text>
      <text class="t-xs t-on-info" x="360" y="64">ilgili parçalar üstte mi?</text>

      <rect class="n-warn" x="480" y="20" width="220" height="64" rx="8" />
      <text class="t-sm t-b t-on-warn" x="590" y="42">Duyarlılık, yeterlilik</text>
      <text class="t-xs t-on-warn" x="590" y="64">gereken her şey var mı?</text>

      <text class="t-xs t-b t-muted t-start" x="30" y="110">gerekenler</text>
      <text class="t-xs t-start" x="30" y="128">soru, bağlam, hakem</text>
      <text class="t-xs t-b t-muted t-start" x="260" y="110">gerekenler</text>
      <text class="t-xs t-start" x="260" y="128">soru, sıralı bağlam ve</text>
      <text class="t-xs t-start" x="260" y="144">referans ya da cevap</text>
      <text class="t-xs t-b t-muted t-start" x="490" y="110">gerekenler</text>
      <text class="t-xs t-start" x="490" y="128">referans cevap ya da</text>
      <text class="t-xs t-start" x="490" y="144">yeterliliği soran bir hakem</text>

      <text class="t-xs t-b t-tip t-start" x="30" y="176">yakalar</text>
      <text class="t-xs t-start" x="30" y="194">konu dışı parçalar, gürültü</text>
      <text class="t-xs t-b t-tip t-start" x="260" y="176">yakalar</text>
      <text class="t-xs t-start" x="260" y="194">ilgili parçanın geride kalması</text>
      <text class="t-xs t-b t-tip t-start" x="490" y="176">yakalar</text>
      <text class="t-xs t-start" x="490" y="194">eksik bilgi, cevapsız bağlam</text>

      <text class="t-xs t-b t-danger t-start" x="30" y="226">kaçırır</text>
      <text class="t-xs t-start" x="30" y="244">bağlamda cevabın olmaması</text>
      <text class="t-xs t-b t-danger t-start" x="260" y="226">kaçırır</text>
      <text class="t-xs t-start" x="260" y="244">listede hiç olmayan parça</text>
      <text class="t-xs t-b t-danger t-start" x="490" y="226">kaçırır</text>
      <text class="t-xs t-start" x="490" y="244">bağlamdaki gürültü payı</text>
    </svg>
  </DiagramFrame>
</template>
