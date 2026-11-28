<template>
  <DiagramFrame caption="İstem 'bir gün' iki token'dır ve model dört adımda 'kedi süt içti .' devamını üretir. Her adımda en sağdaki token, bir önceki adımda üretilen token'dır. Önbellek yoksa model her adımda bağlamdaki bütün token'ların anahtar ve değer vektörlerini yeniden hesaplar (14 hesap). KV önbelleğiyle bunlar bir kez hesaplanıp bellekte tutulur. Her yeni adımda yalnızca son token için hesap yapılır (5 hesap), eskiler bellekten okunur.">
    <svg viewBox="0 0 720 306" role="img" aria-labelledby="lmf4-title lmf4-desc">
      <title id="lmf4-title">KV önbelleği olmadan ve önbellekle üretim</title>
      <desc id="lmf4-desc">İki ızgara yan yana. Sütunlar bir, gün, kedi, süt ve içti token'ları; satırlar adım 1'den 4'e. Soldaki önbelleksiz ızgarada her adımda bağlamdaki bütün hücreler 'hesapla' diye işaretli; toplam 14 hesap. Sağdaki önbellekli ızgarada ilk adımda iki hücre, sonraki adımlarda yalnızca en sağdaki yeni hücre 'hesapla', diğerleri 'oku'; toplam 5 hesap.</desc>

      <text class="t-b t-start" x="20" y="22">KV önbelleği olmadan</text>
      <text class="t-xs t-muted t-start" x="20" y="42">her adımda bütün token'lar baştan</text>
      <text class="t-xs t-mono t-muted" x="107" y="66">bir</text>
      <text class="t-xs t-mono t-muted" x="163" y="66">gün</text>
      <text class="t-xs t-mono t-muted" x="219" y="66">kedi</text>
      <text class="t-xs t-mono t-muted" x="275" y="66">süt</text>
      <text class="t-xs t-mono t-muted" x="331" y="66">içti</text>
      <text class="t-xs t-muted t-start" x="20" y="95">Adım 1</text>
      <rect class="n-warn" x="82" y="80" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="107" y="95">hesapla</text>
      <rect class="n-warn" x="138" y="80" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="163" y="95">hesapla</text>
      <text class="t-xs t-muted t-start" x="20" y="135">Adım 2</text>
      <rect class="n-warn" x="82" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="107" y="135">hesapla</text>
      <rect class="n-warn" x="138" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="163" y="135">hesapla</text>
      <rect class="n-warn" x="194" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="219" y="135">hesapla</text>
      <text class="t-xs t-muted t-start" x="20" y="175">Adım 3</text>
      <rect class="n-warn" x="82" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="107" y="175">hesapla</text>
      <rect class="n-warn" x="138" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="163" y="175">hesapla</text>
      <rect class="n-warn" x="194" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="219" y="175">hesapla</text>
      <rect class="n-warn" x="250" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="275" y="175">hesapla</text>
      <text class="t-xs t-muted t-start" x="20" y="215">Adım 4</text>
      <rect class="n-warn" x="82" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="107" y="215">hesapla</text>
      <rect class="n-warn" x="138" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="163" y="215">hesapla</text>
      <rect class="n-warn" x="194" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="219" y="215">hesapla</text>
      <rect class="n-warn" x="250" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="275" y="215">hesapla</text>
      <rect class="n-warn" x="306" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="331" y="215">hesapla</text>

      <text class="t-b t-start" x="370" y="22">KV önbelleği ile</text>
      <text class="t-xs t-muted t-start" x="370" y="42">eski anahtar ve değerler bellekten</text>
      <text class="t-xs t-mono t-muted" x="457" y="66">bir</text>
      <text class="t-xs t-mono t-muted" x="513" y="66">gün</text>
      <text class="t-xs t-mono t-muted" x="569" y="66">kedi</text>
      <text class="t-xs t-mono t-muted" x="625" y="66">süt</text>
      <text class="t-xs t-mono t-muted" x="681" y="66">içti</text>
      <text class="t-xs t-muted t-start" x="370" y="95">Adım 1</text>
      <rect class="n-accent" x="432" y="80" width="50" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="457" y="95">hesapla</text>
      <rect class="n-accent" x="488" y="80" width="50" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="513" y="95">hesapla</text>
      <text class="t-xs t-muted t-start" x="370" y="135">Adım 2</text>
      <rect class="n-info" x="432" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="457" y="135">oku</text>
      <rect class="n-info" x="488" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="513" y="135">oku</text>
      <rect class="n-accent" x="544" y="120" width="50" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="569" y="135">hesapla</text>
      <text class="t-xs t-muted t-start" x="370" y="175">Adım 3</text>
      <rect class="n-info" x="432" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="457" y="175">oku</text>
      <rect class="n-info" x="488" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="513" y="175">oku</text>
      <rect class="n-info" x="544" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="569" y="175">oku</text>
      <rect class="n-accent" x="600" y="160" width="50" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="625" y="175">hesapla</text>
      <text class="t-xs t-muted t-start" x="370" y="215">Adım 4</text>
      <rect class="n-info" x="432" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="457" y="215">oku</text>
      <rect class="n-info" x="488" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="513" y="215">oku</text>
      <rect class="n-info" x="544" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="569" y="215">oku</text>
      <rect class="n-info" x="600" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-info" x="625" y="215">oku</text>
      <rect class="n-accent" x="656" y="200" width="50" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="681" y="215">hesapla</text>

      <rect class="n-warn" x="20" y="250" width="330" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="185" y="270">14 anahtar-değer hesabı</text>
      <rect class="n-tip" x="370" y="250" width="330" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="535" y="270">5 hesap, gerisi önbellekten okuma</text>
    </svg>
  </DiagramFrame>
</template>
