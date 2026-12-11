/* TezTekk Ortak Platform Kiti:
   - 45 Proje + 6 Lab Global Arama (Ctrl+K) & URL ?p= yönlendirme
   - localStorage İlerleme Takibi (Tamamlandı rozetleri)
   - .INO Dosyası İndir + BOM CSV / Yazdır
   - 60fps Canlı Osiloskop / Sinyal Grafiği & Web Audio Ses Efektleri
   - PWA Çevrimdışı Kurulum (sw.js), TR/EN Dil Desteği & Opsiyonel Analitik
*/
(function () {
    const STORAGE_KEY = 'teztekk_progress_v1';
    const LANG_KEY = 'teztekk_lang_v1';

    // İsteğe bağlı ücretsiz gizlilik dostu analitik (boş bırakıldığında dış istek göndermez)
    const GOATCOUNTER_SITE = '';        // Örn: 'teztekk' -> https://teztekk.goatcounter.com
    const CF_WEB_ANALYTICS_TOKEN = '';  // Örn: Cloudflare Web Analytics token

    const ALL_PROJECTS = [
        // MÜHENDİSLİK LABORATUVARLARI & ARAÇLAR (6)
        { level: 'lab', file: 'plc-lab.html', id: 1, title: 'PLC Ladder (Merdiven Diyagramı) Simülatörü', tags: 'plc ladder tia portal mühürleme yıldız üçgen ton tof ctu emniyet sil-3' },
        { level: 'lab', file: 'pinout.html', id: 2, title: 'İnteraktif Kart Pinout Rehberi (ESP32 / Uno / Nano / STM32)', tags: 'pinout esp32 arduino uno nano stm32 strapping boot pwm adc i2c spi uart' },
        { level: 'lab', file: 'stream-deck.html', id: 3, title: 'TezTekk Custom Stream Deck & Web Serial Konfigüratör', tags: 'stream deck makro rgb oled tft esp32 c# web serial konfigüratör' },
        { level: 'lab', file: 'rehber-sertifika.html', id: 4, title: 'Arıza Teşhis Rehberi (16), Seviye Sınavı (30) & Sertifika', tags: 'arıza teşhis troubleshooting quiz test sınav başarı sertifikası png' },
        { level: 'lab', file: 'araclar.html', id: 5, title: 'Mühendislik Araç Kutusu (6 Canlı Hesaplayıcı)', tags: 'direnç renk kodu led ohm gerilim bölücü adc step cnc pnömatik piston kablo kesiti' },
        { level: 'lab', file: 'serial-lab.html', id: 6, title: 'Web Serial API Donanım Konsolu & 3D (.STL) Görüntüleyici', tags: 'web serial usb plotter terminal csv 3d stl kasa görüntüleyici' },
        // TEMEL SEVİYE (1-15)
        { level: 'temel', file: 'temel-seviye.html', id: 1, title: 'LED Blink (Temel Çıkış Kontrolü)', tags: 'led blink output 220 ohm dijital çıkış' },
        { level: 'temel', file: 'temel-seviye.html', id: 2, title: 'Trafik Işığı Kontrol Sistemi', tags: 'trafik ışığı led kırmızı sarı yeşil zamanlama' },
        { level: 'temel', file: 'temel-seviye.html', id: 3, title: 'Push Buton ile LED Kontrolü', tags: 'buton input_pullup dijital giriş switch' },
        { level: 'temel', file: 'temel-seviye.html', id: 4, title: 'Potansiyometre ile Analog Değer Okuma', tags: 'potansiyometre adc analog a0 gpio34' },
        { level: 'temel', file: 'temel-seviye.html', id: 5, title: 'PWM ile Kademeli LED Parlaklık (Dimmer)', tags: 'pwm dimmer duty cycle analogwrite' },
        { level: 'temel', file: 'temel-seviye.html', id: 6, title: 'LDR Işık Sensörü ile Otomatik Sokak Lambası', tags: 'ldr fotodirenç ışık lux sokak lambası' },
        { level: 'temel', file: 'temel-seviye.html', id: 7, title: 'RGB LED ile 16 Milyon Renk Sentezi', tags: 'rgb led pwm renk sentezi' },
        { level: 'temel', file: 'temel-seviye.html', id: 8, title: 'Piezo Buzzer ile Ses ve Uyarı Sistemi', tags: 'buzzer piezo tone frekans alarm ses' },
        { level: 'temel', file: 'temel-seviye.html', id: 9, title: 'SG90 Servo Motor Açısal Kontrolü', tags: 'sg90 servo motor 50hz açı pwm' },
        { level: 'temel', file: 'temel-seviye.html', id: 10, title: 'HC-SR04 Ultrasonik Mesafe Sensörü', tags: 'hc-sr04 ultrasonik mesafe trig echo' },
        { level: 'temel', file: 'temel-seviye.html', id: 11, title: 'DHT11 Sıcaklık ve Nem İzleme Sistemi', tags: 'dht11 sıcaklık nem 1-wire mini scada' },
        { level: 'temel', file: 'temel-seviye.html', id: 12, title: 'PC Seri Port Üzerinden Uzaktan Komut Kontrolü', tags: 'uart serial seri port haberleşme' },
        { level: 'temel', file: 'temel-seviye.html', id: 13, title: '5 LED\'li VU-Meter Seviye Göstergesi', tags: 'vu-meter array dizi bar grafik led' },
        { level: 'temel', file: 'temel-seviye.html', id: 14, title: 'Acil Durdurma (Emergency Stop) Kesme Sistemi', tags: 'interrupt kesme isr e-stop acil durdurma' },
        { level: 'temel', file: 'temel-seviye.html', id: 15, title: 'Akıllı Otopark Bariyer ve Doluluk Sistemi', tags: 'otopark bariyer hc-sr04 servo final' },

        // ORTA SEVİYE (1-15)
        { level: 'orta', file: 'orta-seviye.html', id: 1, title: '16x2 I2C LCD Ekran ile Canlı Sensör Veri Paneli', tags: 'i2c lcd 16x2 pcf8574 hmi sda scl' },
        { level: 'orta', file: 'orta-seviye.html', id: 2, title: '5V Tek Kanallı Röle ile 220V AC Yük Kontrolü', tags: 'röle relay 220v ac optokuplör güç' },
        { level: 'orta', file: 'orta-seviye.html', id: 3, title: 'L298N Motor Sürücü ile DC Motor Hız ve Yön Kontrolü', tags: 'l298n h-bridge dc motor pwm hız yön vfd' },
        { level: 'orta', file: 'orta-seviye.html', id: 4, title: '28BYJ-48 Step Motor ve ULN2003 Sürücü Kontrolü', tags: '28byj-48 uln2003 step motor adım konumlama' },
        { level: 'orta', file: 'orta-seviye.html', id: 5, title: 'IR Alıcı ile Uzaktan Kumanda Kod Çözme', tags: 'ir tsop4838 38khz nec uzaktan kumanda' },
        { level: 'orta', file: 'orta-seviye.html', id: 6, title: '4x4 Keypad ile Şifreli Kapı Kilit Sistemi', tags: 'keypad 4x4 matris şifre kapı kilidi servo' },
        { level: 'orta', file: 'orta-seviye.html', id: 7, title: '74HC595 Shift Register ile 7-Segment Sayıcı', tags: '74hc595 shift register 7-segment display sayıcı' },
        { level: 'orta', file: 'orta-seviye.html', id: 8, title: 'HC-SR501 PIR Hareket Sensörlü Güvenlik Alarmı', tags: 'pir hc-sr501 hareket alarm buzzer' },
        { level: 'orta', file: 'orta-seviye.html', id: 9, title: 'MQ-2 Yanıcı Gaz ve Duman Dedektörü', tags: 'mq-2 gaz duman ppm lpg alarm' },
        { level: 'orta', file: 'orta-seviye.html', id: 10, title: 'KY-040 Rotary Encoder ile Hassas Menü Kontrolü', tags: 'ky-040 rotary encoder quadrature clk dt' },
        { level: 'orta', file: 'orta-seviye.html', id: 11, title: '2 Eksenli Joystick ile Pan-Tilt Çift Servo Kontrolü', tags: 'joystick pan tilt çift servo ky-023' },
        { level: 'orta', file: 'orta-seviye.html', id: 12, title: 'DS3231 RTC Modülü ile Zaman Programlı Röle', tags: 'ds3231 rtc i2c saat zaman rölesi' },
        { level: 'orta', file: 'orta-seviye.html', id: 13, title: 'Kapasitif Toprak Nem Sensörlü Otomatik Sulama', tags: 'toprak nem sulama pompa röle tarım' },
        { level: 'orta', file: 'orta-seviye.html', id: 14, title: 'HC-05 Bluetooth Modülü ile Mobil Akıllı Ev Kontrolü', tags: 'hc-05 bluetooth uart kablosuz mobil' },
        { level: 'orta', file: 'orta-seviye.html', id: 15, title: 'Akıllı Sera & İklimlendirme Otomasyon İstasyonu', tags: 'sera scada dht11 lcd röle fan' },

        // İLERİ SEVİYE (1-15)
        { level: 'ileri', file: 'ileri-seviye.html', id: 1, title: 'MAX485 Modbus RTU Çoklu Cihaz Veri Hattı', tags: 'max485 rs485 modbus rtu plc diferansiyel' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 2, title: 'MCP2515 CAN-Bus 2.0B Endüstriyel Telemetri Düğümü', tags: 'mcp2515 can-bus spi otomotiv cob-id' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 3, title: 'Çift Kanallı Emniyet Rölesi & Acil Stop (SIL-3 / PLe)', tags: 'pilz emniyet rölesi sil-3 e-stop çift kanal' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 4, title: 'Kapalı Çevrim PID Fırın Sıcaklık Kontrolü (MAX6675 + SSR)', tags: 'pid max6675 termokupl ssr-25da sıcaklık fırın' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 5, title: 'Enkoderli DC Motor Kapalı Çevrim Hız & Yük Kompanzasyonu', tags: 'enkoder dc motor l298n kapalı çevrim rpm' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 6, title: 'MPU6050 6-Eksen IMU Rulman Titreşim & Kestirimci Bakım', tags: 'mpu6050 imu titreşim kestirimci bakım rulman' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 7, title: 'HX711 Load Cell Gravimetrik Dolum & Dara (Tare)', tags: 'hx711 load cell kantar tartım dolum 24-bit' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 8, title: 'VL53L0X ToF Lazer ile Çift Bölgeli Alan Koruma', tags: 'vl53l0x tof lazer alan koruma safety scanner' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 9, title: 'ZPA Akıllı Konveyör & Hat Sıkışma (Jam) Algoritması', tags: 'zpa konveyör fotosel sıkışma jam lojistik' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 10, title: '3 Fazlı Şebeke Enerji Analizörü & Faz Koruma Rölesi', tags: '3 faz zmpt101b şebeke gerilim koruma kontaktör' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 11, title: '5/2 Selenoid Valf & Çift Etkili Pnömatik Piston (A+/A-)', tags: '5/2 selenoid valf pnömatik piston reed switch' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 12, title: 'NEMA-17 Bipolar Step + A4988 Sürücü & CNC Homing', tags: 'nema-17 a4988 step cnc homing limit switch' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 13, title: 'Wi-Fi / MQTT Endüstriyel Bulut Telemetri Ağ Geçidi', tags: 'wifi mqtt iiot bulut json esp32' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 14, title: 'Nextion TFT Dokunmatik HMI & Ürün Reçete Yönetimi', tags: 'nextion tft hmi reçete dokunmatik uart' },
        { level: 'ileri', file: 'ileri-seviye.html', id: 15, title: 'TezTekk Custom Stream Deck (ESP32 + TFT + 3×OLED + C#)', tags: 'stream deck makro konsol esp32 c# oled tft' }
    ];

    function detectPageLevel() {
        const p = (location.pathname || '').toLowerCase();
        if (p.includes('temel-seviye')) return 'temel';
        if (p.includes('orta-seviye')) return 'orta';
        if (p.includes('ileri-seviye')) return 'ileri';
        return 'other';
    }
    const PAGE_LEVEL = detectPageLevel();

    function getProgress() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
        catch { return {}; }
    }
    function saveProgress(obj) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch {}
    }
    function isProjectDone(level, id) {
        const prog = getProgress();
        return Boolean(prog[`${level}-${id}`]);
    }
    function toggleProjectDone(level, id) {
        const prog = getProgress();
        const key = `${level}-${id}`;
        prog[key] = !prog[key];
        saveProgress(prog);
        updateProgressUI();
        playClickSound(prog[key] ? 780 : 420);
    }
    function countDone(level) {
        const prog = getProgress();
        let c = 0;
        for (let i = 1; i <= 15; i++) if (prog[`${level}-${i}`]) c++;
        return c;
    }

    // --- WEB AUDIO API SES MOTORU ---
    let soundEnabled = false;
    let audioCtx = null;
    let lastBeepAt = 0;
    let lastRelayHash = '';

    function ensureAudio() {
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    }
    function playClickSound(freq = 620) {
        if (!soundEnabled) return;
        ensureAudio();
        if (!audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.055);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); osc.stop(audioCtx.currentTime + 0.06);
        } catch {}
    }
    function playAlarmTone(freq = 1200) {
        if (!soundEnabled) return;
        const now = Date.now();
        if (now - lastBeepAt < 450) return;
        lastBeepAt = now;
        ensureAudio();
        if (!audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); osc.stop(audioCtx.currentTime + 0.17);
        } catch {}
    }

    // --- GLOBAL ARAMA MODALI ---
    let modalEl = null;
    let activeFilter = 'all';

    function buildSearchModal() {
        const backdrop = document.createElement('div');
        backdrop.className = 'tk-modal-backdrop';
        backdrop.id = 'tkSearchModal';
        backdrop.innerHTML = `
            <div class="tk-modal" role="dialog" aria-label="45 Proje Arama">
                <div class="tk-modal-top">
                    <input type="text" id="tkSearchInput" class="tk-search-input" placeholder="45 proje içinde ara... (ör: PID, L298N, RS485, VL53L0X, Servo, ZPA)">
                    <button class="tk-toolbar-btn" id="tkCloseSearch">ESC ✕</button>
                </div>
                <div class="tk-filter-pills">
                    <button class="tk-fpill active" data-f="all">Tümü (51)</button>
                    <button class="tk-fpill" data-f="lab">⚡ Lab (6)</button>
                    <button class="tk-fpill" data-f="temel">01 // Temel (15)</button>
                    <button class="tk-fpill" data-f="orta">02 // Orta (15)</button>
                    <button class="tk-fpill" data-f="ileri">03 // İleri (15)</button>
                </div>
                <div class="tk-results" id="tkSearchResults"></div>
            </div>
        `;
        document.body.appendChild(backdrop);
        modalEl = backdrop;

        const input = backdrop.querySelector('#tkSearchInput');
        const closeBtn = backdrop.querySelector('#tkCloseSearch');
        backdrop.addEventListener('click', e => { if (e.target === backdrop) closeSearch(); });
        closeBtn.addEventListener('click', closeSearch);
        input.addEventListener('input', renderSearchResults);

        backdrop.querySelectorAll('.tk-fpill').forEach(btn => {
            btn.addEventListener('click', () => {
                activeFilter = btn.dataset.f;
                backdrop.querySelectorAll('.tk-fpill').forEach(b => b.classList.toggle('active', b === btn));
                renderSearchResults();
            });
        });

        document.addEventListener('keydown', e => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                openSearch();
            } else if (e.key === 'Escape' && modalEl.classList.contains('open')) {
                closeSearch();
            }
        });
    }

    function openSearch() {
        if (!modalEl) buildSearchModal();
        modalEl.classList.add('open');
        const inp = modalEl.querySelector('#tkSearchInput');
        inp.value = '';
        renderSearchResults();
        setTimeout(() => inp.focus(), 30);
    }
    function closeSearch() {
        if (modalEl) modalEl.classList.remove('open');
    }
    window.openTezTekkSearch = openSearch;

    function renderSearchResults() {
        const q = (modalEl.querySelector('#tkSearchInput').value || '').trim().toLowerCase();
        const box = modalEl.querySelector('#tkSearchResults');
        const list = ALL_PROJECTS.filter(item => {
            if (activeFilter !== 'all' && item.level !== activeFilter) return false;
            if (!q) return true;
            return (item.title + ' ' + item.tags + ' ' + item.level + ' ' + item.id).toLowerCase().includes(q);
        });
        if (!list.length) {
            box.innerHTML = `<div class="tk-empty">Aramanızla eşleşen proje bulunamadı.</div>`;
            return;
        }
        const lvlLabel = { lab: 'LAB', temel: 'TEMEL', orta: 'ORTA', ileri: 'İLERİ' };
        box.innerHTML = list.map(item => {
            const done = item.level !== 'lab' && isProjectDone(item.level, item.id);
            const href = item.level === 'lab' ? item.file : `${item.file}?p=${item.id}`;
            const prefix = item.level === 'lab' ? 'LAB' : String(item.id).padStart(2,'0');
            return `
                <a class="tk-result-item" href="${href}" data-lvl="${item.level}" data-id="${item.id}">
                    <div>
                        <div class="tk-result-title">${prefix} // ${item.title} ${done ? '<span style="color:#00e676;">✓</span>' : ''}</div>
                        <div class="tk-result-tags">${item.tags}</div>
                    </div>
                    <span class="tk-result-lvl tk-lvl-${item.level}">${lvlLabel[item.level]}</span>
                </a>
            `;
        }).join('');

        box.querySelectorAll('.tk-result-item').forEach(a => {
            a.addEventListener('click', e => {
                if (a.dataset.lvl === PAGE_LEVEL && typeof loadProject === 'function') {
                    e.preventDefault();
                    loadProject(parseInt(a.dataset.id, 10));
                    closeSearch();
                    const topBar = document.querySelector('.board-section');
                    if (topBar) topBar.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    // --- TR / EN DİL ANAHTARI ---
    function getLang() {
        try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'tr'; } catch { return 'tr'; }
    }
    function applyLanguage(lang) {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-en]').forEach(el => {
            if (!el.dataset.tr) el.dataset.tr = el.innerHTML;
            el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.tr;
        });
        document.querySelectorAll('[data-en-placeholder]').forEach(el => {
            if (!el.dataset.trPlaceholder) el.dataset.trPlaceholder = el.placeholder;
            el.placeholder = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.trPlaceholder;
        });
        document.querySelectorAll('.tk-lang-btn').forEach(btn => {
            btn.textContent = lang === 'en' ? '🇹🇷 TR' : '🇬🇧 EN';
            btn.title = lang === 'en' ? 'Türkçeye geç' : 'Switch to English';
        });
        const sBtn = document.getElementById('tkSoundBtn');
        if (sBtn) sBtn.textContent = lang === 'en'
            ? (soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off')
            : (soundEnabled ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı');
    }
    function toggleLang() {
        const next = getLang() === 'tr' ? 'en' : 'tr';
        try { localStorage.setItem(LANG_KEY, next); } catch {}
        applyLanguage(next);
    }
    window.toggleTezTekkLang = toggleLang;

    // --- PWA SERVICE WORKER & UYGULAMA KURULUMU ---
    let deferredInstallPrompt = null;
    function setupPwa() {
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
        window.addEventListener('beforeinstallprompt', e => {
            e.preventDefault();
            deferredInstallPrompt = e;
            document.querySelectorAll('.tk-install-btn').forEach(b => { b.style.display = 'inline-flex'; });
        });
    }
    window.installTezTekkPwa = async function () {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch {}
        deferredInstallPrompt = null;
        document.querySelectorAll('.tk-install-btn').forEach(b => { b.style.display = 'none'; });
    };

    // --- GİZLİLİK DOSTU ANALİTİK KANCASI ---
    function initAnalytics() {
        if (GOATCOUNTER_SITE) {
            const s = document.createElement('script');
            s.async = true;
            s.dataset.goatcounter = `https://${GOATCOUNTER_SITE}.goatcounter.com/count`;
            s.src = 'https://gc.zgo.at/count.js';
            document.head.appendChild(s);
        }
        if (CF_WEB_ANALYTICS_TOKEN) {
            const s = document.createElement('script');
            s.defer = true;
            s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
            s.dataset.cfBeacon = JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN });
            document.head.appendChild(s);
        }
    }

    // --- HEADER ARAÇLARI (ARA + DİL + PWA KUR + SES + EK LİNKLER) ---
    function enhanceHeader() {
        const nav = document.querySelector('.level-nav');
        if (!nav) return;

        if (!nav.querySelector('a[href="plc-lab.html"]')) {
            const aPlc = document.createElement('a');
            aPlc.href = 'plc-lab.html';
            aPlc.className = 'nav-pill';
            aPlc.textContent = '⚡ PLC Lab';
            nav.appendChild(aPlc);
        }
        if (!nav.querySelector('a[href="pinout.html"]')) {
            const aPin = document.createElement('a');
            aPin.href = 'pinout.html';
            aPin.className = 'nav-pill';
            aPin.textContent = '📌 Pinout';
            nav.appendChild(aPin);
        }
        if (!nav.querySelector('a[href="araclar.html"]')) {
            const aTools = document.createElement('a');
            aTools.href = 'araclar.html';
            aTools.className = 'nav-pill';
            aTools.textContent = '⚙ Araçlar';
            nav.appendChild(aTools);
        }
        if (!nav.querySelector('a[href="rehber-sertifika.html"]')) {
            const aCert = document.createElement('a');
            aCert.href = 'rehber-sertifika.html';
            aCert.className = 'nav-pill';
            aCert.textContent = '🏆 Sertifika';
            nav.appendChild(aCert);
        }

        const searchBtn = document.createElement('button');
        searchBtn.className = 'tk-toolbar-btn';
        searchBtn.type = 'button';
        searchBtn.innerHTML = '🔍 Ara <span style="opacity:0.6;font-size:0.7rem;">Ctrl+K</span>';
        searchBtn.onclick = openSearch;
        nav.appendChild(searchBtn);

        const langBtn = document.createElement('button');
        langBtn.className = 'tk-toolbar-btn tk-lang-btn';
        langBtn.type = 'button';
        langBtn.textContent = '🇬🇧 EN';
        langBtn.onclick = toggleLang;
        nav.appendChild(langBtn);

        const instBtn = document.createElement('button');
        instBtn.className = 'tk-toolbar-btn tk-install-btn';
        instBtn.type = 'button';
        instBtn.style.display = 'none';
        instBtn.textContent = '📲 Kur';
        instBtn.onclick = window.installTezTekkPwa;
        nav.appendChild(instBtn);

        if (PAGE_LEVEL !== 'other') {
            const sndBtn = document.createElement('button');
            sndBtn.className = 'tk-toolbar-btn';
            sndBtn.id = 'tkSoundBtn';
            sndBtn.type = 'button';
            sndBtn.textContent = '🔇 Ses: Kapalı';
            sndBtn.onclick = () => {
                soundEnabled = !soundEnabled;
                const en = getLang() === 'en';
                sndBtn.textContent = en ? (soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off') : (soundEnabled ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı');
                sndBtn.classList.toggle('tk-on', soundEnabled);
                if (soundEnabled) playClickSound(880);
            };
            nav.appendChild(sndBtn);
        }
    }

    // --- İLERLEME ÇUBUĞU (SEVİYE SAYFALARI + ANA SAYFA) ---
    function injectProgressBar() {
        if (PAGE_LEVEL === 'other') {
            // Ana sayfa seviye kartlarına ilerleme rozeti ekle
            ['temel', 'orta', 'ileri'].forEach(lvl => {
                const slot = document.querySelector(`[data-level-progress="${lvl}"]`);
                if (!slot) return;
                const done = countDone(lvl);
                const pct = Math.round((done / 15) * 100);
                slot.innerHTML = `
                    <div style="display:flex;justify-content:space-between;font-family:monospace;font-size:0.75rem;color:#a3a3a3;margin-bottom:4px;">
                        <span>İLERLEME</span><strong style="color:${done > 0 ? '#00e676' : '#a3a3a3'}">${done} / 15 (%${pct})</strong>
                    </div>
                    <div class="tk-progress-track"><div class="tk-progress-fill" style="width:${pct}%"></div></div>
                `;
            });
            return;
        }

        const strip = document.getElementById('numStrip');
        if (!strip || document.getElementById('tkProgressWrap')) return;
        const wrap = document.createElement('div');
        wrap.className = 'tk-progress-wrap';
        wrap.id = 'tkProgressWrap';
        wrap.innerHTML = `
            <div class="tk-progress-bar-box">
                <span style="color:#a3a3a3;">KİŞİSEL İLERLEME (<strong style="color:#fff;">${PAGE_LEVEL.toUpperCase()}</strong>):</span>
                <div class="tk-progress-track"><div class="tk-progress-fill" id="tkProgFill"></div></div>
                <strong id="tkProgText" style="color:#00e676;">0 / 15 (%0)</strong>
            </div>
        `;
        strip.parentNode.insertBefore(wrap, strip.nextSibling);
    }

    function updateProgressUI() {
        if (PAGE_LEVEL === 'other') return;
        const done = countDone(PAGE_LEVEL);
        const pct = Math.round((done / 15) * 100);
        const fill = document.getElementById('tkProgFill');
        const text = document.getElementById('tkProgText');
        if (fill) fill.style.width = `${pct}%`;
        if (text) text.textContent = `${done} / 15 (%${pct})`;

        for (let i = 1; i <= 15; i++) {
            const pill = document.getElementById(`pill-${i}`);
            if (pill) pill.classList.toggle('tk-done', isProjectDone(PAGE_LEVEL, i));
        }

        const curId = typeof activeId !== 'undefined' ? activeId : 1;
        const btn = document.getElementById('tkDoneBtn');
        if (btn) {
            const d = isProjectDone(PAGE_LEVEL, curId);
            btn.textContent = d ? '✓ Tamamlandı' : '○ Tamamlandı İşaretle';
            btn.classList.toggle('is-done', d);
        }
    }

    // --- KART ENJEKSİYONU: TAMAMLANDI BUTONU, .INO İNDİR, BOM CSV/YAZDIR, OSİLOSKOP ---
    let scopeHistoryA = [];
    let scopeHistoryB = [];
    let scopePhase = 0;

    function enhanceProjectCard() {
        if (PAGE_LEVEL === 'other') return;
        const curId = typeof activeId !== 'undefined' ? activeId : 1;
        const mcu = typeof currentMcu !== 'undefined' ? currentMcu : 'arduino';

        // 1. Kart başlığına "Tamamlandı" butonu
        const header = document.querySelector('.card-header');
        if (header && !document.getElementById('tkDoneBtn')) {
            const sw = header.querySelector('.mcu-switcher');
            const doneBtn = document.createElement('button');
            doneBtn.id = 'tkDoneBtn';
            doneBtn.type = 'button';
            doneBtn.className = 'tk-done-btn';
            doneBtn.onclick = () => toggleProjectDone(PAGE_LEVEL, typeof activeId !== 'undefined' ? activeId : 1);
            if (sw) {
                const holder = document.createElement('div');
                holder.style.display = 'flex';
                holder.style.alignItems = 'center';
                holder.style.gap = '10px';
                holder.style.flexWrap = 'wrap';
                sw.parentNode.insertBefore(holder, sw);
                holder.appendChild(doneBtn);
                holder.appendChild(sw);
            } else {
                header.appendChild(doneBtn);
            }
        }

        // 2. Kod alanına .INO İndir butonu
        const codeTop = document.querySelector('.code-top');
        if (codeTop && !document.getElementById('tkDownloadIno')) {
            const copyBtn = codeTop.querySelector('.copy-btn');
            const grp = document.createElement('div');
            grp.className = 'tk-action-group';
            const dlBtn = document.createElement('button');
            dlBtn.id = 'tkDownloadIno';
            dlBtn.type = 'button';
            dlBtn.className = 'tk-mini-btn';
            dlBtn.textContent = '⬇ .INO İndir';
            dlBtn.onclick = () => {
                const pre = document.getElementById('activeCodeBlock');
                if (!pre) return;
                const liveId = typeof activeId !== 'undefined' ? activeId : curId;
                const liveMcu = typeof currentMcu !== 'undefined' ? currentMcu : mcu;
                const fileName = `TezTekk_${PAGE_LEVEL}_Proje_${String(liveId).padStart(2,'0')}_${liveMcu === 'esp32' ? 'ESP32' : 'Arduino'}.ino`;
                const blob = new Blob([pre.textContent], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; a.click();
                setTimeout(() => URL.revokeObjectURL(url), 500);
            };
            if (copyBtn) {
                copyBtn.parentNode.insertBefore(grp, copyBtn);
                grp.appendChild(dlBtn);
                grp.appendChild(copyBtn);
            }
        }

        // 3. BOM tablosuna CSV İndir + Yazdır butonları
        const bomHeader = document.querySelector('.info-box:not(.purpose-box) .info-box-header');
        if (bomHeader && !document.getElementById('tkBomCsv')) {
            const grp = document.createElement('div');
            grp.className = 'tk-action-group';
            const csvBtn = document.createElement('button');
            csvBtn.id = 'tkBomCsv';
            csvBtn.type = 'button';
            csvBtn.className = 'tk-mini-btn';
            csvBtn.textContent = '📄 CSV';
            csvBtn.onclick = () => {
                const liveId = typeof activeId !== 'undefined' ? activeId : curId;
                const rows = Array.from(document.querySelectorAll('.bom-table tr')).map(tr =>
                    Array.from(tr.children).map(td => `"${td.textContent.trim().replace(/"/g, '""')}"`).join(',')
                );
                const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = `TezTekk_BOM_${PAGE_LEVEL}_${String(liveId).padStart(2,'0')}.csv`; a.click();
                setTimeout(() => URL.revokeObjectURL(url), 500);
            };
            const prtBtn = document.createElement('button');
            prtBtn.type = 'button';
            prtBtn.className = 'tk-mini-btn';
            prtBtn.textContent = '🖨️ Yazdır';
            prtBtn.onclick = () => window.print();
            grp.appendChild(csvBtn);
            grp.appendChild(prtBtn);
            bomHeader.appendChild(grp);
        }

        // 4. Canlı Osiloskop / Sinyal Grafiği
        const simPanel = document.querySelector('.sim-panel');
        if (simPanel && !document.getElementById('tkScopeCanvas')) {
            scopeHistoryA = [];
            scopeHistoryB = [];
            const box = document.createElement('div');
            box.className = 'tk-scope-box';
            box.innerHTML = `
                <div class="tk-scope-head">
                    <span><strong>📈 CANLI OSİLOSKOP / LOJİK</strong> — <span id="tkScopeTitle">Sinyal Akışı</span></span>
                    <span id="tkScopeReadout">CH1: --</span>
                </div>
                <canvas id="tkScopeCanvas" class="tk-scope-canvas"></canvas>
            `;
            simPanel.appendChild(box);
        }

        updateProgressUI();
    }

    // --- CANLI OSİLOSKOP VERİ ÖRNEKLEME & ÇİZİM ---
    function sampleScopeSignal() {
        const st = typeof simState !== 'undefined' ? simState : null;
        const id = typeof activeId !== 'undefined' ? activeId : 1;
        if (!st) return { mode: 'wave', title: 'Sinyal', ch1: 0.5, ch2: null, readout: '--' };

        // Ses tetikleyicileri (yalnızca soundEnabled açıkken çalar)
        if (soundEnabled) {
            const alarmNow =
                (PAGE_LEVEL === 'temel' && id === 8 && st.buzzerOn) ||
                (PAGE_LEVEL === 'orta' && ((id === 8 && st.pirMotion) || (id === 9 && st.mqPpm > 400))) ||
                (PAGE_LEVEL === 'ileri' && ((id === 6 && st.imuG > 2.5) || (id === 8 && st.tofDistCm < 30) || (id === 9 && st.zpaJam)));
            if (alarmNow) playAlarmTone(PAGE_LEVEL === 'ileri' ? 1550 : 1200);

            const relayProj = `${PAGE_LEVEL}-${id}`;
            const relayKey = `${st.relayOn}-${st.safetyRun}-${st.valveOn}-${st.btnPressed}-${st.eStop}-${st.estopPressed}`;
            if (lastRelayHash && lastRelayHash.startsWith(relayProj + '|') && lastRelayHash !== `${relayProj}|${relayKey}`) {
                playClickSound(540);
            }
            lastRelayHash = `${relayProj}|${relayKey}`;
        }

        scopePhase += 0.18;

        if (PAGE_LEVEL === 'temel') {
            if (id === 1) return { mode: 'logic', title: 'D13 Dijital Çıkış', ch1: st.blinkOn ? 1 : 0, readout: `CH1: ${st.blinkOn ? '5.0V (HIGH)' : '0.0V (LOW)'}` };
            if (id === 2) return { mode: 'logic', title: 'Trafik Faz Sinyali', ch1: st.trafficPhase === 2 ? 1 : 0, ch2: (st.trafficPhase === 0 || st.trafficPhase === 1) ? 1 : 0, readout: `YEŞİL:${st.trafficPhase===2?1:0} | KIRMIZI:${st.trafficPhase<2?1:0}` };
            if (id === 3) return { mode: 'logic', title: 'INPUT_PULLUP Lojik', ch1: st.btnPressed ? 0 : 1, ch2: st.btnPressed ? 1 : 0, readout: `BTN:${st.btnPressed?'LOW':'HIGH'} | LED:${st.btnPressed?'ON':'OFF'}` };
            if (id === 4) return { mode: 'analog', title: 'ADC Analog Gerilim', ch1: st.potVal / 1023, readout: `ADC: ${st.potVal} (${(st.potVal/1023*5).toFixed(2)}V)` };
            if (id === 5) return { mode: 'pwm', title: 'PWM Kare Dalga (490Hz)', duty: st.pwmDuty / 100, readout: `DUTY: %${st.pwmDuty} | Vavg: ${(st.pwmDuty*0.05).toFixed(2)}V` };
            if (id === 6) return { mode: 'analog', title: 'LDR Işık vs Eşik (450 Lux)', ch1: st.ldrVal / 1000, ch2: 0.45, readout: `LDR: ${st.ldrVal} Lux | EŞİK: 450` };
            if (id === 7) return { mode: 'pwm', title: 'RGB PWM Modülasyonu', duty: Math.max(st.rgbR, st.rgbG, st.rgbB) / 255, readout: `R:${st.rgbR} G:${st.rgbG} B:${st.rgbB}` };
            if (id === 8) return { mode: 'sine', title: 'Piezo 1200Hz Kare Dalga', freq: st.buzzerOn ? 3.5 : 0, amp: st.buzzerOn ? 0.85 : 0, readout: st.buzzerOn ? '1200 Hz AKTİF' : '0 Hz (SESSİZ)' };
            if (id === 9) return { mode: 'pwm', title: 'Servo 50Hz Darbe (1ms–2ms)', duty: 0.1 + (st.servoDeg / 180) * 0.65, readout: `AÇI: ${st.servoDeg}° | ${(1 + st.servoDeg/180).toFixed(2)} ms` };
            if (id === 10) return { mode: 'analog', title: 'Ultrasonik Mesafe vs 20cm', ch1: st.distCm / 100, ch2: 0.2, readout: `${st.distCm} cm | ALARM < 20cm` };
            if (id === 11) return { mode: 'analog', title: 'DHT11 Sıcaklık vs 30°C', ch1: (st.dhtTemp - 10) / 35, ch2: (30 - 10) / 35, readout: `${st.dhtTemp}°C | EŞİK: 30°C` };
            if (id === 12) return { mode: 'logic', title: 'UART TX/RX Komut Çıkışı', ch1: st.uartOn ? 1 : 0, readout: st.uartOn ? 'RX: "1" -> HIGH' : 'RX: "0" -> LOW' };
            if (id === 13) return { mode: 'analog', title: 'VU-Meter 5 Kademe', ch1: st.vuLevel / 5, readout: `SEVİYE: ${st.vuLevel}/5 LED` };
            if (id === 14) return { mode: 'logic', title: 'INT0 Kesme & RUN Çıkışı', ch1: st.eStop ? 0 : 1, ch2: st.eStop ? 1 : 0, readout: st.eStop ? 'ISR KİLİTLİ (E-STOP)' : 'NORMAL RUN' };
            if (id === 15) return { mode: 'analog', title: 'Otopark Araç Mesafesi', ch1: st.parkDist / 60, ch2: 15 / 60, readout: `${st.parkDist} cm | BARİYER: ${st.parkDist<15?'AÇIK':'KAPALI'}` };
        }
        else if (PAGE_LEVEL === 'orta') {
            if (id === 1) return { mode: 'analog', title: 'I2C LCD Canlı ADC Verisi', ch1: st.lcdVal / 1023, readout: `0x27 ADC: ${st.lcdVal}` };
            if (id === 2) return { mode: 'logic', title: 'Röle Bobin & NO Kontağı', ch1: st.relayOn ? 1 : 0, readout: st.relayOn ? 'BOBİN: 5V | 220V AKTİF' : 'BOBİN: 0V | KAPALI' };
            if (id === 3) return { mode: 'pwm', title: 'L298N ENA PWM Hız Sinyali', duty: st.motorRpm / 255, readout: `${st.motorDir>0?'İLERİ':'GERİ'} | PWM: %${Math.round(st.motorRpm/2.55)}` };
            if (id === 4) return { mode: 'analog', title: '28BYJ-48 Açısal Konum', ch1: st.stepDeg / 360, readout: `KONUM: ${st.stepDeg}°` };
            if (id === 5) return { mode: 'logic', title: 'IR 38kHz Çıkış Kanalları', ch1: st.irCh1 ? 1 : 0, ch2: st.irCh2 ? 1 : 0, readout: `CH1:${st.irCh1?1:0} | CH2:${st.irCh2?1:0}` };
            if (id === 6) return { mode: 'logic', title: 'Keypad Kilit Durumu', ch1: st.keypadUnlocked ? 1 : 0, readout: st.keypadUnlocked ? 'PIN OK -> 90° AÇIK' : 'KİLİTLİ (0°)' };
            if (id === 7) return { mode: 'analog', title: '74HC595 Sayıcı Çıkışı', ch1: st.segDigit / 9, readout: `RAKAM: ${st.segDigit}` };
            if (id === 8) return { mode: 'logic', title: 'HC-SR501 PIR Tetik Sinyali', ch1: st.pirMotion ? 1 : 0, readout: st.pirMotion ? 'HAREKET -> ALARM' : 'SAKİN (LOW)' };
            if (id === 9) return { mode: 'analog', title: 'MQ-2 Gaz PPM vs 400 Eşik', ch1: (st.mqPpm - 100) / 800, ch2: (400 - 100) / 800, readout: `${st.mqPpm} PPM | EŞİK: 400` };
            if (id === 10) return { mode: 'pwm', title: 'KY-040 Enkoder PWM Çıkışı', duty: st.encCount / 100, readout: `ADIM: %${st.encCount}` };
            if (id === 11) return { mode: 'analog', title: 'Pan (Yeşil) & Tilt (Mavi)', ch1: st.joyX / 180, ch2: st.joyY / 180, readout: `PAN:${st.joyX}° | TİLT:${st.joyY}°` };
            if (id === 12) return { mode: 'logic', title: 'DS3231 Zaman Rölesi', ch1: st.rtcActive ? 1 : 0, readout: st.rtcActive ? '19:45 -> AKTİF' : '11:20 -> KAPALI' };
            if (id === 13) return { mode: 'analog', title: 'Toprak Nemi vs %35 Eşik', ch1: st.soilHum / 100, ch2: 0.35, readout: `NEM: %${st.soilHum} | POMPA: ${st.soilHum<35?'ON':'OFF'}` };
            if (id === 14) return { mode: 'logic', title: 'HC-05 Bluetooth Çıkışları', ch1: st.btCh1 ? 1 : 0, ch2: st.btCh2 ? 1 : 0, readout: `IŞIK:${st.btCh1?'ON':'OFF'} | FAN:${st.btCh2?'ON':'OFF'}` };
            if (id === 15) return { mode: 'analog', title: 'Sera SCADA Sıcaklık vs 28°C', ch1: (st.seraTemp - 15) / 27, ch2: (28 - 15) / 27, readout: `${st.seraTemp}°C | FAN: ${st.seraTemp>28?'ON':'OFF'}` };
        }
        else if (PAGE_LEVEL === 'ileri') {
            if (id === 1) return { mode: 'analog', title: 'Modbus Reg 40001 (RS485)', ch1: st.rsVal / 1023, readout: `REG 40001: ${st.rsVal} | POLL #${st.rsTxCount}` };
            if (id === 2) return { mode: 'logic', title: 'CAN-Bus 500kbps Çerçeve', ch1: st.canActive ? 1 : 0, readout: `COB-ID 0x100 | #${st.canFrames}` };
            if (id === 3) return { mode: 'logic', title: 'Pilz CH1/CH2 & Emniyet K1', ch1: st.safetyRun ? 1 : 0, ch2: (!st.estopPressed && !st.ch2Fault) ? 1 : 0, readout: `RUN:${st.safetyRun?1:0} | CH2:${st.ch2Fault?'KOPUK':'OK'}` };
            if (id === 4) return { mode: 'analog', title: 'PID Ölçülen (Yeşil) vs Hedef (Kırmızı)', ch1: (st.pidTemp - 24) / 236, ch2: (st.pidSetpoint - 24) / 236, readout: `PV:${st.pidTemp.toFixed(1)}°C | SP:${st.pidSetpoint}°C | SSR:%${st.pidDuty}` };
            if (id === 5) return { mode: 'analog', title: 'Enkoder Gerçek RPM vs Hedef', ch1: st.encActualRpm / 300, ch2: st.encTargetRpm / 300, readout: `RPM:${st.encActualRpm}/${st.encTargetRpm} | PWM:${st.encPwm}` };
            if (id === 6) return { mode: 'analog', title: 'MPU6050 RMS Titreşim vs 2.5G', ch1: Math.min(1, st.imuG / 4.0), ch2: 2.5 / 4.0, readout: `${st.imuG.toFixed(2)} G | LİMİT: 2.5G` };
            if (id === 7) return { mode: 'analog', title: 'HX711 Net Tartım vs 1000g', ch1: Math.min(1, Math.max(0, st.loadGross - st.loadTare) / 1500), ch2: 1000 / 1500, readout: `NET:${Math.max(0, st.loadGross - st.loadTare)}g / 1000g` };
            if (id === 8) return { mode: 'analog', title: 'VL53L0X Mesafe vs 30cm/80cm', ch1: st.tofDistCm / 140, ch2: 30 / 140, readout: `${st.tofDistCm} cm | ${st.tofDistCm<30?'ACİL DUR':(st.tofDistCm<=80?'UYARI %30':'GÜVENLİ')}` };
            if (id === 9) return { mode: 'logic', title: 'ZPA Konveyör Z1 (Yeşil) & JAM (Kırmızı)', ch1: st.zpaZones[0] ? 1 : 0, ch2: st.zpaJam ? 1 : 0, readout: `Z1:${st.zpaZones[0]?1:0} Z2:${st.zpaZones[1]?1:0} Z3:${st.zpaZones[2]?1:0}` };
            if (id === 10) return { mode: '3phase', title: '3-Faz 380V AC Sinüs (L1/L2/L3)', volt: st.gridVolt, phaseLoss: st.phaseLoss, readout: `${st.gridVolt}V | ${st.phaseLoss ? 'L2 KOPUK!' : '3-FAZ NORMAL'}` };
            if (id === 11) return { mode: 'analog', title: 'Pnömatik Piston Strok (%)', ch1: st.pistonPos / 100, ch2: st.valveOn ? 1 : 0, readout: `STROK:%${st.pistonPos} | Y1:${st.valveOn?'ON':'OFF'}` };
            if (id === 12) return { mode: 'analog', title: 'NEMA-17 Eksen Konumu', ch1: st.stepDeg / 360, ch2: st.homed ? 0 : 0.5, readout: `${(st.stepDeg*0.25).toFixed(1)} mm (${st.stepDeg}°)` };
            if (id === 13) return { mode: 'analog', title: 'MQTT JSON Telemetri Akışı', ch1: st.iotVal / 1023, ch2: st.iotCmd ? 1 : 0, readout: `VAL:${st.iotVal} | SUB:${st.iotCmd?'ON':'OFF'}` };
            if (id === 14) return { mode: 'analog', title: 'Nextion Reçete Hız Profili', ch1: st.hmiRunning ? (st.hmiRecipe / 3) : 0, readout: `R${st.hmiRecipe} | ${st.hmiRunning?'RUN':'STOP'}` };
            if (id === 15) return { mode: 'analog', title: 'Stream Deck USB Serial Profil', ch1: st.macroLastKey / 3, ch2: st.macroProfile / 3, readout: `P${st.macroProfile} | K${st.macroLastKey} | 115200` };
        }
        return { mode: 'analog', title: 'Sinyal', ch1: 0.5, readout: '--' };
    }

    function drawScopeFrame() {
        const sc = document.getElementById('tkScopeCanvas');
        if (sc && PAGE_LEVEL !== 'other') {
            const cssW = Math.max(200, sc.parentElement.clientWidth);
            const cssH = 118;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            if (sc.width !== Math.round(cssW * dpr) || sc.height !== Math.round(cssH * dpr)) {
                sc.width = Math.round(cssW * dpr);
                sc.height = Math.round(cssH * dpr);
            }
            const sctx = sc.getContext('2d');
            sctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const sig = sampleScopeSignal();
            const titleEl = document.getElementById('tkScopeTitle');
            const readEl = document.getElementById('tkScopeReadout');
            if (titleEl) titleEl.textContent = sig.title;
            if (readEl) readEl.textContent = sig.readout;

            sctx.fillStyle = '#05080c';
            sctx.fillRect(0, 0, cssW, cssH);
            sctx.strokeStyle = 'rgba(0, 230, 118, 0.08)';
            sctx.lineWidth = 1;
            for (let gx = 0; gx < cssW; gx += 28) { sctx.beginPath(); sctx.moveTo(gx, 0); sctx.lineTo(gx, cssH); sctx.stroke(); }
            for (let gy = 0; gy < cssH; gy += 24) { sctx.beginPath(); sctx.moveTo(0, gy); sctx.lineTo(cssW, gy); sctx.stroke(); }

            if (sig.mode === 'pwm') {
                const duty = Math.max(0.02, Math.min(0.98, sig.duty || 0));
                const period = 72;
                const offset = (scopePhase * 10) % period;
                sctx.strokeStyle = '#00e676';
                sctx.lineWidth = 2.2;
                sctx.beginPath();
                for (let x = -period; x < cssW + period; x += period) {
                    const x0 = x - offset;
                    const xHi = x0 + period * duty;
                    sctx.lineTo(x0, cssH - 18);
                    sctx.lineTo(x0, 20);
                    sctx.lineTo(xHi, 20);
                    sctx.lineTo(xHi, cssH - 18);
                }
                sctx.stroke();
            } else if (sig.mode === 'sine') {
                sctx.strokeStyle = '#ffab40';
                sctx.lineWidth = 2.2;
                sctx.beginPath();
                for (let x = 0; x < cssW; x += 2) {
                    const y = cssH / 2 - Math.sin(x * 0.06 * (sig.freq || 0) + scopePhase) * (cssH * 0.34 * (sig.amp || 0));
                    if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
                }
                sctx.stroke();
            } else if (sig.mode === '3phase') {
                const scale = Math.min(1, Math.max(0.45, (sig.volt - 250) / 170));
                const phases = [
                    { shift: 0, col: '#ff5252', active: true },
                    { shift: 2.094, col: '#ffd600', active: !sig.phaseLoss },
                    { shift: 4.188, col: '#2979ff', active: true }
                ];
                phases.forEach(ph => {
                    sctx.strokeStyle = ph.col;
                    sctx.lineWidth = ph.active ? 2 : 1.5;
                    sctx.beginPath();
                    for (let x = 0; x < cssW; x += 3) {
                        const y = ph.active ? (cssH / 2 - Math.sin(x * 0.045 + scopePhase + ph.shift) * (cssH * 0.34 * scale)) : cssH / 2;
                        if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
                    }
                    sctx.stroke();
                });
            } else {
                const maxPts = 120;
                scopeHistoryA.push(Math.max(0, Math.min(1, sig.ch1 ?? 0)));
                if (scopeHistoryA.length > maxPts) scopeHistoryA.shift();
                if (sig.ch2 !== undefined && sig.ch2 !== null) {
                    scopeHistoryB.push(Math.max(0, Math.min(1, sig.ch2)));
                    if (scopeHistoryB.length > maxPts) scopeHistoryB.shift();
                } else {
                    scopeHistoryB = [];
                }

                const stepX = cssW / (maxPts - 1);
                if (scopeHistoryB.length > 1) {
                    sctx.strokeStyle = '#ff5252';
                    sctx.lineWidth = 1.6;
                    sctx.setLineDash([4, 3]);
                    sctx.beginPath();
                    scopeHistoryB.forEach((v, idx) => {
                        const x = idx * stepX, y = cssH - 16 - v * (cssH - 32);
                        if (idx === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
                    });
                    sctx.stroke();
                    sctx.setLineDash([]);
                }

                sctx.strokeStyle = '#00e676';
                sctx.lineWidth = 2.2;
                sctx.beginPath();
                scopeHistoryA.forEach((v, idx) => {
                    const x = idx * stepX, y = cssH - 16 - v * (cssH - 32);
                    if (idx === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
                });
                sctx.stroke();
            }
        }
        requestAnimationFrame(drawScopeFrame);
    }

    // --- BAŞLATMA VE loadProject KANCASI ---
    function initKit() {
        setupPwa();
        initAnalytics();
        enhanceHeader();
        injectProgressBar();
        applyLanguage(getLang());

        if (PAGE_LEVEL !== 'other' && typeof window.loadProject === 'function') {
            const origLoad = window.loadProject;
            window.loadProject = function (id) {
                origLoad(id);
                enhanceProjectCard();
            };

            const params = new URLSearchParams(location.search);
            const pParam = parseInt(params.get('p'), 10);
            if (pParam >= 1 && pParam <= 15) {
                window.loadProject(pParam);
            } else {
                enhanceProjectCard();
            }
            requestAnimationFrame(drawScopeFrame);
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initKit);
    else initKit();
})();
