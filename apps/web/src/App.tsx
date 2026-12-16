import type { NotePosition } from '@mentalist/shared';

const samplePositions: NotePosition[] = [
  { x: 8, y: 12 },
  { x: 40, y: 24 },
  { x: 69, y: 10 },
];

const sampleNotes = [
  { title: 'Ideias que se conectam', text: 'Um espaço privado para organizar conhecimento técnico.', color: 'lavender' },
  { title: 'Segurança por padrão', text: 'Validar entradas e tratar conteúdo externo como não confiável.', color: 'yellow' },
  { title: 'Web + IA', text: 'Capturar, sintetizar e revisitar ideias no mesmo lugar.', color: 'green' },
];

export default function App() {
  return (
    <main className="workspace">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Mentalist, início">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>Mentalist</span>
        </a>
        <button className="search-button" type="button" aria-label="Buscar notas">
          <span>Buscar no seu cérebro...</span>
          <kbd>⌘ K</kbd>
        </button>
        <span className="private-badge"><span /> Espaço privado</span>
      </header>

      <section className="board" aria-labelledby="board-title">
        <div className="board-heading">
          <p className="eyebrow">SEU ESPAÇO DE IDEIAS</p>
          <h1 id="board-title">Mural infinito</h1>
          <p>Um começo para conectar o que você está aprendendo.</p>
        </div>
        <div className="notes-area">
          {sampleNotes.map((note, index) => (
            <article
              className={`note-card note-${note.color}`}
              key={note.title}
              style={{ left: `${samplePositions[index].x}%`, top: `${samplePositions[index].y}%` }}
            >
              <span className="note-pin" aria-hidden="true" />
              <h2>{note.title}</h2>
              <p>{note.text}</p>
              <span className="note-meta">Nota de exemplo</span>
            </article>
          ))}
        </div>
        <button className="add-note" type="button" aria-label="Criar nota">+</button>
        <div className="board-hint">Arraste para explorar <span>·</span> Use ⌘ K para buscar</div>
      </section>
    </main>
  );
}
