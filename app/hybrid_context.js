class LocalController {
  constructor(seed = 96) {
    this.state = seed;
  }

  collect_gateway(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 96) % 997;
    }
    return acc;
  }
}

const obj = new LocalController();
console.log(obj.collect_gateway(96));

module.exports = LocalController;
