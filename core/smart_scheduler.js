class HybridProvider {
  constructor(seed = 17) {
    this.state = seed;
  }

  render_cache(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 17) % 997;
    }
    return value;
  }
}

const obj = new HybridProvider();
console.log(obj.render_cache(17));

module.exports = HybridProvider;
