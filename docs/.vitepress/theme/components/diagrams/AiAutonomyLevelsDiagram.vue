<template>
  <DiagramFrame caption="SAE J3016'daki altı sürüş otomasyonu seviyesi. Seviye 0–2 sürücüye destek olan özelliklerdir: sistem ne yaparsa yapsın sürücü sizsiniz ve yolu sürekli izlersiniz. Seviye 3–5 otomatik sürüş özellikleridir: özellik devredeyken sürüşü sistem yapar; Seviye 3'te sistem isterse direksiyonu siz devralırsınız.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzg4-title yzg4-desc">
      <title id="yzg4-title">SAE J3016 sürüş otomasyonu seviyeleri</title>
      <desc id="yzg4-desc">Altı sütun Seviye 0'dan Seviye 5'e kadar sıralanır. Her sütunda seviyenin adı, sistemin yaptığı iş ve insan sürücünün görevi yazar. Üstte ilk üç sütunu kapsayan sürücü destek özellikleri bandı, son üç sütunu kapsayan otomatik sürüş özellikleri bandı vardır.</desc>

      <rect class="n-warn" x="20" y="16" width="342" height="36" rx="6" />
      <text class="t-sm t-b t-on-warn" x="191" y="34">Sürücü destek özellikleri: siz sürersiniz</text>
      <rect class="n-info" x="368" y="16" width="342" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="539" y="34">Otomatik sürüş özellikleri: sistem sürer</text>

      <rect class="n" x="20" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="75" y="86">Seviye 0</text>
      <text class="t-sm" x="75" y="114">Otomasyon yok</text>
      <path class="l l-thin" d="M30 138 H120" />
      <text class="t-xs" x="75" y="160">uyarı ya da</text>
      <text class="t-xs" x="75" y="176">anlık destek</text>
      <path class="l l-thin" d="M30 196 H120" />
      <text class="t-xs t-muted" x="75" y="218">yolu sürekli</text>
      <text class="t-xs t-muted" x="75" y="234">izlersiniz</text>

      <rect class="n" x="136" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="191" y="86">Seviye 1</text>
      <text class="t-sm" x="191" y="106">Sürücü</text>
      <text class="t-sm" x="191" y="122">desteği</text>
      <path class="l l-thin" d="M146 138 H236" />
      <text class="t-xs" x="191" y="160">direksiyon</text>
      <text class="t-xs" x="191" y="176">ya da hız</text>
      <path class="l l-thin" d="M146 196 H236" />
      <text class="t-xs t-muted" x="191" y="218">yolu sürekli</text>
      <text class="t-xs t-muted" x="191" y="234">izlersiniz</text>

      <rect class="n" x="252" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="307" y="86">Seviye 2</text>
      <text class="t-sm" x="307" y="106">Kısmi</text>
      <text class="t-sm" x="307" y="122">otomasyon</text>
      <path class="l l-thin" d="M262 138 H352" />
      <text class="t-xs" x="307" y="160">direksiyon</text>
      <text class="t-xs" x="307" y="176">ve hız</text>
      <path class="l l-thin" d="M262 196 H352" />
      <text class="t-xs t-muted" x="307" y="218">yolu sürekli</text>
      <text class="t-xs t-muted" x="307" y="234">izlersiniz</text>

      <rect class="n" x="368" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="423" y="86">Seviye 3</text>
      <text class="t-sm" x="423" y="106">Koşullu</text>
      <text class="t-sm" x="423" y="122">otomasyon</text>
      <path class="l l-thin" d="M378 138 H468" />
      <text class="t-xs" x="423" y="160">dar koşullarda</text>
      <text class="t-xs" x="423" y="176">sistem sürer</text>
      <path class="l l-thin" d="M378 196 H468" />
      <text class="t-xs t-muted" x="423" y="218">istenince</text>
      <text class="t-xs t-muted" x="423" y="234">devralırsınız</text>

      <rect class="n" x="484" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="539" y="86">Seviye 4</text>
      <text class="t-sm" x="539" y="106">Yüksek</text>
      <text class="t-sm" x="539" y="122">otomasyon</text>
      <path class="l l-thin" d="M494 138 H584" />
      <text class="t-xs" x="539" y="160">kendi alanında</text>
      <text class="t-xs" x="539" y="176">sistem sürer</text>
      <path class="l l-thin" d="M494 196 H584" />
      <text class="t-xs t-muted" x="539" y="218">devralmanız</text>
      <text class="t-xs t-muted" x="539" y="234">gerekmez</text>

      <rect class="n" x="600" y="66" width="110" height="196" rx="6" />
      <text class="t-b" x="655" y="86">Seviye 5</text>
      <text class="t-sm" x="655" y="106">Tam</text>
      <text class="t-sm" x="655" y="122">otomasyon</text>
      <path class="l l-thin" d="M610 138 H700" />
      <text class="t-xs" x="655" y="160">her koşulda</text>
      <text class="t-xs" x="655" y="176">sistem sürer</text>
      <path class="l l-thin" d="M610 196 H700" />
      <text class="t-xs t-muted" x="655" y="218">yalnızca</text>
      <text class="t-xs t-muted" x="655" y="234">yolcusunuz</text>

      <text class="t-xs t-muted" x="365" y="284">Üst satır: sistemin yaptığı iş · Alt satır: insan sürücünün görevi</text>
    </svg>
  </DiagramFrame>
</template>
