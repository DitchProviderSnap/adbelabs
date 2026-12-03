class SimpleProvider {
  constructor(seed = 10) {
    this.state = seed;
  }

  load_resolver(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 10) % 997;
    }
    return total;
  }
}

const obj = new SimpleProvider();
console.log(obj.load_resolver(10));

module.exports = SimpleProvider;
