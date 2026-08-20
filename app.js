// --- Screen Navigation Logic ---
function openApp(appName) {
  // Hide Home Screen
  document.getElementById('screen-home').classList.remove('active');
  
  // Show target application screen
  if (appName === 'whatsapp') {
    document.getElementById('screen-whatsapp').classList.add('active');
  } else if (appName === 'courier') {
    document.getElementById('screen-courier').classList.add('active');
  } else if (appName === 'linkphish') {
    document.getElementById('screen-linkphish').classList.add('active');
    // Reset steps for browser phishing claim
    document.getElementById('phish-step-login').style.display = 'flex';
    document.getElementById('phish-step-otp').style.display = 'none';
    document.getElementById('phish-otp-val').value = '';
  }
}

function goHome() {
  // Hide all screens
  document.querySelectorAll('.screen-content').forEach(screen => {
    screen.classList.remove('active');
  });
  
  // Show Home Screen
  document.getElementById('screen-home').classList.add('active');
}

// --- Web Audio API: Police/Siren Emergency Sound ---
let audioContext = null;
let sirenInterval = null;
let osc1 = null;
let osc2 = null;
let activeDrones = [];
let mainGain = null;

function startSirenAlarm() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    audioContext = new AudioContext();
    mainGain = audioContext.createGain();
    mainGain.gain.setValueAtTime(0.35, audioContext.currentTime); // high volume for scary effect
    mainGain.connect(audioContext.destination);
    
    // OSC 1 & 2: Dissonant high-pitch alarm (Screaming metallic alarm sound)
    osc1 = audioContext.createOscillator();
    osc2 = audioContext.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'square'; // contrasting waveform for harshness
    
    // OSC 3 & 4: Deep ominous drone bass (Heavy horror tension rumble)
    const drone1 = audioContext.createOscillator();
    const drone2 = audioContext.createOscillator();
    drone1.type = 'sawtooth';
    drone2.type = 'triangle';
    drone1.frequency.setValueAtTime(55, audioContext.currentTime); // A1 note
    drone2.frequency.setValueAtTime(56.5, audioContext.currentTime); // detuned bass for beating effect
    
    const droneGain = audioContext.createGain();
    droneGain.gain.setValueAtTime(0.4, audioContext.currentTime);
    drone1.connect(droneGain);
    drone2.connect(droneGain);
    droneGain.connect(mainGain);
    
    activeDrones = [drone1, drone2];
    
    drone1.start();
    drone2.start();
    
    osc1.connect(mainGain);
    osc2.connect(mainGain);
    
    osc1.start();
    osc2.start();
    
    // Modulation LFO: Rises and falls in pitch slowly (Industrial panic siren)
    let cycle = 0;
    sirenInterval = setInterval(() => {
      if (!audioContext) return;
      
      const t = audioContext.currentTime;
      // Alternate sweep between low warning (350Hz) and high panic screech (880Hz)
      const baseFreq = cycle % 2 === 0 ? 320 : 880;
      
      // Detuned pair creates tension-inducing acoustic beats
      osc1.frequency.exponentialRampToValueAtTime(baseFreq, t + 0.35);
      osc2.frequency.exponentialRampToValueAtTime(baseFreq * 1.03 + 2, t + 0.35);
      
      cycle++;
    }, 400); // pitch sweeps every 400ms
    
  } catch (e) {
    console.error("Web Audio API blocked or not supported: ", e);
  }
}

function stopSirenAlarm() {
  if (sirenInterval) {
    clearInterval(sirenInterval);
    sirenInterval = null;
  }
  
  try {
    if (osc1) { osc1.stop(); osc1 = null; }
    if (osc2) { osc2.stop(); osc2 = null; }
    if (activeDrones) {
      activeDrones.forEach(d => {
        try { d.stop(); } catch (err) {}
      });
      activeDrones = [];
    }
    if (audioContext) { audioContext.close(); audioContext = null; }
  } catch (e) {
    console.error("Error stopping audio context: ", e);
  }
}

