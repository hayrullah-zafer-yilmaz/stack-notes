<template>
  <DiagramFrame caption="OOP'nin dört temel ilkesi, her birinin cevapladığı soru ve C#'taki tipik aracı. İlkeler birbirinden bağımsız değildir: çok biçimlilik çoğu zaman bir soyutlamanın (arayüz ya da soyut sınıf) üzerine kurulur.">
    <svg viewBox="0 0 720 292" role="img" aria-labelledby="opb3-title opb3-desc">
      <title id="opb3-title">OOP'nin dört temel ilkesi</title>
      <desc id="opb3-desc">İkiye iki dört kutu. Kapsülleme: veriyi kim değiştirebilir, araçları private ve private set. Soyutlama: dışarıya ne gösterilir, araçları interface ve abstract. Kalıtım: var olandan yeni tür nasıl kurulur, aracı iki nokta üst üste ile taban sınıf. Çok biçimlilik: aynı çağrı farklı nesnelerde nasıl farklı çalışır, araçları virtual ve override. Ortada nesne yazan küçük bir daire var.</desc>

      <rect class="n-accent" x="20" y="20" width="330" height="120" rx="8" />
      <text class="t-lg t-on-accent" x="185" y="48">Kapsülleme</text>
      <text class="t-sm t-on-accent" x="185" y="76">Veriyi kim, hangi kuralla değiştirebilir?</text>
      <text class="t-sm t-mono t-on-accent" x="185" y="110">private, get; private set;</text>

      <rect class="n-info" x="370" y="20" width="330" height="120" rx="8" />
      <text class="t-lg t-on-info" x="535" y="48">Soyutlama</text>
      <text class="t-sm t-on-info" x="535" y="76">Dışarıya ne gösterilir, ne gizlenir?</text>
      <text class="t-sm t-mono t-on-info" x="535" y="110">interface, abstract class</text>

      <rect class="n-tip" x="20" y="152" width="330" height="120" rx="8" />
      <text class="t-lg t-on-tip" x="185" y="180">Kalıtım</text>
      <text class="t-sm t-on-tip" x="185" y="208">Var olan türden yeni tür nasıl kurulur?</text>
      <text class="t-sm t-mono t-on-tip" x="185" y="242">class VadeliHesap : Hesap</text>

      <rect class="n-warn" x="370" y="152" width="330" height="120" rx="8" />
      <text class="t-lg t-on-warn" x="535" y="180">Çok biçimlilik</text>
      <text class="t-sm t-on-warn" x="535" y="208">Aynı çağrı, farklı nesnede farklı iş</text>
      <text class="t-sm t-mono t-on-warn" x="535" y="242">virtual, abstract, override</text>

      <circle class="n-strong" cx="360" cy="146" r="30" />
      <text class="t-sm t-b" x="360" y="146">nesne</text>
    </svg>
  </DiagramFrame>
</template>
