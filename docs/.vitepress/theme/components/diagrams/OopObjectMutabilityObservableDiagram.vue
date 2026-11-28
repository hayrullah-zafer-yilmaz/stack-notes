<template>
  <DiagramFrame caption="Gözlemlenebilir değişmezlik. Rota nesnesinin dışarıdan görünen durumu hiç değişmez: Her okuyucu aynı noktaları, aynı uzunluğu ve aynı karma kodunu görür. İçerideki önbellek alanları ise bir kez boştan dolu hale geçer. Bu, değer yalnızca değişmez durumdan hesaplandığı ve tek bir atomik yazmayla saklandığı için güvenlidir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c410c-title c410c-desc">
      <title id="c410c-title">Dışarıdan görünen durum ve iç önbellek</title>
      <desc id="c410c-desc">Solda Rota nesnesi iki bölmeli: üstte mavi renkte dışarıdan görünen ve hiç değişmeyen durum, altta turuncu renkte bir kez dolan iç önbellek. Sağda üç iş parçacığı kutusundan görünen duruma oklar gidiyor. En altta güvenlik koşulları yazıyor.</desc>
      <defs>
        <marker id="c410c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="470" height="260" rx="10" />
      <text class="t-sm t-b" x="255" y="44">Rota nesnesi</text>

      <rect class="n-info" x="40" y="60" width="430" height="90" rx="6" />
      <text class="t-xs t-b t-on-info" x="255" y="82">dışarıdan görünen durum: hiç değişmez</text>
      <text class="t-xs t-mono t-on-info" x="255" y="108">Noktalar, Uzunluk = 10, GetHashCode() hep aynı</text>
      <text class="t-xs t-on-info" x="255" y="132">her okuyucu aynı değerleri görür</text>

      <rect class="n-warn" x="40" y="166" width="430" height="96" rx="6" />
      <text class="t-xs t-b t-on-warn" x="255" y="188">iç önbellek: bir kez dolar</text>
      <text class="t-xs t-mono t-on-warn" x="255" y="214">_uzunluk: Lazy&lt;double&gt;   boş → 10</text>
      <text class="t-xs t-mono t-on-warn" x="255" y="238">_karmaKodu: int   0 → karma</text>

      <rect class="n" x="560" y="60" width="140" height="40" rx="6" />
      <text class="t-xs" x="630" y="84">iş parçacığı 1</text>
      <rect class="n" x="560" y="120" width="140" height="40" rx="6" />
      <text class="t-xs" x="630" y="144">iş parçacığı 2</text>
      <rect class="n" x="560" y="180" width="140" height="40" rx="6" />
      <text class="t-xs" x="630" y="204">iş parçacığı 3</text>

      <path class="l l-thin" d="M560 80 L474 96" marker-end="url(#c410c-ah)" />
      <path class="l l-thin" d="M560 140 L474 112" marker-end="url(#c410c-ah)" />
      <path class="l l-thin" d="M560 200 L474 128" marker-end="url(#c410c-ah)" />

      <text class="t-xs t-muted" x="630" y="248">değişmez durumdan hesap</text>
      <text class="t-xs t-muted" x="630" y="268">tek, atomik yazma</text>
    </svg>
  </DiagramFrame>
</template>