// --- Hacker Log Simulation ---
const waHackerLogs = [
  { text: "C:\\system> executing WhatsApp_Payload_Installer.apk...", isDanger: false },
  { text: "[!] MENGUNDUH APLIKASI DI LATAR BELAKANG (Undangan_Pernikahan.apk)... 100%", isDanger: false },
  { text: "[WARN] HP meminta izin: Pasang aplikasi tidak dikenal -> BYPASS!", isDanger: true },
  { text: "[!] Aplikasi palsu terpasang dengan nama samaran 'System Update'...", isDanger: false },
  { text: "[DANGER] Meminta akses izin membaca & menerima SMS... DIIZINKAN!", isDanger: true },
  { text: "[DANGER] Meminta akses membaca Notifikasi HP... DIIZINKAN!", isDanger: true },
  { text: "[!] Menyambungkan ke Server Hacker (IP: 194.26.113.88)... TERSAMBUNG", isDanger: false },
  { text: "[!] Hacker memulai permintaan akses akun bank korban...", isDanger: false },
  { 
    text: "[WARN] Memicu kode OTP Bank BRI korban...", 
    isDanger: false,
    triggerSms: { sender: "BANK BRI", body: "KODE OTP Anda untuk transaksi transfer sebesar Rp 15.000.000 adalah: <strong>482019</strong>. RAHASIAKAN!" }
  },
  { 
    text: "[DANGER] Malware menyadap SMS OTP Bank BRI: 482019...", 
    isDanger: true
  },
  { 
    text: "[!] Memicu kode OTP Bank Mandiri korban...", 
    isDanger: false,
    triggerSms: { sender: "BANK MANDIRI", body: "PERINGATAN: Jangan bagikan KODE OTP Anda: <strong>918203</strong> untuk mengganti PIN m-Banking." }
  },
  { 
    text: "[DANGER] Malware menyadap SMS OTP Bank Mandiri: 918203...", 
    isDanger: true
  },
  { 
    text: "[!] Memicu verifikasi pengambilalihan akun WhatsApp korban...", 
    isDanger: false,
    triggerSms: { sender: "WHATSAPP", body: "Kode verifikasi WhatsApp Anda: <strong>382-901</strong>. Jangan berikan kode ini kepada siapapun." }
  },
  { 
    text: "[DANGER] Malware menyadap SMS Kode WhatsApp: 382901...", 
    isDanger: true
  },
  { 
    text: "[WARN] Menghapus bukti: SMS OTP asli langsung dihapus sekejap...", 
    isDanger: true 
  },
  { 
    text: "[!] Pelaku login e-Wallet & menarik saldo e-Money korban...", 
    isDanger: false,
    triggerSms: { sender: "DANA", body: "KODE OTP Login DANA: <strong>7201</strong>. Waspada penipuan mengatasnamakan DANA!" }
  },
  { 
    text: "[DANGER] Malware menyadap SMS OTP DANA: 7201...", 
    isDanger: true
  },
  { text: "🛑 STATUS FINAL: REKENING KORBAN DIKURAS HABIS (SALDO SISA: Rp 0)!", isDanger: true }
];

