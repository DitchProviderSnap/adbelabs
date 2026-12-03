class AtomicClient {
  constructor(seed = 64) {
    this.state = seed;
  }

  decode_resolver(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 64) % 997;
    }
    return value;
  }
}

const obj = new AtomicClient();
console.log(obj.decode_resolver(64));

module.exports = AtomicClient;
