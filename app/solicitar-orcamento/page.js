'use client';
import { useState } from 'react';
import { categorias } from '../../lib/categorias';

export default function SolicitarOrcamento() {
  const [ok, setOk] = useState(false);
  const [form, setForm] = useState({ nome:'', email:'', telefone:'', categoria:'', subcategoria:'', descricao:'' });
  const subs = categorias.find(c => c.value === form.categoria)?.subcategorias || [];
  const onSubmit = (e) => { e.preventDefault(); setOk(true); };
  return (
    <div className="space-y-6">
      <h1 className="section-title">Solicitar Orçamento</h1>
      <div className="card p-6">
        {ok ? (
          <div className="text-green-600 dark:text-green-400 font-medium">✅ Solicitação enviada! Em breve você receberá propostas.</div>
        ) : (
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 grid sm:grid-cols-3 gap-4">
              <input className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10" placeholder="Nome completo" value={form.nome} onChange={e=>setForm({...form, nome:e.target.value})} required />
              <input className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
              <input className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10" placeholder="Telefone" value={form.telefone} onChange={e=>setForm({...form, telefone:e.target.value})} />
            </div>
            <select className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10" value={form.categoria} onChange={e=>setForm({...form, categoria:e.target.value, subcategoria:''})} required>
              <option value="">Categoria</option>
              {categorias.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <select className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10" value={form.subcategoria} onChange={e=>setForm({...form, subcategoria:e.target.value})} required>
              <option value="">Serviço</option>
              {subs.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <textarea className="border rounded-lg p-3 bg-white/70 dark:bg-white/5 border-gray-300/80 dark:border-white/10 sm:col-span-2 min-h-[140px]" placeholder="Descreva o que precisa com detalhes..." value={form.descricao} onChange={e=>setForm({...form, descricao:e.target.value})} required />
            <div className="sm:col-span-2"><button className="btn-primary">Enviar solicitação</button></div>
          </form>
        )}
      </div>
    </div>
  );
}
