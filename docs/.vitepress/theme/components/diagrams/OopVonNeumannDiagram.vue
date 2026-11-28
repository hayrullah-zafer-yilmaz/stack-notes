<template>
  <DiagramFrame caption="Von Neumann tipi bir bilgisayarda komutlar ve veriler aynı bellekte durur. İşlemci sıradaki komutu bellekten getirir, çalıştırır ve sonucu yine belleğe yazar; işlemci ile bellek arasındaki yol her seferinde bir sözcük taşır. Buyurgan dillerin değişkenleri, atamaları ve döngüleri bu makinenin parçalarına doğrudan karşılık gelir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="opa3-title opa3-desc">
      <title id="opa3-title">Von Neumann makinesi ve buyurgan programlama</title>
      <desc id="opa3-desc">Solda işlemci kutusu, içinde denetim birimi ve aritmetik-mantık birimi var. Sağda bellek kutusu, içinde komutlar ve veriler bölümleri var. İkisi arasında iki yönlü bir veri yolu oku var; yolun tek seferde bir sözcük taşıdığı ve von Neumann darboğazı olarak anıldığı yazılı. Altta üç kutu var: değişken bellekteki adlandırılmış hücredir, atama hücreye yeni değer yazmaktır, if, for ve while ise sınayıp başka komuta atlamaktır.</desc>
      <defs>
        <marker id="opa3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="220" height="176" rx="6" />
      <text class="t-b t-on-info" x="130" y="52">İşlemci (CPU)</text>
      <rect class="n-plain" x="40" y="72" width="180" height="52" rx="4" />
      <text class="t-sm t-b" x="130" y="90">Denetim birimi</text>
      <text class="t-xs t-muted" x="130" y="108">sıradaki komutu getirir</text>
      <rect class="n-plain" x="40" y="136" width="180" height="52" rx="4" />
      <text class="t-sm t-b" x="130" y="154">Aritmetik-mantık birimi</text>
      <text class="t-xs t-muted" x="130" y="172">hesaplar, karşılaştırır</text>

      <rect class="n-strong" x="440" y="30" width="260" height="176" rx="6" />
      <text class="t-b" x="570" y="52">Bellek</text>
      <rect class="n-plain" x="454" y="68" width="112" height="124" rx="4" />
      <text class="t-xs t-b" x="510" y="84">komutlar</text>
      <text class="t-xs t-mono t-start" x="464" y="108">toplam = 0</text>
      <text class="t-xs t-mono t-start" x="464" y="128">i = 0</text>
      <text class="t-xs t-mono t-start" x="464" y="148">i &lt; 6 ?</text>
      <text class="t-xs t-mono t-start" x="464" y="168">toplam += s</text>
      <rect class="n-plain" x="574" y="68" width="112" height="124" rx="4" />
      <text class="t-xs t-b" x="630" y="84">veriler</text>
      <text class="t-xs t-mono t-start" x="584" y="108">sayilar: [...]</text>
      <text class="t-xs t-mono t-start" x="584" y="128">toplam: 8</text>
      <text class="t-xs t-mono t-start" x="584" y="148">i: 2</text>

      <path class="l-accent" d="M246 118 H434" marker-start="url(#opa3-ah)" marker-end="url(#opa3-ah)" />
      <text class="t-sm t-b" x="340" y="98">Veri yolu</text>
      <text class="t-xs" x="340" y="140">tek seferde bir sözcük</text>
      <text class="t-xs t-warn" x="340" y="158">von Neumann darboğazı</text>

      <text class="t-xs t-muted" x="360" y="232">Buyurgan dillerin temel kavramları makinenin parçalarına karşılık gelir</text>

      <rect class="n" x="20" y="248" width="220" height="74" rx="6" />
      <text class="t-sm t-b" x="130" y="270">Değişken</text>
      <text class="t-xs" x="130" y="294">bellekte adı olan bir hücre</text>

      <rect class="n" x="250" y="248" width="220" height="74" rx="6" />
      <text class="t-sm t-b" x="360" y="270">Atama</text>
      <text class="t-xs" x="360" y="294">hücreye yeni değer yazmak</text>

      <rect class="n" x="480" y="248" width="220" height="74" rx="6" />
      <text class="t-sm t-b t-mono" x="590" y="270">if, for, while</text>
      <text class="t-xs" x="590" y="294">sınayıp başka komuta atlamak</text>
    </svg>
  </DiagramFrame>
</template>
