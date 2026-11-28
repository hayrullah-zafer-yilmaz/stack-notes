<template>
  <DiagramFrame caption="LINQ metot zinciri bir veri boru hattı gibi çalışır. Where bir koşul fonksiyonu alır ve stokta olmayan ürünü eler; Select bir dönüşüm fonksiyonu alır ve her ürünü satır tutarına çevirir; Sum hepsini tek bir sayıya indirger. Her adım yeni bir dizi üretir, kaynak liste olduğu gibi kalır.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="opa10-title opa10-desc">
      <title id="opa10-title">LINQ ile sepet toplamının boru hattı</title>
      <desc id="opa10-desc">Solda yukarıdan aşağı dört kutu var. İlki dört ürünlü sepet: Defter 45 çarpı 3, Kalem 12 çarpı 10, Silgi 8 çarpı 0, Cetvel 30 çarpı 2. Where adımından sonra Silgi elenir ve üç ürün kalır. Select adımından sonra 135, 120 ve 60 sayıları kalır. Sum adımından sonra sonuç 315 olur. Sağda iki not var: sepet değişmedi, ve her adım bir fonksiyon alır.</desc>
      <defs>
        <marker id="opa10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="14" width="300" height="66" rx="6" />
      <text class="t-xs t-b" x="170" y="32">sepet: 4 ürün</text>
      <text class="t-xs t-mono" x="170" y="52">Defter 45×3   Kalem 12×10</text>
      <text class="t-xs t-mono" x="170" y="68">Silgi 8×0   Cetvel 30×2</text>

      <path class="l-accent" d="M170 80 V118" marker-end="url(#opa10-ah)" />
      <text class="t-xs t-mono t-start t-accent" x="184" y="100">.Where(u =&gt; u.Adet &gt; 0)</text>

      <rect class="n" x="20" y="122" width="300" height="66" rx="6" />
      <text class="t-xs t-b" x="170" y="140">3 ürün (Silgi elendi)</text>
      <text class="t-xs t-mono" x="170" y="160">Defter 45×3   Kalem 12×10</text>
      <text class="t-xs t-mono" x="170" y="176">Cetvel 30×2</text>

      <path class="l-accent" d="M170 188 V226" marker-end="url(#opa10-ah)" />
      <text class="t-xs t-mono t-start t-accent" x="184" y="208">.Select(u =&gt; u.Fiyat * u.Adet)</text>

      <rect class="n" x="20" y="230" width="300" height="50" rx="6" />
      <text class="t-xs t-b" x="170" y="246">3 sayı</text>
      <text class="t-xs t-mono" x="170" y="266">135, 120, 60</text>

      <path class="l-accent" d="M170 280 V318" marker-end="url(#opa10-ah)" />
      <text class="t-xs t-mono t-start t-accent" x="184" y="300">.Sum()</text>

      <rect class="n-tip" x="95" y="322" width="150" height="44" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="170" y="344">315</text>

      <rect class="n-ghost" x="440" y="14" width="260" height="104" rx="6" />
      <text class="t-sm t-b" x="570" y="36">sepet değişmedi</text>
      <text class="t-xs" x="570" y="62">Her adım yeni bir dizi üretir;</text>
      <text class="t-xs" x="570" y="80">kaynak listeye dokunmaz.</text>
      <text class="t-xs t-mono t-muted" x="570" y="102">sepet.Count → 4</text>

      <rect class="n-ghost" x="440" y="140" width="260" height="126" rx="6" />
      <text class="t-sm t-b" x="570" y="162">Her adım bir fonksiyon alır</text>
      <text class="t-xs" x="570" y="190">Where: koşul fonksiyonu</text>
      <text class="t-xs" x="570" y="210">Select: dönüşüm fonksiyonu</text>
      <text class="t-xs" x="570" y="230">Sum: hepsini tek değere indirger</text>
      <text class="t-xs t-mono t-muted" x="570" y="252">Func&lt;Urun, bool&gt;, Func&lt;Urun, decimal&gt;</text>
    </svg>
  </DiagramFrame>
</template>
