<template>
  <DiagramFrame caption="Ses kayıtlarını RAG'e katmanın iki yolu. Üstte konuşma tanıma modeli kaydı zaman damgalı bölümlere döker; bölümler zamana göre parçalara toplanır ve metin olarak indekslenir. Altta bir ses kodlayıcı kaydı doğrudan vektöre çevirir; metin sorgusuyla aynı uzaya yerleştirilmiş vektörler transkript olmadan aranabilir. İki yolda da her parçanın başlangıç ve bitiş zamanı saklanır ve cevaptaki atıf bir zaman aralığıdır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r11h-title r11h-desc">
      <title id="r11h-title">Yazıya dökerek ya da sesin kendisiyle getirme</title>
      <desc id="r11h-desc">Solda ses kaydı kutusu. Üst yol: konuşma tanıma, zaman damgalı bölümler, zamana göre parçalar ve metin indeksi; altında konuşma için uygun, adlarda hata olabilir yazıyor. Alt yol: ses kodlayıcı, ses gömme vektörleri, ses indeksi; altında konuşmasız sesler ve yüksek hata oranlı kayıtlar için yazıyor. İki yol sağda getirme ve cevap kutusunda birleşiyor; altında atıf olarak 00:14-00:31 zaman aralığı gösteriliyor.</desc>
      <defs>
        <marker id="r11h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="100" width="90" height="60" rx="8" />
      <text class="t-sm t-b" x="59" y="126">Ses kaydı</text>
      <text class="t-xs t-muted" x="59" y="143">toplantı, çağrı</text>

      <path class="l" d="M104 118 L126 62" marker-end="url(#r11h-ah)" />
      <rect class="n-info" x="130" y="36" width="140" height="48" rx="8" />
      <text class="t-xs t-b t-on-info" x="200" y="56">konuşma tanıma</text>
      <text class="t-xs t-on-info" x="200" y="72">(ASR), ör. Whisper</text>
      <path class="l" d="M270 60 H286" marker-end="url(#r11h-ah)" />
      <rect class="n-info" x="290" y="36" width="140" height="48" rx="8" />
      <text class="t-xs t-on-info" x="360" y="56">zaman damgalı</text>
      <text class="t-xs t-on-info" x="360" y="72">bölümler</text>
      <path class="l" d="M430 60 H446" marker-end="url(#r11h-ah)" />
      <rect class="n-info" x="450" y="36" width="130" height="48" rx="8" />
      <text class="t-xs t-on-info" x="515" y="56">zamanla parçalar,</text>
      <text class="t-xs t-on-info" x="515" y="72">metin indeksi</text>
      <text class="t-xs t-muted" x="355" y="104">konuşma için uygun; adlar ve terimler yanlış yazılabilir</text>

      <path class="l" d="M104 142 L126 196" marker-end="url(#r11h-ah)" />
      <rect class="n-accent" x="130" y="174" width="140" height="48" rx="8" />
      <text class="t-xs t-b t-on-accent" x="200" y="194">ses kodlayıcı</text>
      <text class="t-xs t-on-accent" x="200" y="210">(ör. CLAP, SpeechRAG)</text>
      <path class="l" d="M270 198 H286" marker-end="url(#r11h-ah)" />
      <rect class="n-accent" x="290" y="174" width="140" height="48" rx="8" />
      <text class="t-xs t-on-accent" x="360" y="194">ses gömme</text>
      <text class="t-xs t-on-accent" x="360" y="210">vektörleri</text>
      <path class="l" d="M430 198 H446" marker-end="url(#r11h-ah)" />
      <rect class="n-accent" x="450" y="174" width="130" height="48" rx="8" />
      <text class="t-xs t-on-accent" x="515" y="194">ses indeksi,</text>
      <text class="t-xs t-on-accent" x="515" y="210">ortak uzay</text>
      <text class="t-xs t-muted" x="355" y="242">konuşmasız sesler ve tanıma hatası yüksek kayıtlar için</text>

      <path class="l" d="M580 60 L622 108" marker-end="url(#r11h-ah)" />
      <path class="l" d="M580 198 L622 156" marker-end="url(#r11h-ah)" />
      <rect class="n-tip" x="606" y="110" width="104" height="44" rx="8" />
      <text class="t-xs t-b t-on-tip" x="658" y="129">getirme</text>
      <text class="t-xs t-on-tip" x="658" y="144">ve cevap</text>
      <text class="t-xs t-b t-tip" x="658" y="176">atıf:</text>
      <text class="t-xs t-mono t-tip" x="658" y="192">00:14-00:31</text>
    </svg>
  </DiagramFrame>
</template>
