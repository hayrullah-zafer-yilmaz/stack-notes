<template>
  <DiagramFrame caption="Üç dilde gizli alan. C#'ın private'ını derleyici uygular; alan çalışma anında nesnede durur ve yansıma onu okuyabilir. TypeScript'in private'ını yalnızca tür denetleyicisi uygular; JavaScript'e çevrilince sıradan bir özellik olur. JavaScript'in # ile başlayan alanlarını ise motorun kendisi korur; sınıfın dışından erişen kod sözdizimi hatası alır ve hiçbir Object metodu onları göremez.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c305a-title c305a-desc">
      <title id="c305a-title">C# private, TypeScript private ve JavaScript # alanları</title>
      <desc id="c305a-desc">Dört satır ve üç sütunluk bir tablo. Sütunlar C# private, TypeScript private ve JavaScript # alan. Satırlar: kuralı kim uygular, çalışma anında alan ne olur, dışarıdan nesne.alan yazınca ne olur ve bir kaçış yolu var mı. C# için derleyici, yansıma ile okunabilir; TypeScript için tür denetleyicisi, sıradan özellik, köşeli parantezle erişim; JavaScript için motor, Object metotlarına görünmez, sözdizimi hatası, kaçış yolu yok.</desc>

      <rect class="n-accent" x="158" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="246" y="38">C# private</text>
      <rect class="n-warn" x="342" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-warn" x="430" y="38">TypeScript private</text>
      <rect class="n-tip" x="526" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-tip" x="614" y="38">JavaScript #alan</text>

      <text class="t-xs t-muted t-start" x="20" y="88">kim uygular?</text>
      <rect class="n" x="158" y="68" width="176" height="40" rx="6" />
      <text class="t-xs" x="246" y="88">C# derleyicisi</text>
      <rect class="n" x="342" y="68" width="176" height="40" rx="6" />
      <text class="t-xs" x="430" y="88">tür denetleyicisi (tsc)</text>
      <rect class="n" x="526" y="68" width="176" height="40" rx="6" />
      <text class="t-xs" x="614" y="88">JavaScript motoru</text>

      <text class="t-xs t-muted t-start" x="20" y="140">çalışma anında</text>
      <rect class="n" x="158" y="118" width="176" height="44" rx="6" />
      <text class="t-xs" x="246" y="133">alan nesnede durur,</text>
      <text class="t-xs" x="246" y="149">yansıma okuyabilir</text>
      <rect class="n" x="342" y="118" width="176" height="44" rx="6" />
      <text class="t-xs" x="430" y="133">sıradan özellik olur,</text>
      <text class="t-xs" x="430" y="149">Object.keys ve JSON görür</text>
      <rect class="n" x="526" y="118" width="176" height="44" rx="6" />
      <text class="t-xs" x="614" y="133">nesnede durur, ama</text>
      <text class="t-xs" x="614" y="149">Object metotları görmez</text>

      <text class="t-xs t-muted t-start" x="20" y="194">dışarıdan</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="210">nesne.alan</text>
      <rect class="n" x="158" y="172" width="176" height="44" rx="6" />
      <text class="t-xs" x="246" y="187">derleme hatası</text>
      <text class="t-xs t-mono" x="246" y="203">CS0122</text>
      <rect class="n" x="342" y="172" width="176" height="44" rx="6" />
      <text class="t-xs" x="430" y="187">tsc reddeder,</text>
      <text class="t-xs" x="430" y="203">node yine çalıştırır</text>
      <rect class="n" x="526" y="172" width="176" height="44" rx="6" />
      <text class="t-xs" x="614" y="187">dosya hiç çalışmaz:</text>
      <text class="t-xs t-mono" x="614" y="203">SyntaxError</text>

      <text class="t-xs t-muted t-start" x="20" y="248">kaçış yolu</text>
      <rect class="n-warn" x="158" y="226" width="176" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="246" y="241">yansıma:</text>
      <text class="t-xs t-mono t-on-warn" x="246" y="257">GetField("_bakiye")</text>
      <rect class="n-warn" x="342" y="226" width="176" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="430" y="241">köşeli parantez:</text>
      <text class="t-xs t-mono t-on-warn" x="430" y="257">hesap["bakiye"]</text>
      <rect class="n-tip" x="526" y="226" width="176" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="614" y="248">yok</text>
    </svg>
  </DiagramFrame>
</template>
