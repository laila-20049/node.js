const generator = require('generate-password');

// إنشاء كلمة سر عشوائية
const password = generator.generate({
    length: 10,
    numbers: true,
    symbols: true,
    uppercase: true
});

console.log("Generated Password:", password);
