import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, MessageSquare, Trash2, Shield, ShieldAlert, Check, X, Search } from 'lucide-react';
import { User, Prayer, CommunityPost } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AdminStats {
  userCount: number;
  prayerCount: number;
  postCount: number;
  themedVerseCount: number;
}

interface ThemedVerse {
  id: number;
  theme: string;
  text: string;
  reference: string;
  created_at: string;
}

export function AdminDashboard() {
  const [stats, setStats] = React.useState<AdminStats | null>(null);
  const [users, setUsers] = React.useState<User[]>([]);
  const [themedVerses, setThemedVerses] = React.useState<ThemedVerse[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [activeView, setActiveView] = React.useState<'users' | 'content' | 'verses'>('users');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [newVerse, setNewVerse] = React.useState({ theme: '', text: '', reference: '' });
  const [isAddingVerse, setIsAddingVerse] = React.useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, versesRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/users'),
        fetch('/api/admin/themed-verses')
      ]);

      if (!statsRes.ok || !usersRes.ok || !versesRes.ok) {
        console.error('Admin API error', {
          stats: statsRes.status,
          users: usersRes.status,
          verses: versesRes.status
        });
        return;
      }

      const statsData = await statsRes.json();
      const usersData = await usersRes.json();
      const versesData = await versesRes.json();
      setStats(statsData);
      setUsers(usersData);
      setThemedVerses(versesData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateRole = async (userId: number, newRole: 'user' | 'admin') => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole })
      });
      if (res.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      }
    } catch (error) {
      console.error('Error updating role:', error);
    }
  };

  const handleAddVerse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/themed-verses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVerse)
      });
      if (res.ok) {
        setNewVerse({ theme: '', text: '', reference: '' });
        setIsAddingVerse(false);
        fetchData();
      }
    } catch (error) {
      console.error('Error adding verse:', error);
    }
  };

  const handleDeleteVerse = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este versículo?')) return;
    try {
      const res = await fetch(`/api/admin/themed-verses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error deleting verse:', error);
    }
  };

  const THEMES = [
    'Ansiedade', 'Depressão', 'Solidão', 'Luto', 'Medo', 
    'Perdão', 'Esperança', 'Cura Física', 'Cura Emocional',
    'Relacionamentos', 'Propósito', 'Identidade', 'Paz'
  ];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredVerses = themedVerses.filter(v => 
    v.theme.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-900/30 border-t-primary-900 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h2 className="serif text-4xl text-primary-900">Painel Administrativo</h2>
        <p className="text-primary-600">Gerencie usuários e conteúdos da plataforma.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-900 serif">{stats?.userCount}</p>
            <p className="text-xs text-primary-400 uppercase tracking-widest font-bold">Usuários</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-900 serif">{stats?.prayerCount}</p>
            <p className="text-xs text-primary-400 uppercase tracking-widest font-bold">Orações</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-900 serif">{stats?.postCount}</p>
            <p className="text-xs text-primary-400 uppercase tracking-widest font-bold">Postagens</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-900 serif">{stats?.themedVerseCount}</p>
            <p className="text-xs text-primary-400 uppercase tracking-widest font-bold">Versículos</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-[2.5rem] border border-primary-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-primary-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex gap-2 p-1 bg-primary-50 rounded-2xl w-fit overflow-x-auto max-w-full">
            <button 
              onClick={() => setActiveView('users')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeView === 'users' ? 'bg-white text-primary-900 shadow-sm' : 'text-primary-400 hover:text-primary-600'}`}
            >
              Usuários
            </button>
            <button 
              onClick={() => setActiveView('content')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeView === 'content' ? 'bg-white text-primary-900 shadow-sm' : 'text-primary-400 hover:text-primary-600'}`}
            >
              Moderação
            </button>
            <button 
              onClick={() => setActiveView('verses')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeView === 'verses' ? 'bg-white text-primary-900 shadow-sm' : 'text-primary-400 hover:text-primary-600'}`}
            >
              Versículos
            </button>
          </div>

          <div className="flex items-center gap-4">
            {activeView === 'verses' && (
              <button 
                onClick={() => setIsAddingVerse(true)}
                className="bg-primary-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-800 transition-all whitespace-nowrap"
              >
                Novo Versículo
              </button>
            )}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-300" />
              <input 
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-primary-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-200 outline-none w-full md:w-64"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {activeView === 'users' ? (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-primary-50/30">
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Usuário</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">E-mail</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Cargo</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-primary-50/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden">
                          {u.photo_url ? (
                            <img src={u.photo_url} alt={u.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-xs font-bold text-primary-600">{u.name[0]}</span>
                          )}
                        </div>
                        <span className="text-sm font-medium text-primary-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-primary-600">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${u.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-primary-100 text-primary-700'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleUpdateRole(u.id, u.role === 'admin' ? 'user' : 'admin')}
                        className="p-2 text-primary-400 hover:text-primary-900 transition-colors"
                        title={u.role === 'admin' ? "Remover Admin" : "Tornar Admin"}
                      >
                        {u.role === 'admin' ? <ShieldAlert className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : activeView === 'verses' ? (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-primary-50/30">
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Tema</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Texto</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Referência</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-primary-400 uppercase tracking-widest">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {filteredVerses.map(v => (
                  <tr key={v.id} className="hover:bg-primary-50/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-[10px] font-bold uppercase tracking-widest">
                        {v.theme}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-primary-900 max-w-md truncate">{v.text}</td>
                    <td className="px-6 py-4 text-sm text-primary-600 italic">{v.reference}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleDeleteVerse(v.id)}
                        className="p-2 text-primary-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredVerses.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-primary-400 italic">
                      Nenhum versículo encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto text-primary-300">
                <Trash2 className="w-8 h-8" />
              </div>
              <div>
                <p className="text-primary-900 font-bold">Moderação de Conteúdo</p>
                <p className="text-sm text-primary-400">Em breve: Gerencie orações e postagens denunciadas.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Verse Modal */}
      {isAddingVerse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-primary-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 space-y-6"
          >
            <div className="flex justify-between items-center">
              <h3 className="serif text-2xl text-primary-900">Novo Versículo</h3>
              <button onClick={() => setIsAddingVerse(false)} className="text-primary-300 hover:text-primary-900">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddVerse} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-primary-400 uppercase tracking-widest">Tema</label>
                <select 
                  value={newVerse.theme}
                  onChange={(e) => setNewVerse({ ...newVerse, theme: e.target.value })}
                  className="w-full bg-primary-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none"
                  required
                >
                  <option value="">Selecione um tema</option>
                  {THEMES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-primary-400 uppercase tracking-widest">Texto do Versículo</label>
                <textarea 
                  value={newVerse.text}
                  onChange={(e) => setNewVerse({ ...newVerse, text: e.target.value })}
                  className="w-full bg-primary-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none min-h-[100px] resize-none"
                  placeholder="Digite o versículo..."
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-primary-400 uppercase tracking-widest">Referência</label>
                <input 
                  type="text"
                  value={newVerse.reference}
                  onChange={(e) => setNewVerse({ ...newVerse, reference: e.target.value })}
                  className="w-full bg-primary-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none"
                  placeholder="Ex: Salmos 23:1"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary-900 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20"
              >
                Salvar Versículo
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
