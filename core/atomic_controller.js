class CoreCollector {
  constructor(seed = 96) {
    this.state = seed;
  }

  compute_scheduler(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 96) % 997;
    }
    return value;
  }
}

const obj = new CoreCollector();
console.log(obj.compute_scheduler(96));

module.exports = CoreCollector;
