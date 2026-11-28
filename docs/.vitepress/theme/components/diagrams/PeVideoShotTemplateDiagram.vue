<template>
  <DiagramFrame caption="Metinden video üreten bir model için tek bir çekimin prompt'u. Solda prompt'un dört bölümü vardır: sahnenin düz yazıyla tarifi, kamera ve ışık, sırayla olan küçük aksiyonlar ve kısa bir diyalog. Model, boyut ve süre gibi ayarlar prompt metnine değil API parametrelerine yazılır. Her çekimde tek bir kamera hareketi ve tek bir ana aksiyon tutun.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="pef7-title pef7-desc">
      <title id="pef7-title">Bir video çekimi prompt'unun şablonu</title>
      <desc id="pef7-desc">Solda alt alta dört blok: sahne, sinematografi, aksiyonlar ve diyalog. Sinematografi bloğunda kamera ve ruh hali satırları, aksiyonlar bloğunda üç numaralı vuruş vardır. Sağ üstte model, size ve seconds parametrelerinin metne değil API çağrısına yazılması gerektiğini söyleyen bir kutu, sağ altta her çekimde tek kamera hareketi ve tek ana aksiyon kuralını özetleyen bir kutu vardır.</desc>

      <rect class="n" x="20" y="20" width="440" height="60" rx="6" />
      <text class="t-sm t-b t-start" x="36" y="40">Sahne</text>
      <text class="t-xs t-start" x="36" y="62">Sabah erken saatte boş bir fırın; tezgahta unlu bir hamur.</text>

      <rect class="n-info" x="20" y="92" width="440" height="70" rx="6" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="110">Sinematografi</text>
      <text class="t-xs t-start t-on-info" x="36" y="132">Kamera: orta plan, göz hizası, hamura doğru yavaş dolly</text>
      <text class="t-xs t-start t-on-info" x="36" y="150">Ruh hali: sakin, sıcak, altın sarısı pencere ışığı</text>

      <rect class="n-accent" x="20" y="174" width="440" height="84" rx="6" />
      <text class="t-sm t-b t-start t-on-accent" x="36" y="192">Aksiyonlar (vuruşlar)</text>
      <text class="t-xs t-start t-on-accent" x="36" y="212">1. Fırıncı hamuru iki eliyle bastırır.</text>
      <text class="t-xs t-start t-on-accent" x="36" y="230">2. Durur ve pencereye bakar.</text>
      <text class="t-xs t-start t-on-accent" x="36" y="248">3. Hafifçe gülümser.</text>

      <rect class="n" x="20" y="270" width="440" height="36" rx="6" />
      <text class="t-xs t-start" x="36" y="288">Diyalog: Fırıncı (alçak sesle): "Bugün de erkenciyiz."</text>

      <rect class="n-warn" x="490" y="20" width="210" height="150" rx="6" />
      <text class="t-b t-on-warn" x="595" y="44">API parametreleri</text>
      <text class="t-sm t-mono t-on-warn" x="595" y="74">model</text>
      <text class="t-sm t-mono t-on-warn" x="595" y="96">size</text>
      <text class="t-sm t-mono t-on-warn" x="595" y="118">seconds</text>
      <text class="t-xs t-on-warn" x="595" y="148">prompt metnine yazılmaz</text>

      <rect class="n-tip" x="490" y="186" width="210" height="120" rx="6" />
      <text class="t-b t-on-tip" x="595" y="210">Bir çekimde</text>
      <text class="t-xs t-on-tip" x="595" y="236">tek kamera hareketi</text>
      <text class="t-xs t-on-tip" x="595" y="256">tek ana aksiyon</text>
      <text class="t-xs t-on-tip" x="595" y="276">kısa klip, daha uysal sonuç</text>
    </svg>
  </DiagramFrame>
</template>
