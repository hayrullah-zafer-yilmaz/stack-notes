<template>
  <DiagramFrame caption="Çapraz kodlayıcının girdisi. Soru, başlık ve parça metni tek bir diziye yerleşir ve modelin girdi sınırını birlikte paylaşır; sınırı aşan kısım kesilir ve model onu hiç okumaz. Alttaki iki satır, başlığın etkisini gösterir: yalnız metinde parça hangi izinden söz ettiğini söylemez, başlıkla birlikte soruyla ilgisi görünür olur. Oranlar ve puanlar oyuncak örnekten alınmıştır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r09d-title r09d-desc">
      <title id="r09d-title">Çapraz kodlayıcı girdisi: soru, başlık ve parça tek dizide</title>
      <desc id="r09d-desc">Üstte yatay bir şerit: CLS, soru, SEP, başlık, parça metni ve SEP bölümleri girdi sınırının içinde; sınırın dışında kalan parça metni kesilir. Altta iki satır: yalnız parça metni sahte puanlayıcıdan 0,33 alır; başlık eklenmiş metin 1,00 alır.</desc>

      <text class="t-xs t-muted" x="320" y="22">soru ve parça aynı sınırı paylaşır (çoğu modelde 512 token civarı)</text>

      <rect class="n-strong" x="40" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="60" y="60">[CLS]</text>
      <rect class="n-info" x="80" y="40" width="90" height="40" rx="4" />
      <text class="t-xs t-on-info" x="125" y="60">soru</text>
      <rect class="n-strong" x="170" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="190" y="60">[SEP]</text>
      <rect class="n-tip" x="210" y="40" width="80" height="40" rx="4" />
      <text class="t-xs t-on-tip" x="250" y="60">başlık</text>
      <rect class="n-accent" x="290" y="40" width="270" height="40" rx="4" />
      <text class="t-xs t-on-accent" x="425" y="60">parça metni</text>
      <rect class="n-strong" x="560" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="580" y="60">[SEP]</text>
      <rect class="n-danger" x="606" y="40" width="84" height="40" rx="4" />
      <text class="t-xs t-on-danger" x="648" y="54">kesilen</text>
      <text class="t-xs t-on-danger" x="648" y="68">kısım</text>

      <path class="l-danger l-dash" d="M603 30 V96" />
      <text class="t-xs t-danger t-end" x="598" y="96">girdi sınırı</text>

      <text class="t-sm t-b t-start" x="40" y="136">Yalnız metin</text>
      <rect class="n" x="40" y="146" width="560" height="34" rx="6" />
      <text class="t-xs t-start" x="52" y="163">"Bu izin çocuğun doğumundan itibaren kullanılır ve süresi 10 iş günüdür."</text>
      <text class="t-lg" x="650" y="163">0,33</text>

      <text class="t-sm t-b t-start" x="40" y="210">Başlık + metin</text>
      <rect class="n-accent" x="40" y="220" width="560" height="34" rx="6" />
      <text class="t-xs t-start t-on-accent" x="52" y="237">"Babalık izni. Bu izin çocuğun doğumundan itibaren ... 10 iş günüdür."</text>
      <text class="t-lg t-accent" x="650" y="237">1,00</text>
    </svg>
  </DiagramFrame>
</template>
