class CoreCollector {
  constructor(seed = 55) {
    this.state = seed;
  }

  collect_cache(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 55) % 997;
    }
    return total;
  }
}

const obj = new CoreCollector();
console.log(obj.collect_cache(55));

module.exports = CoreCollector;
