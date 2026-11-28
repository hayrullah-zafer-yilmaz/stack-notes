<template>
  <DiagramFrame caption="Dört kısa belgeden kurulmuş bir ters indeksin bir parçası; içerik sayfadaki koddan gelir. Her terimin yanında, o terimi içeren belgelerin listesi (kayıt listesi) ve köşeli parantezde terimin belgedeki konumları durur. 'kargo ücreti' sorgusu için yalnızca iki listeye bakılır: kesişimleri 3 ve 4 numaralı belgelerdir. Konumlar ardışık olduğu için iki belge ifade sorgusunu da karşılar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf6-title vcf6-desc">
      <title id="vcf6-title">Konumlu ters indeks ve iki listenin kesişimi</title>
      <desc id="vcf6-desc">Solda dört belge kutusu var. Sağda dört terim satırı var: kargo terimi 1, 2, 3 ve 4 numaralı belgelerde; sipariş 1, 2 ve 4'te; ücret 3 ve 4'te; iade yalnızca 3'te geçer. Kargo ve ücret satırları vurgulanmıştır ve altta kesişimlerinin 3 ve 4 olduğu yazar.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">Belgeler</text>
      <rect class="n" x="20" y="34" width="250" height="44" rx="5" />
      <text class="t-xs t-b t-start" x="30" y="48">1</text>
      <text class="t-xs t-start" x="44" y="48">Kargo takibi için sipariş</text>
      <text class="t-xs t-start" x="44" y="64">numaranızı girin.</text>
      <rect class="n" x="20" y="86" width="250" height="44" rx="5" />
      <text class="t-xs t-b t-start" x="30" y="100">2</text>
      <text class="t-xs t-start" x="44" y="100">Siparişiniz kargoya verildiğinde</text>
      <text class="t-xs t-start" x="44" y="116">size e-posta göndeririz.</text>
      <rect class="n-accent" x="20" y="138" width="250" height="44" rx="5" />
      <text class="t-xs t-b t-start t-on-accent" x="30" y="152">3</text>
      <text class="t-xs t-start t-on-accent" x="44" y="152">İade kargo ücreti bizden. İade için</text>
      <text class="t-xs t-start t-on-accent" x="44" y="168">ürünü kargoyla gönderin.</text>
      <rect class="n-accent" x="20" y="190" width="250" height="44" rx="5" />
      <text class="t-xs t-b t-start t-on-accent" x="30" y="204">4</text>
      <text class="t-xs t-start t-on-accent" x="44" y="204">Kargo ücreti sipariş tutarına</text>
      <text class="t-xs t-start t-on-accent" x="44" y="220">göre hesaplanır.</text>

      <text class="t-sm t-b t-start" x="300" y="20">Terim</text>
      <text class="t-sm t-b t-start" x="420" y="20">Kayıt listesi: belge [konumlar]</text>

      <rect class="n-info" x="300" y="34" width="100" height="36" rx="5" />
      <text class="t-sm t-mono t-b t-on-info" x="350" y="52">kargo</text>
      <rect class="n" x="420" y="38" width="56" height="28" rx="4" />
      <text class="t-xs t-mono" x="448" y="52">1 [0]</text>
      <rect class="n" x="482" y="38" width="56" height="28" rx="4" />
      <text class="t-xs t-mono" x="510" y="52">2 [1]</text>
      <rect class="n-accent" x="544" y="38" width="70" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="579" y="52">3 [1, 6]</text>
      <rect class="n-accent" x="620" y="38" width="56" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="648" y="52">4 [0]</text>

      <rect class="n" x="300" y="84" width="100" height="36" rx="5" />
      <text class="t-sm t-mono" x="350" y="102">sipariş</text>
      <rect class="n" x="420" y="88" width="56" height="28" rx="4" />
      <text class="t-xs t-mono" x="448" y="102">1 [2]</text>
      <rect class="n" x="482" y="88" width="56" height="28" rx="4" />
      <text class="t-xs t-mono" x="510" y="102">2 [0]</text>
      <rect class="n" x="544" y="88" width="56" height="28" rx="4" />
      <text class="t-xs t-mono" x="572" y="102">4 [2]</text>

      <rect class="n-info" x="300" y="134" width="100" height="36" rx="5" />
      <text class="t-sm t-mono t-b t-on-info" x="350" y="152">ücret</text>
      <rect class="n-accent" x="420" y="138" width="56" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="448" y="152">3 [2]</text>
      <rect class="n-accent" x="482" y="138" width="56" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="510" y="152">4 [1]</text>

      <rect class="n" x="300" y="184" width="100" height="36" rx="5" />
      <text class="t-sm t-mono" x="350" y="202">iade</text>
      <rect class="n" x="420" y="188" width="70" height="28" rx="4" />
      <text class="t-xs t-mono" x="455" y="202">3 [0, 4]</text>

      <rect class="n-tip" x="300" y="246" width="400" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="500" y="266">kargo ∩ ücret = {3, 4}: yalnızca iki liste okundu</text>
    </svg>
  </DiagramFrame>
</template>
