require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  { name: 'Luna Ceramic Vase', category: 'Home', price: 48, badge: 'Bestseller', color: 'Oat', stock: 25, image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=700&q=85', description: 'A softly sculpted stoneware vase.' },
  { name: 'Everyday Linen Throw', category: 'Home', price: 86, badge: 'New', color: 'Moss', stock: 20, image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85', description: 'Washed linen for everyday comfort.' },
  { name: 'Pebble Incense Holder', category: 'Objects', price: 32, color: 'Clay', stock: 30, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85', description: 'A grounding stoneware object.' },
  { name: 'Sunday Market Tote', category: 'Wear', price: 42, badge: 'Staff pick', color: 'Ink', stock: 18, image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=85', description: 'A sturdy recycled-canvas carryall.' },
  { name: 'Ribbed Glass Tumbler', category: 'Home', price: 24, color: 'Clear', stock: 40, image: 'https://images.unsplash.com/photo-1570848321938-0f706f2e45c0?auto=format&fit=crop&w=700&q=85', description: 'A softly ribbed everyday glass.' },
  { name: 'Noma Wool Slippers', category: 'Wear', price: 74, badge: 'New', color: 'Natural', stock: 15, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85', description: 'Warm wool slippers.' },
  { name: 'Field Notes Notebook', category: 'Objects', price: 18, color: 'Ochre', stock: 50, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85', description: 'A tactile notebook for lists and sketches.' },
  { name: 'Cedar & Fig Candle', category: 'Home', price: 36, color: 'Amber', stock: 22, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85', description: 'A warm, woody soy candle.' }
];

async function seedDatabase() {
  await Product.deleteMany({});
  await Product.insertMany(products);
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    let admin = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() }).select('+password');
    if (!admin) {
      admin = new User({ name: 'ShopNest Admin', email: process.env.ADMIN_EMAIL.toLowerCase(), password: process.env.ADMIN_PASSWORD, role: 'admin' });
    } else {
      admin.name = 'ShopNest Admin';
      admin.role = 'admin';
      admin.password = process.env.ADMIN_PASSWORD;
    }
    await admin.save();
  }
  console.log('Seed complete');
}

async function runSeed() {
  try {
    await connectDB();
    await seedDatabase();
  } catch (error) {
    console.error(error);
  } finally { process.exit(); }
}

module.exports = { seedDatabase };

if (require.main === module) runSeed();
