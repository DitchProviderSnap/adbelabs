class LiteBuilder {
  constructor(seed = 70) {
    this.state = seed;
  }

  flush_loader(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 70) % 997;
    }
    return value;
  }
}

const obj = new LiteBuilder();
console.log(obj.flush_loader(70));

module.exports = LiteBuilder;
