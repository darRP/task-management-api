require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await pool.query('SELECT 1');
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📝 Ambiente: ${process.env.NODE_ENV || 'development'}`);
      console.log('\n📋 Usuarios de prueba (en PostgreSQL):');
      console.log('   - admin / admin123 (ADMIN)');
      console.log('   - ejecutor / ejecutor123 (EJECUTOR)');
      console.log('   - auditor / auditor123 (AUDITOR)');
      console.log('\n🔗 Endpoints principales:');
      console.log('   POST /auth/login');
      console.log('   POST /auth/logout');
      console.log('   GET  /auth/profile');
      console.log('   PUT  /auth/change-password');
      console.log('   GET  /users (ADMIN only)');
      console.log('   GET  /tasks');
      console.log('   GET  /health');
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();
