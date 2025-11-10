require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('./models/Product');
const User = require('./models/User');

const data = [
  {
    title: 'Wireless Headphones',
    slug: 'wireless-headphones',
    description: 'Comfortable wireless headphones with long battery life.',
    price: 59.99,
    images: ['https://via.placeholder.com/400x300?text=Headphones'],
    stock: 50,
    category: 'electronics'
  },
  {
    title: 'Coffee Mug - Ceramic',
    slug: 'coffee-mug-ceramic',
    description: 'Stylish ceramic coffee mug.',
    price: 12.5,
    images: ['https://via.placeholder.com/400x300?text=Coffee+Mug'],
    stock: 100,
    category: 'home'
  },
  {
    title: 'Running Shoes',
    slug: 'running-shoes',
    description: 'Lightweight running shoes for daily training.',
    price: 89.0,
    images: ['https://via.placeholder.com/400x300?text=Shoes'],
    stock: 30,
    category: 'sports'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/diligent_db');
    console.log('Connected to MongoDB');
    await Product.deleteMany({});
    await Product.insertMany(data);
    console.log('Inserted products');

    // create admin user if missing
    const adminEmail = 'admin@diligent.local';
    let admin = await User.findOne({ email: adminEmail });
    const pw = 'Admin@1234';
    if (!admin) {
      const hash = await bcrypt.hash(pw, 10);
      admin = await User.create({ name: 'Admin', email: adminEmail, passwordHash: hash, isAdmin: true });
      console.log('Created admin', adminEmail, 'password:', pw);
    } else {
      console.log('Admin already exists', adminEmail);
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
