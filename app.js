const connectButton = document.querySelector('#connect-button');
const statusDot = document.querySelector('#status-dot');
const statusLabel = document.querySelector('#status-label');
const ipAddress = document.querySelector('#ip-address');
const usage = document.querySelector('#usage');

let connected = false;
let usageTimer;
let megabytes = 0;

const toPersianDigits = (value) =>
  new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);

const setConnectedState = (nextConnected) => {
  connected = nextConnected;
  connectButton.classList.toggle('connected', connected);
  statusDot.classList.toggle('connected', connected);
  statusDot.classList.toggle('disconnected', !connected);

  if (connected) {
    statusLabel.textContent = 'متصل و محافظت‌شده';
    connectButton.textContent = 'قطع اتصال';
    ipAddress.textContent = '۱۰.۸.۰.۲۴';
    usageTimer = window.setInterval(() => {
      megabytes += Math.floor(Math.random() * 4) + 1;
      usage.textContent = `${toPersianDigits(megabytes)} مگابایت`;
    }, 1400);
    return;
  }

  statusLabel.textContent = 'قطع اتصال';
  connectButton.textContent = 'اتصال';
  ipAddress.textContent = '--.--.--.--';
  window.clearInterval(usageTimer);
};

connectButton.addEventListener('click', () => {
  setConnectedState(!connected);
});
