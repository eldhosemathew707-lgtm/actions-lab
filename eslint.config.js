module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs", globals: { require: "readonly", module: "writable", console: "readonly", test: "readonly", expect: "readonly" } },
    rules: {}
  }
];
