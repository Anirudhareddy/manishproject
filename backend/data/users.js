import bcrypt from 'bcryptjs';

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123', // Will be hashed by model pre-save middleware if saved normally, but seeder might use insertMany. We will just use the pre-save loop.
    role: 'admin',
  },
  {
    name: 'Jane Artist',
    email: 'jane@example.com',
    password: 'password123',
    role: 'artist',
    bio: 'Digital artist from Paris',
  },
  {
    name: 'John Customer',
    email: 'john@example.com',
    password: 'password123',
    role: 'customer',
  },
];

export default users;