const courierHackerLogs = [
  { text: "C:\\system> opening fake courier tracking web link...", isDanger: false },
  { text: "[!] Mengarahkan browser ke domain tiruan: kirimcepat-lacak-paket.xyz...", isDanger: false },
  { text: "[WARN] Halaman web palsu meminta memasang APK Pelacak Paket...", isDanger: true },
  { text: "[!] Mengunduh file Ekspedisi_KirimCepat_Tracking.apk...", isDanger: false },
  { text: "[!] Menginstal aplikasi & meminta Aksesibilitas (Accessibility Service)...", isDanger: false },
  { 
    text: "[DANGER] Aksesibilitas HP diaktifkan -> HACKER MEMPEROLEH KONTROL PENUH!", 
    isDanger: true,
    triggerSms: { sender: "KirimCepat", body: "Selamat! Aplikasi pelacak paket berhasil dipasang. Selamat melacak paket Anda." }
  },
  { text: "[!] Mengaktifkan Keylogger latar belakang untuk merekam ketukan jari...", isDanger: false },
  { 
    text: "[PROSES] Korban membuka aplikasi perbankan m-Banking...", 
    isDanger: false,
    triggerSms: { sender: "BANK MANDIRI", body: "Info Transfer keluar dari Rek: XXX891 sebesar Rp 8.500.000 sedang diproses..." }
  },
  { text: "[DANGER] Merekam PIN Mobile Banking korban: 'PIN Anda: 729103'...", isDanger: true },
  { 
    text: "[!] Memicu kode OTP pendaftaran internet banking BRI korban...", 
    isDanger: false,
    triggerSms: { sender: "BANK BRI", body: "KODE OTP login Internet Banking BRI Anda adalah: <strong>381023</strong>. Berlaku 5 menit." }
  },
  { text: "[DANGER] OTP disalin oleh malware: 381023...", isDanger: true },
  { 
    text: "[!] Memicu penarikan dana dompet digital GoPay korban...", 
    isDanger: false,
    triggerSms: { sender: "GO-JEK", body: "KODE OTP GoPay Anda: <strong>9028</strong>. HATI-HATI! Gojek tidak pernah meminta kode ini." }
  },
  { text: "[DANGER] OTP disalin oleh malware: 9028...", isDanger: true },
  { text: "[WARN] Menyembunyikan pop-up notifikasi bank agar korban tidak curiga...", isDanger: true },
  { text: "[!] Pelaku memindahkan dana saldo m-Banking & OVO korban...", isDanger: false },
  { text: "🛑 STATUS FINAL: SELURUH TABUNGAN ANDA DI BANK DIKIRIM KE PENIPU (Rp 0)!", isDanger: true }
];

// --- Specific Hacker Logs for Browser Phishing Link Scenario ---
const linkHackerLogs = [
  { text: "C:\\system> executing web_credential_harvester...", isDanger: false },
  { text: "[!] Menerima data kiriman dari dana-hadiah-kita.com...", isDanger: false },
  { text: "[DANGER] PIN & Nomor Akun korban berhasil direkam!", isDanger: true },
  { text: "[DANGER] Akun disadap: Akun=08129874102, PIN=123456", isDanger: true },
  { text: "[!] Pelaku membuka aplikasi Dompet Digital di HP pelaku...", isDanger: false },
  { text: "[!] Pelaku memasukkan data PIN korban ke sistem Dompet Digital...", isDanger: false },
  { text: "[WARN] Sistem meminta verifikasi OTP SMS...", isDanger: false },
  { text: "[!] Pelaku menunggu korban memasukkan kode OTP di situs web palsu...", isDanger: false },
  { text: "[DANGER] Korban mengetikkan OTP di input form: OTP=7108", isDanger: true },
  { text: "[!] Malware server menyalin OTP 7108 secara instan!", isDanger: true },
  { text: "[!] Pelaku memasukkan OTP ke aplikasi Dompet Digital korban... BERHASIL", isDanger: true },
  { text: "[!] Pelaku berhasil menguasai saldo Dompet Digital korban...", isDanger: false },
  { 
    text: "[WARN] Memicu transaksi transfer dana keluar...", 
    isDanger: false,
    triggerSms: { sender: "DANA", body: "INFO: Transfer keluar sebesar Rp 10.000.000 ke Rekening XXX921 berhasil diproses." }
  },
  { text: "🛑 STATUS FINAL: AKUN DIBOBOB KARENA ANDA MEMBERIKAN OTP KEPADA SITUS PALSU!", isDanger: true }
];

// --- Browser Phishing Link Helpers ---
function proceedToPhishOtpStep() {
  const phoneVal = document.getElementById('phish-phone').value;
  const pinVal = document.getElementById('phish-pin').value;
  
  if (!phoneVal || !pinVal) {
    alert("Silakan masukkan Nomor HP dan PIN untuk melanjutkan!");
    return;
  }
  
  // Switch to OTP step
  document.getElementById('phish-step-login').style.display = 'none';
  document.getElementById('phish-step-otp').style.display = 'flex';
  
  // Trigger SMS notification with OTP after a short delay
  setTimeout(() => {
    triggerIncomingSMS("Dompet Aman", "KODE OTP verifikasi masuk Dompet Digital DANA Anda adalah: <strong>7108</strong>. RAHASIAKAN kode ini!");
  }, 800);
}

