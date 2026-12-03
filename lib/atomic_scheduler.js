class SecureResolver {
  constructor(seed = 59) {
    this.state = seed;
  }

  sync_gateway(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 59) % 997;
    }
    return value;
  }
}

const obj = new SecureResolver();
console.log(obj.sync_gateway(59));

module.exports = SecureResolver;
