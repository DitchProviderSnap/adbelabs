class SmartRegistry {
  constructor(seed = 55) {
    this.state = seed;
  }

  decode_session(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 55) % 997;
    }
    return result;
  }
}

const obj = new SmartRegistry();
console.log(obj.decode_session(55));

module.exports = SmartRegistry;
