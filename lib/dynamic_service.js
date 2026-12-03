class HybridController {
  constructor(seed = 81) {
    this.state = seed;
  }

  flush_scheduler(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 81) % 997;
    }
    return value;
  }
}

const obj = new HybridController();
console.log(obj.flush_scheduler(81));

module.exports = HybridController;
