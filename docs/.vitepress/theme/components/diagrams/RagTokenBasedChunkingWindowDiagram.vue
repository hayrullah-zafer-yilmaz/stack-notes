<template>
  <DiagramFrame caption="Token pencereleri üç adımda kurulur: metin token kimliklerine kodlanır, kimlik listesi N token'lık pencerelere kesilir ve her pencere metne geri çözülür. Bayt düzeyindeki bir tokenizer iki baytlık bir harfi iki token'a koyduysa ve pencere sınırı aralarına düşerse, iki parça da yarım bir karakterle kalır ve yarım karakter değiştirme karakterine dönüşür. Örnek metinde gpt2 kodlamasıyla 11 sınır böyle düştü, cl100k ve o200k ile hiç düşmedi.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r05n-title r05n-desc">
      <title id="r05n-title">Kodla, kes, geri çöz</title>
      <desc id="r05n-desc">Üstte dört kutu ve aralarında oklar: metin, kodla, N token'lık pencere, geri çöz. Altta gpt2 kodlamasıyla " İzin" sözcüğünün token'ları: boşluk ve C4 baytı, B0 baytı, zin. İ harfinin iki baytı iki ayrı token'da. Pencere sınırı bu iki token'ın arasına düşüyor; birinci parça değiştirme karakteriyle bitiyor, ikinci parça değiştirme karakteri ve zin ile başlıyor.</desc>
      <defs>
        <marker id="r05n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="24" width="130" height="50" rx="6" />
      <text class="t-sm t-b" x="85" y="44">metin</text>
      <text class="t-xs t-muted" x="85" y="60">karakterler</text>

      <rect class="n-info" x="190" y="24" width="130" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="255" y="44">kodla</text>
      <text class="t-xs t-on-info" x="255" y="60">token kimlikleri</text>

      <rect class="n-accent" x="360" y="24" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="435" y="44">N token'lık pencere</text>
      <text class="t-xs t-on-accent" x="435" y="60">kimlik listesini kes</text>

      <rect class="n-tip" x="550" y="24" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="44">geri çöz</text>
      <text class="t-xs t-on-tip" x="625" y="60">parça metni</text>

      <path class="l" d="M152 49 H186" marker-end="url(#r05n-ah)" />
      <path class="l" d="M322 49 H356" marker-end="url(#r05n-ah)" />
      <path class="l" d="M512 49 H546" marker-end="url(#r05n-ah)" />

      <text class="t-sm t-b t-start" x="20" y="108">Sınır bir harfin ortasına düşerse (gpt2 kodlaması)</text>

      <text class="t-xs t-danger" x="178" y="128">pencere sınırı</text>
      <rect class="n-plain" x="20" y="140" width="60" height="30" rx="4" />
      <text class="t-sm t-mono" x="50" y="155">#</text>
      <rect class="n-info" x="84" y="140" width="90" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="129" y="155">␣ C4</text>
      <rect class="n-info" x="182" y="140" width="90" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="227" y="155">B0</text>
      <rect class="n-plain" x="276" y="140" width="90" height="30" rx="4" />
      <text class="t-sm t-mono" x="321" y="155">zin</text>
      <rect class="n-plain" x="370" y="140" width="90" height="30" rx="4" />
      <text class="t-sm t-mono" x="415" y="155">␣ ve</text>
      <path class="l-danger" d="M178 134 V178" />

      <path class="l-warn" d="M84 182 H272 M84 178 V182 M272 178 V182" />
      <text class="t-xs t-warn" x="178" y="196">"İ" harfi iki bayt: C4 B0</text>

      <rect class="n-danger" x="20" y="214" width="250" height="30" rx="4" />
      <text class="t-sm t-mono t-on-danger" x="145" y="229">parça 1: "# �"</text>
      <rect class="n-danger" x="290" y="214" width="250" height="30" rx="4" />
      <text class="t-sm t-mono t-on-danger" x="415" y="229">parça 2: "�zin ve …"</text>

      <text class="t-xs t-muted" x="360" y="276">Örnek metinde böyle sınır: gpt2 ile 11, cl100k ve o200k ile 0</text>
    </svg>
  </DiagramFrame>
</template>
