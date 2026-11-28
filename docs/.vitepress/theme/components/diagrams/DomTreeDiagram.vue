<template>
  <DiagramFrame caption="Tarayıcı HTML metnini ayrıştırarak (parse) bir düğüm ağacı kurar. Öğeler Element, metinler Text düğümü olur; class gibi nitelikler öğeye bağlı Attr nesneleridir. JavaScript HTML metniyle değil, bu ağaçla çalışır. Sadelik için girinti ve satır sonlarından oluşan boşluk metin düğümleri gösterilmemiştir.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="dt-title dt-desc">
      <title id="dt-title">HTML kaynağından DOM ağacına</title>
      <desc id="dt-desc">Solda küçük bir HTML belgesi, sağda bu belgeden oluşan DOM ağacı: Document kökü, html, head, title, body, h1, p ve b öğeleri ile metin düğümleri.</desc>
      <defs>
        <marker id="dt-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="250" height="320" rx="6" />
      <text class="t-xs t-muted t-start" x="36" y="34">index.html</text>
      <text class="t-sm t-mono t-start" x="36" y="62">&lt;html&gt;</text>
      <text class="t-sm t-mono t-start" x="52" y="88">&lt;head&gt;</text>
      <text class="t-sm t-mono t-start" x="68" y="114">&lt;title&gt;Notlar&lt;/title&gt;</text>
      <text class="t-sm t-mono t-start" x="52" y="140">&lt;/head&gt;</text>
      <text class="t-sm t-mono t-start" x="52" y="166">&lt;body&gt;</text>
      <text class="t-sm t-mono t-start" x="68" y="192">&lt;h1&gt;Merhaba&lt;/h1&gt;</text>
      <text class="t-sm t-mono t-start" x="68" y="218">&lt;p class="giris"&gt;</text>
      <text class="t-sm t-mono t-start" x="84" y="244">Selam &lt;b&gt;JS&lt;/b&gt;</text>
      <text class="t-sm t-mono t-start" x="68" y="270">&lt;/p&gt;</text>
      <text class="t-sm t-mono t-start" x="52" y="296">&lt;/body&gt;</text>
      <text class="t-sm t-mono t-start" x="36" y="322">&lt;/html&gt;</text>

      <text class="t-xs t-accent" x="298" y="166">parse</text>
      <path class="l-accent" d="M278 182 H316" marker-end="url(#dt-ah-accent)" />

      <path class="l l-thin" d="M340 50 V76 H358" />
      <path class="l l-thin" d="M368 76 V102 H386 M368 102 V180 H386" />
      <path class="l l-thin" d="M396 102 V128 H414" />
      <path class="l l-thin" d="M424 128 V154 H442" />
      <path class="l l-thin" d="M396 180 V206 H414 M396 206 V258 H414" />
      <path class="l l-thin" d="M424 206 V232 H442" />
      <path class="l l-thin" d="M424 258 V284 H442 M424 284 V310 H442" />
      <path class="l l-thin" d="M452 310 V336 H470" />

      <rect class="n-accent" x="330" y="40" width="96" height="20" rx="4" />
      <text class="t-sm t-b t-on-accent" x="378" y="50">document</text>
      <text class="t-xs t-muted t-end" x="704" y="50">Document</text>

      <rect class="n" x="358" y="66" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="406" y="76">html</text>
      <text class="t-xs t-muted t-end" x="704" y="76">Element</text>

      <rect class="n" x="386" y="92" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="434" y="102">head</text>
      <text class="t-xs t-muted t-end" x="704" y="102">Element</text>

      <rect class="n" x="414" y="118" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="462" y="128">title</text>
      <text class="t-xs t-muted t-end" x="704" y="128">Element</text>

      <rect class="n-tip" x="442" y="144" width="110" height="20" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="497" y="154">"Notlar"</text>
      <text class="t-xs t-muted t-end" x="704" y="154">Text</text>

      <rect class="n" x="386" y="170" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="434" y="180">body</text>
      <text class="t-xs t-muted t-end" x="704" y="180">Element</text>

      <rect class="n" x="414" y="196" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="462" y="206">h1</text>
      <text class="t-xs t-muted t-end" x="704" y="206">Element</text>

      <rect class="n-tip" x="442" y="222" width="110" height="20" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="497" y="232">"Merhaba"</text>
      <text class="t-xs t-muted t-end" x="704" y="232">Text</text>

      <rect class="n" x="414" y="248" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="462" y="258">p</text>
      <rect class="n-info" x="520" y="248" width="90" height="20" rx="4" />
      <text class="t-xs t-mono t-on-info" x="565" y="258">class="giris"</text>
      <text class="t-xs t-muted t-end" x="704" y="258">Element + Attr</text>

      <rect class="n-tip" x="442" y="274" width="110" height="20" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="497" y="284">"Selam "</text>
      <text class="t-xs t-muted t-end" x="704" y="284">Text</text>

      <rect class="n" x="442" y="300" width="96" height="20" rx="4" />
      <text class="t-sm t-mono" x="490" y="310">b</text>
      <text class="t-xs t-muted t-end" x="704" y="310">Element</text>

      <rect class="n-tip" x="470" y="326" width="110" height="20" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="525" y="336">"JS"</text>
      <text class="t-xs t-muted t-end" x="704" y="336">Text</text>
    </svg>
  </DiagramFrame>
</template>
