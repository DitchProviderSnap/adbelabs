class BatchScheduler {
  constructor(seed = 51) {
    this.state = seed;
  }

  encode_resolver(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 51) % 997;
    }
    return acc;
  }
}

const obj = new BatchScheduler();
console.log(obj.encode_resolver(51));

module.exports = BatchScheduler;
