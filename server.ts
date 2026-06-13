import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import session from "express-session";
import SQLiteStore from "connect-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import Stripe from "stripe";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("database.db");

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    photo_url TEXT,
    healing_goals TEXT,
    reminders_enabled BOOLEAN DEFAULT 0,
    reminder_time TEXT DEFAULT '08:00',
    profile_theme TEXT
  );
  CREATE TABLE IF NOT EXISTS prayers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    content TEXT,
    intercessors_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS prayer_intercessors (
    user_id INTEGER,
    prayer_id INTEGER,
    PRIMARY KEY(user_id, prayer_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(prayer_id) REFERENCES prayers(id)
  );
  CREATE TABLE IF NOT EXISTS community_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    user_name TEXT,
    content TEXT,
    likes_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS post_likes (
    user_id INTEGER,
    post_id INTEGER,
    PRIMARY KEY(user_id, post_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(post_id) REFERENCES community_posts(id)
  );
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER,
    user_id INTEGER,
    user_name TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(post_id) REFERENCES community_posts(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS favorite_verses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    text TEXT,
    reference TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS user_journey_progress (
    user_id INTEGER,
    journey_id TEXT,
    last_step_index INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, journey_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS user_devotionals (
    user_id INTEGER,
    devotional_id TEXT,
    reflection_answer TEXT,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, devotional_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS journey_step_reflections (
    user_id INTEGER,
    journey_id TEXT,
    step_id TEXT,
    reflection_answer TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, journey_id, step_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS bible_study_groups (
    id TEXT PRIMARY KEY,
    name TEXT,
    description TEXT,
    members_count INTEGER DEFAULT 0,
    image_url TEXT,
    category TEXT
  );
  CREATE TABLE IF NOT EXISTS bible_study_lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id TEXT,
    title TEXT,
    content TEXT,
    verse_text TEXT,
    verse_reference TEXT,
    order_index INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(group_id) REFERENCES bible_study_groups(id),
    UNIQUE(group_id, title)
  );
  CREATE TABLE IF NOT EXISTS favorite_devotionals (
    user_id INTEGER,
    devotional_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, devotional_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS themed_verses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    theme TEXT,
    text TEXT,
    reference TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS direct_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender_id INTEGER,
    receiver_id INTEGER,
    content TEXT,
    is_read BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(sender_id) REFERENCES users(id),
    FOREIGN KEY(receiver_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    type TEXT,
    content TEXT,
    link TEXT,
    is_read BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    actor_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(actor_id) REFERENCES users(id)
  );
`);

try {
  db.exec("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'");
} catch (e) {}

try {
  db.exec("ALTER TABLE users ADD COLUMN is_premium BOOLEAN DEFAULT 0");
} catch (e) {}

try {
  db.exec("ALTER TABLE users ADD COLUMN stripe_customer_id TEXT");
} catch (e) {}

try {
  db.exec("ALTER TABLE users ADD COLUMN reminders_enabled BOOLEAN DEFAULT 0");
} catch (e) {}

try {
  db.exec("ALTER TABLE users ADD COLUMN profile_theme TEXT");
} catch (e) {}

try {
  db.exec("ALTER TABLE users ADD COLUMN reminder_time TEXT DEFAULT '08:00'");
} catch (e) {}

try {
  db.prepare("ALTER TABLE prayers ADD COLUMN intercessors_count INTEGER DEFAULT 0").run();
} catch (e) {}

try {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS prayer_intercessors (
      user_id INTEGER,
      prayer_id INTEGER,
      PRIMARY KEY(user_id, prayer_id),
      FOREIGN KEY(user_id) REFERENCES users(id),
      FOREIGN KEY(prayer_id) REFERENCES prayers(id)
    )
  `).run();
} catch (e) {}

// Migration: Ensure ApolloGN@gmail.com is an admin
try {
  db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run('ApolloGN@gmail.com');
} catch (e) {}

try {
  db.prepare("ALTER TABLE comments ADD COLUMN parent_id INTEGER").run();
} catch (e) {}

// Initial data for Bible Study Groups
const groups = [
  {
    id: 'mulheres-fe',
    name: 'Mulheres de Fé',
    description: 'Estudo bíblico focado em personagens femininas da Bíblia e seus legados.',
    members_count: 128,
    image_url: 'https://picsum.photos/seed/women-faith/400/300',
    category: 'Mulheres'
  },
  {
    id: 'cura-emocional',
    name: 'Cura e Restauração',
    description: 'Grupo de apoio e estudo sobre superação de traumas e cura emocional à luz da Bíblia.',
    members_count: 85,
    image_url: 'https://picsum.photos/seed/healing/400/300',
    category: 'Cura'
  }
];

groups.forEach(group => {
  db.prepare(`
    INSERT OR IGNORE INTO bible_study_groups (id, name, description, members_count, image_url, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(group.id, group.name, group.description, group.members_count, group.image_url, group.category);
});

// Initial data for Bible Study Lessons
// Limpar lições existentes para evitar duplicatas
db.exec("DELETE FROM bible_study_lessons");
const lessons = [
  {
    group_id: 'mulheres-fe',
    title: 'Rute: Lealdade e Redenção',
    content: 'A história de Rute nos ensina sobre a fidelidade de Deus em meio à perda. Mesmo em terras estrangeiras e momentos de escassez, a lealdade de Rute a Noemi e sua fé no Deus de Israel abriram caminho para uma redenção extraordinária.',
    verse_text: 'Aonde quer que fores, irei eu; e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, o teu Deus é o meu Deus.',
    verse_reference: 'Rute 1:16',
    order_index: 1
  },
  {
    group_id: 'mulheres-fe',
    title: 'Ester: Coragem para o Propósito',
    content: 'Ester foi colocada em uma posição de influência para um momento específico. Sua coragem em interceder por seu povo, mesmo correndo risco de vida, mostra como Deus usa mulheres comuns para realizar Seus planos soberanos.',
    verse_text: 'Quem sabe se não foi para um momento como este que você chegou à posição de rainha?',
    verse_reference: 'Ester 4:14',
    order_index: 2
  },
  {
    group_id: 'cura-emocional',
    title: 'O Bálsamo de Gileade',
    content: 'A cura emocional começa com a entrega de nossas feridas ao Senhor. Ele é o bálsamo que suaviza a dor e restaura a alma. Nesta lição, exploramos como a presença de Deus traz alívio imediato e cura progressiva.',
    verse_text: 'Ele cura os que têm o coração quebrantado e trata das suas feridas.',
    verse_reference: 'Salmos 147:3',
    order_index: 1
  }
];

lessons.forEach(lesson => {
  db.prepare(`
    INSERT OR IGNORE INTO bible_study_lessons (group_id, title, content, verse_text, verse_reference, order_index)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(lesson.group_id, lesson.title, lesson.content, lesson.verse_text, lesson.verse_reference, lesson.order_index);
});

// Migration: Add photo_url to users if it doesn't exist
try {
  db.prepare("ALTER TABLE users ADD COLUMN photo_url TEXT").run();
} catch (e) {}

try {
  db.prepare("ALTER TABLE community_posts ADD COLUMN likes_count INTEGER DEFAULT 0").run();
} catch (e) {}

try {
  db.prepare("ALTER TABLE users ADD COLUMN healing_goals TEXT").run();
} catch (e) {}

try {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS user_journey_progress (
      user_id INTEGER,
      journey_id TEXT,
      last_step_index INTEGER DEFAULT 0,
      completed BOOLEAN DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY(user_id, journey_id),
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `).run();
} catch (e) {}

try {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS user_devotionals (
      user_id INTEGER,
      devotional_id TEXT,
      reflection_answer TEXT,
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY(user_id, devotional_id),
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `).run();
} catch (e) {}

// Initial data for Themed Verses
const initialVerses = [
  { theme: 'Ansiedade', text: 'Não andeis ansiosos por coisa alguma; antes em tudo sejam os vossos pedidos conhecidos diante de Deus pela oração e súplica com ações de graças.', reference: 'Filipenses 4:6' },
  { theme: 'Depressão', text: 'O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.', reference: 'Salmos 34:18' },
  { theme: 'Solidão', text: 'Eis que estou convosco todos os dias, até a consumação dos séculos.', reference: 'Mateus 28:20' },
  { theme: 'Medo', text: 'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.', reference: 'Isaías 41:10' },
  { theme: 'Paz', text: 'Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.', reference: 'João 14:27' }
];

initialVerses.forEach(v => {
  const existing = db.prepare("SELECT id FROM themed_verses WHERE text = ?").get(v.text);
  if (!existing) {
    db.prepare("INSERT INTO themed_verses (theme, text, reference) VALUES (?, ?, ?)").run(v.theme, v.text, v.reference);
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);

  const SQLiteStoreSession = SQLiteStore(session);

  app.use(express.json({ limit: '5mb' }));
  app.use(session({
    store: new SQLiteStoreSession({
      db: 'sessions.db',
      table: 'sessions',
      dir: '.'
    }) as any,
    secret: process.env.SESSION_SECRET || "refugio-secret-key-default-change-me",
    resave: true,
    saveUninitialized: true,
    cookie: { 
      secure: true,
      sameSite: 'none',
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    }
  }));

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, name } = req.body;
    
    if (!email || !password || !name) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Formato de e-mail inválido" });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "A senha deve ter pelo menos 6 caracteres" });
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Check if this is the first user
      const userCount = (db.prepare("SELECT COUNT(*) as count FROM users").get() as any).count;
      const role = userCount === 0 ? 'admin' : 'user';

      const info = db.prepare("INSERT INTO users (email, password, name, role, is_premium, reminders_enabled, reminder_time) VALUES (?, ?, ?, ?, 0, 0, '08:00')").run(email, hashedPassword, name, role);
      const user = { id: info.lastInsertRowid, email, name, photo_url: null, healing_goals: null, role, is_premium: false, reminders_enabled: false, reminder_time: '08:00' };
      (req.session as any).user = user;
      req.session.save(() => {
        res.json(user);
      });
    } catch (error) {
      res.status(400).json({ error: "Este e-mail já está em uso" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    console.log(`Tentativa de login para: ${email}`);
    try {
      const userRow = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
      if (userRow) {
        console.log(`Usuário encontrado: ${userRow.email}`);
        const isMatch = await bcrypt.compare(password, userRow.password);
        if (isMatch) {
          console.log(`Senha correta para: ${email}`);
          const user = { 
            id: userRow.id, 
            email: userRow.email, 
            name: userRow.name, 
            photo_url: userRow.photo_url, 
            healing_goals: userRow.healing_goals,
            role: userRow.role,
            is_premium: !!userRow.is_premium,
            reminders_enabled: !!userRow.reminders_enabled,
            reminder_time: userRow.reminder_time
          };
          (req.session as any).user = user;
          req.session.save(() => {
            res.json(user);
          });
        } else {
          console.log(`Senha incorreta para: ${email}`);
          res.status(401).json({ error: "Credenciais inválidas" });
        }
      } else {
        console.log(`Usuário não encontrado: ${email}`);
        res.status(401).json({ error: "Credenciais inválidas" });
      }
    } catch (error) {
      console.error(`Erro no login: ${error}`);
      res.status(500).json({ error: "Erro interno no servidor" });
    }
  });

  // Stripe Checkout
  app.post("/api/checkout/create-session", async (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    if (!stripe) return res.status(500).json({ error: "Stripe não configurado" });

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "brl",
              product_data: {
                name: "Plano Premium - Refúgio Feminino",
                description: "Acesso ilimitado a todas as jornadas e devocionais.",
              },
              unit_amount: 2990, // R$ 29,90
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${process.env.APP_URL || 'http://localhost:3000'}/profile?success=true`,
        cancel_url: `${process.env.APP_URL || 'http://localhost:3000'}/profile?canceled=true`,
        customer_email: user.email,
        metadata: {
          userId: user.id.toString(),
        },
      });

      res.json({ url: session.url });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Stripe Webhook
  app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), async (req, res) => {
    const sig = req.headers["stripe-signature"];
    if (!sig || !stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
      return res.status(400).send("Webhook Error");
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err: any) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as any;
      const userId = session.metadata.userId;
      db.prepare("UPDATE users SET is_premium = 1 WHERE id = ?").run(userId);
      console.log(`User ${userId} upgraded to premium`);
    }

    res.json({ received: true });
  });

  app.get("/api/auth/me", (req, res) => {
    if ((req.session as any).user) {
      const userRow = db.prepare("SELECT * FROM users WHERE id = ?").get((req.session as any).user.id) as any;
      if (userRow) {
        const user = {
          id: userRow.id,
          email: userRow.email,
          name: userRow.name,
          photo_url: userRow.photo_url,
          healing_goals: userRow.healing_goals,
          role: userRow.role,
          is_premium: !!userRow.is_premium,
          reminders_enabled: !!userRow.reminders_enabled,
          reminder_time: userRow.reminder_time
        };
        (req.session as any).user = user;
        return res.json(user);
      }
    }
    res.json(null);
  });

  // Admin Middleware
  const isAdmin = (req: any, res: any, next: any) => {
    const user = (req.session as any).user;
    if (user && (user.role === 'admin' || user.email === 'ApolloGN@gmail.com')) {
      next();
    } else {
      console.log(`Admin access denied for user: ${user?.email || 'unauthenticated'}`);
      res.status(403).json({ error: "Acesso negado. Apenas administradores." });
    }
  };

  // Admin Routes
  app.get("/api/admin/users", isAdmin, (req, res) => {
    console.log("GET /api/admin/users");
    const users = db.prepare("SELECT id, email, name, role, photo_url FROM users").all();
    res.json(users);
  });

  app.patch("/api/admin/users/:id/role", isAdmin, (req, res) => {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: "Role inválida" });
    }
    db.prepare("UPDATE users SET role = ? WHERE id = ?").run(role, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/admin/posts/:id", isAdmin, (req, res) => {
    db.prepare("DELETE FROM post_likes WHERE post_id = ?").run(req.params.id);
    db.prepare("DELETE FROM comments WHERE post_id = ?").run(req.params.id);
    db.prepare("DELETE FROM community_posts WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/admin/prayers/:id", isAdmin, (req, res) => {
    db.prepare("DELETE FROM prayer_intercessors WHERE prayer_id = ?").run(req.params.id);
    db.prepare("DELETE FROM prayers WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/admin/stats", isAdmin, (req, res) => {
    console.log("GET /api/admin/stats");
    const userCount = (db.prepare("SELECT COUNT(*) as count FROM users").get() as any).count;
    const prayerCount = (db.prepare("SELECT COUNT(*) as count FROM prayers").get() as any).count;
    const postCount = (db.prepare("SELECT COUNT(*) as count FROM community_posts").get() as any).count;
    const themedVerseCount = (db.prepare("SELECT COUNT(*) as count FROM themed_verses").get() as any).count;
    res.json({ userCount, prayerCount, postCount, themedVerseCount });
  });

  app.get("/api/admin/themed-verses", isAdmin, (req, res) => {
    const verses = db.prepare("SELECT * FROM themed_verses ORDER BY created_at DESC").all();
    res.json(verses);
  });

  app.post("/api/admin/themed-verses", isAdmin, (req, res) => {
    const { theme, text, reference } = req.body;
    if (!theme || !text || !reference) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }
    db.prepare("INSERT INTO themed_verses (theme, text, reference) VALUES (?, ?, ?)").run(theme, text, reference);
    res.json({ success: true });
  });

  app.delete("/api/admin/themed-verses/:id", isAdmin, (req, res) => {
    db.prepare("DELETE FROM themed_verses WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/themes/:theme/verses", (req, res) => {
    const theme = req.params.theme;
    const verses = db.prepare("SELECT text, reference FROM themed_verses WHERE theme = ?").all(theme);
    res.json(verses);
  });

  app.get("/api/auth/stats", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    
    const prayersCount = db.prepare("SELECT COUNT(*) as count FROM prayers WHERE user_id = ?").get(user.id) as any;
    const postsCount = db.prepare("SELECT COUNT(*) as count FROM community_posts WHERE user_id = ?").get(user.id) as any;
    const commentsCount = db.prepare("SELECT COUNT(*) as count FROM comments WHERE user_id = ?").get(user.id) as any;
    
    res.json({
      prayers: prayersCount.count,
      posts: postsCount.count,
      comments: commentsCount.count
    });
  });

  app.get("/api/favorites", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const favorites = db.prepare("SELECT * FROM favorite_verses WHERE user_id = ? ORDER BY created_at DESC").all(user.id);
    res.json(favorites);
  });

  app.post("/api/favorites", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { text, reference } = req.body;
    
    const existing = db.prepare("SELECT id FROM favorite_verses WHERE user_id = ? AND text = ? AND reference = ?").get(user.id, text, reference);
    
    if (existing) {
      db.prepare("DELETE FROM favorite_verses WHERE id = ?").run((existing as any).id);
      res.json({ favorited: false });
    } else {
      db.prepare("INSERT INTO favorite_verses (user_id, text, reference) VALUES (?, ?, ?)").run(user.id, text, reference);
      res.json({ favorited: true });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.post("/api/auth/profile", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { name, photo_url, healing_goals, reminders_enabled, reminder_time, profile_theme } = req.body;
    
    console.log(`[DEBUG] Atualizando perfil para o usuário ${user.id}:`, {
      name, photo_url, healing_goals, reminders_enabled, reminder_time, profile_theme
    });

    db.prepare("UPDATE users SET name = ?, photo_url = ?, healing_goals = ?, reminders_enabled = ?, reminder_time = ?, profile_theme = ? WHERE id = ?").run(
      name, photo_url, healing_goals, reminders_enabled ? 1 : 0, reminder_time, profile_theme, user.id
    );
    const updatedUser = { ...user, name, photo_url, healing_goals, reminders_enabled, reminder_time, profile_theme };
    (req.session as any).user = updatedUser;
    res.json(updatedUser);
  });

  // Journey Progress Routes
  app.get("/api/journeys/progress", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const progress = db.prepare("SELECT * FROM user_journey_progress WHERE user_id = ?").all(user.id);
    res.json(progress);
  });

  app.get("/api/journeys/:journeyId/reflections", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const reflections = db.prepare("SELECT * FROM journey_step_reflections WHERE user_id = ? AND journey_id = ?")
      .all(user.id, req.params.journeyId);
    res.json(reflections);
  });

  app.post("/api/journeys/:journeyId/steps/:stepId/reflection", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { journeyId, stepId } = req.params;
    const { answer } = req.body;
    db.prepare(`
      INSERT INTO journey_step_reflections (user_id, journey_id, step_id, reflection_answer)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(user_id, journey_id, step_id) DO UPDATE SET
      reflection_answer = excluded.reflection_answer,
      created_at = CURRENT_TIMESTAMP
    `).run(user.id, journeyId, stepId, answer);
    res.json({ success: true });
  });

  // Direct Messaging Routes
  app.get("/api/messages/conversations", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });

    const conversations = db.prepare(`
      SELECT 
        u.id, u.name, u.photo_url,
        m.content as last_message,
        m.created_at as last_message_time,
        (SELECT COUNT(*) FROM direct_messages WHERE receiver_id = ? AND sender_id = u.id AND is_read = 0) as unread_count
      FROM users u
      JOIN (
        SELECT 
          CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as other_user_id,
          MAX(created_at) as max_created_at
        FROM direct_messages
        WHERE sender_id = ? OR receiver_id = ?
        GROUP BY other_user_id
      ) last_msgs ON u.id = last_msgs.other_user_id
      JOIN direct_messages m ON (
        (m.sender_id = ? AND m.receiver_id = u.id) OR (m.sender_id = u.id AND m.receiver_id = ?)
      ) AND m.created_at = last_msgs.max_created_at
      ORDER BY m.created_at DESC
    `).all(user.id, user.id, user.id, user.id, user.id, user.id);

    res.json(conversations);
  });

  app.get("/api/messages/:userId", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const otherUserId = req.params.userId;

    const messages = db.prepare(`
      SELECT * FROM direct_messages
      WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
      ORDER BY created_at ASC
    `).all(user.id, otherUserId, otherUserId, user.id);

    res.json(messages);
  });

  app.post("/api/messages", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { receiver_id, content } = req.body;

    const result = db.prepare(`
      INSERT INTO direct_messages (sender_id, receiver_id, content)
      VALUES (?, ?, ?)
    `).run(user.id, receiver_id, content);

    res.json({ id: result.lastInsertRowid, sender_id: user.id, receiver_id, content, created_at: new Date().toISOString() });
  });

  app.post("/api/messages/read/:senderId", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const senderId = req.params.senderId;

    db.prepare(`
      UPDATE direct_messages SET is_read = 1
      WHERE receiver_id = ? AND sender_id = ?
    `).run(user.id, senderId);

    res.json({ success: true });
  });

  app.post("/api/journeys/:journeyId/progress", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { journeyId } = req.params;
    const { last_step_index, completed } = req.body;

    const existing = db.prepare("SELECT 1 FROM user_journey_progress WHERE user_id = ? AND journey_id = ?").get(user.id, journeyId);

    if (existing) {
      db.prepare(`
        UPDATE user_journey_progress 
        SET last_step_index = ?, completed = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE user_id = ? AND journey_id = ?
      `).run(last_step_index, completed ? 1 : 0, user.id, journeyId);
    } else {
      db.prepare(`
        INSERT INTO user_journey_progress (user_id, journey_id, last_step_index, completed) 
        VALUES (?, ?, ?, ?)
      `).run(user.id, journeyId, last_step_index, completed ? 1 : 0);
    }

    res.json({ success: true });
  });

  // Devotional Routes
  app.get("/api/devotionals/completed", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const completed = db.prepare("SELECT * FROM user_devotionals WHERE user_id = ?").all(user.id);
    res.json(completed);
  });

  app.post("/api/devotionals/:devotionalId/complete", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { devotionalId } = req.params;
    const { reflection_answer } = req.body;

    db.prepare(`
      INSERT OR REPLACE INTO user_devotionals (user_id, devotional_id, reflection_answer, completed_at) 
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    `).run(user.id, devotionalId, reflection_answer);

    res.json({ success: true });
  });

  app.get("/api/devotionals/favorites", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const favorites = db.prepare("SELECT * FROM favorite_devotionals WHERE user_id = ?").all(user.id);
    res.json(favorites);
  });

  app.post("/api/devotionals/:devotionalId/favorite", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { devotionalId } = req.params;

    const existing = db.prepare("SELECT 1 FROM favorite_devotionals WHERE user_id = ? AND devotional_id = ?").get(user.id, devotionalId);

    if (existing) {
      db.prepare("DELETE FROM favorite_devotionals WHERE user_id = ? AND devotional_id = ?").run(user.id, devotionalId);
      res.json({ favorited: false });
    } else {
      db.prepare("INSERT INTO favorite_devotionals (user_id, devotional_id) VALUES (?, ?)").run(user.id, devotionalId);
      res.json({ favorited: true });
    }
  });

  // Prayer Routes
  app.get("/api/prayers", (req, res) => {
    const user = (req.session as any).user;
    let prayers;
    if (user) {
      prayers = db.prepare(`
        SELECT p.*, u.name as user_name, u.photo_url as user_photo,
               IFNULL(p.intercessors_count, 0) as intercessors_count,
               (SELECT 1 FROM prayer_intercessors i WHERE i.prayer_id = p.id AND i.user_id = ?) as user_interceding
        FROM prayers p 
        JOIN users u ON p.user_id = u.id 
        ORDER BY created_at DESC
      `).all(user.id);
    } else {
      prayers = db.prepare(`
        SELECT p.*, u.name as user_name, u.photo_url as user_photo, 
               IFNULL(p.intercessors_count, 0) as intercessors_count,
               0 as user_interceding
        FROM prayers p 
        JOIN users u ON p.user_id = u.id 
        ORDER BY created_at DESC
      `).all();
    }
    res.json(prayers);
  });

  app.post("/api/prayers/:id/intercede", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const prayerId = Number(req.params.id);
    if (isNaN(prayerId)) return res.status(400).json({ error: "ID inválido" });

    const interceding = db.prepare("SELECT 1 FROM prayer_intercessors WHERE user_id = ? AND prayer_id = ?").get(user.id, prayerId);

    if (interceding) {
      db.prepare("DELETE FROM prayer_intercessors WHERE user_id = ? AND prayer_id = ?").run(user.id, prayerId);
      db.prepare("UPDATE prayers SET intercessors_count = MAX(0, intercessors_count - 1) WHERE id = ?").run(prayerId);
      res.json({ interceding: false });
    } else {
      db.prepare("INSERT INTO prayer_intercessors (user_id, prayer_id) VALUES (?, ?)").run(user.id, prayerId);
      db.prepare("UPDATE prayers SET intercessors_count = intercessors_count + 1 WHERE id = ?").run(prayerId);
      res.json({ interceding: true });
    }
  });

  app.post("/api/prayers", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: "O conteúdo do pedido não pode estar vazio" });
    }
    db.prepare("INSERT INTO prayers (user_id, content) VALUES (?, ?)").run(user.id, content);
    res.json({ success: true });
  });

  // Community Routes
  app.get("/api/community", (req, res) => {
    const user = (req.session as any).user;
    const sort = req.query.sort === 'popular' ? 'likes_count DESC' : 'created_at DESC';
    
    let posts;
    if (user) {
      posts = db.prepare(`
        SELECT p.*, 
               (SELECT 1 FROM post_likes l WHERE l.post_id = p.id AND l.user_id = ?) as user_liked
        FROM community_posts p 
        ORDER BY ${sort}
      `).all(user.id);
    } else {
      posts = db.prepare(`SELECT *, 0 as user_liked FROM community_posts ORDER BY ${sort}`).all();
    }
    res.json(posts);
  });

  app.post("/api/community", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { content } = req.body;
    db.prepare("INSERT INTO community_posts (user_id, user_name, content) VALUES (?, ?, ?)").run(user.id, user.name, content);
    res.json({ success: true });
  });

  app.post("/api/community/:postId/like", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const postId = req.params.postId;

    const liked = db.prepare("SELECT 1 FROM post_likes WHERE user_id = ? AND post_id = ?").get(user.id, postId);
    
    if (liked) {
      db.prepare("DELETE FROM post_likes WHERE user_id = ? AND post_id = ?").run(user.id, postId);
      db.prepare("UPDATE community_posts SET likes_count = likes_count - 1 WHERE id = ?").run(postId);
      res.json({ liked: false });
    } else {
      db.prepare("INSERT INTO post_likes (user_id, post_id) VALUES (?, ?)").run(user.id, postId);
      db.prepare("UPDATE community_posts SET likes_count = likes_count + 1 WHERE id = ?").run(postId);
      res.json({ liked: true });
    }
  });

  // Comment Routes
  app.get("/api/community/:postId/comments", (req, res) => {
    const comments = db.prepare("SELECT * FROM comments WHERE post_id = ? ORDER BY created_at DESC").all(req.params.postId);
    res.json(comments);
  });

  // Notification Routes
  app.get("/api/notifications", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    
    const notifications = db.prepare(`
      SELECT n.*, u.name as actor_name, u.photo_url as actor_photo
      FROM notifications n
      LEFT JOIN users u ON n.actor_id = u.id
      WHERE n.user_id = ?
      ORDER BY n.created_at DESC
      LIMIT 50
    `).all(user.id);
    
    res.json(notifications);
  });

  app.patch("/api/notifications/:id/read", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    
    db.prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?").run(req.params.id, user.id);
    res.json({ success: true });
  });

  app.patch("/api/notifications/read-all", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    
    db.prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?").run(user.id);
    res.json({ success: true });
  });

  app.post("/api/community/:postId/comments", (req, res) => {
    const user = (req.session as any).user;
    if (!user) return res.status(401).json({ error: "Não autorizado" });
    const { content, parent_id } = req.body;
    const postId = req.params.postId;

    try {
      const result = db.prepare("INSERT INTO comments (post_id, user_id, user_name, content, parent_id) VALUES (?, ?, ?, ?, ?)").run(postId, user.id, user.name, content, parent_id || null);
      
      // Create Notification for Post Owner
      const post = db.prepare("SELECT user_id FROM community_posts WHERE id = ?").get(postId) as any;
      if (post && post.user_id !== user.id) {
        db.prepare(`
          INSERT INTO notifications (user_id, type, content, link, actor_id)
          VALUES (?, ?, ?, ?, ?)
        `).run(post.user_id, 'comment', `${user.name} comentou na sua postagem`, `/community?post=${postId}`, user.id);
      }
      
      // Create Notification for Parent Comment Owner (if reply)
      if (parent_id) {
          const parentComment = db.prepare("SELECT user_id FROM comments WHERE id = ?").get(parent_id) as any;
          if (parentComment && parentComment.user_id !== user.id && parentComment.user_id !== post.user_id) {
              db.prepare(`
                  INSERT INTO notifications (user_id, type, content, link, actor_id)
                  VALUES (?, ?, ?, ?, ?)
              `).run(parentComment.user_id, 'reply', `${user.name} respondeu ao seu comentário`, `/community?post=${postId}`, user.id);
          }
      }

      res.json({ success: true, id: result.lastInsertRowid });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/groups", (req, res) => {
    const groups = db.prepare("SELECT * FROM bible_study_groups").all();
    res.json(groups);
  });

  app.get("/api/groups/:groupId/lessons", (req, res) => {
    const lessons = db.prepare("SELECT * FROM bible_study_lessons WHERE group_id = ? ORDER BY order_index ASC").all(req.params.groupId);
    res.json(lessons);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
