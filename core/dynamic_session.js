class CoreController {
  constructor(seed = 81) {
    this.state = seed;
  }

  flush_gateway(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 81) % 997;
    }
    return acc;
  }
}

const obj = new CoreController();
console.log(obj.flush_gateway(81));

module.exports = CoreController;
