<template>
  <DiagramFrame caption="C# nesne yönelimli bir dil olarak doğdu ve sürümler boyunca başka paradigmalardan özellikler aldı. C# 3.0 (2007) LINQ ve lambda ifadeleriyle bildirimsel ve fonksiyonel tarzı getirdi; C# 7.0 (2017) örüntü eşlemeyi, C# 9 (2020) değişmez veri için record tiplerini ekledi. Yıllar ve özellikler Microsoft Learn'deki C# sürüm geçmişinden alındı.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="opa2-title opa2-desc">
      <title id="opa2-title">C# sürümlerinde paradigma özellikleri</title>
      <desc id="opa2-desc">Yatay bir zaman çizgisi üzerinde beş C# sürümü var. 2002'de C# 1.0 sınıflar, arayüzler, deyimler ve döngülerle nesne yönelimli ve buyurgan tarzı sunar. 2007'de C# 3.0 LINQ sorguları ve lambda ifadeleriyle bildirimsel ve fonksiyonel tarzı ekler. 2017'de C# 7.0 veriye göre karar vermeyi kolaylaştıran örüntü eşleme ve demetleri getirir. 2020'de C# 9 record tiplerini ve üst düzey deyimleri ekler. 2023'te C# 12 koleksiyon ifadelerini ve birincil yapıcıları getirir.</desc>

      <path class="l-axis" d="M30 60 H690" />

      <text class="t-sm t-b" x="72" y="36">2002</text>
      <text class="t-sm t-b" x="216" y="36">2007</text>
      <text class="t-sm t-b" x="360" y="36">2017</text>
      <text class="t-sm t-b" x="504" y="36">2020</text>
      <text class="t-sm t-b" x="648" y="36">2023</text>

      <circle class="dot-accent" cx="72" cy="60" r="6" />
      <circle class="dot" cx="216" cy="60" r="6" />
      <circle class="dot" cx="360" cy="60" r="6" />
      <circle class="dot" cx="504" cy="60" r="6" />
      <circle class="dot" cx="648" cy="60" r="6" />

      <path class="l l-thin" d="M72 66 V84" />
      <path class="l l-thin" d="M216 66 V84" />
      <path class="l l-thin" d="M360 66 V84" />
      <path class="l l-thin" d="M504 66 V84" />
      <path class="l l-thin" d="M648 66 V84" />

      <rect class="n-accent" x="6" y="84" width="132" height="128" rx="6" />
      <text class="t-b t-on-accent" x="72" y="104">C# 1.0</text>
      <text class="t-xs t-on-accent" x="72" y="128">sınıflar, arayüzler</text>
      <text class="t-xs t-on-accent" x="72" y="146">deyimler, döngüler</text>
      <text class="t-xs t-b t-on-accent" x="72" y="178">nesne yönelimli</text>
      <text class="t-xs t-b t-on-accent" x="72" y="196">ve buyurgan</text>

      <rect class="n-tip" x="150" y="84" width="132" height="128" rx="6" />
      <text class="t-b t-on-tip" x="216" y="104">C# 3.0</text>
      <text class="t-xs t-on-tip" x="216" y="128">LINQ sorguları</text>
      <text class="t-xs t-on-tip" x="216" y="146">lambda ifadeleri</text>
      <text class="t-xs t-b t-on-tip" x="216" y="178">bildirimsel</text>
      <text class="t-xs t-b t-on-tip" x="216" y="196">ve fonksiyonel</text>

      <rect class="n-tip" x="294" y="84" width="132" height="128" rx="6" />
      <text class="t-b t-on-tip" x="360" y="104">C# 7.0</text>
      <text class="t-xs t-on-tip" x="360" y="128">örüntü eşleme</text>
      <text class="t-xs t-on-tip" x="360" y="146">demetler (tuple)</text>
      <text class="t-xs t-b t-on-tip" x="360" y="178">veriye göre</text>
      <text class="t-xs t-b t-on-tip" x="360" y="196">karar yapıları</text>

      <rect class="n-tip" x="438" y="84" width="132" height="128" rx="6" />
      <text class="t-b t-on-tip" x="504" y="104">C# 9</text>
      <text class="t-xs t-on-tip" x="504" y="128">record tipleri</text>
      <text class="t-xs t-on-tip" x="504" y="146">üst düzey deyimler</text>
      <text class="t-xs t-b t-on-tip" x="504" y="178">değişmez veri,</text>
      <text class="t-xs t-b t-on-tip" x="504" y="196">kısa programlar</text>

      <rect class="n" x="582" y="84" width="132" height="128" rx="6" />
      <text class="t-b" x="648" y="104">C# 12</text>
      <text class="t-xs" x="648" y="128">koleksiyon ifadeleri</text>
      <text class="t-xs" x="648" y="146">birincil yapıcılar</text>
      <text class="t-xs t-b" x="648" y="178">daha kısa</text>
      <text class="t-xs t-b" x="648" y="196">veri kodu</text>
    </svg>
  </DiagramFrame>
</template>
