const distanceInput = document.getElementById('distance');
const carSpeedInput = document.getElementById('carSpeed');
const droneSpeedInput = document.getElementById('droneSpeed');
const roadConditionSelect = document.getElementById('roadCondition');
const weatherConditionSelect = document.getElementById('weatherCondition');
const calculateButton = document.getElementById('calculateButton');
const carTimeEl = document.getElementById('carTime');
const droneTimeEl = document.getElementById('droneTime');
const timeSavedEl = document.getElementById('timeSaved');
const percentSavedEl = document.getElementById('percentSaved');
const conclusionEl = document.getElementById('conclusion');
const carBar = document.getElementById('carBar');
const droneBar = document.getElementById('droneBar');

function formatMinutes(hours) {
  if (!Number.isFinite(hours) || hours < 0) {
    return '-';
  }
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h > 0) {
    return `${h}小时 ${m}分`;
  }
  return `${m}分`;
}

function calculateTime(distance, speed, modifier) {
  if (speed <= 0) return Infinity;
  return (distance / speed) * modifier;
}

function updateResults() {
  const distance = parseFloat(distanceInput.value);
  const carSpeed = parseFloat(carSpeedInput.value);
  const droneSpeed = parseFloat(droneSpeedInput.value);
  const roadModifier = parseFloat(roadConditionSelect.value);
  const weatherModifier = parseFloat(weatherConditionSelect.value);

  if (distance < 0 || carSpeed <= 0 || droneSpeed <= 0) {
    conclusionEl.textContent = '请输入有效的距离和速度值。';
    return;
  }

  const carTime = calculateTime(distance, carSpeed, roadModifier * weatherModifier);
  const droneTime = calculateTime(distance, droneSpeed, weatherModifier);
  const saved = Math.max(0, carTime - droneTime);
  const percent = carTime > 0 ? ((saved / carTime) * 100).toFixed(1) : 0;

  carTimeEl.textContent = formatMinutes(carTime);
  droneTimeEl.textContent = formatMinutes(droneTime);
  timeSavedEl.textContent = formatMinutes(saved);
  percentSavedEl.textContent = `${percent}%`;

  if (carTime > droneTime) {
    conclusionEl.textContent = '无人机更省时间，推荐使用无人机配送。';
  } else if (droneTime > carTime) {
    conclusionEl.textContent = '汽车配送更快，建议优先选择汽车。';
  } else {
    conclusionEl.textContent = '两者时间相同，可以根据实际需求选择。';
  }

  const maxTime = Math.max(carTime, droneTime, 1);
  carBar.style.width = `${Math.min(100, (carTime / maxTime) * 100)}%`;
  droneBar.style.width = `${Math.min(100, (droneTime / maxTime) * 100)}%`;
}

calculateButton.addEventListener('click', updateResults);
updateResults();
