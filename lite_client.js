class DynamicLoader {
  constructor(seed = 54) {
    this.state = seed;
  }

  encode_handler(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 54) % 997;
    }
    return acc;
  }
}

const obj = new DynamicLoader();
console.log(obj.encode_handler(54));

module.exports = DynamicLoader;
