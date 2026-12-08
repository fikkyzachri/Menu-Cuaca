(function () {
  var NAMA_CUACA = { cerah: 'Cerah', berawan: 'Berawan', hujan: 'Hujan', badai: 'Badai' };
  var SUHU_DEFAULT = { cerah: 32, berawan: 28, hujan: 24, badai: 24 }; // dipakai saat mode manual
  var NAMA_SUHU = { panas: 'terasa panas', hangat: 'hangat', sejuk: 'sejuk' };

  var elList = document.getElementById('rekomendasi');
  var elStatus = document.getElementById('status');
  var elBtn = document.getElementById('btn-lokasi');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));

  // Maskot dinosaurus: aksesori dan celotehan per cuaca.
  var DINO = {
    cerah:   { aksesori: '🕶️', kata: 'Raawr! Panas-panas gini, yang dingin-dingin enak nih.' },
    berawan: { aksesori: '☁️', kata: 'Adem ya. Waktunya ngopi santai sambil lihat langit.' },
    hujan:   { aksesori: '☂️', kata: 'Hujan! Aku nggak mau basah. Yuk cari yang hangat-hangat.' },
    badai:   { aksesori: '⚡', kata: 'Gluduk! Mending diam di dalam sambil makan yang hangat.' }
  };

  function rupiah(n) { return 'Rp' + n.toLocaleString('id-ID'); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function alasan(item, cuaca, suhu) {
    var cocokCuaca = item.cuaca.indexOf(cuaca) >= 0;
    var cocokSuhu = item.suhu.indexOf(suhu) >= 0;
    if (cocokCuaca && cocokSuhu) return 'Pas untuk cuaca ' + NAMA_CUACA[cuaca].toLowerCase() + ' yang ' + NAMA_SUHU[suhu] + '.';
    if (cocokCuaca) return 'Cocok dinikmati saat cuaca ' + NAMA_CUACA[cuaca].toLowerCase() + '.';
    if (cocokSuhu) return 'Cocok untuk udara yang ' + NAMA_SUHU[suhu] + '.';
    return 'Favorit pelanggan yang selalu aman dipilih.';
  }

  function tampilkan(cuaca, suhu) {
    var hasil = window.Rekomendasi.rekomendasi(window.MENU, cuaca, suhu);
    elList.textContent = '';
    hasil.forEach(function (r, i) {
      var li = el('li', 'card');
      li.appendChild(el('span', 'rank', String(i + 1)));
      li.appendChild(el('span', 'emoji', r.item.emoji));
      var body = el('div', 'body');
      body.appendChild(el('h3', null, r.item.nama));
      body.appendChild(el('p', 'desc', r.item.deskripsi));
      body.appendChild(el('p', 'why', alasan(r.item, cuaca, suhu)));
      li.appendChild(body);
      li.appendChild(el('span', 'price', rupiah(r.item.harga)));
      elList.appendChild(li);
    });
  }

  function pilihCuaca(cuaca, suhu, sumber) {
    suhu = suhu || window.Rekomendasi.kategoriSuhu(SUHU_DEFAULT[cuaca]);
    chips.forEach(function (c) {
      var aktif = c.dataset.cuaca === cuaca;
      c.classList.toggle('on', aktif);
      c.setAttribute('aria-pressed', String(aktif));
    });
    elStatus.textContent = sumber;
    document.getElementById('dino-aksesori').textContent = DINO[cuaca].aksesori;
    document.getElementById('dino-bicara').textContent = DINO[cuaca].kata;
    tampilkan(cuaca, suhu);
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      pilihCuaca(c.dataset.cuaca, null, 'Mode manual: cuaca ' + NAMA_CUACA[c.dataset.cuaca].toLowerCase() + '.');
    });
  });

  elBtn.addEventListener('click', function () {
    if (!navigator.geolocation) { elStatus.textContent = 'Browser tidak mendukung lokasi. Pilih cuaca secara manual.'; return; }
    elBtn.disabled = true;
    elStatus.textContent = 'Mengambil lokasi…';
    navigator.geolocation.getCurrentPosition(function (pos) {
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + pos.coords.latitude.toFixed(2) +
        '&longitude=' + pos.coords.longitude.toFixed(2) + '&current=temperature_2m,weather_code&timezone=auto';
      fetch(url).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        var cuaca = window.Rekomendasi.kategoriCuaca(d.current.weather_code);
        var t = d.current.temperature_2m;
        pilihCuaca(cuaca, window.Rekomendasi.kategoriSuhu(t),
          'Cuaca di lokasimu: ' + NAMA_CUACA[cuaca].toLowerCase() + ', ' + Math.round(t) + '°C.');
      }).catch(function () {
        elStatus.textContent = 'Gagal mengambil data cuaca. Pilih cuaca secara manual.';
      }).then(function () { elBtn.disabled = false; });
    }, function () {
      elStatus.textContent = 'Izin lokasi ditolak. Pilih cuaca secara manual.';
      elBtn.disabled = false;
    }, { timeout: 10000 });
  });

  pilihCuaca('hujan', null, 'Pilih cuaca di bawah, atau pakai lokasimu.');
})();
