<template>
  <DiagramFrame caption="Takip sorusunu yeniden yazma hattı. Yeniden yazıcı geçmişe bakarak bağımsız bir soru yazar; koruma denetimi özgün sorudaki kodların ve sayıların yeni sorguda geçtiğini kontrol eder. Denetim geçerse getirici yeni sorguyla, geçmezse özgün soruyla arar. Cevabı üreten model her durumda kullanıcının özgün sorusunu görür.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r07l-title r07l-desc">
      <title id="r07l-title">Takip sorusundan bağımsız soruya, denetimle birlikte</title>
      <desc id="r07l-desc">Solda iki kutu: sohbet geçmişi, E-4021 hatası ne demek; takip sorusu, Peki nasıl düzeltirim. İkisi de yeniden yazıcıya gidiyor. Yeniden yazıcıdan bağımsız soru kutusuna, E-4021 hatasını nasıl düzeltirim. Oradan koruma denetimine: kod ve sayılar korunmuş mu. Denetimden aşağıya, evet, getirici kutusuna ok iniyor. Takip sorusundan getiriciye kesik çizgili bir yol gidiyor: denetim reddederse özgün soru kullanılır.</desc>
      <defs>
        <marker id="r07l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="30" width="150" height="70" rx="8" />
      <text class="t-xs t-b" x="90" y="50">sohbet geçmişi</text>
      <text class="t-xs" x="90" y="70">E-4021 hatası</text>
      <text class="t-xs" x="90" y="86">ne demek?</text>

      <rect class="n" x="15" y="120" width="150" height="60" rx="8" />
      <text class="t-xs t-b" x="90" y="140">takip sorusu</text>
      <text class="t-xs" x="90" y="160">Peki nasıl düzeltirim?</text>

      <path class="l" d="M165 65 L191 103" marker-end="url(#r07l-ah)" />
      <path class="l" d="M165 150 L191 125" marker-end="url(#r07l-ah)" />
      <rect class="n-accent" x="195" y="80" width="115" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="252" y="108">yeniden</text>
      <text class="t-sm t-b t-on-accent" x="252" y="128">yazıcı</text>

      <path class="l" d="M310 115 H331" marker-end="url(#r07l-ah)" />
      <rect class="n-info" x="335" y="80" width="155" height="70" rx="8" />
      <text class="t-xs t-b t-on-info" x="412" y="98">bağımsız soru</text>
      <text class="t-xs t-on-info" x="412" y="118">E-4021 hatasını</text>
      <text class="t-xs t-on-info" x="412" y="134">nasıl düzeltirim?</text>

      <path class="l" d="M490 115 H511" marker-end="url(#r07l-ah)" />
      <rect class="n-warn" x="515" y="80" width="190" height="70" rx="8" />
      <text class="t-xs t-b t-on-warn" x="610" y="104">koruma denetimi</text>
      <text class="t-xs t-on-warn" x="610" y="126">kod ve sayılar korunmuş mu?</text>

      <path class="l" d="M610 150 V196" marker-end="url(#r07l-ah)" />
      <text class="t-xs t-tip t-start" x="618" y="176">evet: yeni sorgu</text>
      <rect class="n-tip" x="515" y="200" width="190" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="610" y="222">getirici</text>

      <path class="l-dash" d="M90 180 V222 H511" marker-end="url(#r07l-ah)" />
      <text class="t-xs t-muted" x="300" y="212">hayır: denetim reddederse özgün soru</text>

      <text class="t-xs t-muted" x="360" y="266">Cevabı üreten model her durumda kullanıcının özgün sorusunu ve geçmişi görür.</text>
    </svg>
  </DiagramFrame>
</template>
