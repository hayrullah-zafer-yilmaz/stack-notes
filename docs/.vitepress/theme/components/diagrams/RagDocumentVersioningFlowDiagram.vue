<template>
  <DiagramFrame caption="Sürümlemenin iki tarafı. Veri alımında yeni bir sürüm geldiğinde önceki sürümün geçerliliği yeni sürümün başlangıcında kapatılır ve yalnızca değişen parçalar yeniden indekslenir. Sorgu anında önce sorunun hangi tarih için sorulduğu belirlenir, getirme yalnızca o tarihte geçerli sürümün parçalarıyla yapılır ve atıf sürümü ve yürürlük tarihini gösterir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r04n-title r04n-desc">
      <title id="r04n-title">Sürümleme: veri alımında ve sorgu anında</title>
      <desc id="r04n-desc">Üst sırada veri alımı: yeni sürüm gelir (sürüm 4, yürürlük 2027-01-01), öncekini kapat (sürüm 3'ün bitişi 2027-01-01), değişeni indeksle (yalnızca değişen parçalar). Alt sırada sorgu: soru (2025'te kural neydi), tarihi belirle (sorudan ya da bugün), sürüm filtresi (başlangıç küçük eşit t küçük bitiş), cevap ve atıf (sürüm 2, yürürlük 2024). En altta: sürüm bugün geçerli değilse ya da yakında değişecekse cevaba not eklenir.</desc>
      <defs>
        <marker id="r04n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted t-start" x="20" y="20">Veri alımı</text>
      <rect class="n-info" x="20" y="32" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="120" y="52">Yeni sürüm gelir</text>
      <text class="t-xs t-on-info" x="120" y="74">sürüm 4, yürürlük 2027-01-01</text>
      <path class="l" d="M220 62 H256" marker-end="url(#r04n-ah)" />
      <rect class="n-info" x="260" y="32" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="52">Öncekini kapat</text>
      <text class="t-xs t-on-info" x="360" y="74">sürüm 3 bitiş = 2027-01-01</text>
      <path class="l" d="M460 62 H496" marker-end="url(#r04n-ah)" />
      <rect class="n-info" x="500" y="32" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="600" y="52">Değişeni indeksle</text>
      <text class="t-xs t-on-info" x="600" y="74">yalnızca değişen parçalar</text>

      <text class="t-xs t-b t-muted t-start" x="20" y="130">Sorgu</text>
      <rect class="n-strong" x="20" y="142" width="150" height="60" rx="8" />
      <text class="t-sm t-b" x="95" y="162">Soru</text>
      <text class="t-xs t-muted" x="95" y="184">2025'te kural neydi?</text>
      <path class="l" d="M170 172 H192" marker-end="url(#r04n-ah)" />
      <rect class="n-accent" x="196" y="142" width="150" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="271" y="162">Tarihi belirle</text>
      <text class="t-xs t-on-accent" x="271" y="184">sorudan ya da bugün</text>
      <path class="l" d="M346 172 H368" marker-end="url(#r04n-ah)" />
      <rect class="n-accent" x="372" y="142" width="150" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="447" y="162">Sürüm filtresi</text>
      <text class="t-xs t-on-accent" x="447" y="184">başlangıç ≤ t &lt; bitiş</text>
      <path class="l" d="M522 172 H544" marker-end="url(#r04n-ah)" />
      <rect class="n-tip" x="548" y="142" width="150" height="60" rx="8" />
      <text class="t-sm t-b t-on-tip" x="623" y="162">Cevap ve atıf</text>
      <text class="t-xs t-on-tip" x="623" y="184">sürüm 2, yürürlük 2024</text>

      <path class="l" d="M623 202 V230" marker-end="url(#r04n-ah)" />
      <rect class="n-warn" x="196" y="234" width="502" height="40" rx="8" />
      <text class="t-xs t-on-warn" x="447" y="254">Sürüm bugün geçerli değilse ya da yakında değişecekse cevaba not eklenir</text>
    </svg>
  </DiagramFrame>
</template>
