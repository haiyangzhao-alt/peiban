CREATE TABLE IF NOT EXISTS animals (
  animal_id TEXT PRIMARY KEY,
  species TEXT NOT NULL,
  emoji TEXT NOT NULL,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  personality TEXT NOT NULL,
  voice_style TEXT NOT NULL,
  world_role TEXT NOT NULL,
  specialty TEXT NOT NULL,
  color TEXT NOT NULL,
  abilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  growth_stages JSONB NOT NULL DEFAULT '[]'::jsonb,
  prompt_template TEXT NOT NULL,
  reply_strategies JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  password TEXT,
  name TEXT NOT NULL,
  age INTEGER,
  avatar TEXT,
  preferred_animal TEXT NOT NULL,
  emotional_profile TEXT,
  subscription_status TEXT NOT NULL DEFAULT 'Free',
  login_provider TEXT NOT NULL DEFAULT 'email',
  streak_days INTEGER NOT NULL DEFAULT 1,
  coins INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pet_growth (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  animal_id TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  exp INTEGER NOT NULL DEFAULT 0,
  affection INTEGER NOT NULL DEFAULT 0,
  checked_in BOOLEAN NOT NULL DEFAULT FALSE,
  streak_days INTEGER NOT NULL DEFAULT 0,
  route_key TEXT NOT NULL DEFAULT 'healer',
  habitat_score INTEGER NOT NULL DEFAULT 0,
  tasks JSONB NOT NULL DEFAULT '{}'::jsonb,
  unlocked_rewards JSONB NOT NULL DEFAULT '[]'::jsonb,
  claimed_milestones JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, animal_id)
);

CREATE TABLE IF NOT EXISTS home_worlds (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  theme_id TEXT NOT NULL DEFAULT 'forest-breeze',
  comfort_score INTEGER NOT NULL DEFAULT 0,
  coins_spent INTEGER NOT NULL DEFAULT 0,
  unlocked_scenes JSONB NOT NULL DEFAULT '[]'::jsonb,
  inventory JSONB NOT NULL DEFAULT '[]'::jsonb,
  placed_items JSONB NOT NULL DEFAULT '{}'::jsonb,
  visitor_mood TEXT NOT NULL DEFAULT '安静',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS conversations (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  animal_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'animal')),
  message TEXT NOT NULL,
  emotion TEXT NOT NULL DEFAULT 'neutral',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_memories (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  animal_id TEXT,
  memory_type TEXT NOT NULL,
  content TEXT NOT NULL,
  confidence NUMERIC(4, 2) NOT NULL DEFAULT 0.5,
  source_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS chat_analytics (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  animal_id TEXT NOT NULL,
  emotion TEXT NOT NULL,
  safety_level TEXT NOT NULL,
  conversation_mode TEXT NOT NULL,
  memory_hits JSONB NOT NULL DEFAULT '[]'::jsonb,
  reply_mode TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS emotion_records (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  animal_id TEXT NOT NULL,
  primary_emotion TEXT NOT NULL,
  sub_emotions JSONB NOT NULL DEFAULT '[]'::jsonb,
  intensity INTEGER NOT NULL,
  valence INTEGER NOT NULL,
  arousal INTEGER NOT NULL,
  trend TEXT NOT NULL,
  risk_level TEXT NOT NULL,
  recommended_animal_id TEXT NOT NULL,
  intervention_plan JSONB NOT NULL DEFAULT '{}'::jsonb,
  source_message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
