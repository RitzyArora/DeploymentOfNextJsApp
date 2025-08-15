// app/todos/page.tsx
import { prisma } from '@/lib/prisma';
import { createTodo, toggleTodo, deleteTodo, renameTodo } from './actions';

export const dynamic = 'force-dynamic';

export default async function TodosPage() {
  const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <main style={{ maxWidth: 560, margin: '40px auto', padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        Todos (Server Actions)
      </h1>

      {/* CREATE */}
      <form action={createTodo} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          name="title"
          placeholder="New todo title"
          style={{ flex: 1, padding: 8, border: '1px solid #ccc', borderRadius: 8 }}
        />
        <button type="submit" style={{ padding: '8px 12px', borderRadius: 8 }}>
          Add
        </button>
      </form>

      <ul style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}>
        {todos.map((t: any) => (
          <li key={t.id} style={{ border: '1px solid #eee', borderRadius: 12, padding: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* TOGGLE */}
              <form action={toggleTodo.bind(null, t.id, !t.completed)}>
                <button
                  type="submit"
                  title="Toggle complete"
                  style={{ padding: '6px 10px', borderRadius: 8 }}
                >
                  {t.completed ? '✅' : '⬜'}
                </button>
              </form>

              <span style={{ flex: 1, textDecoration: t.completed ? 'line-through' : 'none' }}>
                {t.title}
              </span>

              {/* RENAME */}
              <details>
                <summary style={{ cursor: 'pointer' }}>Rename</summary>
                <form action={renameTodo} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <input type="hidden" name="id" value={t.id} />
                  <input
                    name="title"
                    defaultValue={t.title}
                    style={{ flex: 1, padding: 6, border: '1px solid #ccc', borderRadius: 8 }}
                  />
                  <button type="submit" style={{ padding: '6px 10px', borderRadius: 8 }}>
                    Save
                  </button>
                </form>
              </details>

              {/* DELETE */}
              <form action={deleteTodo.bind(null, t.id)}>
                <button
                  type="submit"
                  title="Delete"
                  style={{ padding: '6px 10px', borderRadius: 8, marginLeft: 8 }}
                >
                  🗑
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
