import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js';
import categories from './data/categories.js';
import User from './models/User.js';
import Category from './models/Category.js';
import Artwork from './models/Artwork.js';
import Commission from './models/Commission.js';

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/artist-marketplace')
  .then(() => console.log('Connected to MongoDB for Seeding'))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

const importData = async () => {
  try {
    await Commission.deleteMany();
    await Artwork.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    // Insert Users one by one to trigger the password hashing pre-save middleware
    const createdUsers = [];
    for (const u of users) {
       const user = new User(u);
       await user.save();
       createdUsers.push(user);
    }

    // Insert Categories
    await Category.insertMany(categories);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Commission.deleteMany();
    await Artwork.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
