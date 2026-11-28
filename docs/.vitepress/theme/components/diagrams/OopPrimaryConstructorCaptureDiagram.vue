<template>
  <DiagramFrame caption="Solda Kitap'ın parametreleri yalnızca Kunye'nin başlatıcısında kullanıldı: Yapıcı bitince işleri biter ve nesnede yalnızca Kunye'nin destek alanı kalır. Sağda Sayac'ın baslangic parametresi Deger ve Artir üyelerinin gövdesinde kullanıldı: Derleyici onu gizli bir alana kopyaladı; bu alan nesne yaşadıkça yaşar ve üyeler onu değiştirebilir.">
    <svg viewBox="0 0 720 304" role="img" aria-labelledby="c504a-title c504a-desc">
      <title id="c504a-title">Birincil yapıcı parametresi ne zaman gizli alana dönüşür?</title>
      <desc id="c504a-desc">İki panel. Sol panelde class Kitap(string ad, string yazar): kesik çizgili parametre kutusundan Kunye başlatıcısına, oradan Kitap nesnesine ok iniyor; nesnede yalnızca string Kunye destek alanı var. Sağ panelde class Sayac(int baslangic): parametre kutusundan Sayac nesnesindeki int baslangic P gizli alanına ok iniyor; sağdaki Deger ve Artir üyeleri de bu alana bağlanıyor.</desc>
      <defs>
        <marker id="c504a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c504a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="16">Yalnızca başlatıcıda kullanıldı</text>
      <text class="t-sm t-b" x="540" y="16">Bir üyenin gövdesinde kullanıldı</text>
      <path class="l l-thin l-dash" d="M360 8 V296" />
      <rect class="n-strong" x="20" y="196" width="320" height="76" rx="8" />
      <rect class="n-strong" x="380" y="196" width="320" height="76" rx="8" />

      <text class="t-xs t-mono t-muted" x="180" y="36">class Kitap(string ad, string yazar)</text>
      <rect class="n-ghost" x="40" y="50" width="280" height="46" rx="6" />
      <text class="t-xs t-muted" x="180" y="66">parametreler, yalnızca kurulum sırasında</text>
      <text class="t-xs t-mono" x="180" y="84">ad, yazar</text>

      <path class="l" d="M180 96 V122" marker-end="url(#c504a-ah)" />
      <rect class="n" x="40" y="126" width="280" height="40" rx="6" />
      <text class="t-xs t-mono" x="180" y="146">Kunye = $"{ad}, {yazar}"</text>
      <path class="l" d="M180 166 V222" marker-end="url(#c504a-ah)" />

      <text class="t-sm t-b t-end" x="328" y="212">Kitap nesnesi</text>
      <rect class="n-info" x="40" y="226" width="280" height="32" rx="4" />
      <text class="t-xs t-mono t-on-info" x="180" y="242">string &lt;Kunye&gt;k__BackingField</text>
      <text class="t-xs t-muted" x="180" y="290">ad ve yazar nesnede saklanmaz</text>

      <text class="t-xs t-mono t-muted" x="540" y="36">class Sayac(int baslangic)</text>
      <rect class="n-ghost" x="390" y="50" width="130" height="46" rx="6" />
      <text class="t-xs t-muted" x="455" y="66">parametre</text>
      <text class="t-xs t-mono" x="455" y="84">baslangic</text>

      <rect class="n" x="548" y="50" width="152" height="40" rx="6" />
      <text class="t-xs t-mono" x="624" y="70">Deger =&gt; baslangic</text>
      <rect class="n" x="548" y="104" width="152" height="40" rx="6" />
      <text class="t-xs t-mono" x="624" y="124">Artir() =&gt; baslangic++</text>

      <path class="l-warn" d="M455 96 V222" marker-end="url(#c504a-ahw)" />
      <text class="t-xs t-warn t-start" x="463" y="160">kopyalanır</text>
      <path class="l" d="M548 70 H536 V222" marker-end="url(#c504a-ah)" />
      <path class="l" d="M548 124 H536" />
      <text class="t-xs t-muted t-start" x="544" y="168">üyeler okur ve yazar</text>

      <text class="t-sm t-b t-end" x="688" y="212">Sayac nesnesi</text>
      <rect class="n-warn" x="400" y="226" width="280" height="32" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="540" y="242">int &lt;baslangic&gt;P</text>
      <text class="t-xs t-warn" x="540" y="290">Gizli alan nesne yaşadıkça yaşar ve değiştirilebilir</text>
    </svg>
  </DiagramFrame>
</template>
