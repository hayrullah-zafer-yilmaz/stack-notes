<template>
  <DiagramFrame caption="Sayfadaki örnekte üretilen 224 baytlık safetensors dosyasının içi. İlk 8 bayt, ardından gelen JSON başlığının uzunluğunu söyler. Başlık her tensörün adını, sayı türünü, şeklini ve verinin tampondaki başlangıç ve bitiş konumunu listeler. Geri kalan her şey ham sayılardır. Dosyada çalıştırılabilir kod yoktur.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="lmb11-title lmb11-desc">
      <title id="lmb11-title">Bir safetensors dosyasının düzeni</title>
      <desc id="lmb11-desc">Soldan sağa üç parça: 8 baytlık uzunluk alanı (N = 184), 184 baytlık JSON başlığı ve 32 baytlık tensör verisi. Başlığın içinde gomme.agirlik tensörü için dtype F32, shape 3'e 2 ve data_offsets 0'dan 24'e yazar. Tensör verisi, 0 ile 24 arasındaki gomme.agirlik ve 24 ile 32 arasındaki cikti.sapma olarak ikiye ayrılır.</desc>

      <rect class="n-warn" x="20" y="30" width="110" height="50" rx="4" />
      <text class="t-b t-on-warn" x="75" y="48">8 bayt</text>
      <text class="t-xs t-mono t-on-warn" x="75" y="66">N = 184</text>
      <rect class="n-info" x="130" y="30" width="330" height="50" rx="4" />
      <text class="t-b t-on-info" x="295" y="48">JSON başlık (184 bayt)</text>
      <text class="t-xs t-on-info" x="295" y="66">ad, dtype, shape, data_offsets</text>
      <rect class="n-tip" x="460" y="30" width="240" height="50" rx="4" />
      <text class="t-b t-on-tip" x="580" y="48">tensör verisi (32 bayt)</text>
      <text class="t-xs t-on-tip" x="580" y="66">ham sayılar, arka arkaya</text>

      <path class="l l-thin l-dash" d="M130 80 L130 116" />
      <path class="l l-thin l-dash" d="M460 80 L460 116" />
      <rect class="n-plain" x="130" y="116" width="330" height="114" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="136">"gomme.agirlik": {</text>
      <text class="t-xs t-mono t-start" x="142" y="154">  "dtype": "F32", "shape": [3, 2],</text>
      <text class="t-xs t-mono t-start" x="142" y="172">  "data_offsets": [0, 24] },</text>
      <text class="t-xs t-mono t-start" x="142" y="190">"cikti.sapma": { ... [24, 32] },</text>
      <text class="t-xs t-mono t-start" x="142" y="208">"__metadata__": { "format": "pt" }</text>

      <path class="l l-thin l-dash" d="M480 80 L480 116" />
      <path class="l l-thin l-dash" d="M700 80 L700 116" />
      <rect class="n-tip" x="480" y="116" width="220" height="50" rx="4" />
      <text class="t-xs t-mono t-b t-on-tip" x="590" y="134">gomme.agirlik</text>
      <text class="t-xs t-on-tip" x="590" y="152">bayt 0–24 · 6 sayı × 4 bayt</text>
      <rect class="n-tip" x="480" y="180" width="220" height="50" rx="4" />
      <text class="t-xs t-mono t-b t-on-tip" x="590" y="198">cikti.sapma</text>
      <text class="t-xs t-on-tip" x="590" y="216">bayt 24–32 · 2 sayı × 4 bayt</text>

      <text class="t-xs t-muted" x="360" y="250">Okuyucu önce 8 baytı, sonra başlığı okur; istediği tensörün baytlarına doğrudan atlayabilir.</text>
    </svg>
  </DiagramFrame>
</template>
