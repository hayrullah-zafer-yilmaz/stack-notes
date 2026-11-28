<template>
  <DiagramFrame caption="Üstte: Tabloya ilk ulaşan iş parçacığı kilidi alır ve statik yapıcıyı çalıştırır; aynı anda gelenler kilit açılana kadar bekler ve hepsi dolu tabloyu görür. Altta: Statik yapıcı kilidi tutarken bir görevin bitmesini beklerse, görev de alana erişmek için aynı kilidi bekler ve iki taraf birbirini sonsuza kadar bekler.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="c507b-title c507b-desc">
      <title id="c507b-title">Statik yapıcının kilidi: paralel erişim ve kilitlenme</title>
      <desc id="c507b-desc">Üst bölümde üç iş parçacığı satırı var. Birinci iş parçacığı statik yapıcıyı 200 milisaniye çalıştırıyor, ikinci ve üçüncü iş parçacıkları bu sırada kilidi bekliyor. Statik yapıcı bittiğinde üçü de satır sayısını 3 olarak okuyor. Alt bölümde iki kutu var: kilidi tutan ve görevi bekleyen statik yapıcı ile kilidi bekleyen görev; aralarındaki iki ok bir bekleme döngüsü oluşturuyor.</desc>
      <defs>
        <marker id="c507b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">Paralel erişim: biri çalıştırır, ötekiler bekler</text>

      <text class="t-xs t-start" x="20" y="58">İş parçacığı 1</text>
      <rect class="n-accent" x="120" y="44" width="340" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="290" y="58">kilidi aldı: statik yapıcı çalışıyor (200 ms)</text>
      <rect class="n-tip" x="480" y="44" width="220" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="590" y="58">Satirlar.Count = 3</text>

      <text class="t-xs t-start" x="20" y="98">İş parçacığı 2</text>
      <rect class="n-ghost" x="170" y="84" width="290" height="28" rx="4" />
      <text class="t-xs t-muted" x="315" y="98">kilit bekleniyor</text>
      <rect class="n-tip" x="480" y="84" width="220" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="590" y="98">Satirlar.Count = 3</text>

      <text class="t-xs t-start" x="20" y="138">İş parçacığı 3</text>
      <rect class="n-ghost" x="230" y="124" width="230" height="28" rx="4" />
      <text class="t-xs t-muted" x="345" y="138">kilit bekleniyor</text>
      <rect class="n-tip" x="480" y="124" width="220" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="590" y="138">Satirlar.Count = 3</text>

      <path class="l l-dash l-thin" d="M470 36 V160" />
      <text class="t-xs t-muted" x="470" y="174">statik yapıcı bitti, kilit açıldı</text>

      <path class="l l-dash l-thin" d="M20 196 H700" />

      <text class="t-sm t-b t-start" x="20" y="222">Statik yapıcıda beklemek: kilitlenme</text>

      <rect class="n-accent" x="40" y="246" width="250" height="64" rx="8" />
      <text class="t-xs t-b t-on-accent" x="165" y="268">statik yapıcı (iş parçacığı 1)</text>
      <text class="t-xs t-mono t-on-accent" x="165" y="290">kilidi tutuyor, gorev.Wait()</text>

      <rect class="n-warn" x="430" y="246" width="250" height="64" rx="8" />
      <text class="t-xs t-b t-on-warn" x="555" y="268">Task.Run (iş parçacığı 2)</text>
      <text class="t-xs t-on-warn" x="555" y="290">Dil'i okumak için kilidi bekliyor</text>

      <path class="l-danger" d="M290 262 H428" marker-end="url(#c507b-ah)" />
      <text class="t-xs t-danger" x="360" y="250">bitmesini bekler</text>
      <path class="l-danger" d="M430 296 H292" marker-end="url(#c507b-ah)" />
      <text class="t-xs t-danger" x="360" y="314">kilidi bekler</text>

      <text class="t-xs t-muted" x="360" y="344">iki taraf da ilerleyemez; örnekteki 2 saniyelik sınır olmasaydı program hiç bitmezdi</text>
    </svg>
  </DiagramFrame>
</template>
