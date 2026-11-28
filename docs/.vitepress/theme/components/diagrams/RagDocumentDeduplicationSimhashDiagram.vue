<template>
  <DiagramFrame caption="SimHash'in hesabı, okunabilsin diye 64 yerine 8 bitle; özet bitleri örnek için seçildi. Her özelliğin (burada sözcük ikilisinin) bir özeti alınır. Her bit konumunda, özetin o biti 1 ise özelliğin ağırlığı eklenir, 0 ise çıkarılır. Toplamın işareti parmak izinin bitini verir. Benzer belgelerin özellikleri büyük ölçüde ortak olduğu için toplamları ve dolayısıyla parmak izleri de büyük ölçüde aynı çıkar. Sağdaki sayılar sayfadaki 64 bitlik örneğin sonuçlarıdır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r04l-title r04l-desc">
      <title id="r04l-title">SimHash: ağırlıklı bit toplamından parmak izine</title>
      <desc id="r04l-desc">Solda üç özellik ve sekiz bitlik özetleri: yıllık izin ağırlık 2, özet 10110010; izin hakkı ağırlık 1, özet 01100011; hakkı kıdeme ağırlık 1, özet 10011010. Altında bit başına toplam: artı 2, eksi 2, artı 2, artı 2, eksi 2, eksi 4, artı 4, eksi 2. En altta işaretlerden çıkan parmak izi: 10110010. Sağda Hamming uzaklığı kutusu: a ile b arasında 3 bit, a ile c arasında 3 bit, yakın kopya; a ile d arasında 34 bit, ilgisiz; rastgele iki 64 bitlik iz arasında beklenen uzaklık yaklaşık 32.</desc>

      <text class="t-xs t-b t-start" x="20" y="24">özellik (ağırlık)</text>
      <text class="t-xs t-b" x="294" y="24">özet (8 bit)</text>

      <text class="t-xs t-start" x="20" y="54">"yıllık izin" ×2</text>
      <text class="t-xs t-mono" x="210" y="54">1</text><text class="t-xs t-mono" x="234" y="54">0</text><text class="t-xs t-mono" x="258" y="54">1</text><text class="t-xs t-mono" x="282" y="54">1</text><text class="t-xs t-mono" x="306" y="54">0</text><text class="t-xs t-mono" x="330" y="54">0</text><text class="t-xs t-mono" x="354" y="54">1</text><text class="t-xs t-mono" x="378" y="54">0</text>

      <text class="t-xs t-start" x="20" y="80">"izin hakkı" ×1</text>
      <text class="t-xs t-mono" x="210" y="80">0</text><text class="t-xs t-mono" x="234" y="80">1</text><text class="t-xs t-mono" x="258" y="80">1</text><text class="t-xs t-mono" x="282" y="80">0</text><text class="t-xs t-mono" x="306" y="80">0</text><text class="t-xs t-mono" x="330" y="80">0</text><text class="t-xs t-mono" x="354" y="80">1</text><text class="t-xs t-mono" x="378" y="80">1</text>

      <text class="t-xs t-start" x="20" y="106">"hakkı kıdeme" ×1</text>
      <text class="t-xs t-mono" x="210" y="106">1</text><text class="t-xs t-mono" x="234" y="106">0</text><text class="t-xs t-mono" x="258" y="106">0</text><text class="t-xs t-mono" x="282" y="106">1</text><text class="t-xs t-mono" x="306" y="106">1</text><text class="t-xs t-mono" x="330" y="106">0</text><text class="t-xs t-mono" x="354" y="106">1</text><text class="t-xs t-mono" x="378" y="106">0</text>

      <path class="l l-thin" d="M20 122 H392" />

      <text class="t-xs t-b t-start" x="20" y="142">bit başına toplam</text>
      <text class="t-xs t-mono t-info" x="210" y="142">+2</text><text class="t-xs t-mono t-info" x="234" y="142">−2</text><text class="t-xs t-mono t-info" x="258" y="142">+2</text><text class="t-xs t-mono t-info" x="282" y="142">+2</text><text class="t-xs t-mono t-info" x="306" y="142">−2</text><text class="t-xs t-mono t-info" x="330" y="142">−4</text><text class="t-xs t-mono t-info" x="354" y="142">+4</text><text class="t-xs t-mono t-info" x="378" y="142">−2</text>

      <text class="t-xs t-b t-start" x="20" y="180">parmak izi (işaret)</text>
      <rect class="n-accent" x="200" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="224" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="248" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="272" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="296" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="320" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="344" y="168" width="20" height="24" rx="3" />
      <rect class="n-accent" x="368" y="168" width="20" height="24" rx="3" />
      <text class="t-xs t-mono t-b t-on-accent" x="210" y="180">1</text><text class="t-xs t-mono t-b t-on-accent" x="234" y="180">0</text><text class="t-xs t-mono t-b t-on-accent" x="258" y="180">1</text><text class="t-xs t-mono t-b t-on-accent" x="282" y="180">1</text><text class="t-xs t-mono t-b t-on-accent" x="306" y="180">0</text><text class="t-xs t-mono t-b t-on-accent" x="330" y="180">0</text><text class="t-xs t-mono t-b t-on-accent" x="354" y="180">1</text><text class="t-xs t-mono t-b t-on-accent" x="378" y="180">0</text>
      <text class="t-xs t-muted t-start" x="20" y="214">toplam &gt; 0 ise 1, değilse 0</text>

      <rect class="n-plain" x="430" y="30" width="270" height="180" rx="8" />
      <text class="t-sm t-b" x="565" y="52">Hamming uzaklığı (64 bit)</text>
      <text class="t-xs t-muted" x="565" y="74">iki izde farklı olan bit sayısı</text>
      <text class="t-xs t-tip t-start" x="446" y="104">a ↔ b: 3 bit → yakın kopya</text>
      <text class="t-xs t-tip t-start" x="446" y="126">a ↔ c: 3 bit → yakın kopya</text>
      <text class="t-xs t-muted t-start" x="446" y="148">a ↔ d: 34 bit → ilgisiz</text>
      <text class="t-xs t-muted t-start" x="446" y="182">rastgele iki iz: ortalama 32 bit</text>
    </svg>
  </DiagramFrame>
</template>
