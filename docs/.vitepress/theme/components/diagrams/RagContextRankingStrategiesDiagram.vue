<template>
  <DiagramFrame caption="Aynı altı parçanın üç farklı dizilişi; örnek kodun çıktısı. Puan sırası en ilgili parçayı başa koyar. LangChain'in kenarlara dizme algoritması altı parçada en ilgili iki parçayı iki uca, en zayıfları ortaya koyar. Belge sırası aynı belgenin parçalarını belgedeki sırasıyla yan yana getirir; belgeler, en iyi parçalarının puanına göre dizilir. Vurgulu kutular en yüksek puanlı iki parçadır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r02q-title r02q-desc">
      <title id="r02q-title">Üç sıralama stratejisinde parçaların bağlamdaki yeri</title>
      <desc id="r02q-desc">Üç satır, her satırda altı konum; solda baş, sağda son, yani soruya en yakın konum. Puan sırası: izin#4, izin#2, bordro#7, izin#3, sss#1, bordro#6. Kenarlara dizme, LangChain, altı parça: izin#2, izin#3, bordro#6, sss#1, bordro#7, izin#4. Belge sırası: izin#2, izin#3, izin#4 bir grup; bordro#6, bordro#7 bir grup; sss#1 tek başına. En yüksek puanlı iki parça izin#4 ve izin#2 vurgulu.</desc>

      <text class="t-xs t-muted" x="212" y="22">baş</text>
      <text class="t-xs t-muted" x="662" y="22">son (soruya yakın)</text>

      <text class="t-sm t-b t-start" x="10" y="56">Puan sırası</text>
      <text class="t-xs t-muted t-start" x="10" y="72">varsayılan</text>
      <rect class="n-accent" x="170" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="212" y="62">izin#4</text>
      <rect class="n-accent" x="260" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="302" y="62">izin#2</text>
      <rect class="n-plain" x="350" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="392" y="62">bordro#7</text>
      <rect class="n-plain" x="440" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="482" y="62">izin#3</text>
      <rect class="n-plain" x="530" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="572" y="62">sss#1</text>
      <rect class="n-plain" x="620" y="40" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="662" y="62">bordro#6</text>

      <text class="t-sm t-b t-start" x="10" y="112">Kenarlara dizme</text>
      <text class="t-xs t-muted t-start" x="10" y="128">LangChain, 6 parça</text>
      <rect class="n-accent" x="170" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="212" y="118">izin#2</text>
      <rect class="n-plain" x="260" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="302" y="118">izin#3</text>
      <rect class="n-plain" x="350" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="392" y="118">bordro#6</text>
      <rect class="n-plain" x="440" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="482" y="118">sss#1</text>
      <rect class="n-plain" x="530" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="572" y="118">bordro#7</text>
      <rect class="n-accent" x="620" y="96" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="662" y="118">izin#4</text>

      <text class="t-sm t-b t-start" x="10" y="168">Belge sırası</text>
      <text class="t-xs t-muted t-start" x="10" y="184">belge içi sıra korunur</text>
      <rect class="n-ghost" x="167" y="148" width="270" height="44" rx="8" />
      <rect class="n-accent" x="170" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="212" y="174">izin#2</text>
      <rect class="n-plain" x="260" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="302" y="174">izin#3</text>
      <rect class="n-accent" x="350" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="392" y="174">izin#4</text>
      <rect class="n-ghost" x="438" y="148" width="178" height="44" rx="8" />
      <rect class="n-plain" x="440" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="482" y="174">bordro#6</text>
      <rect class="n-plain" x="530" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="572" y="174">bordro#7</text>
      <rect class="n-ghost" x="617" y="148" width="90" height="44" rx="8" />
      <rect class="n-plain" x="620" y="152" width="84" height="36" rx="6" />
      <text class="t-xs t-mono" x="662" y="174">sss#1</text>

      <text class="t-xs t-muted" x="302" y="212">İzin politikası</text>
      <text class="t-xs t-muted" x="527" y="212">Bordro</text>
      <text class="t-xs t-muted" x="662" y="212">SSS</text>

      <rect class="n-accent" x="170" y="228" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="198" y="239">en yüksek puanlı iki parça (0,91 ve 0,88)</text>
    </svg>
  </DiagramFrame>
</template>
