<template>
  <DiagramFrame caption="Matryoshka temsil öğrenmesinde model, vektörün ön eklerini de ayrı ayrı eğitir. En önemli bilgi başa toplanır ve ilk 256, 512 ya da 1.024 sayı kendi başına kullanılabilir bir vektör olur. Sıradan bir modelde bilgi bütün boyutlara dağılmıştır; ilk 256 sayıyı almak, vektörün rastgele bir parçasını almak demektir. Her iki durumda da kısaltılan vektör yeniden normalleştirilmelidir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcb11-title vcb11-desc">
      <title id="vcb11-title">İç içe ön ekler: Matryoshka vektörü ve sıradan vektör</title>
      <desc id="vcb11-desc">Üstte 32 hücreli bir şerit, 2.048 boyutlu bir vektörü temsil eder; her hücre 64 sayıdır. İlk dört hücre en koyu, sonraki dört hücre daha açık, sonraki sekiz hücre daha da açık, geri kalanı düz renktedir. Altında iç içe dört köşeli parantez ilk 256, ilk 512, ilk 1.024 ve tam 2.048 sayıyı gösterir. Altta yine 32 hücreli ama hepsi aynı renkte bir şerit sıradan bir modeli temsil eder.</desc>

      <text class="t-sm t-b t-start" x="40" y="36">MRL ile eğitilmiş model: bilgi başta yoğun</text>
      <rect class="n-accent" x="40" y="52" width="20" height="30" />
      <rect class="n-accent" x="60" y="52" width="20" height="30" />
      <rect class="n-accent" x="80" y="52" width="20" height="30" />
      <rect class="n-accent" x="100" y="52" width="20" height="30" />
      <rect class="n-info" x="120" y="52" width="20" height="30" />
      <rect class="n-info" x="140" y="52" width="20" height="30" />
      <rect class="n-info" x="160" y="52" width="20" height="30" />
      <rect class="n-info" x="180" y="52" width="20" height="30" />
      <rect class="n-tip" x="200" y="52" width="20" height="30" />
      <rect class="n-tip" x="220" y="52" width="20" height="30" />
      <rect class="n-tip" x="240" y="52" width="20" height="30" />
      <rect class="n-tip" x="260" y="52" width="20" height="30" />
      <rect class="n-tip" x="280" y="52" width="20" height="30" />
      <rect class="n-tip" x="300" y="52" width="20" height="30" />
      <rect class="n-tip" x="320" y="52" width="20" height="30" />
      <rect class="n-tip" x="340" y="52" width="20" height="30" />
      <rect class="n" x="360" y="52" width="20" height="30" />
      <rect class="n" x="380" y="52" width="20" height="30" />
      <rect class="n" x="400" y="52" width="20" height="30" />
      <rect class="n" x="420" y="52" width="20" height="30" />
      <rect class="n" x="440" y="52" width="20" height="30" />
      <rect class="n" x="460" y="52" width="20" height="30" />
      <rect class="n" x="480" y="52" width="20" height="30" />
      <rect class="n" x="500" y="52" width="20" height="30" />
      <rect class="n" x="520" y="52" width="20" height="30" />
      <rect class="n" x="540" y="52" width="20" height="30" />
      <rect class="n" x="560" y="52" width="20" height="30" />
      <rect class="n" x="580" y="52" width="20" height="30" />
      <rect class="n" x="600" y="52" width="20" height="30" />
      <rect class="n" x="620" y="52" width="20" height="30" />
      <rect class="n" x="640" y="52" width="20" height="30" />
      <rect class="n" x="660" y="52" width="20" height="30" />
      <path class="l l-thin" d="M40 92 V98 H120 V92" />
      <text class="t-xs t-start" x="128" y="98">ilk 256</text>
      <path class="l l-thin" d="M40 114 V120 H200 V114" />
      <text class="t-xs t-start" x="208" y="120">ilk 512</text>
      <path class="l l-thin" d="M40 136 V142 H360 V136" />
      <text class="t-xs t-start" x="368" y="142">ilk 1.024</text>
      <path class="l l-thin" d="M40 158 V164 H680 V158" />
      <text class="t-xs t-end" x="680" y="178">2.048, tam vektör</text>

      <text class="t-sm t-b t-start" x="40" y="202">Sıradan model: bilgi her yere dağılmış</text>
      <rect class="n" x="40" y="218" width="20" height="30" />
      <rect class="n" x="60" y="218" width="20" height="30" />
      <rect class="n" x="80" y="218" width="20" height="30" />
      <rect class="n" x="100" y="218" width="20" height="30" />
      <rect class="n" x="120" y="218" width="20" height="30" />
      <rect class="n" x="140" y="218" width="20" height="30" />
      <rect class="n" x="160" y="218" width="20" height="30" />
      <rect class="n" x="180" y="218" width="20" height="30" />
      <rect class="n" x="200" y="218" width="20" height="30" />
      <rect class="n" x="220" y="218" width="20" height="30" />
      <rect class="n" x="240" y="218" width="20" height="30" />
      <rect class="n" x="260" y="218" width="20" height="30" />
      <rect class="n" x="280" y="218" width="20" height="30" />
      <rect class="n" x="300" y="218" width="20" height="30" />
      <rect class="n" x="320" y="218" width="20" height="30" />
      <rect class="n" x="340" y="218" width="20" height="30" />
      <rect class="n" x="360" y="218" width="20" height="30" />
      <rect class="n" x="380" y="218" width="20" height="30" />
      <rect class="n" x="400" y="218" width="20" height="30" />
      <rect class="n" x="420" y="218" width="20" height="30" />
      <rect class="n" x="440" y="218" width="20" height="30" />
      <rect class="n" x="460" y="218" width="20" height="30" />
      <rect class="n" x="480" y="218" width="20" height="30" />
      <rect class="n" x="500" y="218" width="20" height="30" />
      <rect class="n" x="520" y="218" width="20" height="30" />
      <rect class="n" x="540" y="218" width="20" height="30" />
      <rect class="n" x="560" y="218" width="20" height="30" />
      <rect class="n" x="580" y="218" width="20" height="30" />
      <rect class="n" x="600" y="218" width="20" height="30" />
      <rect class="n" x="620" y="218" width="20" height="30" />
      <rect class="n" x="640" y="218" width="20" height="30" />
      <rect class="n" x="660" y="218" width="20" height="30" />
      <path class="l-warn" d="M40 254 V260 H120 V254" />
      <text class="t-xs t-warn t-start" x="128" y="262">ilk 256 sayı: vektörün rastgele bir parçası</text>
    </svg>
  </DiagramFrame>
</template>
