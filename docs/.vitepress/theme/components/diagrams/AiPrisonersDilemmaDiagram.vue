<template>
  <DiagramFrame caption="Mahkum ikilemi kazanç tablosu. Her hücrede önce A'nın, sonra B'nin puanı yazar. Karşı taraf ne yaparsa yapsın ihanet etmek bir oyuncuya her zaman daha fazla puan getirir, bu yüzden iki rasyonel oyuncu da ihanet eder. Oysa ikisi de iş birliği yapsaydı ikisi de daha iyi durumda olurdu.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzg7-title yzg7-desc">
      <title id="yzg7-title">Mahkum ikilemi kazanç tablosu</title>
      <desc id="yzg7-desc">İki satır ve iki sütunluk bir tablo vardır. Satırlar A'nın, sütunlar B'nin seçimidir: iş birliği ya da ihanet. İkisi de iş birliği yaparsa üçer puan, biri ihanet edip öteki iş birliği yaparsa ihanet eden beş, öteki sıfır puan, ikisi de ihanet ederse birer puan alır. İkisinin de ihanet ettiği hücre denge olarak işaretlidir.</desc>

      <text class="t-xs t-muted" x="120" y="40">(A'nın puanı, B'nin puanı)</text>
      <text class="t-b" x="330" y="50">B iş birliği yapar</text>
      <text class="t-b" x="540" y="50">B ihanet eder</text>

      <text class="t-b t-end" x="215" y="106">A iş birliği</text>
      <text class="t-b t-end" x="215" y="124">yapar</text>
      <text class="t-b t-end" x="215" y="215">A ihanet eder</text>

      <rect class="n-tip" x="230" y="70" width="200" height="90" rx="6" />
      <text class="t-lg t-on-tip" x="330" y="102">3, 3</text>
      <text class="t-xs t-on-tip" x="330" y="128">ödül: ikisi de kazanır</text>

      <rect class="n" x="440" y="70" width="200" height="90" rx="6" />
      <text class="t-lg" x="540" y="102">0, 5</text>
      <text class="t-xs t-muted" x="540" y="128">A kandırılır, B kazanır</text>

      <rect class="n" x="230" y="170" width="200" height="90" rx="6" />
      <text class="t-lg" x="330" y="202">5, 0</text>
      <text class="t-xs t-muted" x="330" y="228">A kazanır, B kandırılır</text>

      <rect class="n-danger" x="440" y="170" width="200" height="90" rx="6" />
      <text class="t-lg t-on-danger" x="540" y="202">1, 1</text>
      <text class="t-xs t-on-danger" x="540" y="228">ceza: denge burada kurulur</text>

      <text class="t-xs t-muted" x="435" y="290">B ne yaparsa yapsın, A ihanet ederek daha çok puan alır (5 &gt; 3 ve 1 &gt; 0).</text>
      <text class="t-xs t-muted" x="435" y="310">Ama ikisi de ihanet edince, ikisi de iş birliğindekinden kötü durumdadır (1 &lt; 3).</text>
    </svg>
  </DiagramFrame>
</template>
