<template>
  <DiagramFrame caption="Bağlamı birleştirme, getiricinin döndürdüğü puanlı aday listesini prompt'a girecek tek bir metin bloğuna çevirir. Örnekte beş aday, kopya atıldıktan sonra dört, komşu parçalar birleştirildikten sonra üç parça olur. Üç parça da token bütçesine sığar, ama biri cümle sınırında kırpılarak. Son adım her parçaya kısa bir kimlik verir; kimliğin hangi belgeye ve parçalara karşılık geldiği kodda kalır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r02o-title r02o-desc">
      <title id="r02o-title">Bağlamı birleştirmenin adımları ve her adımda kalan parça sayısı</title>
      <desc id="r02o-desc">Soldan sağa beş kutu: adaylar 5 parça, tekilleştir 4 parça, birleştir 3 parça, bütçeye sığdır 75 token ve 3 parça, biçimlendir 1, 2 ve 3 numaralı kimlikler. Her kutunun altında o adımda ne olduğu yazar: puanlı liste; sss#2 izin#3'ün kopyası olduğu için atıldı ve resmi kaynak kaldı; izin#3 ile izin#4 tek parça oldu ve örtüşme silindi; masraf#2 cümle sınırında kırpıldı; etiket ve kimlik eklendi, kaynak haritası kodda kalır. En altta her adımın attığını gerekçesiyle kaydettiği yazar.</desc>
      <defs>
        <marker id="r02o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="70" y="62">Adaylar</text>
      <text class="t-xs t-muted" x="70" y="82">5 parça</text>
      <path class="l" d="M130 68 H151" marker-end="url(#r02o-ah)" />

      <rect class="n-info" x="155" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="215" y="62">Tekilleştir</text>
      <text class="t-xs t-on-info" x="215" y="82">4 parça</text>
      <path class="l" d="M275 68 H296" marker-end="url(#r02o-ah)" />

      <rect class="n-info" x="300" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="62">Birleştir</text>
      <text class="t-xs t-on-info" x="360" y="82">3 parça</text>
      <path class="l" d="M420 68 H441" marker-end="url(#r02o-ah)" />

      <rect class="n-warn" x="445" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="505" y="62">Bütçeye sığdır</text>
      <text class="t-xs t-on-warn" x="505" y="82">75 token, 3 parça</text>
      <path class="l" d="M565 68 H586" marker-end="url(#r02o-ah)" />

      <rect class="n-tip" x="590" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="650" y="62">Biçimlendir</text>
      <text class="t-xs t-mono t-on-tip" x="650" y="82">[1] [2] [3]</text>

      <text class="t-xs t-muted" x="70" y="124">getirmeden gelen</text>
      <text class="t-xs t-muted" x="70" y="142">puanlı liste</text>

      <text class="t-xs t-muted" x="215" y="124">sss#2 atıldı:</text>
      <text class="t-xs t-muted" x="215" y="142">izin#3'ün kopyası,</text>
      <text class="t-xs t-muted" x="215" y="160">resmi kaynak kaldı</text>

      <text class="t-xs t-muted" x="360" y="124">izin#3 + izin#4</text>
      <text class="t-xs t-muted" x="360" y="142">tek parça oldu,</text>
      <text class="t-xs t-muted" x="360" y="160">örtüşme silindi</text>

      <text class="t-xs t-muted" x="505" y="124">masraf#2 cümle</text>
      <text class="t-xs t-muted" x="505" y="142">sınırında kırpıldı</text>

      <text class="t-xs t-muted" x="650" y="124">etiket ve kimlik;</text>
      <text class="t-xs t-muted" x="650" y="142">kaynak haritası</text>
      <text class="t-xs t-muted" x="650" y="160">kodda kalır</text>

      <path class="l l-thin l-dash" d="M10 196 H710" />
      <text class="t-xs" x="360" y="224">Her adım attığı ya da kırptığı parçayı gerekçesiyle kaydeder.</text>
    </svg>
  </DiagramFrame>
</template>
