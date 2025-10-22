import { 
  type User, type InsertUser,
  type Product, type InsertProduct,
  type Category, type InsertCategory,
  type SiteSettings, type InsertSiteSettings,
  type Banner, type InsertBanner,
  type BannerProduct, type InsertBannerProduct
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getProductsByBanner(bannerId: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
  
  // Site Settings
  getSiteSettings(): Promise<SiteSettings | undefined>;
  updateSiteSettings(settings: Partial<InsertSiteSettings>): Promise<SiteSettings>;
  
  // Banners
  getAllBanners(): Promise<Banner[]>;
  getActiveBanners(): Promise<Banner[]>;
  getBanner(id: string): Promise<Banner | undefined>;
  createBanner(banner: InsertBanner): Promise<Banner>;
  updateBanner(id: string, banner: Partial<InsertBanner>): Promise<Banner | undefined>;
  deleteBanner(id: string): Promise<boolean>;
  
  // Banner Products
  getBannerProducts(bannerId: string): Promise<string[]>;
  setBannerProducts(bannerId: string, productIds: string[]): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private categories: Map<string, Category>;
  private siteSettings: SiteSettings | undefined;
  private banners: Map<string, Banner>;
  private bannerProducts: Map<string, BannerProduct>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.categories = new Map();
    this.banners = new Map();
    this.bannerProducts = new Map();
    
    // Initialize default categories
    this.initializeDefaultData();
  }
  
  private async initializeDefaultData() {
    // Create default categories
    const defaultCategories = [
      { name: 'Meninas', slug: 'meninas', emoji: '👧', color: 'bg-pink-100', displayOrder: 1 },
      { name: 'Meninos', slug: 'meninos', emoji: '👦', color: 'bg-blue-100', displayOrder: 2 },
      { name: 'Bebês', slug: 'bebes', emoji: '👶', color: 'bg-yellow-100', displayOrder: 3 },
      { name: 'Acessórios', slug: 'acessorios', emoji: '🎀', color: 'bg-purple-100', displayOrder: 4 },
    ];
    
    for (const cat of defaultCategories) {
      await this.createCategory(cat);
    }
    
    // Create default site settings
    this.siteSettings = {
      id: randomUUID(),
      storeName: "Empório Baby Kids",
      logoUrl: null,
      primaryColor: "330 85% 65%",
      whatsappNumber: null,
      heroTitle: "Empório Baby Kids: Estilo e Amor",
      heroSubtitle: "Nova Coleção",
      heroDescription: "🎀 Referência em moda infantil de 0 a 16 anos • 💝 Vista seu filho(a) com estilo, conforto e amor",
      updatedAt: new Date(),
    };
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "admin",
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(p => p.categoryId === categoryId);
  }

  async getProductsByBanner(bannerId: string): Promise<Product[]> {
    const productIds = await this.getBannerProducts(bannerId);
    return Array.from(this.products.values())
      .filter(p => productIds.includes(p.id) && p.isActive);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      description: insertProduct.description || null,
      categoryId: insertProduct.categoryId || null,
      imageUrl: insertProduct.imageUrl || null,
      stock: insertProduct.stock || 0,
      isActive: insertProduct.isActive !== undefined ? insertProduct.isActive : true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updated: Product = {
      ...product,
      ...updates,
      updatedAt: new Date(),
    };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Categories
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values()).sort((a, b) => 
      a.displayOrder - b.displayOrder
    );
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = {
      ...insertCategory,
      id,
      emoji: insertCategory.emoji || null,
      color: insertCategory.color || null,
      displayOrder: insertCategory.displayOrder || 0,
      createdAt: new Date(),
    };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;
    
    const updated: Category = {
      ...category,
      ...updates,
    };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Site Settings
  async getSiteSettings(): Promise<SiteSettings | undefined> {
    return this.siteSettings;
  }

  async updateSiteSettings(updates: Partial<InsertSiteSettings>): Promise<SiteSettings> {
    if (!this.siteSettings) {
      this.siteSettings = {
        id: randomUUID(),
        storeName: updates.storeName || "Empório Baby Kids",
        logoUrl: updates.logoUrl || null,
        primaryColor: updates.primaryColor || "330 85% 65%",
        whatsappNumber: updates.whatsappNumber || null,
        heroTitle: updates.heroTitle || "Empório Baby Kids: Estilo e Amor",
        heroSubtitle: updates.heroSubtitle || "Nova Coleção",
        heroDescription: updates.heroDescription || "🎀 Referência em moda infantil de 0 a 16 anos",
        updatedAt: new Date(),
      };
    } else {
      this.siteSettings = {
        ...this.siteSettings,
        ...updates,
        updatedAt: new Date(),
      };
    }
    return this.siteSettings;
  }

  // Banners
  async getAllBanners(): Promise<Banner[]> {
    return Array.from(this.banners.values()).sort((a, b) => 
      a.displayOrder - b.displayOrder
    );
  }

  async getActiveBanners(): Promise<Banner[]> {
    const now = new Date();
    return Array.from(this.banners.values())
      .filter(banner => {
        if (!banner.isActive) return false;
        if (banner.startDate && banner.startDate > now) return false;
        if (banner.endDate && banner.endDate < now) return false;
        return true;
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getBanner(id: string): Promise<Banner | undefined> {
    return this.banners.get(id);
  }

  async createBanner(insertBanner: InsertBanner): Promise<Banner> {
    const id = randomUUID();
    const banner: Banner = {
      ...insertBanner,
      id,
      linkUrl: insertBanner.linkUrl || null,
      isActive: insertBanner.isActive !== undefined ? insertBanner.isActive : true,
      displayOrder: insertBanner.displayOrder || 0,
      startDate: insertBanner.startDate || null,
      endDate: insertBanner.endDate || null,
      createdAt: new Date(),
    };
    this.banners.set(id, banner);
    return banner;
  }

  async updateBanner(id: string, updates: Partial<InsertBanner>): Promise<Banner | undefined> {
    const banner = this.banners.get(id);
    if (!banner) return undefined;
    
    const updated: Banner = {
      ...banner,
      ...updates,
    };
    this.banners.set(id, updated);
    return updated;
  }

  async deleteBanner(id: string): Promise<boolean> {
    // Also delete associated banner products
    const toDelete: string[] = [];
    const entries = Array.from(this.bannerProducts.entries());
    for (const [key, bp] of entries) {
      if (bp.bannerId === id) {
        toDelete.push(key);
      }
    }
    toDelete.forEach(key => this.bannerProducts.delete(key));
    
    return this.banners.delete(id);
  }

  // Banner Products
  async getBannerProducts(bannerId: string): Promise<string[]> {
    return Array.from(this.bannerProducts.values())
      .filter(bp => bp.bannerId === bannerId)
      .map(bp => bp.productId);
  }

  async setBannerProducts(bannerId: string, productIds: string[]): Promise<void> {
    // Remove existing associations
    const toDelete: string[] = [];
    const entries = Array.from(this.bannerProducts.entries());
    for (const [key, bp] of entries) {
      if (bp.bannerId === bannerId) {
        toDelete.push(key);
      }
    }
    toDelete.forEach(key => this.bannerProducts.delete(key));
    
    // Add new associations
    for (const productId of productIds) {
      const id = randomUUID();
      this.bannerProducts.set(id, { id, bannerId, productId });
    }
  }
}

export const storage = new MemStorage();
