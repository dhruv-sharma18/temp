import { type User, type InsertUser, type UpsertUser, type Post, type InsertPost, type Comment, type InsertComment, type ChatMessage, type InsertChatMessage, type PostWithAuthor, type CommentWithAuthor } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createUserWithPassword(userData: { email: string; username: string; password: string; firstName?: string; lastName?: string }): Promise<User>;

  // Posts
  getPosts(): Promise<PostWithAuthor[]>;
  getPost(id: string): Promise<PostWithAuthor | undefined>;
  getPostsByCategory(category: string): Promise<PostWithAuthor[]>;
  createPost(post: InsertPost): Promise<PostWithAuthor>;
  likePost(postId: string): Promise<void>;

  // Comments
  getCommentsByPostId(postId: string): Promise<CommentWithAuthor[]>;
  createComment(comment: InsertComment): Promise<CommentWithAuthor>;
  likeComment(commentId: string): Promise<void>;

  // Chat Messages
  getChatMessages(userId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private posts: Map<string, Post>;
  private comments: Map<string, Comment>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.posts = new Map();
    this.comments = new Map();
    this.chatMessages = new Map();

    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample users with hashed passwords (password: "password123")
    const user1: User = {
      id: "1",
      username: "Sarah_GoldenMom",
      email: "sarah@example.com",
      password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LmVP5E7JZfHKJKqWm", // password123
      firstName: "Sarah",
      lastName: "Johnson",
      profileImageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=50&h=50&fit=crop&crop=face",
      badge: "Health Expert",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const user2: User = {
      id: "2",
      username: "CatWhisperer_Mike",
      email: "mike@example.com",
      password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LmVP5E7JZfHKJKqWm", // password123
      firstName: "Mike",
      lastName: "Chen",
      profileImageUrl: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=50&h=50&fit=crop&crop=face",
      badge: "Behavior Specialist",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const user3: User = {
      id: "3",
      username: "TrainingPro_Lisa",
      email: "lisa@example.com",
      password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LmVP5E7JZfHKJKqWm", // password123
      firstName: "Lisa",
      lastName: "Rodriguez",
      profileImageUrl: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=50&h=50&fit=crop&crop=face",
      badge: "Training Expert",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.set("1", user1);
    this.users.set("2", user2);
    this.users.set("3", user3);

    // Create sample posts
    const post1: Post = {
      id: "1",
      title: "My dog has been limping - should I be worried?",
      content: "My 3-year-old Golden Retriever started limping on his front left paw yesterday. He's still eating and playing, but I can tell he's favoring that paw. Has anyone experienced this before? Should I wait a day or two or take him to the vet immediately?",
      category: "Health & Wellness",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      authorId: "1",
      likes: 34,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    };

    const post2: Post = {
      id: "2",
      title: "Success Story: Solved my cat's litter box issues!",
      content: "After weeks of dealing with my Siamese avoiding the litter box, I finally found the solution! It turns out she preferred a different type of litter. For anyone dealing with similar issues, here's what worked for me...",
      category: "Behavior",
      image: null,
      authorId: "2",
      likes: 89,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    };

    const post3: Post = {
      id: "3",
      title: "Weekly Training Tip: Teaching the \"Leave It\" Command",
      content: "The \"leave it\" command is one of the most important commands you can teach your dog. It can literally save their life! Here's my step-by-step method that works for dogs of all ages...",
      category: "Training",
      image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      authorId: "3",
      likes: 156,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    };

    this.posts.set("1", post1);
    this.posts.set("2", post2);
    this.posts.set("3", post3);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async createUserWithPassword(userData: { email: string; username: string; password: string; firstName?: string; lastName?: string }): Promise<User> {
    const id = randomUUID();
    const user: User = {
      id,
      email: userData.email,
      username: userData.username,
      password: userData.password,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: null,
      badge: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getPosts(): Promise<PostWithAuthor[]> {
    const posts = Array.from(this.posts.values());
    const postsWithAuthor: PostWithAuthor[] = [];

    for (const post of posts) {
      const author = this.users.get(post.authorId);
      if (author) {
        const commentCount = Array.from(this.comments.values()).filter(c => c.postId === post.id).length;
        postsWithAuthor.push({
          ...post,
          author,
          commentCount,
        });
      }
    }

    return postsWithAuthor.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getPost(id: string): Promise<PostWithAuthor | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;

    const author = this.users.get(post.authorId);
    if (!author) return undefined;

    const commentCount = Array.from(this.comments.values()).filter(c => c.postId === post.id).length;
    
    return {
      ...post,
      author,
      commentCount,
    };
  }

  async getPostsByCategory(category: string): Promise<PostWithAuthor[]> {
    const allPosts = await this.getPosts();
    return allPosts.filter(post => post.category === category);
  }

  async createPost(insertPost: InsertPost): Promise<PostWithAuthor> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      image: insertPost.image || null,
      likes: 0,
      createdAt: new Date(),
    };
    this.posts.set(id, post);

    const author = this.users.get(post.authorId);
    if (!author) throw new Error("Author not found");

    return {
      ...post,
      author,
      commentCount: 0,
    };
  }

  async likePost(postId: string): Promise<void> {
    const post = this.posts.get(postId);
    if (post) {
      post.likes += 1;
      this.posts.set(postId, post);
    }
  }

  async getCommentsByPostId(postId: string): Promise<CommentWithAuthor[]> {
    const comments = Array.from(this.comments.values()).filter(c => c.postId === postId);
    const commentsWithAuthor: CommentWithAuthor[] = [];

    for (const comment of comments) {
      const author = this.users.get(comment.authorId);
      if (author) {
        commentsWithAuthor.push({
          ...comment,
          author,
        });
      }
    }

    return commentsWithAuthor.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createComment(insertComment: InsertComment): Promise<CommentWithAuthor> {
    const id = randomUUID();
    const comment: Comment = {
      ...insertComment,
      id,
      likes: 0,
      createdAt: new Date(),
    };
    this.comments.set(id, comment);

    const author = this.users.get(comment.authorId);
    if (!author) throw new Error("Author not found");

    return {
      ...comment,
      author,
    };
  }

  async likeComment(commentId: string): Promise<void> {
    const comment = this.comments.get(commentId);
    if (comment) {
      comment.likes += 1;
      this.comments.set(commentId, comment);
    }
  }

  async getChatMessages(userId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(m => m.userId === userId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
