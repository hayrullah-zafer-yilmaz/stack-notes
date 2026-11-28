<template>
  <DiagramFrame caption="Yazdığınız prompt modele düz metin olarak gitmez. Önce rolleri olan bir mesaj listesine konur, sohbet şablonuyla özel token'lar eklenerek tek bir metne çevrilir, token'lara bölünür ve bağlam penceresine yerleşir. Pencerenin bir kısmı cevaba ayrılmalıdır. Model bu dizinin devamını token token üretir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="pea1-title pea1-desc">
      <title id="pea1-title">Bir prompt'un modele ulaşma yolu</title>
      <desc id="pea1-desc">Soldan sağa beş kutu: siz yazarsınız, mesaj listesi, sohbet şablonu, token'lar ve model. Altta bağlam penceresini gösteren bir çubuk: sistem mesajı, sohbet geçmişi, kullanıcı mesajı ve cevap payı bölümleri.</desc>
      <defs>
        <marker id="pea1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b t-on-accent" x="82" y="52">1. Siz yazarsınız</text>
      <text class="t-xs t-on-accent" x="82" y="78">talimat, bağlam,</text>
      <text class="t-xs t-on-accent" x="82" y="94">örnekler, girdi</text>

      <rect class="n" x="164" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b" x="226" y="52">2. Mesaj listesi</text>
      <text class="t-xs t-mono" x="226" y="78">system: ...</text>
      <text class="t-xs t-mono" x="226" y="94">user: ...</text>

      <rect class="n" x="308" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b" x="370" y="52">3. Sohbet şablonu</text>
      <text class="t-xs t-mono" x="370" y="78">&lt;|im_start|&gt;</text>
      <text class="t-xs" x="370" y="94">roller özel</text>
      <text class="t-xs" x="370" y="110">token olur</text>

      <rect class="n" x="452" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b" x="514" y="52">4. Token'lar</text>
      <text class="t-xs t-mono" x="514" y="78">[872, 9601, ...]</text>
      <text class="t-xs" x="514" y="94">sayı dizisi</text>

      <rect class="n-tip" x="596" y="30" width="104" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="648" y="52">5. Model</text>
      <text class="t-xs t-on-tip" x="648" y="78">sonraki token'ı</text>
      <text class="t-xs t-on-tip" x="648" y="94">üretir</text>

      <path class="l" d="M144 78 H160" marker-end="url(#pea1-ah)" />
      <path class="l" d="M288 78 H304" marker-end="url(#pea1-ah)" />
      <path class="l" d="M432 78 H448" marker-end="url(#pea1-ah)" />
      <path class="l" d="M576 78 H592" marker-end="url(#pea1-ah)" />

      <path class="l l-dash" d="M514 126 V170" marker-end="url(#pea1-ah)" />

      <text class="t-sm t-b" x="360" y="190">Bağlam penceresi: girdi ve cevap aynı bütçeyi paylaşır</text>
      <rect class="n-info" x="20" y="210" width="150" height="50" rx="4" />
      <text class="t-xs t-on-info" x="95" y="235">sistem mesajı</text>
      <rect class="n" x="170" y="210" width="250" height="50" rx="4" />
      <text class="t-xs" x="295" y="235">sohbet geçmişi, belgeler, örnekler</text>
      <rect class="n-accent" x="420" y="210" width="130" height="50" rx="4" />
      <text class="t-xs t-on-accent" x="485" y="235">kullanıcı mesajı</text>
      <rect class="n-ghost" x="550" y="210" width="150" height="50" rx="4" />
      <text class="t-xs t-muted" x="625" y="235">cevap payı (boş)</text>

      <text class="t-xs t-muted t-start" x="20" y="285">Pencere dolarsa ya istek reddedilir ya da bir şeyler (genellikle eski turlar) atılır.</text>
      <text class="t-xs t-muted t-start" x="20" y="303">Token sayıları temsilidir; gerçek sayılar modelin token sözlüğüne bağlıdır.</text>
    </svg>
  </DiagramFrame>
</template>
