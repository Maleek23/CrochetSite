import {
  type Product,
  type InsertProduct,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder,
  type Newsletter,
  type InsertNewsletter,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Cart
  getCartItemsBySession(sessionId: string): Promise<CartItem[]>;
  getCartItem(id: string): Promise<CartItem | undefined>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<void>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;

  // Newsletter
  subscribeNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  isEmailSubscribed(email: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;
  private newsletters: Map<string, Newsletter>;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.newsletters = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Pink Bunny Plush",
        description: "Adorable handcrafted crochet bunny in soft pink and cream. Perfect companion for all ages, made with love and premium yarn.",
        price: "45.00",
        category: "Toys",
        imageUrl: "/attached_assets/generated_images/Pink_crochet_bunny_toy_e5be86a0.png",
        featured: 1,
      },
      {
        name: "Cozy Rose Blanket",
        description: "Luxurious throw blanket in rose pink and cream stripes. Hand-stitched with care for ultimate comfort and style.",
        price: "89.00",
        category: "Home Decor",
        imageUrl: "/attached_assets/generated_images/Rose_pink_crochet_blanket_d556b779.png",
        featured: 1,
      },
      {
        name: "Blush Crop Top",
        description: "Trendy handmade crochet crop top in blush pink. Perfect for summer days, crafted with intricate stitch patterns.",
        price: "65.00",
        category: "Wearables",
        imageUrl: "/attached_assets/generated_images/Blush_pink_crochet_top_632bc561.png",
        featured: 1,
      },
      {
        name: "Cream Teddy Bear",
        description: "Classic crochet teddy bear in soft cream tones. A timeless treasure that makes the perfect gift.",
        price: "42.00",
        category: "Toys",
        imageUrl: "/attached_assets/generated_images/Cream_crochet_teddy_bear_5028a24a.png",
        featured: 0,
      },
      {
        name: "Decorative Cushion Set",
        description: "Set of three cushion covers in pink, rose, and cream. Add texture and warmth to any living space.",
        price: "75.00",
        category: "Home Decor",
        imageUrl: "/attached_assets/generated_images/Crochet_cushion_covers_set_cf14efc9.png",
        featured: 0,
      },
      {
        name: "Natural Tote Bag",
        description: "Eco-friendly crochet tote bag in cream and pink. Stylish and sustainable for everyday use.",
        price: "38.00",
        category: "Wearables",
        imageUrl: "/attached_assets/generated_images/Crochet_tote_bag_86db76be.png",
        featured: 0,
      },
    ];

    sampleProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(
    id: string,
    updates: Partial<InsertProduct>
  ): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Cart
  async getCartItemsBySession(sessionId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(
      (item) => item.sessionId === sessionId
    );
  }

  async getCartItem(id: string): Promise<CartItem | undefined> {
    return this.cartItems.get(id);
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    const existing = Array.from(this.cartItems.values()).find(
      (item) =>
        item.productId === insertItem.productId &&
        item.sessionId === insertItem.sessionId
    );

    if (existing) {
      existing.quantity += insertItem.quantity;
      this.cartItems.set(existing.id, existing);
      return existing;
    }

    const id = randomUUID();
    const cartItem: CartItem = { ...insertItem, id };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(
    id: string,
    quantity: number
  ): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const items = await this.getCartItemsBySession(sessionId);
    items.forEach((item) => this.cartItems.delete(item.id));
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  // Newsletter
  async subscribeNewsletter(
    insertNewsletter: InsertNewsletter
  ): Promise<Newsletter> {
    const existing = Array.from(this.newsletters.values()).find(
      (n) => n.email === insertNewsletter.email
    );
    if (existing) throw new Error("Email already subscribed");

    const id = randomUUID();
    const newsletter: Newsletter = {
      ...insertNewsletter,
      id,
      subscribedAt: new Date(),
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async isEmailSubscribed(email: string): Promise<boolean> {
    return Array.from(this.newsletters.values()).some((n) => n.email === email);
  }
}

export const storage = new MemStorage();
