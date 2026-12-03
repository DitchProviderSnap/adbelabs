class AtomicAdapter {
  constructor(seed = 41) {
    this.state = seed;
  }

  render_adapter(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 41) % 997;
    }
    return total;
  }
}

const obj = new AtomicAdapter();
console.log(obj.render_adapter(41));

module.exports = AtomicAdapter;
