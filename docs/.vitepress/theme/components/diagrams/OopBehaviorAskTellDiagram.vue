<template>
  <DiagramFrame caption="Sorma, söyle. Solda çağıran kod kartın bakiyesini okur, kararı kendisi verir ve bakiyeyi dışarıdan yazar; kural kartta olmadığı için her çağıran onu yeniden yazmak zorundadır. Sağda çağıran yalnızca Harca(80) der; kuralı kart denetler ve sonucu bildirir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ope9-title ope9-desc">
      <title id="ope9-title">Hediye kartında sorma ve söyleme yaklaşımları</title>
      <desc id="ope9-desc">Solda Sor başlığı: çağıran kod kutusunda if kart.Bakiye büyük eşit 80 ve kart.Bakiye eksi eşit 80 satırları; aşağıdaki HediyeKarti kutusunda get ve set olan Bakiye var, kuralı yok. Aralarında oku ve yaz okları. Sağda Söyle başlığı: çağıran kod kart.Harca(80) çağırıyor; aşağıdaki HediyeKarti kutusunda kuralı denetleyen Harca metodu ve private set Bakiye var. Aralarında Harca(80) ve true okları.</desc>
      <defs>
        <marker id="ope9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope9-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope9-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-warn" x="180" y="18">Sor: karar çağıranda</text>
      <text class="t-sm t-b t-tip" x="540" y="18">Söyle: karar nesnede</text>

      <rect class="n" x="30" y="36" width="300" height="96" rx="8" />
      <text class="t-xs t-muted" x="180" y="54">çağıran kod</text>
      <text class="t-xs t-mono t-start" x="50" y="82">if (kart.Bakiye &gt;= 80)</text>
      <text class="t-xs t-mono t-start" x="74" y="104">kart.Bakiye -= 80;</text>

      <path class="l" d="M110 196 V136" marker-end="url(#ope9-ah)" />
      <text class="t-xs t-start" x="118" y="166">oku</text>
      <path class="l-warn" d="M250 132 V192" marker-end="url(#ope9-ahw)" />
      <text class="t-xs t-warn t-start" x="258" y="166">yaz</text>

      <rect class="n" x="30" y="196" width="300" height="72" rx="8" />
      <text class="t-sm t-b" x="180" y="214">HediyeKarti</text>
      <text class="t-xs t-mono" x="180" y="236">Bakiye { get; set; }</text>
      <text class="t-xs t-muted" x="180" y="255">kuralı yok, yalnızca veri</text>

      <text class="t-xs t-warn" x="180" y="288">kural her çağıranda yeniden yazılır</text>

      <rect class="n" x="390" y="36" width="300" height="96" rx="8" />
      <text class="t-xs t-muted" x="540" y="54">çağıran kod</text>
      <text class="t-xs t-mono" x="540" y="92">if (kart.Harca(80)) ...</text>

      <path class="l-tip" d="M470 132 V192" marker-end="url(#ope9-aht)" />
      <text class="t-xs t-mono t-tip t-start" x="478" y="166">Harca(80)</text>
      <path class="l" d="M610 196 V136" marker-end="url(#ope9-ah)" />
      <text class="t-xs t-mono t-start" x="618" y="166">true</text>

      <rect class="n-tip" x="390" y="196" width="300" height="72" rx="8" />
      <text class="t-sm t-b t-on-tip" x="540" y="214">HediyeKarti</text>
      <text class="t-xs t-mono t-on-tip" x="540" y="236">Harca(tutar): kuralı denetler</text>
      <text class="t-xs t-mono t-on-tip" x="540" y="255">Bakiye { get; private set; }</text>

      <text class="t-xs t-tip" x="540" y="288">kural tek yerde: kartın içinde</text>
    </svg>
  </DiagramFrame>
</template>
