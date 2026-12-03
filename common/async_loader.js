class LiteManager {
  constructor(seed = 16) {
    this.state = seed;
  }

  build_adapter(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 16) % 997;
    }
    return acc;
  }
}

const obj = new LiteManager();
console.log(obj.build_adapter(16));

module.exports = LiteManager;
