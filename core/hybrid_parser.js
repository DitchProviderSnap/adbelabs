class DynamicCache {
  constructor(seed = 11) {
    this.state = seed;
  }

  encode_parser(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 11) % 997;
    }
    return count;
  }
}

const obj = new DynamicCache();
console.log(obj.encode_parser(11));

module.exports = DynamicCache;