function triggerLinkPhishingThreat(event) {
  if (event) {
    event.preventDefault();
  }
  
  const otpInput = document.getElementById('phish-otp-val').value;
  if (!otpInput) {
    alert("Silakan masukkan Kode OTP yang diterima di SMS Anda!");
    return;
  }
  
  activeSource = 'Browser Phishing Link';
  console.log(`[SIMULASI] Memulai alur peretasan dari tautan phishing browser.`);
  
  // Execute final phishing attack
  executeFinalPhishingAttack();
}

// --- Web Audio API: Play notification sound ---
function playNotificationSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    // Classic double beep "ding-ding" chime
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08); // A5 note
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {
    console.error("Audio block:", e);
  }
}

// --- Trigger SMS Notification banner ---
function triggerIncomingSMS(sender, body) {
  const notifArea = document.getElementById('phone-notifications-area');
  if (!notifArea) return;
  
  // Play chime sound
  playNotificationSound();
  
  // Create notification node
  const notif = document.createElement('div');
  notif.className = 'android-notification';
  notif.innerHTML = `
    <div class="notif-header">
      <span class="notif-app-icon">💬</span>
      <span class="notif-app-name">Pesan (SMS)</span>
      <span class="notif-time">Baru saja</span>
    </div>
    <div class="notif-body">
      <strong>${sender}</strong>: ${body}
    </div>
  `;
  
  notifArea.appendChild(notif);
  
  // Force browser reflow to trigger transition
  notif.offsetHeight; 
  
  // Slide notification down
  setTimeout(() => {
    notif.classList.add('slide-down');
  }, 50);
  
  // Slide up and remove notification after 2.8 seconds
  setTimeout(() => {
    notif.classList.remove('slide-down');
    setTimeout(() => {
      notif.remove();
    }, 300);
  }, 2800);
}

async function runHackerLogs(logs) {
  const terminal = document.getElementById('terminal-body-phone');
  
  // Clear previous logs
  terminal.innerHTML = '';
  
  // Sequentially output logs to terminal
  for (let i = 0; i < logs.length; i++) {
    const log = logs[i];
    const line = document.createElement('div');
    line.className = `log-line${log.isDanger ? ' danger' : ''}`;
    
    // Add time index prefix
    const timePrefix = `[09:41:${String(i * 2).padStart(2, '0')}] `;
    line.innerText = timePrefix + log.text;
    
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight; // Auto-scroll
    
    // If this log triggers a simulated SMS notification, launch it!
    if (log.triggerSms) {
      triggerIncomingSMS(log.triggerSms.sender, log.triggerSms.body);
    }
    
    // Delay between each log to build suspense (fast logs for urgency feel)
    await delay(700); 
  }
  
  // Highlight last line as blinking
  const lastLine = terminal.lastElementChild;
  if (lastLine) {
    lastLine.classList.add('blink');
  }
  
  // Delay a bit, then launch the final warning jumpscare modal overlay
  setTimeout(() => {
    document.getElementById('jumpscare-modal').classList.add('active');
    document.getElementById('warning-details').classList.add('show');
  }, 1200);
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/// --- STATE FOR INTERACTIVE PHISHING FLOW ---
let activeSource = '';

// --- Step 1: Trigger Download Progress ---
function triggerPhishingThreat(event, sourceName) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  
  activeSource = sourceName;
  console.log(`[SIMULASI] Memulai alur simulasi unduh untuk: ${activeSource}`);
  
  // Show download overlay inside mockup
  const downloadOverlay = document.getElementById('phone-overlay-download');
  const progressBar = document.getElementById('download-progress-bar');
  const percentText = document.getElementById('download-percent');
  const titleText = document.getElementById('download-title');
  
  progressBar.style.width = '0%';
  percentText.innerText = '0%';
  downloadOverlay.style.display = 'flex';
  
  if (activeSource === 'WhatsApp APK') {
    titleText.innerText = 'Mengunduh Undangan Pernikahan...';
  } else {
    titleText.innerText = 'Mengunduh Aplikasi Pelacak...';
  }
  
  // Simulate download progress over 1.5 seconds
  let progress = 0;
  const downloadInterval = setInterval(() => {
    progress += 10;
    progressBar.style.width = `${progress}%`;
    percentText.innerText = `${progress}%`;
    
    if (progress >= 100) {
      clearInterval(downloadInterval);
      
      // Short delay before showing installer
      setTimeout(() => {
        downloadOverlay.style.display = 'none';
        showInstallerOverlay();
      }, 300);
    }
  }, 120);
}

