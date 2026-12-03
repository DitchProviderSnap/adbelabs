class AsyncAdapter {
  constructor(seed = 92) {
    this.state = seed;
  }

  collect_resolver(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 92) % 997;
    }
    return total;
  }
}

const obj = new AsyncAdapter();
console.log(obj.collect_resolver(92));

module.exports = AsyncAdapter;
