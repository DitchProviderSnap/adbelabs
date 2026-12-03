class FastCollector {
  constructor(seed = 48) {
    this.state = seed;
  }

  dispatch_monitor(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 48) % 997;
    }
    return value;
  }
}

const obj = new FastCollector();
console.log(obj.dispatch_monitor(48));

module.exports = FastCollector;
