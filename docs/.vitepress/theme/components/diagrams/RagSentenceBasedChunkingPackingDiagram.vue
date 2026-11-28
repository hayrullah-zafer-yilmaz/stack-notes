<template>
  <DiagramFrame caption="Örnek metnin üç bölümü ve cümleleri; kutuların genişliği cümle uzunluğuyla orantılı, içindeki sayı karakter sayısıdır. Cümleler 150 karakter sınırına kadar aynı parçaya eklenir; sınır aşılacaksa yeni parça başlar. Her bölüm ayrı paketlendiği için hiçbir parça iki bölümün cümlelerini karıştırmaz. Sonuç, uzunlukları 77 ile 136 karakter arasında altı parçadır.">
    <svg viewBox="0 0 720 296" role="img" aria-labelledby="r05l-title r05l-desc">
      <title id="r05l-title">Cümleleri bölüm içinde parçalara toplamak</title>
      <desc id="r05l-desc">En üstte 150 karakterlik sınırı gösteren bir ölçü çizgisi. Altında üç satır. Yıllık izin bölümünde 51, 52, 56, 33 ve 34 karakterlik beş cümle; ilk ikisi parça 1 (104 karakter), son üçü parça 2 (125 karakter). Hastalık izni bölümünde 42, 45, 47 ve 80 karakterlik dört cümle; ilk üçü parça 3 (136), sonuncusu parça 4 (80). Uzaktan çalışma bölümünde 42, 58 ve 77 karakterlik üç cümle; ilk ikisi parça 5 (101), sonuncusu parça 6 (77). Bölümler kesikli çizgilerle ayrılmış.</desc>

      <path class="l l-thin" d="M150 30 H450 M150 25 V35 M450 25 V35" />
      <text class="t-xs t-muted t-start" x="458" y="30">parça sınırı: 150 karakter</text>

      <text class="t-sm t-b t-start" x="20" y="62">Yıllık izin</text>
      <rect class="n-info" x="150" y="50" width="102" height="24" rx="3" />
      <text class="t-xs t-on-info" x="201" y="62">51</text>
      <rect class="n-info" x="256" y="50" width="104" height="24" rx="3" />
      <text class="t-xs t-on-info" x="308" y="62">52</text>
      <rect class="n-info" x="376" y="50" width="112" height="24" rx="3" />
      <text class="t-xs t-on-info" x="432" y="62">56</text>
      <rect class="n-info" x="492" y="50" width="66" height="24" rx="3" />
      <text class="t-xs t-on-info" x="525" y="62">33</text>
      <rect class="n-info" x="562" y="50" width="68" height="24" rx="3" />
      <text class="t-xs t-on-info" x="596" y="62">34</text>
      <path class="l-accent" d="M150 82 H360 M150 78 V82 M360 78 V82" />
      <text class="t-xs t-accent" x="255" y="96">parça 1 (104)</text>
      <path class="l-accent" d="M376 82 H630 M376 78 V82 M630 78 V82" />
      <text class="t-xs t-accent" x="503" y="96">parça 2 (125)</text>

      <path class="l-dash" d="M20 112 H700" />

      <text class="t-sm t-b t-start" x="20" y="142">Hastalık izni</text>
      <rect class="n-info" x="150" y="130" width="84" height="24" rx="3" />
      <text class="t-xs t-on-info" x="192" y="142">42</text>
      <rect class="n-info" x="238" y="130" width="90" height="24" rx="3" />
      <text class="t-xs t-on-info" x="283" y="142">45</text>
      <rect class="n-info" x="332" y="130" width="94" height="24" rx="3" />
      <text class="t-xs t-on-info" x="379" y="142">47</text>
      <rect class="n-info" x="442" y="130" width="160" height="24" rx="3" />
      <text class="t-xs t-on-info" x="522" y="142">80</text>
      <path class="l-accent" d="M150 162 H426 M150 158 V162 M426 158 V162" />
      <text class="t-xs t-accent" x="288" y="176">parça 3 (136)</text>
      <path class="l-accent" d="M442 162 H602 M442 158 V162 M602 158 V162" />
      <text class="t-xs t-accent" x="522" y="176">parça 4 (80)</text>

      <path class="l-dash" d="M20 192 H700" />

      <text class="t-sm t-b t-start" x="20" y="222">Uzaktan çalışma</text>
      <rect class="n-info" x="150" y="210" width="84" height="24" rx="3" />
      <text class="t-xs t-on-info" x="192" y="222">42</text>
      <rect class="n-info" x="238" y="210" width="116" height="24" rx="3" />
      <text class="t-xs t-on-info" x="296" y="222">58</text>
      <rect class="n-info" x="370" y="210" width="154" height="24" rx="3" />
      <text class="t-xs t-on-info" x="447" y="222">77</text>
      <path class="l-accent" d="M150 242 H354 M150 238 V242 M354 238 V242" />
      <text class="t-xs t-accent" x="252" y="256">parça 5 (101)</text>
      <path class="l-accent" d="M370 242 H524 M370 238 V242 M524 238 V242" />
      <text class="t-xs t-accent" x="447" y="256">parça 6 (77)</text>

      <text class="t-xs t-muted" x="360" y="282">Hiçbir parça bölüm sınırını geçmiyor; her cümle tek bir parçanın içinde bütün.</text>
    </svg>
  </DiagramFrame>
</template>
