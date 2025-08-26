const restButton = document.querySelector("#restButton");
const startButton = document.querySelector("#startButton");
const stopButton = document.querySelector("#stopButton");

let memoryLeakArray = [];
let memoryLeakInterval;
let memoryUsageElement = document.getElementById("usageValue");

function startMemoryLeak() {
  memoryLeakInterval = setInterval(() => {
    const newData = new Array(100000).fill("MemoryLeakData");
    memoryLeakArray = memoryLeakArray.concat(newData);
    updateMemoryUsage();
    console.log("Memory Leak Detected!");
  }, 1000);

  if (startButton.innerHTML === "Contiue Memory Leak") {
    startButton.innerHTML = "Start Memory Leak";
  }
}

function stopMemoryLeak() {
  clearInterval(memoryLeakInterval);
  if (memoryUsageElement.innerHTML == 0) {
    alert("Sorry! You have to Click on Start Memory Leak to start");
  }

  if (memoryUsageElement.innerHTML != 0) {
    startButton.innerHTML = "Contiue Memory Leak";
  }
}

function updateMemoryUsage() {
  const usedMemory = (
    performance.memory.usedJSHeapSize /
    (1024 * 1024)
  ).toFixed(2);
  memoryUsageElement.textContent = `${usedMemory} MB`;
}
const restMemoryUsage = () => {
  newValue = 0;
  if (memoryUsageElement !== 0) {
    memoryUsageElement.textContent = newValue;
    clearInterval(memoryLeakInterval);
  }
  //   memoryUsageElement.textContent = `${usedMemory} MB`;
};

restButton.addEventListener("click", restMemoryUsage);
startButton.addEventListener("click", startMemoryLeak);

stopButton.addEventListener("click", stopMemoryLeak);
