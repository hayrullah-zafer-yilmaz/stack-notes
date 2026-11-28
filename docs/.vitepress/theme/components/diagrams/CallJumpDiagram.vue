<template>
  <DiagramFrame caption="Fonksiyon çağrısıyla akışın atlaması. Yürütme ilk geçişte 3–6. satırlardaki fonksiyon bildiriminin üzerinden geçer, çünkü fonksiyon hazırlık aşamasında oluşturulmuştur. 9. satırdaki çağrı akışı gövdeye taşır (soldaki ok); return değeri alıp çağrının yapıldığı yere döner (sağdaki ok). Sağdaki liste adımları ve konsol çıktısını sırasıyla verir.">
    <svg viewBox="0 0 720 336" role="img" aria-labelledby="f12-title f12-desc">
      <title id="f12-title">Fonksiyon çağrısında çalışma sırası</title>
      <desc id="f12-desc">Solda on satırlık kod. Birinci satır A yazar; üç ile altı arası hesapla fonksiyonunun bildirimidir; sekizinci satır C yazar; dokuzuncu satır hesapla(5) çağrısıdır; onuncu satır D ve sonucu yazar. Soldaki turuncu ok dokuzuncu satırdan dördüncü satıra çağrıyı, sağdaki yeşil ok beşinci satırdan dokuzuncu satıra dönüşü gösterir. Sağdaki yedi adımlık liste: satır 1 A yazar, satır 8 C yazar, satır 9 hesapla çağrılır, satır 4 B yazar, satır 5 on döndürür, satır 9 sonuc on olur, satır 10 D 10 yazar.</desc>
      <defs>
        <marker id="f12-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="f12-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="70" y="28" width="320" height="270" rx="8" />

      <text class="t-xs t-muted" x="86" y="46">1</text>
      <text class="t-sm t-mono t-start" x="104" y="46">console.log('A')</text>

      <text class="t-xs t-muted" x="86" y="72">2</text>

      <text class="t-xs t-muted" x="86" y="98">3</text>
      <text class="t-sm t-mono t-start t-muted" x="104" y="98">function hesapla(x) {</text>

      <rect class="n-accent" x="98" y="111" width="284" height="52" rx="4" />
      <text class="t-xs t-muted" x="86" y="124">4</text>
      <text class="t-sm t-mono t-start t-on-accent" x="124" y="124">console.log('B')</text>
      <text class="t-xs t-muted" x="86" y="150">5</text>
      <text class="t-sm t-mono t-start t-on-accent" x="124" y="150">return x * 2</text>

      <text class="t-xs t-muted" x="86" y="176">6</text>
      <text class="t-sm t-mono t-start t-muted" x="104" y="176">}</text>

      <text class="t-xs t-muted" x="86" y="202">7</text>

      <text class="t-xs t-muted" x="86" y="228">8</text>
      <text class="t-sm t-mono t-start" x="104" y="228">console.log('C')</text>

      <rect class="n-plain" x="98" y="241" width="284" height="26" rx="4" />
      <text class="t-xs t-muted" x="86" y="254">9</text>
      <text class="t-sm t-mono t-start" x="104" y="254">const sonuc = hesapla(5)</text>

      <text class="t-xs t-muted" x="86" y="280">10</text>
      <text class="t-sm t-mono t-start" x="104" y="280">console.log('D', sonuc)</text>

      <path class="l-accent" d="M70 254 C 34 254, 34 124, 66 124" marker-end="url(#f12-ah-accent)" />
      <text class="t-xs t-b t-accent" x="30" y="189" transform="rotate(-90 30 189)">çağrı: hesapla(5)</text>

      <path class="l-tip" d="M384 150 C 436 150, 436 254, 388 254" marker-end="url(#f12-ah-tip)" />
      <text class="t-xs t-b t-tip" x="436" y="202" transform="rotate(-90 436 202)">return 10</text>

      <text class="t-sm t-b t-start" x="470" y="40">Çalışma sırası</text>

      <circle class="n-accent" cx="482" cy="68" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="68">1</text>
      <text class="t-xs t-start" x="500" y="68">satır 1 → konsol: A</text>

      <circle class="n-accent" cx="482" cy="100" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="100">2</text>
      <text class="t-xs t-start" x="500" y="100">satır 3–6 atlanır, satır 8 → C</text>

      <circle class="n-accent" cx="482" cy="132" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="132">3</text>
      <text class="t-xs t-start" x="500" y="132">satır 9: hesapla(5) çağrılır</text>

      <circle class="n-accent" cx="482" cy="164" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="164">4</text>
      <text class="t-xs t-start" x="500" y="164">satır 4 → konsol: B</text>

      <circle class="n-accent" cx="482" cy="196" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="196">5</text>
      <text class="t-xs t-start" x="500" y="196">satır 5: 10 döndürülür</text>

      <circle class="n-accent" cx="482" cy="228" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="228">6</text>
      <text class="t-xs t-start" x="500" y="228">satır 9: sonuc = 10</text>

      <circle class="n-accent" cx="482" cy="260" r="10" />
      <text class="t-xs t-b t-on-accent" x="482" y="260">7</text>
      <text class="t-xs t-start" x="500" y="260">satır 10 → konsol: D 10</text>

      <text class="t-xs t-muted t-start" x="70" y="320">Satır 3 ve 6 yürütmede çalışmaz: fonksiyon hazırlık aşamasında oluşturuldu.</text>
    </svg>
  </DiagramFrame>
</template>
