<template>
  <DiagramFrame caption="Aynı belge üç yoldan bölünür. Sabit boyutlu parçalar sınırları anlama bakmadan çizer ve bir ifadeyi ikiye ayırabilir. Örtüşmeli parçalar, her parçanın başında bir öncekinin sonunu tekrar ederek bu kaybı azaltır. Yapıya göre parçalar başlıkları izler; her parça tek bir konuyu taşır ve başlık yolunu üst veri olarak saklar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca22-title vca22-desc">
      <title id="vca22-title">Üç parçalama yolu</title>
      <desc id="vca22-desc">Üç satır. Birinci satırda sabit boyutlu parçalama: eşit genişlikte üç kutu; ikinci ile üçüncü kutunun sınırında kargo ve ücreti sözcükleri ayrılmış ve sınır kırmızı işaretli. İkinci satırda örtüşmeli parçalama: üst üste binen dört kutu, örtüşen kısımlar taralı. Üçüncü satırda yapıya göre parçalama: Kargo, İade ve Ödeme başlıklı, farklı genişlikte üç kutu.</desc>

      <text class="t-sm t-b t-start" x="20" y="24">1. Sabit boyut</text>
      <rect class="n-info" x="20" y="36" width="220" height="40" rx="4" />
      <text class="t-xs t-on-info" x="130" y="56">8 sözcük</text>
      <rect class="n-info" x="244" y="36" width="220" height="40" rx="4" />
      <text class="t-xs t-on-info" x="354" y="56">8 sözcük … Kargo</text>
      <rect class="n-info" x="468" y="36" width="232" height="40" rx="4" />
      <text class="t-xs t-on-info" x="584" y="56">ücreti … karşılanır.</text>
      <path class="l-danger" d="M466 30 V82" />
      <text class="t-xs t-danger" x="466" y="92">"kargo ücreti" bölündü</text>

      <text class="t-sm t-b t-start" x="20" y="120">2. Sabit boyut + örtüşme</text>
      <rect class="n-tip" x="20" y="132" width="230" height="40" rx="4" />
      <rect class="n-tip" x="170" y="140" width="230" height="40" rx="4" />
      <rect class="n-tip" x="320" y="148" width="230" height="40" rx="4" />
      <rect class="n-tip" x="470" y="156" width="230" height="40" rx="4" />
      <text class="t-xs t-on-tip" x="95" y="152">parça 1</text>
      <text class="t-xs t-on-tip" x="285" y="162">parça 2</text>
      <text class="t-xs t-on-tip" x="435" y="170">parça 3</text>
      <text class="t-xs t-on-tip" x="620" y="178">parça 4</text>
      <text class="t-xs t-muted t-start" x="20" y="212">her parça bir öncekinin son 3 sözcüğüyle başlar: daha çok parça, daha az kayıp</text>

      <text class="t-sm t-b t-start" x="20" y="240">3. Yapıya göre (başlıklar)</text>
      <rect class="n-accent" x="20" y="252" width="270" height="36" rx="4" />
      <text class="t-xs t-on-accent" x="155" y="270">Yardım merkezi &gt; Kargo</text>
      <rect class="n-accent" x="294" y="252" width="230" height="36" rx="4" />
      <text class="t-xs t-on-accent" x="409" y="270">Yardım merkezi &gt; İade</text>
      <rect class="n-accent" x="528" y="252" width="172" height="36" rx="4" />
      <text class="t-xs t-on-accent" x="614" y="270">… &gt; Ödeme</text>
    </svg>
  </DiagramFrame>
</template>
