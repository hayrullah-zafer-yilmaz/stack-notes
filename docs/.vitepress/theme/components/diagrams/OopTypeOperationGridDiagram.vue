<template>
  <DiagramFrame caption="Aynı tablonun iki okunuşu. Satırlar indirim türleri, sütunlar onlar üzerindeki işlemlerdir. Nesne yönelimli tasarımda her satır bir sınıftır: yeni bir tür tek bir yeni sınıftır, ama yeni bir işlem her sınıfa dokunmayı gerektirir. Fonksiyonel tasarımda her sütun bir fonksiyondur: yeni bir işlem tek bir yeni fonksiyondur, ama yeni bir tür her fonksiyona bir dal eklemeyi gerektirir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="opc6-title opc6-desc">
      <title id="opc6-title">Yeni tür ve yeni işlem eklemenin iki paradigmadaki maliyeti</title>
      <desc id="opc6-desc">İki ızgara yan yana. Her ızgarada satırlar Yuzde, Kupon ve yeni tür; sütunlar Hesapla, Açıkla ve yeni işlem. Soldaki nesne yönelimli ızgarada yeni tür satırı yeşil ve kolay, yeni işlem sütunu var olan her satırda turuncu ve zahmetli. Sağdaki fonksiyonel ızgarada yeni işlem sütunu yeşil ve kolay, yeni tür satırı var olan her sütunda turuncu ve zahmetli.</desc>

      <text class="t-b" x="185" y="20">Nesne yönelimli</text>
      <text class="t-xs t-muted" x="185" y="38">her satır bir sınıf</text>

      <text class="t-xs t-b" x="136" y="62">Hesapla</text>
      <text class="t-xs t-b" x="211" y="62">Açıkla</text>
      <text class="t-xs t-b" x="286" y="62">+ yeni işlem</text>

      <text class="t-xs t-mono" x="58" y="94">Yuzde</text>
      <rect class="n-accent" x="100" y="78" width="71" height="32" rx="4" />
      <rect class="n-accent" x="175" y="78" width="71" height="32" rx="4" />
      <rect class="n-warn" x="250" y="78" width="71" height="32" rx="4" />
      <text class="t-xs t-on-warn" x="285" y="94">değişir</text>

      <text class="t-xs t-mono" x="58" y="134">Kupon</text>
      <rect class="n-accent" x="100" y="118" width="71" height="32" rx="4" />
      <rect class="n-accent" x="175" y="118" width="71" height="32" rx="4" />
      <rect class="n-warn" x="250" y="118" width="71" height="32" rx="4" />
      <text class="t-xs t-on-warn" x="285" y="134">değişir</text>

      <text class="t-xs" x="58" y="174">+ yeni tür</text>
      <rect class="n-tip" x="100" y="158" width="146" height="32" rx="4" />
      <text class="t-xs t-on-tip" x="173" y="174">tek yeni sınıf</text>
      <rect class="n-ghost" x="250" y="158" width="71" height="32" rx="4" />

      <path class="l-accent" d="M96 74 H325 V114 H96 Z" />
      <path class="l-accent" d="M96 114 H325 V154 H96 Z" />

      <text class="t-xs t-tip" x="185" y="218">Yeni tür: kolay, var olan koda dokunulmaz</text>
      <text class="t-xs t-warn" x="185" y="240">Yeni işlem: her sınıf değişir</text>

      <path class="l-thin l-dash" d="M360 10 V250" />

      <text class="t-b" x="535" y="20">Fonksiyonel</text>
      <text class="t-xs t-muted" x="535" y="38">her sütun bir fonksiyon</text>

      <text class="t-xs t-b" x="486" y="62">Hesapla</text>
      <text class="t-xs t-b" x="561" y="62">Açıkla</text>
      <text class="t-xs t-b" x="636" y="62">+ yeni işlem</text>

      <text class="t-xs t-mono" x="408" y="94">Yuzde</text>
      <rect class="n-info" x="450" y="78" width="71" height="32" rx="4" />
      <rect class="n-info" x="525" y="78" width="71" height="32" rx="4" />

      <text class="t-xs t-mono" x="408" y="134">Kupon</text>
      <rect class="n-info" x="450" y="118" width="71" height="32" rx="4" />
      <rect class="n-info" x="525" y="118" width="71" height="32" rx="4" />

      <rect class="n-tip" x="600" y="78" width="71" height="72" rx="4" />
      <text class="t-xs t-on-tip" x="635" y="106">tek yeni</text>
      <text class="t-xs t-on-tip" x="635" y="122">fonksiyon</text>

      <text class="t-xs" x="408" y="174">+ yeni tür</text>
      <rect class="n-warn" x="450" y="158" width="71" height="32" rx="4" />
      <text class="t-xs t-on-warn" x="485" y="174">dal ekle</text>
      <rect class="n-warn" x="525" y="158" width="71" height="32" rx="4" />
      <text class="t-xs t-on-warn" x="560" y="174">dal ekle</text>
      <rect class="n-ghost" x="600" y="158" width="71" height="32" rx="4" />

      <path class="l-info" d="M446 74 H525 V194 H446 Z" />
      <path class="l-info" d="M521 74 H600 V194 H521 Z" />

      <text class="t-xs t-tip" x="535" y="218">Yeni işlem: kolay, var olan koda dokunulmaz</text>
      <text class="t-xs t-warn" x="535" y="240">Yeni tür: her fonksiyona dal eklenir</text>
    </svg>
  </DiagramFrame>
</template>
