<template>
  <DiagramFrame caption="Türkçede i ve ı iki ayrı harftir ve büyük harfleri de ayrıdır: i ↔ İ, ı ↔ I. Unicode'un varsayılan eşlemesi ise İngilizce gibi tek bir i–I çifti varsayar. Bu yüzden toUpperCase ve toLowerCase Türkçe metinde yanlış sonuç verir; İ küçültüldüğünde i'nin üstüne ayrıca birleşen bir nokta (U+0307) eklenir ve metnin uzunluğu değişir. Türkçe metin için toLocaleUpperCase('tr-TR') ve toLocaleLowerCase('tr-TR') kullanılmalıdır.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="b10-title b10-desc">
      <title id="b10-title">Türkçe i, ı, İ, I harflerinin büyük-küçük harf dönüşümü</title>
      <desc id="b10-desc">İki panel. Sol panel Türkçe kuralları gösterir: i büyüyünce İ, ı büyüyünce I, İ küçülünce i, I küçülünce ı olur; TITLE küçültülünce tıtle olur. Sağ panel varsayılan Unicode eşlemesini gösterir: i büyüyünce I olur, oysa Türkçede İ olmalıdır; ı büyüyünce I olur, bu doğrudur; İ küçülünce i artı birleşen nokta olmak üzere iki karakter olur; I küçülünce i olur, oysa Türkçede ı olmalıdır; TITLE küçültülünce title olur.</desc>
      <defs>
        <marker id="b10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="b10-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="b10-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="b10-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <rect class="n-plain" x="20" y="8" width="330" height="340" rx="8" />
      <text class="t-sm t-b" x="185" y="26">Türkçe kurallar (tr-TR)</text>
      <text class="t-xs t-mono t-muted" x="185" y="44">toLocaleUpperCase('tr-TR')</text>
      <text class="t-xs t-mono t-muted" x="185" y="58">toLocaleLowerCase('tr-TR')</text>
      <text class="t-xs t-b t-start" x="36" y="80">Büyük harfe</text>
      <text class="t-xs t-b t-start" x="36" y="202">Küçük harfe</text>
      <rect class="n" x="60" y="90" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="84" y="110">i</text>
      <path class="l-tip" d="M112 110 H256" marker-end="url(#b10-ah-tip)" />
      <text class="t-xs t-tip" x="184" y="100">noktalı çift</text>
      <rect class="n-tip" x="262" y="90" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="286" y="110">İ</text>
      <rect class="n" x="60" y="140" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="84" y="160">ı</text>
      <path class="l-tip" d="M112 160 H256" marker-end="url(#b10-ah-tip)" />
      <text class="t-xs t-tip" x="184" y="150">noktasız çift</text>
      <rect class="n-tip" x="262" y="140" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="286" y="160">I</text>
      <rect class="n" x="60" y="212" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="84" y="232">İ</text>
      <path class="l-tip" d="M112 232 H256" marker-end="url(#b10-ah-tip)" />
      <text class="t-xs t-tip" x="184" y="222">noktalı çift</text>
      <rect class="n-tip" x="262" y="212" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="286" y="232">i</text>
      <rect class="n" x="60" y="262" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="84" y="282">I</text>
      <path class="l-tip" d="M112 282 H256" marker-end="url(#b10-ah-tip)" />
      <text class="t-xs t-tip" x="184" y="272">noktasız çift</text>
      <rect class="n-tip" x="262" y="262" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="286" y="282">ı</text>
      <text class="t-xs t-mono" x="185" y="326">'TITLE' → 'tıtle'   'istanbul' → 'İSTANBUL'</text>
      <rect class="n-plain" x="370" y="8" width="330" height="340" rx="8" />
      <text class="t-sm t-b" x="535" y="26">Varsayılan Unicode eşlemesi</text>
      <text class="t-xs t-mono t-muted" x="535" y="44">toUpperCase()</text>
      <text class="t-xs t-mono t-muted" x="535" y="58">toLowerCase()</text>
      <text class="t-xs t-b t-start" x="386" y="80">Büyük harfe</text>
      <text class="t-xs t-b t-start" x="386" y="202">Küçük harfe</text>
      <rect class="n" x="410" y="90" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="434" y="110">i</text>
      <path class="l-warn" d="M462 110 H606" marker-end="url(#b10-ah-warn)" />
      <text class="t-xs t-warn" x="534" y="100">Türkçede İ olmalı</text>
      <rect class="n-warn" x="612" y="90" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="636" y="110">I</text>
      <rect class="n" x="410" y="140" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="434" y="160">ı</text>
      <path class="l-tip" d="M462 160 H606" marker-end="url(#b10-ah-tip)" />
      <text class="t-xs t-tip" x="534" y="150">doğru</text>
      <rect class="n-tip" x="612" y="140" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="636" y="160">I</text>
      <rect class="n" x="410" y="212" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="434" y="232">İ</text>
      <path class="l-danger" d="M462 232 H606" marker-end="url(#b10-ah-danger)" />
      <text class="t-xs t-danger" x="534" y="222">i + U+0307: 2 karakter</text>
      <rect class="n-danger" x="612" y="212" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-danger" x="636" y="232">i̇</text>
      <rect class="n" x="410" y="262" width="48" height="40" rx="6" />
      <text class="t-lg t-mono" x="434" y="282">I</text>
      <path class="l-warn" d="M462 282 H606" marker-end="url(#b10-ah-warn)" />
      <text class="t-xs t-warn" x="534" y="272">Türkçede ı olmalı</text>
      <rect class="n-warn" x="612" y="262" width="48" height="40" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="636" y="282">i</text>
      <text class="t-xs t-mono" x="535" y="326">'TITLE' → 'title'   'istanbul' → 'ISTANBUL'</text>
    </svg>
  </DiagramFrame>
</template>
