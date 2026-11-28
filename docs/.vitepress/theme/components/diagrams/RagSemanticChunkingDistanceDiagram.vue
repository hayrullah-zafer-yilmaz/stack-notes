<template>
  <DiagramFrame caption="Örnek metindeki ardışık cümle çiftlerinin uzaklıkları (oyuncak vektörlerle, sayfadaki kodun çıktısı). En büyük iki uzaklık, 1,00, tam olarak bölüm geçişlerine düşüyor. 80. yüzdelik eşiği (0,874) yalnızca bu iki geçişi seçer ve metni üç bölüme ayırır. 95. yüzdelik eşiği 1,00'a eşit olur; hiçbir uzaklık eşikten büyük olmadığı için hiç kesme yapılmaz.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r05i-title r05i-desc">
      <title id="r05i-title">Ardışık cümle uzaklıkları ve eşikler</title>
      <desc id="r05i-desc">On bir çubuklu bir grafik. Çubuklar 0→1'den 10→11'e kadar ardışık cümle çiftlerinin uzaklığını gösterir: 0,71; 0,73; 0,82; 0,71; 1,00; 0,83; 0,86; 0,87; 1,00; 0,66; 0,86. 4→5 ve 8→9 çubukları 1,00 ile en yüksektir ve kırmızıdır. 0,874 yüksekliğinde kesikli bir çizgi 80. yüzdelik eşiğini, 1,00 yüksekliğinde kesikli bir çizgi 95. yüzdelik eşiğini gösterir. Altta çubuklar Yıllık izin, Hastalık izni ve Uzaktan çalışma bölümlerine göre gruplanmıştır.</desc>

      <path class="l-axis" d="M60 230 H704" />
      <path class="l l-thin" d="M60 50 V230" />
      <text class="t-xs t-muted t-end" x="54" y="230">0</text>
      <text class="t-xs t-muted t-end" x="54" y="140">0,5</text>
      <text class="t-xs t-muted t-end" x="54" y="50">1,0</text>

      <rect class="n-info" x="75" y="102" width="36" height="128" rx="3" />
      <text class="t-xs t-on-info" x="93" y="114">0,71</text>
      <text class="t-xs t-muted" x="93" y="244">0→1</text>
      <rect class="n-info" x="133" y="99" width="36" height="131" rx="3" />
      <text class="t-xs t-on-info" x="151" y="111">0,73</text>
      <text class="t-xs t-muted" x="151" y="244">1→2</text>
      <rect class="n-info" x="191" y="82" width="36" height="148" rx="3" />
      <text class="t-xs t-on-info" x="209" y="94">0,82</text>
      <text class="t-xs t-muted" x="209" y="244">2→3</text>
      <rect class="n-info" x="249" y="102" width="36" height="128" rx="3" />
      <text class="t-xs t-on-info" x="267" y="114">0,71</text>
      <text class="t-xs t-muted" x="267" y="244">3→4</text>
      <rect class="n-danger" x="307" y="50" width="36" height="180" rx="3" />
      <text class="t-xs t-b t-on-danger" x="325" y="62">1,00</text>
      <text class="t-xs t-muted" x="325" y="244">4→5</text>
      <rect class="n-info" x="365" y="81" width="36" height="149" rx="3" />
      <text class="t-xs t-on-info" x="383" y="93">0,83</text>
      <text class="t-xs t-muted" x="383" y="244">5→6</text>
      <rect class="n-info" x="423" y="75" width="36" height="155" rx="3" />
      <text class="t-xs t-on-info" x="441" y="87">0,86</text>
      <text class="t-xs t-muted" x="441" y="244">6→7</text>
      <rect class="n-info" x="481" y="73" width="36" height="157" rx="3" />
      <text class="t-xs t-on-info" x="499" y="85">0,87</text>
      <text class="t-xs t-muted" x="499" y="244">7→8</text>
      <rect class="n-danger" x="539" y="50" width="36" height="180" rx="3" />
      <text class="t-xs t-b t-on-danger" x="557" y="62">1,00</text>
      <text class="t-xs t-muted" x="557" y="244">8→9</text>
      <rect class="n-info" x="597" y="111" width="36" height="119" rx="3" />
      <text class="t-xs t-on-info" x="615" y="123">0,66</text>
      <text class="t-xs t-muted" x="615" y="244">9→10</text>
      <rect class="n-info" x="655" y="75" width="36" height="155" rx="3" />
      <text class="t-xs t-on-info" x="673" y="87">0,86</text>
      <text class="t-xs t-muted" x="673" y="244">10→11</text>

      <path class="l-warn l-dash" d="M60 50 H704" />
      <text class="t-xs t-b t-warn t-start" x="64" y="38">95. yüzdelik: 1,00 → hiç kesme yok</text>
      <path class="l-accent l-dash" d="M60 72.7 H704" />
      <text class="t-xs t-b t-accent t-start" x="64" y="62">80. yüzdelik: 0,874 → 2 kesme</text>

      <path class="l l-thin" d="M71 256 H289" />
      <text class="t-xs t-b" x="180" y="272">Yıllık izin içinde</text>
      <path class="l l-thin" d="M361 256 H521" />
      <text class="t-xs t-b" x="441" y="272">Hastalık izni içinde</text>
      <path class="l l-thin" d="M593 256 H695" />
      <text class="t-xs t-b" x="644" y="272">Uzaktan içinde</text>
    </svg>
  </DiagramFrame>
</template>
