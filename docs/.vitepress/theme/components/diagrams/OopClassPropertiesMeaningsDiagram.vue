<template>
  <DiagramFrame caption="Aynı sözcük, beş dil. C#'ta özellik, get ve set erişimcileri olan bir dil öğesidir. Java'da dilin kendisinde özellik yoktur; get ve set ile başlayan metot çifti bir adlandırma kuralıyla özellik sayılır. Python'da @property bir metodu nitelik gibi okunur kılar. JavaScript'te nesnenin her anahtarı bir özelliktir ve veri ya da erişimci özelliği olabilir. TypeScript'te class property denen şey çoğu zaman sınıf gövdesindeki bir alandır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c304a-title c304a-desc">
      <title id="c304a-title">Property sözcüğünün beş dildeki anlamı</title>
      <desc id="c304a-desc">Beş satırlık bir tablo. Her satırda solda dilin adı, ortada property sözcüğünün o dildeki anlamı, sağda kısa bir örnek var. C# satırı vurgulu, Java satırı yalnızca bir adlandırma kuralı olduğu için uyarı renginde.</desc>

      <text class="t-xs t-muted" x="85" y="30">dil</text>
      <text class="t-xs t-muted" x="315" y="30">property ne demek?</text>
      <text class="t-xs t-muted" x="590" y="30">örnek</text>

      <rect class="n-accent" x="20" y="48" width="130" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="85" y="67">C#</text>
      <rect class="n-accent" x="165" y="48" width="300" height="38" rx="6" />
      <text class="t-sm t-on-accent" x="315" y="67">dil öğesi: get/set erişimcili üye</text>
      <rect class="n-plain" x="480" y="48" width="220" height="38" rx="6" />
      <text class="t-xs t-mono" x="590" y="67">int Hedef { get; set; }</text>

      <rect class="n-warn" x="20" y="96" width="130" height="38" rx="6" />
      <text class="t-sm t-b t-on-warn" x="85" y="115">Java</text>
      <rect class="n-warn" x="165" y="96" width="300" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="315" y="115">adlandırma kuralı: metot çifti</text>
      <rect class="n-plain" x="480" y="96" width="220" height="38" rx="6" />
      <text class="t-xs t-mono" x="590" y="115">getHedef() / setHedef(int)</text>

      <rect class="n" x="20" y="144" width="130" height="38" rx="6" />
      <text class="t-sm t-b" x="85" y="163">Python</text>
      <rect class="n" x="165" y="144" width="300" height="38" rx="6" />
      <text class="t-sm" x="315" y="163">@property: metot, nitelik gibi okunur</text>
      <rect class="n-plain" x="480" y="144" width="220" height="38" rx="6" />
      <text class="t-xs t-mono" x="590" y="163">@property def hedef(self)</text>

      <rect class="n" x="20" y="192" width="130" height="38" rx="6" />
      <text class="t-sm t-b" x="85" y="211">JavaScript</text>
      <rect class="n" x="165" y="192" width="300" height="38" rx="6" />
      <text class="t-sm" x="315" y="211">her anahtar: veri ya da erişimci</text>
      <rect class="n-plain" x="480" y="192" width="220" height="38" rx="6" />
      <text class="t-xs t-mono" x="590" y="211">get hedef() { ... }</text>

      <rect class="n-info" x="20" y="240" width="130" height="38" rx="6" />
      <text class="t-sm t-b t-on-info" x="85" y="259">TypeScript</text>
      <rect class="n-info" x="165" y="240" width="300" height="38" rx="6" />
      <text class="t-sm t-on-info" x="315" y="259">"class property": sınıf alanı</text>
      <rect class="n-plain" x="480" y="240" width="220" height="38" rx="6" />
      <text class="t-xs t-mono" x="590" y="259">hedef: number = 20</text>
    </svg>
  </DiagramFrame>
</template>