// --- Step 2: Show Package Installer Dialog ---
function showInstallerOverlay() {
  const installOverlay = document.getElementById('phone-overlay-install');
  const appNameText = document.getElementById('install-app-name');
  
  if (activeSource === 'WhatsApp APK') {
    appNameText.innerText = 'Undangan Pernikahan Digital';
  } else {
    appNameText.innerText = 'KirimCepat Tracking';
  }
  
  installOverlay.style.display = 'flex';
}

// --- Step 3: Proceed to Permissions Dialog ---
function proceedToPermissionOverlay() {
  // Hide installer dialog
  document.getElementById('phone-overlay-install').style.display = 'none';
  
  const permissionOverlay = document.getElementById('phone-overlay-permission');
  const permissionText = document.getElementById('permission-text');
  const iconEmoji = document.getElementById('permission-icon-emoji');
  
  if (activeSource === 'WhatsApp APK') {
    iconEmoji.innerText = '✉️';
    permissionText.innerHTML = `Izinkan aplikasi <strong>Undangan Pernikahan</strong> mengirim dan melihat pesan SMS Anda?`;
  } else {
    iconEmoji.innerText = '⚙️';
    permissionText.innerHTML = `Izinkan aplikasi <strong>KirimCepat Tracking</strong> mengaktifkan Layanan Aksesibilitas HP (Mengamati tindakan & kontrol layar penuh)?`;
  }
  
  permissionOverlay.style.display = 'flex';
}

// Cancel flow (if user clicks Tolak / Batal)
function cancelSystemOverlay() {
  document.getElementById('phone-overlay-download').style.display = 'none';
  document.getElementById('phone-overlay-install').style.display = 'none';
  document.getElementById('phone-overlay-permission').style.display = 'none';
  activeSource = '';
}

