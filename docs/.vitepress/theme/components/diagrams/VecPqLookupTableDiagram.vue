<template>
  <DiagramFrame caption="Asimetrik uzaklık hesabı (ADC) için arama tablosu, sayfadaki örneğin gerçek sayılarıyla. Sorgu gelince her alt vektörü kendi kod kitabındaki 16 merkezin her birine olan kare uzaklıkla bir satıra yazılır: 4 × 16 = 64 küçük hesap. Bundan sonra veritabanındaki her kod için uzaklık, koddaki sayıların gösterdiği dört hücreyi okuyup toplamaktır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcg6-title vcg6-desc">
      <title id="vcg6-title">ADC arama tablosu ve bir kodun tahmini uzaklığı</title>
      <desc id="vcg6-desc">Dört satır ve on altı sütunlu bir sayı tablosu. Satırlar alt vektörleri, sütunlar kod kitabındaki merkezleri gösterir. Kod 3, 11, 1, 15'e karşılık gelen dört hücre vurgulu. Altta bu dört değerin toplamının 0,929 olduğu, gerçek kare uzaklığın ise 0,810 olduğu yazar.</desc>
      <text class="t-xs t-muted t-start" x="20" y="38">merkez →</text>
      <text class="t-xs t-muted" x="136" y="38">0</text>
      <text class="t-xs t-muted" x="172" y="38">1</text>
      <text class="t-xs t-muted" x="208" y="38">2</text>
      <text class="t-xs t-muted" x="244" y="38">3</text>
      <text class="t-xs t-muted" x="280" y="38">4</text>
      <text class="t-xs t-muted" x="316" y="38">5</text>
      <text class="t-xs t-muted" x="352" y="38">6</text>
      <text class="t-xs t-muted" x="388" y="38">7</text>
      <text class="t-xs t-muted" x="424" y="38">8</text>
      <text class="t-xs t-muted" x="460" y="38">9</text>
      <text class="t-xs t-muted" x="496" y="38">10</text>
      <text class="t-xs t-muted" x="532" y="38">11</text>
      <text class="t-xs t-muted" x="568" y="38">12</text>
      <text class="t-xs t-muted" x="604" y="38">13</text>
      <text class="t-xs t-muted" x="640" y="38">14</text>
      <text class="t-xs t-muted" x="676" y="38">15</text>
      <text class="t-xs t-b t-start" x="20" y="66">alt vektör 1</text>
      <rect class="n-plain" x="118" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="136" y="66">0,09</text>
      <rect class="n-plain" x="154" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="172" y="66">0,27</text>
      <rect class="n-plain" x="190" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="208" y="66">0,09</text>
      <rect class="n-plain" x="262" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="280" y="66">0,52</text>
      <rect class="n-plain" x="298" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="316" y="66">0,68</text>
      <rect class="n-plain" x="334" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="352" y="66">0,26</text>
      <rect class="n-plain" x="370" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="388" y="66">0,26</text>
      <rect class="n-plain" x="406" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="424" y="66">0,09</text>
      <rect class="n-plain" x="442" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="460" y="66">0,09</text>
      <rect class="n-plain" x="478" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="496" y="66">0,02</text>
      <rect class="n-plain" x="514" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="532" y="66">0,00</text>
      <rect class="n-plain" x="550" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="568" y="66">0,32</text>
      <rect class="n-plain" x="586" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="604" y="66">0,10</text>
      <rect class="n-plain" x="622" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="640" y="66">0,53</text>
      <rect class="n-plain" x="658" y="52" width="36" height="28" />
      <text class="t-xs t-mono" x="676" y="66">0,55</text>
      <text class="t-xs t-b t-start" x="20" y="94">alt vektör 2</text>
      <rect class="n-plain" x="118" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="136" y="94">0,11</text>
      <rect class="n-plain" x="154" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="172" y="94">0,25</text>
      <rect class="n-plain" x="190" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="208" y="94">0,18</text>
      <rect class="n-plain" x="226" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="244" y="94">0,80</text>
      <rect class="n-plain" x="262" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="280" y="94">0,77</text>
      <rect class="n-plain" x="298" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="316" y="94">0,30</text>
      <rect class="n-plain" x="334" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="352" y="94">0,40</text>
      <rect class="n-plain" x="370" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="388" y="94">0,26</text>
      <rect class="n-plain" x="406" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="424" y="94">0,41</text>
      <rect class="n-plain" x="442" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="460" y="94">0,07</text>
      <rect class="n-plain" x="478" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="496" y="94">0,60</text>
      <rect class="n-plain" x="550" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="568" y="94">0,12</text>
      <rect class="n-plain" x="586" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="604" y="94">0,78</text>
      <rect class="n-plain" x="622" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="640" y="94">0,08</text>
      <rect class="n-plain" x="658" y="80" width="36" height="28" />
      <text class="t-xs t-mono" x="676" y="94">0,51</text>
      <text class="t-xs t-b t-start" x="20" y="122">alt vektör 3</text>
      <rect class="n-plain" x="118" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="136" y="122">0,24</text>
      <rect class="n-plain" x="190" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="208" y="122">0,64</text>
      <rect class="n-plain" x="226" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="244" y="122">0,19</text>
      <rect class="n-plain" x="262" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="280" y="122">0,71</text>
      <rect class="n-plain" x="298" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="316" y="122">0,56</text>
      <rect class="n-plain" x="334" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="352" y="122">0,42</text>
      <rect class="n-plain" x="370" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="388" y="122">0,44</text>
      <rect class="n-plain" x="406" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="424" y="122">0,05</text>
      <rect class="n-plain" x="442" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="460" y="122">0,04</text>
      <rect class="n-plain" x="478" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="496" y="122">0,42</text>
      <rect class="n-plain" x="514" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="532" y="122">0,01</text>
      <rect class="n-plain" x="550" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="568" y="122">0,51</text>
      <rect class="n-plain" x="586" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="604" y="122">1,02</text>
      <rect class="n-plain" x="622" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="640" y="122">0,16</text>
      <rect class="n-plain" x="658" y="108" width="36" height="28" />
      <text class="t-xs t-mono" x="676" y="122">0,78</text>
      <text class="t-xs t-b t-start" x="20" y="150">alt vektör 4</text>
      <rect class="n-plain" x="118" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="136" y="150">0,68</text>
      <rect class="n-plain" x="154" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="172" y="150">0,32</text>
      <rect class="n-plain" x="190" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="208" y="150">0,04</text>
      <rect class="n-plain" x="226" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="244" y="150">0,05</text>
      <rect class="n-plain" x="262" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="280" y="150">0,05</text>
      <rect class="n-plain" x="298" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="316" y="150">0,46</text>
      <rect class="n-plain" x="334" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="352" y="150">0,37</text>
      <rect class="n-plain" x="370" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="388" y="150">0,34</text>
      <rect class="n-plain" x="406" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="424" y="150">0,08</text>
      <rect class="n-plain" x="442" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="460" y="150">0,16</text>
      <rect class="n-plain" x="478" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="496" y="150">0,11</text>
      <rect class="n-plain" x="514" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="532" y="150">0,36</text>
      <rect class="n-plain" x="550" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="568" y="150">0,01</text>
      <rect class="n-plain" x="586" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="604" y="150">0,19</text>
      <rect class="n-plain" x="622" y="136" width="36" height="28" />
      <text class="t-xs t-mono" x="640" y="150">0,18</text>
      <rect class="n-accent" x="226" y="52" width="36" height="28" />
      <text class="t-xs t-mono t-b t-on-accent" x="244" y="66">0,25</text>
      <rect class="n-accent" x="514" y="80" width="36" height="28" />
      <text class="t-xs t-mono t-b t-on-accent" x="532" y="94">0,00</text>
      <rect class="n-accent" x="154" y="108" width="36" height="28" />
      <text class="t-xs t-mono t-b t-on-accent" x="172" y="122">0,19</text>
      <rect class="n-accent" x="658" y="136" width="36" height="28" />
      <text class="t-xs t-mono t-b t-on-accent" x="676" y="150">0,49</text>
      <rect class="n" x="20" y="182" width="690" height="78" rx="6" />
      <text class="t-sm t-start" x="36" y="204">Veritabanındaki kod: <tspan class="t-mono t-b">[3, 11, 1, 15]</tspan></text>
      <text class="t-sm t-start" x="36" y="228">Tahmini kare uzaklık = 0,247 + 0,005 + 0,190 + 0,487 = <tspan class="t-b t-accent">0,929</tspan>   (gerçek: 0,810)</text>
      <text class="t-xs t-muted t-start" x="36" y="248">Kod başına 4 tablo okuması ve 3 toplama; vektörün kendisine hiç dokunulmaz.</text>
    </svg>
  </DiagramFrame>
</template>
