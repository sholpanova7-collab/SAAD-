import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { LOYALTY_TIERS, SAAD_PRODUCTS } from './src/data/catalog.ts';
import type { LoyaltyTierId, LoyaltyTransaction, OrderRecord, UserProfile } from './src/types.ts';

interface StoredUser extends UserProfile {
  passwordHash: string;
  salt: string;
}

interface PartnerLead {
  id: string;
  name: string;
  phone: string;
  city: string;
  interest: 'client' | 'partner';
  createdAt: string;
}

interface StoreDatabase {
  users: StoredUser[];
  orders: OrderRecord[];
  loyaltyTransactions: LoyaltyTransaction[];
  partnerLeads: PartnerLead[];
}

interface AuthenticatedRequest extends Request {
  authUser?: StoredUser;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'saad-store.json');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const PRODUCT_MAP = new Map(SAAD_PRODUCTS.map((p) => [p.id, p]));

function ensureDataStore(): StoreDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const empty: StoreDatabase = {
      users: [],
      orders: [],
      loyaltyTransactions: [],
      partnerLeads: [],
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(empty, null, 2), 'utf8');
    return empty;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreDatabase>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      loyaltyTransactions: Array.isArray(parsed.loyaltyTransactions) ? parsed.loyaltyTransactions : [],
      partnerLeads: Array.isArray(parsed.partnerLeads) ? parsed.partnerLeads : [],
    };
  } catch {
    return {
      users: [],
      orders: [],
      loyaltyTransactions: [],
      partnerLeads: [],
    };
  }
}

function saveDataStore(db: StoreDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, storedHash: string): boolean {
  const computed = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(storedHash, 'hex');
  if (computed.length !== target.length) {
    return false;
  }
  return crypto.timingSafeEqual(computed, target);
}

function signToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      exp: Date.now() + TOKEN_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: unknown;
      exp?: unknown;
    };
    if (typeof decoded.sub !== 'string' || typeof decoded.exp !== 'number') {
      return null;
    }
    if (Date.now() > decoded.exp) {
      return null;
    }
    return decoded.sub;
  } catch {
    return null;
  }
}

function sanitizeUser(user: StoredUser): UserProfile {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    city: user.city,
    role: user.role,
    loyaltyPoints: user.loyaltyPoints,
    totalSpentKzt: user.totalSpentKzt,
    tier: user.tier,
    referralCode: user.referralCode,
    referredBy: user.referredBy,
    createdAt: user.createdAt,
  };
}

function computeTier(totalSpentKzt: number, role: 'client' | 'partner'): LoyaltyTierId {
  if (totalSpentKzt >= 350000) return 'platinum';
  if (totalSpentKzt >= 150000 || role === 'partner') return 'gold';
  if (totalSpentKzt >= 50000) return 'silver';
  return 'bronze';
}

function getTierCashback(tier: LoyaltyTierId): number {
  const found = LOYALTY_TIERS.find((t) => t.id === tier);
  return found ? found.cashbackRate : 0.05;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizePhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '').slice(0, 20);
}

function generateReferralCode(name: string): string {
  const prefix = name
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 4);
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `SAAD-${prefix || 'VIP'}${rand}`;
}

function optionalAuthMiddleware(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    const token = header.slice(7).trim();
    const userId = verifyToken(token);
    if (userId) {
      const db = ensureDataStore();
      const user = db.users.find((u) => u.id === userId);
      if (user) {
        req.authUser = user;
      }
    }
  }
  next();
}

function requireAuthMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = header.slice(7).trim();
  const userId = verifyToken(token);
  if (!userId) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  const db = ensureDataStore();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    res.status(401).json({ error: 'Account not found' });
    return;
  }
  req.authUser = user;
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 80);
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const phone = normalizePhone(cleanString(req.body?.phone, 24));
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const city = cleanString(req.body?.city, 60) || 'Алматы';
    const referredBy = cleanString(req.body?.referredBy, 32).toUpperCase() || null;

    if (name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name' });
      return;
    }
    if (!email.includes('@') || email.length < 5) {
      res.status(400).json({ error: 'Please provide a valid email address' });
      return;
    }
    if (phone.length < 10) {
      res.status(400).json({ error: 'Please provide a valid phone number' });
      return;
    }
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 6 and 128 characters' });
      return;
    }

    const db = ensureDataStore();
    const exists = db.users.some(
      (u) => u.email === email || (u.phone && u.phone === phone)
    );
    if (exists) {
      res.status(409).json({ error: 'An account with this email or phone already exists' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);
    const userId = `usr_${crypto.randomUUID()}`;
    const now = new Date().toISOString();

    const newUser: StoredUser = {
      id: userId,
      name,
      phone,
      email,
      city,
      role: 'client',
      loyaltyPoints: 500,
      totalSpentKzt: 0,
      tier: 'bronze',
      referralCode: generateReferralCode(name),
      referredBy,
      createdAt: now,
      passwordHash,
      salt,
    };

    const welcomeTx: LoyaltyTransaction = {
      id: `ltx_${crypto.randomUUID()}`,
      userId,
      type: 'welcome',
      points: 500,
      descriptionKk: 'Тіркелгеніңіз үшін сәлемдесу бонусы',
      descriptionRu: 'Приветственный бонус за регистрацию',
      createdAt: now,
    };

    db.users.push(newUser);
    db.loyaltyTransactions.unshift(welcomeTx);
    saveDataStore(db);

    const token = signToken(newUser.id);
    res.status(201).json({
      token,
      user: sanitizeUser(newUser),
      orders: [],
      loyaltyTransactions: [welcomeTx],
    });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const identifier = cleanString(req.body?.identifier, 120).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!identifier || !password) {
      res.status(400).json({ error: 'Email/phone and password are required' });
      return;
    }

    const db = ensureDataStore();
    const normalizedPhone = normalizePhone(identifier);
    const user = db.users.find(
      (u) => u.email === identifier || (normalizedPhone.length >= 10 && u.phone === normalizedPhone)
    );

    if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = signToken(user.id);
    const orders = db.orders.filter((o) => o.userId === user.id);
    const loyaltyTransactions = db.loyaltyTransactions.filter((t) => t.userId === user.id);

    res.json({
      token,
      user: sanitizeUser(user),
      orders,
      loyaltyTransactions,
    });
  });

  app.get('/api/me', requireAuthMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = req.authUser!;
    const db = ensureDataStore();
    const orders = db.orders.filter((o) => o.userId === user.id);
    const loyaltyTransactions = db.loyaltyTransactions.filter((t) => t.userId === user.id);
    res.json({
      user: sanitizeUser(user),
      orders,
      loyaltyTransactions,
    });
  });

  app.post('/api/me/partner-upgrade', requireAuthMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const authUser = req.authUser!;
    const db = ensureDataStore();
    const user = db.users.find((u) => u.id === authUser.id);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    if (user.role === 'partner') {
      res.json({ user: sanitizeUser(user) });
      return;
    }

    user.role = 'partner';
    user.tier = computeTier(user.totalSpentKzt, 'partner');
    user.loyaltyPoints += 300;

    const partnerTx: LoyaltyTransaction = {
      id: `ltx_${crypto.randomUUID()}`,
      userId: user.id,
      type: 'partner_bonus',
      points: 300,
      descriptionKk: 'SAAD серіктес мәртебесін қосқаны үшін бонус',
      descriptionRu: 'Бонус за активацию статуса партнёра SAAD',
      createdAt: new Date().toISOString(),
    };

    db.loyaltyTransactions.unshift(partnerTx);
    saveDataStore(db);

    const orders = db.orders.filter((o) => o.userId === user.id);
    const loyaltyTransactions = db.loyaltyTransactions.filter((t) => t.userId === user.id);
    res.json({
      user: sanitizeUser(user),
      orders,
      loyaltyTransactions,
    });
  });

  app.post('/api/orders', optionalAuthMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
    const customerName = cleanString(req.body?.customerName, 80);
    const phone = normalizePhone(cleanString(req.body?.phone, 24));
    const city = cleanString(req.body?.city, 60);
    const address = cleanString(req.body?.address, 200);
    const paymentRaw = req.body?.paymentMethod;
    const paymentMethod =
      paymentRaw === 'kaspi' || paymentRaw === 'card' || paymentRaw === 'cod'
        ? paymentRaw
        : 'kaspi';
    const requestedPointsRaw = Number(req.body?.pointsToRedeem) || 0;

    if (rawItems.length === 0 || rawItems.length > 30) {
      res.status(400).json({ error: 'Cart cannot be empty' });
      return;
    }
    if (customerName.length < 2 || phone.length < 10 || !city || address.length < 4) {
      res.status(400).json({ error: 'Please complete delivery name, phone, city, and address' });
      return;
    }

    const orderItems = [];
    let subtotalKzt = 0;

    for (const entry of rawItems) {
      const productId = typeof entry?.productId === 'string' ? entry.productId : '';
      const quantity = Math.floor(Number(entry?.quantity) || 0);
      const product = PRODUCT_MAP.get(productId);
      if (!product || quantity < 1 || quantity > 50) {
        res.status(400).json({ error: 'Invalid product or quantity in cart' });
        return;
      }
      subtotalKzt += product.priceKzt * quantity;
      orderItems.push({
        productId: product.id,
        nameKk: product.name.kk,
        nameRu: product.name.ru,
        priceKzt: product.priceKzt,
        quantity,
      });
    }

    const db = ensureDataStore();
    const now = new Date().toISOString();
    let pointsRedeemed = 0;
    let discountKzt = 0;
    let pointsEarned = 0;
    let updatedUser: UserProfile | null = null;
    let userOrders: OrderRecord[] = [];
    let userTransactions: LoyaltyTransaction[] = [];

    if (req.authUser) {
      const dbUser = db.users.find((u) => u.id === req.authUser!.id);
      if (dbUser) {
        const maxRedeemByOrder = Math.floor(subtotalKzt * 0.3);
        const safeRequested = Math.max(0, Math.floor(requestedPointsRaw));
        pointsRedeemed = Math.min(safeRequested, dbUser.loyaltyPoints, maxRedeemByOrder);
        discountKzt = pointsRedeemed;

        const payableKzt = Math.max(0, subtotalKzt - discountKzt);
        const cashbackRate = getTierCashback(dbUser.tier);
        pointsEarned = Math.round(payableKzt * cashbackRate);

        dbUser.loyaltyPoints = dbUser.loyaltyPoints - pointsRedeemed + pointsEarned;
        dbUser.totalSpentKzt += payableKzt;
        dbUser.tier = computeTier(dbUser.totalSpentKzt, dbUser.role);

        if (pointsRedeemed > 0) {
          db.loyaltyTransactions.unshift({
            id: `ltx_${crypto.randomUUID()}`,
            userId: dbUser.id,
            type: 'redeem',
            points: -pointsRedeemed,
            descriptionKk: `Тапсырысқа балл шегерілді`,
            descriptionRu: `Списание баллов при оплате заказа`,
            createdAt: now,
          });
        }

        if (pointsEarned > 0) {
          db.loyaltyTransactions.unshift({
            id: `ltx_${crypto.randomUUID()}`,
            userId: dbUser.id,
            type: 'earn',
            points: pointsEarned,
            descriptionKk: `Тапсырыс үшін кэшбэк (${Math.round(cashbackRate * 100)}%)`,
            descriptionRu: `Кэшбэк за заказ (${Math.round(cashbackRate * 100)}%)`,
            createdAt: now,
          });
        }

        updatedUser = sanitizeUser(dbUser);
      }
    }

    const totalKzt = Math.max(0, subtotalKzt - discountKzt);
    const order: OrderRecord = {
      id: `SAAD-${crypto.randomInt(10000, 99999)}`,
      userId: req.authUser ? req.authUser.id : null,
      customerName,
      phone,
      city,
      address,
      paymentMethod,
      items: orderItems,
      subtotalKzt,
      pointsRedeemed,
      discountKzt,
      totalKzt,
      pointsEarned,
      status: 'confirmed',
      createdAt: now,
    };

    db.orders.unshift(order);
    saveDataStore(db);

    if (req.authUser) {
      userOrders = db.orders.filter((o) => o.userId === req.authUser!.id);
      userTransactions = db.loyaltyTransactions.filter((t) => t.userId === req.authUser!.id);
    }

    res.status(201).json({
      order,
      user: updatedUser,
      orders: userOrders,
      loyaltyTransactions: userTransactions,
    });
  });

  app.post('/api/partner-leads', (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 80);
    const phone = normalizePhone(cleanString(req.body?.phone, 24));
    const city = cleanString(req.body?.city, 60) || 'Алматы';
    const interest = req.body?.interest === 'partner' ? 'partner' : 'client';

    if (name.length < 2 || phone.length < 10) {
      res.status(400).json({ error: 'Please provide your name and phone number' });
      return;
    }

    const db = ensureDataStore();
    const lead: PartnerLead = {
      id: `lead_${crypto.randomUUID()}`,
      name,
      phone,
      city,
      interest,
      createdAt: new Date().toISOString(),
    };
    db.partnerLeads.unshift(lead);
    saveDataStore(db);

    res.status(201).json({ lead });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SAAD server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
