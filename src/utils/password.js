const bcrypt = require('bcrypt');

async function generatePasswordHash(password) {
  return bcrypt.hash(password, 10);
}

(async () => {
  const password = await generatePasswordHash('TempPassword@Charlotte');
  console.log(password);
})();
