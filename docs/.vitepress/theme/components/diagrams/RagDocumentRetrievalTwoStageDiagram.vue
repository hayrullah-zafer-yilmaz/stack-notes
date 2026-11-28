<template>
  <DiagramFrame caption="Önce belge, sonra parça. Birinci aşama küçük bir belge indeksinde (başlıklar ve özetler) arar ve birkaç belge seçer. İkinci aşama parçaları yalnızca bu belgelerin içinde arar. Başka belgelerden gelen dikkat dağıtıcı parçalar böylece bağlama giremez; bedeli, birinci aşamada kaçan belgenin hiçbir parçasının sonradan geri gelememesidir.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r02b-title r02b-desc">
      <title id="r02b-title">İki aşamalı getirme: önce belge, sonra parça</title>
      <desc id="r02b-desc">Soldan sağa beş kutu: sorgu, birinci aşama belge indeksi, ikinci aşama parça araması, ilk k parça ve bağlam. Birinci aşamanın üstünde hedefin belgeyi kaçırmamak, ikinci aşamanın üstünde belgede doğru yeri bulmak olduğu yazar. Altta iki not vardır: birinci aşamada kaçan belge geri gelmez; dikkat dağıtıcı parçalar azalır.</desc>
      <defs>
        <marker id="r02b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-info" x="200" y="40">hedef: belgeyi kaçırmamak</text>
      <text class="t-xs t-b t-accent" x="405" y="40">hedef: belgede doğru yer</text>

      <rect class="n" x="10" y="80" width="80" height="56" rx="8" />
      <text class="t-sm t-b" x="50" y="108">Sorgu</text>

      <path class="l" d="M90 108 H116" marker-end="url(#r02b-ah)" />

      <rect class="n-info" x="120" y="60" width="160" height="96" rx="8" />
      <text class="t-sm t-b t-on-info" x="200" y="82">1. aşama</text>
      <text class="t-xs t-on-info" x="200" y="102">belge indeksi</text>
      <text class="t-xs t-on-info" x="200" y="118">başlıklar ve özetler</text>
      <text class="t-sm t-b t-on-info" x="200" y="140">ilk 3 belge</text>

      <path class="l" d="M280 108 H316" marker-end="url(#r02b-ah)" />

      <rect class="n-accent" x="320" y="60" width="170" height="96" rx="8" />
      <text class="t-sm t-b t-on-accent" x="405" y="82">2. aşama</text>
      <text class="t-xs t-on-accent" x="405" y="102">parça araması</text>
      <text class="t-xs t-on-accent" x="405" y="118">yalnızca bu 3 belgede</text>
      <text class="t-sm t-b t-on-accent" x="405" y="140">parçalar sıralanır</text>

      <path class="l" d="M490 108 H516" marker-end="url(#r02b-ah)" />

      <rect class="n" x="520" y="80" width="92" height="56" rx="8" />
      <text class="t-sm t-b" x="566" y="100">İlk k</text>
      <text class="t-xs t-muted" x="566" y="118">parça</text>

      <path class="l" d="M612 108 H636" marker-end="url(#r02b-ah)" />

      <rect class="n-tip" x="640" y="80" width="70" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="675" y="108">Bağlam</text>

      <text class="t-xs t-warn" x="200" y="180">burada kaçan belge, 2. aşamada geri gelmez</text>
      <text class="t-xs t-tip" x="430" y="202">başka belgelerden dikkat dağıtıcı parça gelmez</text>
    </svg>
  </DiagramFrame>
</template>
