require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function createFreshAdmin() {
  try {
    console.log('🚀 Creando admin compatible con auth...\n');
    
    // 1. Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Cargar modelo actualizado CON role
    const User = require('./models/User');

    // 2. Verificar y eliminar admin existente
    const existingAdmin = await User.findOne({ email: 'admin@pokemon.com' });
    if (existingAdmin) {
      console.log('⚠️  Ya existe un usuario admin, eliminándolo...');
      await User.deleteOne({ email: 'admin@pokemon.com' });
    }

    // 3. Crear NUEVO admin con contraseña ya hasheada
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const adminUser = new User({
      username: 'admin',
      email: 'admin@pokemon.com',
      password: hashedPassword,
      role: 'admin',
      favoritePokemon: []
    });
    
    await adminUser.save();
    console.log('✅ Usuario admin creado EXITOSAMENTE');

    // 4. Verificación COMPLETA
    console.log('\n🔍 VERIFICANDO ADMIN CREADO:');
    const newAdmin = await User.findOne({ email: 'admin@pokemon.com' });
    
    console.log('   📝 Username:', newAdmin.username);
    console.log('   📧 Email:', newAdmin.email);
    console.log('   👑 Role:', newAdmin.role);
    console.log('   🆔 ID:', newAdmin._id);

    // 5. Probar contraseña
    const passwordValid = await bcrypt.compare('admin123', newAdmin.password);
    console.log('   🔑 Contraseña "admin123" válida:', passwordValid ? '✅ SÍ' : '❌ NO');

    // 6. **GENERAR TOKEN COMPATIBLE CON TU AUTH**
    console.log('\n🎫 GENERANDO TOKEN COMPATIBLE:');
    
    // Opción A: Token con payload { id: userId } - COMPATIBLE CON TU AUTH ACTUAL
    const tokenPayload = { id: newAdmin._id.toString() };
    const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, { expiresIn: '30d' });
    
    console.log('   Token generado con payload:', tokenPayload);
    console.log('   Token:', token.substring(0, 50) + '...');
    
    // 7. **VERIFICAR QUE EL TOKEN FUNCIONE CON TU AUTH**
    console.log('\n🔐 VERIFICANDO COMPATIBILIDAD CON AUTH:');
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('   ✅ Token decodificado:', decoded);
      console.log('   🔍 decoded.id existe:', !!decoded.id);
      console.log('   🔍 decoded.userId existe:', !!decoded.userId);
      console.log('   🔍 decoded._id existe:', !!decoded._id);
      
      // Simular lo que hace tu auth middleware
      const userFromToken = await User.findById(decoded.id).select('-password');
      console.log('   👤 Usuario encontrado desde token:', userFromToken ? '✅ SÍ' : '❌ NO');
      
    } catch (tokenError) {
      console.log('   ❌ Error verificando token:', tokenError.message);
    }

    await mongoose.connection.close();

    console.log('\n🎉 ¡ADMIN CREADO EXITOSAMENTE!');
    console.log('================================');
    console.log('📧 Email: admin@pokemon.com');
    console.log('🔑 Password: admin123');
    console.log('👑 Role: admin');
    console.log('🔐 Token generado (primeros 50 chars):', token.substring(0, 50) + '...');
    console.log('\n💡 Copia este token para pruebas:');
    console.log(token);

  } catch (error) {
    console.error('💥 ERROR:', error.message);
    console.error('🔍 Detalles:', error);
  }
}

createFreshAdmin();