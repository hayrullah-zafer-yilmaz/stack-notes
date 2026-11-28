<template>
  <DiagramFrame caption="Atıfın üç ayrıntı düzeyi. Cevap düzeyinde kaynaklar sonda bir liste halindedir ve hangi cümlenin hangi kaynağa dayandığı belli değildir. Cümle düzeyinde her cümlenin sonunda kendi kaynağı vardır. Alıntı düzeyinde cümleye kaynaktan birebir bir alıntı eşlik eder; kod, alıntının kaynakta gerçekten geçtiğini denetleyebilir. Düzey arttıkça cevap uzar, ama doğrulama kolaylaşır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r03f-title r03f-desc">
      <title id="r03f-title">Cevap, cümle ve alıntı düzeyinde atıf</title>
      <desc id="r03f-desc">Üç satır. Birinci satır cevap düzeyi: iki cümle ve sonda kaynaklar 1 ve 2; doğrulama zor. İkinci satır cümle düzeyi: her cümlenin sonunda kendi numarası; doğrulama orta. Üçüncü satır alıntı düzeyi: cümlenin yanında kaynak kimliği ve kaynaktan birebir alıntı; doğrulama kodla yapılabilir.</desc>

      <text class="t-xs t-b t-muted t-start" x="20" y="20">DÜZEY</text>
      <text class="t-xs t-b t-muted t-start" x="160" y="20">CEVAPTA NASIL GÖRÜNÜR?</text>
      <text class="t-xs t-b t-muted" x="645" y="20">DOĞRULAMA</text>

      <rect class="n" x="20" y="34" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="80" y="62">Cevap düzeyi</text>
      <rect class="n-plain" x="150" y="34" width="430" height="56" rx="8" />
      <text class="t-xs t-start" x="164" y="54">14 gün içinde ücretsiz iade edebilirsiniz. Kargo 500 TL</text>
      <text class="t-xs t-start" x="164" y="72">üzerinde ücretsizdir.   Kaynaklar: [1] [2]</text>
      <rect class="n-danger" x="590" y="44" width="110" height="36" rx="8" />
      <text class="t-sm t-b t-on-danger" x="645" y="62">zor</text>

      <rect class="n" x="20" y="104" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="80" y="132">Cümle düzeyi</text>
      <rect class="n-plain" x="150" y="104" width="430" height="56" rx="8" />
      <text class="t-xs t-start" x="164" y="124">14 gün içinde ücretsiz iade edebilirsiniz [iade-1].</text>
      <text class="t-xs t-start" x="164" y="142">Kargo 500 TL üzerinde ücretsizdir [kargo-3].</text>
      <rect class="n-warn" x="590" y="114" width="110" height="36" rx="8" />
      <text class="t-sm t-b t-on-warn" x="645" y="132">orta</text>

      <rect class="n" x="20" y="174" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="80" y="202">Alıntı düzeyi</text>
      <rect class="n-plain" x="150" y="174" width="430" height="56" rx="8" />
      <text class="t-xs t-start" x="164" y="194">14 gün içinde ücretsiz iade edebilirsiniz</text>
      <text class="t-xs t-mono t-start" x="164" y="212">[iade-1: "14 gün içinde ücretsiz iade edilebilir"]</text>
      <rect class="n-tip" x="590" y="184" width="110" height="36" rx="8" />
      <text class="t-sm t-b t-on-tip" x="645" y="202">kodla yapılır</text>
    </svg>
  </DiagramFrame>
</template>
