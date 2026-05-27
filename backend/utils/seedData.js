const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});

    // Create sample users
    const user1 = await User.create({
      username: 'john_doe',
      email: 'john@example.com',
      password: 'password123',
      profileImage: 'https://ui-avatars.com/api/?name=John+Doe&background=random',
      bio: 'Tech enthusiast and blogger'
    });

    const user2 = await User.create({
      username: 'jane_smith',
      email: 'jane@example.com',
      password: 'password123',
      profileImage: 'https://ui-avatars.com/api/?name=Jane+Smith&background=random',
      bio: 'Lifestyle and travel blogger'
    });

    const user3 = await User.create({
      username: 'mike_wilson',
      email: 'mike@example.com',
      password: 'password123',
      profileImage: 'https://ui-avatars.com/api/?name=Mike+Wilson&background=random',
      bio: 'Business analyst and writer'
    });

    // Create sample posts
    const post1 = await Post.create({
      title: 'Getting Started with React',
      description: 'Learn the basics of React and how to build amazing web applications',
      content: 'React is a JavaScript library for building user interfaces with reusable components. In this comprehensive guide, we will explore the fundamentals of React, including components, JSX, state management, and more. We\'ll build practical examples that you can use in your projects right away.\n\nKey topics covered:\n- Components and props\n- State and lifecycle\n- Hooks\n- Context API\n- Performance optimization',
      image: 'https://picsum.photos/seed/react/600/400',
      category: 'Technology',
      tags: ['react', 'javascript', 'web-development'],
      author: user1._id,
      published: true
    });

    const post2 = await Post.create({
      title: '10 Best Travel Destinations for 2024',
      description: 'Explore the most beautiful and exciting travel destinations around the world',
      content: 'Travel is one of the best ways to experience new cultures and create unforgettable memories. In 2024, there are some amazing destinations that you should definitely visit. From exotic beaches to historic cities, from mountain ranges to rainforests, the world has something for everyone.\n\nTop destinations to consider:\n- Bali, Indonesia - Paradise beaches\n- Paris, France - City of lights\n- Tokyo, Japan - Modern meets tradition\n- New Zealand - Adventure capital\n- Dubai, UAE - Luxury and innovation',
      image: 'https://picsum.photos/seed/travel/600/400',
      category: 'Travel',
      tags: ['travel', 'destinations', 'adventure'],
      author: user2._id,
      published: true
    });

    const post3 = await Post.create({
      title: 'Mastering Business Strategy in 2024',
      description: 'Proven strategies to scale your business and achieve sustainable growth',
      content: 'In today\'s competitive business landscape, having a solid strategy is crucial for success. This article covers essential business strategies that can help you scale your company and achieve sustainable growth.\n\nKey strategies include:\n- Customer-centric approach\n- Digital transformation\n- Data-driven decision making\n- Building strong teams\n- Innovation and continuous improvement\n\nBy implementing these strategies, you can position your business for long-term success.',
      image: 'https://picsum.photos/seed/business/600/400',
      category: 'Business',
      tags: ['business', 'strategy', 'growth'],
      author: user3._id,
      published: true
    });

    const post4 = await Post.create({
      title: 'The Future of Web Development',
      description: 'Trends and technologies shaping the future of web development',
      content: 'Web development is constantly evolving. New frameworks, libraries, and tools are emerging every day. In this article, we explore the latest trends and technologies that are shaping the future of web development.\n\nEmerging technologies:\n- WebAssembly\n- Progressive Web Apps\n- Serverless architecture\n- AI and Machine Learning\n- Edge computing\n\nStaying updated with these technologies will help you build better, faster, and more scalable web applications.',
      image: 'https://picsum.photos/seed/webdev/600/400',
      category: 'Technology',
      tags: ['web-development', 'technology', 'future'],
      author: user1._id,
      published: true
    });

    const post5 = await Post.create({
      title: 'Healthy Living Tips for Busy Professionals',
      description: 'Practical tips to maintain health and wellness while juggling a busy career',
      content: 'Maintaining good health while working a demanding job can be challenging. However, with the right strategies and mindset, you can achieve a healthy lifestyle without sacrificing your career goals.\n\nPractical tips:\n- Regular exercise and movement\n- Balanced nutrition\n- Stress management\n- Quality sleep\n- Work-life balance\n\nImplementing these tips will help you stay healthy, energized, and productive.',
      image: 'https://picsum.photos/seed/health/600/400',
      category: 'Health',
      tags: ['health', 'wellness', 'lifestyle'],
      author: user2._id,
      published: true
    });

    // Create sample comments
    const comment1 = await Comment.create({
      content: 'Great article! This really helped me understand React better.',
      user: user2._id,
      post: post1._id
    });

    const comment2 = await Comment.create({
      content: 'I visited Bali last year and it was amazing! Highly recommended.',
      user: user1._id,
      post: post2._id
    });

    const comment3 = await Comment.create({
      content: 'Very helpful business insights. Thanks for sharing!',
      user: user2._id,
      post: post3._id
    });

    // Add comments to posts
    await Post.updateMany(
      { _id: { $in: [post1._id, post2._id, post3._id] } },
      { $inc: { commentsCount: 1 } }
    );

    post1.comments.push(comment1._id);
    post2.comments.push(comment2._id);
    post3.comments.push(comment3._id);

    await post1.save();
    await post2.save();
    await post3.save();

    // Add posts to users
    user1.posts.push(post1._id, post4._id);
    user2.posts.push(post2._id, post5._id);
    user3.posts.push(post3._id);

    await user1.save();
    await user2.save();
    await user3.save();

    console.log('✓ Database seeded successfully!');
    console.log('\nSample credentials:');
    console.log('User 1: john@example.com / password123');
    console.log('User 2: jane@example.com / password123');
    console.log('User 3: mike@example.com / password123');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDatabase;
