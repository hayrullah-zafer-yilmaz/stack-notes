<template>
  <DiagramFrame caption="Katı modun iki tür hatası. Üstte erken hata: motor ayrıştırma sırasında with, 010 ya da yinelenen parametre gibi bir yasak bulur ve SyntaxError verir; yürütme hiç başlamaz. Altta çalışma anı hatası: dosya sorunsuz ayrıştırılır, satırlar sırayla çalışır ve hatalı satıra gelindiğinde ReferenceError ya da TypeError fırlatılır; ondan önceki satırlar çalışmış, sonrakiler çalışmamış olur.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="f1-title f1-desc">
      <title id="f1-title">Katı modda erken hata ile çalışma anı hatasının zamanlaması</title>
      <desc id="f1-desc">İki şerit. Birinci şeritte kırmızı ayrıştırma kutusu ve kesikli, hiç başlamayan yürütme kutusu vardır. İkinci şeritte yeşil ayrıştırma kutusundan sonra satır 1 ve satır 2 başarıyla çalışır, satır 3 kırmızıdır ve hata fırlatır, satır 4 ve sonrası kesikli kutudur, çalışmaz. Altta soldan sağa zaman ekseni vardır.</desc>
      <defs>
        <marker id="f1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="20" y="24">Erken hata: SyntaxError</text>
      <text class="t-sm t-muted t-end" x="700" y="24">ayrıştırma anında yakalanır</text>

      <rect class="n-danger" x="20" y="42" width="210" height="60" rx="6" />
      <text class="t-b t-on-danger" x="125" y="62">Ayrıştırma</text>
      <text class="t-xs t-on-danger" x="125" y="84">with, 010, f(a, a) bulundu</text>

      <path class="l" d="M230 72 H256" marker-end="url(#f1-ah)" />

      <rect class="n-ghost" x="260" y="42" width="440" height="60" rx="6" />
      <text class="t-b t-muted" x="480" y="62">Yürütme hiç başlamaz</text>
      <text class="t-xs t-muted" x="480" y="84">hatalı satırdan önceki satırlar da çalışmaz</text>

      <text class="t-b t-start" x="20" y="134">Çalışma anı hatası: ReferenceError, TypeError</text>
      <text class="t-sm t-muted t-end" x="700" y="134">satır çalışınca fırlatılır</text>

      <rect class="n-tip" x="20" y="152" width="210" height="60" rx="6" />
      <text class="t-b t-on-tip" x="125" y="172">Ayrıştırma</text>
      <text class="t-xs t-on-tip" x="125" y="194">sözdizimi geçerli</text>

      <path class="l" d="M230 182 H256" marker-end="url(#f1-ah)" />

      <rect class="n-tip" x="260" y="152" width="100" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="310" y="172">satır 1</text>
      <text class="t-xs t-on-tip" x="310" y="194">çalıştı</text>

      <rect class="n-tip" x="370" y="152" width="100" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="420" y="172">satır 2</text>
      <text class="t-xs t-on-tip" x="420" y="194">çalıştı</text>

      <rect class="n-danger" x="480" y="152" width="100" height="60" rx="6" />
      <text class="t-sm t-b t-on-danger" x="530" y="172">satır 3</text>
      <text class="t-xs t-on-danger" x="530" y="194">hata fırlatır</text>

      <rect class="n-ghost" x="590" y="152" width="110" height="60" rx="6" />
      <text class="t-sm t-b t-muted" x="645" y="172">satır 4…</text>
      <text class="t-xs t-muted" x="645" y="194">çalışmaz</text>

      <path class="l" d="M20 242 H700" marker-end="url(#f1-ah)" />
      <text class="t-xs t-muted t-start" x="20" y="258">zaman</text>
      <text class="t-xs t-muted t-end" x="700" y="258">önce bütün dosya ayrıştırılır, sonra yürütülür</text>
    </svg>
  </DiagramFrame>
</template>
