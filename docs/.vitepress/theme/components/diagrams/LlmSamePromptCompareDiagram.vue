<template>
  <DiagramFrame caption="Aynı prompt üç tür modele verildiğinde: taban model metni bir web sayfası gibi sürdürür, talimatla ayarlanmış model istenen işi yapar, sohbet modeli de rolleri ve önceki turları izleyerek konuşmayı sürdürür. Çıktılar türlerin tipik davranışını gösteren örneklerdir, belirli bir modelin gerçek çıktısı değildir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lma3-title lma3-desc">
      <title id="lma3-title">Aynı prompt'a taban, talimatla ayarlanmış ve sohbet modelinin cevabı</title>
      <desc id="lma3-desc">Üstte "Fotosentez nedir?" prompt'u. Altında üç sütun. Taban model başka sorular sıralar. Talimatla ayarlanmış model tek cümlelik bir tanım verir. Sohbet modeli kullanıcı ve asistan rolleriyle iki turluk bir konuşma sürdürür.</desc>
      <defs>
        <marker id="lma3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="250" y="16" width="220" height="40" rx="6" />
      <text class="t-b t-mono" x="360" y="36">Fotosentez nedir?</text>

      <path class="l" d="M300 56 V74 H130 V86" marker-end="url(#lma3-ah)" />
      <path class="l" d="M360 56 V86" marker-end="url(#lma3-ah)" />
      <path class="l" d="M420 56 V74 H590 V86" marker-end="url(#lma3-ah)" />

      <rect class="n" x="20" y="90" width="220" height="36" rx="6" />
      <text class="t-b" x="130" y="108">Taban model</text>
      <rect class="n-plain" x="20" y="132" width="220" height="130" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="152">Fotosentez nedir?</text>
      <text class="t-xs t-mono t-start t-muted" x="34" y="172">Klorofil nedir?</text>
      <text class="t-xs t-mono t-start t-muted" x="34" y="192">Hücre solunumu nedir?</text>
      <text class="t-xs t-mono t-start t-muted" x="34" y="212">Cevap anahtarı sayfa</text>
      <text class="t-xs t-mono t-start t-muted" x="34" y="230">sonundadır.</text>
      <rect class="n-warn" x="20" y="270" width="220" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="130" y="284">Soruyu cevaplamaz,</text>
      <text class="t-xs t-on-warn" x="130" y="300">sayfayı sürdürür.</text>

      <rect class="n" x="250" y="90" width="220" height="36" rx="6" />
      <text class="t-b" x="360" y="108">Talimatla ayarlanmış</text>
      <rect class="n-plain" x="250" y="132" width="220" height="130" rx="6" />
      <text class="t-xs t-mono t-start" x="264" y="152">Fotosentez, bitkilerin</text>
      <text class="t-xs t-mono t-start" x="264" y="172">ışık enerjisiyle su ve</text>
      <text class="t-xs t-mono t-start" x="264" y="192">karbondioksitten şeker</text>
      <text class="t-xs t-mono t-start" x="264" y="212">üretmesidir.</text>
      <rect class="n-tip" x="250" y="270" width="220" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="360" y="284">İsteneni yapar;</text>
      <text class="t-xs t-on-tip" x="360" y="300">tek seferlik iş için ideal.</text>

      <rect class="n" x="480" y="90" width="220" height="36" rx="6" />
      <text class="t-b" x="590" y="108">Sohbet modeli</text>
      <rect class="n-plain" x="480" y="132" width="220" height="130" rx="6" />
      <text class="t-xs t-mono t-start t-info" x="494" y="152">kullanıcı: Fotosentez nedir?</text>
      <text class="t-xs t-mono t-start" x="494" y="172">asistan: Bitkilerin ışıkla</text>
      <text class="t-xs t-mono t-start" x="494" y="190">besin üretmesidir.</text>
      <text class="t-xs t-mono t-start t-info" x="494" y="212">kullanıcı: Daha basit?</text>
      <text class="t-xs t-mono t-start" x="494" y="232">asistan: Bitkiler güneşle</text>
      <text class="t-xs t-mono t-start" x="494" y="250">kendi yemeğini yapar.</text>
      <rect class="n-info" x="480" y="270" width="220" height="44" rx="6" />
      <text class="t-xs t-on-info" x="590" y="284">Rolleri ve önceki</text>
      <text class="t-xs t-on-info" x="590" y="300">turları izler.</text>
    </svg>
  </DiagramFrame>
</template>
