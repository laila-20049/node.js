const fs = require('fs');

// إنشاء ملف welcome.txt فيه نص "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node', 'utf8');

// قراءة البيانات من hello.txt (مثال)
fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) console.log("File not found");
    else console.log(data);
});
