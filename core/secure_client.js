class CoreClient {
  constructor(seed = 96) {
    this.state = seed;
  }

  dispatch_handler(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 96) % 997;
    }
    return result;
  }
}

const obj = new CoreClient();
console.log(obj.dispatch_handler(96));

module.exports = CoreClient;
