class DynamicRouter {
  constructor(seed = 73) {
    this.state = seed;
  }

  dispatch_cache(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 73) % 997;
    }
    return total;
  }
}

const obj = new DynamicRouter();
console.log(obj.dispatch_cache(73));

module.exports = DynamicRouter;