// --- Step 4: Execute Final Attack (Loud alarm & Hacker screen) ---
function executeFinalPhishingAttack() {
  // Hide permission dialog
  document.getElementById('phone-overlay-permission').style.display = 'none';
  
  // Hide other screen layouts and activate screen-hacking inside the phone
  document.querySelectorAll('.screen-content').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById('screen-hacking').classList.add('active');
  
  // Play scary police alarm sound
  startSirenAlarm();
  
  const explanationDiv = document.querySelector('.modal-explanation');
  let selectedLogs = [];
  
  if (activeSource === 'WhatsApp APK') {
    selectedLogs = waHackerLogs;
    explanationDiv.innerHTML = `
      <p style="font-size: 1.1rem; color: #ffffff; margin-bottom: 10px;"><strong>Bagaimana Kejahatan APK Pernikahan Bekerja?</strong></p>
      <ul style="padding-left: 20px; color: #d1d5db;">
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>1. Mengunduh Aplikasi (.apk)</strong>: File yang dikirim di WhatsApp dengan nama 'Undangan' sebenarnya bukan foto atau surat, melainkan program aplikasi (APK) jahat.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>2. Meminta Izin Akses SMS</strong>: Saat dipasang, aplikasi meminta izin membaca SMS Anda. Lansia sering terburu-buru mengklik 'Izinkan' agar bisa melihat isi undangan.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>3. Menyadap OTP Bank</strong>: Penipu di tempat lain membuka aplikasi m-Banking Anda dan memicu kiriman kode OTP. Begitu bank mengirimkan SMS OTP ke HP Anda, malware secara otomatis mengirim kode tersebut ke penipu tanpa Anda sadari.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>4. Menguras Rekening</strong>: Penipu memasukkan kode OTP tersebut untuk masuk ke rekening Anda dan mentransfer seluruh tabungan Anda sampai habis.</li>
      </ul>
    `;
  } else if (activeSource === 'Browser Phishing Link') {
    selectedLogs = linkHackerLogs;
    explanationDiv.innerHTML = `
      <p style="font-size: 1.1rem; color: #ffffff; margin-bottom: 10px;"><strong>Bagaimana Kejahatan Link Phishing Berhadiah Bekerja?</strong></p>
      <ul style="padding-left: 20px; color: #d1d5db;">
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>1. Tautan Palsu / Phishing Link</strong>: Anda menerima SMS/Chat berisi kabar gembira memenangkan undian berhadiah dengan link ke situs web klaim palsu.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>2. Pencurian Data Kredensial</strong>: Di situs web palsu tersebut, Anda diminta memasukkan Nomor Akun/HP dan PIN keamanan. Ketika Anda mengkliknya, data tersebut langsung terkirim ke server pelaku.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>3. Penipuan Kode OTP</strong>: Pelaku login menggunakan PIN Anda di aplikasi resmi mereka, memicu SMS OTP terkirim ke HP Anda. Situs web palsu akan mendesak Anda memasukkan Kode OTP tersebut dengan kedok pencairan dana.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>4. Dana Ludes Seketika</strong>: Setelah Anda mengetikkan OTP dan menekan tombol konfirmasi, pelaku langsung memperoleh akses penuh dan mentransfer dana Anda ke rekening penampung.</li>
      </ul>
    `;
  } else {
    selectedLogs = courierHackerLogs;
    explanationDiv.innerHTML = `
      <p style="font-size: 1.1rem; color: #ffffff; margin-bottom: 10px;"><strong>Bagaimana Kejahatan Aplikasi Kurir Palsu Bekerja?</strong></p>
      <ul style="padding-left: 20px; color: #d1d5db;">
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>1. Link Tautan Palsu</strong>: Anda menerima SMS/Chat mengejutkan berbunyi "Paket Gagal Dikirim" dengan link. Link ini membuka situs pelacak palsu yang dibuat mirip dengan kurir ekspedisi asli.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>2. Dipaksa Pasang Aplikasi</strong>: Situs palsu tersebut memaksa Anda mengunduh aplikasi pelacak paket berformat <code>.apk</code> untuk memperbaiki alamat rumah.</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>3. Menyadap Hak Aksesibilitas</strong>: Aplikasi meminta izin Aksesibilitas HP (*Accessibility Services*). Jika diaktifkan, penipu dapat merekam apapun yang Anda ketik (termasuk PIN Bank Anda).</li>
        <li style="margin-bottom: 8px; line-height: 1.5;"><strong>4. Bobol Bank & Sembunyikan Notifikasi</strong>: Penipu masuk ke bank Anda dengan PIN yang terekam, membaca SMS OTP untuk memverifikasi transfer, dan memblokir notifikasi transfer bank agar Anda tidak tahu saldo Anda sudah ludes.</li>
      </ul>
    `;
  }
  
  // Run the specific hacker logs
  runHackerLogs(selectedLogs);
}

// --- Close Warning & Reset ---
function closeJumpscare() {
  // Stop siren alarm
  stopSirenAlarm();
  
  // Hide jumpscare modal
  document.getElementById('jumpscare-modal').classList.remove('active');
  document.getElementById('warning-details').classList.remove('show');
  
  // Clear any active overlays
  cancelSystemOverlay();
  
  // Redirect simulated smartphone back to home screen
  goHome();
}

// Update clock widget inside phone
function updatePhoneClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hours}:${minutes}`;
  
  // Update status bar time
  const statusBarTime = document.querySelector('.status-time');
  if (statusBarTime) statusBarTime.innerText = timeStr;
  
  // Update clock widget time
  const widgetTime = document.querySelector('.widget-time');
  if (widgetTime) widgetTime.innerText = timeStr;
  
  // Update date widget
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  
  const widgetDate = document.querySelector('.widget-date');
  if (widgetDate) {
    widgetDate.innerText = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
  }
}

// Initialize clock updates
document.addEventListener('DOMContentLoaded', () => {
  updatePhoneClock();
  setInterval(updatePhoneClock, 60000); // Update every minute
});
