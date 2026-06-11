1. Criar um projeto Supabase (gratuito)
Acesse supabase.com, crie uma conta e um novo projeto.
No painel do projeto, vá em SQL Editor e execute, nesta ordem, o conteúdo de:
supabase/migrations/0001_init.sql
supabase/migrations/0002_delete_account.sql
2. Configurar variáveis de ambiente
Em Project Settings → API, copie a "Project URL" e a "anon public key". Crie o arquivo .env.local na raiz do projeto (c:\Users\x17859816\Desktop\ALL\anamnese\.env.local) com:


NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
(esse arquivo já está no .gitignore, não será commitado)

3. Rodar

npm install
npm run dev
Acesse http://localhost:3000 — você será redirecionado para /login. Crie uma conta em "Cadastre-se", confirme o e-mail (o Supabase envia automaticamente, ou você pode desabilitar a confirmação em Authentication → Providers → Email durante testes), faça login e comece a usar.