<template>
  <DiagramFrame caption="Dört temel ajan türü, basitten karmaşığa doğru bir merdiven gibi dizilir: her basamak bir öncekinin yapabildiklerine yeni bir yetenek ekler. Öğrenme ise ayrı bir basamak değildir; dört türün herhangi birine eklenebilen bir bileşendir.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="yzg3-title yzg3-desc">
      <title id="yzg3-title">Ajan türleri merdiveni</title>
      <desc id="yzg3-desc">Soldan sağa yükselen dört kutu vardır: basit refleks ajan, model tabanlı refleks ajan, hedef tabanlı ajan ve fayda tabanlı ajan. Her kutuda türün temel yeteneği ve anlatıldığı konu numarası yazar. Altta dört kutunun hepsinin altına uzanan öğrenen ajan bandı ve sağa doğru daha esnek ve daha karmaşık yazan bir ok bulunur.</desc>
      <defs>
        <marker id="yzg3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="150" width="160" height="100" rx="6" />
      <text class="t-b" x="100" y="170">Basit refleks</text>
      <text class="t-b" x="100" y="188">ajan</text>
      <text class="t-xs t-muted" x="100" y="208">yalnızca şimdiki</text>
      <text class="t-xs t-muted" x="100" y="222">algıya bakar</text>
      <text class="t-xs t-accent" x="100" y="238">3.37</text>

      <rect class="n" x="193" y="120" width="160" height="130" rx="6" />
      <text class="t-b" x="273" y="140">Model tabanlı</text>
      <text class="t-b" x="273" y="158">refleks ajan</text>
      <text class="t-xs t-muted" x="273" y="178">dünyanın bir iç</text>
      <text class="t-xs t-muted" x="273" y="192">modelini tutar</text>
      <text class="t-xs t-accent" x="273" y="238">3.37</text>

      <rect class="n" x="366" y="90" width="160" height="160" rx="6" />
      <text class="t-b" x="446" y="110">Hedef tabanlı</text>
      <text class="t-b" x="446" y="128">ajan</text>
      <text class="t-xs t-muted" x="446" y="148">hedefe götüren</text>
      <text class="t-xs t-muted" x="446" y="162">eylemleri arar</text>
      <text class="t-xs t-accent" x="446" y="238">3.38</text>

      <rect class="n-accent" x="539" y="60" width="160" height="190" rx="6" />
      <text class="t-b t-on-accent" x="619" y="80">Fayda tabanlı</text>
      <text class="t-b t-on-accent" x="619" y="98">ajan</text>
      <text class="t-xs t-on-accent" x="619" y="118">sonuçları puanlar,</text>
      <text class="t-xs t-on-accent" x="619" y="132">en iyisini seçer</text>
      <text class="t-xs t-on-accent" x="619" y="238">3.39</text>

      <rect class="n-tip" x="20" y="262" width="679" height="42" rx="6" />
      <text class="t-b t-on-tip" x="360" y="276">Öğrenen ajan · 3.40</text>
      <text class="t-xs t-on-tip" x="360" y="293">öğrenme bileşeni yukarıdaki türlerin herhangi birine eklenebilir</text>

      <path class="l" d="M20 322 H695" marker-end="url(#yzg3-ah)" />
      <text class="t-xs t-muted" x="360" y="338">daha esnek, daha karmaşık</text>
    </svg>
  </DiagramFrame>
</template>
