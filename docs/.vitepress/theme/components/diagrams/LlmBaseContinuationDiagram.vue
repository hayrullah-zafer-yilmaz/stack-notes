<template>
  <DiagramFrame caption="Taban model bir soruyu soru olarak değil, sürdürülecek bir metnin başı olarak görür. Çıplak bir soru verirseniz web'deki soru listelerine benzeyen bir devam yazabilir. Soru-cevap kalıbını birkaç örnekle kurarsanız kalıbı sürdürür ve cevabı yazar; sonra yeni bir soru uydurmaya başlamadan önce bir durdurma dizisiyle kesilir. Çıktılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lma6-title lma6-desc">
      <title id="lma6-title">Taban modele çıplak soru ve az örnekli kalıp</title>
      <desc id="lma6-desc">Sol panelde "Fotosentez nedir?" prompt'u ve taban modelin yeni sorular sıralayan devamı. Sağ panelde Soru ve Cevap satırlarından oluşan az örnekli prompt, modelin yazdığı cevap ve "Soru:" satırında devreye giren durdurma dizisi.</desc>

      <text class="t-sm t-b" x="180" y="20">Çıplak soru</text>
      <rect class="n-plain" x="20" y="34" width="320" height="200" rx="6" />
      <text class="t-xs t-muted t-start" x="34" y="52">prompt</text>
      <text class="t-sm t-mono t-start" x="34" y="74">Fotosentez nedir?</text>
      <path class="l l-thin l-dash" d="M30 92 H330" />
      <text class="t-xs t-muted t-start" x="34" y="108">modelin devamı</text>
      <text class="t-sm t-mono t-start t-warn" x="34" y="130">Klorofil nedir?</text>
      <text class="t-sm t-mono t-start t-warn" x="34" y="152">Hücre solunumu nedir?</text>
      <text class="t-sm t-mono t-start t-warn" x="34" y="174">Bitkiler neden yeşildir?</text>
      <text class="t-sm t-mono t-start t-warn" x="34" y="196">...</text>
      <rect class="n-warn" x="20" y="244" width="320" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="180" y="264">Metni bir çalışma kağıdı gibi sürdürdü.</text>

      <text class="t-sm t-b" x="540" y="20">Az örnekli kalıp</text>
      <rect class="n-plain" x="380" y="34" width="320" height="200" rx="6" />
      <text class="t-xs t-muted t-start" x="394" y="52">prompt</text>
      <text class="t-xs t-mono t-start" x="394" y="70">Soru: Hücre nedir?</text>
      <text class="t-xs t-mono t-start" x="394" y="86">Cevap: Canlıların en küçük birimi.</text>
      <text class="t-xs t-mono t-start" x="394" y="102">Soru: Fotosentez nedir?</text>
      <text class="t-xs t-mono t-start" x="394" y="118">Cevap:</text>
      <path class="l l-thin l-dash" d="M390 132 H690" />
      <text class="t-xs t-muted t-start" x="394" y="148">modelin devamı</text>
      <text class="t-xs t-mono t-start t-tip" x="394" y="168">Bitkilerin ışıkla besin</text>
      <text class="t-xs t-mono t-start t-tip" x="394" y="184">üretmesidir.</text>
      <path class="l-danger" d="M390 198 H690" />
      <text class="t-xs t-mono t-start t-muted" x="394" y="214">Soru: Mitoz nedir? ...</text>
      <text class="t-xs t-danger t-end" x="690" y="214">durdurma dizisi</text>
      <rect class="n-tip" x="380" y="244" width="320" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="540" y="264">Kalıbı sürdürdü, cevap yerinde kesildi.</text>
    </svg>
  </DiagramFrame>
</template>
