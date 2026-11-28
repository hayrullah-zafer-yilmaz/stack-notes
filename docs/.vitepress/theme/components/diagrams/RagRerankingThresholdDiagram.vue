<template>
  <DiagramFrame caption="Eşikle seçim. Soldaki soruda beş parça 0,30 eşiğini geçer ve üst sınır beş olduğu için hepsi bağlama girer; altındakiler elenir. Sağdaki soruda hiçbir parça eşiğe ulaşmaz: bağlam boş kalır ve kod LLM'i çağırmadan cevabın belgelerde olmadığını söyler. Puanlar elle yazılmıştır.">
    <svg viewBox="0 0 720 312" role="img" aria-labelledby="r09b-title r09b-desc">
      <title id="r09b-title">Yeniden sıralayıcı puanına eşik koymak</title>
      <desc id="r09b-desc">İki çubuk grafik. Solda yıllık izin devri sorusunun sekiz adayı: p7 0,94, p12 0,87, p3 0,41, p1 0,35, p2 0,30 eşiği geçer ve bağlama girer; p4, p9 ve p5 elenir. Sağda şirket aracı sorusunun dört adayı 0,12 ile 0,03 arasında kalır, hiçbiri eşiği geçmez; bağlam boştur ve LLM çağrılmaz.</desc>

      <text class="t-sm t-b" x="190" y="24">Soru 1: yıllık izin devri</text>
      <text class="t-sm t-b" x="550" y="24">Soru 2: şirket aracı</text>

      <rect class="n-accent" x="52" y="88" width="26" height="132" rx="3" />
      <rect class="n-accent" x="88" y="98" width="26" height="122" rx="3" />
      <rect class="n-accent" x="124" y="163" width="26" height="57" rx="3" />
      <rect class="n-accent" x="160" y="171" width="26" height="49" rx="3" />
      <rect class="n-accent" x="196" y="178" width="26" height="42" rx="3" />
      <rect class="n" x="232" y="182" width="26" height="38" rx="3" />
      <rect class="n" x="268" y="189" width="26" height="31" rx="3" />
      <rect class="n" x="304" y="195" width="26" height="25" rx="3" />

      <path class="l l-thin" d="M40 220 H340" />
      <path class="l-warn l-dash" d="M40 178 H330" />
      <text class="t-xs t-warn t-start" x="334" y="178">eşik 0,30</text>

      <text class="t-xs t-muted" x="65" y="234">p7</text>
      <text class="t-xs t-muted" x="101" y="234">p12</text>
      <text class="t-xs t-muted" x="137" y="234">p3</text>
      <text class="t-xs t-muted" x="173" y="234">p1</text>
      <text class="t-xs t-muted" x="209" y="234">p2</text>
      <text class="t-xs t-muted" x="245" y="234">p4</text>
      <text class="t-xs t-muted" x="281" y="234">p9</text>
      <text class="t-xs t-muted" x="317" y="234">p5</text>
      <text class="t-xs" x="65" y="248">0,94</text>
      <text class="t-xs" x="101" y="248">0,87</text>
      <text class="t-xs" x="137" y="248">0,41</text>
      <text class="t-xs" x="173" y="248">0,35</text>
      <text class="t-xs" x="209" y="248">0,30</text>
      <text class="t-xs" x="245" y="248">0,27</text>
      <text class="t-xs" x="281" y="248">0,22</text>
      <text class="t-xs" x="317" y="248">0,18</text>

      <path class="l-accent" d="M52 262 H222" />
      <text class="t-xs t-b t-accent" x="137" y="278">bağlama giren: 5 parça</text>
      <path class="l l-thin" d="M232 262 H330" />
      <text class="t-xs t-muted" x="281" y="278">elenen</text>

      <rect class="n" x="430" y="203" width="26" height="17" rx="3" />
      <rect class="n" x="466" y="207" width="26" height="13" rx="3" />
      <rect class="n" x="502" y="210" width="26" height="10" rx="3" />
      <rect class="n" x="538" y="216" width="26" height="4" rx="3" />

      <path class="l l-thin" d="M418 220 H600" />
      <path class="l-warn l-dash" d="M418 178 H590" />
      <text class="t-xs t-warn t-start" x="596" y="178">eşik 0,30</text>

      <text class="t-xs t-muted" x="443" y="234">p21</text>
      <text class="t-xs t-muted" x="479" y="234">p8</text>
      <text class="t-xs t-muted" x="515" y="234">p30</text>
      <text class="t-xs t-muted" x="551" y="234">p6</text>
      <text class="t-xs" x="443" y="248">0,12</text>
      <text class="t-xs" x="479" y="248">0,09</text>
      <text class="t-xs" x="515" y="248">0,07</text>
      <text class="t-xs" x="551" y="248">0,03</text>

      <rect class="n-warn" x="420" y="260" width="260" height="44" rx="8" />
      <text class="t-xs t-b t-on-warn" x="550" y="275">Bağlam boş: LLM çağrılmaz</text>
      <text class="t-xs t-on-warn" x="550" y="291">"Belgelerde bu sorunun cevabı yok."</text>
    </svg>
  </DiagramFrame>
</template>
