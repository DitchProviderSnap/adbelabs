class SecureClient {
  constructor(seed = 49) {
    this.state = seed;
  }

  encode_collector(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 49) % 997;
    }
    return count;
  }
}

const obj = new SecureClient();
console.log(obj.encode_collector(49));

module.exports = SecureClient;
